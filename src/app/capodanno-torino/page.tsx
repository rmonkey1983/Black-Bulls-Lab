import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, Clock, MapPin, Ticket, Mail, MessageSquare } from "lucide-react";
import { baseMetadata } from "@/lib/metadata";
import { SITE_URL, CONTACT_EMAIL, CONTACT_PHONE } from "@/lib/constants";
import { buildWAUrl, WA_MESSAGES } from "@/lib/whatsapp";

// ─── Dati evento (verificati: locandina XO, conferma interna) ────────────────

const PAGE_PATH = "/capodanno-torino";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;
const OG_IMAGE = `${SITE_URL}/images/eventi/capodanno/og.webp`;

const EVENT = {
  name: "Cena musicale di Capodanno a Torino",
  dateLabel: "Giovedì 31 dicembre 2026",
  timeLabel: "Dalle 20:00",
  startDate: "2026-12-31T20:00:00+01:00",
  venue: "XO Restaurant Café",
  address: "Via Po 46, Torino",
  price: 80,
};

const MAPS_URL = `https://maps.google.com/?q=${encodeURIComponent(`${EVENT.venue}, ${EVENT.address}`)}`;
const WA_URL = buildWAUrl(WA_MESSAGES.capodanno);

const MENU: { course: string; dishes: string[] }[] = [
  {
    course: "Antipasti",
    dishes: [
      "Battuta di Fassona con tartufo nero di Norcia",
      "Flan di zucca con fonduta al Blu e polvere di Amaretto",
      "Insalata russa tonnè",
      "Tacos di salmone fresco, insalatina, sour cream, sweet chili e cipolla croccante",
      "Calamaretti al vapore con patate, fagiolini, olive taggiasche e olio evo al basilico",
    ],
  },
  {
    course: "Primi",
    dishes: [
      "Agnolotti piemontesi al sugo d’arrosto",
      "Mezzo pacchero al ragù di mare, datterini e timo",
    ],
  },
  {
    course: "Secondi",
    dishes: [
      "Filetto di orata al profumo di agrumi, datterini confit e mandorle tostate",
      "Cotechino artigianale e lenticchie come da tradizione",
    ],
  },
  {
    course: "Dessert",
    dishes: ["Pandoro con crema di mascarpone"],
  },
];

const WINES = [
  "Valdobbiadene Casa Vittorino",
  "Nebbiolo Superiore Terre Sabaude",
  "Chardonnay Govone",
];

const CAPODANNO_FAQS = [
  {
    question: "Quando e dove si svolge la Cena musicale di Capodanno?",
    answer: "Giovedì 31 dicembre 2026, dalle 20:00, all’XO Restaurant Café in Via Po 46 a Torino.",
  },
  {
    question: "Quanto costa?",
    answer: "Il prezzo è di 80 € a persona.",
  },
  {
    question: "Cosa è incluso nel prezzo?",
    answer: "Il menu completo di Capodanno (antipasti, primi, secondi e dessert), l’acqua, una bottiglia di vino ogni due persone e il brindisi di mezzanotte. Durante la cena c’è musica dal vivo; dopo mezzanotte si prosegue con il DJ set.",
  },
  {
    question: "Il brindisi di mezzanotte è compreso?",
    answer: "Sì, il brindisi di mezzanotte è compreso nel menu.",
  },
  {
    question: "Cosa succede dopo mezzanotte?",
    answer: "Dopo il brindisi la festa continua con un DJ set per tutta la notte, con musica a 360 gradi.",
  },
  {
    question: "Quali vini sono previsti?",
    answer: "Valdobbiadene Casa Vittorino, Nebbiolo Superiore Terre Sabaude e Chardonnay Govone, in ragione di una bottiglia ogni due persone.",
  },
  {
    question: "Serve prenotare?",
    answer: "Sì, la prenotazione è obbligatoria.",
  },
  {
    question: "Come posso prenotare?",
    answer: `Scrivici su WhatsApp al ${CONTACT_PHONE} o via email a ${CONTACT_EMAIL}, indicando il tuo nome e il numero di persone. Ti rispondiamo per confermare la prenotazione.`,
  },
  {
    question: "Ho allergie o intolleranze: posso partecipare?",
    answer: "Segnalacele quando prenoti: le verifichiamo con la cucina prima di confermare.",
  },
  {
    question: "Chi organizza la serata?",
    answer: "La Cena musicale di Capodanno è organizzata da Black Bulls Lab insieme a XO Restaurant Café.",
  },
];

// ─── Metadata ────────────────────────────────────────────────────────────────

const META_TITLE = "Capodanno a Torino: cena, musica dal vivo e DJ set";
const META_DESCRIPTION =
  "Capodanno 2027 a Torino all’XO di Via Po: cena con musica dal vivo, brindisi di mezzanotte e DJ set per tutta la notte. Vino incluso, 80 € a persona.";

