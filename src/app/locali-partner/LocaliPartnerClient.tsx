"use client";

import { FormEvent, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { submitContactForm } from "@/app/actions/contact";
import { trackLead } from "@/lib/analytics";
import { PARTNER_FAQS, PARTNER_PROCESS } from "./partnerContent";

export function LocaliPartnerClient() {
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);
  const submitting = useRef(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    const formElement = event.currentTarget;
    submitting.current = true;
    setPending(true);
    setStatus("Invio in corso…");
    try {
      const data = new FormData(formElement);
      const result = await submitContactForm({
        name: String(data.get("name") || "").trim(),
        email: String(data.get("email") || "").trim(),
        leadType: "partner",
        b_contact_name: String(data.get("b_contact_name") || ""),
        venue: String(data.get("venue") || "").trim(),
        phone: String(data.get("phone") || "").trim(),
        city: String(data.get("city") || "").trim(),
        venueType: String(data.get("venueType") || "").trim(),
        capacity: String(data.get("capacity") || "").trim(),
        message: String(data.get("message") || "").trim(),
      });
      setStatus(result.success ? "Richiesta inviata. Ti ricontatteremo presto." : result.error || "Controlla i dati inseriti.");
      if (result.success) trackLead("partner");
      if (result.success) formElement.reset();
    } catch {
      setStatus("Errore di connessione. I dati sono conservati: riprova.");
    } finally {
      submitting.current = false;
      setPending(false);
    }
  }

  return (
    <div className="bg-black-pure text-text-primary min-h-screen">
      <section className="relative min-h-[68svh] flex items-end overflow-hidden border-b border-white/10"><Image src="/images/format/il-palqo/serata-envy-torino.webp" alt="Una serata Il PalQo di Black Bulls Lab all’Envy, a Torino" fill priority sizes="100vw" className="object-cover opacity-35" /><div className="absolute inset-0 bg-gradient-to-t from-black-pure via-black-pure/80 to-black-pure/20" /><div className="relative z-10 max-w-[1440px] mx-auto w-full px-6 md:px-12 py-20 md:py-24"><p className="text-accent-gold text-xs uppercase tracking-[.28em] mb-5">Black Bulls Lab · Torino e Piemonte</p><h1 className="font-serif text-5xl md:text-8xl max-w-5xl leading-[.9]">Porta un format Black Bulls Lab <span className="text-accent-gold italic">nel tuo locale.</span></h1><p className="max-w-2xl text-lg text-text-secondary leading-relaxed mt-7">Black Bulls Lab collabora con ristoranti, bistrot, hotel e location di Torino e Piemonte per ospitare format ed esperienze dal vivo.</p><Link href="#proposta" className="inline-flex items-center gap-3 mt-9 bg-accent-gold text-black-pure px-8 py-5 font-syne text-xs font-bold uppercase tracking-[.2em] hover:bg-white focus-visible:ring-2 focus-visible:ring-white">Proponi la tua location <ArrowRight size={16} /></Link></div></section>

      <section className="max-w-[1440px] mx-auto px-6 md:px-12 py-16 md:py-24"><p className="text-accent-gold text-xs uppercase tracking-[.28em] mb-4">Perché organizzarlo</p><h2 className="font-serif text-4xl md:text-6xl max-w-4xl mb-9">Un format che dà al tuo spazio un nuovo motivo per incontrarsi.</h2><div className="grid md:grid-cols-4 gap-px bg-white/10">{["Un motivo per scegliere il locale", "Un contenuto da comunicare", "Una serata che può replicarsi", "Un’esperienza che differenzia"].map((item, index) => <div key={item} className="bg-black-pure p-7 min-h-40"><span className="text-accent-gold font-syne text-sm">0{index + 1}</span><h3 className="text-xl mt-5">{item}</h3></div>)}</div></section>

      <section className="border-y border-white/10 bg-black-elevated/25"><div className="max-w-[1440px] mx-auto px-6 md:px-12 py-16 md:py-24 grid lg:grid-cols-2 gap-12"><div><p className="text-accent-gold text-xs uppercase tracking-[.28em] mb-4">Format disponibili</p><h2 className="font-serif text-4xl md:text-6xl">Un’esperienza già pronta per il tuo pubblico.</h2></div><div className="space-y-6"><div className="border border-white/15 p-6"><h3 className="text-2xl">A Cena con il Bugiardo</h3><p className="text-text-secondary leading-relaxed mt-3">Una cena interattiva creata da Black Bulls Lab a Torino. Un format in cui il tavolo diventa parte dell’esperienza.</p><Link href="/format/a-cena-con-il-bugiardo" className="inline-flex items-center gap-3 mt-5 text-accent-gold font-syne text-xs uppercase tracking-[.18em] hover:text-white">Scopri il format <ArrowRight size={16} /></Link></div><div className="flex flex-wrap gap-x-6 gap-y-3 text-sm"><Link href="/format/il-palqo" className="text-text-secondary hover:text-accent-gold">Il PalQo <ArrowRight className="inline" size={14} /></Link><Link href="/format/cena-con-delitto" className="text-text-secondary hover:text-accent-gold">Cena Con Delitto <ArrowRight className="inline" size={14} /></Link></div><p className="text-text-secondary leading-relaxed">La scelta viene valutata in base a spazio, pubblico e obiettivo della collaborazione.</p></div></div></section>

      <section className="max-w-[1440px] mx-auto px-6 md:px-12 py-16 md:py-24 overflow-hidden"><div className="grid min-w-0 w-full max-w-full lg:grid-cols-2 gap-12"><div className="min-w-0 max-w-full"><p className="text-accent-gold text-xs uppercase tracking-[.28em] mb-4">Chi fa cosa</p><h2 className="font-serif break-words text-4xl md:text-6xl">Ruoli chiari, collaborazione concreta.</h2></div><div className="grid min-w-0 w-full max-w-full overflow-hidden sm:grid-cols-2 gap-px bg-white/10"><div className="min-w-0 max-w-full overflow-hidden bg-black-pure p-7"><h3 className="break-words text-2xl">Black Bulls Lab</h3><p className="break-words text-text-secondary leading-relaxed mt-4">Format, conduzione e regia, materiali, tecnologia quando utile, coordinamento e supporto promo.</p></div><div className="min-w-0 max-w-full overflow-hidden bg-black-pure p-7"><h3 className="break-words text-2xl">La location</h3><p className="break-words text-text-secondary leading-relaxed mt-4">Spazio, food &amp; beverage, staff e servizio, collaborazione operativa e comunicazione locale.</p></div></div></div></section>

      <section className="border-y border-white/10 bg-black-elevated/25"><div className="max-w-[1440px] mx-auto px-6 md:px-12 py-16 md:py-24"><p className="text-accent-gold text-xs uppercase tracking-[.28em] mb-4">Processo</p><h2 className="font-serif text-4xl md:text-6xl mb-10">Dalla location alla serata.</h2><div className="grid md:grid-cols-5 gap-px bg-white/10">{PARTNER_PROCESS.map(([number, title, text]) => <div key={number} className="bg-black-elevated p-6"><span className="text-accent-gold font-syne text-sm">{number}</span><h3 className="text-xl mt-5">{title}</h3><p className="text-sm text-text-secondary leading-relaxed mt-3">{text}</p></div>)}</div></div></section>

      <section className="max-w-[1100px] mx-auto px-6 md:px-12 py-16 md:py-24"><div className="grid lg:grid-cols-2 gap-12"><div><p className="text-accent-gold text-xs uppercase tracking-[.28em] mb-4">Cosa valutiamo</p><h2 className="font-serif text-4xl md:text-6xl">Ogni spazio ha il suo modo di funzionare.</h2></div><div className="text-text-secondary leading-relaxed space-y-4"><p>Valutiamo spazio e disposizione, pubblico, servizio food &amp; beverage, staff, date, comunicazione locale e compatibilità con il format.</p><p>Menu, prezzo pubblico, prenotazioni e modalità economiche vengono definiti in base a location e format.</p></div></div></section>

      <section className="max-w-[1100px] mx-auto px-6 md:px-12 pb-16 md:pb-24"><p className="text-accent-gold text-xs uppercase tracking-[.28em] mb-4">Domande frequenti</p><h2 className="font-serif text-4xl md:text-6xl mb-10">Prima di proporre lo spazio.</h2><div className="divide-y divide-white/10 border-y border-white/10">{PARTNER_FAQS.map((faq) => <details key={faq.question} className="py-5 group"><summary className="cursor-pointer list-none pr-8 text-lg font-medium group-open:text-accent-gold">{faq.question}</summary><p className="text-text-secondary leading-relaxed mt-3 max-w-3xl">{faq.answer}</p></details>)}</div></section>

      <section id="proposta" className="border-y border-white/10 bg-black-elevated/25"><div className="max-w-[1100px] mx-auto px-6 md:px-12 py-16 md:py-24 grid lg:grid-cols-2 gap-10"><div><p className="text-accent-gold text-xs uppercase tracking-[.28em] mb-4">Collaborazione</p><h2 className="font-serif text-4xl md:text-6xl">Proponi la tua location.</h2><p className="text-text-secondary leading-relaxed mt-6">Raccontaci spazio, città e pubblico. Definiremo insieme se e come ospitare un format BBL.</p></div><form aria-busy={pending} onSubmit={handleSubmit} className="space-y-4" aria-label="Proposta location partner"><input type="text" name="b_contact_name" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" /><input id="partner-name" name="name" required placeholder="Nome e cognome" aria-label="Nome e cognome" className="w-full bg-black-pure border border-white/15 px-4 py-4 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold" /><input id="partner-venue" name="venue" required placeholder="Nome del locale" aria-label="Nome del locale" className="w-full bg-black-pure border border-white/15 px-4 py-4 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold" /><input id="partner-email" name="email" type="email" required placeholder="Email" aria-label="Email" className="w-full bg-black-pure border border-white/15 px-4 py-4 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold" /><input id="partner-phone" name="phone" type="tel" placeholder="Telefono" aria-label="Telefono" className="w-full bg-black-pure border border-white/15 px-4 py-4 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold" /><div className="grid sm:grid-cols-2 gap-4"><input id="partner-city" name="city" required placeholder="Città" aria-label="Città" className="w-full bg-black-pure border border-white/15 px-4 py-4 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold" /><input id="partner-type" name="venueType" required placeholder="Tipologia location" aria-label="Tipologia location" className="w-full bg-black-pure border border-white/15 px-4 py-4 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold" /></div><input id="partner-capacity" name="capacity" placeholder="Capienza indicativa" aria-label="Capienza indicativa" className="w-full bg-black-pure border border-white/15 px-4 py-4 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold" /><textarea id="partner-message" name="message" required placeholder="Messaggio" aria-label="Messaggio" rows={5} className="w-full bg-black-pure border border-white/15 px-4 py-4 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold" /><button disabled={pending} type="submit" className="inline-flex items-center gap-3 bg-accent-gold text-black-pure px-7 py-4 font-syne text-xs font-bold uppercase tracking-[.2em] hover:bg-white focus-visible:ring-2 focus-visible:ring-white">Proponi la tua location <ArrowRight size={16} /></button><p className="text-xs text-text-secondary">Inviando la richiesta, dichiari di aver letto la <Link href="/privacy-policy" className="underline">Privacy Policy</Link>.</p><p role="status" aria-live="polite" className="text-sm text-accent-gold min-h-5">{status}</p></form></div></section>
    </div>
  );
}
