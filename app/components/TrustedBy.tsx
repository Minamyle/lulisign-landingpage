import { Icons } from "./Icons";

const brands = [
  { id: "flowsoft", icon: Icons.flowsoft },
  { id: "luli", icon: Icons.luli },
  { id: "gox", icon: Icons.gox },
  { id: "lulichat", icon: Icons.lulichat },
];

export default function TrustedBy() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-4xl px-6 text-center">
        {/* Heading */}
        <h2 className="text-2xl lg:text-5xl font-light  tracking-tight text-foreground sm:text-3xl">
          Trusted by forward-thinking teams that value speed, security and
          simplicity.
        </h2>

        {/* Logos */}
        <div className="mt-10 flex items-center justify-center gap-10 opacity-60">
          {brands.map((brand) => {
            const Icon = brand.icon;
            return (
              <div key={brand.id} className="flex items-center justify-center">
                <Icon className="h-10 w-auto" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
