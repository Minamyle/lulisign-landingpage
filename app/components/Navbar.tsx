import { Button } from "@/components/ui/button";
import { Icons } from "./Icons";
import { Nunito } from "next/font/google";
import Link from "next/link";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-nunito",
});

const navItems = ["Features", "How it works", "Pricing", "Reviews"];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/95 backdrop-blur-xl px-6 py-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="bg-brand-b900  text-sidebar-primary-foreground flex aspect-square size-6 items-center justify-center rounded-[5px]">
            <Icons.Logo2 className="size-3.75" />
          </div>

          <span
            className={`${nunito.className} text-lg font-semibold tracking-wide mr-0 px-0 text-foreground`}
          >
            LuliSign
          </span>
          <nav className="hidden items-center gap-8 md:flex text-base font-medium text-slate-600 ml-6">
            {navItems.map((item) => (
              <Link
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                className="transition  text-brand-grey900 hover:text-foreground font-geist-sans"
              >
                {item}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3">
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
      </div>
    </header>
  );
}
