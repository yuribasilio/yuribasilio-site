/* =========================================================
   Yuri Basilio · interações
   - idioma EN/PT
   - entrada do hero (uma vez)
   - texto que acende com o scroll (seção 01)
   - contagem dos números (uma vez)
   - foto que abre com o scroll (seção 05) e foto do lugar (seção 08)
   - lista de experiência com cartão que segue o cursor
   - nome com peso variável que reage ao ponteiro
   ========================================================= */
(() => {
  const root = document.documentElement;
  const hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const MOTION = hasGSAP && !reduceMotion;

  if (MOTION) root.classList.add('motion');

  /* ---------------- Idioma ---------------- */
  const PT = window.I18N_PT || {};
  const EN_METRIC = window.I18N_EN_METRIC || {};
  const META = {
    en: {
      title: 'Yuri Basilio · Full-Stack Generative AI Developer',
      desc: 'Full-stack developer building with generative AI, specialized in frontend. React and Next.js at Vodafone, PagBank and Vivo, Node.js and Python on the server. Based in Aveiro, Portugal.'
    },
    pt: {
      title: 'Yuri Basilio · Desenvolvedor Full-Stack de IA Generativa',
      desc: 'Desenvolvedor full-stack com IA generativa, especialista em front-end. React e Next.js na Vodafone, no PagBank e na Vivo, Node.js e Python no servidor. Em Aveiro, Portugal.'
    }
  };
  let lang = 'en';

  function applyLang(next) {
    lang = next === 'pt' ? 'pt' : 'en';
    document.querySelectorAll('[data-i18n]').forEach(el => {
      if (el.dataset.en === undefined) el.dataset.en = el.textContent;
      const key = el.dataset.i18n;
      el.textContent = lang === 'pt' && PT[key] ? PT[key] : el.dataset.en;
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      if (el.dataset.enHtml === undefined) el.dataset.enHtml = el.innerHTML;
      const key = el.dataset.i18nHtml;
      el.innerHTML = lang === 'pt' && PT[key] ? PT[key] : el.dataset.enHtml;
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
      if (el.dataset.enAlt === undefined) el.dataset.enAlt = el.alt;
      const key = el.dataset.i18nAlt;
      el.alt = lang === 'pt' && PT[key] ? PT[key] : el.dataset.enAlt;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      if (el.dataset.enAria === undefined) el.dataset.enAria = el.getAttribute('aria-label') || '';
      const key = el.dataset.i18nAria;
      el.setAttribute('aria-label', lang === 'pt' && PT[key] ? PT[key] : el.dataset.enAria);
    });
    document.querySelectorAll('[data-i18n-href]').forEach(el => {
      if (el.dataset.enHref === undefined) el.dataset.enHref = el.getAttribute('href') || '';
      const key = el.dataset.i18nHref;
      el.setAttribute('href', lang === 'pt' && PT[key] ? PT[key] : el.dataset.enHref);
    });
    root.lang = lang === 'pt' ? 'pt-BR' : 'en';
    root.dataset.lang = lang;
    document.title = META[lang].title;
    const d = document.querySelector('meta[name="description"]');
    if (d) d.content = META[lang].desc;
    document.querySelectorAll('[data-set-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.setLang === lang)));
    try { localStorage.setItem('yb-lang', lang); } catch (e) {}
  }

  const urlLang = new URLSearchParams(location.search).get('lang');
  let storedLang = null;
  try { storedLang = localStorage.getItem('yb-lang'); } catch (e) {}
  applyLang(urlLang || storedLang || 'en');

  /* ---------------- Relógio de Aveiro ---------------- */
  const fmt = (withSec) => new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Lisbon', hour: '2-digit', minute: '2-digit', second: withSec ? '2-digit' : undefined, hour12: false
  });
  const fmtMin = fmt(false), fmtSec = fmt(true);
  const clocks = document.querySelectorAll('[data-clock]');
  const tick = () => {
    const now = new Date();
    clocks.forEach(c => { c.textContent = (c.hasAttribute('data-clock-seconds') ? fmtSec : fmtMin).format(now); });
  };
  tick(); setInterval(tick, 1000);

  /* ---------------- Divisão em letras (nomes com peso variável) ---------------- */
  function splitChars(el) {
    const word = el.textContent.trim();
    el.textContent = '';
    const sr = document.createElement('span');
    sr.className = 'sr-only';
    sr.textContent = word;
    const vis = document.createElement('span');
    vis.setAttribute('aria-hidden', 'true');
    [...word].forEach(ch => {
      const s = document.createElement('span');
      s.className = 'ch';
      s.textContent = ch === ' ' ? ' ' : ch;
      vis.appendChild(s);
    });
    el.append(sr, vis);
    return [...vis.children];
  }

  /* Ajusta o tamanho do nome para ocupar a coluna inteira */
  function fitName() {
    const h1 = document.querySelector('.hero__name');
    const col = document.querySelector('.hero__text');
    const longest = h1 && h1.querySelectorAll('.name-word')[1];
    if (!h1 || !col || !longest) return;
    h1.style.setProperty('--name-size', '100px');
    h1.classList.add('is-measuring');
    const w = longest.getBoundingClientRect().width;
    h1.classList.remove('is-measuring');
    const avail = col.getBoundingClientRect().width;
    const max = window.innerWidth < 861 ? 400 : Math.min(220, window.innerHeight * 0.24);
    const size = Math.max(56, Math.min(max, (avail / w) * 100 * 0.99));
    h1.style.setProperty('--name-size', size.toFixed(1) + 'px');
  }
  function fitContact() {
    const word = document.querySelector('.contact__word');
    const box = document.querySelector('.contact__inner');
    const arrow = document.querySelector('.contact__arrow');
    if (!word || !box) return;
    word.style.setProperty('--big-size', '100px');
    word.classList.add('is-measuring');
    const w = word.getBoundingClientRect().width;
    word.classList.remove('is-measuring');
    const pad = getComputedStyle(box);
    const inner = box.clientWidth - parseFloat(pad.paddingLeft) - parseFloat(pad.paddingRight);
    const avail = inner - (arrow ? arrow.getBoundingClientRect().width + 20 : 0);
    const size = Math.max(30, Math.min(280, (avail / w) * 100 * 0.98));
    word.style.setProperty('--big-size', size.toFixed(1) + 'px');
  }

  let heroChars = document.querySelectorAll('.hero__name .name-word');
  heroChars = [...heroChars].flatMap(splitChars);
  let contactChars = splitChars(document.querySelector('.contact__word'));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { fitName(); fitContact(); if (hasGSAP) ScrollTrigger.refresh(); });
  fitName(); fitContact();
  window.addEventListener('resize', () => { fitName(); fitContact(); });

  /* Peso e largura variáveis que seguem o ponteiro */
  function proximity(container, getChars, opts) {
    if (!finePointer || reduceMotion) return;
    const { minW = 300, maxW = 900, minS = 100, maxS = 116, radius = 260 } = opts;
    let raf = 0, px = -9999, py = -9999;
    const update = () => {
      raf = 0;
      getChars().forEach(c => {
        const r = c.getBoundingClientRect();
        const d = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2));
        const t = Math.max(0, 1 - d / radius);
        const e = t * t * (3 - 2 * t);
        c.style.setProperty('--wght', Math.round(minW + (maxW - minW) * e));
        c.style.setProperty('--wdth', Math.round(minS + (maxS - minS) * e));
      });
    };
    container.addEventListener('pointermove', ev => { px = ev.clientX; py = ev.clientY; if (!raf) raf = requestAnimationFrame(update); });
    container.addEventListener('pointerleave', () => {
      getChars().forEach(c => { c.style.removeProperty('--wght'); c.style.removeProperty('--wdth'); });
    });
  }

  /* ---------------- Lista de experiência (acordeão) ---------------- */
  document.querySelectorAll('.job').forEach((job, i) => {
    const btn = job.querySelector('.job__head');
    const body = job.querySelector('.job__body');
    const id = 'job-body-' + i;
    body.id = id;
    btn.setAttribute('aria-controls', id);
    btn.addEventListener('click', () => {
      const open = !job.classList.contains('is-open');
      job.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
      if (hasGSAP) setTimeout(() => ScrollTrigger.refresh(), 520);
    });
  });

  /* Cartão que segue o cursor sobre a lista */
  const card = document.querySelector('[data-cursor-card]');
  const jobs = document.querySelector('[data-jobs]');
  if (card && jobs && finePointer && hasGSAP) {
    const num = card.querySelector('[data-cursor-num]');
    const txt = card.querySelector('[data-cursor-txt]');
    const xTo = gsap.quickTo(card, 'x', { duration: reduceMotion ? 0 : 0.5, ease: 'power3.out' });
    const yTo = gsap.quickTo(card, 'y', { duration: reduceMotion ? 0 : 0.5, ease: 'power3.out' });
    let first = true;
    jobs.addEventListener('pointermove', e => {
      if (first) { gsap.set(card, { x: e.clientX + 120, y: e.clientY }); first = false; }
      xTo(e.clientX + 120); yTo(e.clientY);
    });
    jobs.querySelectorAll('.job').forEach(job => {
      job.querySelector('.job__head').addEventListener('pointerenter', () => {
        num.textContent = job.dataset.metric;
        const k = job.dataset.metricKey;
        txt.textContent = lang === 'pt' ? (PT[k] || '') : (EN_METRIC[k] || '');
        card.classList.add('is-on');
      });
    });
    jobs.addEventListener('pointerleave', () => { card.classList.remove('is-on'); first = true; });
  }

  /* Spotlight nas células de empresas */
  document.querySelectorAll('.logo-cell').forEach(cell => {
    cell.addEventListener('pointermove', e => {
      const r = cell.getBoundingClientRect();
      cell.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      cell.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  /* Botões magnéticos */
  if (finePointer && hasGSAP && !reduceMotion) {
    document.querySelectorAll('[data-magnetic]').forEach(btn => {
      const xTo = gsap.quickTo(btn, 'x', { duration: 0.45, ease: 'power3.out' });
      const yTo = gsap.quickTo(btn, 'y', { duration: 0.45, ease: 'power3.out' });
      btn.addEventListener('pointermove', e => {
        const r = btn.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * 0.22);
        yTo((e.clientY - (r.top + r.height / 2)) * 0.35);
      });
      btn.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
    });
  }

  /* ---------------- Nav: some ao descer, volta ao subir, inverte no escuro ---------------- */
  const nav = document.getElementById('nav');
  let lastY = window.scrollY;
  const onScroll = (y) => {
    nav.classList.toggle('is-scrolled', y > 20);
    const down = y > lastY && y > 300;
    if (Math.abs(y - lastY) > 4) nav.classList.toggle('is-hidden', down && !nav.contains(document.activeElement));
    lastY = y;
  };
  if (!hasGSAP) window.addEventListener('scroll', () => onScroll(window.scrollY), { passive: true });

  /* ---------------- Troca de idioma ---------------- */
  let scrubCtx = null;
  function splitWords(el) {
    const walk = (node) => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const s = document.createElement('span'); s.className = 'w'; s.textContent = part; frag.appendChild(s);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    walk(el);
    return el.querySelectorAll('.w');
  }
  function buildScrub() {
    if (!MOTION) return;
    if (scrubCtx) scrubCtx.revert();
    scrubCtx = gsap.context(() => {
      document.querySelectorAll('[data-scrub-words]').forEach(el => {
        const words = splitWords(el);
        gsap.fromTo(words, { opacity: 0.16 }, {
          opacity: 1, ease: 'none', stagger: 0.08,
          scrollTrigger: { trigger: el, start: 'top 78%', end: 'bottom 52%', scrub: 0.6 }
        });
      });
    });
  }

  document.querySelectorAll('[data-set-lang]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.dataset.setLang === lang) return;
      const swap = () => {
        if (scrubCtx) { scrubCtx.revert(); scrubCtx = null; }
        applyLang(btn.dataset.setLang);
        contactChars = splitChars(document.querySelector('.contact__word'));
        fitContact();
        buildScrub();
        if (hasGSAP) ScrollTrigger.refresh();
      };
      if (MOTION) {
        gsap.to('main, .nav__links, .nav__end .btn', { opacity: 0, duration: 0.16, ease: 'power1.in', onComplete: () => {
          swap();
          gsap.to('main, .nav__links, .nav__end .btn', { opacity: 1, duration: 0.28, ease: 'power2.out' });
        }});
      } else swap();
    });
  });

  proximity(document.querySelector('.hero__name'), () => document.querySelectorAll('.hero__name .ch'), { minW: 800, maxW: 300, minS: 100, maxS: 70, radius: 240 });
  proximity(document.querySelector('.contact__big'), () => document.querySelectorAll('.contact__word .ch'), { minW: 700, maxW: 300, minS: 100, maxS: 72, radius: 300 });

  if (!hasGSAP) { root.classList.add('ready'); return; }

  /* ---------------- Scroll suave ---------------- */
  gsap.registerPlugin(ScrollTrigger);
  let lenis = null;
  if (MOTION && typeof window.Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.1, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    lenis.on('scroll', ({ scroll }) => { ScrollTrigger.update(); onScroll(scroll); });
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  } else {
    window.addEventListener('scroll', () => onScroll(window.scrollY), { passive: true });
  }
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      const target = id === '#top' ? document.body : document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(id === '#top' ? 0 : target, { offset: 0, duration: 1.4 });
      else target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
      if (id === '#main' || id === '#top') return;
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });

  /* Nav clara/escura conforme a seção embaixo dela */
  document.querySelectorAll('.dark, .place').forEach(sec => {
    ScrollTrigger.create({
      trigger: sec, start: 'top 40px', end: 'bottom 40px',
      onToggle: self => nav.classList.toggle('nav--dark', self.isActive)
    });
  });

  if (!MOTION) { root.classList.add('ready'); return; }

  /* ---------------- Entrada do hero ---------------- */
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.15 });
  tl.fromTo('.hero__photo-inner', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut' }, 0)
    .fromTo('.hero__photo img', { scale: 1.22 }, { scale: 1, duration: 1.8, ease: 'expo.out' }, 0.25)
    .fromTo(heroChars, { yPercent: 105, '--wdth': 62 }, { yPercent: 0, '--wdth': 100, duration: 1.25, stagger: 0.035 }, 0.2)
    .to('.hero [data-enter]', { opacity: 1, y: 0, duration: 1, stagger: 0.08, ease: 'power3.out' }, 0.7)
    .add(() => heroChars.forEach(c => c.style.removeProperty('--wdth')));
  root.classList.add('ready');

  /* ---------------- 01 · texto que acende ---------------- */
  buildScrub();

  /* ---------------- 03 · contagem ---------------- */
  document.querySelectorAll('[data-count]').forEach(el => {
    const end = parseFloat(el.dataset.count);
    const obj = { v: 0 };
    el.textContent = '0';
    ScrollTrigger.create({
      trigger: el, start: 'top 85%', once: true,
      onEnter: () => gsap.to(obj, { v: end, duration: 1.6, ease: 'power3.out', onUpdate: () => { el.textContent = Math.round(obj.v); } })
    });
  });

  /* ---------------- 05 · foto que abre ---------------- */
  document.querySelectorAll('[data-clip-photo]').forEach(fig => {
    const img = fig.querySelector('img');
    gsap.timeline({ scrollTrigger: { trigger: fig, start: 'top 88%', end: 'center 50%', scrub: 0.8 } })
      .fromTo(fig, { clipPath: 'inset(16% 14% 16% 14% round 6px)' }, { clipPath: 'inset(0% 0% 0% 0% round 6px)', ease: 'none' }, 0)
      .fromTo(img, { scale: 1.3 }, { scale: 1, ease: 'none' }, 0);
  });

  /* ---------------- 08 · foto do lugar ---------------- */
  const placeImg = document.querySelector('[data-place-photo] img');
  if (placeImg) {
    gsap.fromTo(placeImg, { yPercent: -10 }, {
      yPercent: 0, ease: 'none',
      scrollTrigger: { trigger: '.place', start: 'top bottom', end: 'bottom top', scrub: true }
    });
  }
})();
