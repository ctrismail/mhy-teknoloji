// Generates the static site: Turkish pages in /site, English pages in /site/en. Run: node src/build.mjs
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { langs, contact, brands, formEndpoint, seo } from './content.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'site');
const SITE = 'https://mhyteknoloji.com/';

// Remove previously generated pages so renamed pages do not linger.
for (const dir of [root, join(root, 'en')]) {
  try { readdirSync(dir).filter((f) => f.endsWith('.html')).forEach((f) => rmSync(join(dir, f))); } catch { /* first build */ }
}
mkdirSync(join(root, 'en'), { recursive: true });

const arrow = '<svg class="arr" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" stroke-width="1.7"/></svg>';
const check = '<svg class="chk" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10.5l4 4 8-9" stroke="currentColor" stroke-width="1.8"/></svg>';
const chev = '<svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';
const orbit = '<svg class="orbit" viewBox="0 0 1200 400" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="og" x1="0" x2="1"><stop offset="0" stop-color="#1F8FFF" stop-opacity="0"/><stop offset=".55" stop-color="#3FA9FF"/><stop offset="1" stop-color="#9FD6FF" stop-opacity=".2"/></linearGradient></defs><path pathLength="1" d="M-40 330C260 410 900 300 1240 40" fill="none" stroke="url(#og)" stroke-width="2.5"/></svg>';

const pic = (b, name, alt, { cls = '', eager = false, sizes = '100vw' } = {}) => `<picture class="${cls}"><source type="image/webp" srcset="${b}assets/photos/${name}-sm.webp 960w, ${b}assets/photos/${name}.webp 1920w" sizes="${sizes}"><img src="${b}assets/photos/${name}.jpg" srcset="${b}assets/photos/${name}-sm.jpg 960w, ${b}assets/photos/${name}.jpg 1920w" sizes="${sizes}" alt="${alt}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></picture>`;
const kicker = (t) => `<p class="kicker" data-rv>${t}</p>`;

const pages = [];

