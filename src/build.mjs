// Generates the static pages into /site. Run: node src/build.mjs
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { contact, services, infra, steps, brandsHome, brandsAll } from './content.mjs';
import { diagrams } from './diagrams.mjs';

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'site');
const arrow = '<svg class="arr" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" stroke-width="1.6"/></svg>';
const logo = '<svg class="logo" viewBox="0 0 200 76" aria-hidden="true"><path class="lg" d="M2 54V6h10l18 20L48 6h10v48H47V22L30 41 13 22v32zM66 6h11v20h22V6h11v48H99V36H77v18H66zM116 6h13l14 18v30h-6V33z"/><path class="lb" d="M157 6h13l-21 27v21h-6V24z"/><path class="lo" pathLength="1" d="M2 68c78 6 166 2 192-56"/></svg>';
const ph = (v) => `<span class="ph">${v}</span>`;
const tag = (n, t) => `<p class="utag"><b>U${String(n).padStart(2, '0')}</b>${t}</p>`;

const header = (cur) => `
<a class="skip" href="#icerik">İçeriğe geç</a>
<header class="hd" data-hd>
  <div class="wrap hd-in">
    <a class="brand" href="index.html" aria-label="MHY Teknoloji ana sayfa">${logo}<span>Teknoloji</span></a>
    <button class="burger" data-burger aria-expanded="false" aria-controls="menu"><span></span><span></span><span class="sr">Menüyü aç</span></button>
    <nav id="menu" class="nav" aria-label="Ana menü">
      <a href="index.html" ${cur === 'index' ? 'aria-current="page"' : ''}>Ana Sayfa</a>
      <a href="hakkimizda.html" ${cur === 'hakkimizda' ? 'aria-current="page"' : ''}>Hakkımızda</a>
      <div class="has-mega" data-mega>
        <button aria-expanded="false" aria-controls="mega" ${cur === 'hizmet' ? 'data-current' : ''}>Hizmetlerimiz<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg></button>
        <div class="mega" id="mega">
          <div class="wrap mega-in">
            <div><p class="mh">Ana hizmetler</p>${services.map((s) => `<a href="${s.slug}.html"><i>${s.code}</i>${s.nav}</a>`).join('')}</div>
            <div><p class="mh">Server ve Altyapı Çözümleri</p>${infra.map((s) => `<a href="${s.slug}.html"><i>·</i>${s.nav}</a>`).join('')}</div>
            <a class="mega-cta" href="hizmetlerimiz.html"><span>Tüm hizmetleri tek ekranda görün</span>${arrow}</a>
          </div>
        </div>
      </div>
      <a href="is-ortaklarimiz.html" ${cur === 'ortak' ? 'aria-current="page"' : ''}>İş Ortaklarımız</a>
      <a href="iletisim.html" ${cur === 'iletisim' ? 'aria-current="page"' : ''}>İletişim</a>
      <a class="btn btn-sm" href="iletisim.html#form">Teklif Al</a>
    </nav>
  </div>
</header>`;

const footer = `
<footer class="ft">
  <div class="wrap ft-grid">
    <div class="ft-brand"><a class="brand" href="index.html" aria-label="MHY Teknoloji ana sayfa">${logo}<span>Teknoloji</span></a><p>Teknolojide güvenilir çözüm ortağınız.</p></div>
    <div><h2>Hizmetler</h2>${services.map((s) => `<a href="${s.slug}.html">${s.nav}</a>`).join('')}</div>
    <div><h2>Altyapı</h2>${infra.map((s) => `<a href="${s.slug}.html">${s.nav}</a>`).join('')}</div>
    <div><h2>Kurumsal</h2><a href="hakkimizda.html">Hakkımızda</a><a href="is-ortaklarimiz.html">İş Ortaklarımız</a><a href="iletisim.html">İletişim</a></div>
    <div><h2>İletişim</h2><p>${ph(contact.phone)}</p><p>${ph(contact.email)}</p><p>${ph(contact.address)}</p></div>
  </div>
  <div class="wrap ft-end"><span>© 2026 MHY Teknoloji</span><span><a href="kvkk.html">KVKK Aydınlatma Metni</a><a href="gizlilik.html">Gizlilik Politikası</a></span></div>
</footer>
<div class="rail" data-rail aria-hidden="true"></div>`;

