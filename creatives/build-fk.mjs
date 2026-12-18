/* =====================================================================
   META-CREATIVES „BENEFIT-HAMMER“ IM FACHKRÄFTE-KOMPASS-STIL · Banzhaf
   ---------------------------------------------------------------------
   Prinzip: EIN Benefit pro Creative – riesig, konkret, auf volle Breite
   gesetzt. Dazu das Banzhaf-Foto vollflächig, Job-Karte, die übrigen
   Benefits als Karten und der CTA.

   Stellen: Kundendienstmonteur / Servicetechniker SHK (m/w/d)
            Anlagenmechaniker SHK – Heizung (m/w/d) · Banzhaf, Gerstetten
   Stil:    der-fachkraefte-kompass.com (Ländle Digital): Nachtblau
            #0F1B2D, Blau #2B59C3, Hellblau #7FA2F0, Kompass-Grün #3CCF91,
            Plus Jakarta Sans, Treffer-Karten, Original-Wortmarke.
            Von Banzhaf nur die Fotos.
   Fakten:  Benefits laut Kunde; konkrete Details (500 € Weiterbildung pro
            Jahr, iPad auch privat, Sprinter oder VW Bulli) von den Karriere-
            und Stellenseiten auf banzhaf.de.

     NODE_PATH=$(npm root -g) node creatives/build-fk.mjs

   Je Stelle 4 Motive × 3 Formate = 24 Dateien:
     story  1080 × 1920  – Text nur zwischen 270 px und 1540 px
     post   1080 × 1350
     quer   1910 × 1000
   Download: creatives/download/<Format>/… und Banzhaf-Meta-Creatives.zip
   Der Build passt die Hammer-Zeilen automatisch auf volle Breite an und
   prüft Überlauf, Ränder und Story-Safe-Zone.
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
rmSync(OUT, { recursive: true, force: true });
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
  hak:    svg('<path d="M20 6 9 17l-5-5"/>', 3.4),
  pfeil:  svg('<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>', 2.6),
  sonne:  svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>'),
  geld:   svg('<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>'),
  auto:   svg('<rect x="1" y="6" width="15" height="11" rx="2"/><path d="M16 10h3.5L23 13.5V17h-7z"/><circle cx="5.5" cy="18.5" r="2"/><circle cx="18.5" cy="18.5" r="2"/>'),
  tablet: svg('<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M12 18h.01"/>'),
  rente:  svg('<path d="M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2V5z"/><path d="M2 9v1c0 1.1.9 2 2 2h1"/><path d="M16 11h.01"/>'),
  hut:    svg('<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>')
};

/* ---------- Benefit-Karten („Außerdem drin“) ---------- */
const K = {
  urlaub:  [I.sonne,  '30 Tage Urlaub'],
  geld:    [I.geld,   'Urlaubs- + Weihnachtsgeld'],
  auto:    [I.auto,   'Firmenwagen + Tankkarte'],
  ipad:    [I.tablet, 'Handy + iPad (auch privat)'],
  rente:   [I.rente,  'Altersvorsorge + bKV'],
  bildung: [I.hut,    '500 € Weiterbildung / Jahr']
};

/* ---------- Kassenbon: alle Benefits ---------- */
const BON = [
  ['30 Tage Urlaub', '6 Wochen frei'],
  ['Urlaubsgeld', 'on top'],
  ['Weihnachtsgeld', 'on top'],
  ['Firmenwagen + Tankkarte', 'Sprinter / Bulli'],
  ['Firmenhandy + iPad', 'iPad auch privat'],
  ['Betriebliche Altersvorsorge', ''],
  ['Betriebliche Krankenversicherung', ''],
  ['Arbeitskleidung + Wäscheservice', ''],
  ['Bezahlte Weiterbildung', '500 € / Jahr']
];

/* ---------------------------------------------------------------------
   STELLEN
   --------------------------------------------------------------------- */
