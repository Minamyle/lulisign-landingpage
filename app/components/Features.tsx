"use client";

import { useState } from "react";
import { Instrument_Serif } from "next/font/google";
import { motion, useReducedMotion } from "framer-motion";
import { fadeUp, stagger, viewport } from "@/lib/motion";
import { cn } from "@/lib/utils";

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

function highlightRows(openIndex: number) {
  if (openIndex < 0) return [-1, -1] as const;
  const startRow = openIndex === 3 ? 4 : openIndex;
  return [startRow, startRow + 1] as const;
}

export default function Features() {
  const [openIndex, setOpenIndex] = useState<number>(0);
  const reduced = useReducedMotion();
  const [rowStart, rowEnd] = highlightRows(openIndex);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={stagger}
        >
          <motion.h2
            variants={fadeUp}
            className={`w-fit text-4xl leading-[1.1] text-[#171717] sm:text-5xl lg:w-[527px] lg:text-[64px] ${instrumentSerif.className}`}
          >
            Individuals &amp; Teams just love to use Lulisign
          </motion.h2>

          <motion.div variants={stagger} className="mt-10 border-t border-[#EDEDED]">
            {benefits.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  className="border-b border-[#EDEDED]"
                >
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
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="relative h-[420px] w-full overflow-hidden rounded-sm"
        >
          <div className="absolute inset-0 grid grid-cols-8 grid-rows-6">
            {Array.from({ length: 48 }).map((_, i) => {
              const row = Math.floor(i / 8);
              const highlighted = row >= rowStart && row <= rowEnd;
              return (
                <div
                  key={i}
                  className={cn(
                    "border border-[#E7E9F5] transition-colors duration-500",
                    !reduced && "grid-cell-pulse",
                    highlighted && "bg-[#274BFF]/10",
                  )}
                  style={
                    reduced
                      ? undefined
                      : {
                          animationDelay: `${(i % 8) * 0.12 + row * 0.08}s`,
                        }
                  }
                />
              );
            })}
          </div>
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute left-[6%] w-[88%] rounded-lg bg-[#274BFF]/10"
            animate={{
              top: `${(Math.max(openIndex, 0) / 4) * 70 + 8}%`,
              height: "28%",
              opacity: openIndex < 0 ? 0 : 1,
            }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/60 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