const layout = ({ file, title, desc, cur, body }) => writeFileSync(join(out, file), `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | MHY Teknoloji</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#080C14">
<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
<link rel="preload" href="assets/fonts/archivo-latin-wdth-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/site.css">
<script>document.documentElement.classList.add('js')</script>
</head>
<body>${header(cur)}
<main id="icerik">${body}</main>${footer}
<script src="assets/site.js" defer></script>
</body>
</html>
`);

// ---------- Forms ----------
const opts = (a, sel) => a.map((o) => `<option${o === sel ? ' selected' : ''}>${o}</option>`).join('');
const chips = (name, a) => `<div class="chips">${a.map((c) => `<label><input type="checkbox" name="${name}" value="${c}"><span>${c}</span></label>`).join('')}</div>`;
const slider = (n, label, min, max, step, val, unit) => `<div class="fld"><label for="${n}">${label}<output data-for="${n}">${val} ${unit}</output></label><input type="range" id="${n}" name="${n}" min="${min}" max="${max}" step="${step}" value="${val}" data-unit="${unit}"></div>`;
const extras = {
  hardware: `<fieldset class="fld full"><legend>Ürün grupları</legend>${chips('urun', ['Rack Sunucu', 'Tower Sunucu', 'GPU Sunucu', 'Depolama', 'Network', 'Bilgisayar ve Çevre Birimleri'])}</fieldset><div class="fld"><label for="adet">Tahmini adet</label><input id="adet" name="adet" type="number" min="1" inputmode="numeric" placeholder="Örn. 10"></div>`,
  cloud: `<div class="cfg full">${slider('vcpu', 'vCPU', 2, 128, 2, 8, 'çekirdek')}${slider('ram', 'RAM', 4, 512, 4, 32, 'GB')}${slider('disk', 'SSD / NVMe', 100, 10000, 100, 500, 'GB')}${slider('yedek', 'Yedekleme', 0, 10000, 100, 500, 'GB')}</div><div class="fld"><label for="os">İşletim sistemi</label><select id="os" name="os">${opts(['Linux', 'Windows Server', 'Henüz karar vermedim'])}</select></div>`,
  colocation: `<div class="fld full colo"><label for="u">Kabin alanı<output data-for="u">4 U</output></label><input type="range" id="u" name="u" min="1" max="42" value="4" data-unit="U" data-ubar><div class="ubar" data-ubar-view aria-hidden="true"></div></div><div class="fld"><label for="guc">Tahmini enerji</label><select id="guc" name="guc">${opts(['Bilmiyorum', '1 kW altı', '1–3 kW', '3–6 kW', '6 kW üzeri'])}</select></div>`,
  software: `<div class="fld"><label for="tur">Proje türü</label><select id="tur" name="tur">${opts(['Kurumsal web uygulaması', 'Entegrasyon', 'Süreç otomasyonu', 'Bakım ve geliştirme', 'Diğer'])}</select></div>`,
  infra: `<fieldset class="fld full"><legend>İlgilendiğiniz çözümler</legend>${chips('altyapi', infra.map((i) => i.nav))}</fieldset>`,
};
const form = (type, select, cta) => `
<form class="form" data-form novalidate>
  ${extras[type] || ''}
  <div class="fld"><label for="ad">Ad Soyad <em>*</em></label><input id="ad" name="ad" required autocomplete="name"><small class="err"></small></div>
  <div class="fld"><label for="firma">Firma Adı <em>*</em></label><input id="firma" name="firma" required autocomplete="organization"><small class="err"></small></div>
  <div class="fld"><label for="eposta">E-posta <em>*</em></label><input id="eposta" name="eposta" type="email" required autocomplete="email"><small class="err"></small></div>
  <div class="fld"><label for="tel">Telefon</label><input id="tel" name="tel" type="tel" autocomplete="tel"></div>
  <div class="fld full"><label for="hizmet">Hizmet Türü</label><select id="hizmet" name="hizmet">${opts(['IT Donanım', 'Cloud', 'Colocation', 'Yazılım', 'Server ve Altyapı', 'Diğer'], select)}</select></div>
  <div class="fld full"><label for="mesaj">Mesajınız</label><textarea id="mesaj" name="mesaj" rows="4"></textarea></div>
  <div class="fld full"><label class="check"><input type="checkbox" name="kvkk" required><span><a href="kvkk.html">KVKK Aydınlatma Metni</a>'ni okudum, talebimin değerlendirilmesi için iletişime geçilmesini kabul ediyorum. <em>*</em></span></label><small class="err"></small></div>
  <div class="full form-end"><button class="btn" type="submit">${cta}${arrow}</button><p class="status" role="status" data-status></p></div>
</form>`;