const STELLEN = {
  kundendienst: {
    name: 'Kundendienst',
    titel: 'Kundendienstmonteur SHK (m/w/d)',
    huerde: 'Ausbildung SHK + Servicetechniker oder Elektriker',
    foto: { urlaub:'foto-team-kicker.jpg', tanken:'foto-kundendienst-heizkessel.jpg', geld:'foto-banzhaf-pulli.webp', alles:'foto-kundendienst-heizkessel.jpg' }
  },
  anlagenmechaniker: {
    name: 'Anlagenmechaniker',
    titel: 'Anlagenmechaniker SHK (m/w/d)',
    huerde: 'Ausbildung SHK + mind. 5 Jahre Erfahrung',
    foto: { urlaub:'foto-team-kicker.jpg', tanken:'foto-monteur-lager.jpg', geld:'foto-banzhaf-pulli.webp', alles:'foto-kollegen-lager.jpg' }
  }
};
/* Bildausschnitt je Foto und Format */
const POS = {
  'foto-team-kicker.jpg':             { story:'50% 30%', post:'50% 28%', quer:'58% 30%', bon:'50% 26%' },
  'foto-kundendienst-heizkessel.jpg': { story:'34% 28%', post:'34% 24%', quer:'40% 30%', bon:'36% 24%' },
  'foto-banzhaf-pulli.webp':          { story:'50% 42%', post:'50% 44%', quer:'50% 42%', bon:'50% 40%' },
  'foto-monteur-lager.jpg':           { story:'30% 24%', post:'30% 22%', quer:'34% 26%', bon:'32% 22%' },
  'foto-kollegen-lager.jpg':          { story:'42% 24%', post:'42% 24%', quer:'42% 28%', bon:'42% 22%' }
};

/* ---------------------------------------------------------------------
   HAMMER-MOTIVE – je ein Benefit, riesig
   --------------------------------------------------------------------- */
const HAMMER = {
  urlaub: { z1:'6 Wochen', z2:'Urlaub.', farbe:'hb',
            sub:'30 Tage Urlaub im Jahr – und Urlaubsgeld gibt\'s obendrauf.',
            ausserdem:['geld','auto','ipad','bildung'] },
  tanken: { z1:'Du tankst.', z2:'Wir zahlen.', farbe:'gr',
            sub:'Firmenwagen mit Tankkarte – Sprinter oder VW Bulli, voll ausgestattet.',
            ausserdem:['urlaub','geld','ipad','bildung'] },
  geld:   { z1:'2× im Jahr', z2:'Extra-Geld.', farbe:'gr',
            sub:'Urlaubsgeld UND Weihnachtsgeld – on top zu deinem Gehalt.',
            ausserdem:['urlaub','auto','ipad','rente'] }
};

