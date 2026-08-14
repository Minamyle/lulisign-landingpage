"use client";

import { useState } from "react";
import { Instrument_Serif } from "next/font/google";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
});

type Benefit = {
  title: string;
  description: string;
  cta: string;
};

const benefits: Benefit[] = [
  {
    title: "Send Documents in Seconds",
    description:
      "Upload your document, add recipients, and send for signing instantly.",
    cta: "Try now",
  },
  {
    title: "A Seamless Signing Experience",
    description:
      "Sign documents from any device with a smooth, guided flow — no downloads or plugins required.",
    cta: "Try now",
  },
  {
    title: "Turn Forms into Signed Documents",
    description:
      "Convert PDFs and forms into fillable, signable documents in just a few clicks.",
    cta: "Try now",
  },
  {
    title: "Track Every Step",
    description:
      "Get real-time updates on who's viewed, opened, and signed your documents.",
    cta: "Try now",
  },
];

export default function Features() {
  // First item starts open, matching the mockup.
  const [openIndex, setOpenIndex] = useState<number>(0);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <h2
            className={`w-fit text-4xl leading-[1.1] text-[#171717] sm:text-5xl lg:w-[527px] lg:text-[64px] ${instrumentSerif.className}`}
          >
            Individuals &amp; Teams just love to use Lulisign
          </h2>

          <div className="mt-10 border-t border-[#EDEDED]">
            {benefits.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={item.title} className="border-b border-[#EDEDED]">
                  <button
                    type="button"
                    onClick={() => toggle(index)}
                    aria-expanded={isOpen}
                    className={`group flex w-full items-center justify-between px-2.5 py-2 text-left transition-colors ${
                      isOpen ? "bg-[#F6F8FF]" : "bg-transparent"
                    }`}
                  >
                    <h3
                      className={`text-[28px] text-brand-grey900 ${instrumentSerif.className}`}
                    >
                      {item.title}
                    </h3>
                    <span
                      className={`shrink-0 text-brand-grey900 transition-transform duration-300 ${
                        isOpen
                          ? "rotate-90 opacity-100"
                          : "opacity-0 group-hover:opacity-100"
                      }`}
                    >
                      →
                    </span>
                  </button>

                  <div
                    className={`grid overflow-hidden transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] bg-[#F6F8FF]"
                        : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="min-h-0 px-2.5 pb-1">
                      <p className="mt-1 text-sm leading-relaxed text-brand-grey600">
                        {item.description}
                      </p>
                      <button
                        type="button"
                        className="mt-3 inline-flex items-center gap-1 mb-4 rounded-full bg-[#E3E8FF] px-3 py-1 text-xs font-medium text-[#274BFF] transition-colors hover:bg-[#d3dbff]"
                      >
                        {item.cta} <span aria-hidden="true">→</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT SIDE (GRID LIKE FIGMA) */}
        <div className="relative h-[420px] w-full overflow-hidden rounded-sm">
          <div className="absolute inset-0 grid grid-cols-8 grid-rows-6">
            {Array.from({ length: 48 }).map((_, i) => (
              <div key={i} className="border border-[#E7E9F5]" />
            ))}
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/60 to-transparent" />
        </div>
      </div>
    </section>
  );
}
