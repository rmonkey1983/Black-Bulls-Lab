# Audit SEO — Black Bulls Lab (blackbullslab.it)

- **Stato:** provisional (nessun bundle formale `seo-findings.json` validato; consegna per decisione del proprietario)
- **Data evidenze:** 2026-12-09
- **Responsabile decisioni:** proprietario del sito (Black Bulls Lab)
- **Prossima destinazione:** approvazione delle correzioni P0/P1 → implementazione sul branch → deploy

## 1. Charter

| Voce | Valore |
|---|---|
| Obiettivo | Verificare la salute SEO tecnica, on-page, dati strutturati, sitemap/robots, linking interno e discovery per AI search, dopo l'aggiunta di `/capodanno-torino` e del link Calendario nel menu |
| Rischio business | Pagine B2C/B2B non indicizzate o attribuite al dominio sbagliato; anteprime social degradate; dati strutturati con claim non verificati |
| Domini | `blackbullslab.it` (canonico dichiarato nel codice), `blackbullslab.com` (risponde in produzione) |
| Ambienti | **Locale**: build di produzione del branch `fix/conversione-richieste` servita con `next start`. **Live**: solo GET su robots.txt, sitemap.xml, llms.txt, sitemap.md, redirect e canonical di 4 URL |
| Campione | Tutte le 23 URL della sitemap locale + 6 route escluse/utility + 2 URL 404 (31 URL). Copertura completa delle route statiche indicizzabili |
| Lingua | Solo `it` (nessun hreflang necessario) |
| Esclusioni | `/admin`, API, Liar System, contenuti dinamici `/calendario/[id]` (nessun evento DB disponibile nel campione), Core Web Vitals, backlink, keyword/competitor |
| Accessi mancanti | Google Search Console, analytics, log del server, dashboard di hosting. Nessuna affermazione su indicizzazione, ranking, traffico o citazioni AI |

## 2. Evidenze

| Evidenza | File | Note |
|---|---|---|
| Crawl locale (31 URL: status, title, description, canonical, robots, OG, H1, JSON-LD, link interni, alt) | [raw/local-crawl.json](raw/local-crawl.json) | User-agent Node; controprova con UA Googlebot, Chrome e bot social/AI su `/`, `/team/julian`, `/capodanno-torino` |
| URL della sitemap locale | [raw/local-sitemap-paths.txt](raw/local-sitemap-paths.txt) | Generata da `next-sitemap` in postbuild |
| robots.txt live | [raw/live/robots.txt](raw/live/robots.txt) | |
| sitemap.xml live | [raw/live/sitemap.xml](raw/live/sitemap.xml) | 22 URL, tutte `.com` |
| Validazione llms.txt (validatore della suite) | [raw/llms-txt-validation.txt](raw/llms-txt-validation.txt) | Profilo della suite, non uno standard universale |
| Parità FAQ schema/testo visibile | Riprodotta durante l'audit (script ad hoc) | 8/8 pagine in parità |

## 3. Cosa funziona (confermato in locale)

- Tutte le 23 URL della sitemap rispondono 200, hanno title unico, una sola H1 e meta description.
- Canonical auto-referenziale su 20/23 pagine indicizzabili (eccezione: `/team/*`, vedi F2).
- `noindex` corretto su `/case-study`, `/gallery`, `/checkin`, `/profile`, `/success`, `/talents`; le URL inesistenti rispondono 404 con `noindex`.
- Lo schema FAQPage corrisponde al testo visibile su tutte le 8 pagine che lo usano.
- `<html lang="it">`; nessuna `<img>` senza `alt` nell'HTML server.
- Metadata nell'`<head>` per Googlebot, Bingbot, GPTBot, ClaudeBot, PerplexityBot, facebookexternalhit, LinkedInBot, Twitterbot, WhatsApp e Chrome (verificato su `/team/julian` e `/`).
- Live: `www` e `http` → 301 verso `https://blackbullslab.it/`.

## 4. Risultati

Legenda: **Confermato** = difetto riprodotto con evidenza. **Opportunità** = miglioramento motivato, non un errore. **Sconosciuto** = evidenza insufficiente.

### P0 — Critici

