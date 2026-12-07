"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, MessageSquare, Play } from "lucide-react";
import {
  BLOG_POSTS,
  BRAND,
  DESTINATIONS,
  EXPERIENCES,
  VIDEO_REELS,
  WHY_PILLARS,
} from "@/data/knowledge";
import { openJumpChat } from "@/components/chat/chatEvents";
import { BookingsDrawer } from "./BookingsDrawer";

export function GreedyHomepage() {
  const [scrolled, setScrolled] = useState(false);
  const [bookingsOpen, setBookingsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const tandemExperiences = EXPERIENCES.filter((e) => e.category === "tandem");
  const courseExperiences = EXPERIENCES.filter((e) => e.category === "course");

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      {/* Fixed Navigation matching greedyadventures.com */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
          scrolled
            ? "border-b border-[#E7E7E7] bg-white/95 text-[#111111] backdrop-blur-sm"
            : "bg-black/25 text-white"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-2.5">
            <img
              src={BRAND.logoUrl}
              alt="Greedy Adventures"
              className={`h-8 w-auto object-contain ${
                scrolled ? "brightness-0" : ""
              }`}
            />
            <span className="font-display text-xl uppercase tracking-[0.04em]">
              Greedy Adventures
            </span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 text-sm font-medium md:flex"
          >
            <a
              href="#destinations"
              className="transition-opacity hover:opacity-70"
            >
              Destinations
            </a>
            <a href="#learn" className="transition-opacity hover:opacity-70">
              Learn
            </a>
            <a href="#memories" className="transition-opacity hover:opacity-70">
              Memories
            </a>
            <a href="#blog" className="transition-opacity hover:opacity-70">
              Blog
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setBookingsOpen(true)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                scrolled
                  ? "border border-[#E7E7E7] text-[#111111] hover:bg-[#F5F5F5]"
                  : "border border-white/40 text-white hover:bg-white/15"
              }`}
            >
              My bookings
            </button>
            <button
              type="button"
              onClick={() => openJumpChat()}
              className={`hidden items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-colors sm:inline-flex ${
                scrolled
                  ? "bg-[#111111] text-white hover:bg-[#262626]"
                  : "bg-white text-[#111111] hover:bg-[#F5F5F5]"
              }`}
            >
              <MessageSquare className="h-3.5 w-3.5" />
              Ask assistant
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative flex min-h-[82vh] items-end overflow-hidden bg-[#111111] pb-16 pt-28 sm:min-h-[86vh] sm:pb-20">
          <img
            src={BRAND.heroImageUrl}
            alt={BRAND.heroImageAlt}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/35" />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h1 className="font-display text-[60px] uppercase leading-[0.9] tracking-[0.01em] text-white sm:text-[84px] lg:text-[98px]">
                FIND YOUR KIND OF ADVENTURE
              </h1>
              <p className="mt-4 text-lg font-normal text-white/90 sm:text-xl">
                {BRAND.heroSubtitle}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#destinations"
                  className="rounded-full bg-white px-6 py-3 text-sm font-medium text-[#111111] transition-colors hover:bg-[#F5F5F5]"
                >
                  Destinations
                </a>
                <a
                  href="#learn"
                  className="rounded-full border border-white/60 bg-black/25 px-6 py-3 text-sm font-medium text-white backdrop-blur-xs transition-colors hover:bg-white/15"
                >
                  Learn
                </a>
                <button
                  type="button"
                  onClick={() =>
                    openJumpChat(
                      "I've never skydived before — help me choose my first jump package."
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#262626]"
                >
                  <MessageSquare className="h-4 w-4" />
                  Chat to pick a jump
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* WHERE TO NEXT? */}
        <section
          id="destinations"
          className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        >
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-4xl uppercase leading-none tracking-[0.02em] text-[#111111] sm:text-5xl">
              WHERE TO NEXT?
            </h2>
            <button
              type="button"
              onClick={() =>
                openJumpChat("Compare all Greedy Adventures destinations for a first-timer.")
              }
              className="text-xs font-medium text-[#666666] underline-offset-4 hover:text-[#111111] hover:underline"
            >
              Ask assistant to compare
            </button>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {DESTINATIONS.map((dest) => (
              <button
                key={dest.id}
                type="button"
                onClick={() =>
                  openJumpChat(
                    dest.hasLivePackages
                      ? `Tell me about skydiving in ${dest.name} and show the available packages.`
                      : `Do you have skydiving packages or prices in ${dest.name} yet?`
                  )
                }
                className="group overflow-hidden rounded-2xl border border-[#E7E7E7] bg-white text-left transition-colors hover:border-[#111111]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F5F5F5]">
                  <img
                    src={dest.imageUrl}
                    alt={dest.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                  <div className="absolute left-3 top-3 h-7 w-7 overflow-hidden rounded-full border-2 border-white bg-white shadow-xs">
                    <img
                      src={dest.flagUrl}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="p-3.5">
                  <h3 className="font-display text-2xl uppercase leading-none tracking-[0.02em] text-[#111111]">
                    {dest.name}
                  </h3>
                  {dest.hasLivePackages ? (
                    <div className="mt-2.5 grid grid-cols-2 gap-2 border-t border-[#E7E7E7] pt-2.5">
                      <div>
                        <p className="text-[10px] font-medium uppercase tracking-wider text-[#666666]">
                          Altitude
                        </p>
                        <p className="text-xs font-semibold text-[#111111]">
                          {dest.altitude}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] font-medium uppercase tracking-wider text-[#666666]">
                          From
                        </p>
                        <p className="text-xs font-semibold text-[#111111]">
                          {dest.startingPrice}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <p className="mt-2.5 border-t border-[#E7E7E7] pt-2.5 text-[11px] text-[#666666]">
                      Ask coordinator for updates
                    </p>
                  )}
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* WHY GREEDY ADVENTURES */}
        <section className="border-y border-[#E7E7E7] bg-[#F5F5F5] py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#666666]">
              WHY GREEDY ADVENTURES
            </p>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {WHY_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-[#E7E7E7] bg-white p-5"
                >
                  <h3 className="text-base font-semibold text-[#111111]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#666666]">
                    {pillar.subtitle}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PICK YOUR FIRST JUMP */}
        <section
          id="experiences"
          className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#666666]">
            Experiences
          </p>
          <h2 className="mt-1 font-display text-4xl uppercase leading-none tracking-[0.02em] text-[#111111] sm:text-5xl">
            PICK YOUR FIRST JUMP
          </h2>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {tandemExperiences.map((exp) => (
              <article
                key={exp.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E7E7E7] bg-white transition-colors hover:border-[#111111]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#F5F5F5]">
                  <img
                    src={exp.heroImage}
                    alt={exp.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-medium text-[#111111]">
                    {exp.duration}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <h3 className="text-base font-semibold leading-snug text-[#111111]">
                    {exp.title}
                  </h3>
                  <ul className="mt-2 space-y-1 text-xs text-[#666666]">
                    {exp.subtitleTags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-4">
                    <div className="flex items-end justify-between border-t border-[#E7E7E7] pt-3">
                      <div>
                        <p className="text-[11px] text-[#666666]">From</p>
                        <p className="text-base font-semibold text-[#111111]">
                          {exp.startingPriceDisplay}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs font-medium text-[#666666]">
                        <img
                          src={exp.flagUrl}
                          alt=""
                          className="h-3.5 w-4 rounded-[2px] object-cover"
                        />
                        <span>{exp.destinationLabel}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        openJumpChat(
                          `Show me all packages and details for ${exp.title} in ${exp.destinationLabel}.`
                        )
                      }
                      className="mt-3 w-full rounded-full bg-[#111111] py-2 text-xs font-medium text-white transition-colors hover:bg-[#262626]"
                    >
                      Explore &amp; book in chat
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* READY TO JUMP ON YOUR OWN? */}
        <section
          id="learn"
          className="border-t border-[#E7E7E7] bg-[#F5F5F5] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#666666]">
              Learn
            </p>
            <h2 className="mt-1 font-display text-4xl uppercase leading-none tracking-[0.02em] text-[#111111] sm:text-5xl">
              READY TO JUMP ON YOUR OWN?
            </h2>

            <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
              {courseExperiences.map((course) => (
                <article
                  key={course.slug}
                  className="grid overflow-hidden rounded-2xl border border-[#E7E7E7] bg-white sm:grid-cols-5"
                >
                  <div className="relative min-h-[210px] bg-[#111111] sm:col-span-2">
                    <img
                      src={course.heroImage}
                      alt={course.title}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-medium text-[#111111]">
                      {course.duration}
                    </span>
                  </div>

                  <div className="flex flex-col p-5 sm:col-span-3">
                    <div className="flex items-center gap-1.5 text-xs text-[#666666]">
                      <img
                        src={course.flagUrl}
                        alt=""
                        className="h-3.5 w-4 rounded-[2px] object-cover"
                      />
                      <span>
                        {course.destinationLabel}, {course.country}
                      </span>
                    </div>
                    <h3 className="mt-1 text-xl font-semibold text-[#111111]">
                      {course.title}
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {course.subtitleTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#F5F5F5] px-2.5 py-0.5 text-[11px] font-medium text-[#111111]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-[#666666]">
                      {course.overview}
                    </p>

                    <div className="mt-auto flex items-center justify-between border-t border-[#E7E7E7] pt-4">
                      <div>
                        <p className="text-[11px] text-[#666666]">From</p>
                        <p className="text-lg font-semibold text-[#111111]">
                          {course.startingPriceDisplay}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          openJumpChat(
                            `Explain the ${course.title} in Pattaya — what is included, excluded, and how do I book?`
                          )
                        }
                        className="rounded-full bg-[#111111] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#262626]"
                      >
                        Ask about course
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FROM THE PLANE DOOR */}
        <section
          id="memories"
          className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#666666]">
                Memories
              </p>
              <h2 className="mt-1 font-display text-4xl uppercase leading-none tracking-[0.02em] text-[#111111] sm:text-5xl">
                FROM THE PLANE DOOR
              </h2>
            </div>
            <button
              type="button"
              onClick={() =>
                openJumpChat("Show me real jump videos and photos in the chat.")
              }
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E7E7E7] px-4 py-2 text-xs font-medium text-[#111111] hover:border-[#111111]"
            >
              <Play className="h-3.5 w-3.5" />
              Watch inside chat
            </button>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {VIDEO_REELS.map((reel) => (
              <article
                key={reel.id}
                className="overflow-hidden rounded-2xl border border-[#E7E7E7] bg-white"
              >
                <div className="aspect-[16/10] bg-[#111111]">
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster={reel.posterImage}
                    className="h-full w-full object-cover"
                  >
                    <source src={reel.videoUrl} type="video/mp4" />
                  </video>
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#111111]">
                    <img
                      src={reel.flagUrl}
                      alt=""
                      className="h-4 w-4 rounded-full object-cover"
                    />
                    <span>{reel.country}</span>
                    <span className="font-normal text-[#666666]">
                      · {reel.categoryLabel}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-[#666666]">{reel.caption}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* FROM THE BLOG */}
        <section
          id="blog"
          className="border-t border-[#E7E7E7] bg-[#F5F5F5] py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#666666]">
              From the blog
            </p>
            <h2 className="mt-1 font-display text-4xl uppercase leading-none tracking-[0.02em] text-[#111111] sm:text-5xl">
              READ BEFORE YOU JUMP
            </h2>

            <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
              {BLOG_POSTS.map((post) => (
                <a
                  key={post.title}
                  href={post.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group overflow-hidden rounded-2xl border border-[#E7E7E7] bg-white transition-colors hover:border-[#111111]"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#F5F5F5]">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex items-start justify-between gap-3 p-4">
                    <h3 className="text-sm font-semibold leading-snug text-[#111111]">
                      {post.title}
                    </h3>
                    <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#666666] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#111111]" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* NERVOUS? GOOD. ASK AWAY. */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#111111] px-6 py-12 text-white sm:px-12 sm:py-16">
            <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
              <div className="max-w-xl">
                <h2 className="font-display text-5xl uppercase leading-[0.92] tracking-[0.02em] sm:text-7xl">
                  NERVOUS? GOOD. ASK AWAY.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">
                  The questions first-timers ask most. Anything else, leave your
                  number and a real person calls you back.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openJumpChat()}
                  className="rounded-full bg-white px-6 py-3 text-sm font-medium text-[#111111] transition-colors hover:bg-[#F5F5F5]"
                >
                  Ask us anything
                </button>
                <button
                  type="button"
                  onClick={() =>
                    openJumpChat("I'd like to talk to a human and request a call back.")
                  }
                  className="rounded-full border border-white/30 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
                >
                  Request a call back
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E7E7E7] bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            <div className="col-span-2 sm:col-span-1">
              <p className="font-display text-2xl uppercase tracking-[0.03em] text-[#111111]">
                Greedy Adventures
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#666666]">
                Skydive around the world. Licensed dropzones, transparent
                pricing, free weather reschedules.
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#111111]">
                Destinations
              </p>
              <ul className="mt-3 space-y-2 text-xs text-[#666666]">
                {DESTINATIONS.map((d) => (
                  <li key={d.id}>
                    <button
                      type="button"
                      onClick={() =>
                        openJumpChat(`Tell me about skydiving in ${d.name}.`)
                      }
                      className="hover:text-[#111111]"
                    >
                      {d.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#111111]">
                Company
              </p>
              <ul className="mt-3 space-y-2 text-xs text-[#666666]">
                <li>
                  <a href="#memories" className="hover:text-[#111111]">
                    Memories
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      openJumpChat("I want to contact Greedy Adventures.")
                    }
                    className="hover:text-[#111111]"
                  >
                    Contact us
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#111111]">
                Help
              </p>
              <ul className="mt-3 space-y-2 text-xs text-[#666666]">
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      openJumpChat(
                        "What is Greedy Adventures' weather and cancellation policy?"
                      )
                    }
                    className="hover:text-[#111111]"
                  >
                    Cancellations
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setBookingsOpen(true)}
                    className="hover:text-[#111111]"
                  >
                    My bookings
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-[#E7E7E7] pt-6 text-xs text-[#666666] sm:flex-row sm:items-center">
            <p>© 2026 Greedy Adventures · Homepage replica + AI Booking Assistant</p>
            <p>Support: {BRAND.supportEmail}</p>
          </div>
        </div>
      </footer>

      <BookingsDrawer
        open={bookingsOpen}
        onClose={() => setBookingsOpen(false)}
      />
    </div>
  );
}
