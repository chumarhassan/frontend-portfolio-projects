// ============================================
// ROOTS GROUP — MAIN INTERACTIONS
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  const safeSessionStorage = (() => {
    try {
      const storage = window.sessionStorage;
      const probeKey = '__roots_splash_probe__';
      storage.setItem(probeKey, '1');
      storage.removeItem(probeKey);
      return storage;
    } catch (error) {
      return null;
    }
  })();

  function hideSplash(splash) {
    if (!splash || splash.dataset.hidden === 'true') return;
    splash.dataset.hidden = 'true';
    splash.style.animation = 'splashExit 0.6s ease forwards';
    setTimeout(() => {
      splash.style.display = 'none';
    }, 600);
  }

  /* 1. PAGE FADE-IN */
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.4s ease';
  requestAnimationFrame(() => { document.body.style.opacity = '1'; });

  /* 2. PAGE TRANSITIONS ON LINK CLICK */
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href]');
    if (!link) return;
    const href = link.getAttribute('href');
    const isInternal = href && !href.startsWith('#') && !href.startsWith('http') && !href.startsWith('mailto') && !href.startsWith('tel') && !href.startsWith('javascript');
    if (isInternal) {
      e.preventDefault();
      document.body.style.opacity = '0';
      setTimeout(() => { window.location.href = href; }, 300);
    }
  });

  /* 3. SPLASH SCREEN (index.html only) */
  const splash = document.getElementById('splash-screen');
  if (splash) {
    const hasSeenSplash = safeSessionStorage?.getItem('roots-splash-seen') === 'true';
    if (hasSeenSplash) {
      splash.dataset.hidden = 'true';
      splash.style.display = 'none';
    } else {
      const fill = splash.querySelector('.splash-bar-fill');
      if (fill) fill.style.animation = 'loadBar 2.8s ease forwards';
      setTimeout(() => {
        hideSplash(splash);
        safeSessionStorage?.setItem('roots-splash-seen', 'true');
      }, 3000);
    }
  }

  /* 4. SCROLL REVEAL */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach(el => observer.observe(el));
  }

  /* 5. ANIMATED COUNTERS */
  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
  function animateCounter(el) {
    const target   = parseFloat(el.dataset.target);
    const suffix   = el.dataset.suffix || '';
    const prefix   = el.dataset.prefix || '';
    const duration = 2000;
    const isFloat  = String(target).includes('.');
    let startTime  = null;
    function tick(ts) {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const val = easeOutCubic(progress) * target;
      el.textContent = prefix + (isFloat ? val.toFixed(1) : Math.floor(val)) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  const counters = document.querySelectorAll('.counter');
  if (counters.length) {
    const cObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.counted) {
          entry.target.dataset.counted = 'true';
          animateCounter(entry.target);
          cObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(el => cObserver.observe(el));
  }

  /* 6. SKILL BARS */
  const skillBars = document.querySelectorAll('.skill-bar__fill');
  if (skillBars.length) {
    const sObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target.dataset.width;
          entry.target.style.width = target;
          sObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    skillBars.forEach(b => sObserver.observe(b));
  }

  /* 7. PARALLAX HERO */
  const hero = document.querySelector('.hero');
  if (hero && window.innerWidth > 768) {
    window.addEventListener('scroll', () => {
      hero.style.backgroundPositionY = `calc(50% + ${window.scrollY * 0.35}px)`;
    }, { passive: true });
  }

  /* 8. TESTIMONIAL CAROUSEL */
  document.querySelectorAll('.testimonial-carousel').forEach(carousel => {
    const track  = carousel.querySelector('.carousel-track');
    const slides = carousel.querySelectorAll('.carousel-slide');
    const prev   = carousel.querySelector('.carousel-prev');
    const next   = carousel.querySelector('.carousel-next');
    const dotsEl = carousel.querySelector('.carousel-dots');
    if (!track || !slides.length) return;

    let current = 0;
    const total = slides.length;
    const dots  = [];

    if (dotsEl) {
      slides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('aria-label', `Slide ${i + 1}`);
        dot.addEventListener('click', () => goTo(i));
        dotsEl.appendChild(dot);
        dots.push(dot);
      });
    }

    function goTo(idx) {
      current = (idx + total) % total;
      track.style.transform = `translateX(-${current * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
    }

    prev?.addEventListener('click', () => goTo(current - 1));
    next?.addEventListener('click', () => goTo(current + 1));

    let timer = setInterval(() => goTo(current + 1), 5000);
    carousel.addEventListener('mouseenter', () => clearInterval(timer));
    carousel.addEventListener('mouseleave', () => { timer = setInterval(() => goTo(current + 1), 5000); });
  });

  /* 9. TABS */
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(target)?.classList.add('active');
    });
  });
  // Activate first tab by default
  document.querySelector('.tab-btn')?.click();

  /* 10. ACCORDION */
  document.querySelectorAll('.accordion-item').forEach(item => {
    const header = item.querySelector('.accordion-header');
    const body   = item.querySelector('.accordion-body');
    if (!header || !body) return;
    header.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.accordion-item.open').forEach(open => {
        open.classList.remove('open');
        open.querySelector('.accordion-body').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });

});
