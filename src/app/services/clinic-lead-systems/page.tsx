import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bell, Globe, MessageCircle } from "lucide-react";
import Button from "@/components/ui/Button";
import { siteConfig } from "@/lib/config";
import ClinicBookingExample from "./components/ClinicBookingExample";
import ClinicEnquiryButton from "./components/ClinicEnquiryButton";
import { clinicCaseStudyPath, clinicDiscoveryUrl, clinicLeadSystemsPath } from "./constants";

const title = "Clinic Website Design & WhatsApp Booking in Hyderabad";
const description =
  "SaiKumar Labs builds mobile-friendly websites for Hyderabad clinics, with WhatsApp appointment booking, confirmations, and automated reminders.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: clinicLeadSystemsPath },
  openGraph: {
    title,
    description,
    url: clinicLeadSystemsPath,
    siteName: siteConfig.name,
    locale: "en_IN",
    type: "website",
    images: [siteConfig.ogImage],
  },
  twitter: { card: "summary_large_image", title, description, images: [siteConfig.ogImage] },
};

const clinicService = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: title,
  description,
  url: `${siteConfig.url}${clinicLeadSystemsPath}`,
  provider: { "@id": `${siteConfig.url}/#organization` },
  areaServed: { "@type": "City", name: "Hyderabad" },
};

const features = [
  {
    icon: Globe,
    title: "Clinic website design",
    description: "Give patients one mobile-friendly place to find your doctors, treatments, timings, location, and booking options. Include the pages your clinic needs for local search.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp appointment booking",
    description: "Let patients start on WhatsApp, see available times, and book against your clinic calendar. Reception can take over when an enquiry needs a person.",
  },
  {
    icon: Bell,
    title: "Appointment reminders",
    description: "Send a reminder with directions 24 hours before the visit and a final check 2 hours before. Patients can confirm or reschedule in chat.",
  },
];

export default function ClinicLeadSystemsPage() {
  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicService).replace(/</g, "\\u003c") }}
      />
      <section className="border-b border-bg-border bg-[#FAFAF8] pb-14 pt-24 md:pb-20 md:pt-32">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:px-8">
          <div>
            <Link href="/services" className="mb-5 inline-block text-sm font-semibold text-text-secondary underline underline-offset-4">
              All services
            </Link>
            <h1 className="max-w-2xl text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Clinic website design &amp; WhatsApp booking in Hyderabad
            </h1>
            <p className="mt-5 max-w-xl text-base sm:text-lg">
              Help patients find your clinic, choose an appointment, and get reminders on WhatsApp. We connect your website, booking calendar, and reception workflow for your practice in Hyderabad.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <ClinicEnquiryButton placement="hero" />
              <a href="#clinic-case-study" className="inline-flex items-center gap-2 py-2 font-semibold text-text-primary underline underline-offset-4">
                See the clinic case study <ArrowRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          </div>
          <ClinicBookingExample />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8" aria-labelledby="clinic-services-heading">
        <h2 id="clinic-services-heading" className="font-bold">From a Google search to a confirmed appointment</h2>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <div key={title} className="rounded-2xl border border-bg-border p-5 sm:p-6">
              <Icon aria-hidden="true" className="mb-4 size-6 text-accent-primary" />
              <h3 className="mb-2 font-bold">{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="clinic-case-study" className="scroll-mt-24 border-y border-bg-border bg-[#F5F4F0] py-14 md:py-20" aria-labelledby="clinic-case-study-heading">
        <div className="mx-auto grid max-w-7xl gap-7 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:px-8">
          <div>
            <p className="mb-3 text-sm font-bold text-amber-800">Clinic case study</p>
            <h2 id="clinic-case-study-heading" className="font-bold">How one clinic reduced missed appointments</h2>
            <p className="mt-4 max-w-xl">
              A multi-specialty clinic connected WhatsApp booking to its calendar and replaced manual reminder calls with confirmations and rescheduling in chat.
            </p>
            <Link href={clinicCaseStudyPath} className="mt-5 inline-flex items-center gap-2 font-bold text-text-primary underline underline-offset-4">
              Read the full case study <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <div className="rounded-3xl border border-bg-border bg-white p-6 sm:p-8">
            <p className="text-3xl font-extrabold tracking-tight text-text-primary sm:text-5xl">
              <span aria-hidden="true">38% → 6%</span>
              <span className="sr-only">From 38% to 6%</span>
            </p>
            <p className="mt-2">Appointment no-show rate for this clinic in the first month.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8" aria-labelledby="clinic-enquiry-heading">
        <div className="rounded-3xl border border-bg-border bg-[#FAFAF8] px-5 py-9 text-center sm:px-8 sm:py-12">
          <h2 id="clinic-enquiry-heading" className="font-bold">Discuss your clinic&apos;s booking setup</h2>
          <p className="mx-auto mt-3 max-w-xl">
            Tell us how patients book today and where your team spends time following up. We&apos;ll discuss what your website, WhatsApp, and calendar need to handle.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <ClinicEnquiryButton placement="footer" />
            <Button href={clinicDiscoveryUrl} external variant="outline" className="w-full sm:w-auto !px-5" trackLabel="clinic_lead_systems_discovery">
              Book a discovery call <ArrowRight aria-hidden="true" className="size-4" />
            </Button>
          </div>
        </div>
      </section>
    </article>
  );
}
