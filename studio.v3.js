(() => {
  'use strict';

  const header = document.getElementById('site-header');
  const heroSection = document.getElementById('hero-section');
  const heroCanvas = document.getElementById('hero-canvas');
  const heroSpecimen = document.getElementById('hero-specimen');
  const scrollProgress = document.getElementById('scroll-progress');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerLinks = document.querySelectorAll('[data-drawer-link]');
  const navLinks = document.querySelectorAll('.nav-link');
  const backToTopBtn = document.getElementById('back-to-top');
  const revealElements = document.querySelectorAll('.reveal');
  const processTimeline = document.getElementById('process-timeline');
  const processLineFill = document.getElementById('process-line-fill');
  const processActiveNum = document.getElementById('process-active-num');
  const processSteps = Array.from(document.querySelectorAll('[data-process-step]'));
  const spotlightCells = document.querySelectorAll('[data-spotlight]');
  const pillarRows = Array.from(document.querySelectorAll('[data-pillar]'));
  const diagramSvgs = Array.from(document.querySelectorAll('[data-diagram]'));
  const diagramIndex = document.getElementById('diagram-index');
  const diagramTitle = document.getElementById('diagram-title');
  const diagramCaption = document.getElementById('diagram-caption');
  const magneticEls = document.querySelectorAll('[data-magnetic]');
  const customCursor = document.getElementById('custom-cursor');
  const customCursorLabel = document.getElementById('custom-cursor-label');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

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
     2. Subtle Monochrome Architectural Canvas Light-Field (Hero)
     ------------------------------------------------------------------ */
  if (heroCanvas && !prefersReducedMotion) {
    const ctx = heroCanvas.getContext('2d');
    if (ctx) {
      let width = 0;
      let height = 0;
      let mouseX = 0.58;
      let mouseY = 0.42;
      let targetX = 0.58;
      let targetY = 0.42;
      let time = 0;
      let rafId = null;

      const resizeCanvas = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const rect = heroSection.getBoundingClientRect();
        width = rect.width;
        height = rect.height;
        heroCanvas.width = Math.floor(width * dpr);
        heroCanvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      resizeCanvas();
      window.addEventListener('resize', resizeCanvas, { passive: true });

      if (isFinePointer) {
        window.addEventListener(
          'mousemove',
          (e) => {
            if (width > 0 && height > 0) {
              targetX = e.clientX / width;
              targetY = Math.min(1, Math.max(0, e.clientY / height));
            }
          },
          { passive: true }
        );
      }

      const drawArchitecturalField = () => {
        time += 0.0045;
        mouseX += (targetX - mouseX) * 0.04;
        mouseY += (targetY - mouseY) * 0.04;

        ctx.clearRect(0, 0, width, height);

        const cx = width * (0.64 + (mouseX - 0.5) * 0.08);
        const cy = height * (0.48 + (mouseY - 0.5) * 0.06);

        // Subtle concentric architectural arcs responding gently to pointer
        const radii = [160, 270, 390, 520];
        radii.forEach((r, idx) => {
          const drift = Math.sin(time + idx * 0.9) * 8;
          ctx.beginPath();
          ctx.arc(cx, cy, r + drift, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255, 255, 255, ${(0.045 - idx * 0.0085).toFixed(4)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        });

        // Two delicate intersecting axis hairlines through focal center
        ctx.beginPath();
        ctx.moveTo(cx, 0);
        ctx.lineTo(cx, height);
        ctx.moveTo(0, cy);
        ctx.lineTo(width, cy);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.025)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Small architectural node points on orbital rings
        for (let i = 0; i < 4; i++) {
          const angle = time * (0.45 + i * 0.14) + i * 1.6;
          const radius = radii[i];
          const px = cx + Math.cos(angle) * radius;
          const py = cy + Math.sin(angle) * radius;

          ctx.beginPath();
          ctx.arc(px, py, 2, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
          ctx.fill();
        }

        rafId = window.requestAnimationFrame(drawArchitecturalField);
      };

      // Pause animation when Hero leaves viewport to keep CPU near 0%
      const heroVisObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !rafId) {
              rafId = window.requestAnimationFrame(drawArchitecturalField);
            } else if (!entry.isIntersecting && rafId) {
              window.cancelAnimationFrame(rafId);
              rafId = null;
            }
          });
        },
        { threshold: 0.01 }
      );
      heroVisObserver.observe(heroSection);
    }
  }

  /* ------------------------------------------------------------------
     3. 3D Mouse-Tilt on Hero Architectural Studio Specimen
     ------------------------------------------------------------------ */
  if (heroSpecimen && isFinePointer && !prefersReducedMotion) {
    heroSpecimen.addEventListener('mousemove', (e) => {
      const rect = heroSpecimen.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width;
      const relY = (e.clientY - rect.top) / rect.height;
      const rotateY = (relX - 0.5) * 10;
      const rotateX = (0.5 - relY) * 8;

      heroSpecimen.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
      heroSpecimen.style.setProperty('--tilt-x', `${(relX * 100).toFixed(1)}%`);
      heroSpecimen.style.setProperty('--tilt-y', `${(relY * 100).toFixed(1)}%`);
    });

    heroSpecimen.addEventListener('mouseleave', () => {
      heroSpecimen.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  }

  /* ------------------------------------------------------------------
     4. Staggered Scroll Reveals (IntersectionObserver)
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
      { rootMargin: '0px 0px -2% 0px', threshold: 0.05 }
    );

    revealElements.forEach((el) => {
      if (heroSection && heroSection.contains(el)) return;
      revealObserver.observe(el);
    });
  }

  /* ------------------------------------------------------------------
     5. Interactive Philosophy Pillars -> Live Geometric Diagram Switch
     ------------------------------------------------------------------ */
  const activatePillar = (row) => {
    const idx = Number(row.getAttribute('data-pillar'));
    pillarRows.forEach((r) => r.classList.toggle('is-active', r === row));
    diagramSvgs.forEach((svg) => {
      svg.classList.toggle('is-active', Number(svg.getAttribute('data-diagram')) === idx);
    });
    if (diagramIndex) diagramIndex.textContent = row.getAttribute('data-index') || '';
    if (diagramTitle) diagramTitle.textContent = row.getAttribute('data-title') || '';
    if (diagramCaption) diagramCaption.textContent = row.getAttribute('data-caption') || '';
  };

  pillarRows.forEach((row) => {
    row.addEventListener('mouseenter', () => activatePillar(row));
    row.addEventListener('focus', () => activatePillar(row));
    row.addEventListener('click', () => activatePillar(row));
  });

  /* ------------------------------------------------------------------
     6. Header Compression, Reading Progress & Scroll-Driven Timeline
     ------------------------------------------------------------------ */
  let ticking = false;

  const updateProcessTimeline = () => {
    if (!processTimeline || !processLineFill || processSteps.length === 0) return;

    const rect = processTimeline.getBoundingClientRect();
    const viewportTrigger = window.innerHeight * 0.64;

    if (prefersReducedMotion) {
      processLineFill.style.height = '100%';
      processSteps.forEach((step) => step.classList.add('is-active'));
      if (processActiveNum) processActiveNum.textContent = '03';
      return;
    }

    const totalHeight = Math.max(1, rect.height);
    const filledPx = Math.min(totalHeight, Math.max(0, viewportTrigger - rect.top));
    const fillPercent = (filledPx / totalHeight) * 100;

    processLineFill.style.height = `${fillPercent.toFixed(2)}%`;

    let latestActive = '01';
    processSteps.forEach((step) => {
      const stepRect = step.getBoundingClientRect();
      const isReached = stepRect.top <= viewportTrigger + 24;
      step.classList.toggle('is-active', isReached);
      if (isReached) {
        latestActive = step.getAttribute('data-process-step') || latestActive;
      }
    });

    if (processActiveNum) {
      processActiveNum.textContent = latestActive;
    }
  };

  const updateScrollUI = () => {
    const scrollY = window.scrollY || window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

    if (header) header.classList.toggle('is-scrolled', scrollY > 36);
    if (scrollProgress) scrollProgress.style.width = `${progress.toFixed(2)}%`;
    if (scrollY < 200) navLinks.forEach((link) => link.classList.remove('is-active'));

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
     7. Active Navigation Tracking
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
      { rootMargin: '-36% 0px -46% 0px', threshold: 0 }
    );
    trackedSections.forEach((section) => sectionObserver.observe(section));
  }

  /* ------------------------------------------------------------------
     8. Cursor Spotlight, Magnetic Buttons & Custom Editorial Cursor
     ------------------------------------------------------------------ */
  if (isFinePointer && !prefersReducedMotion) {
    spotlightCells.forEach((cell) => {
      cell.addEventListener('mousemove', (event) => {
        const rect = cell.getBoundingClientRect();
        cell.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`);
        cell.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`);
      });
    });

    magneticEls.forEach((el) => {
      el.addEventListener('mousemove', (event) => {
        const rect = el.getBoundingClientRect();
        const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.16;
        const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.22;
        el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = 'translate3d(0, 0, 0)';
      });
    });

    if (customCursor && customCursorLabel) {
      let curX = -100;
      let curY = -100;
      let destX = -100;
      let destY = -100;
      let cursorRunning = false;

      const animateCursor = () => {
        curX += (destX - curX) * 0.18;
        curY += (destY - curY) * 0.18;
        const half = customCursor.offsetWidth / 2;
        customCursor.style.transform = `translate3d(${(curX - half).toFixed(1)}px, ${(curY - half).toFixed(1)}px, 0)`;
        if (Math.abs(destX - curX) > 0.2 || Math.abs(destY - curY) > 0.2) {
          window.requestAnimationFrame(animateCursor);
        } else {
          cursorRunning = false;
        }
      };

      window.addEventListener(
        'mousemove',
        (event) => {
          destX = event.clientX;
          destY = event.clientY;
          customCursor.classList.add('is-visible');
          if (!cursorRunning) {
            cursorRunning = true;
            window.requestAnimationFrame(animateCursor);
          }
        },
        { passive: true }
      );

      document.addEventListener('mouseleave', () => {
        customCursor.classList.remove('is-visible');
      });

      document.querySelectorAll('[data-cursor]').forEach((target) => {
        target.addEventListener('mouseenter', () => {
          customCursorLabel.textContent = target.getAttribute('data-cursor') || '';
          customCursor.classList.add('is-expanded');
        });
        target.addEventListener('mouseleave', () => {
          customCursor.classList.remove('is-expanded');
        });
      });
    }
  }

  /* ------------------------------------------------------------------
     9. Mobile Navigation Drawer & Back to Top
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
      setDrawerOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
    });
    drawerLinks.forEach((link) => link.addEventListener('click', () => setDrawerOpen(false)));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        setDrawerOpen(false);
        menuToggle.focus();
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 960 && mobileDrawer.classList.contains('is-open')) setDrawerOpen(false);
    });
  }

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }
})();
