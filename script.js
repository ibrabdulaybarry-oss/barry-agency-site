(() => {
  'use strict';

  const header = document.getElementById('site-header');
  const heroSection = document.getElementById('hero-section');
  const scrollProgress = document.getElementById('scroll-progress');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerLinks = document.querySelectorAll('[data-drawer-link]');
  const navLinks = document.querySelectorAll('.nav-link');
  const backToTopBtn = document.getElementById('back-to-top');
  const revealElements = document.querySelectorAll('.reveal');
  const processTimeline = document.getElementById('process-timeline');
  const processLineFill = document.getElementById('process-line-fill');
  const processSteps = Array.from(document.querySelectorAll('[data-process-step]'));
  const spotlightCells = document.querySelectorAll('[data-spotlight]');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------
     1. Hero Masked Typography & Fold Entrance
     ------------------------------------------------------------------ */
  if (heroSection) {
    const heroReveals = heroSection.querySelectorAll('.reveal');
    if (prefersReducedMotion) {
      heroSection.classList.add('hero-ready');
      heroReveals.forEach((el) => el.classList.add('is-visible'));
    } else {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          heroSection.classList.add('hero-ready');
          heroReveals.forEach((el) => el.classList.add('is-visible'));
        });
      });
    }
  }

  /* ------------------------------------------------------------------
     2. Staggered Scroll Reveals (IntersectionObserver)
     ------------------------------------------------------------------ */
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: '0px 0px -2% 0px',
        threshold: 0.05,
      }
    );

    revealElements.forEach((el) => {
      if (heroSection && heroSection.contains(el)) return;
      revealObserver.observe(el);
    });
  }

  /* ------------------------------------------------------------------
     3. Header Compression, Reading Progress & Scroll-Driven Timeline
     ------------------------------------------------------------------ */
  let ticking = false;

  const updateProcessTimeline = () => {
    if (!processTimeline || !processLineFill || processSteps.length === 0) return;

    const rect = processTimeline.getBoundingClientRect();
    const viewportTrigger = window.innerHeight * 0.64;

    if (prefersReducedMotion) {
      processLineFill.style.height = '100%';
      processSteps.forEach((step) => step.classList.add('is-active'));
      return;
    }

    const totalHeight = Math.max(1, rect.height);
    const filledPx = Math.min(totalHeight, Math.max(0, viewportTrigger - rect.top));
    const fillPercent = (filledPx / totalHeight) * 100;

    processLineFill.style.height = `${fillPercent.toFixed(2)}%`;

    processSteps.forEach((step) => {
      const stepRect = step.getBoundingClientRect();
      const isReached = stepRect.top <= viewportTrigger + 24;
      step.classList.toggle('is-active', isReached);
    });
  };

  const updateScrollUI = () => {
    const scrollY = window.scrollY || window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 36);
    }

    if (scrollProgress) {
      scrollProgress.style.width = `${progress.toFixed(2)}%`;
    }

    if (scrollY < 200) {
      navLinks.forEach((link) => link.classList.remove('is-active'));
    }

    updateProcessTimeline();
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollUI);
        ticking = true;
      }
    },
    { passive: true }
  );

  window.addEventListener('resize', updateScrollUI, { passive: true });
  updateScrollUI();

  /* ------------------------------------------------------------------
     4. Active Section Tracking in Desktop Navigation
     ------------------------------------------------------------------ */
  const trackedSections = Array.from(document.querySelectorAll('#filosofia, #servicos, #processo'));

  if ('IntersectionObserver' in window && trackedSections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        if ((window.scrollY || window.pageYOffset) < 200) return;
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      {
        rootMargin: '-36% 0px -46% 0px',
        threshold: 0,
      }
    );

    trackedSections.forEach((section) => sectionObserver.observe(section));
  }

  /* ------------------------------------------------------------------
     5. Subtle Monochrome Cursor Spotlight on Editorial Service Cells
     ------------------------------------------------------------------ */
  if (!prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    spotlightCells.forEach((cell) => {
      cell.addEventListener('mousemove', (event) => {
        const rect = cell.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        cell.style.setProperty('--mouse-x', `${x}px`);
        cell.style.setProperty('--mouse-y', `${y}px`);
      });
    });
  }

  /* ------------------------------------------------------------------
     6. Mobile Navigation Drawer
     ------------------------------------------------------------------ */
  const setDrawerOpen = (isOpen) => {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
    mobileDrawer.classList.toggle('is-open', isOpen);
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    document.body.classList.toggle('drawer-open', isOpen);
  };

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const currentlyOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!currentlyOpen);
    });

    drawerLinks.forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        setDrawerOpen(false);
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 900 && mobileDrawer.classList.contains('is-open')) {
        setDrawerOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------
     7. Smooth Back to Top
     ------------------------------------------------------------------ */
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  }
})();
