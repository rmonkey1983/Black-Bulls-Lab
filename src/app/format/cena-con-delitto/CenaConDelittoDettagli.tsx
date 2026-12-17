import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const PARTNER_URL = "https://www.invitoacenacondelitto.it/";
export const PARTNER_NAME = "Invito a Cena con Delitto";

const PHOTOS = [
  {
    src: "/images/format/cena-con-delitto/scena-tra-i-tavoli.webp",
    width: 720,
    height: 532,
    alt: "Gli attori di Invito a Cena con Delitto recitano tra i tavoli di un ristorante mentre gli ospiti cenano",
    caption: "La scena si svolge tra i tavoli, durante la cena.",
  },
  {
    src: "/images/format/cena-con-delitto/compagnia-in-costume.webp",
    width: 720,
    height: 532,
    alt: "Quattro attori della compagnia di Invito a Cena con Delitto in costume di scena",
    caption: "La compagnia in costume di scena.",
  },
  {
    src: "/images/format/cena-con-delitto/manuel-epifani-in-scena.webp",
    width: 304,
    height: 468,
    alt: "Manuel Epifani in scena con il microfono durante una Cena con Delitto",
    caption: "Manuel Epifani in scena.",
  },
];

const EDITIONS = [
  {
    name: "I gialli dell’Ispettore Tourbillon",
    text: "Un giallo tra commedia e thriller: un delitto, un’indagine e un colpevole da scoprire.",
  },
  {
    name: "Horror Edition",
    text: "Per linguaggio e contenuti è pensata per un pubblico adulto.",
  },
  {
    name: "Family & Kids",
    text: "La cena con delitto a misura di bambino, da vivere in famiglia.",
  },
  {
    name: "Cena & Musica",
    text: "La musica dal vivo non è un sottofondo: fa parte del racconto.",
  },
];

const INFO = [
  { label: "Dove", text: "In ristoranti e locali di Torino e del Piemonte." },
  { label: "Quando", text: "Di sera, a cena. L’orario d’inizio dipende dal locale." },
  { label: "Cosa comprende", text: "Il biglietto comprende cena e spettacolo." },
  { label: "Prezzo e menu", text: "Cambiano da locale a locale e sono indicati per ogni serata." },
];

/** Server-rendered details of the format, made with the partner company. */
export function CenaConDelittoDettagli() {
  return (
    <>
      {/* La compagnia + foto */}
      <section aria-labelledby="compagnia-title" className="section-padding-huge bg-black-pure border-t border-white/5">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            <div className="lg:col-span-5 space-y-8">
              <p className="font-syne text-xs font-bold uppercase tracking-[0.2em] text-accent-gold">In collaborazione con</p>
              <h2 id="compagnia-title" className="font-serif text-4xl md:text-6xl leading-[1.02] tracking-[-0.02em]">
                {PARTNER_NAME}
              </h2>
              <div className="space-y-6 font-inter text-base md:text-lg text-zinc-300 leading-relaxed">
                <p>
                  La Cena con Delitto di Black Bulls Lab è realizzata insieme a {PARTNER_NAME}, la compagnia dell’Ispettore Tourbillon: uno spettacolo teatrale interattivo che va in scena durante la cena.
                </p>
                <p>
                  L’Ispettore Tourbillon è interpretato da Riccardo Pellegrini e nasce da un personaggio teatrale che lui stesso ha portato in scena negli anni ’90. Le storie sono gialli originali scritti per l’Ispettore Tourbillon.
                </p>
                <p>
                  Nel cast c’è anche{" "}
                  <Link href="/team/manuel" className="text-accent-gold underline-offset-4 hover:underline">
                    Manuel Epifani
                  </Link>
                  , comico e improvvisatore del team Black Bulls Lab.
                </p>
              </div>
              <a
                href={PARTNER_URL}
                target="_blank"
                rel="noopener"
                className="inline-flex min-h-11 items-center gap-2 font-syne text-xs font-bold uppercase tracking-[.12em] text-accent-gold hover:text-white transition-colors"
              >
                Sito ufficiale di {PARTNER_NAME} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>

            <div className="lg:col-span-7">
              <ul className="grid grid-cols-2 gap-4 md:gap-5" aria-label="Foto delle serate">
                {PHOTOS.map((photo, i) => (
                  <li key={photo.src} className={i === 0 ? "col-span-2" : "col-span-1"}>
                    <figure className="h-full flex flex-col">
                      <div className={`relative overflow-hidden border border-white/10 bg-black-elevated ${i === 0 ? "aspect-[720/532]" : "aspect-[3/4]"}`}>
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          sizes={i === 0 ? "(max-width: 1024px) 100vw, 58vw" : "(max-width: 1024px) 50vw, 29vw"}
                          className="object-cover"
                        />
                      </div>
                      <figcaption className="mt-3 font-inter text-sm text-text-secondary">{photo.caption}</figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
              <p className="mt-6 font-inter text-xs text-text-secondary/80">Foto: {PARTNER_NAME}.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Le edizioni */}
      <section aria-label="Le edizioni della Cena con Delitto" className="section-padding-huge bg-black-pure border-t border-white/5">
        <div className="container-max">
          <div className="mb-16 md:mb-20">
            <SectionHeading
              titleClassName="font-serif normal-case tracking-[-0.02em] leading-[1.02]"
              title="LE EDIZIONI"
              subtitle="Un giallo per ogni serata"
              level="h2"
            />
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {EDITIONS.map((edition) => (
              <li key={edition.name} className="border border-white/10 bg-white/2 p-8 space-y-4">
                <h3 className="font-serif text-2xl normal-case tracking-[-0.02em] text-text-primary">{edition.name}</h3>
                <p className="font-inter text-base text-text-secondary leading-relaxed">{edition.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Info pratiche */}
      <section aria-labelledby="info-title" className="section-padding-huge bg-black-pure border-t border-white/5">
        <div className="container-max grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <h2 id="info-title" className="font-serif text-4xl md:text-5xl leading-[1.02] tracking-[-0.02em]">
              Come funziona <span className="text-accent-gold italic">la serata</span>
            </h2>
          </div>
          <dl className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8 border-t border-white/10 pt-8">
            {INFO.map((item) => (
              <div key={item.label}>
                <dt className="font-syne text-xs font-bold uppercase tracking-[0.16em] text-accent-gold">{item.label}</dt>
                <dd className="mt-2 font-inter text-base md:text-lg text-zinc-300 leading-relaxed">{item.text}</dd>
              </div>
            ))}
            <div className="sm:col-span-2">
              <dt className="font-syne text-xs font-bold uppercase tracking-[0.16em] text-accent-gold">Prossime date</dt>
              <dd className="mt-2 font-inter text-base md:text-lg text-zinc-300 leading-relaxed">
                Le trovi nel{" "}
                <Link href="/calendario" className="text-accent-gold underline-offset-4 hover:underline">calendario</Link>
                {" "}e sul{" "}
                <a href={PARTNER_URL} target="_blank" rel="noopener" className="text-accent-gold underline-offset-4 hover:underline">
                  sito di {PARTNER_NAME}
                </a>
                , con locale, menu e prezzo di ogni serata.
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}
