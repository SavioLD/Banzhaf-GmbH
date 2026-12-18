/* =====================================================================
   META-CREATIVES IM FACHKRÄFTE-KOMPASS-STIL · Banzhaf GmbH
   ---------------------------------------------------------------------
   Stellen: Kundendienstmonteur / Servicetechniker SHK (m/w/d)
            Anlagenmechaniker SHK – Heizung (m/w/d)
            bei Banzhaf in Gerstetten
   Stil:    der-fachkraefte-kompass.com (Ländle Digital) – Nachtblau
            #0F1B2D, Blau #2B59C3, Hellblau #7FA2F0, Plus Jakarta Sans,
            Orbit-Linien, Fotokarten mit versetztem Rahmen, schwebende
            Karten. KEINE Banzhaf-Farben, kein Banzhaf-Logo.
   Bilder:  ausschließlich Fotos von Banzhaf (bilder/foto-*)
   Logo:    bilder/fachkraefte-kompass-logo-weiss.svg (Original-Wortmarke)

     NODE_PATH=$(npm root -g) node creatives/build-fk.mjs

   Je Stelle 3 Motive × 3 Formate:
     story  1080 × 1920  (9:16)  – Text nur zwischen 270 px und 1540 px
     post   1080 × 1350  (4:5)
     quer   1910 × 1000  (1,91:1)
   Der Build prüft Überlauf, Ränder und die Story-Safe-Zone und bricht
   bei einem Fehler ab.
   ===================================================================== */

