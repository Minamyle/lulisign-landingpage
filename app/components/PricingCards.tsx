import { Instrument_Serif } from "next/font/google";

const stats = [
  {
    title: "Collect Data. Capture Signatures. Instantly.",
    description:
      "Build powerful, customizable forms and share them anywhere. Every submission becomes a signed, ready-to-use document.",
    list: null,
    color: "bg-violet-300",
    bodycolor: "bg-[#F6F0FF]",
  },
  {
    title: "Built with Security at Its Core",
    description: null,
    list: [
      "Encrypted document storage",
      "Identity verification options",
      "Audit trails for every signature",
    ],
    color: "bg-sky-300",
    bodycolor: "bg-[#F0FAFF]",
  },
  {
    title: "Works Well with your Workflow",
    description:
      "Connect LuliSign with your favorite tools and automate your document processes.",
    list: null,
    color: "bg-rose-300",
    bodycolor: "bg-[#FFF0F0]",
  },
];
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
});

export default function PricingCards() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-24">
      <div className="grid gap-6 md:grid-cols-3">
        {stats.map((item) => (
          <div key={item.title} className="flex flex-col">
            {/* Colored top block with grid overlay scoped to this block only */}
            <div className={`relative h-[160px] overflow-hidden ${item.color}`}>
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(255,255,255,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.45) 1px, transparent 1px)",
                  backgroundSize: "56px 56px",
                }}
              />
            </div>

            <div
              className={`flex-1 border border-border border-t-0 p-6 ${item.bodycolor}`}
            >
              <h3
                className={`${instrumentSerif.className} text-[28px] font-normal leading-[1.2] text-foreground`}
              >
                {item.title}
              </h3>

              {item.description && (
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              )}

              {item.list && (
                <ol className="mt-4 space-y-1 text-sm leading-relaxed text-muted-foreground">
                  {item.list.map((line, i) => (
                    <li key={line} className="list-none">
                      {i + 1}. {line}
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
