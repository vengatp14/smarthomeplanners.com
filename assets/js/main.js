/* ═══════════════════════════════════════════════════════════════════
   SHPE — main.js  (Combined JS for all 7 pages)
   Smart Home Planners & Engineers
   Pages: index · gallery · services · contact · projects · workflow · about
   ═══════════════════════════════════════════════════════════════════ */
/* ══════════════════════════════════════
   0. DARK MODE PERSISTENCE (session only)
══════════════════════════════════════ */
// Apply saved theme immediately on every page load (before render)
(function() {
  if (sessionStorage.getItem('shpe-dark') === '1') {
    document.body.classList.add('dark-mode');
  }
})();

/* ══════════════════════════════════════
   1. SHARED UTILITIES (run on every page)
══════════════════════════════════════ */

/* ── Scroll progress bar ── */
const _prog = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  if (!_prog) return;
  const st = document.documentElement.scrollTop;
  const dh = document.documentElement.scrollHeight - window.innerHeight;
  _prog.style.width = ((st / dh) * 100) + '%';
}, { passive: true });

/* ── Navbar scroll class ── */
const _navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (_navbar) _navbar.classList.toggle('scrolled', document.documentElement.scrollTop > 80);
}, { passive: true });

/* ── Scroll-to-top button ── */
const _scrollTopBtn = document.getElementById('scroll-top');
if (_scrollTopBtn) {
  window.addEventListener('scroll', () => {
    _scrollTopBtn.style.opacity  = window.scrollY > 300 ? '1' : '0';
    _scrollTopBtn.style.pointerEvents = window.scrollY > 300 ? 'auto' : 'none';
  }, { passive: true });
  _scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ── Dark mode toggle ── */
const _darkToggle = document.getElementById('darkToggle');
if (_darkToggle) {
  // Sync button icon on page load
  if (document.body.classList.contains('dark-mode')) {
    _darkToggle.textContent = '☀️';
  }

  _darkToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    _darkToggle.textContent = isDark ? '☀️' : '🌙';
    // Save to sessionStorage — clears on tab/browser close
    if (isDark) {
      sessionStorage.setItem('shpe-dark', '1');
    } else {
      sessionStorage.removeItem('shpe-dark');
    }
  });
}

/* ── Mobile hamburger menu ── */
const _hamburger  = document.getElementById('hamburger');
const _mobileMenu = document.getElementById('mobile-menu');
if (_hamburger && _mobileMenu) {
  _hamburger.addEventListener('click', () => {
    _hamburger.classList.toggle('open');
    _mobileMenu.classList.toggle('open');
  });
  _mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      _hamburger.classList.remove('open');
      _mobileMenu.classList.remove('open');
    });
  });
}

/* ── Smooth anchor scroll ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
    }
  });
});

/* ── Generic reveal on scroll (.reveal / .reveal-left) ── */
const _revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); _revealObs.unobserve(e.target); } });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal, .reveal-left').forEach(el => _revealObs.observe(el));

/* ── Section title underline animation ── */
document.querySelectorAll('.section-title').forEach(el => {
  new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.3 }).observe(el);
});


/* ══════════════════════════════════════
   2. INDEX PAGE
══════════════════════════════════════ */
if (document.getElementById('hero')) {

  /* ── Hero slider ── */
  const heroSlides = document.querySelectorAll('.hero-slide');
  const heroDots   = document.querySelectorAll('.hero-dot');
  let heroIdx = 0, heroTimer;

  function heroGoTo(i) {
    heroSlides[heroIdx].classList.remove('active');
    heroDots[heroIdx] && heroDots[heroIdx].classList.remove('active');
    heroIdx = (i + heroSlides.length) % heroSlides.length;
    heroSlides[heroIdx].classList.add('active');
    heroDots[heroIdx] && heroDots[heroIdx].classList.add('active');
  }
  function heroAutoPlay() { heroTimer = setInterval(() => heroGoTo(heroIdx + 1), 5500); }

  if (heroSlides.length) {
    heroDots.forEach((dot, i) => dot.addEventListener('click', () => { clearInterval(heroTimer); heroGoTo(i); heroAutoPlay(); }));
    heroAutoPlay();
  }

  /* ── Stat counters ── */
  function indexAnimateCounter(el) {
    const target   = parseFloat(el.dataset.target);
    const suffix   = el.dataset.suffix || '';
    const duration = 1800;
    const start    = performance.now();
    (function update(now) {
      const p    = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      el.textContent = (Number.isInteger(target) ? Math.round(ease * target) : (ease * target).toFixed(1)) + suffix;
      if (p < 1) requestAnimationFrame(update);
    })(performance.now());
  }

  const _heroStatsObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('[data-target]').forEach(c => { if (!c.dataset.done) { c.dataset.done = 1; indexAnimateCounter(c); } });
        _heroStatsObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });
  const _heroStats = document.querySelector('.hero-stats-inner');
  if (_heroStats) _heroStatsObs.observe(_heroStats);

  /* ── Service rows reveal ── */
  const _svcRowObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); _svcRowObs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.service-row').forEach(el => _svcRowObs.observe(el));

  /* ── Process timeline fill ── */
  const _tlLine = document.querySelector('.timeline-line-fill');
  if (_tlLine) {
    new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) _tlLine.style.width = '100%'; });
    }, { threshold: 0.3 }).observe(_tlLine.parentElement);
  }
  const _stepObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('active'); });
  }, { threshold: 0.4 });
  document.querySelectorAll('.step-circle').forEach(el => _stepObs.observe(el));

  /* ── FAQ accordion ── */
  document.querySelectorAll('.faq-item').forEach(item => {
    item.querySelector('.faq-question').addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ── Project filter tabs ── */
  const _projCards = document.querySelectorAll('.project-card');
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.dataset.filter;
      _projCards.forEach(card => {
        const show = filter === 'all' || card.dataset.cat === filter;
        card.style.display = show ? '' : 'none';
      });
    });
  });

  /* ── Project cards reveal ── */
  const _projCardObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); _projCardObs.unobserve(e.target); } });
  }, { threshold: 0.08 });
  _projCards.forEach(c => _projCardObs.observe(c));

  /* ── Testimonials carousel ── */
  const _carouselTrack = document.querySelector('.carousel-track');
  const _carouselCards = document.querySelectorAll('.testimonial-card');
  const _cDots         = document.querySelectorAll('.c-dot');
  let _carouselIdx = 0;

  function carouselGoTo(i) {
    if (!_carouselTrack || !_carouselCards.length) return;
    _carouselIdx = (i + _carouselCards.length) % _carouselCards.length;
    const perView = window.innerWidth > 768 ? 2 : 1;
    _carouselTrack.style.transform = `translateX(-${_carouselIdx * (100 / perView)}%)`;
    _cDots.forEach((d, j) => d.classList.toggle('active', j === _carouselIdx));
  }

  if (_carouselTrack) {
    document.querySelector('.carousel-btn.prev')?.addEventListener('click', () => carouselGoTo(_carouselIdx - 1));
    document.querySelector('.carousel-btn.next')?.addEventListener('click', () => carouselGoTo(_carouselIdx + 1));
    _cDots.forEach((dot, i) => dot.addEventListener('click', () => carouselGoTo(i)));
    setInterval(() => carouselGoTo(_carouselIdx + 1), 5000);
  }

  /* ── Contact form submit ── */
  const _contactForm = document.getElementById('contactForm');
  if (_contactForm) {
    _contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = this.querySelector('.btn-submit');
      const txt = btn.querySelector('span') || btn;
      btn.classList.add('loading');
      if (txt !== btn) txt.textContent = '⏳ Sending...';
      setTimeout(() => {
        btn.classList.remove('loading');
        btn.classList.add('success');
        if (txt !== btn) txt.textContent = '✅ Sent Successfully!';
        this.reset();
        setTimeout(() => {
          btn.classList.remove('success');
          if (txt !== btn) txt.textContent = 'Send Message';
        }, 4000);
      }, 1800);
    });
  }

  /* ── Preloader (index) ── */
  const _plStatus = document.getElementById('plStatus');
  const _plMessages = [
    'Preparing your experience...', 'Loading approval services...',
    'Checking your requirements...', 'Almost ready...'
  ];
  let _plIdx = 0;
  if (_plStatus) {
    const _plCycle = setInterval(() => {
      _plIdx = (_plIdx + 1) % _plMessages.length;
      _plStatus.style.opacity = '0';
      setTimeout(() => { _plStatus.textContent = _plMessages[_plIdx]; _plStatus.style.opacity = '1'; }, 500);
    }, 1500);
    window.addEventListener('load', () => {
      setTimeout(() => {
        clearInterval(_plCycle);
        const pl = document.getElementById('preloader');
        if (pl) pl.classList.add('fade-out');
      }, 5500);
    });
  }
}


