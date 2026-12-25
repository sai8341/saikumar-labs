import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { ProblemsSection } from "@/components/home/ProblemsSection";
import { ExampleSection } from "@/components/home/ExampleSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { HomeFAQSection } from "@/components/home/HomeFAQSection";
import { EnquirySection } from "@/components/home/EnquirySection";

export const metadata: Metadata = {
  title: { absolute: "SaiKumar Labs | Websites, Software & AI Automation" },
  description:
    "Tell us where your business gets stuck. SaiKumar Labs in Hyderabad finds the cause, then builds the website, software, AI agent or automation that fixes it.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProblemsSection />
      <ExampleSection />
      <ProcessSection />
      <HomeFAQSection />
      <EnquirySection />
    </>
  );
}
