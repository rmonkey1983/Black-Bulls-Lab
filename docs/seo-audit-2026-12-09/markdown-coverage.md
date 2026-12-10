# Copertura Markdown e discovery per LLM

- **Stato:** completed (audit); implementazione non avviata, in attesa di approvazione
- **Data evidenze:** 2026-12-09
- **Responsabile:** proprietario del sito (decisione), sviluppo (implementazione)
- **Prossima destinazione:** decisione se adottare il profilo Markdown della suite

## Premessa

Il profilo "Public knowledge profile" della suite (`/llms.txt`, `/sitemap.md`, mappe tematiche ed equivalenti `.md` per ogni pagina canonica idonea) è un **requisito di consegna definito dal proprietario**. Non è un requisito universale di SEO, AEO o GEO, e non garantisce che un motore recuperi o citi i contenuti. Questo documento misura lo scarto rispetto a quel profilo, senza raccomandarne l'adozione come obbligo.

## Inventario idoneo

- **Popolazione:** 23 URL canoniche indicizzabili della sitemap locale ([raw/local-sitemap-paths.txt](raw/local-sitemap-paths.txt)); la produzione ne ha 22 (manca `/capodanno-torino`, non ancora deployata).
- **Escluse (disposizione privata):**
  - `/admin/*`, `/api/*`: area riservata e API.
  - `/checkin`, `/profile`, `/success`: personali o transazionali.
  - `/case-study`, `/gallery`, `/talents`: `noindex`.
  - `/calendario/[id]`: dinamiche, con disponibilità che cambia di continuo. Eleggibilità sconosciuta.
- **Da decidere:** `/team/*` (3 URL). Oggi hanno la canonical sulla home (F2 in [site-audit.md](site-audit.md)). Diventano idonee solo dopo la correzione.

## Copertura attuale

| Elemento | Stato | Evidenza |
|---|---|---|
| `/llms.txt` | Presente ma **non conforme** al profilo: 9/10 link su `.com`, 3 pagine principali assenti, descrizioni non allineate alle pagine | [raw/llms-txt-validation.txt](raw/llms-txt-validation.txt), F5 |
| `/sitemap.md` | **Assente** (live 404) | GET 2026-12-09 |
| Mappe tematiche | Assenti | — |
| Equivalenti `.md` delle pagine | **0/23** | Nessuna route `.md` nel codice; nessun file in `public/` |
| Commenti di navigazione in robots.txt e sitemap XML | Assenti | [raw/live/robots.txt](raw/live/robots.txt) |

**Copertura del sito: 0/23.** Non è possibile dichiarare copertura completa.

## Fonti per la parità dei contenuti

- **Blog (4 articoli):** sorgenti MDX in `content/blog/`. La parità `.md` è ottenibile direttamente dalla stessa revisione.
- **Pagine (19):** contenuto nei componenti TSX (FAQ e dati in costanti, per esempio `privateContent.ts` e `partnerContent.ts`). Serve un passaggio editoriale per produrre Markdown rivisto. Non va generato a partire dall'HTML senza revisione.
- **Capodanno:** dati evento con scadenza (31/12/2026). Il `.md` va rimosso o aggiornato insieme alla pagina.

## Rischi da tenere visibili

- Il Markdown pubblico duplica i contenuti: va deciso il trattamento di indicizzazione (per esempio header `X-Robots-Tag: noindex` sui `.md` o canonical HTTP verso l'HTML).
- Prezzi e date (Capodanno, calendario) devono restare sincronizzati tra HTML e `.md`.
- Nessun contenuto privato (admin, profili, ticket) va esportato.

## Piano proposto (in attesa di approvazione)

1. Prerequisito: risolvere F1 (dominio) e F5 (llms.txt).
2. Riscrivere `/llms.txt` sul dominio `.it`: blockquote di sintesi, sezioni con soli link Markdown, descrizioni identiche alle pagine. Rivalidare con `validate_llms_txt.py`.
3. Se il proprietario adotta il profilo: inventario privato, poi `.md` per blog (da MDX) e per le pagine (testo rivisto), `/sitemap.md`, validazione locale con `manage_markdown_site.py validate` e verifica live dopo la pubblicazione.
