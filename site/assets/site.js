(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const desktop = matchMedia('(min-width: 64rem)');

  // Word-by-word heading reveal, keeping the full text available to screen readers.
  $$('[data-split]').forEach((h) => {
    const text = h.textContent.trim();
    h.setAttribute('aria-label', text);
    h.innerHTML = text.split(/\s+/).map((w, i) => `<span class="w" aria-hidden="true" style="--w:${i}"><span>${w}</span></span>`).join(' ');
  });

  // Header and mobile menu
  const hd = $('[data-hd]');
  const burger = $('[data-burger]');
  const mega = $('[data-mega]');
  const megaBtn = mega && $('button', mega);
  const setMega = (open) => { mega.classList.toggle('open', open); megaBtn.setAttribute('aria-expanded', open); };
  const setMenu = (open) => {
    hd.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    $('.sr', burger).textContent = open ? 'Menüyü kapat' : 'Menüyü aç';
    document.body.classList.toggle('locked', open);
    if (!open) setMega(false);
  };
  burger.addEventListener('click', () => setMenu(!hd.classList.contains('open')));
  megaBtn.addEventListener('click', () => setMega(!mega.classList.contains('open')));
  let closeTimer;
  mega.addEventListener('mouseenter', () => { if (desktop.matches) { clearTimeout(closeTimer); setMega(true); } });
  mega.addEventListener('mouseleave', () => { if (desktop.matches) closeTimer = setTimeout(() => setMega(false), 160); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (mega.classList.contains('open')) { setMega(false); megaBtn.focus(); }
    if (hd.classList.contains('open')) { setMenu(false); burger.focus(); }
  });
  document.addEventListener('click', (e) => { if (desktop.matches && !mega.contains(e.target)) setMega(false); });
  desktop.addEventListener('change', () => setMenu(false));
  $$('#menu a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

  // Scroll state and the 42U progress rail
  const rail = $('[data-rail]');
  rail.innerHTML = '<i></i>'.repeat(42);
  const ticks = $$('i', rail);
  let queued = false;
  const onScroll = () => {
    queued = false;
    hd.classList.toggle('solid', scrollY > 24);
    const max = document.documentElement.scrollHeight - innerHeight;
    const lit = max > 0 ? Math.round((scrollY / max) * 42) : 0;
    ticks.forEach((t, i) => t.classList.toggle('on', 41 - i < lit));
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  // Reveal on scroll
  const targets = $$('[data-rv],[data-draw]');
  if ('IntersectionObserver' in window && !calm) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
    targets.forEach((t) => io.observe(t));
  } else targets.forEach((t) => t.classList.add('in'));

  // Hero rack: cycles through services, follows hover and keyboard focus
  const rack = $('[data-rack]');
  if (rack) {
    const units = $$('[data-unit]', rack);
    const read = $('[data-read]', rack);
    units.forEach((u) => $$('.vent u', u).forEach((v, i) => v.style.setProperty('--n', i)));
    let idx = 0; let timer;
    const show = (i) => {
      idx = i;
      units.forEach((u, n) => u.classList.toggle('on', n === i));
      read.textContent = units[i].dataset.desc;
    };
    const stop = () => clearInterval(timer);
    const play = () => { stop(); if (!calm) timer = setInterval(() => show((idx + 1) % units.length), 3400); };
    units.forEach((u, i) => {
      u.addEventListener('mouseenter', () => show(i));
      u.addEventListener('focus', () => show(i));
    });
    rack.addEventListener('mouseenter', stop);
    rack.addEventListener('mouseleave', play);
    rack.addEventListener('focusin', stop);
    rack.addEventListener('focusout', play);
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : play()));
    play();
  }

  // Tabs
  $$('[data-tabs]').forEach((box) => {
    const tabs = $$('[role=tab]', box);
    const select = (i, focus) => {
      tabs.forEach((t, n) => {
        const on = n === i;
        t.setAttribute('aria-selected', on);
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) tabs[i].focus();
      tabs[i].scrollIntoView({ block: 'nearest', inline: 'nearest' });
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(i));
      t.addEventListener('keydown', (e) => {
        const n = { ArrowRight: (i + 1) % tabs.length, ArrowLeft: (i - 1 + tabs.length) % tabs.length, Home: 0, End: tabs.length - 1 }[e.key];
        if (n !== undefined) { e.preventDefault(); select(n, true); }
      });
    });
  });

  // Range outputs and the colocation U bar
  $$('input[type=range]').forEach((r) => {
    const out = $(`output[data-for="${r.id}"]`);
    const view = r.hasAttribute('data-ubar') && $('[data-ubar-view]', r.parentElement);
    if (view) view.innerHTML = '<i></i>'.repeat(42);
    const sync = () => {
      const v = Number(r.value);
      out.textContent = `${v.toLocaleString('tr-TR')} ${r.dataset.unit}`;
      if (view) $$('i', view).forEach((c, i) => c.classList.toggle('on', i < v));
    };
    r.addEventListener('input', sync);
    sync();
  });

  // Form validation. No backend is connected in this preliminary version.
  const message = (f) => {
    if (f.type === 'checkbox') return f.checked ? '' : 'Devam etmek için metni onaylayın.';
    if (!f.value.trim()) return 'Bu alan zorunludur.';
    if (f.type === 'email' && !f.validity.valid) return 'Geçerli bir e-posta adresi girin.';
    return '';
  };
  const mark = (f) => {
    const box = f.closest('.fld');
    const err = $('.err', box);
    const text = message(f);
    box.classList.toggle('is-bad', !!text);
    f.setAttribute('aria-invalid', !!text);
    if (err) {
      err.textContent = text;
      err.id = err.id || `${f.name}-err`;
      f.setAttribute('aria-describedby', err.id);
    }
    return !text;
  };
  $$('[data-form]').forEach((form) => {
    const required = $$('[required]', form);
    required.forEach((f) => {
      f.addEventListener('blur', () => { if (f.type !== 'checkbox') mark(f); });
      f.addEventListener('input', () => { if (f.closest('.is-bad')) mark(f); });
      f.addEventListener('change', () => { if (f.type === 'checkbox') mark(f); });
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const status = $('[data-status]', form);
      const bad = required.filter((f) => !mark(f));
      if (bad.length) { status.textContent = ''; bad[0].focus(); return; }
      status.textContent = 'Form doğrulandı. Ön çalışma sürümünde talep henüz gönderilmiyor.';
    });
  });
})();
