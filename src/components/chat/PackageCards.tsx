"use client";

import { Calendar, Check, Film } from "lucide-react";
import type { PackageCardItem, ShowPackagesOutput } from "./types";

interface PackageCardsProps {
  data: ShowPackagesOutput;
  onBookPackage: (item: PackageCardItem) => void;
  onAskMedia: (destination: string) => void;
}

export function PackageCards({
  data,
  onBookPackage,
  onAskMedia,
}: PackageCardsProps) {
  if (!data.items || data.items.length === 0) return null;

  return (
    <div className="my-2.5 space-y-2.5">
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#666666]">
          {data.heading}
        </p>
        <span className="text-[11px] text-[#666666]">
          {data.items.length} {data.items.length === 1 ? "option" : "options"}
        </span>
      </div>

      <div className="space-y-2.5">
        {data.items.map((item) => (
          <article
            key={item.packageId}
            className="overflow-hidden rounded-2xl border border-[#E7E7E7] bg-white"
          >
            <div className="relative h-36 w-full overflow-hidden bg-[#F5F5F5]">
              <img
                src={item.heroImage}
                alt={`${item.experienceTitle} — ${item.packageName}`}
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-black/60 px-3 py-2 text-white">
                <div className="flex items-center gap-1.5 text-xs font-medium">
                  <img
                    src={item.flagUrl}
                    alt=""
                    className="h-3.5 w-4 rounded-[2px] object-cover"
                  />
                  <span>{item.destination}</span>
                  <span className="text-white/60">·</span>
                  <span className="text-white/90">{item.duration}</span>
                </div>
                {item.badge && (
                  <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#111111]">
                    {item.badge}
                  </span>
                )}
              </div>
            </div>

            <div className="p-3.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[11px] font-medium text-[#666666]">
                    {item.experienceTitle}
                  </p>
                  <h4 className="mt-0.5 text-[15px] font-semibold leading-snug text-[#111111]">
                    {item.packageName}
                  </h4>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-base font-semibold tracking-tight text-[#111111]">
                    {item.priceDisplay}
                  </p>
                  <p className="text-[11px] text-[#666666]">per person</p>
                </div>
              </div>

              <p className="mt-1.5 text-xs leading-relaxed text-[#666666]">
                {item.summary}
              </p>

              <ul className="mt-2.5 space-y-1 border-t border-[#E7E7E7] pt-2.5">
                {item.inclusions.slice(0, 5).map((inc) => (
                  <li
                    key={inc}
                    className="flex items-start gap-1.5 text-xs text-[#111111]"
                  >
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#111111]"
                      strokeWidth={2.2}
                    />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>

              {item.notIncludedNote && (
                <p className="mt-2 rounded-lg bg-[#F5F5F5] px-2.5 py-1.5 text-[11px] text-[#666666]">
                  Note: {item.notIncludedNote}
                </p>
              )}

              <div className="mt-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onBookPackage(item)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#111111] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#262626]"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  Pick date &amp; book
                </button>
                <button
                  type="button"
                  onClick={() => onAskMedia(item.destination)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#E7E7E7] bg-white px-3 py-2 text-xs font-medium text-[#111111] transition-colors hover:bg-[#F5F5F5]"
                >
                  <Film className="h-3.5 w-3.5" />
                  Media
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
