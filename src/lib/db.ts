import { neon } from "@neondatabase/serverless";
import crypto from "crypto";
import fs from "fs/promises";
import path from "path";

export interface BookingRecord {
  id: string;
  bookingRef: string;
  experienceSlug: string;
  experienceTitle: string;
  destination: string;
  packageId: string;
  packageName: string;
  priceDisplay: string;
  jumpDate: string;
  jumpers: number;
  fullName: string;
  email: string;
  phone: string;
  notes: string;
  status: "confirmed";
  createdAt: string;
}

export interface CallbackRecord {
  id: string;
  fullName: string;
  phone: string;
  question: string;
  status: "requested";
  createdAt: string;
}

interface LocalStore {
  bookings: BookingRecord[];
  callbacks: CallbackRecord[];
}

function getDatabaseUrl(): string | undefined {
  const url =
    process.env.DATABASE_URL?.trim() ||
    process.env.POSTGRES_URL?.trim() ||
    process.env.NEON_DATABASE_URL?.trim();
  return url && url.length > 0 ? url : undefined;
}

export function getStorageMode(): "neon-postgres" | "local-json" {
  return getDatabaseUrl() ? "neon-postgres" : "local-json";
}

function generateBookingRef(): string {
  const code = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `GA-${new Date().getFullYear()}-${code}`;
}

let tablesInitialized = false;

async function ensurePostgresTables() {
  const databaseUrl = getDatabaseUrl();
  if (!databaseUrl || tablesInitialized) return;

  const sql = neon(databaseUrl);
  await sql`
    CREATE TABLE IF NOT EXISTS bookings (
      id TEXT PRIMARY KEY,
      booking_ref TEXT UNIQUE NOT NULL,
      experience_slug TEXT NOT NULL,
      experience_title TEXT NOT NULL,
      destination TEXT NOT NULL,
      package_id TEXT NOT NULL,
      package_name TEXT NOT NULL,
      price_display TEXT NOT NULL,
      jump_date TEXT NOT NULL,
      jumpers INTEGER NOT NULL,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      notes TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'confirmed',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS callback_requests (
      id TEXT PRIMARY KEY,
      full_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      question TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'requested',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  tablesInitialized = true;
}

function getLocalStorePath(): string {
  const isVercel = Boolean(process.env.VERCEL);
  return isVercel
    ? path.join("/tmp", "greedy-adventures-db.json")
    : path.join(process.cwd(), "data", "local-db.json");
}

async function readLocalStore(): Promise<LocalStore> {
  const filePath = getLocalStorePath();
  try {
    const raw = await fs.readFile(filePath, "utf8");
    const parsed = JSON.parse(raw) as Partial<LocalStore>;
    return {
      bookings: Array.isArray(parsed.bookings) ? parsed.bookings : [],
      callbacks: Array.isArray(parsed.callbacks) ? parsed.callbacks : [],
    };
  } catch {
    return { bookings: [], callbacks: [] };
  }
}

async function writeLocalStore(store: LocalStore): Promise<void> {
  const filePath = getLocalStorePath();
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(store, null, 2), "utf8");
}

export async function createBooking(
  input: Omit<BookingRecord, "id" | "bookingRef" | "status" | "createdAt">
): Promise<BookingRecord> {
  const record: BookingRecord = {
    ...input,
    id: crypto.randomUUID(),
    bookingRef: generateBookingRef(),
    status: "confirmed",
    createdAt: new Date().toISOString(),
  };

  const databaseUrl = getDatabaseUrl();
  if (databaseUrl) {
    await ensurePostgresTables();
    const sql = neon(databaseUrl);
    await sql`
      INSERT INTO bookings (
        id, booking_ref, experience_slug, experience_title, destination,
        package_id, package_name, price_display, jump_date, jumpers,
        full_name, email, phone, notes, status, created_at
      ) VALUES (
        ${record.id}, ${record.bookingRef}, ${record.experienceSlug},
        ${record.experienceTitle}, ${record.destination}, ${record.packageId},
        ${record.packageName}, ${record.priceDisplay}, ${record.jumpDate},
        ${record.jumpers}, ${record.fullName}, ${record.email},
        ${record.phone}, ${record.notes}, ${record.status}, ${record.createdAt}
      )
    `;
    return record;
  }

  const store = await readLocalStore();
  store.bookings = [record, ...store.bookings];
  await writeLocalStore(store);
  return record;
}

export async function listRecentBookings(limit = 10): Promise<BookingRecord[]> {
  const safeLimit = Math.min(Math.max(1, limit), 50);
  const databaseUrl = getDatabaseUrl();

  if (databaseUrl) {
    await ensurePostgresTables();
    const sql = neon(databaseUrl);
    const rows = await sql`
      SELECT
        id,
        booking_ref AS "bookingRef",
        experience_slug AS "experienceSlug",
        experience_title AS "experienceTitle",
        destination,
        package_id AS "packageId",
        package_name AS "packageName",
        price_display AS "priceDisplay",
        jump_date AS "jumpDate",
        jumpers,
        full_name AS "fullName",
        email,
        phone,
        notes,
        status,
        created_at AS "createdAt"
      FROM bookings
      ORDER BY created_at DESC
      LIMIT ${safeLimit}
    `;
    return rows as unknown as BookingRecord[];
  }

  const store = await readLocalStore();
  return store.bookings.slice(0, safeLimit);
}

export async function createCallbackRequest(
  input: Omit<CallbackRecord, "id" | "status" | "createdAt">
): Promise<CallbackRecord> {
  const record: CallbackRecord = {
    ...input,
    id: crypto.randomUUID(),
    status: "requested",
    createdAt: new Date().toISOString(),
  };

  const databaseUrl = getDatabaseUrl();
  if (databaseUrl) {
    await ensurePostgresTables();
    const sql = neon(databaseUrl);
    await sql`
      INSERT INTO callback_requests (
        id, full_name, phone, question, status, created_at
      ) VALUES (
        ${record.id}, ${record.fullName}, ${record.phone},
        ${record.question}, ${record.status}, ${record.createdAt}
      )
    `;
    return record;
  }

  const store = await readLocalStore();
  store.callbacks = [record, ...store.callbacks];
  await writeLocalStore(store);
  return record;
}