import { createRequire } from 'node:module';
import { readFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const { chromium } = createRequire(import.meta.url)('playwright');
const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');
const OUT  = join(HERE, 'fachkraefte-kompass');
mkdirSync(OUT, { recursive: true });
const b64 = (p, mime) => `data:${mime};base64,${readFileSync(join(ROOT, p)).toString('base64')}`;

const LOGO = b64('bilder/fachkraefte-kompass-logo-weiss.svg', 'image/svg+xml');
const FOTO = {};
const foto = n => (FOTO[n] ||= b64(`bilder/${n}`, n.endsWith('.webp') ? 'image/webp' : 'image/jpeg'));
const FONTS = [500, 600, 700, 800].map(w =>
  `@font-face{font-family:"Plus Jakarta Sans";font-weight:${w};font-style:normal;font-display:block;` +
  `src:url(${b64(`creatives/fonts/plus-jakarta-sans-latin-${w}-normal.woff2`, 'font/woff2')}) format("woff2")}`).join('\n');

/* ---------- Icons (Lucide) ---------- */
const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const I = {
  ok:     svg('<circle cx="12" cy="12" r="10"/><path d="m8.5 12.5 2.5 2.5 5-5.5"/>'),
  hak:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  pfeil:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
  sonne:  svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>'),
  geld:   svg('<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>'),
  geschenk: svg('<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18"/><path d="M12 8S9.5 3 7 3a2.5 2.5 0 0 0 0 5"/><path d="M12 8s2.5-5 5-5a2.5 2.5 0 0 1 0 5"/>'),
  auto:   svg('<rect x="1" y="6" width="15" height="11" rx="2"/><path d="M16 10h3.5L23 13.5V17h-7z"/><circle cx="5.5" cy="18.5" r="2"/><circle cx="18.5" cy="18.5" r="2"/>'),
  handy:  svg('<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>'),
  rente:  svg('<path d="M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2V5z"/><path d="M2 9v1c0 1.1.9 2 2 2h1"/><path d="M16 11h.01"/>'),
  herz:   svg('<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>'),
  shirt:  svg('<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>'),
  hut:    svg('<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>')
};

/* ---------- Benefits (Vorgabe des Kunden, vollständig) ---------- */
const B = {
  urlaub:   [I.sonne,    '30 Tage Urlaub'],
  urlgeld:  [I.geld,     'Urlaubsgeld'],
  weihn:    [I.geschenk, 'Weihnachtsgeld'],
  geld:     [I.geld,     'Urlaubs- & Weihnachtsgeld'],
  auto:     [I.auto,     'Firmenwagen + Tankkarte'],
  handy:    [I.handy,    'Handy & Tablet'],
  rente:    [I.rente,    'Betriebliche Altersvorsorge'],
  bkv:      [I.herz,     'Betriebliche Krankenversicherung'],
  kleidung: [I.shirt,    'Arbeitskleidung + Wäscheservice'],
  bildung:  [I.hut,      'Bezahlte Weiterbildung']
};
/* Für die Benefit-Wand: alle 8 neben „30 Tage Urlaub“ */
const WAND = ['urlgeld','weihn','auto','handy','rente','bkv','kleidung','bildung'];

/* ---------------------------------------------------------------------
   STELLEN
   --------------------------------------------------------------------- */
const STELLEN = {
  kundendienst: {
    titel: 'Kundendienstmonteur SHK (m/w/d)',
    pillLang: 'Kundendienstmonteur / Servicetechniker SHK',
    h1Treffer: ['Kundendienst&shy;monteur SHK?', 'Hier ist dein Treffer.'],
    sub: 'Heizungen warten, Störungen beheben, Anlagen in Betrieb nehmen – bei Banzhaf in Gerstetten.',
    huerde: 'Ausbildung SHK + Servicetechniker oder Elektriker',
    liste: [
      'Ausbildung als Anlagenmechaniker SHK + Servicetechniker – oder Elektriker',
      'Führerschein Klasse B',
      'Deutsch in Wort und Schrift'
    ],
    foto: {
      treffer: ['foto-kundendienst-heizkessel.jpg', { story:'38% 24%', post:'38% 24%', quer:'42% 30%' }],
      paket:   ['foto-team-kicker.jpg',             { story:'50% 22%', post:'52% 26%', quer:'52% 30%' }],
      check:   ['foto-banzhaf-pulli.webp',          { story:'50% 37%', post:'50% 45%', quer:'50% 44%' }]
    }
  },
  anlagenmechaniker: {
    titel: 'Anlagenmechaniker SHK (m/w/d)',
    pillLang: 'Anlagenmechaniker SHK – Heizung',
    h1Treffer: ['Anlagen&shy;mechaniker SHK?', 'Hier ist dein Treffer.'],
    sub: 'Neue Heizanlagen installieren – von der Demontage bis zur Inbetriebnahme. Bei Banzhaf in Gerstetten.',
    huerde: 'Ausbildung SHK + mind. 5 Jahre Erfahrung',
    liste: [
      'Ausbildung als Anlagenmechaniker SHK',
      'Mindestens 5 Jahre Berufserfahrung',
      'Führerschein Klasse B',
      'Deutsch in Wort und Schrift'
    ],
    foto: {
      treffer: ['foto-monteur-lager.jpg',  { story:'34% 20%', post:'34% 22%', quer:'36% 26%' }],
      paket:   ['foto-team-kicker.jpg',    { story:'50% 22%', post:'52% 26%', quer:'52% 30%' }],
      check:   ['foto-kollegen-lager.jpg', { story:'44% 20%', post:'44% 22%', quer:'44% 26%' }]
    }
  }
};

/* ---------- Stil (Werte von der-fachkraefte-kompass.com) ---------- */
const CSS = `
${FONTS}
*{margin:0;padding:0;box-sizing:border-box}
body{background:#000}
.c{position:relative;overflow:hidden;font-family:"Plus Jakarta Sans",sans-serif;color:#fff;-webkit-font-smoothing:antialiased;
  background:radial-gradient(1100px 900px at 88% 22%,rgba(43,89,195,.42),rgba(43,89,195,0) 62%),
             radial-gradient(900px 800px at -10% 105%,rgba(127,162,240,.16),rgba(127,162,240,0) 60%),#0F1B2D}
.c.blau{background:radial-gradient(1000px 900px at 85% 10%,rgba(127,162,240,.45),rgba(127,162,240,0) 60%),
             radial-gradient(900px 800px at 0% 100%,rgba(15,27,45,.55),rgba(15,27,45,0) 62%),#2B59C3}
.orbit{position:absolute;border-radius:50%;border:2px solid rgba(127,162,240,.16);transform:translate(-50%,-50%);pointer-events:none}
.blau .orbit{border-color:rgba(255,255,255,.16)}
.in{position:absolute;display:flex;flex-direction:column}
.logo{display:block;height:46px;width:auto}
.logochip{position:absolute;z-index:4;background:rgba(15,27,45,.9);border:2px solid rgba(127,162,240,.3);border-radius:18px;padding:18px 24px}
.logochip .logo{height:40px}
.pill{display:inline-flex;align-self:flex-start;align-items:center;gap:12px;border:2px solid rgba(127,162,240,.45);background:rgba(15,27,45,.55);
  color:#A9C0F6;padding:12px 22px;border-radius:999px;font-size:21px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;white-space:nowrap}
.pill i{width:10px;height:10px;border-radius:50%;background:#3CCF91;box-shadow:0 0 0 5px rgba(60,207,145,.22)}
.blau .pill{border-color:rgba(255,255,255,.5);background:rgba(15,27,45,.28);color:#fff}
h1{font-weight:800;letter-spacing:-.035em;line-height:.98;color:#fff;-webkit-hyphens:manual;hyphens:manual}
h1 .hl{display:block;color:#7FA2F0}
.blau h1 .hl{color:#0F1B2D}
.sub{font-size:28px;font-weight:500;line-height:1.4;color:#C9D3E1}
.media{position:relative}
.frame{position:absolute;inset:30px -30px -30px 30px;border:2px solid rgba(127,162,240,.4);border-radius:42px}
.blau .frame{border-color:rgba(255,255,255,.45)}
.ph{position:relative;width:100%;height:100%;border-radius:38px;overflow:hidden;box-shadow:0 40px 90px rgba(0,0,0,.5);background:#18273F}
.ph img{width:100%;height:100%;object-fit:cover;display:block}
.ph::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(15,27,45,0) 55%,rgba(15,27,45,.35) 100%)}
/* Treffer-Karte (Kompass-Signatur) */
.tk{position:absolute;z-index:3;display:flex;align-items:center;gap:18px;background:rgba(24,39,63,.97);border:2px solid rgba(127,162,240,.5);
  border-radius:22px;padding:20px 26px;box-shadow:0 24px 50px rgba(0,0,0,.45)}
.tk .dot{flex:0 0 18px;height:18px;border-radius:50%;background:#3CCF91;box-shadow:0 0 0 7px rgba(60,207,145,.22)}
.tk small{display:block;font-size:17px;font-weight:800;letter-spacing:.13em;text-transform:uppercase;color:#A9C0F6}
.tk b{display:block;font-size:26px;font-weight:800;margin-top:4px;white-space:nowrap}
/* Stempel: das stärkste Benefit */
.stempel{position:absolute;z-index:3;width:236px;height:236px;border-radius:50%;background:#7FA2F0;color:#0F1B2D;border:8px solid #0F1B2D;outline:3px solid rgba(127,162,240,.7);
  display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;transform:rotate(-12deg);box-shadow:0 22px 50px rgba(0,0,0,.5)}
.stempel b{font-size:104px;font-weight:800;letter-spacing:-.05em;line-height:.85}
.stempel span{font-size:26px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;line-height:1.05;margin-top:6px}
/* Benefit-Karten – weiß, springen aus dem Nachtblau heraus */
.bk{display:flex;align-items:center;gap:16px;background:#fff;color:#0F1B2D;border-radius:20px;padding:16px 20px 16px 16px;box-shadow:0 20px 44px rgba(0,0,0,.35)}
.bk .ic{flex:0 0 58px;height:58px;border-radius:15px;background:#2B59C3;color:#fff;display:grid;place-items:center}
.bk .ic svg{width:30px;height:30px}
.bk b{display:block;font-size:26px;font-weight:800;line-height:1.12;letter-spacing:-.01em}
.bgrid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.bgrid .bk{padding:var(--pad,14px) 16px var(--pad,14px) 14px;border-radius:18px}
.bgrid .bk .ic{flex-basis:var(--ic,52px);height:var(--ic,52px);border-radius:13px}
.bgrid .bk .ic svg{width:calc(var(--ic,52px)*.52);height:calc(var(--ic,52px)*.52)}
.bgrid .bk b{font-size:var(--fs,23px)}
/* Riesen-Benefit */
.riese{display:flex;align-items:center;gap:26px}
.riese .zahl{font-size:250px;font-weight:800;letter-spacing:-.07em;line-height:.74;color:#fff;text-shadow:0 18px 50px rgba(15,27,45,.35)}
.riese .txt2{display:flex;flex-direction:column}
.riese .txt2 b{font-size:74px;font-weight:800;letter-spacing:-.035em;line-height:.95}
.riese .txt2 span{display:inline-flex;align-self:flex-start;margin-top:14px;background:#0F1B2D;color:#7FA2F0;font-size:25px;font-weight:800;padding:10px 18px;border-radius:12px;white-space:nowrap}
.cta{display:flex;align-items:center;justify-content:space-between;gap:22px;background:#7FA2F0;color:#0F1B2D;border-radius:22px;padding:24px 26px 24px 34px;
  box-shadow:0 20px 50px rgba(127,162,240,.35)}
.blau .cta{background:#fff;box-shadow:0 20px 50px rgba(15,27,45,.35)}
.cta b{display:block;font-size:37px;font-weight:800;letter-spacing:-.02em;line-height:1.1}
.cta small{display:block;font-size:20px;font-weight:600;color:#1F3150;margin-top:6px}
.cta .arr{flex:0 0 74px;height:74px;border-radius:50%;background:#0F1B2D;color:#7FA2F0;display:grid;place-items:center}
.cta .arr svg{width:36px;height:36px}
.liste{background:rgba(24,39,63,.92);border:2px solid rgba(127,162,240,.32);border-radius:30px;padding:6px 28px;box-shadow:0 30px 70px rgba(0,0,0,.4)}
.zeile{display:flex;align-items:flex-start;gap:20px;padding:18px 0;font-weight:700;line-height:1.28}
.zeile + .zeile{border-top:2px solid rgba(127,162,240,.16)}
.zeile .n{flex:0 0 44px;height:44px;border-radius:50%;background:#7FA2F0;color:#0F1B2D;display:grid;place-items:center;margin-top:-4px}
.zeile .n svg{width:24px;height:24px}
.lohn{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.lohn .bk{padding:12px 18px 12px 12px;border-radius:16px}
.lohn .bk .ic{flex-basis:46px;height:46px;border-radius:12px}
.lohn .bk .ic svg{width:25px;height:25px}
.lohn .bk b{font-size:var(--fs,22px)}
.lbl{font-size:20px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#A9C0F6;margin-bottom:12px}
`;

/* ---------- Bausteine ---------- */
const orbits = (cx, cy, radii) => radii.map(r => `<div class="orbit" style="left:${cx}px;top:${cy}px;width:${r*2}px;height:${r*2}px"></div>`).join('');
const pill = t => `<span class="pill txt"><i></i>${t}</span>`;
const h1 = (a, b, size) => `<h1 class="txt" style="font-size:${size}px">${a}<span class="hl">${b}</span></h1>`;
const cta = (b, s) => `<div class="cta txt"><span><b>${b}</b><small>${s}</small></span><span class="arr">${I.pfeil}</span></div>`;
const bk = (k, style = '') => `<div class="bk txt" style="${style}"><span class="ic">${B[k][0]}</span><b>${B[k][1]}</b></div>`;
const bgrid = (keys, fs = 23, ic = 52, pad = 14) => `<div class="bgrid" style="--fs:${fs}px;--ic:${ic}px;--pad:${pad}px">${keys.map(k => bk(k)).join('')}</div>`;
const lohn = (keys, fs = 22) => `<div class="lohn" style="--fs:${fs}px">${keys.map(k => bk(k)).join('')}</div>`;
const liste = (items, fs) => `<div class="liste txt">${items.map(t => `<div class="zeile" style="font-size:${fs}px"><span class="n">${I.hak}</span><span>${t}</span></div>`).join('')}</div>`;
const treffer = (label, text, style) => `<div class="tk txt" style="${style}"><span class="dot"></span><span><small>${label}</small><b>${text}</b></span></div>`;
const stempel = (style) => `<div class="stempel txt" style="${style}"><b>30</b><span>Tage<br>Urlaub</span></div>`;
const media = ([src, pos], fmt, style, extra = '') =>
  `<div class="media" style="${style}"><div class="frame"></div><div class="ph"><img src="${foto(src)}" style="object-position:${pos[fmt]}"></div>${extra}</div>`;
const riese = (zahlPx = 250, wortPx = 74) =>
  `<div class="riese txt"><span class="zahl" style="font-size:${zahlPx}px">30</span><span class="txt2"><b style="font-size:${wortPx}px">Tage<br>Urlaub.</b><span>+ 8 weitere Benefits</span></span></div>`;

/* ---------------------------------------------------------------------
   MOTIVE × FORMATE
   --------------------------------------------------------------------- */
const MOTIVE = {
  /* 1 · TREFFER – Berufsbild direkt, Stempel „30 Tage Urlaub“, fette Benefit-Karten */
  treffer: {
    blau: false,
    story: s => `
      ${orbits(860, 420, [260, 430, 620])}
      ${media(s.foto.treffer, 'story', 'position:absolute;left:64px;right:94px;top:150px;height:600px',
        treffer('Neuer Treffer', `${s.titel.replace(' (m/w/d)','')} · Gerstetten`, 'left:-14px;bottom:-44px') + stempel('right:-40px;top:150px'))}
      <div class="logochip" style="left:88px;top:290px"><img class="logo" src="${LOGO}"></div>
      <div class="in" style="left:64px;right:64px;top:836px;bottom:380px">
        ${h1(s.h1Treffer[0], s.h1Treffer[1], 94)}
        <div style="margin-top:34px">${bgrid(['geld','auto','handy','rente'], 26, 60, 20)}</div>
        <div style="margin-top:auto">${cta('Jetzt in 60 Sek. bewerben', `Ohne Lebenslauf · ${s.huerde}`)}</div>
      </div>`,
    post: s => `
      ${orbits(880, 700, [240, 400, 580])}
      <div class="in" style="left:64px;right:64px;top:60px;bottom:64px">
        <div style="display:flex;justify-content:space-between;align-items:center"><img class="logo" src="${LOGO}">${pill('Gerstetten')}</div>
        <div style="margin-top:34px">${h1(s.h1Treffer[0], s.h1Treffer[1], 74)}</div>
        ${media(s.foto.treffer, 'post', 'flex:1;min-height:300px;margin:32px 30px 52px 0',
          treffer('Neuer Treffer', s.titel, 'left:-14px;bottom:-36px') + stempel('right:-34px;top:-30px;width:206px;height:206px')
          + `<div style="position:absolute;z-index:3;right:-8px;bottom:60px;display:grid;gap:12px">${bk('auto')}${bk('geld')}</div>`)}
        ${cta('Jetzt in 60 Sek. bewerben', `Ohne Lebenslauf · ${s.huerde}`)}
      </div>`,
    quer: s => `
      ${orbits(1450, 470, [280, 450, 640])}
      <img class="logo" src="${LOGO}" style="position:absolute;left:96px;top:78px">
      <div class="in" style="left:96px;top:150px;bottom:70px;width:900px;justify-content:center">
        ${pill(s.pillLang)}
        <div style="margin-top:22px">${h1(s.h1Treffer[0], s.h1Treffer[1], 78)}</div>
        <div style="margin-top:28px">${bgrid(['geld','auto','handy','rente'])}</div>
        <div style="margin-top:34px">${cta('Jetzt in 60 Sek. bewerben', `Ohne Lebenslauf · ${s.huerde}`)}</div>
      </div>
      ${media(s.foto.treffer, 'quer', 'position:absolute;left:1110px;top:110px;width:690px;height:680px',
        treffer('Neuer Treffer', s.titel, 'left:-70px;bottom:70px') + stempel('right:-44px;top:-44px'))}`
  },

  /* 2 · PAKET – Benefits sind die Headline. Riesige 30, dann alle weiteren 8 */
  paket: {
    blau: true,
    story: s => `
      ${orbits(880, 380, [240, 400, 580])}
      ${media(s.foto.paket, 'story', 'position:absolute;left:64px;right:94px;top:150px;height:400px',
        treffer('Neuer Treffer', `${s.titel}`, 'left:-14px;bottom:-40px'))}
      <div class="logochip" style="left:88px;top:290px"><img class="logo" src="${LOGO}"></div>
      <div class="in" style="left:64px;right:64px;top:630px;bottom:380px">
        ${riese(270, 86)}
        <div class="lbl txt" style="margin-top:34px;color:#fff">Und das gibt's obendrauf:</div>
        ${bgrid(WAND, 25, 58, 22)}
        <div style="margin-top:auto">${cta('Jetzt in 60 Sek. bewerben', `${s.titel} · Gerstetten`)}</div>
      </div>`,
    post: s => `
      ${orbits(900, 260, [200, 340, 500])}
      <div class="in" style="left:64px;right:64px;top:60px;bottom:64px">
        <div style="display:flex;justify-content:space-between;align-items:center"><img class="logo" src="${LOGO}">${pill('Gerstetten')}</div>
        <div style="display:flex;gap:44px;align-items:center;margin-top:36px">
          ${riese(250, 76)}
          ${media(s.foto.paket, 'post', 'flex:1;height:320px;margin-right:30px')}
        </div>
        <div class="lbl txt" style="margin-top:50px;color:#fff">Und das gibt's obendrauf:</div>
        ${bgrid(WAND, 25, 58, 22)}
        <div style="margin-top:auto">${cta('Jetzt in 60 Sek. bewerben', `${s.titel} · Gerstetten`)}</div>
      </div>`,
    quer: s => `
      ${orbits(1450, 470, [280, 450, 640])}
      <div class="in" style="left:96px;top:70px;bottom:70px;width:960px">
        <div style="display:flex;justify-content:space-between;align-items:center"><img class="logo" src="${LOGO}">${pill(s.titel)}</div>
        <div style="margin-top:34px">${riese(190, 60)}</div>
        <div style="margin-top:30px">${bgrid(WAND)}</div>
        <div style="margin-top:auto">${cta('Jetzt in 60 Sek. bewerben', 'Ohne Lebenslauf · Banzhaf GmbH, Gerstetten')}</div>
      </div>
      ${media(s.foto.paket, 'quer', 'position:absolute;left:1150px;top:110px;width:660px;height:700px',
        treffer('Neuer Treffer', s.titel, 'left:-70px;bottom:70px'))}`
  },

  /* 3 · CHECK – Qualifizierer + die Benefits als Belohnung */
  check: {
    blau: false,
    story: s => `
      ${orbits(860, 360, [260, 420, 600])}
      ${media(s.foto.check, 'story', 'position:absolute;left:64px;right:94px;top:150px;height:440px',
        treffer('Gesucht bei Banzhaf', s.titel, 'left:-14px;bottom:-40px'))}
      <div class="logochip" style="left:88px;top:290px"><img class="logo" src="${LOGO}"></div>
      <div class="in" style="left:64px;right:64px;top:664px;bottom:380px">
        ${h1('Passt das zu dir?', `${s.liste.length}× Ja? Bewirb dich.`, s.liste.length > 3 ? 82 : 90)}
        <div style="margin-top:28px">${liste(s.liste, s.liste.length > 3 ? 25 : 29)}</div>
        <div style="margin-top:28px"><div class="lbl txt">Dafür bekommst du</div>${lohn(['urlaub','auto','geld'], 24)}</div>
        <div style="margin-top:auto">${cta('Jetzt in 60 Sek. bewerben', 'Ohne Lebenslauf · persönliche Rückmeldung')}</div>
      </div>`,
    post: s => `
      ${orbits(900, 330, [220, 360, 520])}
      <div class="in" style="left:64px;right:64px;top:60px;bottom:64px">
        <div style="display:flex;justify-content:space-between;align-items:center"><img class="logo" src="${LOGO}">${pill('Gerstetten')}</div>
        ${media(s.foto.check, 'post', `height:${s.liste.length > 3 ? 230 : 300}px;margin:30px 30px 0 0`, treffer('Gesucht bei Banzhaf', s.titel, 'left:-14px;bottom:-34px'))}
        <div style="margin-top:50px">${h1('Passt das zu dir?', `${s.liste.length}× Ja? Bewirb dich.`, s.liste.length > 3 ? 66 : 74)}</div>
        <div style="margin-top:20px">${liste(s.liste, s.liste.length > 3 ? 22 : 25)}</div>
        <div style="margin-top:${s.liste.length > 3 ? 18 : 26}px"><div class="lbl txt">Dafür bekommst du</div>${lohn(['urlaub','auto','geld'], s.liste.length > 3 ? 21 : 23)}</div>
        <div style="margin-top:auto">${cta('Jetzt in 60 Sek. bewerben', `${s.titel} · ohne Lebenslauf`)}</div>
      </div>`,
    quer: s => `
      ${orbits(1450, 420, [280, 450, 640])}
      <div class="in" style="left:96px;top:70px;bottom:70px;width:940px">
        <img class="logo" src="${LOGO}" style="align-self:flex-start">
        <div style="margin-top:22px">${h1('Passt das zu dir?', `${s.liste.length}× Ja? Bewirb dich.`, 64)}</div>
        <div style="margin-top:18px">${liste(s.liste, 21)}</div>
        <div style="margin-top:18px"><div class="lbl txt">Dafür bekommst du</div>${lohn(['urlaub','auto','geld'], 21)}</div>
        <div style="margin-top:auto">${cta('Jetzt in 60 Sek. bewerben', 'Ohne Lebenslauf · persönliche Rückmeldung')}</div>
      </div>
      ${media(s.foto.check, 'quer', 'position:absolute;left:1130px;top:110px;width:680px;height:700px',
        treffer('Gesucht bei Banzhaf', s.titel, 'left:-70px;bottom:70px'))}`
  }
};

const FORMATE = { story: [1080, 1920], post: [1080, 1350], quer: [1910, 1000] };

/* ---------------------------------------------------------------------
   RENDERN + PRÜFEN
   --------------------------------------------------------------------- */
const html = (w, h, inner, blau) => `<!doctype html><html lang="de"><head><meta charset="utf-8"><style>${CSS}</style></head>
  <body><div class="c${blau ? ' blau' : ''}" style="width:${w}px;height:${h}px">${inner}</div></body></html>`;

const check = (fmt, W, H) => new Function(`
  const out = [];
  document.querySelectorAll('.in').forEach(el => { if (el.scrollHeight > el.clientHeight + 1) out.push('Inhalt zu hoch (' + el.scrollHeight + ' > ' + el.clientHeight + ')'); });
  document.querySelectorAll('.txt').forEach(el => { const r = el.getBoundingClientRect(), t = el.textContent.trim().slice(0, 28);
    if (r.left < 30 || r.right > ${W} - 30 || r.top < 30 || r.bottom > ${H} - 30) out.push('zu nah am Rand: ' + t);
    ${fmt === 'story' ? "if (r.top < 270 || r.bottom > 1540) out.push('außerhalb der Story-Safe-Zone: ' + t);" : ''} });
  document.querySelectorAll('.cta,.tk b,.bk b,.pill,.lohn').forEach(el => { if (el.scrollWidth > el.clientWidth + 1) out.push('Text abgeschnitten: ' + el.textContent.trim().slice(0, 28)); });
  return out;`);

const browser = await chromium.launch();
const p = await (await browser.newContext({ deviceScaleFactor: 1 })).newPage();
const fehler = [];
let n = 0;
for (const [sk, s] of Object.entries(STELLEN)) {
  for (const [mk, m] of Object.entries(MOTIVE)) {
    for (const [fmt, [w, h]] of Object.entries(FORMATE)) {
      await p.setViewportSize({ width: w, height: h });
      await p.setContent(html(w, h, m[fmt](s), m.blau), { waitUntil: 'load' });
      await p.evaluate(() => document.fonts.ready);
      await p.waitForTimeout(120);
      const probleme = await p.evaluate(check(fmt, w, h));
      probleme.forEach(x => fehler.push(`${sk}-${mk}-${fmt}: ${x}`));
      const datei = `${sk}-${mk}-${fmt}.png`;
      await p.locator('.c').screenshot({ path: join(OUT, datei) });
      n++;
      console.log(`${probleme.length ? '✗' : '✓'} creatives/fachkraefte-kompass/${datei}  ${w}×${h}`);
    }
  }
}
await browser.close();
if (fehler.length) { console.error('\nFEHLER:\n- ' + fehler.join('\n- ')); process.exit(1); }
console.log(`\nAlle ${n} Creatives geprüft: nichts läuft über, Story-Text in der Safe Zone.`);
