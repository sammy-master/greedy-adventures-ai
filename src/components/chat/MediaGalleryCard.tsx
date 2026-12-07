"use client";

import { useState } from "react";
import { Play, X } from "lucide-react";
import type { ShowMediaOutput } from "./types";

interface MediaGalleryCardProps {
  data: ShowMediaOutput;
}

export function MediaGalleryCard({ data }: MediaGalleryCardProps) {
  const [lightboxUrl, setLightboxUrl] = useState<{
    url: string;
    alt: string;
  } | null>(null);

  const hasPhotos = data.photos && data.photos.length > 0;
  const hasVideos = data.videos && data.videos.length > 0;
  if (!hasPhotos && !hasVideos) return null;

  return (
    <div className="my-2.5 space-y-2.5">
      <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#666666]">
        {data.heading}
      </p>

      {hasVideos && (
        <div className="space-y-2">
          {data.videos.map((video) => (
            <div
              key={video.id}
              className="overflow-hidden rounded-2xl border border-[#E7E7E7] bg-white"
            >
              <div className="relative bg-[#111111]">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster={video.posterImage}
                  className="max-h-60 w-full object-cover"
                >
                  <source src={video.videoUrl} type="video/mp4" />
                  Your browser does not support video playback.
                </video>
              </div>
              <div className="flex items-start justify-between gap-2 px-3 py-2.5">
                <div>
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#111111]">
                    <img
                      src={video.flagUrl}
                      alt=""
                      className="h-3.5 w-3.5 rounded-full object-cover"
                    />
                    <span>{video.country}</span>
                    <span className="font-normal text-[#666666]">
                      · {video.categoryLabel}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-[#666666]">
                    {video.caption}
                  </p>
                </div>
                <Play className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#666666]" />
              </div>
            </div>
          ))}
        </div>
      )}

      {hasPhotos && (
        <div className="grid grid-cols-2 gap-2">
          {data.photos.map((photo, idx) => (
            <button
              key={`${photo.url}-${idx}`}
              type="button"
              onClick={() => setLightboxUrl({ url: photo.url, alt: photo.alt })}
              className="group relative overflow-hidden rounded-xl border border-[#E7E7E7] bg-[#F5F5F5] text-left"
            >
              <img
                src={photo.url}
                alt={photo.alt}
                className="h-28 w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                loading="lazy"
              />
              <div className="bg-white px-2.5 py-1.5">
                <p className="truncate text-[11px] font-medium text-[#111111]">
                  {photo.destination}
                </p>
                <p className="truncate text-[10px] text-[#666666]">
                  {photo.alt}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}

      {lightboxUrl && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4"
          onClick={() => setLightboxUrl(null)}
        >
          <div
            className="relative max-h-[85vh] max-w-2xl overflow-hidden rounded-2xl bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close photo preview"
              onClick={() => setLightboxUrl(null)}
              className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#111111] text-white"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={lightboxUrl.url}
              alt={lightboxUrl.alt}
              className="max-h-[75vh] w-full object-contain bg-[#111111]"
            />
            <p className="px-4 py-3 text-xs text-[#111111]">
              {lightboxUrl.alt}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