/* ══════════════════════════════════════
   3. GALLERY PAGE
══════════════════════════════════════ */
if (document.getElementById('gl-grid')) {

  const GL_ITEMS = [
    { img: 'assets/img/gallery/1-20.jpg',                                          cat: 'residential',   title: 'Smart Home Elevation — Chennai',       loc: 'Chennai',           badge: 'featured' },
    { img: 'assets/img/gallery/1-17.jpg',                                          cat: 'residential',   title: 'Modern House Design — Avadi',          loc: 'Avadi, Chennai',    badge: '' },
    { img: 'assets/img/gallery/bed%202%20v1.jpg',                                  cat: 'interior',      title: 'Bedroom Interior — Redhills',          loc: 'Redhills, Chennai', badge: 'new' },
    { img: 'assets/img/gallery/CLoth%20shop%2003.jpg',                             cat: 'commercial',    title: 'Retail Shop Concept',                  loc: 'Chennai',           badge: '' },
    { img: 'assets/img/gallery/CLoth%20shop%2004.jpg',                             cat: 'commercial',    title: 'Clothing Store Layout',                loc: 'Chennai',           badge: '' },
    { img: 'assets/img/gallery/H1.jpg',                                            cat: 'residential',   title: 'Single-Floor Residence',               loc: 'Chennai',           badge: '' },
    { img: 'assets/img/gallery/K1-2.jpg',                                          cat: 'layout',        title: 'Floor Plan Layout',                    loc: 'Chennai',           badge: '' },
    { img: 'assets/img/gallery/K2-3.jpg',                                          cat: 'layout',        title: 'Site Layout Plan',                     loc: 'Chennai',           badge: '' },
    { img: 'assets/img/gallery/Mrs.Usha%20%20Rani.jpg.jpeg',                       cat: 'residential',   title: 'Residential Renovation',               loc: 'Chennai',           badge: '' },
    { img: 'assets/img/gallery/muruga1.jpg',                                       cat: 'residential',   title: 'Completed Home Project',               loc: 'Chennai',           badge: '' },
    { img: 'assets/img/gallery/muruga2.jpg',                                       cat: 'residential',   title: 'Exterior Landscape',                   loc: 'Chennai',           badge: '' },
    { img: 'assets/img/gallery/pooja.jpeg',                                        cat: 'interior',      title: 'Pooja Room Design',                    loc: 'Chennai',           badge: '' },
    { img: 'assets/img/gallery/R3%20CLoth%20shop%2005.jpg',                        cat: 'commercial',    title: 'Fashion Store Upgrade',                loc: 'Chennai',           badge: 'new' },
    { img: 'assets/img/gallery/R4%20pooja%2001.jpg.jpeg',                          cat: 'interior',      title: 'Sacred Space Design',                  loc: 'Chennai',           badge: '' },
    { img: 'assets/img/gallery/shop.jpeg',                                         cat: 'commercial',    title: 'Retail Fit-Out Plan',                  loc: 'Chennai',           badge: '' },
    { img: 'assets/img/gallery/SmartHome.jpeg',                                    cat: 'residential',   title: 'Smart Home Project',                   loc: 'Chennai',           badge: '' },
    { img: 'assets/img/gallery/USHA%20RANI.jpeg',                                  cat: 'residential',   title: 'Family Home Design',                   loc: 'Chennai',           badge: '' },
    { img: 'assets/img/gallery/V1-21.jpg',                                         cat: '3d-elevation',  title: '3D Elevation Render',                  loc: 'Chennai',           badge: '' },
    { img: 'assets/img/gallery/V1-22.jpg',                                         cat: '3d-elevation',  title: '3D Elevation Study',                   loc: 'Chennai',           badge: '' },
    { img: 'assets/img/gallery/v1-27.jpg',                                         cat: '3d-elevation',  title: 'Contemporary Elevation',               loc: 'Chennai',           badge: '' },
    { img: 'assets/img/gallery/V2-22.jpg',                                         cat: '3d-elevation',  title: 'Facade Rendering',                     loc: 'Chennai',           badge: '' },
    { img: 'assets/img/gallery/V3-18.jpg',                                         cat: '3d-elevation',  title: 'Luxury Finish Elevation',              loc: 'Chennai',           badge: '' },
    { img: 'assets/img/gallery/V3-6.jpg',                                          cat: '3d-elevation',  title: 'Modern Exterior',                      loc: 'Chennai',           badge: '' },
    { img: 'assets/img/gallery/view.jpeg',                                         cat: 'interior',      title: 'Interior View Concept',                loc: 'Chennai',           badge: '' },
    { img: 'assets/img/gallery/WhatsApp%20Image%202026-05-02%20at%205.57.56%20PM.jpeg', cat: 'residential', title: 'Residential Example',              loc: 'Chennai',           badge: '' },
    { img: 'assets/img/gallery/WhatsApp%20Image%202026-05-02%20at%205.57.58%20PM.jpeg', cat: 'residential', title: 'Project Photo',                    loc: 'Chennai',           badge: '' },
    { img: 'assets/img/gallery/WhatsApp%20Image%202026-05-02%20at%205.57.59%20PM.jpeg', cat: 'residential', title: 'Home Build Progress',              loc: 'Chennai',           badge: '' },
    { img: 'assets/img/gallery/WhatsApp%20Image%202026-05-02%20at%206.05.10%20PM.jpeg', cat: 'residential', title: 'Completed Build',                  loc: 'Chennai',           badge: '' },
    { img: 'assets/img/pdf/balaji.jpg',                                            cat: 'approval',      title: 'Approval Drawing — Tambaram',    loc: 'Redhills, Chennai', badge: '' },
    { img: 'assets/img/pdf/balajidwg.jpg',                                         cat: 'approval',      title: 'DWG Plan — Avadi',                    loc: 'Chennai',           badge: '' },
    { img: 'assets/img/pdf/balajiFF.jpg',                                          cat: 'approval',      title: 'Floor Plan Approval',                  loc: 'Chennai',           badge: '' },
    { img: 'assets/img/pdf/singaravelu.jpg',                                       cat: 'approval',      title: 'Singaravelu Nagar Approval',           loc: 'Chennai',           badge: '' },
  ];

  const GL_FEATURED = [
    { img: 'assets/img/gallery/1-20.jpg',       label: 'Residential',    name: 'Smart Home Elevation',    sub: 'Contemporary design · Premium finishes' },
    { img: 'assets/img/gallery/pooja.jpeg',      label: 'Interior Design', name: 'Pooja Room Concept',    sub: 'Elegant interiors · Sacred space planning' },
    { img: 'assets/img/pdf/balaji.jpg',          label: 'Approval',        name: 'Approved Project Plan', sub: 'CMDA & GCC approval documentation' },
  ];

  function glCatLabel(cat) {
    return { residential: 'Residential', commercial: 'Commercial', '3d-elevation': '3D Elevation', interior: 'Interior', approval: 'Approval', layout: 'Layout & Land' }[cat] || cat;
  }

  /* ── Featured strip ── */
  function glRenderFeatured() {
    const grid = document.getElementById('glFeaturedGrid');
    if (!grid) return;
    grid.innerHTML = `
      <div class="gl-fs-card">
        <img src="${GL_FEATURED[0].img}" alt="${GL_FEATURED[0].name}" loading="lazy">
        <div class="gl-fs-overlay"><div class="gl-fs-label">${GL_FEATURED[0].label}</div><div class="gl-fs-name">${GL_FEATURED[0].name}</div><div class="gl-fs-sub">${GL_FEATURED[0].sub}</div></div>
      </div>
      <div class="gl-fs-right">
        <div class="gl-fs-card" style="flex:1">
          <img src="${GL_FEATURED[1].img}" alt="${GL_FEATURED[1].name}" loading="lazy">
          <div class="gl-fs-overlay"><div class="gl-fs-label">${GL_FEATURED[1].label}</div><div class="gl-fs-name">${GL_FEATURED[1].name}</div><div class="gl-fs-sub">${GL_FEATURED[1].sub}</div></div>
        </div>
        <div class="gl-fs-card" style="flex:1">
          <img src="${GL_FEATURED[2].img}" alt="${GL_FEATURED[2].name}" loading="lazy">
          <div class="gl-fs-overlay"><div class="gl-fs-label">${GL_FEATURED[2].label}</div><div class="gl-fs-name">${GL_FEATURED[2].name}</div><div class="gl-fs-sub">${GL_FEATURED[2].sub}</div></div>
        </div>
      </div>`;
  }

  /* ── Gallery grid ── */
  let glCurrentFilter = 'all';
  let glFiltered = [...GL_ITEMS];
  let glLbIndex  = 0;

  function glBuildThumbs() {
    const strip = document.getElementById('glLbThumbs');
    if (!strip) return;
    strip.innerHTML = '';
    glFiltered.forEach((item, i) => {
      const t = document.createElement('div');
      t.className = 'gl-lb-thumb' + (i === glLbIndex ? ' active' : '');
      t.innerHTML = `<img src="${item.img}" alt="">`;
      t.addEventListener('click', () => glGoLightbox(i));
      strip.appendChild(t);
    });
  }

  function glRenderGallery(filter) {
    glCurrentFilter = filter;
    glFiltered = filter === 'all' ? GL_ITEMS : GL_ITEMS.filter(i => i.cat === filter);
    const grid = document.getElementById('gl-grid');
    const countEl = document.getElementById('glCountNum');
    if (!grid) return;
    grid.innerHTML = '';
    if (countEl) countEl.textContent = glFiltered.length;

    glFiltered.forEach((item, idx) => {
      const div = document.createElement('div');
      div.className = 'gl-item';
      div.dataset.index = idx;
      div.innerHTML = `
        ${item.badge ? `<span class="gl-item-badge ${item.badge}">${item.badge === 'new' ? '✦ New' : '★ Featured'}</span>` : ''}
        <img src="${item.img}" alt="${item.title}" loading="lazy">
        <div class="gl-item-zoom"><i class="bi bi-zoom-in"></i></div>
        <div class="gl-item-overlay">
          <div class="gl-item-cat">${glCatLabel(item.cat)}</div>
          <div class="gl-item-title">${item.title}</div>
          <div class="gl-item-loc"><i class="bi bi-geo-alt-fill" style="font-size:.75rem"></i>${item.loc}</div>
        </div>`;
      div.addEventListener('click', () => glOpenLightbox(idx));
      grid.appendChild(div);
    });

    setTimeout(() => {
      grid.querySelectorAll('.gl-item').forEach((el, i) => setTimeout(() => el.classList.add('visible'), i * 40));
    }, 50);

    glBuildThumbs();
  }

  /* expose for inline onclick on filter tabs */
  window.glFilterGallery = function (filter) {
    document.querySelectorAll('.gl-filter-tab').forEach(t => t.classList.toggle('active', t.dataset.filter === filter));
    glRenderGallery(filter);
    const sec = document.getElementById('gl-section');
    if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  /* ── Lightbox ── */
  function glOpenLightbox(idx) {
    glLbIndex = idx;
    const lb = document.getElementById('gl-lightbox');
    if (lb) { lb.classList.add('open'); document.body.style.overflow = 'hidden'; }
    glUpdateLightbox();
  }
  function glCloseLightbox() {
    const lb = document.getElementById('gl-lightbox');
    if (lb) { lb.classList.remove('open'); document.body.style.overflow = ''; }
  }
  function glGoLightbox(idx) {
    glLbIndex = (idx + glFiltered.length) % glFiltered.length;
    glUpdateLightbox();
  }
  function glUpdateLightbox() {
    const item = glFiltered[glLbIndex];
    const img  = document.getElementById('gl-lb-img');
    if (img) { img.style.opacity = '0'; setTimeout(() => { img.src = item.img; img.style.opacity = '1'; }, 150); }
    const catEl = document.getElementById('glLbCat');     if (catEl) catEl.textContent = glCatLabel(item.cat);
    const titEl = document.getElementById('glLbTitle');   if (titEl) titEl.textContent = item.title;
    const locEl = document.getElementById('glLbLoc');     if (locEl) locEl.innerHTML = `<i class="bi bi-geo-alt-fill" style="font-size:.8rem;color:var(--gold)"></i> ${item.loc}`;
    const cntEl = document.getElementById('glLbCounter'); if (cntEl) cntEl.textContent = `${glLbIndex + 1} / ${glFiltered.length}`;
    document.querySelectorAll('.gl-lb-thumb').forEach((t, i) => t.classList.toggle('active', i === glLbIndex));
    const active = document.querySelector('.gl-lb-thumb.active');
    if (active) active.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }

  document.getElementById('glLbClose')?.addEventListener('click', glCloseLightbox);
  document.getElementById('glLbPrev')?.addEventListener('click', () => glGoLightbox(glLbIndex - 1));
  document.getElementById('glLbNext')?.addEventListener('click', () => glGoLightbox(glLbIndex + 1));
  document.getElementById('gl-lightbox')?.addEventListener('click', e => { if (e.target === e.currentTarget) glCloseLightbox(); });
  document.addEventListener('keydown', e => {
    if (!document.getElementById('gl-lightbox')?.classList.contains('open')) return;
    if (e.key === 'ArrowRight') glGoLightbox(glLbIndex + 1);
    if (e.key === 'ArrowLeft')  glGoLightbox(glLbIndex - 1);
    if (e.key === 'Escape')     glCloseLightbox();
  });

  /* ── Filter tabs ── */
  document.querySelectorAll('.gl-filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.gl-filter-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      glRenderGallery(tab.dataset.filter);
    });
  });

  /* ── Layout toggle (cols) ── */
  document.querySelectorAll('.gl-lt-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.gl-lt-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const grid = document.getElementById('gl-grid');
      if (!grid) return;
      grid.className = '';
      if (btn.dataset.cols === '3') grid.classList.add('cols-3');
      else if (btn.dataset.cols === '2') grid.classList.add('cols-2');
    });
  });

  /* ── Animated stat counters ── */
  function glAnimateCounter(el) {
    const target = parseInt(el.dataset.target);
    const dur = 1800, start = performance.now();
    (function u(now) {
      const p = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(ease * target).toLocaleString() + (target >= 100 ? '+' : '');
      if (p < 1) requestAnimationFrame(u);
    })(performance.now());
  }
  const _glStatsBar = document.getElementById('gl-stats-bar');
  if (_glStatsBar) {
    new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.querySelectorAll('.gl-counter').forEach(c => { if (!c.dataset.done) { c.dataset.done = 1; glAnimateCounter(c); } });
        }
      });
    }, { threshold: 0.2 }).observe(_glStatsBar);
  }

  /* ── Init gallery ── */
  glRenderFeatured();
  glRenderGallery('all');
}


