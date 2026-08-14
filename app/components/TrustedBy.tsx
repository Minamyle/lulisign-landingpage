"use client";

import { fadeUp, viewport } from "@/lib/motion";
import { Instrument_Serif } from "next/font/google";
import { motion, useReducedMotion } from "framer-motion";
import { Icons } from "./Icons";

const brands = [
  { id: "flowsoft", icon: Icons.flowsoft },
  { id: "luli", icon: Icons.luli },
  { id: "gox", icon: Icons.gox },
  { id: "lulichat", icon: Icons.lulichat },
];

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
});

function BrandRow({
  items,
  ariaHidden,
}: {
  items: typeof brands;
  ariaHidden?: boolean;
}) {
  return (
    <div
      className="flex shrink-0 items-center justify-center gap-x-12 px-6 sm:gap-x-16 sm:px-8"
      aria-hidden={ariaHidden}
    >
      {items.map((brand, index) => {
        const Icon = brand.icon;
        return (
          <div
            key={`${brand.id}-${index}`}
            className="flex items-center justify-center"
          >
            <Icon className="h-10 w-auto sm:h-12 lg:h-15" />
          </div>
        );
      })}
    </div>
  );
}

export default function TrustedBy() {
  const reduced = useReducedMotion();
  const loop = [...brands, ...brands];

  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="mx-auto flex max-w-4xl flex-col items-center justify-center px-4 sm:px-6 text-center">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className={`text-2xl sm:text-3xl md:text-4xl lg:text-[56px] font-normal w-full max-w-xl lg:max-w-193.5 leading-snug lg:leading-tight text-foreground ${instrumentSerif.className}`}
        >
          Trusted by forward-thinking teams that value speed, security and
          simplicity.
        </motion.h2>

        {reduced ? (
          <div className="mt-8 sm:mt-12 lg:mt-14 grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-x-8 gap-y-6 sm:gap-10 opacity-60 w-full max-w-md sm:max-w-none sm:scale-95">
            {brands.map((brand) => {
              const Icon = brand.icon;
              return (
                <div
                  key={brand.id}
                  className="flex items-center justify-center"
                >
                  <Icon className="h-10 sm:h-12 lg:h-15 w-auto" />
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 w-full max-w-4xl overflow-hidden opacity-60 sm:mt-12 lg:mt-14 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
            <div className="animate-marquee flex w-max items-center">
              <BrandRow items={loop} />
              <BrandRow items={loop} ariaHidden />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
