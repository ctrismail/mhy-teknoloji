(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const desktop = matchMedia('(min-width: 64rem)');

  // First-load intro: logo glows in, then the curtain lifts. Once per browser session, home page only.
  if (!calm && $('.hero')) {
    let seen = false;
    try { seen = sessionStorage.getItem('mhy-intro') === '1'; sessionStorage.setItem('mhy-intro', '1'); } catch { /* storage blocked */ }
    if (!seen) {
      const src = $('.brand img').getAttribute('src').replace('logo-mark.png', 'logo-full.png').replace(/\?v=\w+/, '');
      const intro = document.createElement('div');
      intro.className = 'intro-screen';
      intro.setAttribute('aria-hidden', 'true');
      intro.innerHTML = `<div class="il"><img src="${src}" alt=""><span class="ib"></span></div>`;
      document.body.prepend(intro);
      document.documentElement.classList.add('has-intro');
      document.documentElement.classList.remove('intro-pending');
      setTimeout(() => intro.remove(), 2500);
    }
  }

  document.documentElement.classList.remove('intro-pending');

  // Word-by-word headline reveal; screen readers get the plain text.
  $$('[data-split]').forEach((h) => {
    const text = h.textContent.trim();
    h.setAttribute('aria-label', text);
    h.innerHTML = text.split(/\s+/).map((w, i) => `<span class="w" aria-hidden="true" style="--w:${i}"><span>${w}</span></span>`).join(' ');
  });

  // Header, mobile menu and services dropdown
  const hd = $('[data-hd]');
  const burger = $('[data-burger]');
  const label = $('.sr', burger);
  const dd = $('[data-dd]');
  const ddBtn = $('button', dd);
  const setDd = (open) => { dd.classList.toggle('open', open); ddBtn.setAttribute('aria-expanded', open); };
  const setMenu = (open) => {
    hd.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    label.textContent = open ? label.dataset.close : label.dataset.open;
    document.body.classList.toggle('locked', open);
    if (!open) setDd(false);
  };
  burger.addEventListener('click', () => setMenu(!hd.classList.contains('open')));
  ddBtn.addEventListener('click', () => setDd(!dd.classList.contains('open')));
  let t;
  dd.addEventListener('mouseenter', () => { if (desktop.matches) { clearTimeout(t); setDd(true); } });
  dd.addEventListener('mouseleave', () => { if (desktop.matches) t = setTimeout(() => setDd(false), 180); });
  document.addEventListener('click', (e) => { if (desktop.matches && !dd.contains(e.target)) setDd(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (dd.classList.contains('open')) { setDd(false); ddBtn.focus(); }
    if (hd.classList.contains('open')) { setMenu(false); burger.focus(); }
  });
  desktop.addEventListener('change', () => setMenu(false));
  $$('#menu a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

  // Header state and top scroll progress bar
  const bar = document.createElement('div');
  bar.className = 'progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.prepend(bar);
  let queued = false;
  const onScroll = () => {
    queued = false;
    hd.classList.toggle('solid', scrollY > 30);
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.setProperty('--p', max > 0 ? (scrollY / max).toFixed(4) : 0);
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  // Card spotlight follows the pointer
  if (matchMedia('(hover: hover)').matches) {
    $$('.card').forEach((card) => card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    }));
  }

  // Reveal on scroll
  const targets = $$('[data-rv]');
  if ('IntersectionObserver' in window && !calm) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
    targets.forEach((el) => io.observe(el));
  } else targets.forEach((el) => el.classList.add('in'));

  // Form validation, then delivery to the form worker (Resend) when data-endpoint is set.
  $$('[data-form]').forEach((form) => {
    const msg = form.dataset;
    const required = $$('[required]', form);
    const problem = (f) => {
      if (f.type === 'checkbox') return f.checked ? '' : msg.msgConsent;
      if (!f.value.trim()) return msg.msgRequired;
      if (f.type === 'email' && !f.validity.valid) return msg.msgEmail;
      return '';
    };
    const mark = (f) => {
      const box = f.closest('.fld');
      const err = $('.err', box);
      const text = problem(f);
      box.classList.toggle('is-bad', !!text);
      f.setAttribute('aria-invalid', !!text);
      if (err) { err.textContent = text; err.id = err.id || `${f.name}-err`; f.setAttribute('aria-describedby', err.id); }
      return !text;
    };
    required.forEach((f) => {
      f.addEventListener('blur', () => { if (f.type !== 'checkbox') mark(f); });
      f.addEventListener('input', () => { if (f.closest('.is-bad')) mark(f); });
      f.addEventListener('change', () => { if (f.type === 'checkbox') mark(f); });
    });
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const status = $('[data-status]', form);
      const bad = required.filter((f) => !mark(f));
      if (bad.length) { status.textContent = ''; bad[0].focus(); return; }
      if (!msg.endpoint) { status.textContent = msg.msgOk; return; }
      const btn = $('button[type=submit]', form);
      btn.disabled = true;
      status.textContent = msg.msgSending;
      try {
        const res = await fetch(msg.endpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
        const out = await res.json().catch(() => ({}));
        if (!res.ok || out.success === false || out.success === 'false' || out.ok === false) throw new Error(out.message || res.status);
        form.reset();
        status.textContent = msg.msgSent;
      } catch {
        status.textContent = msg.msgFail;
      } finally {
        btn.disabled = false;
      }
    });
  });
})();