**F1. Dominio canonico diviso tra codice e produzione (Confermato, live)**
- Live: sia `blackbullslab.it` sia `blackbullslab.com` dichiarano `canonical: https://blackbullslab.com…`. `blackbullslab.com` risponde **200** (nessun redirect). robots.txt live → `Sitemap: https://blackbullslab.com/sitemap.xml`; la sitemap live elenca 22 URL `.com`.
- Codice: il commit `3f878b7` (2026-11-28) dichiara `.it` come canonico, ma il branch `fix/conversione-richieste` ha **17 commit non presenti in `origin/main`**, quindi la correzione non è in produzione.
- Rischio: i motori consolidano tutto sul `.com`; ogni nuova pagina, Capodanno inclusa, viene attribuita al dominio che il codice considera non canonico.
- Azione proposta (in attesa di approvazione): confermare `.it` come dominio unico → merge/deploy → **301 a livello di host da `.com/*` a `.it/*`** con path preservato → proprietà `.it` in Search Console e invio della sitemap. Se il `.com` è già indicizzato, valutare lo strumento "Cambio di indirizzo".
- Responsabili: proprietario (decisione sul dominio), sviluppo (merge/deploy), hosting/DNS (redirect).

**F2. Le pagine `/team/*` dichiarano la homepage come canonica (Confermato, locale e live)**
- `src/app/team/[id]/page.tsx` non imposta `alternates.canonical`, quindi eredita `canonical: "/"` dal layout root (`src/app/layout.tsx`). Le 3 pagine sono anche nella sitemap e ricevono **0 link interni** nell'HTML server.
- Rischio: segnali contraddittori (sitemap "indicizza" contro canonical "è la home"); le pagine dei performer probabilmente non vengono indicizzate. Il `canonical: "/"` nel layout root è una trappola per ogni pagina futura che si dimentichi di sovrascriverlo.
- Azione: canonical per pagina in `generateMetadata`; togliere `alternates` dal layout root (la home lo ha già in `homepageMetadata`); collegare le pagine team da `/chi-siamo` e dalla firma autore del blog.

### P1 — Alti

**F3. Immagini OG dichiarate 1200×630 ma i file sono 640×640 (Confermato)**
- `bg-hero-wide`, `bg-stage-lights`, `bg-venue-crowd`, `service-plating`, `vibe-live-jazz` e `service-performance` sono 640×640. Le usano home, blog, format, eventi, chi-siamo, contatti e locali-partner, con `width: 1200, height: 630` dichiarati nei metadata.
- Effetto: anteprime social ritagliate o a bassa risoluzione; dimensioni dichiarate false. Uniche eccezioni corrette: Bugiardo e Capodanno.
- Azione: creare asset 1200×630 per pagina o per gruppo.

**F4. Pagine senza `og:image` (Confermato)**
- `/calendario` (ora nel menu), `/cookie-policy`, `/privacy-policy`, `/case-study`: l'`openGraph` a livello di pagina sostituisce quello del layout senza immagine.

**F5. llms.txt incoerente con il sito (Confermato)**
- 9 link su 10 puntano a `.com`; mancano `/eventi-privati`, `/locali-partner` e `/contatti`. Le descrizioni divergono dalle pagine: Cena con Delitto "con attori dal vivo" (la pagina non lo dice), Il PalQo "con voto del pubblico" (la pagina dice stand-up e improvvisazione).
- Il validatore della suite fallisce: manca il blockquote di sintesi, e le liste sono righe di testo invece di link Markdown. Questo è un profilo della suite, non un requisito dei motori.
- Rischio GEO: descrizioni di entità contraddittorie tra fonti dello stesso sito.

**F6. Format flagship senza dati strutturati (Confermato; da verificare con il proprietario)**
- `/format/a-cena-con-il-bugiardo` (nel menu, linkato da 22 pagine): nessun JSON-LD di pagina, H1 = immagine del logo (alt "A Cena con il Bugiardo"), nessun testo H1 con "Torino". Le altre pagine format hanno Service e FAQPage.
- Nota: AGENTS.md vieta di toccare il Liar System; serve conferma che la landing pubblica sia fuori da quel perimetro.

