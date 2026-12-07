"use client";

import { useChat } from "@ai-sdk/react";
import {
  DefaultChatTransport,
  getToolName,
  isTextUIPart,
  isToolUIPart,
  type UIMessage,
} from "ai";
import {
  ArrowUp,
  MessageSquare,
  RotateCcw,
  Square,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { BRAND } from "@/data/knowledge";
import { BookingCard } from "./BookingCard";
import { OPEN_CHAT_EVENT, type OpenChatDetail } from "./chatEvents";
import { HumanSupportCard } from "./HumanSupportCard";
import { MediaGalleryCard } from "./MediaGalleryCard";
import { PackageCards } from "./PackageCards";
import type {
  OfferHumanSupportOutput,
  PackageCardItem,
  PrepareBookingOutput,
  ShowMediaOutput,
  ShowPackagesOutput,
} from "./types";

const STARTER_PROMPTS = [
  "I've never skydived before — compare tandem packages",
  "Show me real jump videos and photos from Pattaya & Mount Abu",
  "I want to book a Mount Abu tandem jump",
  "Do you have skydiving packages in Bali or Russia?",
];

function FormattedText({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <div className="space-y-1.5 text-[13.5px] leading-relaxed text-[#111111]">
      {lines.map((line, index) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={index} className="h-1" />;

        const isBullet = /^[-*•]\s+/.test(trimmed);
        const content = isBullet ? trimmed.replace(/^[-*•]\s+/, "") : trimmed;
        const segments = content.split(/(\*\*[^*]+\*\*)/g);

        const rendered = segments.map((segment, segIdx) => {
          if (segment.startsWith("**") && segment.endsWith("**")) {
            return (
              <strong key={segIdx} className="font-semibold text-[#111111]">
                {segment.slice(2, -2)}
              </strong>
            );
          }
          return <span key={segIdx}>{segment}</span>;
        });

        if (isBullet) {
          return (
            <div key={index} className="flex items-start gap-2 pl-1">
              <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[#111111]" />
              <span>{rendered}</span>
            </div>
          );
        }

        return <p key={index}>{rendered}</p>;
      })}
    </div>
  );
}

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const scrollAnchorRef = useRef<HTMLDivElement>(null);

  const transport = useMemo(
    () => new DefaultChatTransport({ api: "/api/chat" }),
    []
  );

  const { messages, sendMessage, status, error, stop, setMessages, clearError } =
    useChat({ transport });

  const isBusy = status === "submitted" || status === "streaming";

  useEffect(() => {
    const handleOpenEvent = (event: Event) => {
      const custom = event as CustomEvent<OpenChatDetail>;
      setIsOpen(true);
      const prompt = custom.detail?.prompt?.trim();
      if (prompt) {
        clearError();
        void sendMessage({ text: prompt });
      }
    };

    window.addEventListener(OPEN_CHAT_EVENT, handleOpenEvent);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, handleOpenEvent);
  }, [clearError, sendMessage]);

  useEffect(() => {
    if (!isOpen) return;
    scrollAnchorRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen, status]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isBusy) return;
    clearError();
    setInput("");
    void sendMessage({ text: trimmed });
  };

  const handleQuickPrompt = (prompt: string) => {
    if (isBusy) return;
    clearError();
    void sendMessage({ text: prompt });
  };

  const handleBookPackage = (item: PackageCardItem) => {
    if (isBusy) return;
    clearError();
    void sendMessage({
      text: `I want to book the ${item.packageName} package for ${item.experienceTitle} (${item.packageId}). Please open the booking card.`,
    });
  };

  const handleAskMedia = (destination: string) => {
    if (isBusy) return;
    clearError();
    void sendMessage({
      text: `Show me real jump photos and videos from ${destination}.`,
    });
  };

  const handleReset = () => {
    if (isBusy) stop();
    clearError();
    setMessages([]);
  };

  const renderMessagePart = (
    message: UIMessage,
    part: UIMessage["parts"][number],
    partIdx: number
  ) => {
    if (isTextUIPart(part)) {
      if (!part.text.trim()) return null;
      if (message.role === "user") {
        return (
          <div
            key={partIdx}
            className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-[#111111] px-3.5 py-2.5 text-[13.5px] leading-relaxed text-white"
          >
            {part.text}
          </div>
        );
      }

      return (
        <div
          key={partIdx}
          className="max-w-[94%] rounded-2xl rounded-bl-sm border border-[#E7E7E7] bg-[#F5F5F5] px-3.5 py-2.5"
        >
          <FormattedText text={part.text} />
        </div>
      );
    }

    if (isToolUIPart(part)) {
      const toolName = getToolName(part);
      if (part.state !== "output-available") {
        return (
          <div
            key={partIdx}
            className="my-2 inline-flex items-center gap-2 rounded-full border border-[#E7E7E7] bg-white px-3 py-1.5 text-xs text-[#666666]"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#111111]" />
            <span>
              {toolName === "showPackages" && "Checking published packages..."}
              {toolName === "showMedia" && "Loading jump photos & videos..."}
              {toolName === "prepareBooking" && "Preparing booking card..."}
              {toolName === "offerHumanSupport" && "Connecting callback form..."}
              {![
                "showPackages",
                "showMedia",
                "prepareBooking",
                "offerHumanSupport",
              ].includes(toolName) && "Checking Greedy Adventures catalog..."}
            </span>
          </div>
        );
      }

      if (toolName === "showPackages") {
        return (
          <PackageCards
            key={partIdx}
            data={part.output as ShowPackagesOutput}
            onBookPackage={handleBookPackage}
            onAskMedia={handleAskMedia}
          />
        );
      }

      if (toolName === "showMedia") {
        return (
          <MediaGalleryCard
            key={partIdx}
            data={part.output as ShowMediaOutput}
          />
        );
      }

      if (toolName === "prepareBooking") {
        return (
          <BookingCard
            key={partIdx}
            data={part.output as PrepareBookingOutput}
          />
        );
      }

      if (toolName === "offerHumanSupport") {
        return (
          <HumanSupportCard
            key={partIdx}
            data={part.output as OfferHumanSupportOutput}
          />
        );
      }
    }

    return null;
  };

  return (
    <>
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open Greedy Adventures booking assistant"
          className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#111111] px-5 py-3.5 text-sm font-medium text-white shadow-[0_12px_32px_rgba(17,17,17,0.22)] transition-transform hover:-translate-y-0.5 hover:bg-[#262626]"
        >
          <MessageSquare className="h-4 w-4" strokeWidth={2} />
          <span>Plan your jump</span>
        </button>
      )}

      {isOpen && (
        <section
          aria-label="Greedy Adventures Jump Assistant"
          className="fixed inset-x-3 bottom-3 top-16 z-50 flex flex-col overflow-hidden rounded-2xl border border-[#E7E7E7] bg-white shadow-[0_24px_64px_rgba(17,17,17,0.18)] sm:inset-auto sm:bottom-5 sm:right-5 sm:h-[650px] sm:max-h-[85vh] sm:w-[440px]"
        >
          {/* Header */}
          <header className="flex items-center justify-between border-b border-[#E7E7E7] bg-white px-4 py-3.5">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#111111] p-1.5">
                <img
                  src={BRAND.logoUrl}
                  alt="Greedy Adventures"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <h2 className="font-display text-xl uppercase leading-none tracking-[0.03em] text-[#111111]">
                  Jump Concierge
                </h2>
                <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[#666666]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#111111]" />
                  <span>Grounded on greedyadventures.com</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  title="New conversation"
                  aria-label="New conversation"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[#666666] transition-colors hover:bg-[#F5F5F5] hover:text-[#111111]"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat assistant"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#666666] transition-colors hover:bg-[#F5F5F5] hover:text-[#111111]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </header>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4">
            {messages.length === 0 ? (
              <div className="space-y-4">
                <div className="rounded-2xl border border-[#E7E7E7] bg-[#F5F5F5] p-4">
                  <p className="font-display text-2xl uppercase leading-none tracking-[0.02em] text-[#111111]">
                    First jump? Start here.
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#666666]">
                    Ask me to compare Dubai, Pattaya, Mount Abu, or Pokhara,
                    watch real jump videos, check weight and weather policies,
                    or pick a date. I only answer from verified Greedy
                    Adventures info—if I&apos;m unsure, I&apos;ll connect you to
                    a human.
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#666666]">
                    Try asking
                  </p>
                  <div className="flex flex-col gap-1.5">
                    {STARTER_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => handleQuickPrompt(prompt)}
                        className="rounded-xl border border-[#E7E7E7] bg-white px-3.5 py-2.5 text-left text-xs font-medium text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#F5F5F5]"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((message) => (
                  <div key={message.id} className="space-y-2">
                    {message.parts.map((part, idx) =>
                      renderMessagePart(message, part, idx)
                    )}
                  </div>
                ))}

                {isBusy &&
                  messages[messages.length - 1]?.role === "user" && (
                    <div className="inline-flex items-center gap-1.5 rounded-2xl border border-[#E7E7E7] bg-[#F5F5F5] px-3.5 py-2.5">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#111111]" />
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#111111] [animation-delay:150ms]" />
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#111111] [animation-delay:300ms]" />
                    </div>
                  )}
              </div>
            )}

            {error && (
              <div className="mt-3 rounded-2xl border border-[#111111] bg-[#F5F5F5] p-3 text-xs text-[#111111]">
                <p className="font-semibold">Assistant unavailable right now</p>
                <p className="mt-1 text-[#666666]">
                  {error.message ||
                    "Check GOOGLE_GENERATIVE_AI_API_KEY in your environment."}
                </p>
              </div>
            )}

            <div ref={scrollAnchorRef} />
          </div>

          {/* Composer */}
          <form
            onSubmit={handleSubmit}
            className="border-t border-[#E7E7E7] bg-white p-3"
          >
            <div className="flex items-center gap-2 rounded-full border border-[#E7E7E7] bg-[#F5F5F5] py-1.5 pl-4 pr-1.5 focus-within:border-[#111111] focus-within:bg-white">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about packages, videos, weight limits, dates..."
                className="flex-1 bg-transparent text-xs text-[#111111] placeholder:text-[#666666] focus:outline-none"
              />
              {isBusy ? (
                <button
                  type="button"
                  onClick={() => stop()}
                  aria-label="Stop response"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#111111] text-white"
                >
                  <Square className="h-3 w-3 fill-current" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!input.trim()}
                  aria-label="Send message"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#111111] text-white transition-colors hover:bg-[#262626] disabled:bg-[#E7E7E7] disabled:text-[#666666]"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
              )}
            </div>
          </form>
        </section>
      )}
    </>
  );
}
