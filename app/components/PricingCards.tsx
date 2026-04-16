const stats = [
  {
    title: "Collect Data. Capture Signatures.",
    description:
      "Build powerful, customizable forms and share them anywhere. Every submission becomes a signed, ready-to-use document.",
    color: "bg-violet-300",
    bodycolor: "bg-[#F6F0FF]",
  },
  {
    title: "Built with Security at Its Core",
    description:
      "Encrypted document storage. Identity verification options. Audit trails for every signature.",
    color: "bg-sky-300",
    bodycolor: "bg-[#F0FAFF]",
  },
  {
    title: "Works Well with your Workflow",
    description:
      "Connect LuliSign with your favorite tools and automate your document processes.",
    color: "bg-rose-300",
    bodycolor: "bg-[#FFF0F0]",
  },
];

export default function PricingCards() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-24">
      <div className="pointer-events-none absolute inset-0 grid grid-cols-12 opacity-30">
        {Array.from({ length: 120 }).map((_, i) => (
          <div key={i} className="border border-border/60" />
        ))}
      </div>

      <div className="relative">
        <div className="grid gap-6 md:grid-cols-3 ">
          {stats.map((item) => (
            <div key={item.title} className="flex flex-col">
              <div className={`h-[160px] ${item.color}`} />

              <div
                className={` p-6 ${item.bodycolor} border border-border border-t-0`}
              >
                <h3 className="text-4xl font-bold text-foreground leading-snug">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-4   text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