export const metadata: Metadata = {
  ...baseMetadata,
  title: META_TITLE,
  description: META_DESCRIPTION,
  keywords: ["capodanno Torino", "cena di capodanno Torino", "capodanno 2027 Torino", "cenone di capodanno Torino", "capodanno musica dal vivo Torino", "capodanno con DJ set Torino"],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    ...baseMetadata.openGraph,
    title: `${META_TITLE} | Black Bulls Lab`,
    description: META_DESCRIPTION,
    url: PAGE_URL,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Sala dell’XO Restaurant Café a Torino allestita per la serata" }],
  },
  twitter: {
    ...baseMetadata.twitter,
    title: `${META_TITLE} | Black Bulls Lab`,
    description: META_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

// ─── Structured data ─────────────────────────────────────────────────────────

const eventJsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: EVENT.name,
  description:
    "Cena di Capodanno all’XO Restaurant Café di Torino: menu completo con musica dal vivo, acqua e una bottiglia di vino ogni due persone, brindisi di mezzanotte compreso e DJ set per tutta la notte. Prenotazione obbligatoria.",
  url: PAGE_URL,
  image: [
    OG_IMAGE,
    `${SITE_URL}/images/eventi/capodanno/sala-bar.webp`,
    `${SITE_URL}/images/eventi/capodanno/sala-palco.webp`,
  ],
  startDate: EVENT.startDate,
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  inLanguage: "it-IT",
  location: {
    "@type": "Place",
    name: EVENT.venue,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Via Po 46",
      addressLocality: "Torino",
      addressRegion: "TO",
      addressCountry: "IT",
    },
  },
  organizer: [
    { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "Black Bulls Lab", url: SITE_URL },
    { "@type": "Organization", name: EVENT.venue },
  ],
  offers: {
    "@type": "Offer",
    price: EVENT.price.toString(),
    priceCurrency: "EUR",
    availability: "https://schema.org/InStock",
    url: PAGE_URL,
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Calendario", item: `${SITE_URL}/calendario` },
    { "@type": "ListItem", position: 3, name: "Cena musicale di Capodanno", item: PAGE_URL },
  ],
};

// ─── UI helpers (stessi stili di /eventi-privati) ────────────────────────────

const ctaPrimary =
  "inline-flex min-h-12 items-center justify-center gap-3 bg-accent-gold text-black-pure px-7 py-4 font-syne text-xs font-bold uppercase tracking-[.12em] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white";
const ctaSecondary =
  "inline-flex min-h-12 items-center justify-center gap-3 border border-white/40 text-white px-7 py-4 font-syne text-xs font-bold uppercase tracking-[.12em] hover:border-accent-gold hover:text-accent-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold";
const container = "max-w-[1440px] mx-auto px-6 md:px-12";
const h2Class = "font-serif text-3xl md:text-5xl leading-[1.05]";

const FACTS = [
  { icon: Calendar, label: "Data", value: EVENT.dateLabel },
  { icon: Clock, label: "Orario", value: EVENT.timeLabel },
  { icon: MapPin, label: "Dove", value: `${EVENT.venue}, ${EVENT.address}` },
  { icon: Ticket, label: "Prezzo", value: `${EVENT.price}\u00a0€ a persona` },
];

const INCLUDED = [
  "Menu completo: antipasti, primi, secondi e dessert",
  "Acqua e una bottiglia di vino ogni due persone",
  "Brindisi di mezzanotte",
  "Musica dal vivo durante la cena",
  "DJ set dopo mezzanotte, per tutta la notte",
];

