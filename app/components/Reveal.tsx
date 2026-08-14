"use client";

import { fadeUp, viewport } from "@/lib/motion";
import { motion, type HTMLMotionProps } from "framer-motion";

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
};

export function Reveal({
  delay = 0,
  children,
  variants = fadeUp,
  ...props
}: RevealProps) {
  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      transition={{ delay }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