**F7. Metadata delle pagine team incompleti (Confermato)**
- Description troncata a metà parola (`substring(0, 155)`: "…indimenticab", "…una s"); `og:url` assente; immagine OG di Julian in PNG da 579 KB e formato 1:1.

### P2 — Medi

**F8. Schema Article del blog impreciso (Confermato)**
- `description` = titolo invece della meta description; `author.url` = Instagram invece della pagina autore; `image` = immagine generica 640×640 invece dell'OG dell'articolo; manca `mainEntityOfPage`.

**F9. Title troppo lungo (Confermato)**
- `/blog/cena-aziendale-originale-torino`: 97 caratteri, troncato in SERP.

**F10. Linking interno debole verso alcune pagine (Confermato)**
- Link interni in entrata (HTML server): `/capodanno-torino` 1 (solo `/calendario`); `/blog/benvenuti-nel-lab` e `/blog/dietro-le-quinte-cena-con-delitto` 1 (solo `/blog`); `/format/the-golden-voice` 3; `/team/*` 0.
- Capodanno è stagionale: fino al 31/12 valutare un link da home ed `/eventi-privati`.

**F11. `/calendario` e `/calendario/[id]` (Confermato nel codice)**
- `/calendario`: 195 parole, description di 81 caratteri, H1 "Prossime Date" senza località, nessuno schema Event per gli eventi DB, stile fuori brand (`#FFD700`).
- `/calendario/[id]`: prezzo mostrato di **€50 di fallback** quando il DB non ha un prezzo (`event.price ?? 50`, riga 124) e "Posti limitati" fisso nella meta description (riga 68). È un prezzo inventato, vietato da AGENTS.md. Il checkout server legge invece il prezzo dal DB, quindi prezzo mostrato e prezzo addebitato possono divergere.

**F12. Sitemap (Confermato)**
- `lastmod` uguale all'ora di build per tutte le URL (segnale senza valore); URL `/team/*` in conflitto con la canonical (F2); `robotsTxtOptions` in `next-sitemap.config.js` è inutilizzato (fa fede `robots.ts`).

**F13. Codice schema morto con claim non verificati (Confermato, non renderizzato)**
- `src/components/seo/JsonLd.tsx` `LocalBusinessSchema`: prezzi 45/55/50 €, orari ven–sab 19:30, metodi di pagamento. `EntertainmentBusinessSchema`: "attori dal vivo".
- `src/lib/jsonld.ts` `getFaqJsonLd`: "30–40 partecipanti", "prezzi trasparenti tutto incluso". Commento "AggregateRating".
- Oggi viene renderizzato solo `WebSiteSchema`, `buildOrganizationSchema`, `buildArticleSchema` e `buildFAQSchema`. Il rischio è il riuso accidentale. Azione: rimuovere dopo il controllo dei riferimenti.

**F14. H1 della home senza entità (Opportunità)**
- "Il pubblico cambia tutto." non nomina servizio né città; il contesto lo danno solo la description e l'Organization. È una scelta di brand voice da decidere col proprietario.

### Sconosciuti (servono dati)

- Stato di indicizzazione reale `.it` vs `.com`, query e CTR: serve Search Console.
- Core Web Vitals sul campo: serve CrUX/Search Console.
- Contenuto di `/calendario/[id]` con eventi reali: nessun evento DB nel campione.

## 5. Mappa priorità e responsabili

| # | Priorità | Tipo | Responsabile | Dipendenze | Reversibilità |
|---|---|---|---|---|---|
| F1 | P0 | Confermato | Proprietario + sviluppo + hosting | Decisione sul dominio | 301 reversibile ma con costo di reindicizzazione |
| F2 | P0 | Confermato | Sviluppo | — | Alta |
| F3, F4 | P1 | Confermato | Design + sviluppo | Asset immagine | Alta |
| F5 | P1 | Confermato | Contenuti + sviluppo | F1 (dominio) | Alta |
| F6 | P1 | Confermato | Proprietario (perimetro Liar) + sviluppo | Conferma perimetro | Alta |
| F7 | P1 | Confermato | Sviluppo | — | Alta |
| F8–F12 | P2 | Confermato | Sviluppo / contenuti | F11 richiede verifica checkout | Alta |
| F13 | P2 | Confermato | Sviluppo | Controllo riferimenti | Alta |
| F14 | P2 | Opportunità | Proprietario | — | Alta |

