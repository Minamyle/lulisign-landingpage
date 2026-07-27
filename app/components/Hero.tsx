"use client";

import { Button } from "@/components/ui/button";
import { Caveat, Instrument_Serif } from "next/font/google";
import { motion } from "framer-motion";
import MainDashboard from "../dashboard/page";

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600"],
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
});

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

const float = {
  y: [0, -6, 0],
};

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-28 w-full flex-1">
      <motion.div
        className="mx-auto max-w-full px-6 text-center"
        initial="hidden"
        animate="visible"
        transition={{ staggerChildren: 0.12, delayChildren: 0.08 }}
      >
        <motion.h1
          variants={fadeUp}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className={`mt-6 text-3xl relative inline-block font-extralight leading-tight tracking-tight text-foreground sm:text-6xl lg:text-[120px] ${instrumentSerif.className}`}
        >
          Sign Documents
          <motion.span
            initial={{ opacity: 0, scale: 0.92, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              delay: 0.45,
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`${caveat.className} ring-2 ring-white absolute left-[62%] top-[65%] w-52 -mt-1.5 -translate-x-1/2 text-5xl text-[#274BFF] bg-white/70 backdrop-blur-[6px] px-10 py-1 rounded-lg shadow-lg`}
          >
            Faster
          </motion.span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-10 max-w-169.75 text-base lg:text-xl text-brand-grey900 sm:text-lg"
        >
          LuliSign helps sending, signing, and managing documents effortlessly,
          — with powerful workflows, real-time tracking, and seamless automation
          for senders and signers alike.
        </motion.p>

        <motion.div
          variants={fadeUp}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button
            size="lg"
            className="px-6 h-10! bg-[#274BFF] text-white rounded-4xl"
          >
            Get started for free
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="px-6 h-10! bg-white text-black rounded-4xl"
          >
            See how it works
          </Button>
        </motion.div>

        <motion.div
          variants={fadeUp}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-wrap justify-center gap-3 text-xs font-medium text-muted-foreground"
        >
          {[
            "No credit card",
            "Bank-grade security",
            "Legally binding",
            "Sign in minutes",
          ].map((label) => (
            <span
              key={label}
              className="rounded-full border bg-muted px-3 py-1.5"
            >
              {label}
            </span>
          ))}
        </motion.div>

        <motion.div
          variants={fadeUp}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative! shadow-2xl flex justify-center! scale-[87%]"
        >
          <MainDashboard />

          <motion.div
            animate={float}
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
            animate={float}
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

          <div className="absolute -z-10 inset-0 bg-gradient-to-b from-blue-100/40 to-transparent blur-3xl" />
        </motion.div>
      </motion.div>
    </section>
  );
}
