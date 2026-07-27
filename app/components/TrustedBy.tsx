import { Instrument_Serif } from "next/font/google";
import { Icons } from "./Icons";

const brands = [
  { id: "flowsoft", icon: Icons.flowsoft },
  { id: "luli", icon: Icons.luli },
  { id: "gox", icon: Icons.gox },
  { id: "lulichat", icon: Icons.lulichat },
];
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
});
export default function TrustedBy() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-4xl flex flex-col items-center justify-center  px-6 text-center">
        <h2
          className={`text-2xl lg:text-[56px] font-normal w-fit lg:w-193.5  text-foreground sm:text-3xl ${instrumentSerif.className}`}
        >
          Trusted by forward-thinking teams that value speed, security and
          simplicity.
        </h2>

        <div className="mt-14 flex items-center -ml-10 scale-95  justify-center gap-10 opacity-60 ">
          {brands.map((brand) => {
            const Icon = brand.icon;
            return (
              <div key={brand.id} className="flex items-center justify-center">
                <Icon className="h-15 w-auto" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
