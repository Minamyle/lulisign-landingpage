"use client";

import { easeOutExpo, fadeUp, scaleIn, viewport } from "@/lib/motion";
import { Caveat, Instrument_Serif } from "next/font/google";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "./Reveal";

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600"],
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
});

export default function Workflows() {
  const reduced = useReducedMotion();

  return (
    <section id="how-it-works" className="mx-auto max-w-4xl px-6 py-20 ">
      <div className="grid gap-12 lg:grid-cols-1 lg:items-center">
        <div className="mx-auto max-w-4xl px-6 text-center ">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className={`mt-4 text-4xl lg:text-[56px] w-fit lg:w-122.5 mx-auto   text-brand-grey900  sm:text-5xl ${instrumentSerif.className}`}
          >
            Document Workflows shouldn&apos;t slow you down
          </motion.h2>

          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="relative border rounded-4xl bg-red-100/50 max-w-sm flex items-center justify-center gap-3 px-6 py-3 mt-8 mx-auto overflow-hidden"
          >
            <p className={`${caveat.className} text-3xl   text-[#EC6B5E]  `}>
              Chasing signatures manually
            </p>
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute left-6 right-6 top-1/2 h-[2px] origin-left rounded-full bg-[#EC6B5E]"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: reduced ? 0 : 1 }}
              viewport={viewport}
              transition={{ delay: 0.45, duration: 0.6, ease: easeOutExpo }}
            />
          </motion.div>
          <Reveal className="mt-6 text-base font-geist-sans lg:w-md  text-muted-foreground mx-auto">
            With LuliSign, everything happens in one place, — from sending to
            signing to tracking.
          </Reveal>
        </div>

        <div className="flex items-center justify-center min-h-[50vh] perspective-[900px]">
          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className={`max-w-sm w-full h-[50vh] bg-[#F6F6FA] border border-border/70 shadow-2xl shadow-slate-950/30 ${reduced ? "" : "animate-float-tilt"}`}
          />
        </div>
      </div>
    </section>
  );
}
