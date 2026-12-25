import { MessageCircle } from "lucide-react";
import Button from "@/components/ui/Button";
import { DiagnosisCard } from "./DiagnosisCard";
import { discoveryCallUrl, homeWhatsappUrl } from "./homeContent";

export function HeroSection() {
  return (
    <section className="border-b border-bg-border bg-[#FAFAF8] pb-12 pt-10 md:pb-20 md:pt-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16 lg:px-8">
        <div>
          <p className="text-sm font-semibold text-accent-primary">Websites, software and AI automation</p>
          <h1 className="mt-3 text-[2.125rem] font-extrabold leading-[1.12] sm:text-5xl lg:text-[3.5rem]">
            Tell us where your business gets stuck. We find the cause and fix it.
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed sm:text-lg">
            Late replies, missed enquiries, hours lost in Excel. We look at how you work today, tell you what is worth
            fixing, and build it. Based in Hyderabad.
          </p>
          <div className="mt-6 flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-6">
            <Button href={homeWhatsappUrl} external className="w-full sm:w-auto" trackLabel="home_hero_whatsapp">
              <MessageCircle aria-hidden="true" className="size-5" />
              Message Sai on WhatsApp
            </Button>
            <a
              href={discoveryCallUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center font-semibold text-text-primary underline underline-offset-4"
            >
              Book a 30-minute call
            </a>
          </div>
        </div>
        <DiagnosisCard />
      </div>
    </section>
  );
}
