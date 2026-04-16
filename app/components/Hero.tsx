import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Caveat } from "next/font/google";

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600"],
});

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-28">
      <div className="mx-auto max-w-6xl px-6 text-center">
        {/* Heading */}
        <h1 className="mt-6 text-3xl relative inline-block font-extralight leading-tight tracking-tight text-foreground sm:text-6xl lg:text-6xl">
          Sign Documents
          {/* Faster UNDER Documents */}
          <span
            className={`${caveat.className} absolute left-[70%] top-[65%] mt-1 -translate-x-1/2 text-3xl  rotate-[1deg] sm:text-4xl text-[#274BFF] bg-white px-10 py-1 rounded-lg shadow-lg`}
          >
            Faster
          </span>
        </h1>

        {/* Description */}
        <p className="mx-auto mt-10 max-w-2xl text-base lg:text-2xl leading-7 text-[#171717]  sm:text-lg">
          LuliSign helps sending, signing, and managing documents effortlessly —
          with powerful workflows, real-time tracking, and seamless automation
          for senders and signers alike.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            size="lg"
            className="px-6 bg-[#274BFF] text-white rounded-4xl"
          >
            Get started for free
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="px-6 bg-white text-black rounded-4xl"
          >
            See how it works
          </Button>
        </div>

        {/* Badges */}
        <div className="mt-8 flex flex-wrap justify-center gap-3 text-xs font-medium text-muted-foreground">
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
        </div>

        {/* Dashboard + Floating Cards */}
        <div className="relative mt-16 flex justify-center">
          {/* Dashboard */}
          <div className="relative rounded-3xl border bg-white p-4 shadow-2xl">
            <Image
              src="/LuliSign-dashboard.jpg"
              alt="Dashboard"
              width={1200}
              height={700}
              className="rounded-2xl"
            />
          </div>

          {/* LEFT FLOAT */}
          <div className="absolute left-0 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:flex items-center gap-3 rounded-xl border bg-white px-4 py-2 shadow-lg">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            <p className="text-xs font-medium text-slate-700">3 of 3 Signed</p>
          </div>

          {/* RIGHT FLOAT */}
          <div className="absolute right-0 top-10 hidden translate-x-1/2 md:flex items-center gap-2 rounded-xl border bg-white px-4 py-2 shadow-lg">
            <span className="text-green-500 text-sm">✔</span>
            <p className="text-xs font-medium text-slate-700">
              Signing completed
            </p>
          </div>

          {/* Glow */}
          <div className="absolute -z-10 inset-0 bg-gradient-to-b from-blue-100/40 to-transparent blur-3xl" />
        </div>
      </div>
    </section>
  );
}
