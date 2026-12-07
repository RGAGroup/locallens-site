import React from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { PainContrastSection } from "@/components/PainContrastSection";
import { ProductShowcase3D } from "@/components/ProductShowcase3D";
import { FeaturesBento3D } from "@/components/FeaturesBento3D";
import { WorkflowAndPersonas } from "@/components/WorkflowAndPersonas";
import { PricingSection } from "@/components/PricingSection";
import { FaqAndFooter } from "@/components/FaqAndFooter";

export default function HomePage() {
  return (
    <div className="min-h-screen w-full flex flex-col bg-[#F4F8FC]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <PainContrastSection />
        <ProductShowcase3D />
        <FeaturesBento3D />
        <WorkflowAndPersonas />
        <PricingSection />
        <FaqAndFooter />
      </main>
    </div>
  );
}
