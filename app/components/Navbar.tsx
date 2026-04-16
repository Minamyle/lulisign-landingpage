import { Button } from "@/components/ui/button";
import { Icons } from "./Icons";

const navItems = ["Features", "How it works", "Pricing", "Reviews"];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/95 backdrop-blur-xl px-6 py-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <Icons.logo />

          <span className="text-sm font-semibold tracking-wide mr-0 px-0 text-foreground">
            LuliSign
          </span>

          <nav className="hidden items-center gap-8 md:flex text-sm font-medium text-slate-600 ml-6">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                className="transition hover:text-foreground"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm">
            Login
          </Button>
          <Button className="bg-[#274BFF] p-3 border rounded-full" size="sm">
            Start for free
          </Button>
        </div>
      </div>
    </header>
  );
}
