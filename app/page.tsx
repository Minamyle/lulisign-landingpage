import CTA from "./components/CTA";
import Features from "./components/Features";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import PricingCards from "./components/PricingCards";
import Steps from "./components/Steps";
import TrustedBy from "./components/TrustedBy";
import Workflows from "./components/Workflows";

export default function Home() {
  return (
    <main className="bg-background text-foreground">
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