/* ══════════════════════════════════════
   4. SERVICES PAGE
══════════════════════════════════════ */
if (document.getElementById('svcServicesContainer')) {

  const SVC_SERVICES = [
    { cat:'design',     icon:'📐', name:'2D Building Drawing',         desc:'Precise, code-compliant 2D architectural floor plans for residential and commercial structures. Includes room layouts, elevation drawings, and section views.',             tags:['AutoCAD','Floor Plan','Elevation'] },
    { cat:'design',     icon:'🧭', name:'Vastu Drawing',               desc:'Vastu Shastra-compliant architectural layouts that ensure positive energy flow, auspicious orientation, and harmonious living spaces for your family.',               tags:['Vastu Shastra','Residential','Orientation'] },
    { cat:'design',     icon:'🏗️', name:'3D Elevation Design',        desc:'Photorealistic 3D exterior renders that bring your building facade to life before a single brick is laid. Choose from classic, contemporary, or fusion styles.',       tags:['3D Rendering','Exterior','Visualization','Contemporary'] },
    { cat:'design',     icon:'🛋️', name:'3D Interior Design',         desc:'Stunning photorealistic interior visualizations for every room — living, bedroom, kitchen, and bathroom — with furniture, lighting, and material finishes.',          tags:['Interior','3D Render','Furniture'] },
    { cat:'design',     icon:'💻', name:'AutoCAD Drawing',             desc:'Professional-grade AutoCAD drafting for all types of architectural, electrical, plumbing, and structural drawings with precise dimensions and annotations.',            tags:['AutoCAD','Drafting','Technical'] },
    { cat:'design',     icon:'✏️', name:'Architectural Design',        desc:'Creative, functional architectural designs balancing aesthetics, Vastu compliance, and structural practicality — from concept sketch to final working drawings.',       tags:['Architecture','Design','Concept'] },
    { cat:'approval',   icon:'🏠', name:'Building Plan Approval',      desc:'Complete end-to-end building plan approval service — from document preparation and drawing submission to receiving your final sanctioned plan certificate.',          tags:['Full Service','Residential','Commercial','Industrial'] },
    { cat:'approval',   icon:'📋', name:'CMDA Approval',               desc:'Chennai Metropolitan Development Authority plan approvals handled via the Single Window Portal. We manage the entire online and offline submission process.',          tags:['CMDA','Chennai','Portal'] },
    { cat:'approval',   icon:'🗺️', name:'DTCP Approval',              desc:'Directorate of Town and Country Planning approvals for layouts, buildings, and subdivisions in areas under DTCP jurisdiction across Tamil Nadu.',                     tags:['DTCP','Layout','Tamil Nadu'] },
    { cat:'approval',   icon:'🏛️', name:'GCC Corporation Approval',   desc:'Greater Chennai Corporation building plan approvals including plan scrutiny, fee calculation, inspection co-ordination, and final approval certificate.',              tags:['GCC','Corporation','Chennai'] },
    { cat:'approval',   icon:'🌾', name:'Panchayat Union Approval',    desc:'Panchayat-level building plan approvals for rural and semi-urban plots in Chennai outskirts and Tamil Nadu districts.',                                               tags:['Panchayat','Rural','Outskirts'] },
    { cat:'approval',   icon:'🏙️', name:'Municipality Approval',      desc:'Town Panchayat and Municipal Council building plan approvals across Chennai suburbs including Avadi, Ambattur, Madhavaram, and surrounding areas.',                     tags:['Municipality','Town Panchayat','Suburbs'] },
    { cat:'approval',   icon:'🌍', name:'Land Approval',               desc:'Complete land conversion and land use change approval documentation, including applications, NOC collection, and authority follow-ups.',                                tags:['Land Use','Conversion','NOC'] },
    { cat:'approval',   icon:'🔨', name:'Demolition Approval',         desc:'Safe and legally compliant demolition plan approvals for existing structures — including safety assessments, neighbour NOCs, and authority permissions.',               tags:['Demolition','Safety','Legal'] },
    { cat:'approval',   icon:'✂️', name:'Subdivision Approval',        desc:'Land subdivision and bifurcation approvals with full documentation — plot subdivision plans, patta splitting assistance, and authority clearances.',                  tags:['Subdivision','Bifurcation','Plot'] },
    { cat:'approval',   icon:'🖥️', name:'Single Window Portal',       desc:'Complete CMDA and DTCP Single Window online portal submissions managed by our portal experts — application filing, fee payment, and status tracking.',                 tags:['Online','Portal','CMDA','DTCP'] },
    { cat:'survey',     icon:'📜', name:'Land Regularization',         desc:'Regularization of unapproved layouts and buildings under TNEGA and government amnesty schemes. We handle the complete documentation and submission.',                   tags:['TNEGA','Regularization','Amnesty'] },
    { cat:'survey',     icon:'🔄', name:'Land Reclassification',       desc:'Land use reclassification applications — agricultural to residential or commercial — with patta and EC conversion assistance.',                                        tags:['Reclassification','Agricultural','Conversion'] },
    { cat:'survey',     icon:'📏', name:'Layout & FMB Sketch',         desc:'Accurate Field Measurement Book (FMB) sketches and subdivision layout plans prepared with precise boundary dimensions and survey numbers.',                           tags:['FMB','Layout','Survey'] },
    { cat:'survey',     icon:'📡', name:'Licensed Surveyor',           desc:'Government-licensed land survey services including boundary demarcation, land record verification, area calculation, and survey dispute resolution.',                  tags:['Licensed','Boundary','Demarcation'] },
    { cat:'structural', icon:'🧪', name:'Soil Test',                   desc:'Geotechnical soil investigation and testing at your plot with detailed reports on bearing capacity, soil classification, and foundation recommendations.',             tags:['Geotechnical','Foundation','Report'] },
    { cat:'structural', icon:'⚙️', name:'Structural Drawing & Report', desc:'Certified structural design drawings and licensed-engineer-signed structural reports for all project types — residential, commercial, and multi-storey buildings.',    tags:['Structural','Certified','Engineer Signed'] },
  ];

  const SVC_CAT_META = {
    design:     { label:'Design & Drawing',  icon:'📐' },
    approval:   { label:'Approval Services', icon:'🏛️' },
    survey:     { label:'Survey & Legal',    icon:'📜' },
    structural: { label:'Structural',        icon:'⚙️' },
  };

  let svcActiveFilter = 'all', svcSearchQuery = '';

  function svcRender() {
    const container = document.getElementById('svcServicesContainer');
    const noResults = document.getElementById('svcNoResults');
    container.querySelectorAll('.svc-cat-section').forEach(el => el.remove());

    const filtered = SVC_SERVICES.filter(s => {
      const matchCat    = svcActiveFilter === 'all' || s.cat === svcActiveFilter;
      const matchSearch = !svcSearchQuery
        || s.name.toLowerCase().includes(svcSearchQuery)
        || s.desc.toLowerCase().includes(svcSearchQuery)
        || s.tags.some(t => t.toLowerCase().includes(svcSearchQuery));
      return matchCat && matchSearch;
    });

    if (!filtered.length) { noResults.classList.add('svc-show'); return; }
    noResults.classList.remove('svc-show');

    const grouped = {};
    filtered.forEach(s => { if (!grouped[s.cat]) grouped[s.cat] = []; grouped[s.cat].push(s); });

    Object.entries(grouped).forEach(([cat, items]) => {
      const section = document.createElement('div');
      section.className = 'svc-cat-section';
      const meta = SVC_CAT_META[cat];
      section.innerHTML = `
        <div class="svc-cat-heading">
          <span class="svc-cat-heading-icon">${meta.icon}</span>
          <div><div class="svc-cat-heading-label">${meta.label}</div></div>
          <span class="svc-cat-heading-count">${items.length} service${items.length > 1 ? 's' : ''}</span>
        </div>
        <div class="svc-services-grid" id="svcGrid-${cat}"></div>`;
      container.insertBefore(section, noResults);
      const grid = section.querySelector(`#svcGrid-${cat}`);

      items.forEach((svc, i) => {
        const card = document.createElement('div');
        card.className = 'svc-card';
        card.style.transitionDelay = `${i * 0.06}s`;
        card.innerHTML = `
          <div class="svc-card-top">
            <div class="svc-card-icon">${svc.icon}</div>
            <span class="svc-card-cat">${SVC_CAT_META[svc.cat].label}</span>
          </div>
          <div class="svc-card-name">${svc.name}</div>
          <div class="svc-card-desc">${svc.desc}</div>
          <div class="svc-card-tags">${svc.tags.map(t => `<span class="svc-tag">${t}</span>`).join('')}</div>
          <div class="svc-card-cta"><span>Get a Free Quote</span><div class="svc-card-cta-arrow">→</div></div>`;
        card.addEventListener('click', () => { window.location.href = 'contact.html'; });
        grid.appendChild(card);
      });
    });

    requestAnimationFrame(() => {
      const obs = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('svc-visible'); obs.unobserve(e.target); } });
      }, { threshold: 0.08 });
      container.querySelectorAll('.svc-card').forEach(c => obs.observe(c));
    });
  }

  /* counts */
  function svcUpdateCounts() {
    ['design','approval','survey','structural'].forEach(cat => {
      const el = document.getElementById('svcCnt' + cat.charAt(0).toUpperCase() + cat.slice(1));
      if (el) el.textContent = SVC_SERVICES.filter(s => s.cat === cat).length;
    });
    const allEl = document.getElementById('svcCntAll');
    if (allEl) allEl.textContent = SVC_SERVICES.length;
  }

  document.querySelectorAll('.svc-ftab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.svc-ftab').forEach(t => t.classList.remove('svc-active'));
      tab.classList.add('svc-active');
      svcActiveFilter = tab.dataset.cat;
      svcRender();
    });
  });

  const _svcSearch = document.getElementById('svcSearch');
  if (_svcSearch) _svcSearch.addEventListener('input', e => { svcSearchQuery = e.target.value.toLowerCase().trim(); svcRender(); });

  /* svc-reveal observer */
  const _svcRevealObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('svc-visible'); _svcRevealObs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.svc-reveal, .svc-reveal-left, .svc-ps').forEach(el => _svcRevealObs.observe(el));

  svcUpdateCounts();
  svcRender();
}


