import type { Metadata } from "next";
import Navbar from "@/components/portfolio/Navbar";
import Hero from "@/components/portfolio/Hero";
import Simulator from "@/components/portfolio/Simulator";
import CaseStudies from "@/components/portfolio/CaseStudies";
import TechStack from "@/components/portfolio/TechStack";
import Certificates from "@/components/portfolio/Certificates";
import Experience from "@/components/portfolio/Experience";
import Publications from "@/components/portfolio/Publications";
import Contact from "@/components/portfolio/Contact";
import Footer from "@/components/portfolio/Footer";

export const metadata: Metadata = {
  title: "Azizu Ahmad Rozaki — Data Analyst & AI Practitioner",
  description:
    "Data Analyst with 1+ years building BI dashboards, automating reporting, and driving data-informed decisions across multi-entity operations serving 20,000+ users. Published IEEE researcher (99% model accuracy).",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Hero />
        <Simulator />
        <CaseStudies />
        <TechStack />
        <Certificates />
        <Experience />
        <Publications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
