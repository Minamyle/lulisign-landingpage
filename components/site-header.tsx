"use client";

import { Button } from "@/components/ui/button";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, FilePlus, ListPlus } from "lucide-react";
import { Inter } from "next/font/google";
import Link from "next/link";
import { useRef, useState } from "react";
import { SidebarTrigger } from "./ui/sidebar";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  return (
    <header className="flex h-[var(--header-height)] sticky top-0 z-50 bg-white shrink-0 items-center gap-2 transition-[width,height] ease-linear">
      <div className="flex w-full items-center relative gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1 lg:hidden sm:flex" />

        <div className="ml-auto flex items-center gap-2">
          <Button
            size="sm"
            ref={buttonRef}
            className="hidden bg-brand-primary sm:flex rounded-lg text-sm font-medium h-[36px]"
            onClick={() => setIsOpen(!isOpen)}
          >
            Quick Create
            <ChevronDown className="ml-1" />
          </Button>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              ref={dropdownRef}
              key="dropdown"
              initial={{ x: "120%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "120%", opacity: 0 }}
              transition={{
                type: "spring",
                mass: 1,
                stiffness: 300,
                damping: 20,
              }}
              className="fixed hidden sm:block mt-[115px] right-1 w-[180px] bg-white border border-[#E5E5E5] shadow-brand rounded-md p-1 z-[10000]"
            >
              <Link
                href="/documents/created-documents/new"
                onClick={() => setIsOpen(!isOpen)}
              >
                <button
                  type="button"
                  className="flex items-center space-x-2 w-full py-1.5 px-2 text-sm font-inter cursor-pointer bg-[#F6F6F6] rounded-sm"
                >
                  <FilePlus className="text-black w-4 h-4" aria-hidden="true" />
                  <span>New Document</span>
                </button>
              </Link>
              <Link
                href="/templates/created-templates/new"
                onClick={() => setIsOpen(!isOpen)}
              >
                <button
                  type="button"
                  className="flex items-center space-x-2 w-full py-1.5 px-2 text-sm font-inter cursor-pointer rounded-sm"
                >
                  <ListPlus className="text-black w-4 h-4" aria-hidden="true" />
                  <span>New Template</span>
                </button>
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
