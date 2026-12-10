import type { Metadata } from 'next';
import { getStrictSupabaseAdmin, supabase as publicSupabase } from '@/lib/supabase';
import { SITE_URL } from '@/lib/constants';
import Link from 'next/link';
import { Calendar, MapPin, Users, ArrowRight } from 'lucide-react';

// Questa riga dice a Next.js di non salvare la pagina in cache,
// garantendo che i posti disponibili siano sempre aggiornati al secondo.
export const revalidate = 0; 

export const metadata: Metadata = {
  title: 'Prossime date ed eventi a Torino',
  description: 'Calendario delle serate Black Bulls Lab a Torino e in Piemonte: date pubbliche, location e prenotazioni per format ed esperienze dal vivo.',
  alternates: { canonical: `${SITE_URL}/calendario` },
  openGraph: {
    title: 'Prossime date ed eventi a Torino | Black Bulls Lab',
    description: 'Calendario delle serate Black Bulls Lab a Torino e in Piemonte: date pubbliche, location e prenotazioni per format ed esperienze dal vivo.',
    url: `${SITE_URL}/calendario`,
    images: [{ url: `${SITE_URL}/images/og/serata-envy.webp`, width: 1200, height: 630, alt: "Serate Black Bulls Lab a Torino" }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Prossime date ed eventi a Torino | Black Bulls Lab',
    description: 'Calendario delle serate Black Bulls Lab a Torino e in Piemonte: date pubbliche, location e prenotazioni per format ed esperienze dal vivo.',
    images: [`${SITE_URL}/images/og/serata-envy.webp`],
  },
};

export default async function CalendarioPage() {
  let supabase;
  try {
    supabase = getStrictSupabaseAdmin();
  } catch {
    supabase = publicSupabase;
  }

  // Preleviamo gli eventi da oggi in poi, ordinati per data
  const now = new Date().toISOString();
  const { data: events, error } = await supabase
    .from('events')
    .select('*')
    .gte('event_date', now)
    .order('event_date', { ascending: true });

  if (error) {
    console.error("Errore recupero eventi calendario:", error);
    return <div className="text-center text-red-500 py-20 font-bold">Errore di connessione al database.</div>;
  }

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-12 font-sans pt-32 md:pt-36 relative z-10">
      <div className="max-w-6xl mx-auto">
        
        <header className="mb-16 text-center md:text-left border-b border-zinc-900 pb-8">
          <h1 className="font-serif text-4xl md:text-6xl leading-[.95] text-white mb-4">
            Prossime date <span className="text-accent-gold italic">a Torino.</span>
          </h1>
          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl">
            Consulta le prossime esperienze ed eventi Black Bulls Lab a Torino e in Piemonte.
          </p>
        </header>

        <Link
          href="/capodanno-torino"
          className="group mb-12 flex flex-col gap-4 border border-accent-gold/30 bg-accent-gold/5 p-6 md:flex-row md:items-center md:justify-between md:p-8 hover:border-accent-gold transition-colors"
        >
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-accent-gold mb-2">31 dicembre 2026 · Via Po 46, Torino</p>
            <h2 className="font-serif text-2xl md:text-3xl text-white">Cena musicale di Capodanno</h2>
            <p className="text-zinc-400 mt-2">Cena con musica dal vivo, brindisi di mezzanotte e DJ set per tutta la notte all&apos;XO Restaurant Café.</p>
          </div>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-accent-gold group-hover:text-white transition-colors shrink-0">
            Menu e prenotazioni
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </span>
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {events?.map((event) => {
            const isSoldOut = event.available_slots === 0;
            const eventDate = new Date(event.event_date);
            
            return (
              <div key={event.id} className="bg-zinc-950 border border-zinc-900 overflow-hidden hover:border-zinc-700 transition-colors flex flex-col group relative">
                
                {/* Linea superiore che cambia colore se è Sold Out */}
                <div className={`h-1 w-full transition-colors ${isSoldOut ? 'bg-red-600' : 'bg-accent-gold'}`} />

                <div className="p-8 flex flex-col grow">
                  {/* Intestazione Card: Calendario e Badge Posti */}
                  <div className="flex justify-between items-start mb-8 gap-3">
                    <div className="bg-zinc-900 border border-zinc-800 text-zinc-300 px-4 py-2 text-center min-w-17.5 shadow-inner">
                      <div className="text-[10px] uppercase text-accent-gold font-bold tracking-widest">{eventDate.toLocaleString('it-IT', { month: 'short', timeZone: 'Europe/Rome' })}</div>
                      <div className="text-3xl font-bold text-white mt-1">{eventDate.toLocaleString('it-IT', { day: 'numeric', timeZone: 'Europe/Rome' })}</div>
                    </div>
                    
                    <div className={`text-[10px] uppercase tracking-widest font-bold px-3 py-1.5 rounded-full border ${
                      isSoldOut 
                        ? 'bg-red-500/10 text-red-500 border-red-500/20' 
                        : 'bg-green-500/10 text-green-500 border-green-500/20'
                    }`}>
                      {isSoldOut ? 'Sold Out' : `${event.available_slots} Posti Liberi`}
                    </div>
                  </div>

                  {/* Info Evento */}
                  <h2 className="text-2xl font-bold text-white mb-6 group-hover:text-accent-gold transition-colors uppercase tracking-wide">
                    {event.location_name}
                  </h2>
                  
                  <div className="space-y-4 text-sm text-zinc-400 mb-10 grow">
                    <div className="flex items-start gap-3">
                      <MapPin size={18} className="text-accent-gold/50 shrink-0 mt-0.5" />
                      <span>{event.location_address}</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <Calendar size={18} className="text-accent-gold/50 shrink-0 mt-0.5" />
                      <span className="capitalize">{eventDate.toLocaleString('it-IT', { weekday: 'long', hour: '2-digit', minute:'2-digit', timeZone: 'Europe/Rome' })}</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <Users size={18} className="text-accent-gold/50 shrink-0 mt-0.5" />
                      <span>Capienza limitata a {event.total_slots} ospiti</span>
                    </div>
                  </div>

                  {/* Zona Acquisto */}
                  <div className="mt-auto pt-6 border-t border-zinc-900">
                    {isSoldOut ? (
                      <div className="w-full py-4 bg-zinc-900 text-zinc-500 text-center text-sm font-bold uppercase tracking-widest rounded-full border border-zinc-800">
                        Lista d&apos;attesa chiusa
                      </div>
                    ) : (
                      <Link
                        href={`/calendario/${event.id}`}
                        className="flex items-center justify-center gap-2 w-full py-4 bg-accent-gold text-black font-bold text-sm uppercase tracking-widest hover:bg-white transition duration-200 group"
                      >
                        Prenota il Posto
                        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Messaggio se non ci sono date in programma */}
        {(!events || events.length === 0) && (
          <div className="text-center py-32 border border-dashed border-zinc-800 bg-zinc-950/50">
            <p className="text-zinc-200 text-lg uppercase tracking-widest font-bold">Al momento non ci sono date pubbliche.</p>
            <p className="text-zinc-400 mt-4 max-w-xl mx-auto px-6">Puoi entrare nella lista d&apos;attesa di A Cena con il Bugiardo o chiederci un evento privato o aziendale.</p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 px-6">
              <Link href="/format/a-cena-con-il-bugiardo" className="inline-flex items-center justify-center min-h-12 w-full sm:w-auto px-7 bg-accent-gold text-black-pure font-syne text-xs font-bold uppercase tracking-[0.12em] hover:bg-white transition-colors">Entra nella lista d&apos;attesa</Link>
              <Link href="/contatti" className="inline-flex items-center justify-center min-h-12 w-full sm:w-auto px-7 border border-white/30 text-white font-syne text-xs font-bold uppercase tracking-[0.12em] hover:border-accent-gold hover:text-accent-gold transition-colors">Richiedi un preventivo</Link>
            </div>
          </div>
        )}
        
      </div>
    </div>
  );
}