// ---------- Shared blocks ----------
const pageHero = (crumb, title, lead, dia) => `
<section class="phero">
  <div class="wrap phero-in">
    <div>
      <p class="crumb"><a href="index.html">Ana Sayfa</a> / ${crumb}</p>
      <h1 data-split>${title}</h1>
      <p class="lead" data-rv>${lead}</p>
    </div>
    ${dia ? `<div class="phero-d" data-draw>${diagrams[dia]()}</div>` : ''}
  </div>
</section>`;
const specs = (groups) => `<ol class="specs">${groups.map(([t, d], i) => `<li data-rv style="--d:${i}"><span>${String(i + 1).padStart(2, '0')}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>`;
const quote = (type, select, closing, cta, n = 3) => `
<section class="sec dark" id="teklif">
  <div class="wrap split">
    <div>${tag(n, 'Teklif')}<h2 data-rv>${cta}</h2><p class="lead" data-rv>${closing}</p></div>
    <div data-rv>${form(type, select, 'Talebi Gönder')}</div>
  </div>
</section>`;

// ---------- Home ----------
const rackUnits = services.map((s, i) => `
  <a class="unit${i === 0 ? ' on' : ''}" href="${s.slug}.html" data-unit data-desc="${s.short}">
    <i class="led"></i><b>${s.code}</b><span>${s.nav}</span><span class="vent" aria-hidden="true">${'<u></u>'.repeat(14)}</span>${arrow}
  </a>`).join('');
const blank = '<div class="unit blank" aria-hidden="true"><span class="vent">' + '<u></u>'.repeat(26) + '</span></div>';

const home = `
<section class="hero">
  <div class="hero-grid" aria-hidden="true"></div>
  <div class="wrap hero-in">
    <div class="hero-t">
      <p class="utag" data-rv><b>MHY</b>Teknolojide güvenilir çözüm ortağınız</p>
      <h1 data-split>İşletmenizin Teknoloji Altyapısı İçin Doğru Çözümler.</h1>
      <p class="lead" data-rv>IT donanım tedariki, Cloud ve Colocation hizmetleriyle işletmelerin teknoloji altyapı ihtiyaçlarına yönelik çözümler sunuyoruz.</p>
      <div class="acts" data-rv><a class="btn" href="hizmetlerimiz.html">Hizmetlerimizi Keşfedin${arrow}</a><a class="btn ghost" href="iletisim.html#form">Teklif Alın</a></div>
    </div>
    <div class="rack" data-rack data-rv>
      <div class="rack-top"><span>MHY / ALTYAPI</span><span><i class="led"></i>AKTİF</span></div>
      ${blank}${rackUnits}${blank}
      <p class="rack-read" data-read>${services[0].short}</p>
    </div>
  </div>
</section>

<section class="sec" id="hizmetler">
  <div class="wrap">
    <div class="sec-h">${tag(1, 'Hizmetlerimiz')}<h2 data-rv>Her ihtiyaç için ayrı, net bir çözüm hattı.</h2></div>
    <ul class="lines">
      ${services.map((s, i) => `<li data-rv style="--d:${i}"><a href="${s.slug}.html"><span class="ln">${s.code}</span><h3>${s.nav}</h3><p>${s.short}</p><span class="more">Detaylı Bilgi${arrow}</span></a></li>`).join('')}
    </ul>
  </div>
</section>

