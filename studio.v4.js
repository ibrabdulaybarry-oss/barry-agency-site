(() => {
  'use strict';

  const i18n = window.BarryI18n;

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
  const metaDescription = document.getElementById('meta-description');
  const sealTextPath = document.getElementById('seal-text-path');
  const marqueeGroups = document.querySelectorAll('[data-marquee-group]');
  const langSwitchers = Array.from(document.querySelectorAll('[data-lang-switcher]'));
  const mobileLangBar = document.getElementById('mobile-lang-bar');
  const whatsappLinks = document.querySelectorAll('[data-whatsapp-link]');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  let activeLang = i18n ? i18n.resolveInitialLanguage() : 'en';
  let activePillarIdx = 0;

  /* ------------------------------------------------------------------
     0. Internationalization Engine (Auto-Detect, Switcher, WhatsApp)
     ------------------------------------------------------------------ */
  const getNestedValue = (obj, path) => {
    return path.split('.').reduce((acc, part) => (acc != null ? acc[part] : undefined), obj);
  };

  const renderMarquee = (items) => {
    if (!Array.isArray(items) || marqueeGroups.length === 0) return;
    marqueeGroups.forEach((group) => {
      group.textContent = '';
      items.forEach((item) => {
        const span = document.createElement('span');
        span.className = 'marquee-item';
        if (item.strong) {
          const strong = document.createElement('strong');
          strong.textContent = item.text;
          span.appendChild(strong);
        } else {
          span.appendChild(document.createTextNode(item.text));
        }
        const sep = document.createElement('span');
        sep.className = 'marquee-sep';
        span.appendChild(sep);
        group.appendChild(span);
      });
    });
  };

  const syncActivePillarDiagram = () => {
    if (!i18n) return;
    const dict = i18n.TRANSLATIONS[activeLang] || i18n.TRANSLATIONS[i18n.DEFAULT_LANG];
    const pillar = dict.philosophy.pillars[activePillarIdx] || dict.philosophy.pillars[0];
    if (!pillar) return;

    pillarRows.forEach((row) => {
      row.classList.toggle('is-active', Number(row.getAttribute('data-pillar')) === activePillarIdx);
    });
    diagramSvgs.forEach((svg) => {
      svg.classList.toggle('is-active', Number(svg.getAttribute('data-diagram')) === activePillarIdx);
    });

    if (diagramIndex) diagramIndex.textContent = pillar.index;
    if (diagramTitle) diagramTitle.textContent = pillar.title;
    if (diagramCaption) diagramCaption.textContent = pillar.desc;
  };

  const closeAllLangMenus = () => {
    langSwitchers.forEach((sw) => {
      const trigger = sw.querySelector('[data-lang-trigger]');
      const menu = sw.querySelector('[data-lang-menu]');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
      if (menu) menu.classList.remove('is-open');
    });
  };

  const buildLanguageControls = () => {
    if (!i18n) return;

    // Populate dropdown menus (Desktop + Mobile Header)
    langSwitchers.forEach((sw) => {
      const trigger = sw.querySelector('[data-lang-trigger]');
      const menu = sw.querySelector('[data-lang-menu]');
      if (!trigger || !menu) return;

      menu.textContent = '';
      i18n.LANG_META.forEach((langInfo) => {
        const li = document.createElement('li');
        li.setAttribute('role', 'none');

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'lang-option';
        btn.setAttribute('role', 'option');
        btn.setAttribute('data-lang-select', langInfo.code);
        btn.setAttribute('aria-selected', String(langInfo.code === activeLang));

        const codeSpan = document.createElement('span');
        codeSpan.className = 'lang-option__code';
        codeSpan.textContent = langInfo.label;

        const nameSpan = document.createElement('span');
        nameSpan.className = 'lang-option__name';
        nameSpan.textContent = langInfo.nativeName;

        btn.appendChild(codeSpan);
        btn.appendChild(nameSpan);

        btn.addEventListener('click', () => {
          setLanguage(langInfo.code, true);
          closeAllLangMenus();
        });

        li.appendChild(btn);
        menu.appendChild(li);
      });

      trigger.addEventListener('click', (event) => {
        event.stopPropagation();
        const isOpen = trigger.getAttribute('aria-expanded') === 'true';
        closeAllLangMenus();
        if (!isOpen) {
          trigger.setAttribute('aria-expanded', 'true');
          menu.classList.add('is-open');
        }
      });
    });

    // Populate compact inline language bar inside mobile drawer
    if (mobileLangBar) {
      mobileLangBar.textContent = '';
      i18n.LANG_META.forEach((langInfo) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'mobile-lang-btn';
        btn.setAttribute('data-lang-select', langInfo.code);
        btn.setAttribute('aria-pressed', String(langInfo.code === activeLang));
        btn.textContent = langInfo.label;
        btn.addEventListener('click', () => {
          setLanguage(langInfo.code, true);
        });
        mobileLangBar.appendChild(btn);
      });
    }

    document.addEventListener('click', (event) => {
      const clickedInside = langSwitchers.some((sw) => sw.contains(event.target));
      if (!clickedInside) closeAllLangMenus();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeAllLangMenus();
    });
  };

  const applyLanguage = (langCode) => {
    if (!i18n) return;
    const normalized = i18n.SUPPORTED_LANGS.includes(langCode) ? langCode : i18n.DEFAULT_LANG;
    activeLang = normalized;

    const dict = i18n.TRANSLATIONS[normalized];

    // Update document lang, title & meta description
    document.documentElement.setAttribute('lang', dict.lang);
    document.title = dict.meta.title;
    if (metaDescription) {
      metaDescription.setAttribute('content', dict.meta.description);
    }

    // Update plain-text i18n bindings
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = getNestedValue(dict, key);
      if (typeof val === 'string') {
        el.textContent = val;
      }
    });

    // Update rich inline-italic i18n bindings (trusted static dictionary)
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      const val = getNestedValue(dict, key);
      if (typeof val === 'string') {
        el.innerHTML = val;
      }
    });

    // Update aria-labels
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      const val = getNestedValue(dict, key);
      if (typeof val === 'string') {
        el.setAttribute('aria-label', val);
      }
    });

    // Update custom cursor contextual labels
    document.querySelectorAll('[data-i18n-cursor]').forEach((el) => {
      const key = el.getAttribute('data-i18n-cursor');
      const val = getNestedValue(dict, key);
      if (typeof val === 'string') {
        el.setAttribute('data-cursor', val);
      }
    });

    // Update menu toggle aria-label according to open/closed state
    if (menuToggle) {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-label', isOpen ? dict.a11y.menuClose : dict.a11y.menuOpen);
    }

    // Update rotating circular seal SVG textPath
    if (sealTextPath && dict.hero.sealText) {
      sealTextPath.textContent = dict.hero.sealText;
    }

    // Update kinetic marquee items
    renderMarquee(dict.marquee);

    // Sync active Philosophy diagram metadata
    syncActivePillarDiagram();

    // Dynamically update EVERY WhatsApp link with language-matched URL-encoded message
    const waUrl = i18n.buildWhatsAppUrl(normalized);
    whatsappLinks.forEach((link) => {
      link.setAttribute('href', waUrl);
    });

    // Update switcher active states
    document.querySelectorAll('[data-lang-active-code]').forEach((codeEl) => {
      codeEl.textContent = normalized.toUpperCase();
    });

    document.querySelectorAll('[data-lang-select]').forEach((btn) => {
      const isCurrent = btn.getAttribute('data-lang-select') === normalized;
      btn.classList.toggle('is-active', isCurrent);
      if (btn.getAttribute('role') === 'option') {
        btn.setAttribute('aria-selected', String(isCurrent));
      } else {
        btn.setAttribute('aria-pressed', String(isCurrent));
      }
    });
  };

  const setLanguage = (langCode, persist) => {
    if (!i18n) return;
    const normalized = i18n.SUPPORTED_LANGS.includes(langCode) ? langCode : i18n.DEFAULT_LANG;
    if (persist) {
      try {
        window.localStorage.setItem(i18n.STORAGE_KEY, normalized);
      } catch (_) {
        // Ignore storage errors in restricted environments
      }
    }
    applyLanguage(normalized);
  };

  buildLanguageControls();
  applyLanguage(activeLang);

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

        const radii = [160, 270, 390, 520];
        radii.forEach((r, idx) => {
          const drift = Math.sin(time + idx * 0.9) * 8;
          ctx.beginPath();
          ctx.arc(cx, cy, r + drift, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255, 255, 255, ${(0.045 - idx * 0.0085).toFixed(4)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        });

        ctx.beginPath();
        ctx.moveTo(cx, 0);
        ctx.lineTo(cx, height);
        ctx.moveTo(0, cy);
        ctx.lineTo(width, cy);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.025)';
        ctx.lineWidth = 1;
        ctx.stroke();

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
    activePillarIdx = Number(row.getAttribute('data-pillar')) || 0;
    syncActivePillarDiagram();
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
    const dict = i18n ? i18n.TRANSLATIONS[activeLang] : null;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    if (dict) {
      menuToggle.setAttribute('aria-label', isOpen ? dict.a11y.menuClose : dict.a11y.menuOpen);
    }
    mobileDrawer.classList.toggle('is-open', isOpen);
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    document.body.classList.toggle('drawer-open', isOpen);
  };

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      closeAllLangMenus();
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
