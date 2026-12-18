/* =====================================================================
   META-CREATIVES IM FACHKRÄFTE-KOMPASS-STIL · Banzhaf GmbH  (v2 „laut“)
   ---------------------------------------------------------------------
   Stellen: Kundendienstmonteur / Servicetechniker SHK (m/w/d)
            Anlagenmechaniker SHK – Heizung (m/w/d)
            bei Banzhaf in Gerstetten
   Stil:    der-fachkraefte-kompass.com (Ländle Digital) – Nachtblau
            #0F1B2D, Blau #2B59C3, Hellblau #7FA2F0, Kompass-Grün #3CCF91,
            Plus Jakarta Sans, Orbit-Linien, Treffer-Karten, Wortmarke.
            KEINE Banzhaf-Farben, kein Banzhaf-Logo – nur Banzhaf-Fotos.
   Laut:    vollflächige Fotos, schräge Benefit-Sticker, Marker-Highlight,
            riesige Zahlen, Vergleichstabelle.

     NODE_PATH=$(npm root -g) node creatives/build-fk.mjs

   Je Stelle 4 Motive × 3 Formate = 24 Dateien:
     story  1080 × 1920  (9:16)  – Text nur zwischen 270 px und 1540 px
     post   1080 × 1350  (4:5)
     quer   1910 × 1000  (1,91:1)
   Zusätzlich: download/ mit sprechenden Dateinamen, je Format ein Ordner,
   und Banzhaf-Meta-Creatives.zip.
   Der Build prüft Überlauf, Ränder und die Story-Safe-Zone und bricht
   bei einem Fehler ab.
   ===================================================================== */