<section class="sec soft">
  <div class="wrap">
    <div class="sec-h">${tag(2, 'Server ve Altyapı')}<h2 data-rv>Altyapınızın dört kritik katmanı.</h2></div>
    <div class="tabs" data-tabs>
      <div class="tablist" role="tablist" aria-label="Altyapı çözümleri">
        ${infra.map((s, i) => `<button role="tab" id="t-${i}" aria-controls="p-${i}" aria-selected="${i === 0}" ${i ? 'tabindex="-1"' : ''}>${s.nav}</button>`).join('')}
      </div>
      ${infra.map((s, i) => `<div class="tabp" role="tabpanel" id="p-${i}" aria-labelledby="t-${i}" ${i ? 'hidden' : ''}>
        <div><h3>${s.title}</h3><p>${s.lead.split('. ')[0]}.</p><ul class="ticks">${s.groups.slice(0, 4).map(([t]) => `<li>${t}</li>`).join('')}</ul><a class="tlink" href="${s.slug}.html">Detaylı Bilgi${arrow}</a></div>
        <div class="tabd in">${diagrams[s.diagram]()}</div>
      </div>`).join('')}
    </div>
  </div>
</section>

<section class="sec dark gpu">
  <div class="wrap split mid">
    <div>${tag(3, 'Yüksek Performans')}<h2 data-rv>Yapay zekâ ve yoğun iş yükleri için GPU sunucu altyapısı.</h2><p class="lead" data-rv>Yapay zekâ şirketleri ve yüksek performanslı sunucu ihtiyacı olan işletmeler için doğru GPU, sunucu ve barındırma kurgusunu birlikte belirliyoruz.</p><a class="tlink" data-rv href="it-donanim-tedariki.html">GPU sunucu talebi oluşturun${arrow}</a></div>
    <div class="gpu-d" data-draw>${diagrams.gpu()}</div>
  </div>
</section>

