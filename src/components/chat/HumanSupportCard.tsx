"use client";

import { useState } from "react";
import { CheckCircle2, Mail, PhoneCall } from "lucide-react";
import type { OfferHumanSupportOutput } from "./types";

interface HumanSupportCardProps {
  data: OfferHumanSupportOutput;
}

export function HumanSupportCard({ data }: HumanSupportCardProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [question, setQuestion] = useState(data.prefilledQuestion || "");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/callbacks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          question: question.trim(),
        }),
      });
      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setError(payload.error || "Could not submit your callback request.");
        return;
      }
      setSubmitted(true);
    } catch {
      setError("Network error while sending callback request.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="my-2.5 rounded-2xl border border-[#111111] bg-white p-4">
        <div className="flex items-start gap-2.5">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#111111]" />
          <div>
            <p className="text-xs font-semibold text-[#111111]">
              Callback requested
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#666666]">
              A real person from Greedy Adventures will reach out to{" "}
              <span className="font-medium text-[#111111]">{phone}</span>. You
              can also email{" "}
              <a
                href={`mailto:${data.supportEmail}`}
                className="underline text-[#111111]"
              >
                {data.supportEmail}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="my-2.5 rounded-2xl border border-[#E7E7E7] bg-[#F5F5F5] p-4">
      <div className="flex items-start gap-2.5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#111111] text-white">
          <PhoneCall className="h-4 w-4" />
        </div>
        <div>
          <h4 className="text-sm font-semibold text-[#111111]">
            Request a call back
          </h4>
          <p className="mt-0.5 text-xs leading-relaxed text-[#666666]">
            {data.reason} Leave your number and a real person calls you back.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-3 space-y-2">
        <div className="grid grid-cols-2 gap-2">
          <input
            type="text"
            required
            placeholder="Your name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded-xl border border-[#E7E7E7] bg-white px-3 py-2 text-xs text-[#111111] placeholder:text-[#666666] focus:border-[#111111] focus:outline-none"
          />
          <input
            type="tel"
            required
            placeholder="Phone / WhatsApp"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-xl border border-[#E7E7E7] bg-white px-3 py-2 text-xs text-[#111111] placeholder:text-[#666666] focus:border-[#111111] focus:outline-none"
          />
        </div>
        <textarea
          rows={2}
          required
          placeholder="What would you like our team to confirm?"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className="w-full rounded-xl border border-[#E7E7E7] bg-white px-3 py-2 text-xs text-[#111111] placeholder:text-[#666666] focus:border-[#111111] focus:outline-none"
        />

        {error && <p className="text-xs text-[#111111]">{error}</p>}

        <div className="flex items-center justify-between gap-2 pt-1">
          <a
            href={`mailto:${data.supportEmail}`}
            className="inline-flex items-center gap-1 text-[11px] text-[#666666] hover:text-[#111111]"
          >
            <Mail className="h-3.5 w-3.5" />
            {data.supportEmail}
          </a>
          <button
            type="submit"
            disabled={submitting}
            className="rounded-full bg-[#111111] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#262626] disabled:opacity-50"
          >
            {submitting ? "Sending..." : "Request call back"}
          </button>
        </div>
      </form>
    </div>
  );
}
