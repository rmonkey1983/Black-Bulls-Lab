/**
 * BRAND & SITE METADATA
 */
export const SITE_NAME = "Black Bulls Lab";
export const FORMAT_ACCENT_OXBLOOD = "#641F2E";
export const SITE_DESCRIPTION = "Format ed esperienze dal vivo a Torino in cui il pubblico è parte attiva: serate pubbliche, eventi privati, aziende e location.";
export const SITE_KEYWORDS = [
    "dinner show Torino",
    "eventi immersivi Torino",
    "cena spettacolo Torino",
    "team building creativo Torino",
    "esperienze interattive",
    "format eventi originali",
    "A Cena Con Il Bugiardo",
    "Il PalQo",
    "Cena Con Delitto Torino",
    "intrattenimento aziendale",
    "cosa fare a Torino",
    "esperienze digitali dal vivo"
];
export const SITE_URL = "https://blackbullslab.it";

/**
 * CONTACT INFORMATION
 */
export const CONTACT_EMAIL = "eventi@blackbullslab.it";
export const CONTACT_PHONE = "+39 334 2010067";
export const CONTACT_WHATSAPP = "393342010067"; // No spaces or symbols for deep links

/**
 * SOCIAL LINKS
 */
export const SOCIAL_LINKS = {
    instagram: "https://instagram.com/blackbullslab",
    facebook: "https://facebook.com/blackbullslab",
    tiktok: "https://tiktok.com/@blackbullslab",
};

/**
 * MAIN NAVIGATION
 */
export const NAV_LINKS = [
    { label: "Esperienze", href: "/format" },
    { label: "A cena con il bugiardo", href: "/format/a-cena-con-il-bugiardo" },
    { label: "Calendario", href: "/calendario" },
    { label: "Aziende", href: "/eventi-aziendali" },
    { label: "Locali & Partner", href: "/locali-partner" },
    { label: "Eventi Privati", href: "/eventi-privati" },
    { label: "Chi siamo", href: "/chi-siamo" },
];

/**
 * EVENT FORMATS (EXPERIMENTAL NIGHTS)
 */
export const EXPERIMENTS = [
    { 
        id: "a-cena-con-il-bugiardo",
        name: "A Cena Con Il Bugiardo", 
        href: "/format/a-cena-con-il-bugiardo", 
        subtitle: "Una cena. Un bugiardo. Nessun attore.",
        desc: "Cena interattiva BBL",
        image: "/images/format/a-cena-con-il-bugiardo/card.webp",
        badge: "Format flagship"
    },
    { 
        id: "il-palqo",
        name: "Il PalQo", 
        href: "/format/il-palqo", 
        subtitle: "Dinner & show live con stand-up e improvvisazione.",
        desc: "Format live con conduzione e interazione del pubblico",
        image: "/images/format/il-palqo/serata-envy-torino.webp",
        badge: "Format BBL"
    },
    { 
        id: "cena-con-delitto",
        name: "Cena con Delitto",
        href: "/format/cena-con-delitto", 
        subtitle: "Un caso da ricostruire durante la cena.",
        desc: "Cena e indagine dal vivo",
        image: "/images/format/cena-con-delitto/scena-tra-i-tavoli.webp",
        badge: "Cena investigativa"
    },
    { 
        id: "the-golden-voice",
        name: "The Golden Voice",
        href: "/format/the-golden-voice", 
        subtitle: "Concorso canoro in fase di creazione.",
        desc: "Concorso canoro in preparazione",
        image: "/images/brand/bg-stage-lights.webp",
        badge: "In preparazione",
        upcoming: true
    }
];


/**
 * TECHNICAL CONFIG
 */

/**
 * ASSETS
 */
export const LOGO_PATH = "/brand/bbl-logo-horizontal.webp";
