"use client";

import { fadeUp, stagger, viewport } from "@/lib/motion";
import { Instrument_Serif } from "next/font/google";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
});

type IconProps = { className?: string };

function UploadIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M9 8.5h9.2L23 13.2V24.6c0 .77-.62 1.4-1.4 1.4H9c-.78 0-1.4-.63-1.4-1.4V9.9c0-.77.62-1.4 1.4-1.4Z"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinejoin="round"
      />
      <path
        d="M18.15 8.5v4.75H23"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinejoin="round"
      />
      <path
        d="M12.35 19.6V7.4M12.35 7.4 9.7 10M12.35 7.4 15 10"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SignersIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="10.2"
        cy="11.1"
        r="3.05"
        stroke="currentColor"
        strokeWidth="1.55"
      />
      <circle
        cx="21.8"
        cy="11.1"
        r="3.05"
        stroke="currentColor"
        strokeWidth="1.55"
      />
      <circle
        cx="16"
        cy="14.35"
        r="3.2"
        stroke="currentColor"
        strokeWidth="1.55"
      />
      <path
        d="M5.6 23.4c.55-3.15 2.85-5.05 5.7-5.05"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
      />
      <path
        d="M26.4 23.4c-.55-3.15-2.85-5.05-5.7-5.05"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
      />
      <path
        d="M11.15 22.85c.7-2.55 2.45-4.05 4.85-4.05s4.15 1.5 4.85 4.05"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
      />
    </svg>
  );
}

function FieldsIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="6.5"
        y="6.5"
        width="19"
        height="19"
        rx="4.25"
        stroke="currentColor"
        strokeWidth="1.55"
      />
      <path
        d="M13.25 21.1 16.5 11.15 19.75 21.1"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.35 17.4h4.3"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
      />
      <path
        d="M21.35 10.75v10.5M19.95 10.75h2.8M19.95 21.25h2.8"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SendIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M9 7.25h9.15L22.75 12v12.75A1.5 1.5 0 0 1 21.25 26.25H9A1.5 1.5 0 0 1 7.5 24.75V8.75A1.5 1.5 0 0 1 9 7.25Z"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinejoin="round"
      />
      <path
        d="M18.1 7.25V12h4.65"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinejoin="round"
      />
      <path
        d="M11.2 19.4H24.2M21.15 16.45 24.2 19.4 21.15 22.35"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const steps = [
  {
    number: "01",
    title: "Upload document",
    badge: "#274BFF",
    body: "#EDF0FF",
    icon: "#7C8DF7",
    Icon: UploadIcon,
  },
  {
    number: "02",
    title: "Add signers",
    badge: "#CAA5FF",
    body: "#F8F5FE",
    icon: "#C9B3F0",
    Icon: SignersIcon,
  },
  {
    number: "03",
    title: "Review",
    badge: "#E9DA97",
    body: "#FFFADD",
    icon: "#E2D08A",
    Icon: FieldsIcon,
  },
  {
    number: "04",
    title: "Send",
    badge: "#94E7D7",
    body: "#F0FAF9",
    icon: "#9CCFC4",
    Icon: SendIcon,
  },
] as const;

export default function Steps() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (paused || reduced) return;
    const id = window.setInterval(() => {
      setActive((index) => (index + 1) % steps.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, [paused, reduced]);

  return (
    <section className="relative w-full overflow-hidden bg-white py-24 lg:py-32">
      <div
        aria-hidden="true"
        className="animate-grid-pan pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, #E8EBF6 1px, transparent 1px), linear-gradient(to bottom, #E8EBF6 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className={`text-center text-[28px] leading-none text-brand-grey900 sm:text-[32px] ${instrumentSerif.className}`}
        >
          4 Easy steps to use
        </motion.h2>

        <motion.div
          className="mt-12 flex justify-center sm:mt-14"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={stagger}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div
            className="flex shadow-[0_18px_50px_-12px_rgba(23,23,23,0.12)]"
            role="list"
          >
            {steps.map((step, index) => {
              const isActive = active === index;
              const Icon = step.Icon;

              return (
                <motion.button
                  key={step.number}
                  type="button"
                  role="listitem"
                  variants={fadeUp}
                  aria-current={isActive ? "step" : undefined}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => {
                    setPaused(true);
                    setActive(index);
                  }}
                  onBlur={() => setPaused(false)}
                  onClick={() => setActive(index)}
                  className={`relative h-[220px] shrink-0 cursor-pointer overflow-hidden border-0 p-0 text-left transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#274BFF] sm:h-[268px] ${
                    isActive ? "w-[148px] sm:w-[200px]" : "w-[70px] sm:w-24"
                  }`}
                  style={{
                    backgroundColor: step.body,
                    color: step.icon,
                  }}
                >
                  <span
                    className={`absolute left-0 top-0 z-10 flex size-12 items-center justify-center text-[22px] leading-none text-white sm:size-14 sm:text-[26px] ${instrumentSerif.className}`}
                    style={{ backgroundColor: step.badge }}
                  >
                    {step.number}
                  </span>

                  <div className="flex h-full flex-col">
                    <div className="h-12 shrink-0 sm:h-14" />
                    <div className="flex flex-1 flex-col items-center justify-center px-2 pb-3">
                      <Icon className="size-11 sm:size-12" />
                      <span
                        className={`w-[5.6rem] overflow-hidden text-center font-inter text-[13px] leading-tight transition-all duration-300 ${
                          isActive
                            ? "mt-3 max-h-10 opacity-100"
                            : "mt-0 max-h-0 opacity-0"
                        }`}
                        style={{ color: "#717684" }}
                      >
                        {step.title}
                      </span>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
