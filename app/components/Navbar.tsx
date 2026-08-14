"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Icons } from "./Icons";
import { Nunito } from "next/font/google";
import Link from "next/link";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-nunito",
});

const navItems = ["Features", "How it works", "Pricing", "Reviews"];

function navHref(item: string) {
  return `#${item.toLowerCase().replace(/\s+/g, "-")}`;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-border/70 px-4 sm:px-6 transition-[padding,background-color,backdrop-filter] duration-300",
        scrolled
          ? "bg-background/80 py-2 backdrop-blur-2xl sm:py-2.5"
          : "bg-background/95 py-3 backdrop-blur-xl sm:py-4",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 sm:gap-6">
        <div className="flex min-w-0 items-center gap-2">
          <div className="bg-brand-b900 text-sidebar-primary-foreground flex aspect-square size-6 shrink-0 items-center justify-center rounded-[5px]">
            <Icons.Logo2 className="size-3.75" />
          </div>

          <span
            className={`${nunito.className} text-base sm:text-lg font-semibold tracking-wide text-foreground`}
          >
            LuliSign
          </span>

          <nav className="ml-6 hidden items-center gap-8 text-base font-medium text-slate-600 md:flex">
            {navItems.map((item) => (
              <Link
                key={item}
                href={navHref(item)}
                className="font-geist-sans transition text-brand-grey900 hover:text-foreground"
              >
                {item}
              </Link>
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Button
            variant="outline"
            className="rounded-3xl w-28 h-10! font-medium text-base"
            size="default"
          >
            Log in
          </Button>
          <Button className="bg-[#274BFF] rounded-3xl w-40 h-10! font-medium text-base">
            Start for free
          </Button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <Button className="bg-[#274BFF] rounded-3xl h-9! px-4 text-sm font-medium sm:h-10! sm:px-5 sm:text-base">
            Start for free
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="size-9 shrink-0 rounded-full sm:size-10"
                aria-label="Open menu"
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>

            <SheetContent side="right" className="w-[min(100%,20rem)] p-0">
              <SheetHeader className="border-b border-border/70 px-5 py-4">
                <SheetTitle className="flex items-center gap-2 text-left">
                  <span className="bg-brand-b900 text-sidebar-primary-foreground flex aspect-square size-6 items-center justify-center rounded-[5px]">
                    <Icons.Logo2 className="size-3.75" />
                  </span>
                  <span className={`${nunito.className} text-lg font-semibold`}>
                    LuliSign
                  </span>
                </SheetTitle>
              </SheetHeader>

              <nav className="flex flex-col gap-1 px-3 py-4">
                {navItems.map((item) => (
                  <SheetClose asChild key={item}>
                    <Link
                      href={navHref(item)}
                      className="rounded-lg px-3 py-3 text-base font-medium text-brand-grey900 transition hover:bg-muted"
                      onClick={() => setOpen(false)}
                    >
                      {item}
                    </Link>
                  </SheetClose>
                ))}
              </nav>

              <div className="mt-auto flex flex-col gap-3 border-t border-border/70 p-5">
                <Button
                  variant="outline"
                  className="h-11! w-full rounded-3xl font-medium text-base"
                >
                  Log in
                </Button>
                <Button className="h-11! w-full rounded-3xl bg-[#274BFF] font-medium text-base">
                  Start for free
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