/* ══════════════════════════════════════
   5. CONTACT PAGE
══════════════════════════════════════ */
if (document.getElementById('contactEnquiryForm')) {

  /* ── FAQ ── */
  const CONTACT_FAQS = [
    { q: 'How quickly will you respond to my enquiry?',             a: 'We respond to all web enquiries within 24 hours on working days. For faster response, WhatsApp us directly at +91 82485 54031 — our team is available 24/7 on WhatsApp and typically responds within 30 minutes.' },
    { q: 'Is the first consultation really free?',                  a: 'Yes, completely free. We\'ll review your land documents, discuss your project requirements, identify the correct approval authority for your location, and give you a clear overview of the process — all at zero cost and zero obligation.' },
    { q: 'Do you visit client sites, or is everything handled remotely?', a: 'We do both. Most initial discussions happen over phone/WhatsApp. For detailed projects, we arrange a site visit by our licensed engineer. For outstation projects (outside Chennai), site visits are scheduled in advance.' },
    { q: 'Which areas in Chennai and Tamil Nadu do you cover?',     a: 'We operate across all areas of Chennai — including CMDA, GCC, DTCP, and Panchayat zones. Outside Chennai, we cover 30+ districts including Coimbatore, Madurai, Trichy, Salem, Vellore, Tirunelveli, and more.' },
    { q: 'What documents should I bring or share when I contact you?', a: 'If you have them handy: Sale deed / Parent deed, Patta & Chitta, FMB sketch, and Encumbrance Certificate (EC). Don\'t worry if you don\'t have all of them — we\'ll guide you on exactly what\'s needed after our initial discussion.' },
    { q: 'Do you handle all government office visits on my behalf?', a: 'Yes. We handle all office visits, document submissions, portal filings, and follow-ups. You only need to sign certain documents when required. We keep you updated at every stage via WhatsApp, call, or email.' },
    { q: 'Can I visit your office without an appointment?',         a: 'Walk-ins are welcome at both our Redhills and Kolathur offices between 9 AM and 7 PM, Monday to Sunday. However, we recommend calling ahead so we can ensure the right team member is available for your specific requirement.' },
  ];

  const _cfaqList = document.getElementById('faqList');
  if (_cfaqList) {
    CONTACT_FAQS.forEach(f => {
      const item = document.createElement('div');
      item.className = 'cfaq-item';
      item.innerHTML = `<div class="cfaq-question"><span>${f.q}</span><div class="cfaq-icon">+</div></div><div class="cfaq-answer">${f.a}</div>`;
      item.querySelector('.cfaq-question').addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        _cfaqList.querySelectorAll('.cfaq-item').forEach(el => el.classList.remove('open'));
        if (!isOpen) item.classList.add('open');
      });
      _cfaqList.appendChild(item);
    });
  }

  /* ── Enquiry form ── */
  document.getElementById('contactEnquiryForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const btn = document.getElementById('enquirySubmitBtn');
    const txt = document.getElementById('enquirySubmitText');
    const name    = document.getElementById('name')?.value.trim();
    const phone   = document.getElementById('phone')?.value.trim();
    const service = document.getElementById('service')?.value;
    if (!name || !phone || !service) {
      btn.style.background = '#ef4444';
      if (txt) txt.textContent = '⚠ Please fill all required fields';
      setTimeout(() => { btn.style.background = ''; if (txt) txt.textContent = 'Send Enquiry ✉'; }, 2500);
      return;
    }
    btn.disabled = true;
    btn.classList.add('loading');
    if (txt) txt.textContent = '⏳ Sending your enquiry...';
    setTimeout(() => {
      btn.classList.remove('loading');
      btn.classList.add('success');
      if (txt) txt.textContent = '✅ Enquiry Sent Successfully!';
      this.reset();
      setTimeout(() => { btn.classList.remove('success'); btn.disabled = false; if (txt) txt.textContent = 'Send Enquiry ✉'; }, 4500);
    }, 1800);
  });
}


