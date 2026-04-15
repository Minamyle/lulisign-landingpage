import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustedBy from "@/components/TrustedBy";
import Workflows from "@/components/Workflows";
import Features from "@/components/Features";
import Steps from "@/components/Steps";
import PricingCards from "@/components/PricingCards";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-white text-black">
      <Navbar />
      <Hero />
      <TrustedBy />
      <Workflows />
      <Features />
      <Steps />
      <PricingCards />
      <CTA />
      <Footer />
    </main>
  );
}
