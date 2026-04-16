import { ArrowUp, UserPlus, CheckCircle2, Share2 } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Upload document",
    icon: ArrowUp,
    color: "bg-blue-500/90",
  },
  {
    number: "02",
    title: "Add signers",
    icon: UserPlus,
    color: "bg-purple-400/90",
  },
  {
    number: "03",
    title: "Review",
    icon: CheckCircle2,
    color: "bg-yellow-300/90",
  },
  {
    number: "04",
    title: "Send",
    icon: Share2,
    color: "bg-green-300/90",
  },
];

export default function Steps() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-28">
      {/* GRID BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 grid grid-cols-12 opacity-30">
        {Array.from({ length: 120 }).map((_, i) => (
          <div key={i} className="border border-border/60" />
        ))}
      </div>

      <div className="relative">
        {/* TITLE */}
        <p className="text-center text-sm uppercase tracking-[0.35em] text-muted-foreground">
          4 Easy steps to use
        </p>

        {/* STEPS */}
        <div className="mt-16 flex justify-center gap-6">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="relative flex h-[220px] w-[90px] flex-col items-center justify-center"
              >
                {/* NUMBER (top) */}
                <div className="absolute top-0 text-xs font-medium text-muted-foreground">
                  {step.number}
                </div>

                {/* COLORED BAR */}
                <div className={`absolute inset-0 ${step.color} opacity-70`} />

                {/* ICON */}
                <div className="relative z-10 flex flex-col items-center justify-center gap-3 text-white">
                  <Icon size={22} strokeWidth={2.2} />
                  <p className="text-xs text-center leading-tight">
                    {step.title}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