/* ══════════════════════════════════════
   6. PROJECTS PAGE
══════════════════════════════════════ */
if (document.getElementById('prjContainer')) {

  const PROJECTS = [
    { cat:'residential', featured:true,  badge:'prj-approved', badgeLabel:'Approved', img:'assets/img/gallery/1-17.jpg',       name:'Luxury Villa — Adyar',          desc:'A premium G+1 residential villa with photorealistic 3D design, CMDA-approved drawings, and full structural engineering. Delivered in 52 days.',                                     tags:['CMDA','G+1','4 BHK','Vastu'] },
    { cat:'commercial',  featured:false, badge:'prj-premium',  badgeLabel:'Premium',  img:'assets/img/gallery/1-20.jpg',        name:'Commercial Complex — T.Nagar',   desc:'Multi-storey commercial building with 6 shop units on the ground floor and 3 office floors. GCC compliant with fire NOC.',                                                         tags:['GCC','G+3','Commercial','Fire NOC'] },
    { cat:'approval',    featured:false, badge:'prj-approved', badgeLabel:'Approved', img:'assets/img/gallery/shop.jpeg',       name:'CMDA Approved — Velachery',      desc:'Complete end-to-end CMDA plan approval for a 2400 sqft residential plot. Application to certificate in 48 days.',                                                                 tags:['CMDA','Residential','2400 sqft','Fast Track'] },
    { cat:'residential', featured:false, badge:'',             badgeLabel:'',         img:'assets/img/gallery/bed 2 v1.jpg',    name:'Modern Home — OMR',              desc:'Contemporary single-floor home with open kitchen, 3 BHK, attached bathrooms, and a rear garden on a 40×60 plot.',                                                               tags:['OMR','3 BHK','Single Floor','Garden'] },
    { cat:'3d',          featured:false, badge:'prj-premium',  badgeLabel:'Premium',  img:'assets/img/gallery/CLoth shop 03.jpg', name:'Interior — Nungambakkam',      desc:'High-end 3D interior design with custom furniture placement, luxury material finishes, and photorealistic renders for a 3000 sqft apartment.',                                     tags:['3D Interior','Luxury','3000 sqft','Render'] },
    { cat:'residential', featured:false, badge:'prj-approved', badgeLabel:'Approved', img:'assets/img/gallery/view.jpeg',       name:'Villa Project — ECR',            desc:'Beachside villa design with passive ventilation, double-height living, and Vastu orientation. DTCP-approved within 60 days.',                                                      tags:['DTCP','ECR','Vastu','Villa'] },
    { cat:'layout',      featured:false, badge:'prj-approved', badgeLabel:'Approved', img:'assets/img/gallery/H1.jpg',          name:'DTCP Layout — Tambaram',         desc:'Full residential layout subdivision with 22 plots, internal road network, drainage plan, and DTCP sanctioned approval.',                                                            tags:['DTCP','Layout','22 Plots','Subdivision'] },
    { cat:'3d',          featured:false, badge:'',             badgeLabel:'',         img:'assets/img/gallery/V3-18.jpg',       name:'Kitchen Interior — Anna Nagar',   desc:'Kitchen interior design with open-plan space, modular kitchen with all amenities, and elegant finishes.',                                          tags:['3D Design','Kitchen','residential','Interior'] },
    { cat:'residential',  featured:false, badge:'',             badgeLabel:'',         img:'assets/img/gallery/pooja.jpeg',      name:'Modern Home — Perungudi',     desc:'Architectural drawings and structural design for a modern home pooja room with all structural and aesthetic considerations.',                                                  tags:['residential','3 BHK','architectural'] },
    { cat:'residential', featured:false, badge:'prj-approved', badgeLabel:'Approved', img:'assets/img/gallery/USHA RANI.jpeg',  name:'Villa — Avadi',              desc:'Compact 1200 sqft villa house design with Vastu compliance, solar passive cooling strategy, and Panchayat approval.',                                                               tags:[' Villa House','1200 sqft','Solar'] },
  ];

const PDF_DOCS = [
  { icon:'📄', name:'Plan Approval',     sub:'Approval certificate sample',   file:'DCR920252HVB8 (1).pdf' },
  { icon:'📝', name:'DTCP Approval Notice',        sub:'Government approval guidance',  file:'buildingapproval.pdf' },
  { icon:'📑', name:'Planning Permission',  sub:'Residential permit copy',       file:'planningpermission.pdf' },
  { icon:'🏗️', name:'Building Permit Approval',    sub:'Building Permit Approval',       file:'NARMADHA approval.pdf' },
  { icon:'📘', name:'Construction Permit', sub:'Construction permit order',    file:'permit.pdf' },
  { icon:'📂', name:'Plan Approval',          sub:'Plan approval order',  file:'planapprovalletter.pdf' },
];

const PDF_BASE = 'assets/img/pdf/approval/';

  const PLANS = [
    { badge:'approved',    badgeLabel:'Approved',    type:'Residential · Ground Floor',   name:'1200 Sqft Ground Floor',     desc:'Compact ground floor with open living-dining, 2 bedrooms, and a private pooja room — ideal for 30×40 plots.',                                         tags:['2 BHK','1200 sqft','G Floor'],   img:'assets/img/pdf/balaji.jpg' },
    { badge:'approved',    badgeLabel:'Approved',    type:'Residential · Permit Copy',    name:'Singaravelu Nagar Approval', desc:'Approved residential permit — DTCP compliant with setback and FAR requirements fully met.',                                                    tags:['2 BHK','DTCP','Residential'],    img:'assets/img/pdf/balajidwg.jpg' },
    { badge:'residential', badgeLabel:'Residential', type:'Residential · 2 BHK',         name:'1500 Sqft Family Home',      desc:'Spacious 2 BHK with large living hall, modular kitchen, utility room, and a front verandah for growing families.',                             tags:['2 BHK','1500 sqft','Verandah'],  img:'assets/img/pdf/balajiFF.jpg' },
    { badge:'residential', badgeLabel:'Commercial',  type:'Commercial · Ground Floor',    name:'Shop-Cum-Office Plan',       desc:'Ground-floor commercial with 3 shop units and 1st-floor office — optimised for main road visibility with CMDA compliance.',                    tags:['3 Shops','CMDA','G+1'],          img:'assets/img/pdf/singaravelu.jpg' },
  ];

  let prjActiveFilter = 'all';

  function prjUpdateCounts() {
    ['residential','commercial','3d','layout','approval'].forEach(c => {
      const el = document.getElementById('prjCnt' + c.charAt(0).toUpperCase() + c.slice(1));
      if (el) el.textContent = PROJECTS.filter(p => p.cat === c).length;
    });
    const allEl = document.getElementById('prjCntAll');
    if (allEl) allEl.textContent = PROJECTS.length;
  }

  function prjRender() {
    const container = document.getElementById('prjContainer');
    const noResults = document.getElementById('prjNoResults');
    container.querySelectorAll('.prj-grid').forEach(el => el.remove());

    const filtered = prjActiveFilter === 'all' ? PROJECTS : PROJECTS.filter(p => p.cat === prjActiveFilter);
    if (!filtered.length) { noResults.classList.add('prj-show'); return; }
    noResults.classList.remove('prj-show');

    const grid = document.createElement('div');
    grid.className = 'prj-grid';
    container.insertBefore(grid, noResults);

    filtered.forEach((proj, i) => {
      const card = document.createElement('div');
      card.className = 'prj-card' + (i === 0 && prjActiveFilter === 'all' ? ' prj-featured' : '');
      card.style.transitionDelay = `${i * 0.07}s`;
      card.innerHTML = `
        <div class="prj-img-wrap">
          <img src="${proj.img}" alt="${proj.name}" loading="${i < 3 ? 'eager' : 'lazy'}">
          <div class="prj-overlay"><div class="prj-overlay-btn">Get Quote →</div></div>
          ${proj.badge ? `<span class="prj-badge ${proj.badge}">${proj.badgeLabel}</span>` : ''}
        </div>
        <div class="prj-body">
          <div class="prj-cat">${proj.cat === '3d' ? '3D Design' : proj.cat.charAt(0).toUpperCase() + proj.cat.slice(1)}</div>
          <div class="prj-name">${proj.name}</div>
          <div class="prj-desc">${proj.desc}</div>
          <div class="prj-meta">${proj.tags.map(t => `<span class="prj-tag">${t}</span>`).join('')}</div>
        </div>`;
      card.addEventListener('click', () => window.location.href = 'contact.html');
      grid.appendChild(card);
    });

    requestAnimationFrame(() => {
      const obs = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('prj-visible'); obs.unobserve(e.target); } });
      }, { threshold: 0.06 });
      grid.querySelectorAll('.prj-card').forEach(c => obs.observe(c));
    });
  }

