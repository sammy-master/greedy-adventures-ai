import { NextResponse } from "next/server";
import { findPackageById } from "@/data/knowledge";
import { createBooking, getStorageMode, listRecentBookings } from "@/lib/db";
import { createBookingSchema } from "@/lib/validation";

export async function GET() {
  try {
    const bookings = await listRecentBookings(20);
    return NextResponse.json({
      ok: true,
      storage: getStorageMode(),
      bookings,
    });
  } catch (error) {
    console.error("Failed to fetch bookings:", error);
    return NextResponse.json(
      { ok: false, error: "Could not load bookings right now." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = createBookingSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please check your booking details.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const match = findPackageById(parsed.data.packageId);
    if (!match || match.experience.slug !== parsed.data.experienceSlug) {
      return NextResponse.json(
        {
          ok: false,
          error: "Selected package is not in the Greedy Adventures catalog.",
        },
        { status: 400 }
      );
    }

    const booking = await createBooking({
      experienceSlug: match.experience.slug,
      experienceTitle: match.experience.title,
      destination: `${match.experience.destinationLabel}, ${match.experience.country}`,
      packageId: match.pkg.id,
      packageName: match.pkg.name,
      priceDisplay: match.pkg.priceDisplay,
      jumpDate: parsed.data.jumpDate,
      jumpers: parsed.data.jumpers,
      fullName: parsed.data.fullName,
      email: parsed.data.email,
      phone: parsed.data.phone,
      notes: parsed.data.notes,
    });

    return NextResponse.json(
      {
        ok: true,
        storage: getStorageMode(),
        booking,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Failed to create booking:", error);
    return NextResponse.json(
      { ok: false, error: "Could not save your booking. Please try again." },
      { status: 500 }
    );
  }
}
