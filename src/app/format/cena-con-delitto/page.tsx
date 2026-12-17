import { buildFormatMetadata } from "@/lib/metadata";
import { getFormatServiceJsonLd } from "@/lib/jsonld";
import { CenaConDelittoClient } from "./CenaConDelittoClient";
import { CenaConDelittoDettagli } from "./CenaConDelittoDettagli";
import { SITE_URL } from "@/lib/constants";
import { FormatFAQ } from "@/components/sections/FormatFAQ";
import { FormatPaths } from "@/components/events/FormatPaths";
import { buildWAUrl, WA_MESSAGES } from "@/lib/whatsapp";

const PHOTO = "/images/format/cena-con-delitto/scena-tra-i-tavoli.webp";

const CENA_DELITTO_FAQS = [
    { question: "Che cos’è la Cena con Delitto?", answer: "È uno spettacolo teatrale interattivo che va in scena durante la cena: un giallo tra commedia e thriller in cui gli attori recitano tra i tavoli e il pubblico prova a scoprire il colpevole." },
    { question: "Chi va in scena?", answer: "La compagnia di Invito a Cena con Delitto, con l’Ispettore Tourbillon interpretato da Riccardo Pellegrini. Black Bulls Lab realizza la Cena con Delitto in collaborazione con la compagnia." },
    { question: "Ci sono edizioni diverse?", answer: "Sì: i gialli dell’Ispettore Tourbillon, la Horror Edition per un pubblico adulto, Family & Kids a misura di bambino e Cena & Musica con musica dal vivo." },
    { question: "Cosa comprende il biglietto e quanto costa?", answer: "Il biglietto comprende cena e spettacolo. Prezzo e menu cambiano da locale a locale e sono indicati per ogni serata." },
    { question: "In cosa è diversa da A Cena con il Bugiardo?", answer: "Nella Cena con Delitto segui un giallo messo in scena dagli attori e provi a scoprire il colpevole. In A Cena con il Bugiardo devi capire chi, al tavolo, sta mentendo." },
    { question: "Dove si svolge?", answer: "In ristoranti e locali di Torino e del Piemonte. Il locale è indicato per ogni serata." },
    { question: "Come scopro le prossime date?", answer: "Nel calendario e sul sito di Invito a Cena con Delitto. Puoi anche scriverci su WhatsApp." },
    { question: "Posso organizzarla per un’azienda o una festa privata?", answer: "Puoi chiedere un preventivo: valutiamo insieme gruppo, location e modalità." },
];

export const metadata = buildFormatMetadata({
    title: "Cena con Delitto a Torino",
    description: "Cena con Delitto a Torino con la compagnia di Invito a Cena con Delitto: un giallo interattivo tra commedia e thriller durante la cena. Date e preventivi.",
    slug: "cena-con-delitto",
    image: `${SITE_URL}${PHOTO}`,
    keywords: ["cena con delitto Torino", "Invito a Cena con Delitto", "Ispettore Tourbillon"],
});

export default function CenaConDelittoPage() {
    const serviceLd = getFormatServiceJsonLd({
        name: "Cena con Delitto",
        description: "Spettacolo teatrale interattivo durante la cena, realizzato da Black Bulls Lab in collaborazione con la compagnia di Invito a Cena con Delitto: un giallo tra commedia e thriller in cui il pubblico prova a scoprire il colpevole.",
        image: `${SITE_URL}${PHOTO}`,
        url: `${SITE_URL}/format/cena-con-delitto`,
        serviceType: "Cena con delitto",
    });
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }} />
            <CenaConDelittoClient />
            <CenaConDelittoDettagli />
            <FormatPaths
                whatsappHref={buildWAUrl(WA_MESSAGES.cenaConDelitto)}
                joinText="Le date pubbliche sono nel calendario e sul sito di Invito a Cena con Delitto. Scrivici su WhatsApp e ti diciamo quali sono le prossime."
                organizeText="Raccontaci gruppo, occasione e location: valutiamo insieme come portare la Cena con Delitto al tuo evento, a Torino e in Piemonte."
            />
            <FormatFAQ items={CENA_DELITTO_FAQS} />
        </>
    );
}
