# DAS Flughafentaxi – Buchungsformular

React 19, Vite, Tailwind 4. Wird per iFrame auf der Website eingebunden.

## Setup

Benötigt Node 22 (siehe `.nvmrc`). `VITE_APP_API_URL` steht in `.env` bzw. in den Netlify-Umgebungsvariablen.

```bash
npm ci
npm run dev
npm run build
```

## Formular per Link vorausfüllen

| Parameter    | Beispiel               | Hinweis                                              |
| ------------ | ---------------------- | ---------------------------------------------------- |
| `plz`        | `1100`                 | bestimmt Ort und Preis, für die Adresse erforderlich |
| `adresse`    | `Arsenalstraße`        | Straße ohne Hausnummer                               |
| `hausnummer` | `10`                   |                                                      |
| `auto`       | `limousine`, `kombi`, `van` | auch `vehicle=sm`, `md`, `lg` möglich           |
| `notiz`      | `Hotel Beispiel`       | steht sichtbar im Feld „Nachricht“, max. 300 Zeichen |
| `lang`       | `de`, `en`             |                                                      |

Beispiel: `/?adresse=Arsenalstra%C3%9Fe&hausnummer=10&plz=1100&auto=van&notiz=Hotel%20Beispiel`

Werte müssen URL-kodiert sein (`&` → `%26`, Leerzeichen → `%20`).