import { createRequire } from 'node:module';
import { readFileSync, mkdirSync, rmSync, copyFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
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
const svg = (d, w = 2.1) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const I = {
  hak:    svg('<path d="M20 6 9 17l-5-5"/>', 3.2),
  frage:  svg('<path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>', 2.8),
  pfeil:  svg('<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>', 2.6),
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
  urlgeld:  [I.geld,     'Urlaubsgeld'],
  weihn:    [I.geschenk, 'Weihnachtsgeld'],
  auto:     [I.auto,     'Firmenwagen + Tankkarte'],
  handy:    [I.handy,    'Handy & Tablet'],
  rente:    [I.rente,    'Betriebliche Altersvorsorge'],
  bkv:      [I.herz,     'Betriebliche Krankenversicherung'],
  kleidung: [I.shirt,    'Arbeitskleidung + Wäscheservice'],
  bildung:  [I.hut,      'Bezahlte Weiterbildung']
};
const WAND = ['urlgeld','weihn','auto','handy','rente','bkv','kleidung','bildung'];
const VERGLEICH = ['30 Tage Urlaub','Urlaubsgeld','Weihnachtsgeld','Firmenwagen + Tankkarte','Handy & Tablet',
  'Betriebliche Altersvorsorge','Betriebliche Krankenversicherung','Arbeitskleidung + Wäscheservice','Bezahlte Weiterbildung'];

/* ---------- Sticker: die drei stärksten Benefits ---------- */
const STICKER = {
  urlaub: { cls:'hb', big:'30', t:'Tage Urlaub', s:'jedes Jahr' },
  geld:   { cls:'w',  big:'2×', t:'Extra-Geld', s:'Urlaubs- + Weihnachtsgeld' },
  auto:   { cls:'gr', ic:I.auto, t:'Firmenwagen', s:'+ Tankkarte' }
};

/* ---------------------------------------------------------------------
   STELLEN
   --------------------------------------------------------------------- */
const STELLEN = {
  kundendienst: {
    name: 'Kundendienst',
    titel: 'Kundendienstmonteur SHK (m/w/d)',
    pillLang: 'Kundendienstmonteur / Servicetechniker SHK',
    h1a: 'Kundendienst&shy;monteur SHK?',
    sub: 'Heizungen warten, Störungen beheben, Anlagen in Betrieb nehmen – bei Banzhaf in Gerstetten.',
    huerde: 'Ausbildung SHK + Servicetechniker oder Elektriker',
    liste: [
      'Ausbildung als Anlagenmechaniker SHK + Servicetechniker – oder Elektriker',
      'Führerschein Klasse B',
      'Deutsch in Wort und Schrift'
    ],
    foto: {
      treffer:   ['foto-kundendienst-heizkessel.jpg', { story:'36% 30%', post:'36% 26%', quer:'40% 30%' }],
      paket:     ['foto-team-kicker.jpg',             { story:'50% 24%', post:'52% 26%', quer:'52% 30%' }],
      vergleich: ['foto-kundendienst-heizkessel.jpg', { story:'40% 26%', post:'40% 26%', quer:'38% 26%' }],
      check:     ['foto-banzhaf-pulli.webp',          { story:'50% 38%', post:'50% 45%', quer:'50% 44%' }]
    }
  },
  anlagenmechaniker: {
    name: 'Anlagenmechaniker',
    titel: 'Anlagenmechaniker SHK (m/w/d)',
    pillLang: 'Anlagenmechaniker SHK – Heizung',
    h1a: 'Anlagen&shy;mechaniker SHK?',
    sub: 'Neue Heizanlagen installieren – von der Demontage bis zur Inbetriebnahme. Bei Banzhaf in Gerstetten.',
    huerde: 'Ausbildung SHK + mind. 5 Jahre Erfahrung',
    liste: [
      'Ausbildung als Anlagenmechaniker SHK',
      'Mindestens 5 Jahre Berufserfahrung',
      'Führerschein Klasse B',
      'Deutsch in Wort und Schrift'
    ],
    foto: {
      treffer:   ['foto-monteur-lager.jpg',  { story:'30% 22%', post:'32% 22%', quer:'34% 24%' }],
      paket:     ['foto-team-kicker.jpg',    { story:'50% 24%', post:'52% 26%', quer:'52% 30%' }],
      vergleich: ['foto-kollegen-lager.jpg', { story:'44% 22%', post:'44% 22%', quer:'42% 24%' }],
      check:     ['foto-kollegen-lager.jpg', { story:'44% 20%', post:'44% 22%', quer:'44% 26%' }]
    }
  }
};

/* ---------- Stil ---------- */
const CSS = `
${FONTS}
*{margin:0;padding:0;box-sizing:border-box}
body{background:#000}
.c{position:relative;overflow:hidden;font-family:"Plus Jakarta Sans",sans-serif;color:#fff;-webkit-font-smoothing:antialiased;
  background:radial-gradient(1100px 900px at 88% 22%,rgba(43,89,195,.45),rgba(43,89,195,0) 62%),
             radial-gradient(900px 800px at -10% 105%,rgba(127,162,240,.18),rgba(127,162,240,0) 60%),#0F1B2D}
.c.blau{background:radial-gradient(1000px 900px at 85% 10%,rgba(127,162,240,.5),rgba(127,162,240,0) 60%),
             radial-gradient(900px 800px at 0% 100%,rgba(15,27,45,.55),rgba(15,27,45,0) 62%),#2B59C3}
.orbit{position:absolute;z-index:1;border-radius:50%;border:2px solid rgba(127,162,240,.18);transform:translate(-50%,-50%);pointer-events:none}
.blau .orbit{border-color:rgba(255,255,255,.18)}
.in{position:absolute;z-index:3;display:flex;flex-direction:column}
.logo{display:block;height:46px;width:auto}
.logochip{position:absolute;z-index:5;background:rgba(15,27,45,.9);border:2px solid rgba(127,162,240,.35);border-radius:18px;padding:18px 24px}
.logochip .logo{height:40px}
.pill{display:inline-flex;align-self:flex-start;align-items:center;gap:12px;border:2px solid rgba(127,162,240,.5);background:rgba(15,27,45,.6);
  color:#C3D3FA;padding:12px 22px;border-radius:999px;font-size:21px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;white-space:nowrap}
.pill i{width:10px;height:10px;border-radius:50%;background:#3CCF91;box-shadow:0 0 0 5px rgba(60,207,145,.25)}
.blau .pill{border-color:rgba(255,255,255,.55);background:rgba(15,27,45,.3);color:#fff}
h1{font-weight:800;letter-spacing:-.04em;line-height:.98;color:#fff;-webkit-hyphens:manual;hyphens:manual;text-shadow:0 8px 40px rgba(0,0,0,.35)}
h1 .l2{display:block;margin-top:.1em}
/* Marker: Hellblau-Block, leicht schräg – der Knall in jeder Headline */
.mark{display:inline-block;background:#7FA2F0;color:#0F1B2D;padding:.02em .16em .07em;border-radius:.14em;transform:rotate(-1.6deg);
  box-shadow:0 16px 44px rgba(127,162,240,.4);text-shadow:none}
.blau .mark{background:#fff;box-shadow:0 16px 44px rgba(15,27,45,.35)}
.gr-mark{background:#3CCF91}
/* Vollflächiges Foto */
.bleed{position:absolute;z-index:0;overflow:hidden}
.bleed img{width:100%;height:100%;object-fit:cover;display:block;filter:saturate(1.08) contrast(1.05)}
.bleed .v{position:absolute;inset:0}
/* Fotokarte (Kompass-Signatur) */
.media{position:relative;z-index:2}
.frame{position:absolute;inset:30px -30px -30px 30px;border:2px solid rgba(127,162,240,.45);border-radius:42px}
.blau .frame{border-color:rgba(255,255,255,.5)}
.ph{position:relative;width:100%;height:100%;border-radius:38px;overflow:hidden;box-shadow:0 40px 90px rgba(0,0,0,.5);background:#18273F}
.ph img{width:100%;height:100%;object-fit:cover;display:block;filter:saturate(1.08) contrast(1.05)}
/* Treffer-Karte */
.tk{position:absolute;z-index:6;display:flex;align-items:center;gap:18px;background:rgba(24,39,63,.97);border:2px solid rgba(127,162,240,.55);
  border-radius:22px;padding:18px 26px;box-shadow:0 24px 50px rgba(0,0,0,.45)}
.tk .dot{flex:0 0 18px;height:18px;border-radius:50%;background:#3CCF91;box-shadow:0 0 0 7px rgba(60,207,145,.25)}
.tk small{display:block;font-size:17px;font-weight:800;letter-spacing:.13em;text-transform:uppercase;color:#A9C0F6}
.tk b{display:block;font-size:26px;font-weight:800;margin-top:4px;white-space:nowrap}
/* Benefit-Sticker */
.st{position:absolute;z-index:6;display:flex;align-items:center;gap:18px;border-radius:26px;padding:18px 28px 18px 22px;
  box-shadow:0 26px 60px rgba(0,0,0,.45);white-space:nowrap}
.st .big{font-size:var(--big,96px);font-weight:800;letter-spacing:-.06em;line-height:.8}
.st .ic{flex:0 0 var(--ic,76px);height:var(--ic,76px);border-radius:20px;background:#0F1B2D;color:#fff;display:grid;place-items:center}
.st .ic svg{width:55%;height:55%}
.st .t{display:flex;flex-direction:column}
.st .t b{font-size:var(--tf,32px);font-weight:800;letter-spacing:-.02em;line-height:1.02}
.st .t span{font-size:var(--sf,20px);font-weight:700;margin-top:5px;opacity:.8}
.st.hb{background:#7FA2F0;color:#0F1B2D}
.st.w{background:#fff;color:#0F1B2D}
.st.w .big{color:#2B59C3}
.st.gr{background:#3CCF91;color:#0F1B2D}
.strow{display:flex;gap:14px}
.strow .st{position:relative;flex:1;padding:16px 18px 16px 16px;gap:12px}
/* Benefit-Raster */
.bk{display:flex;align-items:center;gap:16px;background:#fff;color:#0F1B2D;border-radius:18px;padding:var(--pad,16px) 18px var(--pad,16px) 14px;box-shadow:0 18px 40px rgba(0,0,0,.28)}
.bk .ic{flex:0 0 var(--ic,54px);height:var(--ic,54px);border-radius:14px;background:#0F1B2D;color:#7FA2F0;display:grid;place-items:center}
.bk .ic svg{width:52%;height:52%}
.bk b{display:block;font-size:var(--fs,24px);font-weight:800;line-height:1.12;letter-spacing:-.01em}
.bgrid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
/* Riesen-Zahl */
.riese{display:flex;align-items:center;gap:28px}
.riese .zahl{font-weight:800;letter-spacing:-.08em;line-height:.74;color:#fff;text-shadow:0 0 80px rgba(127,162,240,.65),0 20px 60px rgba(15,27,45,.4)}
.riese .r{display:flex;flex-direction:column;align-items:flex-start}
.riese .r b{font-weight:800;letter-spacing:-.04em;line-height:.95}
.riese .r .plus{display:inline-flex;margin-top:16px;background:#0F1B2D;color:#3CCF91;font-weight:800;padding:10px 18px;border-radius:12px;white-space:nowrap}
.sub{font-size:28px;font-weight:500;line-height:1.42;color:#C9D3E1}
.lbl{font-size:21px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#C3D3FA;margin-bottom:12px}
.blau .lbl{color:#fff}
/* CTA */
.cta{display:flex;align-items:center;justify-content:space-between;gap:22px;background:#7FA2F0;color:#0F1B2D;border-radius:24px;padding:26px 26px 26px 36px;
  box-shadow:0 0 0 6px rgba(127,162,240,.18),0 22px 60px rgba(127,162,240,.45)}
.blau .cta{background:#fff;box-shadow:0 0 0 6px rgba(255,255,255,.18),0 22px 60px rgba(15,27,45,.4)}
.cta b{display:block;font-size:40px;font-weight:800;letter-spacing:-.025em;line-height:1.05}
.cta small{display:block;font-size:20px;font-weight:700;color:#1F3150;margin-top:7px}
.cta .arr{flex:0 0 80px;height:80px;border-radius:50%;background:#0F1B2D;color:#3CCF91;display:grid;place-items:center}
.cta .arr svg{width:40px;height:40px}
/* Check-Liste */
.liste{background:rgba(24,39,63,.94);border:2px solid rgba(127,162,240,.35);border-radius:30px;padding:6px 28px;box-shadow:0 30px 70px rgba(0,0,0,.4)}
.zeile{display:flex;align-items:flex-start;gap:20px;padding:var(--zp,18px) 0;font-weight:700;line-height:1.26}
.zeile + .zeile{border-top:2px solid rgba(127,162,240,.16)}
.zeile .n{flex:0 0 46px;height:46px;border-radius:50%;background:#3CCF91;color:#0F1B2D;display:grid;place-items:center;margin-top:-5px}
.zeile .n svg{width:26px;height:26px}
/* Vergleichstabelle */
.vg{position:relative;background:rgba(24,39,63,.95);border:2px solid rgba(127,162,240,.38);border-radius:30px;overflow:hidden;box-shadow:0 30px 70px rgba(0,0,0,.45)}
.vg .col{position:absolute;top:0;bottom:0;right:22px;width:var(--cb,170px);background:rgba(60,207,145,.12);border-left:2px solid rgba(60,207,145,.45);border-right:2px solid rgba(60,207,145,.45)}
.vg .row{position:relative;display:grid;grid-template-columns:1fr var(--ca,150px) var(--cb,170px);align-items:center;padding:0 22px 0 28px;min-height:var(--rh,64px);font-size:var(--vf,25px);font-weight:700}
.vg .row + .row{border-top:2px solid rgba(127,162,240,.13)}
.vg .head{min-height:var(--hh,64px);font-size:var(--hf,18px);font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#A9C0F6;background:rgba(127,162,240,.08)}
.vg .head .bz{color:#3CCF91}
.vg .row > span:nth-child(2),.vg .row > span:nth-child(3){display:grid;place-items:center;text-align:center}
.vg .q{width:var(--ci,42px);height:var(--ci,42px);border-radius:50%;border:2.5px solid rgba(169,192,246,.45);color:rgba(169,192,246,.75);display:grid;place-items:center}
.vg .y{width:var(--ci,42px);height:var(--ci,42px);border-radius:50%;background:#3CCF91;color:#0F1B2D;display:grid;place-items:center;box-shadow:0 0 24px rgba(60,207,145,.45)}
.vg .q svg,.vg .y svg{width:62%;height:62%}
`;

/* ---------- Bausteine ---------- */
const orbits = (cx, cy, radii) => radii.map(r => `<div class="orbit" style="left:${cx}px;top:${cy}px;width:${r*2}px;height:${r*2}px"></div>`).join('');
const pill = t => `<span class="pill txt"><i></i>${t}</span>`;
const h1 = (a, b, size, style = '') => `<h1 class="txt" style="font-size:${size}px;${style}">${a}<span class="l2">${b}</span></h1>`;
const mark = (t, cls = '') => `<span class="mark ${cls}">${t}</span>`;
const cta = (b, s) => `<div class="cta txt"><span><b>${b}</b><small>${s}</small></span><span class="arr">${I.pfeil}</span></div>`;
const tk = (label, text, style) => `<div class="tk txt" style="${style}"><span class="dot"></span><span><small>${label}</small><b>${text}</b></span></div>`;
const st = (k, style = '', vars = '') => {
  const x = STICKER[k];
  const kopf = x.big ? `<span class="big">${x.big}</span>` : `<span class="ic">${x.ic}</span>`;
  return `<div class="st ${x.cls} txt" style="${vars};${style}">${kopf}<span class="t"><b>${x.t}</b><span>${x.s}</span></span></div>`;
};
const strow = (vars) => `<div class="strow">${['urlaub','geld','auto'].map((k, i) => st(k, `transform:rotate(${[-2, 1.5, -1][i]}deg)`, vars)).join('')}</div>`;
const bk = k => `<div class="bk txt"><span class="ic">${B[k][0]}</span><b>${B[k][1]}</b></div>`;
const bgrid = (fs, ic, pad) => `<div class="bgrid" style="--fs:${fs}px;--ic:${ic}px;--pad:${pad}px">${WAND.map(bk).join('')}</div>`;
const liste = (items, fs, zp = 18) => `<div class="liste txt" style="--zp:${zp}px">${items.map(t => `<div class="zeile" style="font-size:${fs}px"><span class="n">${I.hak}</span><span>${t}</span></div>`).join('')}</div>`;
const media = ([src, pos], fmt, style, extra = '') =>
  `<div class="media" style="${style}"><div class="frame"></div><div class="ph"><img src="${foto(src)}" style="object-position:${pos[fmt]}"></div>${extra}</div>`;
const bleed = ([src, pos], fmt, style, verlauf) =>
  `<div class="bleed" style="${style}"><img src="${foto(src)}" style="object-position:${pos[fmt]}"><div class="v" style="background:${verlauf}"></div></div>`;
const riese = (zahl, wort, plus) =>
  `<div class="riese txt"><span class="zahl" style="font-size:${zahl}px">30</span><span class="r"><b style="font-size:${wort}px">Tage<br>${mark('Urlaub.')}</b><span class="plus" style="font-size:${Math.round(wort*.3)}px">+ 8 weitere Benefits</span></span></div>`;
const vergleich = (v) => `<div class="vg txt" style="${v}"><div class="col"></div>
  <div class="row head"><span>Hast du das?</span><span>Dein Job</span><span class="bz">Banzhaf</span></div>
  ${VERGLEICH.map(t => `<div class="row"><span>${t}</span><span><i class="q">${I.frage}</i></span><span><i class="y">${I.hak}</i></span></div>`).join('')}</div>`;

const VERLAUF_UNTEN = 'linear-gradient(180deg,rgba(15,27,45,.45) 0%,rgba(15,27,45,0) 16%,rgba(15,27,45,0) 46%,rgba(15,27,45,.78) 74%,#0F1B2D 100%)';
const VERLAUF_LINKS = 'linear-gradient(90deg,#0F1B2D 0%,rgba(15,27,45,.75) 18%,rgba(15,27,45,0) 46%),linear-gradient(0deg,rgba(15,27,45,.55) 0%,rgba(15,27,45,0) 30%)';

/* ---------------------------------------------------------------------
   MOTIVE × FORMATE
   --------------------------------------------------------------------- */
const MOTIVE = {
  /* 1 · TREFFER – Foto vollflächig, Benefit-Sticker drüber */
  treffer: {
    story: s => `
      ${bleed(s.foto.treffer, 'story', 'left:0;top:0;width:1080px;height:1200px', VERLAUF_UNTEN)}
      ${orbits(900, 640, [300, 470])}
      <div class="logochip" style="left:64px;top:290px"><img class="logo" src="${LOGO}"></div>
      ${st('urlaub', 'right:54px;top:400px;transform:rotate(-5deg)')}
      ${st('geld',   'right:40px;top:580px;transform:rotate(3.5deg)')}
      ${st('auto',   'right:64px;top:760px;transform:rotate(-2.5deg)')}
      <div class="in" style="left:64px;right:64px;top:930px;bottom:380px;justify-content:flex-end">
        ${tk('Neuer Treffer', `${s.titel.replace(' (m/w/d)', '')} · Gerstetten`, 'position:relative;align-self:flex-start')}
        <div style="margin-top:28px">${h1(s.h1a, `Hier ist ${mark('dein Treffer.')}`, 92)}</div>
        <div style="margin-top:40px">${cta('Jetzt in 60 Sek. bewerben', `Ohne Lebenslauf · ${s.huerde}`)}</div>
      </div>`,
    post: s => `
      ${bleed(s.foto.treffer, 'post', 'left:0;top:0;width:1080px;height:1000px', VERLAUF_UNTEN)}
      ${orbits(900, 440, [260, 420])}
      <div style="position:absolute;z-index:5;left:64px;right:64px;top:56px;display:flex;justify-content:space-between;align-items:center">
        <span class="logochip" style="position:relative;padding:14px 20px"><img class="logo" style="height:36px" src="${LOGO}"></span>${pill('Gerstetten')}</div>
      ${st('urlaub', 'right:64px;top:190px;transform:rotate(-5deg)', '--big:84px;--tf:29px;--sf:18px')}
      ${st('geld',   'right:56px;top:350px;transform:rotate(3.5deg)', '--big:84px;--tf:29px;--sf:18px')}
      ${st('auto',   'right:72px;top:510px;transform:rotate(-2.5deg)', '--ic:66px;--tf:29px;--sf:18px')}
      <div class="in" style="left:64px;right:64px;top:660px;bottom:64px;justify-content:flex-end">
        ${tk('Neuer Treffer', s.titel, 'position:relative;align-self:flex-start')}
        <div style="margin-top:24px">${h1(s.h1a, `Hier ist ${mark('dein Treffer.')}`, 78)}</div>
        <div style="margin-top:34px">${cta('Jetzt in 60 Sek. bewerben', `Ohne Lebenslauf · ${s.huerde}`)}</div>
      </div>`,
    quer: s => `
      ${bleed(s.foto.treffer, 'quer', 'left:820px;top:0;width:1090px;height:1000px', VERLAUF_LINKS)}
      ${orbits(1500, 500, [300, 470])}
      ${st('urlaub', 'right:70px;top:110px;transform:rotate(-5deg)')}
      ${st('geld',   'right:52px;top:300px;transform:rotate(3.5deg)')}
      ${st('auto',   'right:80px;top:490px;transform:rotate(-2.5deg)')}
      ${tk('Neuer Treffer', s.titel, 'right:80px;bottom:80px')}
      <div class="in" style="left:96px;top:72px;bottom:72px;width:840px">
        <img class="logo" src="${LOGO}" style="align-self:flex-start">
        <div style="margin-top:40px">${pill(s.pillLang)}</div>
        <div style="margin-top:24px">${h1(s.h1a, `Hier ist ${mark('dein Treffer.')}`, 82)}</div>
        <p class="sub txt" style="margin-top:26px;max-width:760px">${s.sub}</p>
        <div style="margin-top:auto">${cta('Jetzt in 60 Sek. bewerben', `Ohne Lebenslauf · ${s.huerde}`)}</div>
      </div>`
  },

  /* 2 · PAKET – Benefits sind die Headline (blauer Hintergrund) */
  paket: {
    blau: true,
    story: s => `
      ${orbits(880, 380, [240, 400, 580])}
      ${media(s.foto.paket, 'story', 'position:absolute;left:64px;right:94px;top:150px;height:360px',
        tk('Neuer Treffer', s.titel, 'left:-14px;bottom:-40px'))}
      <div class="logochip" style="left:88px;top:290px"><img class="logo" src="${LOGO}"></div>
      <div class="in" style="left:64px;right:64px;top:600px;bottom:380px">
        ${riese(300, 92)}
        <div class="lbl txt" style="margin-top:34px">Und das gibt's obendrauf:</div>
        ${bgrid(25, 56, 19)}
        <div style="margin-top:auto">${cta('Jetzt in 60 Sek. bewerben', `${s.titel} · Gerstetten`)}</div>
      </div>`,
    post: s => `
      ${orbits(900, 260, [200, 340, 500])}
      <div class="in" style="left:64px;right:64px;top:60px;bottom:64px">
        <div style="display:flex;justify-content:space-between;align-items:center"><img class="logo" src="${LOGO}">${pill('Gerstetten')}</div>
        <div style="display:flex;gap:40px;align-items:center;margin-top:40px">
          ${riese(270, 80)}
          ${media(s.foto.paket, 'post', 'flex:1;height:330px;margin-right:30px')}
        </div>
        <div class="lbl txt" style="margin-top:58px">Und das gibt's obendrauf:</div>
        ${bgrid(25, 58, 25)}
        <div style="margin-top:auto">${cta('Jetzt in 60 Sek. bewerben', `${s.titel} · Gerstetten`)}</div>
      </div>`,
    quer: s => `
      ${orbits(1450, 470, [280, 450, 640])}
      <div class="in" style="left:96px;top:70px;bottom:70px;width:960px">
        <div style="display:flex;justify-content:space-between;align-items:center"><img class="logo" src="${LOGO}">${pill(s.titel)}</div>
        <div style="margin-top:36px">${riese(200, 62)}</div>
        <div class="lbl txt" style="margin-top:30px">Und das gibt's obendrauf:</div>
        ${bgrid(22, 48, 12)}
        <div style="margin-top:auto">${cta('Jetzt in 60 Sek. bewerben', 'Ohne Lebenslauf · Banzhaf GmbH, Gerstetten')}</div>
      </div>
      ${media(s.foto.paket, 'quer', 'position:absolute;left:1150px;top:110px;width:660px;height:700px',
        tk('Neuer Treffer', s.titel, 'left:-70px;bottom:70px'))}`
  },

  /* 3 · VERGLEICH – „Hast du das alles? Bei Banzhaf schon.“ */
  vergleich: {
    story: s => `
      ${orbits(860, 330, [260, 420, 600])}
      ${media(s.foto.vergleich, 'story', 'position:absolute;left:64px;right:94px;top:150px;height:330px',
        tk('Neuer Treffer', s.titel, 'left:-14px;bottom:-40px'))}
      <div class="logochip" style="left:88px;top:290px"><img class="logo" src="${LOGO}"></div>
      <div class="in" style="left:64px;right:64px;top:556px;bottom:380px">
        ${h1('Hast du das alles?', mark('Bei Banzhaf schon.'), 80)}
        <div style="margin-top:28px">${vergleich('--rh:60px;--vf:23px;--hh:56px;--ca:140px;--cb:160px;--ci:40px')}</div>
        <div style="margin-top:auto">${cta('Jetzt in 60 Sek. bewerben', `Ohne Lebenslauf · ${s.huerde}`)}</div>
      </div>`,
    post: s => `
      ${orbits(900, 330, [220, 360, 520])}
      <div class="in" style="left:64px;right:64px;top:60px;bottom:64px">
        <div style="display:flex;justify-content:space-between;align-items:center"><img class="logo" src="${LOGO}">${pill('Gerstetten')}</div>
        ${media(s.foto.vergleich, 'post', 'height:170px;margin:30px 30px 0 0', tk('Neuer Treffer', s.titel, 'right:-14px;bottom:-34px'))}
        <div style="margin-top:52px">${h1('Hast du das alles?', mark('Bei Banzhaf schon.'), 66)}</div>
        <div style="margin-top:22px">${vergleich('--rh:58px;--vf:22px;--hh:52px;--hf:16px;--ca:130px;--cb:150px;--ci:38px')}</div>
        <div style="margin-top:auto">${cta('Jetzt in 60 Sek. bewerben', `Ohne Lebenslauf · ${s.huerde}`)}</div>
      </div>`,
    quer: s => `
      ${orbits(500, 760, [280, 450])}
      <div class="in" style="left:96px;top:70px;bottom:70px;width:820px">
        <img class="logo" src="${LOGO}" style="align-self:flex-start">
        <div style="margin-top:34px">${h1('Hast du das alles?', mark('Bei Banzhaf schon.'), 74)}</div>
        ${media(s.foto.vergleich, 'quer', 'height:270px;margin:40px 30px 0 0', tk('Neuer Treffer', s.titel, 'left:-14px;bottom:-34px'))}
        <div style="margin-top:auto">${cta('Jetzt in 60 Sek. bewerben', `Ohne Lebenslauf · ${s.huerde}`)}</div>
      </div>
      <div class="in" style="left:1000px;right:96px;top:70px;bottom:70px;justify-content:center">
        ${vergleich('--rh:76px;--vf:25px;--hh:60px;--ca:150px;--cb:170px;--ci:44px')}
      </div>`
  },

  /* 4 · CHECK – Qualifizierer, Benefits als Belohnung */
  check: {
    story: s => `
      ${orbits(860, 360, [260, 420, 600])}
      ${media(s.foto.check, 'story', 'position:absolute;left:64px;right:94px;top:150px;height:400px',
        tk('Gesucht bei Banzhaf', s.titel, 'left:-14px;bottom:-40px'))}
      <div class="logochip" style="left:88px;top:290px"><img class="logo" src="${LOGO}"></div>
      <div class="in" style="left:64px;right:64px;top:628px;bottom:380px">
        ${h1('Passt das zu dir?', `${mark(`${s.liste.length}× Ja?`, 'gr-mark')} Bewirb dich.`, s.liste.length > 3 ? 80 : 86)}
        <div style="margin-top:28px">${liste(s.liste, s.liste.length > 3 ? 24 : 27, s.liste.length > 3 ? 15 : 18)}</div>
        <div class="lbl txt" style="margin-top:28px">Dafür bekommst du</div>
        ${strow('--big:60px;--ic:56px;--tf:23px;--sf:15px')}
        <div style="margin-top:auto">${cta('Jetzt in 60 Sek. bewerben', 'Ohne Lebenslauf · persönliche Rückmeldung')}</div>
      </div>`,
    post: s => `
      ${orbits(900, 330, [220, 360, 520])}
      <div class="in" style="left:64px;right:64px;top:60px;bottom:64px">
        <div style="display:flex;justify-content:space-between;align-items:center"><img class="logo" src="${LOGO}">${pill('Gerstetten')}</div>
        ${media(s.foto.check, 'post', `height:${s.liste.length > 3 ? 270 : 330}px;margin:30px 30px 0 0`, tk('Gesucht bei Banzhaf', s.titel, 'left:-14px;bottom:-34px'))}
        <div style="margin-top:52px">${h1('Passt das zu dir?', `${mark(`${s.liste.length}× Ja?`, 'gr-mark')} Bewirb dich.`, 66)}</div>
        <div style="margin-top:22px">${liste(s.liste, s.liste.length > 3 ? 21 : 23, s.liste.length > 3 ? 12 : 15)}</div>
        <div class="lbl txt" style="margin-top:22px">Dafür bekommst du</div>
        ${strow('--big:52px;--ic:48px;--tf:21px;--sf:14px')}
        <div style="margin-top:auto">${cta('Jetzt in 60 Sek. bewerben', `${s.titel} · ohne Lebenslauf`)}</div>
      </div>`,
    quer: s => `
      ${orbits(1450, 420, [280, 450, 640])}
      <div class="in" style="left:96px;top:70px;bottom:70px;width:960px">
        <img class="logo" src="${LOGO}" style="align-self:flex-start">
        <div style="margin-top:24px">${h1('Passt das zu dir?', `${mark(`${s.liste.length}× Ja?`, 'gr-mark')} Bewirb dich.`, 66)}</div>
        <div style="margin-top:20px">${liste(s.liste, 21, s.liste.length > 3 ? 11 : 15)}</div>
        <div class="lbl txt" style="margin-top:20px">Dafür bekommst du</div>
        ${strow('--big:50px;--ic:46px;--tf:21px;--sf:14px')}
        <div style="margin-top:auto">${cta('Jetzt in 60 Sek. bewerben', 'Ohne Lebenslauf · persönliche Rückmeldung')}</div>
      </div>
      ${media(s.foto.check, 'quer', 'position:absolute;left:1150px;top:110px;width:660px;height:700px',
        tk('Gesucht bei Banzhaf', s.titel, 'left:-70px;bottom:70px'))}`
  }
};

const FORMATE = { story: [1080, 1920], post: [1080, 1350], quer: [1910, 1000] };
const MOTIV_NR = { treffer: '1-Treffer', paket: '2-Benefit-Paket', vergleich: '3-Vergleich', check: '4-Check' };
const FMT_ORDNER = { story: 'Story_1080x1920', post: 'Post_1080x1350', quer: 'Quer_1910x1000' };

/* ---------------------------------------------------------------------
   RENDERN + PRÜFEN
   --------------------------------------------------------------------- */
const html = (w, h, inner, blau) => `<!doctype html><html lang="de"><head><meta charset="utf-8"><style>${CSS}</style></head>
  <body><div class="c${blau ? ' blau' : ''}" style="width:${w}px;height:${h}px">${inner}</div></body></html>`;

const check = (fmt, W, H) => new Function(`
  const out = [];
  document.querySelectorAll('.in').forEach(el => { if (el.scrollHeight > el.clientHeight + 1) out.push('Inhalt zu hoch (' + el.scrollHeight + ' > ' + el.clientHeight + ')'); });
  document.querySelectorAll('.txt').forEach(el => { const r = el.getBoundingClientRect(), t = el.textContent.trim().replace(/\\s+/g,' ').slice(0, 28);
    if (r.left < 30 || r.right > ${W} - 30 || r.top < 30 || r.bottom > ${H} - 30) out.push('zu nah am Rand: ' + t);
    ${fmt === 'story' ? "if (r.top < 270 || r.bottom > 1540) out.push('außerhalb der Story-Safe-Zone: ' + t);" : ''} });
  document.querySelectorAll('.cta,.tk b,.bk b,.pill,.st,.vg .row,h1').forEach(el => { if (el.scrollWidth > el.clientWidth + 1) out.push('Text abgeschnitten: ' + el.textContent.trim().replace(/\\s+/g,' ').slice(0, 28)); });
  /* Sticker dürfen sich nicht gegenseitig verdecken */
  const st = [...document.querySelectorAll('.st')].filter(e => getComputedStyle(e).position === 'absolute').map(e => e.getBoundingClientRect());
  for (let i = 0; i < st.length; i++) for (let j = i + 1; j < st.length; j++) {
    const a = st[i], b = st[j], ov = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
    if (ov > 24 && Math.min(a.right, b.right) - Math.max(a.left, b.left) > 0) out.push('Sticker überlappen (' + Math.round(ov) + ' px)');
  }
  return out;`);

const browser = await chromium.launch();
const p = await (await browser.newContext({ deviceScaleFactor: 1 })).newPage();
const fehler = [], dateien = [];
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
      dateien.push({ datei, sk, s, mk, fmt, w, h });
      console.log(`${probleme.length ? '✗' : '✓'} creatives/fachkraefte-kompass/${datei}  ${w}×${h}`);
    }
  }
}
await browser.close();
if (fehler.length) { console.error('\nFEHLER:\n- ' + fehler.join('\n- ')); process.exit(1); }

/* ---------- Download-Paket: je Format ein Ordner, sprechende Namen ---------- */
const DL = join(HERE, 'download');
rmSync(DL, { recursive: true, force: true });
for (const d of dateien) {
  const ordner = join(DL, FMT_ORDNER[d.fmt]);
  mkdirSync(ordner, { recursive: true });
  copyFileSync(join(OUT, d.datei), join(ordner, `Banzhaf_${d.s.name}_${MOTIV_NR[d.mk]}_${FMT_ORDNER[d.fmt]}.png`));
}
const ZIP = join(HERE, 'Banzhaf-Meta-Creatives.zip');
rmSync(ZIP, { force: true });
execFileSync('zip', ['-r', '-q', '-X', ZIP, 'Story_1080x1920', 'Post_1080x1350', 'Quer_1910x1000'], { cwd: DL });
console.log(`\nAlle ${dateien.length} Creatives geprüft: nichts läuft über, Story-Text in der Safe Zone, Sticker frei.`);
console.log('Download: creatives/download/ und creatives/Banzhaf-Meta-Creatives.zip');
