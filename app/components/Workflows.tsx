import { Caveat } from "next/font/google";

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600"],
});

export default function Workflows() {
  return (
    <section id="how-it-works" className="mx-auto max-w-4xl px-6 py-20 ">
      <div className="grid gap-12 lg:grid-cols-1 lg:items-center">
        <div className="mx-auto max-w-4xl px-6 text-center ">
          <h2 className="mt-4 text-4xl lg:text-6xl font-semibold leading-tight text-[#171717]  sm:text-5xl">
            Document Workflows shouldn’t slow you down
          </h2>

          <div className="border rounded-4xl bg-red-100/50 max-w-sm flex items-center justify-center gap-3 px-6 py-3 mt-8 mx-auto">
            <p
              className={`${caveat.className} text-3xl  rotate-[1deg]  text-[#EC6B5E]  `}
            >
              Chasing signatures manually
            </p>
          </div>
          <p className="mt-6 text-base lg:text-4xl leading-8 text-muted-foreground ">
            With LuliSign, everything happens in one place — from sending to
            signing to tracking.
          </p>
        </div>

        <div className="flex items-center justify-center min-h-[50vh]">
          <div className="max-w-sm w-full h-[50vh] bg-[#F6F6FA] border border-border/70 shadow-2xl shadow-slate-950/30" />
        </div>
      </div>
    </section>
  );
}
