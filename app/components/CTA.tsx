import { Button } from "@/components/ui/button";

export default function CTA() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-20">
      <div className="  px-8 py-12 text-center ">
        <p className=" text-3xl  text-black ">
          Ready to Simplify Your Document Workflow?
        </p>
        <h2 className="mt-4 lg:text-sm font-semibold tracking-tight text-muted-foreground sm:text-5xl">
          Start sending and signing documents the smarter way—today.
        </h2>
        <Button size="lg" className="mt-8 bg-[#274BFF] p-4 border rounded-full">
          Get started for free
        </Button>
      </div>
    </section>
  );
}
