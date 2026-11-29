/* =====================================================================
   SCROLL SAMURAI — Ink Path Rail, Katana-Cut Reveals & Sprite Runner
   Vanilla JS + GSAP 3.12.5 + ScrollTrigger (Zero Build, Relative Paths)
   ===================================================================== */
(function () {
  'use strict';

  const SECTION_META = {
    'hero':             { kanji: '影', name: 'SANCTUARY' },
    'pixel-chronicles': { kanji: '絵', name: 'VISTAS' },
    'terminal':         { kanji: '冥', name: 'SAKAI OS' },
    'duel-section':     { kanji: '決', name: 'DUEL' },
    'projects':         { kanji: '作', name: 'PROJECTS' },
    'opensource':       { kanji: '源', name: 'OPEN SOURCE' },
    'skills':           { kanji: '技', name: 'ARSENAL' },
    'experience':       { kanji: '経', name: 'EXPERIENCE' },
    'contact':          { kanji: '文', name: 'CONTACT' }
  };

  let initialized = false;

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function isIntroActive() {
    return document.body && document.body.style.overflow === 'hidden';
  }

  function isInkTransitionActive() {
    try {
      return typeof activeInkTransition !== 'undefined' && Boolean(activeInkTransition);
    } catch (_) {
      return false;
    }
  }

  // Re-draws Game/js/sprites.js 'samurai-player' (56x68) onto a plain canvas
  function createSamuraiSpriteCanvas() {
    const canvas = document.createElement('canvas');
    canvas.width = 56;
    canvas.height = 68;
    canvas.className = 'ss-svg';
    const ctx = canvas.getContext('2d');

    // Kasa straw hat
    ctx.fillStyle = '#292521';
    ctx.beginPath();
    ctx.moveTo(8, 20);
    ctx.lineTo(28, 7);
    ctx.lineTo(48, 20);
    ctx.closePath();
    ctx.fill();

    // Hat rim highlight
    ctx.strokeStyle = '#A52A2A';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(10, 20);
    ctx.lineTo(46, 20);
    ctx.stroke();

    // Head & scarf
    ctx.fillStyle = '#1E1D1B';
    ctx.fillRect(22, 20, 12, 10);
    ctx.fillStyle = '#A52A2A';
    ctx.fillRect(18, 28, 18, 5);

    // Flowing scarf tail
    ctx.beginPath();
    ctx.moveTo(18, 29);
    ctx.lineTo(5, 36);
    ctx.lineTo(9, 41);
    ctx.lineTo(20, 33);
    ctx.fill();

    // Haori kimono torso
    ctx.fillStyle = '#1E1D1B';
    ctx.beginPath();
    ctx.moveTo(17, 33);
    ctx.lineTo(39, 33);
    ctx.lineTo(43, 53);
    ctx.lineTo(13, 53);
    ctx.closePath();
    ctx.fill();

    // Hakama legs
    ctx.fillRect(16, 53, 8, 13);
    ctx.fillRect(32, 53, 8, 13);

    // Katana scabbard
    ctx.strokeStyle = '#5C5850';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(10, 48);
    ctx.lineTo(47, 37);
    ctx.stroke();

    return canvas;
  }

  // Re-draws Game/js/sprites.js 'ink-slash' (84x56) onto a plain canvas
  function createInkSlashCanvas() {
    const canvas = document.createElement('canvas');
    canvas.width = 84;
    canvas.height = 56;
    canvas.className = 'ss-katana-swing';
    const ctx = canvas.getContext('2d');

    ctx.strokeStyle = '#1E1D1B';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(22, 28, 34, -0.9, 0.9);
    ctx.stroke();

    ctx.strokeStyle = '#A52A2A';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(26, 28, 30, -0.75, 0.75);
    ctx.stroke();

    return canvas;
  }

  function injectStyles() {
    if (document.getElementById('scroll-samurai-styles')) return;
    const style = document.createElement('style');
    style.id = 'scroll-samurai-styles';
    style.textContent = `
      .ss-rail {
        position: fixed;
        left: 0;
        right: 0;
        bottom: 0;
        height: 102px;
        padding-bottom: env(safe-area-inset-bottom, 0px);
        z-index: 40;
        pointer-events: none;
        display: flex;
        align-items: flex-end;
        justify-content: center;
        transition: opacity 0.35s ease, transform 0.35s ease;
      }
      .ss-rail.is-hidden {
        opacity: 0;
        transform: translateY(14px);
      }
      .ss-track-wrap {
        position: relative;
        width: min(92vw, 1040px);
        height: 76px;
        margin-bottom: 12px;
      }
      .ss-track-bg {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 14px;
        height: 2px;
        background: rgba(30, 29, 27, 0.18);
        border-radius: 2px;
      }
      .ss-track-fill {
        position: absolute;
        left: 0;
        bottom: 14px;
        height: 2.5px;
        width: 0%;
        background: linear-gradient(90deg, #1E1D1B 0%, #A52A2A 100%);
        border-radius: 2px;
      }
      .ss-marker {
        position: absolute;
        bottom: 7px;
        width: 16px;
        height: 16px;
        margin-left: -8px;
        border-radius: 9999px;
        border: 1.5px solid rgba(30, 29, 27, 0.55);
        background: #F3EFE4;
        pointer-events: auto;
        cursor: pointer;
        transition: transform 0.2s ease, background-color 0.2s ease, border-color 0.2s ease;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0;
      }
      .ss-marker::after {
        content: '';
        width: 5px;
        height: 5px;
        border-radius: 9999px;
        background: rgba(30, 29, 27, 0.55);
        transition: background-color 0.2s ease;
      }
      .ss-marker:hover,
      .ss-marker:focus-visible {
        transform: scale(1.25);
        border-color: #A52A2A;
        outline: 2px solid rgba(165, 42, 42, 0.35);
        outline-offset: 2px;
      }
      .ss-marker.is-active {
        background: #A52A2A;
        border-color: #A52A2A;
        transform: scale(1.18);
      }
      .ss-marker.is-active::after {
        background: #F3EFE4;
      }
      .ss-marker-tip {
        position: absolute;
        bottom: 22px;
        left: 50%;
        transform: translateX(-50%) translateY(4px);
        background: #1E1D1B;
        color: #F3EFE4;
        font-family: "JetBrains Mono", monospace;
        font-size: 10px;
        letter-spacing: 0.08em;
        padding: 3px 7px;
        border-radius: 4px;
        white-space: nowrap;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.18s ease, transform 0.18s ease;
      }
      .ss-marker:hover .ss-marker-tip,
      .ss-marker:focus-visible .ss-marker-tip {
        opacity: 1;
        transform: translateX(-50%) translateY(0);
      }
      .ss-runner {
        position: absolute;
        left: 0;
        bottom: 13px;
        width: 64px;
        height: 78px;
        margin-left: -32px;
        pointer-events: none;
        will-change: transform;
        --ss-step: 0.28s;
      }
      .ss-flip {
        position: relative;
        width: 100%;
        height: 100%;
        transform-origin: center bottom;
        transition: transform 0.14s ease-out;
      }
      .ss-svg {
        width: 64px;
        height: 78px;
        display: block;
        image-rendering: auto;
        transform-origin: center bottom;
        animation: ss-idle 1.8s ease-in-out infinite;
      }
      .ss-runner.is-running .ss-svg {
        animation: ss-run var(--ss-step, 0.28s) ease-in-out infinite;
      }
      .ss-runner.is-dashing .ss-svg {
        animation: ss-dash var(--ss-step, 0.16s) ease-in-out infinite;
      }
      .ss-katana-swing {
        position: absolute;
        left: 26px;
        top: 6px;
        width: 62px;
        height: 42px;
        pointer-events: none;
        transform-origin: 12% 55%;
        animation: ss-swing 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }
      .ss-speed-lines {
        position: absolute;
        left: -26px;
        top: 24px;
        width: 28px;
        height: 22px;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.15s ease;
      }
      .ss-runner.is-dashing .ss-speed-lines {
        opacity: 0.85;
      }
      .ss-speed-lines span {
        display: block;
        height: 1.5px;
        background: linear-gradient(90deg, transparent, #A52A2A);
        margin: 4px 0;
        border-radius: 2px;
      }
      .ss-speed-lines span:nth-child(2) { width: 22px; background: linear-gradient(90deg, transparent, #1E1D1B); }
      .ss-ink-dust {
        position: absolute;
        bottom: 13px;
        width: 4px;
        height: 4px;
        border-radius: 9999px;
        background: #1E1D1B;
        opacity: 0.55;
        pointer-events: none;
      }
      .ss-slash-layer {
        position: fixed;
        inset: 0;
        z-index: 9990;
        pointer-events: none;
        overflow: hidden;
      }
      .ss-slash-blade {
        position: absolute;
        left: 50%;
        top: 50%;
        width: 150vmax;
        height: 5px;
        background: linear-gradient(90deg, transparent 0%, #1E1D1B 25%, #A52A2A 55%, #1E1D1B 80%, transparent 100%);
        box-shadow: 0 0 18px rgba(165, 42, 42, 0.55);
        transform-origin: center center;
        opacity: 0;
      }
      .ss-hanko-tag {
        position: fixed;
        right: 24px;
        top: 84px;
        z-index: 9990;
        pointer-events: none;
        display: flex;
        align-items: center;
        gap: 8px;
        background: rgba(243, 239, 228, 0.94);
        border: 1.5px solid #A52A2A;
        padding: 6px 12px;
        border-radius: 6px;
        box-shadow: 0 8px 24px rgba(30, 29, 27, 0.14);
        opacity: 0;
      }
      .ss-hanko-kanji {
        width: 24px;
        height: 24px;
        border-radius: 4px;
        background: #A52A2A;
        color: #F3EFE4;
        font-family: "Shippori Mincho", serif;
        font-weight: 800;
        font-size: 14px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .ss-hanko-name {
        font-family: "JetBrains Mono", monospace;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.12em;
        color: #1E1D1B;
      }
      @keyframes ss-idle {
        0%, 100% { transform: translateY(0px); }
        50%      { transform: translateY(-1.4px); }
      }
      @keyframes ss-run {
        0%, 100% { transform: translateY(0px) rotate(3deg) scaleY(1.03); }
        50%      { transform: translateY(-3px) rotate(6deg) scaleY(0.97); }
      }
      @keyframes ss-dash {
        0%, 100% { transform: translateY(-1px) rotate(9deg) scaleY(0.96); }
        50%      { transform: translateY(-3.5px) rotate(9deg) scaleY(1.02); }
      }
      @keyframes ss-swing {
        0%   { transform: rotate(-125deg) scale(0.8); opacity: 0.95; }
        70%  { transform: rotate(36deg) scale(1.08); opacity: 1; }
        100% { transform: rotate(36deg) scale(1.12); opacity: 0; }
      }
      @media (max-width: 640px) {
        .ss-rail { height: 90px; }
        .ss-track-wrap { height: 64px; margin-bottom: 8px; }
        .ss-runner { width: 46px; height: 56px; margin-left: -23px; }
        .ss-svg { width: 46px; height: 56px; }
        .ss-katana-swing { left: 18px; top: 4px; width: 46px; height: 32px; }
        .ss-hanko-tag { right: 12px; top: 76px; }
      }
    `;
    document.head.appendChild(style);
  }

  function initScrollSamurai() {
    if (initialized) return;
    const main = document.querySelector('main');
    if (!main) return;
    const sections = Array.from(main.querySelectorAll(':scope > section'));
    if (!sections.length) return;

    initialized = true;
    const reduced = prefersReducedMotion();
    const hasGsap = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';
    if (hasGsap) gsap.registerPlugin(ScrollTrigger);

    injectStyles();

    // Build Fixed Bottom Ink Path Rail
    const rail = document.createElement('nav');
    rail.className = 'ss-rail';
    rail.setAttribute('aria-label', 'Section Progress Path');

    const wrap = document.createElement('div');
    wrap.className = 'ss-track-wrap';

    const bgLine = document.createElement('div');
    bgLine.className = 'ss-track-bg';
    const fillLine = document.createElement('div');
    fillLine.className = 'ss-track-fill';

    wrap.appendChild(bgLine);
    wrap.appendChild(fillLine);

    const markers = sections.map((sec, idx) => {
      const key = sec.id || 'experience';
      const meta = SECTION_META[key] || { kanji: '道', name: (key || 'SECTION').toUpperCase() };
      const pct = sections.length > 1 ? (idx / (sections.length - 1)) * 100 : 0;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ss-marker' + (idx === 0 ? ' is-active' : '');
      btn.style.left = pct + '%';
      btn.setAttribute('aria-label', `Jump to ${meta.name}`);

      const tip = document.createElement('span');
      tip.className = 'ss-marker-tip';
      tip.textContent = `${meta.kanji} ${meta.name}`;
      btn.appendChild(tip);

      btn.addEventListener('click', (e) => {
        const rect = btn.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        if (sec.id && typeof window.triggerInkTransition === 'function') {
          window.triggerInkTransition('#' + sec.id, cx, cy);
        } else {
          sec.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
        }
      });

      wrap.appendChild(btn);
      return { btn, sec, meta };
    });

    // Runner & Slash Overlay (omitted in reduced-motion mode)
    let runner = null;
    let flipEl = null;
    let slashLayer = null;
    let slashBlade = null;
    let hankoTag = null;
    let hankoKanji = null;
    let hankoName = null;

    if (!reduced) {
      runner = document.createElement('div');
      runner.className = 'ss-runner';

      flipEl = document.createElement('div');
      flipEl.className = 'ss-flip';

      const speedLines = document.createElement('div');
      speedLines.className = 'ss-speed-lines';
      speedLines.innerHTML = '<span></span><span></span><span></span>';
      flipEl.appendChild(speedLines);
      flipEl.appendChild(createSamuraiSpriteCanvas());

      runner.appendChild(flipEl);
      wrap.appendChild(runner);

      slashLayer = document.createElement('div');
      slashLayer.className = 'ss-slash-layer';
      slashBlade = document.createElement('div');
      slashBlade.className = 'ss-slash-blade';
      slashLayer.appendChild(slashBlade);

      hankoTag = document.createElement('div');
      hankoTag.className = 'ss-hanko-tag';
      hankoKanji = document.createElement('span');
      hankoKanji.className = 'ss-hanko-kanji';
      hankoName = document.createElement('span');
      hankoName.className = 'ss-hanko-name';
      hankoTag.appendChild(hankoKanji);
      hankoTag.appendChild(hankoName);

      document.body.appendChild(slashLayer);
      document.body.appendChild(hankoTag);
    }

    rail.appendChild(wrap);
    document.body.appendChild(rail);

    // Hide rail while SamuraiIntroOpener is active (body overflow hidden)
    const syncIntroVisibility = () => {
      if (isIntroActive()) rail.classList.add('is-hidden');
      else rail.classList.remove('is-hidden');
    };
    syncIntroVisibility();
    const introObserver = new MutationObserver(syncIntroVisibility);
    introObserver.observe(document.body, { attributes: true, attributeFilter: ['style'] });

    // Reduced-motion fallback: update active marker & progress bar on scroll only
    const setActiveMarker = (idx) => {
      markers.forEach((m, i) => m.btn.classList.toggle('is-active', i === idx));
    };

    const updateProgressOnly = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      fillLine.style.width = (ratio * 100) + '%';

      let activeIdx = 0;
      const mid = window.innerHeight * 0.55;
      sections.forEach((sec, i) => {
        if (sec.getBoundingClientRect().top <= mid) activeIdx = i;
      });
      setActiveMarker(activeIdx);
    };

    if (reduced || !hasGsap) {
      window.addEventListener('scroll', updateProgressOnly, { passive: true });
      updateProgressOnly();
      return;
    }

    // Ticker-driven smooth runner movement, direction flip, speed & ink dust
    const initTime = performance.now();
    let curX = 0;
    let lastDustAt = 0;
    let facing = 1;

    const spawnInkDust = (x) => {
      const dot = document.createElement('span');
      dot.className = 'ss-ink-dust';
      dot.style.left = (x - facing * 10) + 'px';
      wrap.appendChild(dot);
      gsap.to(dot, {
        x: -facing * (12 + Math.random() * 14),
        y: -(4 + Math.random() * 8),
        opacity: 0,
        scale: 0.3,
        duration: 0.38,
        ease: 'power1.out',
        onComplete: () => dot.remove()
      });
    };

    gsap.ticker.add(() => {
      const trackW = wrap.clientWidth || 1;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const targetX = ratio * trackW;

      const delta = targetX - curX;
      curX += delta * 0.16;
      const speed = Math.abs(delta);

      fillLine.style.width = ((curX / trackW) * 100) + '%';
      runner.style.transform = `translate3d(${curX}px, 0, 0)`;

      if (speed > 0.35) {
        facing = delta >= 0 ? 1 : -1;
        flipEl.style.transform = `scaleX(${facing})`;
        runner.classList.add('is-running');
        runner.classList.toggle('is-dashing', speed > 14);
        const stepSec = Math.max(0.14, Math.min(0.34, 0.34 - speed * 0.009));
        runner.style.setProperty('--ss-step', stepSec.toFixed(3) + 's');

        const now = performance.now();
        if (now - lastDustAt > (speed > 14 ? 55 : 110)) {
          lastDustAt = now;
          spawnInkDust(curX);
        }
      } else {
        runner.classList.remove('is-running', 'is-dashing');
      }
    });

    // Section Crossing Slash + Hanko Tag (cooldown 900ms)
    let lastSlashAt = 0;
    let lastSectionIdx = -1;

    const triggerSectionSlash = (idx, directionDown) => {
      setActiveMarker(idx);
      const now = performance.now();
      if (now - initTime < 1200) return;
      if (isIntroActive() || isInkTransitionActive()) return;
      if (idx === lastSectionIdx || now - lastSlashAt < 900) return;

      lastSectionIdx = idx;
      lastSlashAt = now;

      // Runner slash pose with rotating ink-slash arc
      runner.classList.add('is-slashing');
      const existingSwing = flipEl.querySelector('.ss-katana-swing');
      if (existingSwing) existingSwing.remove();
      const swing = createInkSlashCanvas();
      flipEl.appendChild(swing);
      setTimeout(() => {
        if (swing.parentNode) swing.remove();
        runner.classList.remove('is-slashing');
      }, 500);

      // Full-screen ink + vermilion diagonal slash
      const angle = directionDown ? -26 : 154;
      gsap.killTweensOf(slashBlade);
      gsap.fromTo(
        slashBlade,
        {
          xPercent: directionDown ? 35 : -135,
          yPercent: directionDown ? -120 : 20,
          rotation: angle,
          opacity: 0.95,
          scaleX: 0.7
        },
        {
          xPercent: directionDown ? -135 : 35,
          yPercent: directionDown ? 20 : -120,
          rotation: angle,
          opacity: 0,
          scaleX: 1.15,
          duration: 0.48,
          ease: 'power3.out'
        }
      );

      // Hanko Tag popup
      const meta = markers[idx].meta;
      hankoKanji.textContent = meta.kanji;
      hankoName.textContent = meta.name;
      gsap.killTweensOf(hankoTag);
      gsap.fromTo(
        hankoTag,
        { opacity: 0, y: -10, scale: 0.92 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.24,
          ease: 'back.out(1.6)',
          onComplete: () => {
            gsap.to(hankoTag, { opacity: 0, y: -6, duration: 0.35, delay: 0.85 });
          }
        }
      );
    };

    sections.forEach((sec, idx) => {
      ScrollTrigger.create({
        trigger: sec,
        start: 'top 55%',
        end: 'bottom 55%',
        onEnter: () => triggerSectionSlash(idx, true),
        onEnterBack: () => triggerSectionSlash(idx, false)
      });
    });

    // Katana-Cut Diagonal Reveals (both directions, explicit clearProps)
    const sweepShow = (targets, fromLeft, staggerVal) => {
      gsap.killTweensOf(targets);
      gsap.fromTo(
        targets,
        {
          clipPath: fromLeft ? 'polygon(0 0, 0 0, 0 100%, 0 100%)' : 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)',
          opacity: 0.08,
          y: fromLeft ? 14 : -14
        },
        {
          clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
          opacity: 1,
          y: 0,
          duration: 0.62,
          stagger: staggerVal || 0,
          ease: 'power3.out',
          clearProps: 'clipPath,opacity,transform'
        }
      );
    };

    const sweepHide = (targets, toLeft) => {
      gsap.killTweensOf(targets);
      gsap.to(targets, {
        clipPath: toLeft ? 'polygon(0 0, 0 0, 0 100%, 0 100%)' : 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)',
        opacity: 0.08,
        duration: 0.35,
        ease: 'power2.in'
      });
    };

    sections.forEach((sec) => {
      if (sec.id === 'hero') return;
      const isTerminal = sec.id === 'terminal';
      const blocks = Array.from(sec.children);

      blocks.forEach((block) => {
        const cards = !isTerminal ? Array.from(block.querySelectorAll('.sumie-card')) : [];
        const targets = cards.length >= 2 ? cards : [block];
        const staggerVal = cards.length >= 2 ? 0.07 : 0;

        ScrollTrigger.create({
          trigger: block,
          start: 'top 88%',
          end: 'bottom 10%',
          onEnter: () => sweepShow(targets, true, staggerVal),
          onEnterBack: () => sweepShow(targets, false, staggerVal),
          onLeave: () => sweepHide(targets, false),
          onLeaveBack: () => sweepHide(targets, true)
        });
      });
    });

    // Hanko Seal Stamp + Sibling SVG Path Drawing inside <main>
    const seals = main.querySelectorAll('.hanko-seal');
    seals.forEach((seal) => {
      const parent = seal.parentElement;
      const paths = parent ? Array.from(parent.querySelectorAll('svg path')) : [];
      paths.forEach((p) => {
        p.setAttribute('pathLength', '1');
        p.style.strokeDasharray = '1';
        p.style.strokeDashoffset = '1';
      });

      ScrollTrigger.create({
        trigger: seal,
        start: 'top 86%',
        onEnter: () => {
          gsap.fromTo(
            seal,
            { scale: 2.2, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.55, ease: 'back.out(1.7)', clearProps: 'opacity,transform' }
          );
          if (paths.length) {
            gsap.fromTo(
              paths,
              { strokeDashoffset: 1 },
              { strokeDashoffset: 0, duration: 0.85, stagger: 0.1, ease: 'power2.out' }
            );
          }
        },
        onEnterBack: () => {
          gsap.fromTo(
            seal,
            { scale: 1.8, opacity: 0.3 },
            { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.5)', clearProps: 'opacity,transform' }
          );
          if (paths.length) {
            gsap.to(paths, { strokeDashoffset: 0, duration: 0.6, ease: 'power2.out' });
          }
        }
      });
    });

    // Refresh ScrollTrigger for async fonts, images, intro & dynamic layouts
    window.addEventListener('load', () => ScrollTrigger.refresh());
    setTimeout(() => ScrollTrigger.refresh(), 1500);
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => ScrollTrigger.refresh());
      ro.observe(document.body);
    }
  }

  // Re-point window.initSumieScrollReveals so App()'s existing call starts us
  window.initSumieScrollReveals = initScrollSamurai;

  // Fallback if window loads before or without App() invoking initSumieScrollReveals
  window.addEventListener('load', () => {
    setTimeout(() => {
      if (!initialized) initScrollSamurai();
    }, 250);
  });
})();
