import { Instrument_Serif } from "next/font/google";

const benefits = [
  {
    title: "A Seamless Signing Experience",
  },
  {
    title: "Turn Forms into Signed Documents",
  },
  {
    title: "Track Every Step",
  },
];
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
});
export default function Features() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-24">
      <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <h2
            className={`mt-4 text-4xl lg:text-[64px] w-fit lg:w-[527px] leading-24  text-brand-grey900  sm:text-5xl ${instrumentSerif.className}`}
          >
            Individuals & Teams just love to use LuliSign
          </h2>

          <div className=" bg-[#F6F8FF] border-b   px-6 py-6 pb-2 mt-6">
            <h2 className="text-sm font-medium  text-[#171717] ">
              Send Documents in Seconds
            </h2>
            <p className="mt-2 text-sm text-[#747474]">
              Upload your document, add recipients, and send for signing
              instantly.
            </p>
            <button className="mt-4 inline-flex items-center bg-[#E3E8FF] justify-center rounded-full p-1 text-[#274BFF] hover:bg-primary/80">
              Try now →
            </button>
          </div>

          <div className="mt-4  border-border">
            {benefits.map((item) => (
              <div
                key={item.title}
                className="group border-b border-border py-6 transition-colors hover:bg-muted/30"
              >
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <h3 className="text-base font-medium text-foreground">
                      {item.title}
                    </h3>
                  </div>

                  {/* subtle arrow */}
                  <span className="text-muted-foreground opacity-0 transition group-hover:opacity-100">
                    →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE (GRID LIKE FIGMA) */}
        <div className="relative h-[420px] w-full overflow-hidden rounded-sm">
          {/* grid */}
          <div className="absolute inset-0 grid grid-cols-8 grid-rows-6">
            {Array.from({ length: 48 }).map((_, i) => (
              <div key={i} className="border border-border/70" />
            ))}
          </div>

          {/* subtle fade overlay (top like figma) */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/60 to-transparent" />
        </div>
      </div>
    </section>
  );
}