function prjRenderPDFs() {
  const grid = document.getElementById('prjPdfGrid');
  if (!grid) return;
  grid.innerHTML = '';  // clear first to prevent duplicates
  PDF_DOCS.forEach((doc, i) => {
    const card = document.createElement('a');
    card.className = 'prj-pdf-card';
    card.href = PDF_BASE + doc.file;
    card.target = '_blank';
    card.rel = 'noopener noreferrer';
    card.style.transitionDelay = `${i * 0.08}s`;
    card.innerHTML = `
      <div class="prj-pdf-icon">${doc.icon}</div>
      <div class="prj-pdf-info">
        <div class="prj-pdf-name">${doc.name}</div>
        <div class="prj-pdf-sub">${doc.sub}</div>
      </div>
      <div class="prj-pdf-arrow">↗</div>`;
    grid.appendChild(card);
  });
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('prj-visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.08 });
  grid.querySelectorAll('.prj-pdf-card').forEach(c => obs.observe(c));
}

  function prjRenderPortfolio() {
    const grid = document.getElementById('prjPortfolioGrid');
    if (!grid) return;
    PLANS.forEach((plan, i) => {
      const card = document.createElement('div');
      card.className = 'prj-plan-card';
      card.style.transitionDelay = `${i * 0.06}s`;
      card.innerHTML = `
        <div class="prj-plan-img">
          <img src="${plan.img}" alt="${plan.name}" loading="lazy">
          <span class="prj-plan-badge ${plan.badge}">${plan.badgeLabel}</span>
        </div>
        <div class="prj-plan-body">
          <div class="prj-plan-type">${plan.type}</div>
          <div class="prj-plan-name">${plan.name}</div>
          <div class="prj-plan-desc">${plan.desc}</div>
          <div class="prj-plan-tags">${plan.tags.map(t => `<span class="prj-plan-tag">${t}</span>`).join('')}</div>
          <div class="prj-plan-cta"><span>Get Your Plan</span><div class="prj-plan-arrow">→</div></div>
        </div>`;
      card.addEventListener('click', () => window.location.href = 'contact.html');
      grid.appendChild(card);
    });
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('prj-visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.06 });
    grid.querySelectorAll('.prj-plan-card').forEach(c => obs.observe(c));
  }

  document.querySelectorAll('.prj-ftab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.prj-ftab').forEach(t => t.classList.remove('prj-active'));
      tab.classList.add('prj-active');
      prjActiveFilter = tab.dataset.cat;
      prjRender();
    });
  });

  function prjAnimateCounter(el) {
    const target = parseInt(el.dataset.target);
    const start  = performance.now();
    (function u(now) {
      const p = Math.min((now - start) / 1800, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(ease * target).toLocaleString() + (target >= 100 ? '+' : '');
      if (p < 1) requestAnimationFrame(u);
      else el.textContent = target.toLocaleString() + (target >= 100 ? '+' : '');
    })(performance.now());
  }

  const _prjHiwObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('prj-visible'); _prjHiwObs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.prj-hiw-step').forEach(el => _prjHiwObs.observe(el));

  document.querySelectorAll('.prj-stats-bar').forEach(el => {
    new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.querySelectorAll('.prj-counter').forEach(c => { if (!c.dataset.animated) { c.dataset.animated = '1'; prjAnimateCounter(c); } });
        }
      });
    }, { threshold: 0.3 }).observe(el);
  });

  prjUpdateCounts();
  prjRender();
  prjRenderPDFs();
  prjRenderPortfolio();
}


