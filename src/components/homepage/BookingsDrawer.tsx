"use client";

import { useEffect, useState } from "react";
import { Calendar, RefreshCw, X } from "lucide-react";

interface SavedBooking {
  id: string;
  bookingRef: string;
  experienceTitle: string;
  destination: string;
  packageName: string;
  priceDisplay: string;
  jumpDate: string;
  jumpers: number;
  fullName: string;
  phone: string;
  createdAt: string;
}

interface BookingsDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function BookingsDrawer({ open, onClose }: BookingsDrawerProps) {
  const [bookings, setBookings] = useState<SavedBooking[]>([]);
  const [storage, setStorage] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const loadBookings = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/bookings", { cache: "no-store" });
      const data = await res.json();
      if (data.ok) {
        setBookings(data.bookings || []);
        setStorage(data.storage || "");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open) {
      void loadBookings();
    }
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex justify-end bg-black/50"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E7E7E7] px-5 py-4">
          <div>
            <h2 className="font-display text-2xl uppercase leading-none text-[#111111]">
              Confirmed bookings
            </h2>
            <p className="mt-1 text-xs text-[#666666]">
              Persisted in {storage === "neon-postgres" ? "Neon Postgres" : "local database"}
            </p>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => void loadBookings()}
              aria-label="Refresh bookings"
              className="flex h-8 w-8 items-center justify-center rounded-full text-[#666666] hover:bg-[#F5F5F5] hover:text-[#111111]"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close bookings drawer"
              className="flex h-8 w-8 items-center justify-center rounded-full text-[#666666] hover:bg-[#F5F5F5] hover:text-[#111111]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {loading && bookings.length === 0 ? (
            <p className="text-sm text-[#666666]">Loading bookings...</p>
          ) : bookings.length === 0 ? (
            <div className="rounded-2xl border border-[#E7E7E7] bg-[#F5F5F5] p-5 text-center">
              <Calendar className="mx-auto h-6 w-6 text-[#666666]" />
              <p className="mt-2 text-sm font-medium text-[#111111]">
                No confirmed bookings yet
              </p>
              <p className="mt-1 text-xs text-[#666666]">
                Use the Jump Concierge chat widget to pick a package, select a
                date, and explicitly confirm your booking.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {bookings.map((b) => (
                <article
                  key={b.id}
                  className="rounded-2xl border border-[#E7E7E7] bg-white p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-mono text-[11px] font-semibold text-[#666666]">
                        {b.bookingRef}
                      </p>
                      <h3 className="mt-0.5 text-sm font-semibold text-[#111111]">
                        {b.experienceTitle}
                      </h3>
                      <p className="text-xs text-[#666666]">
                        {b.packageName} · {b.destination}
                      </p>
                    </div>
                    <span className="rounded-full bg-[#111111] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                      Confirmed
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[#E7E7E7] pt-2.5 text-xs">
                    <div>
                      <span className="text-[#666666]">Date: </span>
                      <span className="font-medium text-[#111111]">
                        {b.jumpDate}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#666666]">Jumpers: </span>
                      <span className="font-medium text-[#111111]">
                        {b.jumpers}
                      </span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-[#666666]">Guest: </span>
                      <span className="font-medium text-[#111111]">
                        {b.fullName} ({b.phone})
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