/* ---------- Stil ---------- */
const CSS = `
${FONTS}
*{margin:0;padding:0;box-sizing:border-box}
body{background:#000}
.c{position:relative;overflow:hidden;font-family:"Plus Jakarta Sans",sans-serif;color:#fff;-webkit-font-smoothing:antialiased;background:#0F1B2D}
.glow{position:absolute;inset:0;z-index:1;pointer-events:none;background:radial-gradient(900px 700px at 85% 95%,rgba(43,89,195,.45),rgba(43,89,195,0) 65%)}
.bleed{position:absolute;z-index:0;overflow:hidden}
.bleed img{width:100%;height:100%;object-fit:cover;display:block;filter:saturate(1.1) contrast(1.06)}
.bleed .v{position:absolute;inset:0}
.in{position:absolute;z-index:3;display:flex;flex-direction:column}
.logo{display:block;height:46px;width:auto}
.logochip{position:absolute;z-index:5;background:rgba(15,27,45,.9);border:2px solid rgba(127,162,240,.35);border-radius:18px;padding:16px 22px}
.logochip .logo{height:38px}
/* Treffer-Karte (Kompass-Signatur) */
.tk{display:inline-flex;align-self:flex-start;align-items:center;gap:16px;background:rgba(24,39,63,.96);border:2px solid rgba(127,162,240,.55);
  border-radius:20px;padding:15px 24px;box-shadow:0 20px 44px rgba(0,0,0,.4)}
.tk .dot{flex:0 0 16px;height:16px;border-radius:50%;background:#3CCF91;box-shadow:0 0 0 6px rgba(60,207,145,.25)}
.tk small{display:block;font-size:16px;font-weight:800;letter-spacing:.13em;text-transform:uppercase;color:#A9C0F6}
.tk b{display:block;font-size:25px;font-weight:800;margin-top:3px;white-space:nowrap}
/* HAMMER – die riesige Benefit-Zeile, per Build auf volle Breite gesetzt */
.hammer{width:100%;font-weight:800;text-transform:uppercase;letter-spacing:-.045em;line-height:.9}
.hammer .z{display:block;white-space:nowrap;text-shadow:0 10px 50px rgba(0,0,0,.45)}
.hammer .z2{margin-top:.04em}
.hammer.gr .z2{color:#3CCF91;text-shadow:0 0 60px rgba(60,207,145,.45),0 10px 40px rgba(0,0,0,.4)}
.hammer.hb .z2{color:#7FA2F0;text-shadow:0 0 60px rgba(127,162,240,.5),0 10px 40px rgba(0,0,0,.4)}
.sub{font-weight:600;line-height:1.35;color:#E2E9F5}
.lbl{font-size:19px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:#A9C0F6;margin-bottom:12px}
.kg{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.bk{display:flex;align-items:center;gap:14px;background:#fff;color:#0F1B2D;border-radius:16px;padding:12px 16px 12px 12px;box-shadow:0 16px 36px rgba(0,0,0,.3)}
.bk .ic{flex:0 0 var(--ic,48px);height:var(--ic,48px);border-radius:12px;background:#2B59C3;color:#fff;display:grid;place-items:center}
.bk .ic svg{width:54%;height:54%}
.bk b{font-size:var(--fs,22px);font-weight:800;line-height:1.12;letter-spacing:-.01em}
/* CTA */
.cta{display:flex;align-items:center;justify-content:space-between;gap:22px;background:#3CCF91;color:#0F1B2D;border-radius:24px;padding:24px 24px 24px 34px;
  box-shadow:0 0 0 6px rgba(60,207,145,.2),0 22px 60px rgba(60,207,145,.35)}
.cta b{display:block;font-size:var(--cf,40px);font-weight:800;letter-spacing:-.025em;line-height:1.05}
.cta small{display:block;font-size:19px;font-weight:700;color:#0F3A2A;margin-top:7px}
.cta .arr{flex:0 0 78px;height:78px;border-radius:50%;background:#0F1B2D;color:#3CCF91;display:grid;place-items:center}
.cta .arr svg{width:38px;height:38px}
/* Kassenbon */
.bon{position:relative;background:#fff;color:#0F1B2D;border-radius:20px 20px 0 0;padding:var(--bp,30px) var(--bp,30px) 18px;box-shadow:0 30px 80px rgba(0,0,0,.5);transform:rotate(-1.2deg)}
.bon::after{content:"";position:absolute;left:0;right:0;bottom:-18px;height:18px;
  background:linear-gradient(135deg,#fff 50%,transparent 50%) 0 0/36px 18px repeat-x,linear-gradient(225deg,#fff 50%,transparent 50%) 0 0/36px 18px repeat-x}
.bon .kopf{display:flex;justify-content:space-between;align-items:flex-end;padding-bottom:14px;border-bottom:3px dashed #C5D0E3}
.bon .kopf small{display:block;font-size:var(--bk,16px);font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:#2B59C3}
.bon .kopf b{display:block;font-size:calc(var(--bf,26px) + 4px);font-weight:800;letter-spacing:-.02em;margin-top:4px}
.bon .kopf .nr{font-size:var(--bk,16px);font-weight:700;color:#7A8699;text-align:right;line-height:1.4}
.bon .zeile{display:flex;align-items:center;gap:12px;padding:var(--bz,10px) 0;font-size:var(--bf,26px);font-weight:700}
.bon .zeile .l{white-space:nowrap}
.bon .zeile .d{flex:1;border-bottom:3px dotted #C5D0E3;transform:translateY(-6px);min-width:20px}
.bon .zeile .x{font-size:calc(var(--bf,26px) * .7);font-weight:800;color:#2B59C3;white-space:nowrap}
.bon .zeile .y{flex:0 0 calc(var(--bf,26px) * 1.35);height:calc(var(--bf,26px) * 1.35);border-radius:50%;background:#3CCF91;color:#0F1B2D;display:grid;place-items:center}
.bon .zeile .y svg{width:60%;height:60%}
.bon .summe{margin-top:10px;padding-top:12px;border-top:3px dashed #C5D0E3}
.bon .summe .zeile{font-weight:800}
.bon .summe .w{font-size:var(--bf,26px);font-weight:800;color:#fff;background:#0F1B2D;padding:4px 14px;border-radius:10px;white-space:nowrap}
`;

