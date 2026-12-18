"use client";

import { motion } from "framer-motion";
import { ArrowRight, Scissors, Stethoscope, Users } from "lucide-react";
import Link from "next/link";
import Button from "@/components/ui/Button";
import { analytics } from "@/lib/analytics";
import { clinicLeadSystemsPath } from "@/app/services/clinic-lead-systems/constants";

const caseStudies = [
  {
    icon: Users,
    title: "Coach Lead Capture System",
    industry: "Coaching",
    color: "from-blue-500 to-blue-600",
    problem:
      "Leads from Instagram and the website were scattered with no follow-up process - enquiries went cold within hours.",
    solution:
      "Built a conversion-focused landing page, connected lead capture to WhatsApp, and set up automated follow-up sequences.",
    outcome:
      "Every enquiry captured in one place. Automated follow-up runs without manual effort. Clear data on which channels bring real leads.",
    technologies: ["Next.js", "WhatsApp", "n8n", "GA4", "Cal.com"],
  },
  {
    icon: Stethoscope,
    title: "Clinic Booking & Follow-up System",
    industry: "Healthcare Clinic",
    color: "from-green-500 to-green-600",
    problem:
      "High no-show rate - patients booked but forgot, and staff had to manually call each person.",
    solution:
      "Created an online booking flow with automated WhatsApp and SMS reminders before each appointment.",
    outcome:
      "Significant reduction in missed appointments. Staff freed from manual calling. Smoother patient experience.",
    technologies: ["Next.js", "Cal.com", "WhatsApp", "n8n", "GA4"],
  },
  {
    icon: Scissors,
    title: "Salon Enquiry & WhatsApp Flow",
    industry: "Salon & Beauty",
    color: "from-pink-500 to-pink-600",
    problem:
      "All enquiries came through Instagram DMs - chaotic, slow responses, and no way to track service requests.",
    solution:
      "Set up a clean enquiry form connected to WhatsApp with automated greeting and service selection.",
    outcome:
      "Organised enquiry pipeline. Professional first impression. Clients explore services and reach out in seconds.",
    technologies: ["Next.js", "WhatsApp", "Google Tag Manager", "n8n", "Schema"],
  },
];

export default function WorkCaseStudies() {
  return (
    <section className="py-16 md:py-24 bg-cream-50 border-t border-border/50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-14">
        {caseStudies.map((study, studyIndex) => (
          <motion.article
            key={study.title}
            className="bg-card rounded-2xl sm:rounded-3xl border border-border overflow-hidden shadow-sm"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: studyIndex * 0.1 }}
            onClick={() => analytics.portfolioClick(study.title)}
          >
            {/* Header */}
            <div
              className={`bg-gradient-to-r ${study.color} p-5 sm:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4`}
            >
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                    <study.icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                    <span className="text-xs sm:text-sm font-medium text-white/90">
                      {study.industry}
                    </span>
                    <span className="hidden sm:inline text-white/40">•</span>
                    <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-charcoal-900 bg-white/90 px-2 py-0.5 rounded shadow-sm">
                      Solution Example
                    </span>
                  </div>
                </div>
                <h2 className="text-lg sm:text-2xl font-bold text-white mt-1">
                  {study.title}
                </h2>
              </div>
            </div>

            {/* Content - 3 compact paragraphs */}
            <div className="p-5 sm:p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8">
                {/* Problem */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-custom-400">
                      Problem
                    </h3>
                  </div>
                  <p className="text-sm text-charcoal-600 leading-relaxed">
                    {study.problem}
                  </p>
                </div>

                {/* Solution */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-gold-400" />
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-custom-400">
                      Solution
                    </h3>
                  </div>
                  <p className="text-sm text-charcoal-600 leading-relaxed">
                    {study.solution}
                  </p>
                </div>

                {/* Outcome */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-custom-400">
                      Outcome
                    </h3>
                  </div>
                  <p className="text-sm text-charcoal-600 leading-relaxed font-medium">
                    {study.outcome}
                  </p>
                </div>
              </div>

              {study.industry === "Healthcare Clinic" && (
                <Link href={clinicLeadSystemsPath} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-text-primary underline underline-offset-4">
                  Clinic website design &amp; booking in Hyderabad <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
                </Link>
              )}

              {/* Technologies and CTA */}
              <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-border flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5">
                <div className="flex flex-wrap gap-2">
                  {study.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 bg-cream-100 text-charcoal-800 text-xs font-medium rounded-full border border-cream-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <Button
                  href={study.industry === "Healthcare Clinic" ? "https://clinic-portfolio-demo.vercel.app" : study.industry === "Coaching" ? "https://coach-portfolio-demo.vercel.app" : "#"}
                  variant="outline"
                  size="sm"
                  external
                  className="text-xs shrink-0 w-full sm:w-auto"
                  onClick={(e) => {
                    e.stopPropagation();
                    analytics.portfolioClick(`${study.title}_explore`);
                  }}
                >
                  Explore Solution
                  <ArrowRight className="w-3 h-3 ml-1" />
                </Button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
