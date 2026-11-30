# Piedimonte Smart

PWA gratuita e open-source per i cittadini di Piedimonte Matese (CE): raccolta differenziata, farmacie, numeri utili, trasporti, eventi e segnalazioni civiche in un'unica app leggibile da smartphone.

## Requisiti

- Node.js 20.19 o superiore (consigliato 22)
- npm 10 o superiore

## Avvio in locale

```bash
npm install
npm run dev       # server di sviluppo su http://localhost:5173
npm run build     # build di produzione in dist/
npm run preview   # prova la build (con service worker) su http://localhost:4173
```

Il service worker è attivo solo nella build: per provare l'installazione come app usa `npm run build` e poi `npm run preview`. Da telefono, nella stessa rete Wi-Fi, usa `npm run preview -- --host` e apri l'indirizzo mostrato nel terminale.

## Struttura

```
public/                  icone PWA e favicon
src/
  config.js              impostazioni (email per le segnalazioni)
  data/                  dati dell'app
    rifiuti.json           calendario raccolta (dati reali)
    numeri_farmacie.json   farmacie e numeri utili (dati reali)
    trasporti.json         linee EAV e AIR Campania (dati reali)
    eventi.js              eventi D'ESEMPIO da sostituire
  components/            elementi grafici riutilizzabili
  hooks/                 navigazione tra sezioni tramite #hash
  sections/              le quattro sezioni: Oggi, Trasporti, Eventi, Segnalazioni
  utils/                 date, telefoni, colori, mailto
```

## Come aggiornare i dati

- **Raccolta differenziata**: in `rifiuti.json` il campo `giornoId` segue la numerazione di JavaScript (0 = domenica, 6 = sabato) e indica la sera in cui esporre il rifiuto.
- **Farmacie e numeri utili**: `numeri_farmacie.json`. Le voci con categoria `Emergenza` vengono evidenziate in rosso.
- **Trasporti**: `trasporti.json`. Il pulsante agli orari ufficiali viene scelto in base all'operatore (`EAV...` o `AIR...`).
- **Eventi**: `eventi.js`. Gli eventi conclusi vengono nascosti automaticamente.
- **Segnalazioni e turni farmacie**: in `src/config.js` trovi l'email del Comune (`EMAIL_SEGNALAZIONI`) e il link ai turni delle farmacie (`URL_TURNI_FARMACIE`).

## Pubblicazione su GitHub e Vercel

1. Crea un repository su GitHub e carica il contenuto di questa cartella (`node_modules` e `dist` sono già esclusi da `.gitignore`).
2. Su Vercel scegli "Add New Project", importa il repository e lascia le impostazioni rilevate: preset Vite, comando `npm run build`, cartella `dist`.
3. Il file `vercel.json` impedisce che il service worker resti in cache, così gli aggiornamenti arrivano subito agli utenti.

## Licenza

MIT