<section class="sec">
  <div class="wrap split">
    <div>${tag(4, 'Hakkımızda')}<h2 data-rv>Teknoloji İhtiyaçlarınızda Güvenilir Çözüm Ortağınız.</h2></div>
    <div><p class="lead dk" data-rv>İşletmelerin değişen teknoloji ihtiyaçlarına yönelik IT donanım, Cloud ve veri merkezi çözümleri sunuyoruz. İhtiyaç analizinden ürün tedarikine kadar süreçleri yöneterek müşterilerimizin doğru teknoloji yatırımlarını gerçekleştirmelerine yardımcı oluyoruz.</p><a class="tlink" data-rv href="hakkimizda.html">Hakkımızda${arrow}</a></div>
  </div>
  <div class="wrap"><ol class="steps">${steps.map(([t, d], i) => `<li data-rv style="--d:${i}"><span>${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol></div>
</section>

<section class="brands soft">
  <div class="wrap brands-h">${tag(5, 'Donanım Markaları')}<div><h2 data-rv>Global Teknoloji Üreticileriyle Donanım Tedariki</h2><p data-rv>Dünyanın önde gelen teknoloji üreticilerinin kurumsal ürün gruplarına yönelik tedarik çözümleri sunuyoruz.</p></div></div>
  <div class="mq"><div class="mq-t">${[0, 1, 2, 3].map((k) => `<div ${k ? 'aria-hidden="true"' : ''}>${brandsHome.map((b) => `<span>${b}</span>`).join('')}</div>`).join('')}</div></div>
</section>

<section class="cta">
  <div class="wrap cta-in"><div><h2 data-rv>İşletmenizin Teknoloji İhtiyacını Birlikte Belirleyelim.</h2><p data-rv>IT donanım, Cloud veya Colocation ihtiyaçlarınız için bizimle iletişime geçin.</p></div><a class="btn light" href="iletisim.html#form">Teklif Talep Edin${arrow}</a></div>
</section>`;

layout({ file: 'index.html', cur: 'index', title: 'Kurumsal Teknoloji Çözümleri', desc: 'MHY Teknoloji; IT donanım tedariki, Cloud, Colocation ve yazılım projeleriyle işletmelerin teknoloji altyapısına çözüm sunar.', body: home });

// ---------- Service pages ----------
services.forEach((s) => layout({
  file: `${s.slug}.html`, cur: 'hizmet', title: s.nav, desc: s.short,
  body: pageHero(`<a href="hizmetlerimiz.html">Hizmetlerimiz</a> / ${s.nav}`, s.title, s.lead, s.diagram) + `
  <section class="sec"><div class="wrap">
    <div class="sec-h">${tag(1, s.groupTitle)}<h2 data-rv>${s.nav} kapsamı</h2></div>${specs(s.groups)}
    ${s.extra ? `<div class="res"><h3 data-rv>${s.extraTitle}</h3><ul>${s.extra.map((e) => `<li>${e}</li>`).join('')}</ul></div>` : ''}
  </div></section>` + quote(s.form, s.select, s.closing, s.cta, 2),
}));

infra.forEach((s) => layout({
  file: `${s.slug}.html`, cur: 'hizmet', title: s.nav, desc: s.lead.split('. ')[0],
  body: pageHero(`<a href="hizmetlerimiz.html">Hizmetlerimiz</a> / ${s.nav}`, s.title, s.lead, s.diagram) + `
  <section class="sec"><div class="wrap">
    <div class="sec-h">${tag(1, 'Hizmet kapsamı')}<h2 data-rv>${s.nav} kapsamı</h2></div>${specs(s.groups)}
    ${s.note ? `<blockquote class="note" data-rv>${s.note}</blockquote>` : ''}
    ${s.brands ? `<div class="res"><h3 data-rv>Ürün ve teknoloji markaları</h3><ul>${s.brands.map((e) => `<li>${e}</li>`).join('')}</ul></div>` : ''}
    <nav class="sib" aria-label="Diğer altyapı çözümleri">${infra.filter((x) => x !== s).map((x) => `<a href="${x.slug}.html">${x.nav}${arrow}</a>`).join('')}</nav>
  </div></section>` + quote('infra', 'Server ve Altyapı', 'Altyapı ihtiyacınızı birlikte değerlendirelim, işletmenize uygun çözüm kurgusunu hazırlayalım.', 'Altyapı Teklifi Al', 2),
}));

layout({
  file: 'hizmetlerimiz.html', cur: 'hizmet', title: 'Hizmetlerimiz', desc: 'IT donanım, Cloud, Colocation, yazılım ve server altyapı çözümleri.',
  body: pageHero('Hizmetlerimiz', 'Hizmetlerimiz', 'Donanımdan buluta, veri merkezinden yazılıma kadar işletmenizin teknoloji altyapısını oluşturan çözümler.', 'layers') + `
  <section class="sec"><div class="wrap"><div class="sec-h">${tag(1, 'Ana hizmetler')}<h2 data-rv>Çözüm hatları</h2></div>
    <ul class="lines">${services.map((s, i) => `<li data-rv style="--d:${i}"><a href="${s.slug}.html"><span class="ln">${s.code}</span><h3>${s.nav}</h3><p>${s.short}</p><span class="more">Detaylı Bilgi${arrow}</span></a></li>`).join('')}</ul>
  </div></section>
  <section class="sec soft"><div class="wrap"><div class="sec-h">${tag(2, 'Server ve Altyapı Çözümleri')}<h2 data-rv>Altyapı katmanları</h2></div>
    <div class="igrid">${infra.map((s) => `<a href="${s.slug}.html" data-rv><div class="in">${diagrams[s.diagram]()}</div><h3>${s.nav}</h3><span class="more">Detaylı Bilgi${arrow}</span></a>`).join('')}</div>
  </div></section>`,
});

layout({
  file: 'hakkimizda.html', cur: 'hakkimizda', title: 'Hakkımızda', desc: 'MHY Teknoloji, kurumsal işletmelerin teknoloji altyapısı ihtiyaçlarına çözüm sunan bir teknoloji şirketidir.',
  body: pageHero('Hakkımızda', 'Teknoloji Altyapısında Güvenilir İş Ortağınız.', 'MHY Teknoloji, kurumsal işletmelerin teknoloji altyapısı ihtiyaçlarına yönelik IT donanım tedariki, Cloud ve Colocation çözümleri sunan bir teknoloji şirketidir.', 'colocation') + `
  <section class="sec"><div class="wrap split"><div>${tag(1, 'Amacımız')}<h2 data-rv>Doğru ihtiyaç, doğru teknoloji, uzun vadeli ortaklık.</h2></div><p class="lead dk" data-rv>Amacımız, müşterilerimizin ihtiyaçlarını doğru analiz ederek uygun teknoloji ürünlerini ve altyapı hizmetlerini bir araya getirmek, tedarik süreçlerini yönetmek ve uzun vadeli iş ortaklıkları geliştirmektir.</p></div>
  <div class="wrap"><ol class="steps">${steps.map(([t, d], i) => `<li data-rv style="--d:${i}"><span>${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol></div></section>
  <section class="cta"><div class="wrap cta-in"><div><h2 data-rv>İşletmenizin Teknoloji İhtiyacını Birlikte Belirleyelim.</h2></div><a class="btn light" href="iletisim.html#form">Teklif Talep Edin${arrow}</a></div></section>`,
});

layout({
  file: 'is-ortaklarimiz.html', cur: 'ortak', title: 'İş Ortaklarımız', desc: 'MHY Teknoloji teknoloji üreticileri ve altyapı sağlayıcılarıyla çalışır.',
  body: pageHero('İş Ortaklarımız', 'İş Ortaklarımız', 'Dünyanın önde gelen teknoloji üreticilerinin kurumsal ürün gruplarına yönelik tedarik çözümleri sunuyoruz.', null) + `
  <section class="sec"><div class="wrap"><div class="sec-h">${tag(1, 'Teknoloji markaları')}<h2 data-rv>Çalıştığımız ürün grupları</h2></div>
    <ul class="bgrid">${brandsAll.map((b, i) => `<li data-rv style="--d:${i % 4}">${b}</li>`).join('')}</ul></div></section>
  <section class="cta"><div class="wrap cta-in"><div><h2 data-rv>İş ortaklığı için bizimle iletişime geçin.</h2></div><a class="btn light" href="iletisim.html#form">İletişime Geç${arrow}</a></div></section>`,
});

layout({
  file: 'iletisim.html', cur: 'iletisim', title: 'İletişim', desc: 'MHY Teknoloji ile iletişime geçin, işletmenize özel teklif alın.',
  body: pageHero('İletişim', 'Bizimle İletişime Geçin', 'IT donanım, Cloud ve Colocation hizmetlerimiz hakkında bilgi almak veya işletmenize özel teklif talebinde bulunmak için bizimle iletişime geçebilirsiniz.', null) + `
  <section class="sec" id="form"><div class="wrap split">
    <div class="cinfo"><h2>İletişim bilgileri</h2><dl><dt>Telefon</dt><dd>${ph(contact.phone)}</dd><dt>E-posta</dt><dd>${ph(contact.email)}</dd><dt>Adres</dt><dd>${ph(contact.address)}</dd><dt>Çalışma saatleri</dt><dd>${ph(contact.hours)}</dd></dl></div>
    <div class="on-light">${form('none', 'IT Donanım', 'Mesajı Gönder')}</div>
  </div></section>`,
});

const legal = (file, title) => layout({
  file, title, cur: '', desc: `MHY Teknoloji ${title}.`,
  body: pageHero(title, title, 'Bu sayfanın nihai metni, şirket bilgileri tamamlandıktan sonra hukuk danışmanı onayıyla yayımlanacaktır.', null) + `
  <section class="sec"><div class="wrap prose"><h2>Metinde yer alacak başlıklar</h2><ul><li>Veri sorumlusunun kimliği</li><li>İşlenen kişisel veriler ve işleme amaçları</li><li>Verilerin aktarıldığı taraflar</li><li>Toplama yöntemi ve hukuki sebep</li><li>İlgili kişinin hakları ve başvuru yöntemi</li></ul></div></section>`,
});
legal('kvkk.html', 'KVKK Aydınlatma Metni');
legal('gizlilik.html', 'Gizlilik Politikası');

console.log('Build tamam.');
