import { SITE_URL, SITE_NAME } from "@/lib/constants";


// ─── WebSite Schema ───────────────────────────────────────────────────────────

export function WebSiteSchema() {
    const schema = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        description: "Format ed esperienze dal vivo a Torino e in Piemonte per pubblico, aziende, feste private e location.",
        inLanguage: "it-IT",
        publisher: {
            "@type": "Organization",
            "@id": `${SITE_URL}/#organization`,
            name: SITE_NAME,
        },
        potentialAction: {
            "@type": "SearchAction",
            target: `${SITE_URL}/blog?search={search_term_string}`,
            "query-input": "required name=search_term_string",
        },
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
}
