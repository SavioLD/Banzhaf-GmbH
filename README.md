# Banzhaf – Karriereseite

Recruiting-Landingpage der **Banzhaf GmbH**, Gerstetten.
Ausgeschriebene Stellen – und ausschließlich diese zwei:

- **Kundendienstmonteur / Servicetechniker SHK (m/w/d)**
- **Anlagenmechaniker SHK – Heizung (m/w/d)**

Aufbau und Sektionen 1:1 wie die ALWA-Seite (Topbar, Hero, Trust-Band,
Stellen, Benefits, Ablauf, Mid-CTA, Bewerbung, FAQ, Footer).

## Inhalt

- `index.html` – die komplette Seite (self-contained, kein Build-Schritt nötig)
- `bilder/` – Logo, Favicon und (nach Upload) die Fotos, siehe `bilder/HIER-BILDER-ABLEGEN.txt`
- `.nojekyll` – GitHub Pages liefert die Dateien 1:1 aus

## Live schalten (GitHub Pages)

Repo-Settings → **Pages** → Source: **Deploy from a branch**, Branch: `main` / `/root`.

## CI

Alle Farben und Schriften stehen **ausschließlich** im `:root`-Block oben in
`index.html`.

| Element | Wert | Herkunft |
|---------|------|----------|
| Headlines | Bebas Neue | banzhaf.de (Elementor-Kit: „Bebas") |
| Fließtext | Roboto Condensed | banzhaf.de |
| Akzent / CTA | Magenta `#DE0D82` (Hover `#BD0A6E`), `#EA3391` | Logo + banzhaf.de |
| Grundton | Blau-Grau `#1C2731` → `#46607A`, Flächen `#F1F4F7` / `#E6EDF3` | Vorgabe „blau-graues Design" |
| Logo | `bilder/Logo-ohne-claim.png` (Original von banzhaf.de) | unverändert, nur proportional skaliert |

Das Original-Logo hat schwarze Schrift. Auf dunklen Flächen (Hero, Footer)
steht es deshalb auf einer weißen Plakette – es wird nicht eingefärbt oder
nachgebaut.

## Stellen pflegen

Beide Stellen stehen in **einer** Config (`var JOBS` im `<script>` am
Seitenende). Sie speist Stellenkarten, Formular-Auswahl, Hero-Text bei
`?stelle=…`, Webhook-Routing und die JobPosting-Structured-Data.

## Stellen-Deeplinks für die Anzeige

- `…/?stelle=kundendienst` (Aliase: `kundendienstmonteur`, `servicetechniker`, `service`)
- `…/?stelle=anlagenmechaniker` (Aliase: `anlagenmechaniker-shk`, `heizung`, `heizungsbauer`, `montage`)

Mit Deeplink textet die Seite den Hero auf die Stelle und **überspringt den
Auswahl-Schritt** (6 statt 7 Schritte).

## Vorfilterung (Screening)

Jede Stelle hat **genau 5 Fragen**, eine pro Schritt. Davor die
Stellenauswahl (entfällt beim Deeplink), danach die Kontaktdaten.

**Kundendienstmonteur / Servicetechniker SHK**

| # | Frage | Kategorie | Erfüllt bei |
|---|-------|-----------|-------------|
| 1 | Ausbildung | Pflicht | Anlagenmechaniker SHK **mit** Zusatzausbildung Servicetechniker – **oder** Elektriker |
| 2 | Führerschein | Pflicht | Klasse B |
| 3 | Deutschkenntnisse | Pflicht | Muttersprache oder fließend in Wort und Schrift |
| 4 | Bereitschaftsdienst | optional | „Passt" oder „Grundsätzlich ja" |
| 5 | Kälteschein | optional | vorhanden |

**Anlagenmechaniker SHK – Heizung**

| # | Frage | Kategorie | Erfüllt bei |
|---|-------|-----------|-------------|
| 1 | Ausbildung | Pflicht | Anlagenmechaniker SHK abgeschlossen (oder Vorgängerberuf) |
| 2 | Berufserfahrung | Pflicht | mindestens 5 Jahre |
| 3 | Führerschein | Pflicht | Klasse B |
| 4 | Deutschkenntnisse | Pflicht | Muttersprache oder fließend in Wort und Schrift |
| 5 | Kälteschein | optional | vorhanden |

**Logik**

- **Pflichtfrage nicht erfüllt** → Bewerbung endet sofort. Freundlicher
  Abschlusshinweis, keine weiteren Schritte, **kein Lead**. Es werden
  bewusst keine anderen Stellen angeboten.
- **Optionale Frage nicht erfüllt** → Bewerber kommt normal weiter, die
  Antwort wird übertragen und im Feld `nicht_erfuellt` markiert
  (z. B. `Kälteschein (optional)`).

**Konfiguration:** `var QUESTIONS` im `<script>` (Pflicht/optional je
Frage), welche Antwort als erfüllt gilt steht am Radio als `data-ok="1"`,
welche Stelle welche Frage bekommt am Schritt als `data-jobs`.

Nicht abgefragt: Alter, Herkunft, Gesundheit, Religion, Familienstand (AGG).
**Kein Lebenslauf-Upload, keine Dateianhänge.**

## Mobile Laufruhe

Beim Schrittwechsel passiert ausschließlich ein Klassenwechsel: **kein**
`window.scrollTo`, **kein** `scrollIntoView`, **kein** `focus()`, kein Reload,
kein Hash-Sprung. Der Formular-Inhalt hat eine feste Mindesthöhe
(`--form-min` 500 px / `--form-min-mobile` 508 px), die auch mobil gesetzt
bleibt – alle Schritte sind gleich hoch, Fortschrittsbalken und
Weiter-Button stehen fest.

Alle „Jetzt bewerben"-Links springen auf `#formular` (die Karte selbst) –
mobil steht die komplette Karte danach unter der Topbar im Bild.

Geprüft in Chromium mit Touch-Emulation, je 9 Wege (beide Stellen mit/ohne
Deeplink, optionale Fragen nicht erfüllt, vier verschiedene K.-o.-Abbrüche):

| Viewport | scrollY über alle Schritte | Kartenhöhe | Weiter-Button | Karte ganz sichtbar |
|----------|----------------------------|------------|---------------|---------------------|
| 360 × 640 | konstant | 564 px | fix | ja |
| 375 × 667 | konstant | 564 px | fix | ja |
| 390 × 844 | konstant | 564 px | fix | ja |
| 414 × 896 | konstant | 564 px | fix | ja |

## Lead Table (über Ländle Kompass)

**Jede Stelle hat ihre eigene Kachel** – die URL steht beim jeweiligen
`JOBS`-Eintrag unter `webhook`:

| Stelle | Eingang |
|--------|---------|
| Kundendienstmonteur / Servicetechniker SHK | `…/api/eingang/ek_uf9cAcrYBrEv-M0iiWkZ3LppMAM8p64J` |
| Anlagenmechaniker SHK – Heizung | `…/api/eingang/ek_0CcCrTeW-ekuwRg3SEDAyEXxn1bBEKWu` |

Gesendet wird **nur** bei vollständiger, qualifizierter Bewerbung.
K.-o.-Abbrüche verlassen die Seite nie. Lehnt der Eingang eine Bewerbung ab
(HTTP 4xx), sieht der Bewerber eine Fehlermeldung statt einer falschen
Erfolgsmeldung.

**Feldnamen.** Der Eingang prüft Vor-/Nachname sowie E-Mail oder Telefon.
Er erkennt dabei auch Sammelfelder wie `name`/`fullname` – die werden
deshalb bewusst **nicht** gesendet (sonst steht der Name doppelt in der
Lead Table).

Payload – **jedes Feld genau einmal**:

```json
{
  "vorname": "Max",
  "nachname": "Mustermann",
  "telefon": "0151 23456789",
  "email": "max@beispiel.de",
  "stelle": "Anlagenmechaniker SHK – Heizung (m/w/d)",
  "ausbildung": "…",
  "berufserfahrung": "…",
  "fuehrerschein": "…",
  "deutschkenntnisse": "…",
  "kaelteschein": "…",
  "nicht_erfuellt": "Kälteschein (optional)",
  "datum": "16.12.2026",
  "datenschutz": "Ja (Einwilligung mit Absenden, Art. 6 Abs. 1 lit. a DSGVO)",
  "quelle": "Karriere-Landingpage Banzhaf",
  "seite": "https://…"
}
```

Beim Kundendienst steht statt `berufserfahrung` das Feld
`bereitschaftsdienst`.

## Noch zu prüfen

- **Ausbildung Kundendienst:** umgesetzt als „Anlagenmechaniker SHK **mit**
  Servicetechniker" **oder** „Elektriker" (Elektriker auch ohne
  Servicetechniker-Zusatz). Soll auch beim Elektriker der Zusatz Pflicht
  sein, ist das ein `data-ok` an einer Antwort.
- **Anlagenmechaniker mit Vorgängerberuf** (z. B. Zentralheizungs- und
  Lüftungsbauer) zählt als erfüllt.
- **Bereitschaftsdienst** ist als optionale Frage ergänzt (kein K.-o.).
- Das Analytics-Snippet am Seitenende (`analytics.laendle-digital.com`,
  `data-website-id="banzhaf_gmbh"`) folgt dem Muster der Referenzseite – bei
  Bedarf ID anpassen oder entfernen.