/* ---------- Bausteine ---------- */
const bleed = (src, pos, style, verlauf) =>
  `<div class="bleed" style="${style}"><img src="${foto(src)}" style="object-position:${pos}"><div class="v" style="background:${verlauf}"></div></div>`;
const tk = (s) => `<div class="tk txt"><span class="dot"></span><span><small>Neuer Treffer · Gerstetten</small><b>${s.titel}</b></span></div>`;
const hammer = (h, max) => `<div class="hammer ${h.farbe} txt fit" data-max="${max}"><span class="z">${h.z1}</span><span class="z z2">${h.z2}</span></div>`;
const cta = (s, cf = 40) => `<div class="cta txt" style="--cf:${cf}px"><span><b>Jetzt in 60 Sek. bewerben</b><small>Ohne Lebenslauf · ${s.huerde}</small></span><span class="arr">${I.pfeil}</span></div>`;
const kg = (keys, fs = 22, ic = 48) => `<div class="kg" style="--fs:${fs}px;--ic:${ic}px">${keys.map(k => `<div class="bk txt"><span class="ic">${K[k][0]}</span><b>${K[k][1]}</b></div>`).join('')}</div>`;
const bon = (s, vars) => `<div class="bon txt" style="${vars}">
  <div class="kopf"><span><small>Dein neuer Job bei Banzhaf</small><b>${s.titel}</b></span><span class="nr">Gerstetten<br>Vollzeit · unbefristet</span></div>
  ${BON.map(([l, x]) => `<div class="zeile"><span class="l">${l}</span><span class="d"></span>${x ? `<span class="x">${x}</span>` : ''}<span class="y">${I.hak}</span></div>`).join('')}
  <div class="summe">
    <div class="zeile"><span class="l">Lebenslauf nötig</span><span class="d"></span><span class="w">NEIN</span></div>
    <div class="zeile"><span class="l">Dauer der Bewerbung</span><span class="d"></span><span class="w">60 SEK.</span></div>
  </div></div>`;

const V_UNTEN = 'linear-gradient(180deg,rgba(15,27,45,.5) 0%,rgba(15,27,45,0) 16%,rgba(15,27,45,0) 40%,rgba(15,27,45,.85) 72%,#0F1B2D 100%)';
const V_LINKS = 'linear-gradient(90deg,#0F1B2D 0%,rgba(15,27,45,.92) 30%,rgba(15,27,45,.25) 58%,rgba(15,27,45,.05) 100%)';
const V_BON   = 'linear-gradient(180deg,rgba(15,27,45,.55) 0%,rgba(15,27,45,.15) 25%,rgba(15,27,45,.75) 55%,#0F1B2D 80%)';

/* ---------------------------------------------------------------------
   LAYOUTS
   --------------------------------------------------------------------- */
