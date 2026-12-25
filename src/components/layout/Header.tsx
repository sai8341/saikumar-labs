"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, X } from "lucide-react";
import Button from "@/components/ui/Button";
import { siteConfig } from "@/lib/config";

const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`;

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 w-[95%] max-w-5xl border ${
          isMobileOpen ? "rounded-3xl md:rounded-full" : "rounded-full"
        } ${
        isScrolled || isMobileOpen
          ? "bg-background/90 backdrop-blur-md shadow-lg border-bg-border"
          : "bg-background/50 backdrop-blur-sm shadow-sm border-transparent"
      }`}
    >
      <nav className="px-4 sm:px-6">
        <div className="flex items-center justify-between h-14 md:h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <Image
              src="/logo.jpg"
              alt="SaiKumar Labs Logo"
              width={40}
              height={40}
              className="rounded-full object-cover"
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {siteConfig.navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  pathname === link.href
                    ? "text-foreground bg-bg-border"
                    : "text-text-secondary hover:text-foreground hover:bg-bg-card"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <Button
              href={whatsappUrl}
              external
              variant="primary"
              size="sm"
              trackLabel="header_cta"
              id="header-cta"
            >
              <MessageCircle aria-hidden="true" className="size-4" />
              Message on WhatsApp
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="md:hidden -mr-2 p-2.5 rounded-lg hover:bg-bg-border transition-colors cursor-pointer"
            aria-label={isMobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileOpen}
          >
            {isMobileOpen ? (
              <X className="w-6 h-6 text-foreground" />
            ) : (
              <Menu className="w-6 h-6 text-foreground" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileOpen && (
        <div className="md:hidden overflow-hidden rounded-b-3xl border-t border-bg-border bg-background">
          <div className="px-4 py-6 space-y-1">
            {siteConfig.navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileOpen(false)}
                className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                  pathname === link.href
                    ? "text-foreground bg-bg-border"
                    : "text-text-secondary hover:text-foreground hover:bg-bg-card"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4">
              <Button
                href={whatsappUrl}
                external
                variant="primary"
                size="md"
                className="w-full"
                trackLabel="mobile_header_cta"
                id="mobile-header-cta"
              >
                <MessageCircle aria-hidden="true" className="size-4" />
                Message on WhatsApp
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
