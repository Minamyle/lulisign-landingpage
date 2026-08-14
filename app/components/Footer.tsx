"use client";

import { Icons } from "./Icons";
import { Nunito } from "next/font/google";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp, stagger, viewport } from "@/lib/motion";
import { MagneticButton } from "./MagneticButton";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-nunito",
});

const productLinks = [
  { label: "Solution", href: "#" },
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Core Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
];

const supportLinks = [
  { label: "FAQs", href: "#" },
  { label: "Help Center", href: "#" },
  { label: "Contact", href: "#" },
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Use", href: "#" },
];

const socialLinks = [
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-6"
        aria-hidden="true"
      >
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
        <circle cx="12" cy="12" r="4.5" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-6"
        aria-hidden="true"
      >
        <rect x="2.5" y="2.5" width="19" height="19" rx="3" />
        <path d="M8 10.5V16.5" />
        <circle cx="8" cy="7.5" r="0.9" fill="currentColor" stroke="none" />
        <path d="M11.5 16.5V12.5C11.5 11.4 12.4 10.5 13.5 10.5C14.6 10.5 15.5 11.4 15.5 12.5V16.5" />
        <path d="M11.5 12.5V16.5" />
      </svg>
    ),
  },
  {
    label: "X",
    href: "#",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="size-5"
        aria-hidden="true"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.743l7.727-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-brand-b20 px-6 py-16 sm:py-20">
      <div
        className="animate-grid-pan pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(39, 75, 255, 0.08) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(39, 75, 255, 0.08) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />

      <motion.div
        className="relative mx-auto flex max-w-3xl flex-col items-center pb-24 pt-8 text-center sm:pb-32 sm:pt-12"
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={stagger}
      >
        <motion.h2
          variants={fadeUp}
          className="font-serif text-4xl font-normal leading-tight text-brand-grey900 sm:text-5xl"
        >
          Ready to Simplify Your Document Workflow?
        </motion.h2>

        <motion.p variants={fadeUp} className="mt-5 text-lg text-brand-grey200">
          Start sending and signing documents the smarter way, —today.
        </motion.p>

        <motion.div variants={fadeUp}>
          <MagneticButton>
            <Link
              href="#"
              className="btn-shine mt-8 inline-flex items-center justify-center rounded-full bg-brand-b900 px-7 py-3.5 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Get started for free
            </Link>
          </MagneticButton>
        </motion.div>
      </motion.div>

      <motion.div
        className="relative mx-auto grid max-w-7xl gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_auto] lg:gap-16"
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={stagger}
      >
        <motion.div variants={fadeUp} className="flex min-h-full flex-col">
          <div className="flex items-center gap-2">
            <div className="flex aspect-square size-6 items-center justify-center rounded-[5px] bg-brand-b900 text-sidebar-primary-foreground">
              <Icons.Logo2 className="size-3.75" />
            </div>
            <span
              className={`${nunito.className} text-lg font-semibold tracking-wide text-brand-grey900`}
            >
              Lulisign
            </span>
          </div>

          <p className="mt-5 max-w-xs text-sm leading-6 text-brand-grey200">
            Join millions of people who simplify their document workflow with
            Lulisign
          </p>

          <p className="mt-auto pt-16 text-sm text-brand-grey200/70">
            © {new Date().getFullYear()} All Rights Reserved by Lulisign
          </p>
        </motion.div>

        <motion.nav
          variants={stagger}
          aria-label="Product"
          className="flex flex-col gap-5"
        >
          {productLinks.map((link) => (
            <motion.div key={link.label} variants={fadeUp}>
              <Link
                href={link.href}
                className="text-sm text-brand-grey200 transition hover:text-brand-grey900"
              >
                {link.label}
              </Link>
            </motion.div>
          ))}
        </motion.nav>

        <motion.nav
          variants={stagger}
          aria-label="Support"
          className="flex flex-col gap-5"
        >
          {supportLinks.map((link) => (
            <motion.div key={link.label} variants={fadeUp}>
              <Link
                href={link.href}
                className="text-sm text-brand-grey200 transition hover:text-brand-grey900"
              >
                {link.label}
              </Link>
            </motion.div>
          ))}
        </motion.nav>

        <motion.nav
          variants={stagger}
          aria-label="Social"
          className="flex flex-row gap-5 sm:flex-col sm:items-start lg:pl-4"
        >
          {socialLinks.map((link) => (
            <motion.div
              key={link.label}
              variants={fadeUp}
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.96 }}
            >
              <Link
                href={link.href}
                aria-label={link.label}
                className="text-brand-grey200 transition hover:text-brand-grey900"
              >
                {link.icon}
              </Link>
            </motion.div>
          ))}
        </motion.nav>
      </motion.div>
    </footer>
  );
}