const LAYOUT = {
  hammer: {
    story: (s, h, src) => `
      ${bleed(src, POS[src].story, 'left:0;top:0;width:1080px;height:1240px', V_UNTEN)}<div class="glow"></div>
      <div class="logochip" style="left:64px;top:290px"><img class="logo" src="${LOGO}"></div>
      <div class="in" style="left:64px;right:64px;top:400px;bottom:380px;justify-content:flex-end">
        ${tk(s)}
        <div style="margin-top:26px">${hammer(h, 190)}</div>
        <p class="sub txt" style="margin-top:22px;font-size:31px">${h.sub}</p>
        <div class="lbl txt" style="margin-top:30px">Außerdem drin:</div>
        ${kg(h.ausserdem, 23, 50)}
        <div style="margin-top:30px">${cta(s)}</div>
      </div>`,
    post: (s, h, src) => `
      ${bleed(src, POS[src].post, 'left:0;top:0;width:1080px;height:860px', V_UNTEN)}<div class="glow"></div>
      <div style="position:absolute;z-index:5;left:64px;top:56px"><span class="logochip" style="position:relative;display:inline-block"><img class="logo" src="${LOGO}"></span></div>
      <div class="in" style="left:64px;right:64px;top:200px;bottom:60px;justify-content:flex-end">
        ${tk(s)}
        <div style="margin-top:22px">${hammer(h, 170)}</div>
        <p class="sub txt" style="margin-top:18px;font-size:27px">${h.sub}</p>
        <div style="margin-top:24px">${kg(h.ausserdem, 21, 46)}</div>
        <div style="margin-top:26px">${cta(s, 38)}</div>
      </div>`,
    quer: (s, h, src) => `
      ${bleed(src, POS[src].quer, 'left:640px;top:0;width:1270px;height:1000px', V_LINKS)}<div class="glow"></div>
      <div class="in" style="left:90px;top:66px;bottom:66px;width:1000px">
        <img class="logo" src="${LOGO}" style="align-self:flex-start">
        <div style="margin-top:auto">${tk(s)}</div>
        <div style="margin-top:22px">${hammer(h, 190)}</div>
        <p class="sub txt" style="margin-top:18px;font-size:29px;max-width:900px">${h.sub}</p>
        <div style="margin-top:34px;width:900px">${cta(s, 38)}</div>
      </div>`
  },
  alles: {
    story: (s, src) => `
      ${bleed(src, POS[src].bon, 'left:0;top:0;width:1080px;height:900px', V_BON)}<div class="glow"></div>
      <div class="logochip" style="left:64px;top:290px"><img class="logo" src="${LOGO}"></div>
      <div class="in" style="left:64px;right:64px;top:400px;bottom:380px;justify-content:flex-end">
        <div>${hammer({ z1:'Das alles', z2:'kriegst du.', farbe:'gr' }, 140)}</div>
        <div style="margin-top:34px">${bon(s, '--bf:25px;--bz:8px;--bp:28px;--bk:15px')}</div>
        <div style="margin-top:44px">${cta(s)}</div>
      </div>`,
    post: (s, src) => `
      ${bleed(src, POS[src].bon, 'left:0;top:0;width:1080px;height:620px', V_BON)}<div class="glow"></div>
      <div class="in" style="left:64px;right:64px;top:56px;bottom:60px">
        <img class="logo" src="${LOGO}" style="align-self:flex-start">
        <div style="margin-top:auto">${hammer({ z1:'Das alles', z2:'kriegst du.', farbe:'gr' }, 120)}</div>
        <div style="margin-top:26px">${bon(s, '--bf:21px;--bz:5px;--bp:24px;--bk:14px')}</div>
        <div style="margin-top:36px">${cta(s, 36)}</div>
      </div>`,
    quer: (s, src) => `
      ${bleed(src, POS[src].quer, 'left:0;top:0;width:1910px;height:1000px', 'linear-gradient(90deg,#0F1B2D 0%,rgba(15,27,45,.9) 42%,rgba(15,27,45,.55) 70%,rgba(15,27,45,.4) 100%)')}<div class="glow"></div>
      <div class="in" style="left:90px;top:66px;bottom:66px;width:860px">
        <img class="logo" src="${LOGO}" style="align-self:flex-start">
        <div style="margin-top:auto">${tk(s)}</div>
        <div style="margin-top:22px">${hammer({ z1:'Das alles', z2:'kriegst du.', farbe:'gr' }, 170)}</div>
        <div style="margin-top:36px">${cta(s, 38)}</div>
      </div>
      <div class="in" style="left:1040px;right:80px;top:60px;bottom:80px;justify-content:center">
        ${bon(s, '--bf:22px;--bz:6px;--bp:26px;--bk:14px')}
      </div>`
  }
};

const MOTIVE = [
  ['urlaub', '1-6-Wochen-Urlaub'],
  ['tanken', '2-Du-tankst-wir-zahlen'],
  ['geld',   '3-Extra-Geld'],
  ['alles',  '4-Das-alles-kriegst-du']
];
const FORMATE = { story: [1080, 1920], post: [1080, 1350], quer: [1910, 1000] };
const FMT_ORDNER = { story: 'Story_1080x1920', post: 'Post_1080x1350', quer: 'Quer_1910x1000' };

/* ---------------------------------------------------------------------
   RENDERN, AUF BREITE SETZEN, PRÜFEN
   --------------------------------------------------------------------- */
const html = (w, h, inner) => `<!doctype html><html lang="de"><head><meta charset="utf-8"><style>${CSS}</style></head>
  <body><div class="c" style="width:${w}px;height:${h}px">${inner}</div></body></html>`;