/** I tre momenti della notte, nell'ordine in cui si vivono. */
const TIMELINE = [
  {
    time: "Dalle 20:00",
    title: "La cena con musica dal vivo",
    text: "Ci si siede a tavola con il menu di Capodanno e il vino già in tavola, mentre la musica dal vivo accompagna ogni portata.",
  },
  {
    time: "Mezzanotte",
    title: "Il brindisi",
    text: "Il conto alla rovescia si vive tutti insieme in sala: il brindisi di mezzanotte è compreso nel menu.",
  },
  {
    time: "Dopo mezzanotte",
    title: "DJ set per tutta la notte",
    text: "Finita la cena si balla: il DJ set va avanti per tutta la notte, con musica a 360 gradi.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: CAPODANNO_FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

// ─── Page ────────────────────────────────────────────────────────────────────

export default function CapodannoTorinoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <div className="bg-black-pure text-text-primary">
        {/* HERO */}
        <section className="relative overflow-hidden border-b border-white/10">
          <Image src="/images/eventi/capodanno/sala-bar.webp" alt="" fill priority sizes="100vw" className="object-cover opacity-30" />
          <div className="absolute inset-0 bg-linear-to-t from-black-pure via-black-pure/70 to-black-pure/30" />
          <div className={`relative z-10 w-full ${container} pt-32 pb-14 md:pt-40 md:pb-20`}>
            <Link
              href="/calendario"
              className="inline-flex min-h-11 items-center gap-2 mb-6 font-syne text-xs font-bold uppercase tracking-[.12em] text-text-secondary hover:text-accent-gold"
            >
              <ArrowLeft size={15} aria-hidden="true" /> Calendario
            </Link>
            <p className="text-accent-gold text-xs uppercase tracking-[.2em] mb-5">Capodanno 2027 · Torino</p>
            <h1 className="font-serif max-w-5xl text-4xl md:text-6xl lg:text-7xl leading-[.95]">
              Cena musicale di Capodanno <span className="text-accent-gold italic">a Torino.</span>
            </h1>
            <p className="max-w-2xl text-lg text-zinc-200 leading-relaxed mt-6">
              Il 31 dicembre aspetta il 2027 all’XO Restaurant Café, in Via Po: cena con musica dal vivo, brindisi di
              mezzanotte e DJ set per tutta la notte. Una serata organizzata da Black Bulls Lab insieme a XO, solo su
              prenotazione.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" className={ctaPrimary}>
                Prenota su WhatsApp <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a href="#menu" className={ctaSecondary}>
                Guarda il menu
              </a>
            </div>

            <dl className="mt-12 md:mt-16 grid sm:grid-cols-2 lg:grid-cols-4 border-t border-white/15">
              {FACTS.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-4 border-b border-white/15 py-5 sm:pr-6 lg:border-b-0 lg:pt-6">
                  <Icon size={18} className="mt-0.5 shrink-0 text-accent-gold" aria-hidden="true" />
                  <div>
                    <dt className="font-syne text-xs uppercase tracking-[.2em] text-text-secondary">{label}</dt>
                    <dd className="mt-1 text-base text-text-primary">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* LA SERATA */}
        <section className="border-b border-white/10 bg-black-elevated/25">
          <div className={`${container} py-16 md:py-24 grid lg:grid-cols-12 gap-10 lg:gap-16`}>
            <div className="lg:col-span-6">
              <h2 className={h2Class}>Una notte intera di Capodanno a Torino, in un solo posto</h2>
              <p className="text-text-secondary leading-relaxed mt-5">
                Niente spostamenti a mezzanotte e niente locali da cercare all’ultimo: all’XO Restaurant Café di Via Po
                ceni con la musica dal vivo, brindi allo scoccare del 2027 e poi resti a ballare con il DJ set fino a
                tardi.
              </p>
              <p className="text-text-secondary leading-relaxed mt-4">
                Un solo prezzo a persona, con cena, vino e brindisi già inclusi.{" "}
                <strong className="font-medium text-text-primary">La prenotazione è obbligatoria.</strong>
              </p>

              <ol className="mt-10 border-t border-white/15">
                {TIMELINE.map(({ time, title, text }) => (
                  <li key={time} className="grid gap-1 border-b border-white/15 py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                    <span className="font-syne text-xs uppercase tracking-[.2em] text-accent-gold sm:pt-1.5">{time}</span>
                    <div>
                      <h3 className="text-xl font-medium">{title}</h3>
                      <p className="text-text-secondary leading-relaxed mt-1">{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <article className="lg:col-span-6 lg:self-start lg:sticky lg:top-28 border border-white/15 p-7 md:p-9">
              <h3 className="text-2xl">Cosa include il prezzo di {EVENT.price}&nbsp;€ a persona</h3>
              <ul className="mt-6 space-y-4">
                {INCLUDED.map((item) => (
                  <li key={item} className="flex gap-4">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-accent-gold" aria-hidden="true" />
                    <span className="text-zinc-200 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-8 border-t border-white/15 pt-6 text-text-secondary leading-relaxed">
                Prenotazione obbligatoria: scrivici con nome e numero di persone per tenere il tuo tavolo.
              </p>
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" className={`${ctaPrimary} mt-5 w-full`}>
                Prenota il tavolo <ArrowRight size={16} aria-hidden="true" />
              </a>
            </article>
          </div>
        </section>

        {/* MENU */}
        <section id="menu" className="scroll-mt-20 bg-ivory text-black-pure">
          <div className={`${container} py-16 md:py-24`}>
            <h2 className={`${h2Class} max-w-4xl mb-12 md:mb-16`}>Il menu di Capodanno</h2>
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-12 border-t-2 border-black-pure pt-10">
              {MENU.map(({ course, dishes }) => (
                <div key={course}>
                  <h3 className="font-serif text-2xl md:text-3xl leading-tight">{course}</h3>
                  <ul className="mt-4 space-y-2">
                    {dishes.map((dish) => (
                      <li key={dish} className="text-black-pure/75 leading-relaxed">
                        {dish}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <h3 className="font-syne text-xs uppercase tracking-[.2em] mt-16 mb-5 text-black-pure/70">
              Acqua e una bottiglia di vino ogni 2 persone
            </h3>
            <ul className="flex flex-wrap gap-3">
              {WINES.map((wine) => (
                <li key={wine} className="border border-black-pure/30 px-4 py-3 text-base text-black-pure">
                  {wine}
                </li>
              ))}
            </ul>
            <h3 className="font-syne text-xs uppercase tracking-[.2em] mt-12 mb-3 text-black-pure/70">A mezzanotte</h3>
            <p className="font-serif text-2xl md:text-3xl leading-tight">Brindisi di mezzanotte compreso nel menu</p>
          </div>
        </section>

        {/* LOCATION */}
        <section className="border-b border-white/10 bg-black-elevated/25">
          <div className={`${container} py-16 md:py-24`}>
            <h2 className={h2Class}>XO Restaurant Café, Via Po 46</h2>
            <p className="max-w-2xl text-text-secondary leading-relaxed mt-5">
              Una sala con palco per la musica dal vivo, luci di scena, bancone bar e spazio per ballare dopo
              mezzanotte, a pochi passi da Piazza Castello e Piazza Vittorio Veneto.
            </p>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 mt-4 text-accent-gold font-syne text-xs font-bold uppercase tracking-[.12em] hover:text-white"
            >
              Apri in Google Maps <ArrowRight size={15} aria-hidden="true" />
            </a>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-[2fr_3fr]">
              <figure className="relative aspect-9/16 max-h-160 w-full overflow-hidden border border-white/15 md:aspect-auto md:h-full md:max-h-none md:min-h-120">
                <Image
                  src="/images/eventi/capodanno/sala-palco.webp"
                  alt="Palco con chitarre e microfoni accanto ai tavoli apparecchiati dell’XO Restaurant Café"
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover"
                />
              </figure>
              <figure className="relative aspect-video w-full overflow-hidden border border-white/15 md:aspect-auto md:min-h-120">
                <Image
                  src="/images/eventi/capodanno/sala-bar.webp"
                  alt="Bancone bar, divanetti e pista della sala XO con luci rosse e blu"
                  fill
                  sizes="(max-width: 768px) 100vw, 60vw"
                  className="object-cover"
                />
              </figure>
            </div>
          </div>
        </section>

        {/* PRENOTA */}
        <section id="prenota" className="scroll-mt-20 bg-ivory text-black-pure">
          <div className={`${container} py-16 md:py-24 grid lg:grid-cols-12 gap-10 lg:gap-16 items-end`}>
            <div className="lg:col-span-7">
              <h2 className={h2Class}>Prenota il tuo Capodanno</h2>
              <p className="text-black-pure/75 leading-relaxed mt-5 max-w-xl">
                La prenotazione è obbligatoria. Scrivici con il tuo nome e il numero di persone: ti rispondiamo per
                confermare il tavolo per la cena, il brindisi e la notte con il DJ set.
              </p>
            </div>
            <div className="lg:col-span-5 flex min-w-0 flex-col gap-3">
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-3 bg-black-pure text-white px-7 py-4 font-syne text-xs font-bold uppercase tracking-[.12em] hover:bg-accent-gold hover:text-black-pure focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black-pure"
              >
                <MessageSquare size={16} aria-hidden="true" /> Scrivici su WhatsApp
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Prenotazione Cena di Capodanno")}`}
                className="inline-flex min-h-12 min-w-0 items-center justify-center gap-3 border border-black-pure/40 text-black-pure px-5 sm:px-7 py-4 break-all text-center font-syne text-xs font-bold uppercase tracking-[.12em] hover:border-black-pure focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black-pure"
              >
                <Mail size={16} aria-hidden="true" /> {CONTACT_EMAIL}
              </a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t border-white/10 bg-black-elevated/25">
          <div className="max-w-[1100px] mx-auto px-6 md:px-12 py-16 md:py-24">
            <h2 className={`${h2Class} mb-9`}>Domande frequenti</h2>
            <div className="divide-y divide-white/10 border-y border-white/10">
              {CAPODANNO_FAQS.map((faq) => (
                <details key={faq.question} className="py-5 group">
                  <summary className="cursor-pointer pr-2 text-lg font-medium group-open:text-accent-gold">{faq.question}</summary>
                  <p className="text-text-secondary leading-relaxed mt-3 max-w-3xl">{faq.answer}</p>
                </details>
              ))}
            </div>
            <a href={WA_URL} target="_blank" rel="noopener noreferrer" className={`${ctaPrimary} mt-10`}>
              Prenota su WhatsApp <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