/* ══════════════════════════════════════
   7. WORKFLOW PAGE
══════════════════════════════════════ */
if (document.getElementById('wfStepCards')) {

  const WF_STEPS = [
    { num:'01', icon:'📞', phase:'Initial Phase',   title:'Free Consultation & Site Assessment',          desc:'Call or WhatsApp us — our approval experts assess your land, project type, plot location, and identify the correct approval authority at absolutely zero cost to you.',     items:['Phone / WhatsApp Consultation','Plot Location Assessment','Authority Identification','Initial Document Checklist','Quotation Provided'] },
    { num:'02', icon:'🔍', phase:'Research Phase',  title:'Document Review & Feasibility Check',          desc:'We review your FMB sketches, Encumbrance Certificate, Patta, Chitta, and zoning rules to identify exactly what\'s needed and flag any issues before work begins.',         items:['FMB Sketch Verification','EC & Patta Review','Zoning Regulation Check','Setback & FAR Calculation','Issue Identification'] },
    { num:'03', icon:'📐', phase:'Design Phase',    title:'Architectural Design & Drawing Preparation',   desc:'Our licensed architects prepare all required drawings — 2D floor plans, 3D elevations, structural drawings, and Vastu-compliant layouts — precisely meeting the authority\'s submission standards.', items:['2D AutoCAD Floor Plans','3D Exterior Elevation','Structural Drawing','Vastu Compliance','Electrical & Plumbing Layout','NBC-Compliant Design'] },
    { num:'04', icon:'📋', phase:'Approval Phase',  title:'Application Filing & Government Liaison',      desc:'We compile your complete document package, submit via the Single Window Portal (where applicable), and personally follow up with the authority — handling all queries, objections, and inspection visits.', items:['Online Portal Submission','Document Package Filing','Fee Payment Assistance','Inspection Coordination','Objection Handling','Regular Status Updates'] },
    { num:'05', icon:'✅', phase:'Delivery Phase',  title:'Certificate Delivery & Project Handover',      desc:'Once approved, you receive your sanctioned plans and official certificates — digitally as PDF and as certified hard copies. We remain available for any post-approval support you need.', items:['Approved Plan Certificate','Certified Hard Copies','Digital PDF Delivery','Post-Approval Support','Completion Certificate Guidance'] },
  ];

  const WF_JOURNEY = [
    { ico:'📞', label:'Initial Call',      lit:true  },
    { ico:'🔍', label:'Site Research',     lit:true  },
    { ico:'📐', label:'Design & Drawing',  lit:true  },
    { ico:'📋', label:'Filing & Portal',   lit:false },
    { ico:'🏛️', label:'Govt. Review',     lit:false },
    { ico:'✅', label:'Certificate Issued',lit:false },
    { ico:'🏡', label:'Construction Begins',lit:false },
  ];

  const WF_AUTHORITIES = [
    { icon:'🏙️', name:'CMDA',           region:'Chennai Metropolitan Development Authority — covers Chennai city and surrounding metropolitan area via the Single Window Portal.',                 time:'⏱ 30–60 Days', docs:['Sale deed / parent deed','Patta & Chitta','FMB sketch','EC (15 years)','Aadhar Card'] },
    { icon:'🗺️', name:'DTCP',           region:'Directorate of Town & Country Planning — for towns, municipalities and layouts across Tamil Nadu outside the CMDA zone.',                       time:'⏱ 45–90 Days', docs:['Sale deed','Patta & Chitta','FMB sketch','NOC from authorities','Survey sketch'] },
    { icon:'🏛️', name:'GCC Corporation',region:'Greater Chennai Corporation — covers buildings within the core Chennai city corporation limits.',                                                 time:'⏱ 30–45 Days', docs:['Title deed','Property tax receipt','FMB / topo sketch','EC certificate','Architect certificate'] },
    { icon:'🌾', name:'Panchayat Union', region:'Rural and semi-urban plots on the outskirts of Chennai and across Tamil Nadu districts.',                                                        time:'⏱ 15–30 Days', docs:['Sale deed','Patta','Chitta & Adangal','FMB sketch','ID proof'] },
    { icon:'🏘️', name:'Municipality',   region:'Municipal Council areas including Avadi, Ambattur, Madhavaram, and other Chennai suburban municipalities.',                                      time:'⏱ 20–45 Days', docs:['Title documents','Tax receipts','FMB sketch','NOC if required','Building drawings'] },
  ];

  const WF_DOC_GROUPS = [
    { icon:'📜', title:'Land Documents',       sub:'Required for all approval types',    items:[{name:'Sale Deed / Parent Deed',note:'Original and copy required'},{name:'Patta & Chitta',note:'Latest version from Tahsildar office'},{name:'Adangal',note:'Current possession certificate'},{name:'FMB Sketch',note:'Field Measurement Book from Survey dept.'},{name:'Encumbrance Certificate (EC)',note:'Minimum 15 years history'}] },
    { icon:'🪪', title:'Owner Identity',        sub:'KYC documents for the applicant',    items:[{name:'Aadhar Card',note:'All owners / co-owners'},{name:'PAN Card',note:'Required for fee payment above threshold'},{name:'Passport-size Photographs',note:'2 copies of the owner'},{name:'Mobile Number linked to Aadhar',note:'For OTP verification on portals'}] },
    { icon:'🏗️', title:'Site & Building Details',sub:'For drawing preparation',          items:[{name:'Plot Dimensions',note:'Length × Width and North direction'},{name:'Road Width',note:'Abutting road width in metres'},{name:'Number of Floors Planned',note:'Ground + upper floors'},{name:'Proposed Use',note:'Residential / Commercial / Industrial'}] },
    { icon:'📋', title:'Additional Documents',  sub:'Situation-specific requirements',    items:[{name:'Property Tax Receipt',note:'If an existing structure is present'},{name:'NOC from Neighbours',note:'Required for some demolition cases'},{name:'Power of Attorney',note:'If owner is represented by another'},{name:'Previous Approval Copy',note:'If building was previously approved'}] },
  ];

  const WF_FAQS = [
    { q:'How long does a building plan approval take?',          a:'Timeline varies by authority: CMDA approvals take 30–60 days, DTCP 45–90 days, GCC 30–45 days, Municipality 20–45 days, and Panchayat 15–30 days. Our active follow-ups and strong relationships with authorities ensure you get results at the faster end of these ranges.' },
    { q:'Can you handle approval for agricultural land?',        a:'Agricultural land needs to be converted to residential or commercial use before building approval. We handle the full land reclassification process — from the conversion application to the final patta update — before proceeding with building plan approval.' },
    { q:'Do I need to visit any government office?',             a:'In most cases, no. We handle all office visits, document submissions, and in-person follow-ups on your behalf. You will only need to sign specific documents at key milestones. We keep you fully updated via WhatsApp throughout.' },
    { q:'What is the cost for approval services?',               a:'Our fee depends on the approval authority, plot size, built-up area, and number of floors. We provide a complete transparent quotation before starting any work — with a full breakdown of our fees and the government fees involved. No hidden charges, ever.' },
    { q:'What happens if the approval is rejected?',             a:'Rejections are rare with our 98% success rate, but if it does occur we analyse the objections, rectify the drawings or documents, and resubmit at no additional charge for the same project. We stand by our work.' },
    { q:'Do you also help with Vastu compliance?',               a:'Yes. All our architectural designs can be made Vastu-compliant on request. Our architects are trained in Vastu Shastra and will incorporate the appropriate orientation, room placement, and entry positions into your drawing without compromising on functionality or approvals.' },
    { q:'Can I make changes to the design after approval?',      a:'Minor internal changes (partition walls, fixture positions) generally don\'t require re-approval. Structural changes, additions of floors, or external elevation changes require a plan revision and re-approval. We help you assess what needs authority sign-off.' },
    { q:'Do you provide soil test services?',                    a:'Yes. We offer geotechnical soil investigation and testing at your plot site. This includes bearing capacity tests, soil classification, and a detailed report with foundation recommendations — essential for structural design and required by some authorities.' },
  ];

  function wfRenderSteps() {
    const c = document.getElementById('wfStepCards');
    WF_STEPS.forEach((s, i) => {
      const card = document.createElement('div');
      card.className = 'wf-step-card';
      card.style.transitionDelay = `${i * 0.1}s`;
      card.innerHTML = `
        <div class="wf-step-num-col"><div class="wf-step-big-num">${s.num}</div><div class="wf-step-big-ico">${s.icon}</div></div>
        <div class="wf-step-card-body">
          <div class="wf-step-card-phase">${s.phase}</div>
          <div class="wf-step-card-title">${s.title}</div>
          <div class="wf-step-card-desc">${s.desc}</div>
          <div class="wf-step-card-tags">${s.items.map(it => `<div class="wf-step-tag"><span class="wf-dot"></span>${it}</div>`).join('')}</div>
        </div>`;
      c.appendChild(card);
    });
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.08 });
    c.querySelectorAll('.wf-step-card').forEach(el => obs.observe(el));
  }

  function wfRenderJourney() {
    const track = document.getElementById('wfJourneyTrack');
    if (!track) return;
    WF_JOURNEY.forEach((js, i) => {
      const step = document.createElement('div');
      step.className = 'wf-jstep';
      step.style.transitionDelay = `${i * 0.1}s`;
      step.innerHTML = `<div class="wf-jstep-circle ${js.lit ? 'lit' : ''}"><span class="wf-jstep-ico">${js.ico}</span></div><div class="wf-jstep-label">${js.label}</div><div class="wf-jstep-arrow">›</div>`;
      track.appendChild(step);
    });
    new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          track.querySelectorAll('.wf-jstep').forEach((s, i) => setTimeout(() => s.classList.add('visible'), i * 120));
        }
      });
    }, { threshold: 0.2 }).observe(track);
  }

  function wfRenderAuthorities() {
    const grid = document.getElementById('wfAuthGrid');
    if (!grid) return;
    WF_AUTHORITIES.forEach((a, i) => {
      const card = document.createElement('div');
      card.className = 'wf-auth-card';
      card.style.transitionDelay = `${i * 0.1}s`;
      card.innerHTML = `
        <div class="wf-auth-icon-wrap">${a.icon}</div>
        <div class="wf-auth-name">${a.name}</div>
        <div class="wf-auth-region">${a.region}</div>
        <div class="wf-auth-time">${a.time}</div>
        <div class="wf-auth-docs">
          <div class="wf-auth-docs-label">Key Documents Needed</div>
          <div class="wf-auth-doc-list">${a.docs.map(d => `<div class="wf-auth-doc-item">${d}</div>`).join('')}</div>
        </div>`;
      grid.appendChild(card);
    });
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.08 });
    grid.querySelectorAll('.wf-auth-card').forEach(c => obs.observe(c));
  }

  function wfRenderDocs() {
    const grid = document.getElementById('wfDocsGrid');
    if (!grid) return;
    WF_DOC_GROUPS.forEach((group, i) => {
      const div = document.createElement('div');
      div.className = 'wf-docs-group';
      div.style.transitionDelay = `${i * 0.1}s`;
      div.innerHTML = `
        <div class="wf-docs-group-header">
          <div class="wf-docs-group-icon">${group.icon}</div>
          <div><div class="wf-docs-group-title">${group.title}</div><div class="wf-docs-group-sub">${group.sub}</div></div>
        </div>
        ${group.items.map(item => `<div class="wf-doc-item"><div class="wf-doc-check">✓</div><div><div class="wf-doc-name">${item.name}</div><div class="wf-doc-note">${item.note}</div></div></div>`).join('')}`;
      grid.appendChild(div);
    });
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.08 });
    grid.querySelectorAll('.wf-docs-group').forEach(c => obs.observe(c));
  }

  function wfRenderFAQ() {
    const list = document.getElementById('wfFaqList');
    if (!list) return;
    WF_FAQS.forEach(f => {
      const item = document.createElement('div');
      item.className = 'wf-faq-item';
      item.innerHTML = `<div class="wf-faq-q"><span>${f.q}</span><div class="wf-faq-icon">+</div></div><div class="wf-faq-a">${f.a}</div>`;
      item.querySelector('.wf-faq-q').addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        list.querySelectorAll('.wf-faq-item').forEach(el => el.classList.remove('open'));
        if (!isOpen) item.classList.add('open');
      });
      list.appendChild(item);
    });
  }

  /* Tab nav */
  document.querySelectorAll('.wf-tnav').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.wf-tnav').forEach(t => t.classList.remove('active'));
      btn.classList.add('active');
      const target = document.getElementById(btn.dataset.target);
      if (target) window.scrollTo({ top: target.offsetTop - 120, behavior: 'smooth' });
    });
  });

  const WF_SECTION_IDS = ['wf-overview','wf-steps','wf-journey','wf-authorities','wf-documents','wf-faq'];
  const WF_TAB_MAP = { 'wf-overview':0, 'wf-steps':1, 'wf-journey':2, 'wf-authorities':4, 'wf-documents':3, 'wf-faq':5 };
  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 160;
    WF_SECTION_IDS.forEach(id => {
      const el = document.getElementById(id);
      if (el && scrollPos >= el.offsetTop && scrollPos < el.offsetTop + el.offsetHeight) {
        document.querySelectorAll('.wf-tnav').forEach(t => t.classList.remove('active'));
        const tabs = document.querySelectorAll('.wf-tnav');
        const idx = WF_TAB_MAP[id];
        if (idx !== undefined && tabs[idx]) tabs[idx].classList.add('active');
      }
    });
  }, { passive: true });

  wfRenderSteps();
  wfRenderJourney();
  wfRenderAuthorities();
  wfRenderDocs();
  wfRenderFAQ();
}


