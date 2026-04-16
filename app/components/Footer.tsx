export default function Footer() {
  return (
    <footer className="border-t border-border/80 bg-background px-6 py-14 text-sm text-muted-foreground">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-lg font-semibold text-foreground">LuliSign</p>
          <p className="mt-3 max-w-md leading-7 text-muted-foreground">
            A modern document signing experience built for teams that move fast.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          <a href="#" className="transition hover:text-foreground">
            Solutions
          </a>
          <a href="#" className="transition hover:text-foreground">
            Pricing
          </a>
          <a href="#" className="transition hover:text-foreground">
            Privacy
          </a>
          <a href="#" className="transition hover:text-foreground">
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
}
