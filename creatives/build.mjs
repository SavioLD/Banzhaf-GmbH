/* =====================================================================
   CREATIVE-GENERATOR · Banzhaf GmbH
   ---------------------------------------------------------------------
   Rendert alle Meta-Ads-Creatives + Facebook-Profil-/Titelbild aus
   einer Config – im CI der Karriereseite (gleiche Farben, gleiche
   Schriften Bebas Neue + Roboto Condensed, Original-Logo).

     node creatives/build.mjs

   Fotos: ausschließlich aus bilder/ (Originalfotos von banzhaf.de).
   Logo:  bilder/Logo-ohne-claim.png – unverändert, nur proportional
          skaliert, immer auf weißer Fläche (schwarze Schrift im Logo).

   Neues Format: in FORMATE ergänzen.   Neues Motiv: in MOTIVE ergänzen.
   ===================================================================== */

import { createRequire } from 'node:module';
import { readFileSync, existsSync, writeFileSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');
const TMP  = join(HERE, '.render.html');

/* ---------- CI (identisch mit dem :root-Block in index.html) ---------- */
const CI = {
  magenta:  '#de0d82',   // Logo / banzhaf.de
  magentaT: '#ea3391',   // banzhaf.de Primärfarbe – auf Dunkel als Akzent
  pinkHell: '#f6a8d2',
  ink900:   '#16212a',   // Blau-Grau
  ink800:   '#1c2731',
  ink700:   '#283745',
  ink500:   '#46607a',
  ink300:   '#a7bbcb',
  soft:     '#e6edf3'
};

/* ---------- Schriften lokal einbetten ---------- */
const b64 = f => readFileSync(join(HERE, 'fonts', f)).toString('base64');
const FONTS =
  `@font-face{font-family:'Bebas Neue';font-weight:400;font-display:block;src:url(data:font/woff2;base64,${b64('bebas-neue-latin-400.woff2')}) format('woff2')}` +
  `@font-face{font-family:'Roboto Condensed';font-weight:100 900;font-display:block;src:url(data:font/woff2;base64,${b64('roboto-condensed-latin-var.woff2')}) format('woff2')}`;

function pfad(rel){
  if (!existsSync(join(ROOT, rel))) throw new Error('Datei fehlt: ' + rel);
  return '../' + rel.split('/').map(encodeURIComponent).join('/');
}
const LOGO = pfad('bilder/Logo-ohne-claim.png');

/* ---------- Icons (Lucide-Stil) ---------- */
const ICON = {
  pfeil:   '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  check:   '<path d="M20 6 9 17l-5-5"/>',
  plus:    '<path d="M12 5v14M5 12h14"/>',
  sonne:   '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  geschenk:'<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18"/><path d="M12 8S9.5 3 7 3a2.5 2.5 0 0 0 0 5"/><path d="M12 8s2.5-5 5-5a2.5 2.5 0 0 1 0 5"/>',
  auto:    '<rect x="1" y="6" width="15" height="11" rx="2"/><path d="M16 10h3.5L23 13.5V17h-7z"/><circle cx="5.5" cy="18.5" r="2"/><circle cx="18.5" cy="18.5" r="2"/>',
  handy:   '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
  schild:  '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/>',
  hut:     '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
  shirt:   '<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>',
  pin:     '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>'
};
const svg = (d, cls='') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;

/* ---------- Benefits (Vorgabe des Kunden) ---------- */
const BENEFITS = [
  [ICON.sonne,    '30 Tage Urlaub'],
  [ICON.geschenk, 'Urlaubs- & Weihnachtsgeld'],
  [ICON.auto,     'Firmenwagen + Tankkarte'],
  [ICON.handy,    'Handy & Tablet'],
  [ICON.schild,   'Altersvorsorge + Kranken&shy;versicherung'],
  [ICON.hut,      'Bezahlte Weiterbildung']
];

/* ---------- Stellen ---------- */
const STELLEN = [
  {
    key: 'kundendienst',
    titel: 'Kundendienstmonteur/Servicetechniker SHK (m/w/d)',
    titelKurz: 'Kundendienstmonteur SHK (m/w/d)',
    claim: 'Du bringst die<br><span class="hl">Wärme zurück.</span>',
    huerde: 'Nur mit Ausbildung: Anlagenmechaniker SHK + Servicetechniker – oder Elektriker',
    liste: [
      'Anlagenmechaniker SHK + Servicetechniker – oder Elektriker',
      'Führerschein Klasse B',
      'Deutsch in Wort und Schrift'
    ],
    plus: 'Kälteschein? Top – aber kein Muss.',
    problem: 'Chaos im Kundendienst?',
    loesung: 'Bei uns:<br><span class="hl">klare Abläufe.</span>',
    foto: {
      stelle:  { src:'bilder/foto-kundendienst-heizkessel.jpg', pos:{ '4x5':'38% 18%', '9x16':'30% 30%' } },
      check:   { src:'bilder/foto-banzhaf-pulli.webp',          pos:{ '4x5':'50% 90%', '9x16':'50% 70%' } },
      benefit: { src:'bilder/foto-team-kicker.jpg',             pos:{ '4x5':'50% 22%', '9x16':'30% 30%' } }
    }
  },
  {
    key: 'anlagenmechaniker',
    titel: 'Anlagenmechaniker SHK – Heizung (m/w/d)',
    titelKurz: 'Anlagenmechaniker SHK – Heizung (m/w/d)',
    claim: 'Alte Heizung raus.<br><span class="hl">Neue rein.</span>',
    huerde: 'Ausbildung als Anlagenmechaniker SHK + mind. 5 Jahre Erfahrung vorausgesetzt',
    liste: [
      'Ausbildung als Anlagenmechaniker SHK',
      'Mindestens 5 Jahre Berufserfahrung',
      'Führerschein Klasse B',
      'Deutsch in Wort und Schrift'
    ],
    plus: null,
    problem: 'Leere Versprechungen vom Chef?',
    loesung: 'Bei uns zählt<br><span class="hl">deine Leistung.</span>',
    foto: {
      stelle:  { src:'bilder/foto-monteur-lager.jpg',  pos:{ '4x5':'34% 14%', '9x16':'30% 24%' } },
      check:   { src:'bilder/foto-kollegen-lager.jpg', pos:{ '4x5':'44% 16%', '9x16':'40% 24%' } },
      benefit: { src:'bilder/foto-team-kicker.jpg',    pos:{ '4x5':'50% 22%', '9x16':'62% 30%' } }
    }
  }
];

/* ---------- Formate ---------- */
/* 9:16: oben ~14 % und unten ~19 % bleiben frei von Kerninhalten
   (Stories/Reels-UI). */
const FORMATE = {
  '4x5':  { w:1080, h:1350, padTop:64,  padBottom:70,  padX:72, logoH:96,  claimPx:150, titelPx:29, txtPx:31, ctaPx:40, fotoH:1350 },
  '9x16': { w:1080, h:1920, padTop:250, padBottom:360, padX:72, logoH:104, claimPx:150, titelPx:30, txtPx:33, ctaPx:42, fotoH:1380 }
};

/* ---------- Motive ---------- */
const MOTIVE = {
  /* 1 · Stelle direkt – emotionaler Claim, Benefits, Qualifikationshürde */
  stelle: (s, f) => `
    <div class="panel">
      <div class="sticker"><b>30</b><span>Tage<br>Urlaub</span></div>
      <div class="titel">${svg(ICON.pin,'ic')}<span>${s.titel} · <b>Gerstetten</b></span></div>
      <h1>${s.claim}</h1>
      <div class="chips">
        <span class="chip">${svg(ICON.auto)}Firmenwagen + Tankkarte</span>
        <span class="chip">${svg(ICON.geschenk)}Urlaubs- & Weihnachtsgeld</span>
        <span class="chip">${svg(ICON.handy)}Handy & Tablet</span>
      </div>
      <div class="huerde">${svg(ICON.schild)}${s.huerde}</div>
      <div class="cta">In 60 Sek. bewerben ${svg(ICON.pfeil)}</div>
    </div>`,

  /* 2 · Qualifizierer – nennt die K.-o.-Kriterien: Qualität statt Masse */
  check: (s, f) => `
    <div class="panel panel--check">
      <div class="titel">${svg(ICON.pin,'ic')}<span>${s.titelKurz} · <b>Gerstetten</b></span></div>
      <h1>Passt das<br>zu <span class="hl">dir?</span></h1>
      <ul class="liste">
        ${s.liste.map(l => `<li><i>${svg(ICON.check)}</i>${l}</li>`).join('')}
        ${s.plus ? `<li class="plus"><i>${svg(ICON.plus)}</i>${s.plus}</li>` : ''}
      </ul>
      <div class="zeile">Alles abgehakt? Dann sollten wir reden.</div>
      <div class="cta">Jetzt in 60 Sek. bewerben ${svg(ICON.pfeil)}</div>
    </div>`,

  /* 3 · Problem → Lösung – Benefits im Raster */
  benefit: (s, f) => `
    <div class="panel panel--benefit">
      <div class="problem">${s.problem}</div>
      <h1 class="h1--klein">${s.loesung}</h1>
      <div class="grid">
        ${BENEFITS.map(([ic,t]) => `<div class="bn">${svg(ic)}<span>${t}</span></div>`).join('')}
      </div>
      <div class="fusszeile"><span class="cta cta--inline">Jetzt bewerben ${svg(ICON.pfeil)}</span><span class="job">${s.titelKurz}</span></div>
    </div>`
};

/* ---------- Template Creative ---------- */
function htmlCreative(stelle, motivKey, fmtKey){
  const f = FORMATE[fmtKey], foto = stelle.foto[motivKey];
  const body = MOTIVE[motivKey](stelle, f);
  /* Verlauf: Stelle lässt mehr Foto stehen, Check/Benefit dunkeln früher ab */
  const v = fmtKey==='9x16'
    ? (motivKey==='stelle' ? [24,32,50,60] : [22,28,42,54])
    : (motivKey==='stelle' ? [20,30,48,60] : [18,24,40,54]);
  return `<!doctype html><html lang="de"><head><meta charset="utf-8"><style>
${FONTS}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${f.w}px;height:${f.h}px;overflow:hidden}
body{position:relative;font-family:'Roboto Condensed',sans-serif;color:#fff;background:${CI.ink900}}
.foto{position:absolute;left:0;top:0;width:100%;height:${f.fotoH}px;object-fit:cover;object-position:${foto.pos[fmtKey]};filter:saturate(.92) contrast(1.04)}
/* Blau-grauer Verlauf: oben Foto, unten Textfläche */
.verlauf{position:absolute;inset:0;background:
  linear-gradient(180deg,rgba(22,33,42,.55) 0%,rgba(22,33,42,0) ${v[0]}%,rgba(22,33,42,0) ${v[1]}%,rgba(22,33,42,.8) ${v[2]}%,rgba(22,33,42,.97) ${v[3]}%,${CI.ink900} 100%)}
.frame{position:absolute;inset:0;display:flex;flex-direction:column;padding:${f.padTop}px ${f.padX}px ${f.padBottom}px}
.logo{align-self:flex-start;background:#fff;border-radius:18px;padding:${Math.round(f.logoH*.2)}px ${Math.round(f.logoH*.3)}px;box-shadow:0 14px 40px rgba(0,0,0,.28)}
.logo img{display:block;height:${f.logoH}px;width:auto}
/* Magenta-Kante unten als CI-Element */
.kante{position:absolute;left:0;right:0;bottom:0;height:16px;background:${CI.magenta}}
.panel{margin-top:auto;position:relative}
.titel{display:flex;align-items:center;gap:12px;font-weight:800;font-size:${f.titelPx}px;letter-spacing:.02em;color:${CI.soft};margin-bottom:18px;text-shadow:0 2px 14px rgba(0,0,0,.5)}
.titel b{font-weight:800;white-space:nowrap}
.titel .ic{width:${f.titelPx}px;height:${f.titelPx}px;color:${CI.magentaT};flex:0 0 auto}
h1{font-family:'Bebas Neue',sans-serif;font-weight:400;font-size:${f.claimPx}px;line-height:.9;letter-spacing:.005em;text-transform:uppercase;text-shadow:0 6px 34px rgba(0,0,0,.45)}
h1 .hl{color:${CI.magentaT}}
h1.h1--klein{font-size:${Math.round(f.claimPx*.82)}px}
.chips{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px}
.chip{display:inline-flex;align-items:center;gap:11px;font-weight:700;font-size:${f.txtPx}px;padding:12px 20px;border-radius:12px;background:rgba(255,255,255,.1);border:2px solid rgba(255,255,255,.22);color:#fff}
.chip svg{width:${f.txtPx+2}px;height:${f.txtPx+2}px;color:${CI.magentaT}}
.huerde{display:flex;align-items:flex-start;gap:12px;margin-top:24px;font-weight:600;font-size:${f.txtPx-4}px;line-height:1.3;color:${CI.ink300}}
.huerde svg{width:${f.txtPx}px;height:${f.txtPx}px;flex:0 0 auto;color:${CI.ink300};margin-top:1px}
.cta{display:inline-flex;align-items:center;gap:16px;margin-top:30px;background:${CI.magenta};color:#fff;font-weight:800;font-size:${f.ctaPx}px;letter-spacing:.01em;padding:24px 40px;border-radius:16px;box-shadow:0 18px 44px rgba(222,13,130,.38)}
.cta svg{width:${f.ctaPx}px;height:${f.ctaPx}px}
/* Sticker – rotiert, überlappt Foto/Textfläche */
.sticker{position:absolute;right:-14px;top:-292px;width:250px;height:250px;border-radius:50%;background:${CI.magenta};display:flex;flex-direction:column;align-items:center;justify-content:center;transform:rotate(-10deg);box-shadow:0 20px 50px rgba(0,0,0,.35),inset 0 0 0 8px rgba(255,255,255,.18);text-align:center}
.sticker b{font-family:'Bebas Neue',sans-serif;font-weight:400;font-size:122px;line-height:.8}
.sticker span{font-family:'Bebas Neue',sans-serif;font-size:44px;line-height:.92;letter-spacing:.03em;margin-top:4px}
/* Check */
.liste{list-style:none;display:grid;gap:18px;margin-top:34px}
.liste li{display:flex;align-items:center;gap:18px;font-weight:700;font-size:${f.txtPx+3}px;line-height:1.22;text-shadow:0 2px 14px rgba(0,0,0,.4)}
.liste i{flex:0 0 ${f.txtPx+22}px;height:${f.txtPx+22}px;border-radius:10px;background:${CI.magenta};display:grid;place-items:center}
.liste i svg{width:${f.txtPx}px;height:${f.txtPx}px;stroke-width:3.4}
.liste li.plus{color:${CI.ink300};font-weight:600}
.liste li.plus i{background:transparent;border:2.5px solid ${CI.ink500}}
.liste li.plus i svg{color:${CI.ink300}}
.zeile{margin-top:28px;font-weight:600;font-size:${f.txtPx}px;color:${CI.soft}}
/* Benefit */
.problem{display:inline-block;position:relative;font-family:'Bebas Neue',sans-serif;font-size:${Math.round(f.claimPx*.42)}px;line-height:1;letter-spacing:.02em;color:#d3dde6;background:${CI.ink800};padding:12px 20px 8px;border-radius:10px;margin-bottom:20px;transform:rotate(-1.5deg);box-shadow:0 10px 30px rgba(0,0,0,.35)}
.problem::after{content:"";position:absolute;left:12px;right:12px;top:48%;height:6px;background:${CI.magenta};transform:rotate(-2deg);border-radius:4px}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:32px}
.bn{display:flex;align-items:center;gap:14px;background:rgba(255,255,255,.08);border:2px solid rgba(255,255,255,.16);border-radius:14px;padding:18px 18px;font-weight:700;font-size:${f.txtPx-1}px;line-height:1.15}
.bn svg{flex:0 0 auto;width:${f.txtPx+12}px;height:${f.txtPx+12}px;color:${CI.magentaT}}
.fusszeile{display:flex;align-items:center;gap:24px;margin-top:30px;flex-wrap:wrap}
.cta--inline{margin-top:0}
.fusszeile .job{font-weight:700;font-size:${f.txtPx-3}px;color:${CI.ink300};line-height:1.25;max-width:430px}
</style></head><body>
<img class="foto" src="${pfad(foto.src)}" alt="">
<div class="verlauf"></div>
<div class="frame">
  <div class="logo"><img src="${LOGO}" alt="Banzhaf"></div>
  ${body}
</div>
<div class="kante"></div>
</body></html>`;
}

/* ---------- Facebook: Profilbild 1080 × 1080 ----------
   Facebook schneidet rund zu: Logo mittig, großzügiger Rand – die
   Logo-Ecken liegen deutlich innerhalb des Kreises. */
function htmlProfil(){
  return `<!doctype html><html><head><meta charset="utf-8"><style>
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1080px;overflow:hidden}
body{background:#fff;display:grid;place-items:center;position:relative}
.ring{position:absolute;left:50%;top:50%;width:1000px;height:1000px;margin:-500px 0 0 -500px;border-radius:50%;border:14px solid ${CI.soft}}
img{position:relative;width:760px;height:auto;display:block;transform:translateY(-6px)}
</style></head><body><div class="ring"></div><img src="${LOGO}" alt="Banzhaf"></body></html>`;
}

/* ---------- Facebook: Titelbild 1640 × 856 ----------
   Sicherheitszone 1092 × 616 mittig (x 274–1366, y 120–736): Logo und
   Claim liegen vollständig darin. Unten rechts bleibt frei (Button). */
function htmlTitel(){
  return `<!doctype html><html lang="de"><head><meta charset="utf-8"><style>
${FONTS}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1640px;height:856px;overflow:hidden}
body{position:relative;font-family:'Roboto Condensed',sans-serif;color:#fff;background:${CI.ink900}}
.foto{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%}
.verlauf{position:absolute;inset:0;background:linear-gradient(90deg,${CI.ink900} 0%,rgba(22,33,42,.96) 30%,rgba(22,33,42,.82) 48%,rgba(22,33,42,.25) 72%,rgba(22,33,42,.1) 100%)}
.kante{position:absolute;left:0;right:0;bottom:0;height:12px;background:${CI.magenta}}
.inhalt{position:absolute;left:310px;top:156px;width:760px}
.logo{display:inline-block;background:#fff;border-radius:16px;padding:16px 26px;box-shadow:0 14px 40px rgba(0,0,0,.28)}
.logo img{display:block;height:96px;width:auto}
.claim{margin-top:22px;font-weight:800;font-size:24px;letter-spacing:.16em;text-transform:uppercase;color:${CI.ink300}}
h1{margin-top:10px;font-family:'Bebas Neue',sans-serif;font-weight:400;font-size:112px;line-height:.9;text-transform:uppercase}
h1 .hl{color:${CI.magentaT}}
.sub{margin-top:18px;font-weight:600;font-size:28px;line-height:1.3;color:${CI.soft}}
</style></head><body>
<img class="foto" src="${pfad('bilder/foto-team-kicker.jpg')}" alt="">
<div class="verlauf"></div>
<div class="inhalt">
  <div class="logo"><img src="${LOGO}" alt="Banzhaf"></div>
  <div class="claim">Für das Leben mit Wasser &amp; Wärme</div>
  <h1>Heizung, Sanitär<br><span class="hl">&amp; ein starkes Team.</span></h1>
  <div class="sub">Seit fast 150 Jahren in Gerstetten.</div>
</div>
<div class="kante"></div>
</body></html>`;
}

/* ---------- Rendern ---------- */
async function render(page, html, w, h, datei){
  writeFileSync(TMP, html);
  await page.setViewportSize({ width:w, height:h });
  await page.goto('file://' + TMP);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => [...document.images].every(i => i.complete && i.naturalWidth > 0));
  await page.screenshot({ path: join(HERE, datei), clip:{ x:0, y:0, width:w, height:h } });
  console.log('✓', datei);
}

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });
try {
  for (const s of STELLEN)
    for (const m of Object.keys(MOTIVE))
      for (const fk of Object.keys(FORMATE))
        await render(page, htmlCreative(s, m, fk), FORMATE[fk].w, FORMATE[fk].h, `${s.key}-${m}-${fk}.png`);
  await render(page, htmlProfil(), 1080, 1080, 'facebook-profilbild.png');
  await render(page, htmlTitel(), 1640, 856, 'facebook-titelbild.png');
} finally {
  await browser.close();
  rmSync(TMP, { force:true });
}
