// V4.1 · v4.js
export function navigation({ root, html, body, config, events, listen, raf, cancelRaf, later, cancelLater, reduced, closeMenu }) {


  /*
   * CONFIGURACIÓN CENTRAL V3
   * Ajusta aquí la mayor parte de los parámetros visuales y temporales que se
   * revisan con frecuencia. El resto del archivo consume estos valores.
   */
  const V3_SETTINGS = Object.freeze({
    mobileBreakpoint: 959,
    sectionPanel: {
      background: 'linear-gradient(90deg,rgba(0,31,111,.14),rgb(0 31 111 / 45%) 50%,rgb(0 17 51 / 45%) 100%)'
    },
    mobile: {
      portraitShiftFactor: .07,
      portraitShiftMin: 42,
      portraitShiftMax: 72,
      orientationPulseShort: 120,
      orientationPulseLong: 360
    }
  });

  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = () => matchMedia(`(max-width:${V3_SETTINGS.mobileBreakpoint}px)`).matches;
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  /* Tratamiento cromático único para todas las secciones V3. */
  root.querySelectorAll('.v3-content').forEach((node) => {
    node.style.setProperty('background', V3_SETTINGS.sectionPanel.background, 'important');
  });

  const markerConfig = {
    colapso: { number: '01', title: 'Protea', code: 'PERCEIVE / ADAPT' },
    'becoming-adaptive': { number: '02', title: 'Qué hacemos', code: 'BUILD / CAPACITY' },
    iao: { number: '03', title: 'IAO', code: 'MEASURE / LEARN' },
    conferencias: { number: '04', title: 'Conferencias', code: 'THINK / REFRAME' },
    actualidad: { number: '05', title: 'Actualidad', code: 'SHARE / EXPLORE' },
    experiencia: { number: '06', title: 'Experiencia', code: 'WORK / EVOLVE' },
    'contacto-final': { number: '07', title: 'Conversemos', code: 'ACT / TOGETHER' }
  };

  Object.entries(markerConfig).forEach(([sectionId, config]) => {
    const section = root.getElementById(sectionId);
    const marker = section?.querySelector('.v3-quarter-marker');
    if (!marker) return;

    marker.dataset.sectionMarker = sectionId;
    marker.innerHTML = `<span>${config.number}</span><mark>${config.title}</mark><i></i><small>${config.code}</small>`;

    if (!marker.parentElement?.classList.contains('v3-marker-track')) {
      const track = document.createElement('div');
      track.className = 'v3-marker-track';
      marker.parentNode.insertBefore(track, marker);
      track.append(marker);
    }
  });

  /* Section 02: four Becoming Adaptive stages; active state follows the scroll. */
  const stageConfig = [
    { id: 'comprender', letter: 'A', label: 'DIAGNOS', title: 'DIAGNOS · Diagnóstico adaptativo' },
    { id: 'entrenar', letter: 'B', label: 'TRAINING', title: 'TRAINING · Desarrollo de capacidades' },
    { id: 'experimentar', letter: 'C', label: 'LAB', title: 'LAB · Transformación aplicada' },
    { id: 'sostener', letter: 'D', label: 'HUB', title: 'HUB · Ecosistemas de aprendizaje y transformación' }
  ];

  stageConfig.forEach(({ id, letter, label, title }) => {
    const stage = root.getElementById(id);
    const stageIndex = stage?.querySelector('.v3-stage-index');
    const heading = stage?.querySelector('.v3-stage-copy h3');
    if (stageIndex) stageIndex.innerHTML = `<span>${letter}</span><small>${label}</small>`;
    if (heading) heading.textContent = title;
  });

  const section03Marker = root.querySelector('[data-section-marker="becoming-adaptive"]');
  let stageReadout = section03Marker?.querySelector('.v3-marker-substage');
  if (section03Marker && !stageReadout) {
    stageReadout = document.createElement('div');
    stageReadout.className = 'v3-marker-substage';
    stageReadout.innerHTML = '<span>A</span><b>DIAGNOS</b>';
    section03Marker.append(stageReadout);
  }

  const navLinks = [...root.querySelectorAll('.section-rail .rail-item, .mobile-story-nav a, .site-nav a, .mobile-menu-list a')];
  const sectionLinks = navLinks.filter((link) => {
    const href = link.getAttribute('href') || '';
    const hashPart = href.includes('#') ? href.split('#')[1] : '';
    return hashPart && root.getElementById(hashPart);
  });

  const railLinks = [...root.querySelectorAll('.section-rail .rail-item')];
  const railSections = railLinks
    .map((link) => {
      const hashPart = (link.getAttribute('href') || '').split('#')[1];
      return hashPart ? root.getElementById(hashPart) : null;
    })
    .filter(Boolean);
  const sectionMarkers = [...root.querySelectorAll('[data-section-marker]')];
  const mobileStoryNav = root.querySelector('.mobile-story-nav');
  const contactSection = root.getElementById('contacto-final');
  const heroSection = root.getElementById('observatorio');
  const siteNav = root.querySelector('.site-nav');
  const heroContainer = heroSection?.querySelector('.uk-container');
  const heroGrid = heroSection?.querySelector('.uk-grid-large');
  const heroCopyPanel = heroSection?.querySelector('.hero-copy-panel');
  const heroTitle = heroSection?.querySelector('.hero-title');
  const heroCopy = heroSection?.querySelector('.hero-copy');
  const heroCanvasSpace = heroSection?.querySelector('.hero-canvas-space');
  const heroQuote = heroSection?.querySelector('.hero-transition-quote');
  const siteBrandMark = siteNav?.querySelector('.brand-mark');
  const siteBrandClaim = siteNav?.querySelector('.brand-claim');
  const mobileMenuButton = siteNav?.querySelector('.mobile-menu-button');

  const setImportant = (node, property, value) => {
    if (node) node.style.setProperty(property, value, 'important');
  };

  const clearInline = (node, properties) => {
    if (!node) return;
    properties.forEach((property) => node.style.removeProperty(property));
  };

  const setActive = (id) => {
    const normalizedId = (id || '').replace(/^#/, '');

    root.querySelectorAll('.rail-item, .v41-mobile-row > a, .v41-mobile-leaf > a').forEach((link) => {
      const linkId = (link.getAttribute('href') || '').split('#')[1] || '';
      const active = linkId === normalizedId;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'step');
      else link.removeAttribute('aria-current');
    });

    sectionMarkers.forEach((marker) => {
      marker.classList.toggle('is-active', marker.dataset.sectionMarker === (normalizedId === 'observatorio' ? 'colapso' : normalizedId));
    });
  };

  const updateStageState = () => {
    const stages = stageConfig
      .map((config) => ({ ...config, element: root.getElementById(config.id) }))
      .filter((item) => item.element);
    if (!stages.length) return;

    const probe = window.innerHeight * 0.45;
    let active = stages[0];

    for (const stage of stages) {
      const rect = stage.element.getBoundingClientRect();
      if (rect.top <= probe) active = stage;
      if (rect.top <= probe && rect.bottom > probe) {
        active = stage;
        break;
      }
    }

    stages.forEach((stage) => stage.element.classList.toggle('is-stage-active', stage.id === active.id));

    if (stageReadout) {
      const letter = stageReadout.querySelector('span');
      const label = stageReadout.querySelector('b');
      if (letter) letter.textContent = active.letter;
      if (label) label.textContent = active.label;
    }
  };

  /* Fade the mobile story rail before it interferes with the contact form. */
  const updateMobileRailClearance = () => {
    if (!mobileStoryNav) return;

    if (!isMobile() || !contactSection) {
      mobileStoryNav.style.removeProperty('opacity');
      mobileStoryNav.style.removeProperty('transform');
      mobileStoryNav.style.removeProperty('pointer-events');
      mobileStoryNav.classList.remove('is-contact-clearing');
      mobileStoryNav.removeAttribute('aria-hidden');
      return;
    }

    const top = contactSection.getBoundingClientRect().top;
    const start = window.innerHeight * 1.05;
    const end = window.innerHeight * 0.70;
    const progress = Math.max(0, Math.min(1, (start - top) / Math.max(1, start - end)));

    mobileStoryNav.style.opacity = String(1 - progress);
    mobileStoryNav.style.transform = `translateY(${Math.round(progress * 84)}px)`;
    mobileStoryNav.style.pointerEvents = progress > 0.62 ? 'none' : '';
    mobileStoryNav.classList.toggle('is-contact-clearing', progress > 0);

    if (progress >= 0.96) mobileStoryNav.setAttribute('aria-hidden', 'true');
    else mobileStoryNav.removeAttribute('aria-hidden');
  };

  let railFrame = 0;
  const updateNarrativeState = () => {
    railFrame = 0;
    if (!railSections.length) return;

    // Follow the reading region, not the midpoint of a tall section.
    // Align the rail's active state with the navigation landing position.
    const probe = Math.min(window.innerHeight * 0.32, 240);
    let activeSection = railSections[0];

    for (const section of railSections) {
      const rect = section.getBoundingClientRect();
      if (rect.top <= probe) activeSection = section;
      if (rect.top <= probe && rect.bottom > probe) {
        activeSection = section;
        break;
      }
    }

    const doc = document.documentElement;
    if (window.scrollY + window.innerHeight >= doc.scrollHeight - 3) {
      activeSection = railSections[railSections.length - 1];
    }

    setActive(activeSection.id);
    updateStageState();
    updateMobileRailClearance();
  };

  const scheduleNarrativeState = () => {
    if (railFrame) return;
    railFrame = raf(updateNarrativeState);
  };

  /*
   * Reconstrucción móvil: iOS cambia el visual viewport varias veces al rotar.
   * Medimos el viewport real, recalculamos alturas y reconfiguramos Hero/rail.
   * Al asentarse la orientación emitimos un resize final para los dos canvas.
   */
  let mobileViewportFrame = 0;
  let orientationSettleTimer = 0;
  let appliedViewportKey = '';

  const rebuildMobileViewport = () => {
    mobileViewportFrame = 0;
    const viewport = window.visualViewport;
    const viewportWidth = Math.round(viewport?.width || window.innerWidth);
    const viewportHeight = Math.round(viewport?.height || window.innerHeight);
    const mobile = viewportWidth <= V3_SETTINGS.mobileBreakpoint;
    const orientation = mobile && viewportWidth > viewportHeight ? 'landscape' : 'portrait';
    // Browser bars change visualViewport.height continuously while scrolling.
    // The V4 layout depends on width/orientation, not those transient height changes.
    const viewportKey = `${mobile ? 'mobile' : 'desktop'}:${viewportWidth}:${mobile ? orientation : 'none'}`;
    if (viewportKey === appliedViewportKey) return;
    appliedViewportKey = viewportKey;

    if (!mobile) {
      body.removeAttribute('data-v3-orientation');
      heroCopyPanel?.querySelectorAll(':scope > *').forEach(el => clearInline(el, ['margin-left','margin-right']));
      html.style.removeProperty('--mobile-nav-h');
      html.style.removeProperty('--mobile-story-h');
      html.style.removeProperty('--mobile-critical-h');
      [heroSection, heroContainer, heroGrid, heroCopyPanel, heroTitle, heroCopy, heroCanvasSpace, heroQuote, siteNav, siteBrandMark, siteBrandClaim, mobileMenuButton, mobileStoryNav].forEach((node) => {
        if (!node) return;
        node.removeAttribute('style');
      });
      mobileStoryNav?.querySelectorAll('a').forEach((link) => link.style.removeProperty('min-height'));
      scheduleNarrativeState();
      return;
    }

    const landscape = viewportWidth > viewportHeight;
    body.dataset.v3Orientation = landscape ? 'landscape' : 'portrait';

    if (landscape) {
      setImportant(mobileStoryNav, 'left', 'max(12px, env(safe-area-inset-left))');
      setImportant(mobileStoryNav, 'right', 'max(12px, env(safe-area-inset-right))');
      setImportant(mobileStoryNav, 'width', 'auto');
      setImportant(mobileStoryNav, 'min-height', '46px');
      setImportant(mobileStoryNav, 'bottom', 'max(8px, env(safe-area-inset-bottom))');
      setImportant(mobileStoryNav, 'border-radius', '18px');
      mobileStoryNav?.querySelectorAll('a').forEach((link) => setImportant(link, 'min-height', '46px'));

      setImportant(siteNav, 'min-height', '50px');
      setImportant(siteNav, 'padding-top', '5px');
      setImportant(siteNav, 'padding-bottom', '5px');
      setImportant(siteNav, 'padding-left', 'max(16px, env(safe-area-inset-left))');
      setImportant(siteNav, 'padding-right', 'max(16px, env(safe-area-inset-right))');
      setImportant(siteBrandMark, 'font-size', '25px');
      setImportant(siteBrandClaim, 'font-size', '7px');
      setImportant(mobileMenuButton, 'width', '36px');
      setImportant(mobileMenuButton, 'height', '36px');
    } else {
      clearInline(mobileStoryNav, ['left', 'right', 'width', 'min-height', 'bottom', 'border-radius']);
      mobileStoryNav?.querySelectorAll('a').forEach((link) => link.style.removeProperty('min-height'));
      clearInline(siteNav, ['min-height', 'padding-top', 'padding-bottom', 'padding-left', 'padding-right']);
      clearInline(siteBrandMark, ['font-size']);
      clearInline(siteBrandClaim, ['font-size']);
      clearInline(mobileMenuButton, ['width', 'height']);
    }

    raf(() => {
      const navHeight = Math.round(siteNav?.getBoundingClientRect().height || (landscape ? 50 : 62));
      // V4 intentionally has no bottom story navigation.
      const storyHeight = 0;
      const minimum = landscape ? 280 : 520;
      const criticalHeight = Math.max(minimum, viewportHeight - navHeight);

      html.style.setProperty('--mobile-nav-h', `${navHeight}px`);
      html.style.setProperty('--mobile-story-h', `${storyHeight}px`);
      html.style.setProperty('--mobile-critical-h', `${criticalHeight}px`);

      setImportant(heroSection, 'min-height', `${criticalHeight}px`);
      setImportant(heroContainer, 'min-height', `${criticalHeight}px`);
      setImportant(heroGrid, 'min-height', `${criticalHeight}px`);

      if (landscape) {
        setImportant(heroGrid, 'display', 'grid');
        setImportant(heroGrid, 'grid-template-columns', 'minmax(0,.92fr) minmax(260px,1.08fr)');
        setImportant(heroGrid, 'grid-template-rows', 'minmax(0,1fr)');
        setImportant(heroGrid, 'align-items', 'center');
        setImportant(heroGrid, 'align-content', 'center');
        setImportant(heroCopyPanel, 'width', '100%');
        setImportant(heroCopyPanel, 'max-width', 'none');
        setImportant(heroCopyPanel, 'margin-top', '0');
        setImportant(heroCopyPanel, 'padding', '18px 22px');
        setImportant(heroCopyPanel, 'text-align', 'left');
        setImportant(heroTitle, 'font-size', 'clamp(32px,5.1vw,50px)');
        setImportant(heroTitle, 'line-height', '.96');
        setImportant(heroCopy, 'max-width', '430px');
        setImportant(heroCopy, 'font-size', 'clamp(13px,1.65vw,16px)');
        setImportant(heroCopy, 'line-height', '1.5');
        setImportant(heroCanvasSpace, 'min-height', `${criticalHeight}px`);
        setImportant(heroCanvasSpace, 'height', `${criticalHeight}px`);
        setImportant(heroQuote, 'display', 'none');
        heroCopyPanel?.querySelectorAll(':scope > *').forEach((node) => {
          setImportant(node, 'margin-left', '0');
          setImportant(node, 'margin-right', '0');
        });
      } else {
        const mobileSettings = V3_SETTINGS.mobile;
        const portraitShift = Math.round(clamp(
          viewportHeight * mobileSettings.portraitShiftFactor,
          mobileSettings.portraitShiftMin,
          mobileSettings.portraitShiftMax
        ));
        setImportant(heroGrid, 'display', 'grid');
        setImportant(heroGrid, 'grid-template-columns', '1fr');
        setImportant(heroGrid, 'grid-template-rows', 'auto minmax(190px,1fr)');
        setImportant(heroGrid, 'align-items', 'start');
        setImportant(heroGrid, 'align-content', 'start');
        setImportant(heroCopyPanel, 'width', '100%');
        setImportant(heroCopyPanel, 'max-width', '100%');
        setImportant(heroCopyPanel, 'margin-top', `${-portraitShift}px`);
        setImportant(heroCopyPanel, 'padding-top', '8px');
        setImportant(heroCopyPanel, 'padding-bottom', '6px');
        setImportant(heroCopyPanel, 'padding-left', '28px');
        setImportant(heroCopyPanel, 'padding-right', '28px');
        setImportant(heroCopyPanel, 'text-align', 'center');
        clearInline(heroTitle, ['font-size', 'line-height']);
        clearInline(heroCopy, ['max-width', 'font-size', 'line-height']);
        clearInline(heroCanvasSpace, ['height']);
        setImportant(heroCanvasSpace, 'min-height', 'min(40dvh,300px)');
        clearInline(heroQuote, ['display']);
        heroCopyPanel?.querySelectorAll(':scope > *').forEach((node) => {
          setImportant(node, 'margin-left', 'auto');
          setImportant(node, 'margin-right', 'auto');
        });
      }

      scheduleNarrativeState();
    });
  };

  const queueMobileViewportRebuild = () => {
    if (mobileViewportFrame) cancelRaf(mobileViewportFrame);
    mobileViewportFrame = raf(rebuildMobileViewport);
  };

  const settleOrientation = () => {
    queueMobileViewportRebuild();
    cancelLater(orientationSettleTimer);
    later(queueMobileViewportRebuild, V3_SETTINGS.mobile.orientationPulseShort);
    orientationSettleTimer = later(() => {
      queueMobileViewportRebuild();
      /* Los motores compartidos ya escuchan resize; este pulso ocurre con el viewport estable. */
      events.dispatchEvent(new Event('resize'));
    }, V3_SETTINGS.mobile.orientationPulseLong);
  };

  listen(window, 'scroll', scheduleNarrativeState, { passive: true });
  listen(window, 'resize', queueMobileViewportRebuild, { passive: true });
  listen(window, 'resize', scheduleNarrativeState, { passive: true });
  listen(window, 'orientationchange', settleOrientation, { passive: true });
  if (window.visualViewport) listen(window.visualViewport, 'resize', queueMobileViewportRebuild, { passive: true });
  queueMobileViewportRebuild();

  /* V4.1: delegated scrolling for ALL internal links and flyout navigation.
   * One shared scroll destination avoids divergent behavior between rail,
   * content CTA, stage navigation, mobile links and footer.
   */
  const scrollToNarrativeAnchor = (id) => {
    const target = root.getElementById(id);
    if (!target) return false;
    const parent = target.closest('.v4-section, .v3-contact');
    const sectionId = (parent?.id === 'colapso' || id === 'colapso')
      ? 'observatorio'
      : (parent?.id || id);
    setActive(sectionId);

    let reading = target;
    if (id === 'observatorio') {
      reading = target;
    } else if (target.matches('.story-section')) {
      reading = target.querySelector('.v3-section-head .section-kicker, .contact-anchor .section-kicker, .section-kicker, h2') || target;
    } else if (target.matches('.v3-stage')) {
      reading = target.querySelector('.v3-stage-copy h3, .v3-stage-index') || target;
    }
    const mobile = window.innerWidth < 960;
    const offset = mobile ? 96 : 86;
    const rawTop = reading.getBoundingClientRect().top + window.scrollY;
    const y = id === 'observatorio' ? 0 : Math.max(0, rawTop - offset);
    window.scrollTo({ top: y, behavior: reduceMotion ? 'auto' : 'smooth' });
    history.replaceState(history.state, '', `${location.pathname}${location.search}#${encodeURIComponent(id)}`);
    scheduleNarrativeState();
    return true;
  };

  const railGroups = [...root.querySelectorAll('.v41-rail-group.has-children')];
  const railTimers = new Map();
  const releaseRailGroup = (group, cooling = false) => {
    cancelLater(railTimers.get(group));
    railTimers.delete(group);
    group.classList.remove('is-open', 'is-pinned');
    group.classList.toggle('is-cooling', cooling);
  };
  const openRailGroup = (group) => {
    for (const other of railGroups) if (other !== group) releaseRailGroup(other);
    group.classList.remove('is-cooling');
    group.classList.add('is-open');
  };
  const holdRailGroup = (group) => {
    openRailGroup(group);
    group.classList.add('is-pinned');
    cancelLater(railTimers.get(group));
    railTimers.set(group, later(() => {
      // The tab stays visible for 8 s after selection, even during smooth scroll.
      releaseRailGroup(group, true);
    }, 8000));
  };

  railGroups.forEach((group) => {
    group.addEventListener('pointerenter', () => openRailGroup(group));
    group.addEventListener('pointerleave', () => {
      group.classList.remove('is-cooling');
      if (!group.classList.contains('is-pinned')) group.classList.remove('is-open');
    });
    group.addEventListener('focusin', () => openRailGroup(group));
    group.addEventListener('focusout', (event) => {
      if (!group.contains(event.relatedTarget) && !group.classList.contains('is-pinned')) {
        group.classList.remove('is-open');
      }
    });
  });

  root.querySelectorAll('.v41-mobile-toggle').forEach((button) => {
    button.addEventListener('click', () => {
      const panel = root.getElementById(button.getAttribute('aria-controls'));
      if (!panel) return;
      const next = button.getAttribute('aria-expanded') !== 'true';
      button.setAttribute('aria-expanded', String(next));
      panel.hidden = !next;
      const glyph = button.querySelector('span');
      if (glyph) glyph.textContent = next ? '−' : '+';
    });
  });

  listen(root, 'click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const link = event.target.closest('a[href^="#"]');
    if (!link || link.getRootNode() !== root) return;
    const rawHash = link.getAttribute('href').slice(1);
    if (!rawHash) return;
    let id;
    try { id = decodeURIComponent(rawHash); } catch (_) { return; }
    if (!root.getElementById(id)) return;
    event.preventDefault();

    const group = link.closest('.v41-rail-group.has-children');
    if (group) holdRailGroup(group);
    const offcanvasNode = link.closest('#mobile-menu');
    if (offcanvasNode) closeMenu(false);
    scrollToNarrativeAnchor(id);
  });

  listen(root, 'keydown', (event) => {
    if (event.key !== 'Escape') return;
    railGroups.forEach((group) => releaseRailGroup(group));
  });

  function followHash() {
    const id = location.hash.slice(1);
    if (id && root.getElementById(id)) scrollToNarrativeAnchor(id);
  }
  listen(window, "hashchange", followHash);
  listen(events, "revealed", followHash);
  updateNarrativeState();
}
