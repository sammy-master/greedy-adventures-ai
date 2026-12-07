"use client";

import { useMemo, useState } from "react";
import { Calendar, CheckCircle2, Minus, Plus, ShieldCheck } from "lucide-react";
import type { PrepareBookingOutput } from "./types";

interface ConfirmedBookingResponse {
  bookingRef: string;
  experienceTitle: string;
  packageName: string;
  destination: string;
  priceDisplay: string;
  jumpDate: string;
  jumpers: number;
  fullName: string;
  email: string;
  phone: string;
  storage?: string;
}

interface BookingCardProps {
  data: PrepareBookingOutput;
}

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getDefaultFutureDate(suggested?: string): string {
  const today = getTodayIso();
  if (suggested && /^\d{4}-\d{2}-\d{2}$/.test(suggested) && suggested >= today) {
    return suggested;
  }
  const d = new Date();
  d.setDate(d.getDate() + 7);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function formatTotalPrice(
  currency: string,
  priceNumeric: number,
  jumpers: number
): string {
  const total = priceNumeric * jumpers;
  const formatted = total.toLocaleString("en-US");
  if (currency === "INR") return `₹${total.toLocaleString("en-IN")}`;
  if (currency === "THB") return `฿${formatted}`;
  if (currency === "USD") return `$${formatted}`;
  return `AED ${formatted}`;
}

export function BookingCard({ data }: BookingCardProps) {
  const [selectedPkgId, setSelectedPkgId] = useState(data.selectedPackageId);
  const [jumpDate, setJumpDate] = useState(() =>
    getDefaultFutureDate(data.suggestedDate)
  );
  const [jumpers, setJumpers] = useState(
    Math.min(6, Math.max(1, data.suggestedJumpers || 1))
  );
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [step, setStep] = useState<"edit" | "review" | "confirmed">("edit");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<ConfirmedBookingResponse | null>(
    null
  );

  const activePackage = useMemo(
    () =>
      data.availablePackages.find((p) => p.id === selectedPkgId) ??
      data.availablePackages[0],
    [data.availablePackages, selectedPkgId]
  );

  const totalPrice = activePackage
    ? formatTotalPrice(
        activePackage.currency,
        activePackage.priceNumeric,
        jumpers
      )
    : "";

  const handleReview = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!jumpDate || jumpDate < getTodayIso()) {
      setError("Please select today or a future jump date.");
      return;
    }
    if (fullName.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    if (phone.trim().length < 7) {
      setError("Please enter a phone or WhatsApp number.");
      return;
    }

    setStep("review");
  };

  const handleConfirmSave = async () => {
    if (!activePackage) return;
    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          experienceSlug: data.experienceSlug,
          packageId: activePackage.id,
          jumpDate,
          jumpers,
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          notes: notes.trim(),
        }),
      });

      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setError(payload.error || "Could not save your booking.");
        setStep("edit");
        return;
      }

      setConfirmed({
        ...payload.booking,
        storage: payload.storage,
      });
      setStep("confirmed");
    } catch {
      setError("Network error while saving booking. Please try again.");
      setStep("edit");
    } finally {
      setSubmitting(false);
    }
  };

  if (step === "confirmed" && confirmed) {
    return (
      <div className="my-2.5 overflow-hidden rounded-2xl border border-[#111111] bg-white p-4">
        <div className="flex items-start gap-2.5">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#111111]" />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666]">
              Booking Confirmed
            </p>
            <h4 className="mt-0.5 text-base font-semibold text-[#111111]">
              {confirmed.experienceTitle}
            </h4>
            <p className="text-xs text-[#666666]">
              {confirmed.packageName} · {confirmed.destination}
            </p>
          </div>
        </div>

        <dl className="mt-3 grid grid-cols-2 gap-2 rounded-xl bg-[#F5F5F5] p-3 text-xs">
          <div>
            <dt className="text-[#666666]">Reference</dt>
            <dd className="font-mono font-semibold text-[#111111]">
              {confirmed.bookingRef}
            </dd>
          </div>
          <div>
            <dt className="text-[#666666]">Jump date</dt>
            <dd className="font-medium text-[#111111]">{confirmed.jumpDate}</dd>
          </div>
          <div>
            <dt className="text-[#666666]">Jumpers</dt>
            <dd className="font-medium text-[#111111]">{confirmed.jumpers}</dd>
          </div>
          <div>
            <dt className="text-[#666666]">Total</dt>
            <dd className="font-semibold text-[#111111]">{totalPrice}</dd>
          </div>
          <div className="col-span-2 border-t border-[#E7E7E7] pt-2">
            <dt className="text-[#666666]">Booked for</dt>
            <dd className="font-medium text-[#111111]">
              {confirmed.fullName} · {confirmed.phone}
            </dd>
          </div>
        </dl>

        <p className="mt-3 text-[11px] leading-relaxed text-[#666666]">
          Saved to our booking database. Our coordinator will confirm your
          check-in slot on WhatsApp. Weather reschedule or full weather refund
          is always free.
        </p>
      </div>
    );
  }

  return (
    <div className="my-2.5 overflow-hidden rounded-2xl border border-[#E7E7E7] bg-white">
      <div className="flex items-center gap-3 border-b border-[#E7E7E7] bg-[#F5F5F5] p-3">
        <img
          src={data.heroImage}
          alt={data.experienceTitle}
          className="h-14 w-16 shrink-0 rounded-xl object-cover"
        />
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-medium uppercase tracking-wide text-[#666666]">
            {data.destination}
          </p>
          <h4 className="truncate text-sm font-semibold text-[#111111]">
            {data.experienceTitle}
          </h4>
          <p className="text-[11px] text-[#666666]">
            {data.duration} · {data.altitude}
          </p>
        </div>
      </div>

      {step === "review" && activePackage ? (
        <div className="space-y-3 p-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#666666]">
              Confirm before saving
            </p>
            <p className="mt-0.5 text-xs text-[#666666]">
              Nothing has been saved yet. Verify your details below and click
              Confirm booking to lock in your request.
            </p>
          </div>

          <dl className="space-y-1.5 rounded-xl border border-[#E7E7E7] bg-[#F5F5F5] p-3 text-xs">
            <div className="flex justify-between gap-2">
              <dt className="text-[#666666]">Package</dt>
              <dd className="font-medium text-[#111111]">
                {activePackage.name} ({activePackage.priceDisplay})
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[#666666]">Jump date</dt>
              <dd className="font-medium text-[#111111]">{jumpDate}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[#666666]">People</dt>
              <dd className="font-medium text-[#111111]">{jumpers}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[#666666]">Total</dt>
              <dd className="font-semibold text-[#111111]">{totalPrice}</dd>
            </div>
            <div className="flex justify-between gap-2 border-t border-[#E7E7E7] pt-1.5">
              <dt className="text-[#666666]">Name</dt>
              <dd className="font-medium text-[#111111]">{fullName}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[#666666]">Contact</dt>
              <dd className="font-medium text-[#111111]">
                {phone} · {email}
              </dd>
            </div>
          </dl>

          {error && (
            <p className="rounded-lg border border-[#111111] bg-[#F5F5F5] px-3 py-2 text-xs text-[#111111]">
              {error}
            </p>
          )}

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setStep("edit")}
              disabled={submitting}
              className="rounded-full border border-[#E7E7E7] bg-white px-4 py-2 text-xs font-medium text-[#111111] hover:bg-[#F5F5F5] disabled:opacity-50"
            >
              Edit
            </button>
            <button
              type="button"
              onClick={handleConfirmSave}
              disabled={submitting}
              className="flex-1 rounded-full bg-[#111111] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#262626] disabled:opacity-50"
            >
              {submitting ? "Saving booking..." : "Confirm booking"}
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleReview} className="space-y-3 p-4">
          <div>
            <label className="block text-[11px] font-medium text-[#666666]">
              Package
            </label>
            <select
              value={selectedPkgId}
              onChange={(e) => setSelectedPkgId(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#E7E7E7] bg-white px-3 py-2 text-xs text-[#111111] focus:border-[#111111] focus:outline-none"
            >
              {data.availablePackages.map((pkg) => (
                <option key={pkg.id} value={pkg.id}>
                  {pkg.name} — {pkg.priceDisplay} / person
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="flex items-center gap-1 text-[11px] font-medium text-[#666666]">
                <Calendar className="h-3 w-3" />
                Jump date
              </label>
              <input
                type="date"
                required
                min={getTodayIso()}
                value={jumpDate}
                onChange={(e) => setJumpDate(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#E7E7E7] bg-white px-2.5 py-2 text-xs text-[#111111] focus:border-[#111111] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-[#666666]">
                People
              </label>
              <div className="mt-1 flex items-center justify-between rounded-xl border border-[#E7E7E7] px-2 py-1.5">
                <button
                  type="button"
                  aria-label="Decrease jumpers"
                  onClick={() => setJumpers((n) => Math.max(1, n - 1))}
                  className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-[#F5F5F5]"
                >
                  <Minus className="h-3.5 w-3.5 text-[#111111]" />
                </button>
                <span className="text-xs font-semibold text-[#111111]">
                  {jumpers}
                </span>
                <button
                  type="button"
                  aria-label="Increase jumpers"
                  onClick={() => setJumpers((n) => Math.min(6, n + 1))}
                  className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-[#F5F5F5]"
                >
                  <Plus className="h-3.5 w-3.5 text-[#111111]" />
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <input
              type="text"
              required
              placeholder="Full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full rounded-xl border border-[#E7E7E7] bg-white px-3 py-2 text-xs text-[#111111] placeholder:text-[#666666] focus:border-[#111111] focus:outline-none"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="email"
                required
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-[#E7E7E7] bg-white px-3 py-2 text-xs text-[#111111] placeholder:text-[#666666] focus:border-[#111111] focus:outline-none"
              />
              <input
                type="tel"
                required
                placeholder="WhatsApp / Phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-xl border border-[#E7E7E7] bg-white px-3 py-2 text-xs text-[#111111] placeholder:text-[#666666] focus:border-[#111111] focus:outline-none"
              />
            </div>
            <input
              type="text"
              placeholder="Optional note (e.g. Bangkok pickup, weight query)"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-xl border border-[#E7E7E7] bg-white px-3 py-2 text-xs text-[#111111] placeholder:text-[#666666] focus:border-[#111111] focus:outline-none"
            />
          </div>

          <div className="flex items-start gap-2 rounded-xl bg-[#F5F5F5] p-2.5 text-[11px] text-[#666666]">
            <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#111111]" />
            <span>
              Nothing is saved until you confirm on the next step. Free weather
              reschedule or full weather refund.
            </span>
          </div>

          {error && (
            <p className="rounded-lg border border-[#111111] bg-[#F5F5F5] px-3 py-2 text-xs text-[#111111]">
              {error}
            </p>
          )}

          <div className="flex items-center justify-between pt-1">
            <div>
              <p className="text-[11px] text-[#666666]">Estimated total</p>
              <p className="text-sm font-semibold text-[#111111]">
                {totalPrice}
              </p>
            </div>
            <button
              type="submit"
              className="rounded-full bg-[#111111] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#262626]"
            >
              Review booking
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
