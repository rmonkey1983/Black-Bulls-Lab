import { SITE_URL, SITE_NAME, CONTACT_PHONE, CONTACT_EMAIL, SOCIAL_LINKS } from "./constants";

/**
 * ============================================================================
 * JSON-LD SCHEMA BUILDERS FOR BLACK BULLS LAB (blackbullslab.it)
 * ============================================================================
 * 
 * These helper functions build compliant, valid JSON-LD schemas.
 * Validation target: Google Rich Results Test (https://search.google.com/test/rich-results)
 */

/**
 * Canonical organization schema.
 * Creates an Organization schema.
 * Impact: General brand identification.
 * 
 * @returns Valid JSON-LD string
 */
export function buildOrganizationSchema(): string {
    // Validation constraint: Must contain brand URL and name.
    const schema = {
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        "name": SITE_NAME,
        "alternateName": "BBL",
        "url": SITE_URL,
        "logo": `${SITE_URL}/brand/bbl-logo-horizontal.webp`,
        "description": "Black Bulls Lab è un laboratorio di Torino che progetta format ed esperienze dal vivo per pubblico, aziende, privati e location.",
        "address": {
            "@type": "PostalAddress",
            "addressLocality": "Torino",
            "addressRegion": "Piemonte",
            "addressCountry": "IT"
        },
        "areaServed": [
            { "@type": "City", "name": "Torino" },
            { "@type": "AdministrativeArea", "name": "Piemonte" }
        ],
        "knowsAbout": ["format dal vivo", "eventi aziendali", "team building", "feste private", "cena con delitto", "dinner show"],
        "contactPoint": {
            "@type": "ContactPoint",
            "telephone": CONTACT_PHONE,
            "email": CONTACT_EMAIL,
            "contactType": "customer service",
            "availableLanguage": "Italian"
        },
        "sameAs": [
            SOCIAL_LINKS.instagram,
            SOCIAL_LINKS.facebook,
            SOCIAL_LINKS.tiktok
        ]
    };
    return JSON.stringify(schema, null, 2);
}

/**
 * 4. buildFAQSchema
 * Creates an FAQPage schema.
 * Impact: FAQ toggle Accordion displays in search results.
 * 
 * @param questions - Array of questions and answers
 * @returns Valid JSON-LD string
 */
export function buildFAQSchema(
    questions: Array<{ q: string; a: string }>
): string {
    // Validation constraint: Must contain Question elements with acceptedAnswer inside.
    const schema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": questions.map(item => ({
            "@type": "Question",
            "name": item.q,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": item.a
            }
        }))
    };
    return JSON.stringify(schema, null, 2);
}

interface ArticleSchemaInput {
    title: string;
    description: string;
    author: string;
    /** Data di pubblicazione (YYYY-MM-DD). */
    publishDate: string;
    /** Ultima revisione sostanziale (YYYY-MM-DD); se assente coincide con publishDate. */
    modifiedDate?: string;
    /** Percorso o URL dell'immagine di copertina. */
    image: string;
    /** URL canonico dell'articolo. */
    url: string;
}

/** Pagine autore interne: il link punta al profilo sul sito, non ai social. */
const AUTHOR_PAGES: Record<string, string> = {
    "julian halili": `${SITE_URL}/team/julian`,
};

/**
 * 5. buildArticleSchema
 * Creates an Article schema for blog posts.
 */
export function buildArticleSchema({ title, description, author, publishDate, modifiedDate, image, url }: ArticleSchemaInput): string {
    const authorUrl = AUTHOR_PAGES[author.toLowerCase()];
    const schema = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": title,
        "description": description,
        "datePublished": publishDate,
        "dateModified": modifiedDate ?? publishDate,
        "mainEntityOfPage": { "@type": "WebPage", "@id": url },
        "url": url,
        "author": authorUrl
            ? { "@type": "Person", "name": author, "url": authorUrl }
            : { "@type": "Organization", "name": SITE_NAME, "url": SITE_URL },
        "publisher": {
            "@type": "Organization",
            "@id": `${SITE_URL}/#organization`,
            "name": SITE_NAME,
            "url": SITE_URL,
            "logo": {
                "@type": "ImageObject",
                "url": `${SITE_URL}/brand/bbl-logo-horizontal.webp`
            }
        },
        "image": image.startsWith("http") ? image : `${SITE_URL}${image}`,
        "inLanguage": "it-IT"
    };
    return JSON.stringify(schema, null, 2);
}