## 6. Limiti

- Nessun accesso a Search Console, analytics, log o hosting: nessuna conclusione su indicizzazione, posizionamento, traffico, crawl reale o citazioni AI.
- Il crawl locale riflette il branch non mergiato, non la produzione. Della produzione ho verificato solo i file e le URL elencati in §2.
- I conteggi di link e parole sono indicatori strutturali, non misure di qualità.
- Nessun bundle `seo-findings.json` formale: questa consegna è **provisional**.

## 7. Prossimi passi proposti (in attesa di approvazione)

1. Decidere il dominio canonico (raccomandato `.it`, coerente con il codice e con AGENTS.md), poi merge/deploy e 301 da `.com`.
2. Correggere F2 (canonical team + layout root) e F7 nello stesso intervento.
3. Produrre le immagini OG 1200×630 (F3) e aggiungerle alle pagine senza immagine (F4).
4. Riscrivere `llms.txt` sul dominio `.it`, con descrizioni allineate alle pagine (F5).
5. Rimuovere il prezzo di fallback e "Posti limitati" da `/calendario/[id]` (F11).
6. Profilo Markdown: vedi [markdown-coverage.md](markdown-coverage.md).

## 8. Stato correzioni (2026-12-09, locale, non committate)

Verificate sulla build di produzione locale: lint, `tsc` e build passano; tutte le 23 URL della sitemap hanno canonical auto-referenziale e `og:image` con dimensioni reali coerenti; parità FAQ 10/10.

| # | Esito | Cosa è stato fatto |
|---|---|---|
| F1 | Parziale | Redirect 308 `blackbullslab.com`/`www` → `blackbullslab.it` in `next.config.ts` (escluso `/api/*` per i webhook). **Resta**: merge + deploy, proprietà `.it` in Search Console, eventuale "Cambio di indirizzo", aggiornare l'URL del webhook Stripe se punta a `.com`. |
| F2 | Risolto | Canonical per pagina sulle pagine team; rimosso `canonical: "/"` dal layout root; sezione "Le persone" in `/chi-siamo` e link "Profilo" nella firma blog. |
| F3 | Risolto | Anteprime 1200×630 in `public/images/og/` (foto del brand + logo ufficiale) usate in tutti i metadata; helper `toOgImage` per il blog. |
| F4 | Risolto | `og:image` su calendario, cookie, privacy e case-study. |
| F5 | Risolto | `llms.txt` riscritto su `.it`, completo, descrizioni allineate; il validatore della suite passa. |
| F6 | **Falso positivo** | Il format Bugiardo ha già Service e FAQPage (9 domande in parità): il primo crawl non leggeva gli script JSON-LD con `id` prima di `type`. |
| F7 | Risolto | Description troncata a fine parola, `og:url`, foto di Julian in WebP (35 KB invece di 579 KB). |
| F8 | Risolto | Schema Article: description reale, autore → `/team/julian`, immagine di copertina, `mainEntityOfPage`. |
| F9 | Risolto | `seoTitle` nel frontmatter (49 caratteri) per l'articolo sulla cena aziendale. |
| F10 | Risolto | Capodanno nel footer (22 link in entrata); articoli blog collegati da `/chi-siamo` e `/format/cena-con-delitto`. |
| F11 | Risolto | Calendario: description, H1 con Torino, OG, colori del brand. Dettaglio evento: niente più prezzo di fallback (prezzo dal DB come il checkout, altrimenti "Da confermare" e niente form), niente "Posti limitati", schema Event con soli dati DB. |
| F12 | Risolto | `lastmod` di build rimosso; `robotsTxtOptions` inutilizzato rimosso. |
| F13 | Risolto | Rimossi gli schema non usati con claim non verificati (`LocalBusinessSchema`, `EntertainmentBusinessSchema`, `getFaqJsonLd`, `buildReviewSchema`, `buildEventSchema` e altri). |
| F14 | Non modificato | Scelta di brand voice: resta al proprietario. |
