"use client";

import Link from "next/link";
import Image from "next/image";
import { CONTACT_EMAIL } from "@/lib/constants";

const WA_NUMBER = "393342010067";
const WA_MSG    = encodeURIComponent("Ciao! Vorrei informazioni su un evento con Black Bulls Lab");

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black-pure border-t border-white/5 py-24">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 lg:gap-12 xl:gap-24">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-8">
            <Link href="/" aria-label="Black Bulls Lab — Home" suppressHydrationWarning className="block">
              <Image
                src="/brand/bbl-logo-horizontal-transparent.webp"
                alt="Black Bulls Lab"
                width={951}
                height={537}
                className="w-[140px] md:w-[160px] h-auto object-contain"
              />
            </Link>
            <p className="font-syne text-sm font-medium uppercase tracking-[0.06em] text-text-secondary leading-relaxed max-w-sm">
              Esperienze dal vivo a Torino per pubblico, aziende, feste private e location.
            </p>
            <div className="space-y-2">
              <p className="font-syne text-xs font-medium uppercase tracking-[0.06em] text-text-secondary">Sede creativa: Torino, Italia</p>
              <p className="font-syne text-xs font-medium uppercase tracking-[0.06em] text-text-secondary/80" suppressHydrationWarning>
                © {currentYear} Black Bulls Lab. Tutti i diritti riservati.
              </p>
            </div>
          </div>

          {/* Nav */}
          <div className="lg:col-span-8 grid grid-cols-2 xl:grid-cols-4 gap-x-6 gap-y-12 lg:gap-x-12">
            <div className="space-y-8">
              <p className="font-syne text-sm font-bold uppercase tracking-[0.1em] text-accent-gold">Esperienze</p>
              <ul className="space-y-4">
                <li><Link href="/format/a-cena-con-il-bugiardo" className="font-syne text-sm font-medium uppercase tracking-[0.04em] text-text-secondary hover:text-accent-gold transition-colors duration-300">A Cena con il Bugiardo</Link></li>
                <li><Link href="/eventi-aziendali" className="font-syne text-sm font-medium uppercase tracking-[0.04em] text-text-secondary hover:text-accent-gold transition-colors duration-300">Aziende</Link></li>
                <li><Link href="/locali-partner" className="font-syne text-sm font-medium uppercase tracking-[0.04em] text-text-secondary hover:text-accent-gold transition-colors duration-300">Locali &amp; Partner</Link></li>
                <li><Link href="/eventi-privati" className="font-syne text-sm font-medium uppercase tracking-[0.04em] text-text-secondary hover:text-accent-gold transition-colors duration-300">Eventi Privati</Link></li>
                <li><Link href="/capodanno-torino" className="font-syne text-sm font-medium uppercase tracking-[0.04em] text-text-secondary hover:text-accent-gold transition-colors duration-300">Capodanno 2027</Link></li>
              </ul>
            </div>
            <div className="space-y-8">
              <p className="font-syne text-sm font-bold uppercase tracking-[0.1em] text-accent-gold">Lab</p>
              <ul className="space-y-4">
                <li><Link href="/chi-siamo" className="font-syne text-sm font-medium uppercase tracking-[0.04em] text-text-secondary hover:text-accent-gold transition-colors duration-300">Chi Siamo</Link></li>
                <li><Link href="/blog" className="font-syne text-sm font-medium uppercase tracking-[0.04em] text-text-secondary hover:text-accent-gold transition-colors duration-300">Blog</Link></li>
              </ul>
            </div>
            <div className="space-y-8">
              <p className="font-syne text-sm font-bold uppercase tracking-[0.1em] text-accent-gold">Contatti</p>
              <ul className="space-y-4">
                <li>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="font-syne text-xs font-medium uppercase tracking-[0.04em] text-text-secondary hover:text-accent-gold transition-colors duration-500">
                    {CONTACT_EMAIL.split("@")[0]}@<wbr className="lg:hidden" />{CONTACT_EMAIL.split("@")[1]}
                  </a>
                </li>
                <li>
                  <a
                    href={`https://wa.me/${WA_NUMBER}?text=${WA_MSG}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-syne text-xs font-medium uppercase tracking-[0.04em] text-text-secondary hover:text-accent-gold transition-colors duration-500"
                  >
                    WhatsApp
                  </a>
                </li>
                <li><Link href="/calendario" className="font-syne text-xs font-medium uppercase tracking-[0.04em] text-text-secondary hover:text-accent-gold transition-colors duration-500">Calendario</Link></li>
              </ul>
            </div>
            <div className="space-y-8">
              <p className="font-syne text-sm font-bold uppercase tracking-[0.1em] text-accent-gold">Social</p>
              <ul className="space-y-4">
                <li>
                  <a href="https://instagram.com/blackbullslab" target="_blank" rel="noopener noreferrer" className="font-syne text-xs font-medium uppercase tracking-[0.04em] text-text-secondary hover:text-accent-gold transition-colors duration-500">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="https://facebook.com/blackbullslab" target="_blank" rel="noopener noreferrer" className="font-syne text-xs font-medium uppercase tracking-[0.04em] text-text-secondary hover:text-accent-gold transition-colors duration-500">
                    Facebook
                  </a>
                </li>
                <li>
                  <a href="https://tiktok.com/@blackbullslab" target="_blank" rel="noopener noreferrer" className="font-syne text-xs font-medium uppercase tracking-[0.04em] text-text-secondary hover:text-accent-gold transition-colors duration-500">
                    TikTok
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="font-syne text-xs font-medium uppercase tracking-[0.08em] text-text-secondary/80">Black Bulls Lab · Torino</p>
          <div className="flex gap-8">
            <Link href="/privacy-policy" className="font-syne text-xs font-medium uppercase tracking-[0.06em] text-text-secondary/80 hover:text-text-primary transition-colors">Privacy</Link>
            <Link href="/cookie-policy" className="font-syne text-xs font-medium uppercase tracking-[0.06em] text-text-secondary/80 hover:text-text-primary transition-colors">Cookies</Link>
              <button
              onClick={(e) => {
                e.preventDefault();
                window.dispatchEvent(new Event("open-cookie-banner"));
              }}
              className="font-syne text-xs font-medium uppercase tracking-[0.06em] text-text-secondary/90 hover:text-text-primary transition-colors cursor-pointer bg-transparent border-none p-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
            >
              Preferenze Cookie
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
