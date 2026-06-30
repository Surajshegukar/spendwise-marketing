import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustedLogos from "@/components/TrustedLogos";
import Stats from "@/components/Stats";
import FeaturesBento from "@/components/FeaturesBento";
import AIAdvisor from "@/components/AIAdvisor";
import DashboardShowcase from "@/components/DashboardShowcase";
import Benefits from "@/components/Benefits";
import Timeline from "@/components/Timeline";
import AIFeaturesList from "@/components/AIFeaturesList";
import ComparisonTable from "@/components/ComparisonTable";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TrustedLogos />
        <Stats />
        <FeaturesBento />
        <AIAdvisor />
        <DashboardShowcase />
        <Benefits />
        <Timeline />
        <AIFeaturesList />
        <ComparisonTable />
        <Testimonials />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
