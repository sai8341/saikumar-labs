import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/config";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-bg-card text-text-secondary border-t border-bg-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-12 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8 lg:py-16 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-5">
              <Image
                src="/logo.jpg"
                alt="SaiKumar Labs Logo"
                width={36}
                height={36}
                className="rounded-full object-cover"
              />
              <span className="font-heading font-bold text-lg text-foreground">
                SaiKumar Labs
              </span>
            </Link>
            <p className="text-sm text-text-secondary leading-relaxed mb-6">
              Websites, software and AI automation for businesses. Based in Hyderabad.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-foreground mb-5 text-sm uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-1">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-secondary hover:text-foreground transition-colors duration-200 flex min-h-11 items-center lg:min-h-9"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Systems */}
          <div>
            <h4 className="font-heading font-semibold text-foreground mb-5 text-sm uppercase tracking-wider">
              Core Systems
            </h4>
            <ul className="space-y-1">
              {[
                { label: "AI Automation & Agents", href: "/services/ai-automation" },
                { label: "High-Speed Websites", href: "/services/websites" },
                { label: "Custom Software & Portals", href: "/services/custom-software" },
                { label: "Agentic Ads Infrastructure", href: "/services/social-ads-infrastructure" },
              ].map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="flex min-h-11 items-center text-sm text-text-secondary hover:text-foreground transition-colors duration-200 lg:min-h-9"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 lg:col-span-1">
            <h4 className="font-heading font-semibold text-foreground mb-5 text-sm uppercase tracking-wider">
              Get In Touch
            </h4>
            <ul className="space-y-1">
              <li>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex min-h-11 items-center gap-2.5 text-sm text-text-secondary hover:text-foreground transition-colors lg:min-h-9"
                >
                  <Phone className="w-4 h-4" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex min-h-11 items-center gap-2.5 text-sm text-text-secondary hover:text-foreground transition-colors lg:min-h-9"
                >
                  <Mail className="w-4 h-4" />
                  {siteConfig.email}
                </a>
              </li>
              <li className="pt-2">
                <a
                  href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors"
                >
                  WhatsApp Us
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar with MSME Badge */}
        <div className="py-6 border-t border-bg-border flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 text-xs text-text-muted">
            <p>
              &copy; {currentYear} SaiKumar Labs (A Unit of {siteConfig.legalName}). All rights reserved.
            </p>
            <span className="hidden sm:inline text-bg-border">•</span>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 text-[10.5px] sm:text-xs font-medium whitespace-nowrap shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Govt. of India Registered MSME</span>
              <span className="text-emerald-400 font-mono">•</span>
              <span className="font-mono font-semibold tracking-wider">{siteConfig.udyamNumber}</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            {Object.entries(siteConfig.social).map(([platform, url]) => (
              <a
                key={platform}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-sm text-text-secondary hover:text-foreground capitalize transition-colors"
              >
                {platform}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
