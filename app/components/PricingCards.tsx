"use client";

import { fadeUp, stagger, viewport } from "@/lib/motion";
import { Instrument_Serif } from "next/font/google";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useRef, type MouseEvent, type ReactNode } from "react";

const stats = [
  {
    title: "Collect Data. Capture Signatures. Instantly.",
    description:
      "Build powerful, customizable forms and share them anywhere. Every submission becomes a signed, ready-to-use document.",
    list: null,
    color: "bg-violet-300",
    bodycolor: "bg-[#F6F0FF]",
  },
  {
    title: "Built with Security at Its Core",
    description: null,
    list: [
      "Encrypted document storage",
      "Identity verification options",
      "Audit trails for every signature",
    ],
    color: "bg-sky-300",
    bodycolor: "bg-[#F0FAFF]",
  },
  {
    title: "Works Well with your Workflow",
    description:
      "Connect LuliSign with your favorite tools and automate your document processes.",
    list: null,
    color: "bg-rose-300",
    bodycolor: "bg-[#FFF0F0]",
  },
];
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
});

function TiltCard({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 200, damping: 22 });
  const rotateY = useSpring(ry, { stiffness: 200, damping: 22 });

  function onMove(event: MouseEvent<HTMLDivElement>) {
    if (reduced || !ref.current) return;
    if (window.matchMedia("(max-width: 767px)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    ry.set((px - 0.5) * 10);
    rx.set((0.5 - py) * 8);
  }

  function onLeave() {
    rx.set(0);
    ry.set(0);
  }

  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      whileHover={reduced ? undefined : { y: -6 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col shadow-transparent transition-shadow duration-300 hover:shadow-[0_18px_40px_-18px_rgba(23,23,23,0.28)]"
    >
      {children}
    </motion.div>
  );
}

export default function PricingCards() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-24">
      <motion.div
        className="grid gap-6 md:grid-cols-3"
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={stagger}
      >
        {stats.map((item) => (
          <TiltCard key={item.title}>
            <div
              className={`animate-shine relative h-[160px] overflow-hidden ${item.color}`}
            >
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(255,255,255,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.45) 1px, transparent 1px)",
                  backgroundSize: "56px 56px",
                }}
              />
            </div>

            <div
              className={`flex-1 border border-border border-t-0 p-6 ${item.bodycolor}`}
            >
              <h3
                className={`${instrumentSerif.className} text-[28px] font-normal leading-[1.2] text-foreground`}
              >
                {item.title}
              </h3>

              {item.description && (
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              )}

              {item.list && (
                <ol className="mt-4 space-y-1 text-sm leading-relaxed text-muted-foreground">
                  {item.list.map((line, i) => (
                    <li key={line} className="list-none">
                      {i + 1}. {line}
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </TiltCard>
        ))}
      </motion.div>
    </section>
  );
}
