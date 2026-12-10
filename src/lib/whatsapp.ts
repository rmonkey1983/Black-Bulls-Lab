export const WA_PHONE = "393342010067";

export const WA_MESSAGES = {
    default: "Ciao! Vorrei informazioni su un evento con Black Bulls Lab",
    cenaConDelitto: "Ciao! Sono interessato/a alla Cena Con Delitto. Potete darmi info su date e prezzi?",
    bugiardo: 'Ciao! Sono interessato/a a "A Cena Con Il Bugiardo". Potete darmi info su date e prezzi?',
    ilPalqo: "Ciao! Vorrei sapere di più su Il PalQo. Quando è la prossima data?",
    corporate: "Ciao! Sto organizzando un evento aziendale per la mia azienda. Posso avere un preventivo?",
    goldenVoice: "Ciao! Vorrei informazioni su The Golden Voice, il concorso canoro in preparazione.",
    privati: "Ciao! Vorrei organizzare una festa privata. Posso avere un preventivo?",
    capodanno: "Ciao! Vorrei prenotare la Cena musicale di Capodanno del 31 dicembre all'XO di Via Po. Siamo in … persone.",
    compleanno:"Ciao! Vorrei organizzare una festa di compleanno con voi. Quante persone accettate?",
};

export const buildWAUrl = (msg: string) =>
    `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(msg)}`;