/* Hammer-Zeilen so groß wie möglich: größte Schrift, bei der jede Zeile in
   die Breite passt (höchstens data-max). */
const fit = () => document.querySelectorAll('.fit').forEach(el => {
  const zeilen = [...el.querySelectorAll('.z')], max = +el.dataset.max;
  const passt = px => { el.style.fontSize = px + 'px'; return zeilen.every(z => z.scrollWidth <= el.clientWidth); };
  if (passt(max)) return;
  let lo = 30, hi = max;
  while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (passt(mid)) lo = mid; else hi = mid; }
  passt(lo);
});

const check = (fmt, W, H) => new Function(`
  const out = [];
  document.querySelectorAll('.in').forEach(el => { if (el.scrollHeight > el.clientHeight + 1) out.push('Inhalt zu hoch (' + el.scrollHeight + ' > ' + el.clientHeight + ')'); });
  document.querySelectorAll('.txt').forEach(el => { const r = el.getBoundingClientRect(), t = el.textContent.trim().replace(/\\s+/g,' ').slice(0, 28);
    if (r.left < 30 || r.right > ${W} - 30 || r.top < 30 || r.bottom > ${H} - 30) out.push('zu nah am Rand: ' + t);
    ${fmt === 'story' ? "if (r.top < 270 || r.bottom > 1540) out.push('außerhalb der Story-Safe-Zone: ' + t);" : ''} });
  document.querySelectorAll('.cta,.tk b,.bk b,.bon .zeile,.hammer .z').forEach(el => { if (el.scrollWidth > el.clientWidth + 1) out.push('Text abgeschnitten: ' + el.textContent.trim().replace(/\\s+/g,' ').slice(0, 28)); });
  return out;`);

const browser = await chromium.launch();
const p = await (await browser.newContext({ deviceScaleFactor: 1 })).newPage();
const fehler = [], dateien = [];
for (const [sk, s] of Object.entries(STELLEN)) {
  for (const [mk, nr] of MOTIVE) {
    for (const [fmt, [w, h]] of Object.entries(FORMATE)) {
      const src = s.foto[mk];
      const inner = mk === 'alles' ? LAYOUT.alles[fmt](s, src) : LAYOUT.hammer[fmt](s, HAMMER[mk], src);
      await p.setViewportSize({ width: w, height: h });
      await p.setContent(html(w, h, inner), { waitUntil: 'load' });
      await p.evaluate(() => document.fonts.ready);
      await p.evaluate(fit);
      await p.waitForTimeout(100);
      const probleme = await p.evaluate(check(fmt, w, h));
      probleme.forEach(x => fehler.push(`${sk}-${mk}-${fmt}: ${x}`));
      const datei = `${sk}-${mk}-${fmt}.png`;
      await p.locator('.c').screenshot({ path: join(OUT, datei) });
      dateien.push({ datei, s, nr, fmt });
      console.log(`${probleme.length ? '✗' : '✓'} creatives/fachkraefte-kompass/${datei}  ${w}×${h}`);
    }
  }
}
await browser.close();
if (fehler.length) { console.error('\nFEHLER:\n- ' + fehler.join('\n- ')); process.exit(1); }

/* ---------- Download-Paket ---------- */
const DL = join(HERE, 'download');
rmSync(DL, { recursive: true, force: true });
for (const d of dateien) {
  const ordner = join(DL, FMT_ORDNER[d.fmt]);
  mkdirSync(ordner, { recursive: true });
  copyFileSync(join(OUT, d.datei), join(ordner, `Banzhaf_${d.s.name}_${d.nr}_${FMT_ORDNER[d.fmt]}.png`));
}
const ZIP = join(HERE, 'Banzhaf-Meta-Creatives.zip');
rmSync(ZIP, { force: true });
execFileSync('zip', ['-r', '-q', '-X', ZIP, 'Story_1080x1920', 'Post_1080x1350', 'Quer_1910x1000'], { cwd: DL });
console.log(`\nAlle ${dateien.length} Creatives geprüft: nichts läuft über, Story-Text in der Safe Zone.`);
console.log('Download: creatives/download/ und creatives/Banzhaf-Meta-Creatives.zip');
