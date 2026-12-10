import { buildFAQSchema } from "@/lib/schemas";

interface FaqItem {
  question: string;
  answer: string;
}

interface FormatFAQProps {
  items: FaqItem[];
}

/**
 * FAQ delle pagine format: stesso schema visivo delle FAQ di /eventi-privati e /eventi-aziendali
 * (elenco a fisarmonica nativo, risposte sempre presenti nell'HTML) e FAQPage identico al testo visibile.
 */
export function FormatFAQ({ items }: FormatFAQProps) {
  const faqSchema = buildFAQSchema(items.map((faq) => ({ q: faq.question, a: faq.answer })));

  return (
    <section className="border-t border-white/10 bg-black-elevated/25">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqSchema }} />
      <div className="max-w-[1100px] mx-auto px-6 md:px-12 py-16 md:py-24">
        <h2 className="font-serif text-3xl md:text-5xl leading-[1.05] mb-9">Domande frequenti</h2>
        <div className="divide-y divide-white/10 border-y border-white/10">
          {items.map((faq) => (
            <details key={faq.question} className="py-5 group">
              <summary className="cursor-pointer pr-2 text-lg font-medium group-open:text-accent-gold">{faq.question}</summary>
              <p className="text-text-secondary leading-relaxed mt-3 max-w-3xl">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
