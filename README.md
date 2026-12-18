# Banzhaf – Karriereseite

Recruiting-Landingpage der **Banzhaf GmbH**, Gerstetten.
Ausgeschriebene Stellen – und ausschließlich diese zwei:

- **Kundendienstmonteur / Servicetechniker SHK (m/w/d)**
- **Anlagenmechaniker SHK – Heizung (m/w/d)**

Aufbau und Sektionen 1:1 wie die ALWA-Seite (Topbar, Hero, Trust-Band,
Stellen, Benefits, Ablauf, Mid-CTA, Bewerbung, FAQ, Footer).

## Inhalt

- `index.html` – die komplette Seite (self-contained, kein Build-Schritt nötig)
- `bilder/` – Logo, Favicon, Fotos und Hero-Zuschnitte (siehe „Bildmaterial")
- `creatives/` – Meta-Ads-Creatives, Facebook-Profil-/Titelbild, Werbetexte und der Generator `build.mjs`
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

## Bildmaterial

Alle Fotos sind **Originalfotos von banzhaf.de**: das eigene Team und der
eigene Betrieb, keine Stockfotos und keine KI-Bilder. Sie liegen unverändert
in `bilder/`:

| Datei | Motiv | verwendet für |
|-------|-------|---------------|
| `foto-kundendienst-heizkessel.jpg` | Monteur am Gas-Heizkessel | Hero Kundendienst, Creative Kundendienst „Stelle" |
| `foto-monteur-lager.jpg` | Monteur im Banzhaf-Outfit am Materiallager | Hero Anlagenmechaniker, Creative Anlagenmechaniker „Stelle" |
| `foto-kollegen-lager.jpg` | Zwei Kollegen am Materiallager | Hero allgemein, Creative Anlagenmechaniker „Check" |
| `foto-banzhaf-pulli.webp` | Rücken mit Banzhaf-Pulli („Für das Leben mit Wasser & Wärme") | Creative Kundendienst „Check" |
| `foto-team-kicker.jpg` | Team am Kickertisch | Creatives „Benefit", Facebook-Titelbild |
| `foto-firmensitz-luftbild.jpg`, `foto-planung.jpg` | Firmensitz, Planung im Büro | Reserve |

Web-Zuschnitte für die Seite: `hero.jpg`, `hero-kundendienst.jpg`,
`hero-anlagenmechaniker.jpg` (1600 × 1200, ca. 260 KB). Auf dem Desktop
steht das Foto rechts neben dem Text, mobil liegt es abgedunkelt hinter dem
Text.

Eigene Fotos ergänzen: einfach in `bilder/` legen und in `HERO_IMG`
(`index.html`) bzw. `foto:` (`creatives/build.mjs`) eintragen.

## Creatives (Meta Ads) + Facebook-Seite

Alles in `creatives/`. Gerendert wird mit **einem** Befehl:

```bash
NODE_PATH=$(npm root -g) node creatives/build.mjs
```

Das Skript baut jede Datei aus HTML/CSS im CI der Karriereseite: dieselben
Farben, dieselben Schriften (Bebas Neue und Roboto Condensed liegen als
woff2 in `creatives/fonts/`) und das Original-Logo auf weißer Plakette,
unverändert und nur proportional skaliert. Creatives und Facebook-Bilder
wirken dadurch als ein Auftritt.

**12 Creatives:** 2 Stellen × 3 Motive × 2 Formate

| Motiv | Ansatz | Kundendienst | Anlagenmechaniker |
|-------|--------|--------------|-------------------|
| `stelle` | Emotionaler Claim + Benefits + Qualifikationshürde + „30 Tage Urlaub"-Sticker | „Du bringst die Wärme zurück." | „Alte Heizung raus. Neue rein." |
| `check` | Qualifizierer: K.-o.-Kriterien als Checkliste (Qualität statt Masse) | „Passt das zu dir?" | „Passt das zu dir?" |
| `benefit` | Problem → Lösung, alle Benefits im Raster | „~~Chaos im Kundendienst?~~ Bei uns: klare Abläufe." | „~~Leere Versprechungen vom Chef?~~ Bei uns zählt deine Leistung." |

Formate: `4x5` (1080 × 1350) und `9x16` (1080 × 1920). Im 9:16 bleiben oben
250 px und unten 360 px frei von Kerninhalten, wegen der Stories/Reels-UI.

Dateinamen: `<stelle>-<motiv>-<format>.png`, z. B.
`kundendienst-stelle-4x5.png`.

**Facebook**

- `facebook-profilbild.png`: 1080 × 1080, Original-Logo mittig auf Weiß.
  Die Logo-Ecken liegen deutlich innerhalb des runden Zuschnitts.
- `facebook-titelbild.png`: 1640 × 856. Logo, Claim („Für das Leben mit
  Wasser & Wärme") und Headline liegen vollständig in der mittigen
  Sicherheitszone 1092 × 616. Unten rechts ist nur Foto, dort sitzt der
  Button.

**Werbetexte:** `creatives/werbetexte.md` mit genau 3 Varianten (Benefit
voran / Berufsbild + Qualifizierer / Problem → Lösung). Jede Variante passt
zu jedem Creative.

## Meta-Creatives im Fachkräfte-Kompass-Stil

```bash
NODE_PATH=$(npm root -g) node creatives/build-fk.mjs
```

**Download:** `creatives/Banzhaf-Meta-Creatives.zip` – alle 24 Creatives, je
Format ein Ordner (`Story_1080x1920/`, `Post_1080x1350/`, `Quer_1910x1000/`),
sprechende Dateinamen, z. B. `Banzhaf_Kundendienst_1-Treffer_Story_1080x1920.png`.
Der Build legt das ZIP jedes Mal neu an.

Design von Ländle Digital / der-fachkraefte-kompass.com statt Banzhaf-CI:
Nachtblau `#0F1B2D`, Blau `#2B59C3`, Hellblau `#7FA2F0`, Kompass-Grün
`#3CCF91`, Schrift Plus Jakarta Sans (woff2 in `creatives/fonts/`),
Orbit-Linien, Fotokarten, „Neuer Treffer“-Karten, Original-Wortmarke
`bilder/fachkraefte-kompass-logo-weiss.svg`. Von Banzhaf stammen **nur die
Fotos**.

Laut gemacht: vollflächige Fotos, schräge Benefit-Sticker („30 Tage Urlaub“,
„2× Extra-Geld – Urlaubs- + Weihnachtsgeld“, „Firmenwagen + Tankkarte“),
Marker-Highlight in jeder Headline, riesige „30“, Vergleichstabelle.

**24 Creatives** in `creatives/fachkraefte-kompass/`: 2 Stellen × 4 Motive × 3 Formate

| Nr. | Motiv | Ansatz |
|-----|-------|--------|
| 1 | `treffer` | Foto vollflächig, 3 Benefit-Sticker, „Kundendienstmonteur SHK? / Anlagenmechaniker SHK? Hier ist **dein Treffer.**“ |
| 2 | `paket` | Blauer Hintergrund, riesige „30 Tage **Urlaub.**“ + „Und das gibt's obendrauf“ mit allen 8 weiteren Benefits |
| 3 | `vergleich` | „Hast du das alles? **Bei Banzhaf schon.**“ – Tabelle mit allen 9 Benefits: Dein Job „?“ vs. Banzhaf ✓ |
| 4 | `check` | Qualifizierer „Passt das zu dir? **3× / 4× Ja?** Bewirb dich.“ + K.-o.-Kriterien + Benefit-Sticker |

Formate: Story 1080 × 1920 (Text nur zwischen 270 und 1540 px), Post
1080 × 1350, Quer 1910 × 1000.

Der Build prüft automatisch: nichts läuft über, Abstand zum Rand, kein
abgeschnittener Text, Story-Text in der Safe Zone, Sticker überdecken sich
nicht – bei einem Fehler bricht er ab.

Jedes Motiv nennt die Hürde (Ausbildung bzw. Ausbildung + 5 Jahre
Erfahrung) im Button oder als Checkliste – Qualität statt Masse.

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