/* ══════════════════════════════════════
   8. ABOUT PAGE
══════════════════════════════════════ */
if (document.getElementById('abpgMarqueeTrack')) {

  /* ── Stats marquee ── */
  const ABPG_MARQUEE = [
    { num:'2700+', lbl:'Happy Clients' }, { num:'7+', lbl:'Years Experience' },
    { num:'13,500+', lbl:'Designs Delivered' }, { num:'99.8%', lbl:'Approval Rate' },
    { num:'30+', lbl:'Districts Served' }, { num:'100%', lbl:'Legal Compliance' },
    { num:'1000+', lbl:'Projects Completed' }, { num:'5★', lbl:'Client Rating' },
  ];
  const _abpgTrack = document.getElementById('abpgMarqueeTrack');
  if (_abpgTrack) {
    [...ABPG_MARQUEE, ...ABPG_MARQUEE].forEach((d, i) => {
      const item = document.createElement('div');
      item.className = 'abpg-mq-item';
      item.innerHTML = `<div class="abpg-mq-num">${d.num}</div><div class="abpg-mq-lbl">${d.lbl}</div>`;
      _abpgTrack.appendChild(item);
      if (i < ABPG_MARQUEE.length * 2 - 1) {
        const div = document.createElement('div');
        div.className = 'abpg-mq-divider';
        div.textContent = '✦';
        _abpgTrack.appendChild(div);
      }
    });
  }

  /* ── Preloader (about) ── */
  const _abpgPl = document.getElementById('preloader');
  if (_abpgPl) {
    window.addEventListener('load', () => {
      setTimeout(() => _abpgPl.classList.add('fade-out'), 800);
    });
  }
}