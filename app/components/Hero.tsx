"use client";

import { Button } from "@/components/ui/button";
import { easeOutExpo, fadeUp, stagger, staggerFast } from "@/lib/motion";
import { Caveat, Instrument_Serif } from "next/font/google";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import MainDashboard from "../dashboard/page";
import { MagneticButton } from "./MagneticButton";

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600"],
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
});

const trustLabels = [
  "No credit card",
  "Bank-grade security",
  "Legally binding",
  "Sign in minutes",
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const dashY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 80]);
  const dashScale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, reduced ? 1 : 0.96],
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-16 sm:py-20 lg:py-28 w-full flex-1"
    >
      <motion.div
        className="mx-auto max-w-full px-4 sm:px-6 text-center"
        initial="hidden"
        animate="visible"
        variants={stagger}
      >
        <motion.h1
          variants={staggerFast}
          className={`mt-2 sm:mt-6 text-4xl relative inline-block whitespace-nowrap font-extralight leading-[1.15] tracking-tight text-foreground pb-7 sm:pb-10 sm:text-6xl lg:pb-2 lg:text-[120px] ${instrumentSerif.className}`}
        >
          {["Sign", "Documents"].map((word, index) => (
            <motion.span
              key={word}
              variants={fadeUp}
              className="inline-block"
              style={{ marginRight: index === 0 ? "0.28em" : 0 }}
            >
              {word}
            </motion.span>
          ))}
          <motion.span
            variants={fadeUp}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            className={`${caveat.className} ring-2 ring-white absolute left-[58%] sm:left-[62%] top-[70%] sm:top-[65%] w-28 sm:w-40 lg:w-52 -mt-1.5 -translate-x-1/2 text-[1.75rem] sm:text-4xl lg:text-5xl text-[#274BFF] bg-white/70 backdrop-blur-[6px] px-4 sm:px-8 lg:px-10 py-0.5 sm:py-1 rounded-lg shadow-lg`}
          >
            Faster
            <motion.span
              aria-hidden="true"
              className="absolute bottom-1 left-4 right-4 sm:left-6 sm:right-6 h-[2px] origin-left bg-[#274BFF]/45"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.7, duration: 0.45, ease: easeOutExpo }}
            />
          </motion.span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mx-auto mt-6 sm:mt-10 max-w-xl lg:max-w-169.75 text-base lg:text-xl text-brand-grey900 sm:text-lg"
        >
          LuliSign helps sending, signing, and managing documents effortlessly,
          — with powerful workflows, real-time tracking, and seamless automation
          for senders and signers alike.
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-8 mx-auto flex w-full max-w-xs flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:items-center sm:gap-4"
        >
          <MagneticButton className="w-full sm:w-auto">
            <Button
              size="lg"
              className="btn-shine px-6 h-11 sm:h-10! w-full sm:w-auto bg-[#274BFF] text-white rounded-4xl"
            >
              Get started for free
            </Button>
          </MagneticButton>
          <MagneticButton className="w-full sm:w-auto" strength={6}>
            <Button
              variant="outline"
              size="lg"
              className="px-6 h-11 sm:h-10! w-full sm:w-auto bg-white text-black rounded-4xl"
            >
              See how it works
            </Button>
          </MagneticButton>
        </motion.div>

        <motion.div
          variants={staggerFast}
          className="mt-6 sm:mt-8 flex flex-wrap justify-center gap-2 sm:gap-3 text-xs font-medium text-muted-foreground"
        >
          {trustLabels.map((label) => (
            <motion.span
              key={label}
              variants={fadeUp}
              className="rounded-full border bg-muted px-2.5 py-1 sm:px-3 sm:py-1.5"
            >
              {label}
            </motion.span>
          ))}
        </motion.div>

        <motion.div
          style={{ y: dashY, scale: dashScale }}
          className="relative mt-8 sm:mt-10 w-full overflow-hidden rounded-xl shadow-2xl h-[240px] sm:h-[360px] md:h-[480px] lg:mt-8 lg:h-auto lg:overflow-visible lg:rounded-none lg:shadow-2xl lg:flex lg:justify-center lg:scale-[87%]"
        >
          <motion.div
            initial={{
              opacity: 0,
              y: reduced ? 16 : 36,
              scale: reduced ? 1 : 0.97,
              filter: reduced ? "blur(0px)" : "blur(12px)",
            }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.85, ease: easeOutExpo, delay: 0.28 }}
            className="h-full w-full"
          >
            <div className="pointer-events-none h-full w-[960px] origin-top-left scale-[0.38] sm:w-[1100px] sm:scale-[0.55] md:w-[1280px] md:scale-[0.68] lg:pointer-events-auto lg:h-auto lg:w-full lg:origin-center lg:scale-100">
              <MainDashboard />
            </div>
          </motion.div>

          <motion.div
            animate={
              reduced
                ? undefined
                : { y: [0, -8, 0], x: [0, 6, 0] }
            }
            transition={{
              duration: 3.2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.4,
            }}
            className="absolute left-0 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:flex items-center gap-3 rounded-xl border bg-white px-4 py-2 shadow-lg"
          >
            <span className="h-2 w-2 rounded-full bg-green-500" />
            <p className="text-xs font-medium text-slate-700">3 of 3 Signed</p>
          </motion.div>

          <motion.div
            animate={
              reduced
                ? undefined
                : { y: [0, -7, 0], x: [0, -5, 0] }
            }
            transition={{
              duration: 3.6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.1,
            }}
            className="absolute right-0 top-10 hidden translate-x-1/2 md:flex items-center gap-2 rounded-xl border bg-white px-4 py-2 shadow-lg"
          >
            <span className="text-green-500 text-sm">✔</span>
            <p className="text-xs font-medium text-slate-700">
              Signing completed
            </p>
          </motion.div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-background to-transparent lg:hidden" />
          <div className="animate-mesh absolute -z-10 inset-0 bg-gradient-to-b from-blue-100/40 to-transparent blur-3xl" />
        </motion.div>
      </motion.div>
    </section>
  );
}
