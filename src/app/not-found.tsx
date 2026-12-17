import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";

// Titolo proprio per la 404 (senza, eredita quello della homepage) e niente
// "index, follow" ereditato dal layout: la pagina non va indicizzata.
export const metadata: Metadata = {
  title: "Pagina non trovata",
  robots: { index: false, follow: true },
};

const LINKS = [
  { label: "Esperienze", href: "/format" },
  { label: "Calendario", href: "/calendario" },
  { label: "Aziende", href: "/eventi-aziendali" },
  { label: "Eventi privati", href: "/eventi-privati" },
];

export default function NotFound() {
  return (
    <main className="min-h-[80vh] bg-black-pure text-text-primary">
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 pt-32 pb-20 md:pt-40 md:pb-28">
        <p className="text-accent-gold text-xs uppercase tracking-[.2em] mb-5">Errore 404</p>
        <h1 className="font-serif max-w-4xl text-4xl md:text-6xl lg:text-7xl leading-[.95]">
          Questa pagina <span className="text-accent-gold italic">non esiste.</span>
        </h1>
        <p className="max-w-2xl text-lg text-zinc-200 leading-relaxed mt-6">
          Il link potrebbe essere sbagliato o la pagina è stata spostata. Riparti da qui.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 mt-8">
          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center gap-3 bg-accent-gold text-black-pure px-7 py-4 font-syne text-xs font-bold uppercase tracking-[.12em] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Torna alla home <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link
            href="/contatti"
            className="inline-flex min-h-12 items-center justify-center gap-3 border border-white/40 text-white px-7 py-4 font-syne text-xs font-bold uppercase tracking-[.12em] hover:border-accent-gold hover:text-accent-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
          >
            Contattaci
          </Link>
        </div>

        <nav aria-label="Pagine principali" className="mt-14 border-t border-white/10 pt-8">
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {LINKS.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group flex min-h-12 items-center justify-between border border-white/15 px-5 py-4 text-sm uppercase tracking-[.12em] text-white/80 transition-colors hover:border-accent-gold hover:text-accent-gold"
                >
                  {label}
                  <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </section>
    </main>
  );
}
