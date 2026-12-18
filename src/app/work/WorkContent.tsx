"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  MessageCircle,
  Globe,
  BarChart3,
  Zap,
  Target,
} from "lucide-react";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import { siteConfig } from "@/lib/config";
import { analytics } from "@/lib/analytics";
import WorkCaseStudies from "./components/WorkCaseStudies";

const commonChallenges = [
  "Low Website Enquiries",
  "Missed Leads",
  "No Lead Tracking",
  "Manual Follow-ups",
  "Poor Conversion Rates",
  "Slow Response Times",
  "No Online Booking",
  "Disconnected Business Tools"
];

const industriesHelped = [
  "Healthcare",
  "Professional Coaching",
  "Consultants",
  "Agencies",
  "Salons & Clinics",
  "Local Businesses",
  "Small Service Businesses"
];

export default function WorkContent() {
  return (
    <>
      {/* Hero */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-cream-100 to-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block px-4 py-1.5 mb-4 sm:mb-6 text-xs sm:text-sm font-medium text-gold-700 bg-cream-200 rounded-full border border-gold-400/30">
                Our Work
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl">
                Systems We Build for{" "}
                <span className="text-gold-500">Service Businesses</span>
              </h1>
              <p className="mt-6 sm:mt-8 text-sm sm:text-lg text-charcoal-600 leading-relaxed max-w-2xl mx-auto">
                The examples below demonstrate how we solve common business problems using custom websites, lead systems, automation, and tracking. Every business is different, so every solution is planned and customized based on your goals, requirements, and workflow.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Challenges and Industries */}
      <section className="py-12 md:py-16 bg-white border-t border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-lg md:text-xl font-bold text-charcoal-900 mb-6">Common Business Challenges We Solve</h2>
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3 max-w-4xl mx-auto">
              {commonChallenges.map((challenge, i) => (
                <span key={i} className="px-4 py-2 bg-cream-50 text-charcoal-700 text-sm font-medium rounded-full border border-border shadow-sm">
                  {challenge}
                </span>
              ))}
            </div>
          </div>
          
          <div className="text-center pt-10 md:pt-16 border-t border-border/50">
            <h2 className="text-lg md:text-xl font-bold text-charcoal-900 mb-6">Industries We Commonly Help</h2>
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3 max-w-4xl mx-auto">
              {industriesHelped.map((industry, i) => (
                <span key={i} className="px-4 py-2 bg-white text-charcoal-800 text-sm font-medium rounded-full border border-border shadow-sm">
                  {industry}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <WorkCaseStudies />

      {/* Need Something More Specific Section */}
      <section className="py-16 md:py-24 bg-white border-t border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-charcoal-900 mb-4">
              Need Something More Specific?
            </h2>
            <p className="text-sm sm:text-lg text-gray-custom-500 mb-8 max-w-2xl mx-auto leading-relaxed">
              These examples represent some of the most common systems we build. Every business is different, so every solution is customized based on your goals, requirements, and budget. We'll first understand your business before recommending the right solution.
            </p>
            <Button
              href="https://cal.com/saikumarlabs/discovery-call?theme=light"
              external
              variant="primary"
              size="lg"
              trackLabel="work_specific_discovery"
            >
              Book a Discovery Call
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Approach Section - Tightened */}
      <section className="py-16 md:py-24 bg-section-alt border-t border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Our Approach"
            title="How We Think About Every Project"
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { icon: Target, label: "Outcome-First", desc: "Start with what the business needs." },
              { icon: Globe, label: "Connected", desc: "Every piece works together." },
              { icon: BarChart3, label: "Measurable", desc: "Clear metrics for every system." },
              { icon: Zap, label: "Sustainable", desc: "Systems that keep working." },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gold-400/10 flex items-center justify-center mx-auto mb-3">
                  <item.icon className="w-5 h-5 sm:w-6 sm:h-6 text-gold-600" />
                </div>
                <h3 className="font-semibold text-charcoal-900 text-sm mb-1">
                  {item.label}
                </h3>
                <p className="text-xs text-gray-custom-500">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-charcoal-900 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gold-400/10 rounded-full blur-3xl" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-cream-50 mb-3 sm:mb-4 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold">
              Want a System Like This?
            </h2>
            <p className="text-sm sm:text-lg text-gray-custom-400 mb-6 sm:mb-8 max-w-xl mx-auto leading-relaxed">
              Let's discuss your business, understand your goals, and recommend the right solution for your requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
              <Button
                href="https://cal.com/saikumarlabs/discovery-call?theme=light"
                external
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
                trackLabel="work_cta"
              >
                Book a Discovery Call
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button
                href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
                variant="outline"
                size="lg"
                className="w-full sm:w-auto border-cream-300/30 text-cream-100 hover:bg-cream-100/10 hover:text-cream-50"
                external
                trackLabel="work_whatsapp"
                onClick={() => analytics.whatsappClick("work_cta")}
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp Us
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
