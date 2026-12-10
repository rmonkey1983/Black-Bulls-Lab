import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { QUOTE_LABEL } from "@/lib/quote";

/** Chiusura delle pagine del blog: dalle idee alle due azioni concrete del sito. */
export function PreFooterCTA() {
    return (
        <section className="w-full border-t border-white/10 bg-black-pure px-6 py-20 text-center sm:py-28 md:px-12">
            <div className="mx-auto flex max-w-4xl flex-col items-center">
                <h2 className="mb-6 font-serif text-4xl leading-[.95] text-white md:text-6xl">
                    Cerchi una serata <span className="italic text-accent-gold">a Torino?</span>
                </h2>
                <p className="mb-10 max-w-xl text-lg leading-relaxed text-zinc-200">
                    Guarda le prossime date pubbliche oppure chiedici un preventivo per un evento privato o aziendale.
                </p>
                <div className="flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
                    <Link
                        href="/calendario"
                        className="group inline-flex min-h-12 items-center justify-center gap-3 bg-accent-gold px-7 py-4 font-syne text-xs font-bold uppercase tracking-[.12em] text-black-pure hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                        Vedi il calendario
                        <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                    </Link>
                    <Link
                        href="/contatti"
                        className="inline-flex min-h-12 items-center justify-center gap-3 border border-white/40 px-7 py-4 font-syne text-xs font-bold uppercase tracking-[.12em] text-white hover:border-accent-gold hover:text-accent-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
                    >
                        {QUOTE_LABEL}
                    </Link>
                </div>
            </div>
        </section>
    );
}