function render(L) {
  const b = L.lang === 'tr' ? '' : '../';
  const svc = Object.fromEntries(L.services.map((s) => [s.slug, s]));
  const ph = (v) => v.startsWith('[') ? `<span class="ph">${v}</span>` : /^[^\s@]+@[^\s@]+$/.test(v) ? `<a href="mailto:${v}">${v}</a>` : /^[+0-9 ]{10,}$/.test(v) ? `<a href="tel:+90${v.replace(/\D/g, '').replace(/^(90|0)/, '')}">${v}</a>` : v;
  const c = contact[L.lang];
  const { ui } = L;
  const ld = (file, title, desc, pageUrl) => {
    const home = `${SITE}${L.lang === 'tr' ? '' : 'en/'}`;
    const s = svc[file.replace('.html', '')];
    const crumbs = [[ui.home, home]];
    if (s) crumbs.push([ui.services, `${home}hizmetlerimiz.html`]);
    if (file !== 'index.html') crumbs.push([title, pageUrl]);
    const graph = [
      { '@type': 'ProfessionalService', '@id': `${SITE}#org`, name: 'MHY Teknoloji', url: SITE, logo: `${SITE}assets/img/icon-512.png`, image: `${SITE}assets/img/og.jpg`,
        telephone: '+905424116867', email: c.email, address: { '@type': 'PostalAddress', addressLocality: 'Gaziantep', addressCountry: 'TR' },
        areaServed: [{ '@type': 'City', name: 'Gaziantep' }, { '@type': 'Country', name: 'Türkiye' }],
        openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '18:00' }],
        knowsAbout: L.services.map((x) => x.nav) },
      { '@type': 'WebSite', '@id': `${SITE}#website`, url: SITE, name: 'MHY Teknoloji', inLanguage: ['tr-TR', 'en'], publisher: { '@id': `${SITE}#org` } },
      { '@type': 'WebPage', '@id': `${pageUrl}#page`, url: pageUrl, name: title, description: desc, inLanguage: L.lang === 'tr' ? 'tr-TR' : 'en', isPartOf: { '@id': `${SITE}#website` }, about: { '@id': `${SITE}#org` } },
    ];
    if (crumbs.length > 1) graph.push({ '@type': 'BreadcrumbList', itemListElement: crumbs.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) });
    if (s) graph.push({ '@type': 'Service', name: s.nav, description: s.short, serviceType: s.nav, provider: { '@id': `${SITE}#org` }, areaServed: { '@type': 'Country', name: 'Türkiye' }, url: pageUrl });
    return { '@context': 'https://schema.org', '@graph': graph };
  };

  const header = (cur, file) => `
<a class="skip" href="#icerik">${ui.skip}</a>
<header class="hd" data-hd>
  <div class="wrap hd-in">
    <a class="brand" href="index.html" aria-label="MHY Teknoloji">
      <img src="${b}assets/img/logo-mark.png" width="520" height="200" alt="">
      <span>MHY <b>TEKNOLOJİ</b></span>
    </a>
    <button class="burger" data-burger aria-expanded="false" aria-controls="menu"><span></span><span></span><span class="sr" data-open="${ui.menuOpen}" data-close="${ui.menuClose}">${ui.menuOpen}</span></button>
    <nav id="menu" class="nav" aria-label="${ui.services}">
      <a href="index.html" ${cur === 'index' ? 'aria-current="page"' : ''}>${ui.home}</a>
      <a href="hakkimizda.html" ${cur === 'about' ? 'aria-current="page"' : ''}>${ui.about}</a>
      <div class="dd" data-dd>
        <button aria-expanded="false" aria-controls="dd-panel" ${cur === 'services' ? 'data-current' : ''}>${ui.services}${chev}</button>
        <div class="dd-panel" id="dd-panel">
          <div class="wrap dd-in">
            <ul>${L.services.map((s) => `<li><a href="${s.slug}.html"><span>${s.nav}</span><small>${s.short}</small></a></li>`).join('')}</ul>
            <a class="dd-all" href="hizmetlerimiz.html">${ui.allServices}${arrow}</a>
          </div>
        </div>
      </div>
      <a href="iletisim.html" ${cur === 'contact' ? 'aria-current="page"' : ''}>${ui.contact}</a>
      <a class="lang" href="${L.lang === 'tr' ? 'en/' : '../'}${file}" hreflang="${L.other}" lang="${L.other}" aria-label="${ui.langSwitch}"><span class="on">${L.label}</span><span>${L.otherLabel}</span></a>
      <a class="btn btn-sm" href="iletisim.html#form">${ui.quote}</a>
    </nav>
  </div>
</header>`;

  const footer = `
<footer class="ft">
  <div class="wrap ft-grid">
    <div class="ft-brand"><img src="${b}assets/img/logo-full.png" width="900" height="421" alt="MHY Teknoloji" loading="lazy"><p>${ui.footerTag}</p></div>
    <div><h2>${ui.services}</h2>${L.services.map((s) => `<a href="${s.slug}.html">${s.nav}</a>`).join('')}</div>
    <div><h2>${ui.corporate}</h2><a href="hakkimizda.html">${ui.about}</a><a href="hizmetlerimiz.html">${ui.services}</a><a href="iletisim.html">${ui.contact}</a><a href="kvkk.html">${ui.kvkk}</a><a href="gizlilik.html">${ui.privacy}</a></div>
    <div><h2>${ui.contact}</h2><p>${ph(c.phone)}</p><p>${ph(c.email)}</p><p>${ph(c.address)}</p></div>
  </div>
  <div class="wrap ft-end"><span>© 2026 MHY Teknoloji. ${ui.rights}</span><a href="${L.lang === 'tr' ? 'en/' : '../'}index.html" lang="${L.other}">${ui.langSwitch}</a></div>
</footer>`;

  const page = ({ file, title, desc, cur, body, noindex = false }) => {
    const [st, sd] = seo[L.lang][file] || [`${title} | MHY Teknoloji`, desc];
    const url = (lang) => `${SITE}${lang === 'tr' ? '' : 'en/'}${file === 'index.html' ? '' : file}`;
    writeFileSync(join(root, L.lang === 'tr' ? '' : 'en', file), `<!doctype html>
<html lang="${L.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${st}</title>
<meta name="description" content="${sd}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url(L.lang)}">
<link rel="alternate" hreflang="tr" href="${url('tr')}">
<link rel="alternate" hreflang="en" href="${url('en')}">
<link rel="alternate" hreflang="x-default" href="${url('tr')}">`}
<meta name="theme-color" content="#081120">
<meta property="og:site_name" content="MHY Teknoloji">
<meta property="og:title" content="${st}">
<meta property="og:description" content="${sd}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url(L.lang)}">
<meta property="og:locale" content="${L.locale}">
<meta property="og:image" content="${SITE}assets/img/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="MHY Teknoloji">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(ld(file, title, sd, url(L.lang)))}</script>
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="${b}assets/img/favicon.png" type="image/png" sizes="32x32">
<link rel="manifest" href="/site.webmanifest">
<link rel="apple-touch-icon" href="${b}assets/img/apple-touch-icon.png">
<link rel="preload" href="${b}assets/fonts/archivo-latin-wdth-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${b}assets/site.css">
<script>(function(d){d.classList.add('js');try{var p=location.pathname;if((p.slice(-1)==='/'||p.slice(-10)==='index.html')&&!sessionStorage.getItem('mhy-intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('intro-pending')}catch(e){}})(document.documentElement)</script>
</head>
<body data-lang="${L.lang}">${header(cur, file)}
<main id="icerik">${body}</main>${footer}
<script src="${b}assets/site.js" defer></script>
</body>
</html>
`);
    pages.push({ lang: L.lang, file, noindex });
  };

  const pageHero = (img, alt, crumb, h1, lead) => `
<section class="phero">
  ${pic(b, img, alt, { cls: 'bg', eager: true })}
  <div class="shade" aria-hidden="true"></div>${orbit}
  <div class="wrap phero-in">
    <p class="crumb" data-rv><a href="index.html">${ui.home}</a><span aria-hidden="true">/</span>${crumb}</p>
    <h1 data-split>${h1}</h1>
    ${lead ? `<p class="lead" data-rv>${lead}</p>` : ''}
  </div>
</section>`;

  const card = (s, i, sizes) => `<li data-rv style="--d:${i % 3}"><a class="card" href="${s.slug}.html">${pic(b, s.img, s.alt, { cls: 'card-img', sizes })}<div class="card-body"><h3>${s.nav}</h3><p>${s.short}</p><span class="more">${ui.more}${arrow}</span></div></a></li>`;

  const integrationDiagram = () => {
    const n = L.integration.nodes;
    const pts = n.map((_, i) => { const a = (-90 + i * 60) * Math.PI / 180; return [300 + Math.cos(a) * 210, 230 + Math.sin(a) * 170]; });
    return `<div class="int-d" data-rv><svg viewBox="0 0 600 460" role="img" aria-label="${n.join(', ')}">
      <ellipse class="ring" cx="300" cy="230" rx="210" ry="170"/>
      <ellipse class="ring r2" cx="300" cy="230" rx="140" ry="112"/>
      ${pts.map(([x, y], i) => `<path class="link" d="M300 230L${x.toFixed(1)} ${y.toFixed(1)}"/><path class="pulse" style="animation-delay:-${(i * 0.47).toFixed(2)}s" pathLength="1" d="M${x.toFixed(1)} ${y.toFixed(1)}L300 230"/>`).join('')}
      ${pts.map(([x, y], i) => `<g class="node" style="--i:${i}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9"/><text x="${x.toFixed(1)}" y="${(y + (y > 230 ? 34 : -22)).toFixed(1)}">${n[i]}</text></g>`).join('')}
      <circle class="core-glow" cx="300" cy="230" r="70"/><circle class="core" cx="300" cy="230" r="54"/>
    </svg><img class="core-logo" src="${b}assets/img/logo-mark.png" alt=""></div>`;
  };

  const steps = `<ol class="steps">${L.steps.map(([t, d], i) => `<li data-rv style="--d:${i}"><span class="num">0${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>`;

  const ctaBand = `
<section class="cta">
  ${pic(b, 'datahall', '', { cls: 'bg' })}<div class="shade" aria-hidden="true"></div>
  <div class="wrap cta-in"><div><h2 data-rv>${ui.ctaTitle}</h2><p data-rv>${ui.ctaText}</p></div><a class="btn" data-rv href="iletisim.html#form">${ui.ctaBtn}${arrow}</a></div>
</section>`;

  const form = (selected) => {
    const f = L.form;
    return `
<form class="form" data-form novalidate data-msg-required="${f.required}" data-msg-email="${f.invalidEmail}" data-msg-consent="${f.consentErr}" data-msg-ok="${f.ok}" data-msg-sending="${f.sending}" data-msg-sent="${f.sent}" data-msg-fail="${f.fail}"${formEndpoint ? ` data-endpoint="${formEndpoint}"` : ''}>
  <input type="hidden" name="_subject" value="${f.subject}"><input type="hidden" name="_template" value="table"><input type="hidden" name="_captcha" value="false"><input type="text" name="_honey" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
  <div class="fld"><label for="ad">${f.name} <em>*</em></label><input id="ad" name="ad" required autocomplete="name"><small class="err"></small></div>
  <div class="fld"><label for="firma">${f.company} <em>*</em></label><input id="firma" name="firma" required autocomplete="organization"><small class="err"></small></div>
  <div class="fld"><label for="eposta">${f.email} <em>*</em></label><input id="eposta" name="eposta" type="email" required autocomplete="email"><small class="err"></small></div>
  <div class="fld"><label for="tel">${f.phone}</label><input id="tel" name="tel" type="tel" autocomplete="tel"></div>
  <div class="fld full"><label for="hizmet">${f.service}</label><select id="hizmet" name="hizmet">${L.services.map((s) => `<option${s.slug === selected ? ' selected' : ''}>${s.nav}</option>`).join('')}<option>${f.other}</option></select></div>
  <div class="fld full"><label for="mesaj">${f.message}</label><textarea id="mesaj" name="mesaj" rows="5" placeholder="${f.messagePh}"></textarea></div>
  <div class="fld full"><label class="consent"><input type="checkbox" name="kvkk" required><span>${f.consent('kvkk.html')} <em>*</em></span></label><small class="err"></small></div>
  <div class="full form-end"><button class="btn" type="submit">${f.submit}${arrow}</button><p class="status" role="status" data-status></p></div>
</form>`;
  };

  // ---------- Home ----------
  const H = L.home;
  page({
    file: 'index.html', cur: 'index', title: H.title, desc: H.desc, body: `
<section class="hero">
  ${pic(b, 'hero', '', { cls: 'bg zoom', eager: true })}
  <div class="shade" aria-hidden="true"></div>${orbit}
  <div class="wrap hero-in">
    <p class="kicker" data-rv>${H.eyebrow}</p>
    <h1 data-split>${H.h1}</h1>
    <p class="lead" data-rv>${H.lead}</p>
    <div class="acts" data-rv><a class="btn" href="hizmetlerimiz.html">${H.btn1}${arrow}</a><a class="btn ghost" href="iletisim.html#form">${H.btn2}</a></div>
    <ul class="pillars" data-rv>${H.pillars.map((p) => `<li>${p}</li>`).join('')}</ul>
  </div>
</section>

<section class="sec light mission">
  <div class="wrap mission-in">
    <h2 data-rv>${H.missionTitle}</h2>
    <p class="lead" data-rv>${H.mission}</p>
  </div>
</section>

<section class="sec" id="hizmetler">
  <div class="wrap">
    <div class="sec-h split">${kicker(H.servicesKicker)}<h2 data-rv>${H.servicesTitle}</h2><p class="muted" data-rv>${H.servicesText}</p></div>
    <ul class="cards">${L.services.map((s, i) => card(s, i, '(min-width: 64rem) 33vw, (min-width: 40rem) 50vw, 100vw')).join('')}</ul>
  </div>
</section>

<section class="sec deep">
  <div class="wrap int">
    <div>${kicker(H.intKicker)}<h2 data-rv>${H.intTitle}</h2><p class="lead" data-rv>${L.integration.p1}</p><p class="muted" data-rv>${L.integration.p2}</p><a class="tlink" data-rv href="sistem-entegrasyonu.html">${ui.more}${arrow}</a></div>
    ${integrationDiagram()}
  </div>
</section>

<section class="sec light">
  <div class="wrap">
    <div class="sec-h">${kicker(H.stepsKicker)}<h2 data-rv>${H.stepsTitle}</h2></div>
    ${steps}
  </div>
</section>

<section class="sec about-band">
  <div class="wrap about-in">
    <div class="about-img" data-rv>${pic(b, 'about', L.lang === 'tr' ? 'Işıklı veri merkezi koridoru ve sunucu sıraları' : 'Lit data center corridor with server rows', { sizes: '(min-width: 64rem) 45vw, 100vw' })}</div>
    <div>${kicker(ui.about)}<h2 data-rv>${L.about.h1}</h2><p class="lead" data-rv>${L.about.lead}</p><p class="muted" data-rv>${L.about.homeShort}</p><a class="tlink" data-rv href="hakkimizda.html">${ui.about}${arrow}</a></div>
  </div>
</section>

<section class="brands light">
  <div class="wrap brands-in">
    <div>${kicker(H.brandsKicker)}<h2 data-rv>${H.brandsTitle}</h2><p class="muted" data-rv>${H.brandsText}</p></div>
    <ul class="blist" data-rv>${brands.map((x) => `<li>${x}</li>`).join('')}<li class="bmore">${H.brandsMore}</li></ul>
  </div>
</section>
${ctaBand}` });

  // ---------- Services overview ----------
  const SP = L.servicesPage;
  page({
    file: 'hizmetlerimiz.html', cur: 'services', title: SP.title, desc: SP.desc, body: pageHero('datahall', '', SP.title, SP.h1, SP.lead) + `
<section class="sec"><div class="wrap">
  ${L.services.map((s, i) => `<article class="row${i % 2 ? ' flip' : ''}" data-rv>
    <a class="row-img" href="${s.slug}.html" tabindex="-1" aria-hidden="true">${pic(b, s.img, '', { sizes: '(min-width: 64rem) 50vw, 100vw' })}</a>
    <div class="row-body"><span class="num">0${i + 1}</span><h2><a href="${s.slug}.html">${s.nav}</a></h2><p class="muted">${Array.isArray(s.intro) ? s.intro[0] : L.integration.p1}</p>
      <ul class="taglist">${(s.subs || s.groups.map((g) => g.t)).map((x) => `<li>${x}</li>`).join('')}</ul>
      <a class="tlink" href="${s.slug}.html">${ui.more}${arrow}</a></div>
  </article>`).join('')}
</div></section>${ctaBand}` });

  // ---------- Service pages ----------
  L.services.forEach((s) => {
    const intro = s.intro === 'integration' ? [L.integration.p1, L.integration.p2] : s.intro;
    const groups = s.groups ? `
<section class="sec"><div class="wrap">
  <div class="sec-h">${kicker(ui.scopeTitle)}<h2 data-rv>${s.nav}</h2></div>
  <div class="groups">${s.groups.map((g, i) => `<article class="group" id="${g.id}" data-rv style="--d:${i}">${pic(b, g.img, g.alt, { cls: 'group-img', sizes: '(min-width: 64rem) 33vw, 100vw' })}<div class="group-body"><h3>${g.t}</h3><p class="muted">${g.d}</p><ul class="ticks">${g.items.map((x) => `<li>${check}${x}</li>`).join('')}</ul></div></article>`).join('')}</div>
</div></section>` : `
<section class="sec"><div class="wrap scope">
  <div>${kicker(ui.scopeTitle)}<h2 data-rv>${s.nav}</h2></div>
  <ul class="scope-list">${s.subs.map((x, i) => `<li data-rv style="--d:${i % 4}"><span class="num">${String(i + 1).padStart(2, '0')}</span>${x}</li>`).join('')}</ul>
</div></section>`;
    const feature = s.feature ? `
<section class="feature">${pic(b, s.feature.img, s.feature.alt, { cls: 'bg' })}<div class="shade side" aria-hidden="true"></div>
  <div class="wrap feature-in"><h2 data-rv>${s.feature.title}</h2><p class="lead" data-rv>${s.feature.text}</p></div>
</section>` : '';
    const intDiagram = s.slug === 'sistem-entegrasyonu' ? `<section class="sec deep"><div class="wrap int"><div>${kicker(L.home.intKicker)}<h2 data-rv>${L.home.intTitle}</h2>${steps.replace('class="steps"', 'class="steps compact"')}</div>${integrationDiagram()}</div></section>` : '';
    page({
      file: `${s.slug}.html`, cur: 'services', title: s.nav, desc: s.short, body: pageHero(s.img, s.alt, `<a href="hizmetlerimiz.html">${ui.services}</a><span aria-hidden="true">/</span>${s.nav}`, s.h1, '') + `
<section class="sec light">
  <div class="wrap intro">
    <div><p class="lead strong" data-rv>${intro[0]}</p><p class="muted" data-rv>${intro[1]}</p></div>
    <div class="needs" data-rv><h2>${ui.needTitle}</h2><ul>${s.needs.map((x) => `<li>${check}<span>${x}</span></li>`).join('')}</ul></div>
  </div>
</section>${groups}${feature}${intDiagram}
<section class="sec related"><div class="wrap">
  <div class="sec-h split">${kicker(ui.relatedTitle)}<h2 data-rv>${ui.relatedTitle}</h2><p class="muted" data-rv>${ui.relatedText}</p></div>
  <ul class="cards">${s.related.map((r, i) => card(svc[r], i, '(min-width: 64rem) 33vw, (min-width: 40rem) 50vw, 100vw')).join('')}</ul>
</div></section>
<section class="sec quote" id="teklif"><div class="wrap split2">
  <div>${kicker(ui.quote)}<h2 data-rv>${ui.ctaTitle}</h2><p class="muted" data-rv>${ui.ctaText}</p></div>
  <div data-rv>${form(s.slug)}</div>
</div></section>` });
  });

  // ---------- About ----------
  const A = L.about;
  page({
    file: 'hakkimizda.html', cur: 'about', title: A.title, desc: A.desc, body: pageHero('about', '', A.title, A.h1, A.lead) + `
<section class="sec light"><div class="wrap intro">
  <div>${A.body.map((p, i) => `<p class="${i ? 'muted' : 'lead strong'}" data-rv>${p}</p>`).join('')}</div>
  <blockquote class="goal" data-rv><p class="kicker">${A.goalKicker}</p><p>${A.goal}</p></blockquote>
</div></section>
<section class="sec deep"><div class="wrap">
  <div class="sec-h">${kicker(L.home.stepsKicker)}<h2 data-rv>${L.home.stepsTitle}</h2></div>${steps}
</div></section>
<section class="sec"><div class="wrap">
  <div class="sec-h">${kicker(A.areasKicker)}<h2 data-rv>${L.home.servicesTitle}</h2></div>
  <ul class="cards">${L.services.map((s, i) => card(s, i, '(min-width: 64rem) 33vw, (min-width: 40rem) 50vw, 100vw')).join('')}</ul>
</div></section>${ctaBand}` });

  // ---------- Contact ----------
  const C = L.contactPage;
  page({
    file: 'iletisim.html', cur: 'contact', title: C.title, desc: C.desc, body: pageHero('contact', '', C.title, C.h1, C.lead) + `
<section class="sec quote" id="form"><div class="wrap split2">
  <div class="cinfo"><h2>${C.infoTitle}</h2><dl><dt>${ui.phone}</dt><dd>${ph(c.phone)}</dd><dt>${ui.email}</dt><dd>${ph(c.email)}</dd><dt>${ui.address}</dt><dd>${ph(c.address)}</dd><dt>${ui.hours}</dt><dd>${ph(c.hours)}</dd></dl></div>
  <div><h2 class="form-title">${L.form.title}</h2>${form('')}</div>
</div></section>` });

  // ---------- 404 ----------
  if (L.lang === 'tr') page({ file: '404.html', title: 'Sayfa bulunamadı', desc: 'Aradığınız sayfa bulunamadı.', cur: '', noindex: true, body: pageHero('legal', '', 'Sayfa bulunamadı', 'Sayfa bulunamadı.', 'Aradığınız sayfa taşınmış veya kaldırılmış olabilir. / The page you are looking for may have moved or been removed.') + `
<section class="sec light"><div class="wrap prose"><p><a class="btn" href="index.html">${ui.home}${arrow}</a> <a class="btn" href="en/index.html">Home${arrow}</a></p></div></section>` });

  // ---------- Legal ----------
  const fill = (t) => t.replace(/\{(email|phone|address)\}/g, (_, k) => ph(c[k]));
  [['kvkk.html', ui.kvkk, L.legal.kvkk], ['gizlilik.html', ui.privacy, L.legal.privacy]].forEach(([file, title, doc]) => page({
    file, title, cur: '', desc: `MHY Teknoloji ${title}`, body: pageHero('legal', '', title, title, doc.lead) + `
<section class="sec light"><div class="wrap prose legal"><p class="updated">${L.legal.updated}</p>${doc.sections.map((x) => `<h2>${x.h}</h2>${(x.p || []).map((p) => `<p>${fill(p)}</p>`).join('')}${x.list ? `<ul>${x.list.map((li) => `<li>${check}${li}</li>`).join('')}</ul>` : ''}`).join('')}</div></section>` }));
}

Object.values(langs).forEach(render);

// Cache busting: GitHub Pages caches files for 10 minutes, so every asset URL
// carries a content hash. Changed files get a new URL and are fetched fresh.
const hashes = new Map();
const hashOf = (rel) => {
  if (!hashes.has(rel)) hashes.set(rel, createHash('md5').update(readFileSync(join(root, rel))).digest('hex').slice(0, 8));
  return hashes.get(rel);
};
for (const dir of ['', 'en']) {
  for (const f of readdirSync(join(root, dir)).filter((x) => x.endsWith('.html'))) {
    const file = join(root, dir, f);
    const html = readFileSync(file, 'utf8').replace(/((?:\.\.\/)?)(assets\/[\w./-]+\.(?:css|js|jpg|webp|png))(?=[\s"])/g, (m, up, rel) => `${up}${rel}?v=${hashOf(rel)}`);
    writeFileSync(file, html);
  }
}
// GitHub Pages serves 404.html at any missing URL, also under /en/, so its links must be root-relative.
{
  const p = join(root, '404.html');
  writeFileSync(p, readFileSync(p, 'utf8').replace(/(href|src)="(?!https?:|\/|#|mailto:|tel:)([^"]+)"/g, '$1="/$2"').replace('href="/en/404.html"', 'href="/en/"').replace(/([\s"])(assets\/[^\s",]+)/g, (m, pre, rel) => pre + '/' + rel).replace(/"\/\/assets/g, '"/assets'));
}

// Sitemap with language alternates, and robots.txt pointing at it.
const today = new Date().toISOString().slice(0, 10);
const loc = (lang, file) => `${SITE}${lang === 'tr' ? '' : 'en/'}${file === 'index.html' ? '' : file}`;
const prio = (file) => file === 'index.html' ? '1.0' : ['kvkk.html', 'gizlilik.html'].includes(file) ? '0.3' : file === 'iletisim.html' || file === 'hizmetlerimiz.html' ? '0.9' : '0.8';
const urls = pages.filter((p) => !p.noindex).map(({ lang, file }) => `  <url>
    <loc>${loc(lang, file)}</loc>
    <lastmod>${today}</lastmod>
    <priority>${prio(file)}</priority>
    <xhtml:link rel="alternate" hreflang="tr" href="${loc('tr', file)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${loc('en', file)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${loc('tr', file)}"/>
  </url>`).join('\n');
writeFileSync(join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`);
writeFileSync(join(root, 'robots.txt'), `User-agent: *
Allow: /

Sitemap: ${SITE}sitemap.xml
`);
console.log('Build tamam: TR + EN');
