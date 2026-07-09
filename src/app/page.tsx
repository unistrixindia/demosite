import Navbar from "@/src/components/Navbar";
import Hero from "@/src/components/Hero";
import Philosophy from "@/src/components/Philosophy";
import Journey from "@/src/components/Journey";
import Portfolio from "@/src/components/Portfolio";
import Materials from "@/src/components/Materials";
import QAStats from "@/src/components/QAStats";
import ClientTestimonials from "@/src/components/ClientTestimonials";
import FAQSection from "@/src/components/FAQSection";
import ContactForm from "@/src/components/ContactForm";
import Footer from "@/src/components/Footer";
import SmoothScroll from "@/src/components/SmoothScroll";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "#demositefromunistrix Engineering & Infrastructure // Heavy Precision Builds",
  description: "#demositefromunistrix builds centennial-lifespan skyscrapers, commercial complexes, and luxury estates. Powered by 4D BIM, advanced FEA simulation, and high-performance material science.",
  keywords: ["structural engineering", "industrial construction", "BIM 4D", "diagrid towers", "cantilever architects", "luxury estates", "exposed concrete C50"],
  authors: [{ name: "#demositefromunistrix Development Team" }],
  openGraph: {
    title: "#demositefromunistrix // Engineering Tomorrow, Building Forever.",
    description: "Centennial-lifespan Skyscrapers, Cable-Stayed Bridges, and Luxury Estates built with high-performance concrete and steel.",
    type: "website",
  }
};

export default function Home() {
  return (
    <SmoothScroll>
      <Navbar />
      <main className="flex-1 flex flex-col">
        <Hero />
        <Philosophy />
        <Journey />
        <Portfolio />
        <Materials />
        <QAStats />
        <ClientTestimonials />
        <FAQSection />
        <ContactForm />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
