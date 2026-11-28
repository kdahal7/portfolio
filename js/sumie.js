/* =====================================================================
   JAPANESE SAMURAI SUMI-E INK WASH EXPERIENCE SYSTEM
   Reusable Components:
   - GlobalInkBackground
   - SamuraiAtmosphere
   - InkTransition (triggerInkTransition)
   - InkCursorEffects
   - InkSectionDivider
   - InkButton
   - InkReveal (initSumieScrollReveals)
   ===================================================================== */

const SUMIE_REDUCED_MOTION =
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------------------------------------------------------------
   1. GlobalInkBackground: Procedural Ink Clouds, Diffusion & Mist Canvas
   --------------------------------------------------------------------- */
function GlobalInkBackground() {
  const canvasRef = React.useRef(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let rafId = 0;

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize, { passive: true });

    // Organic slowly drifting ink-wash clouds
    const clouds = Array.from({ length: 7 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 180 + Math.random() * 240,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.14,
      phase: i * 1.3,
      alpha: 0.045 + Math.random() * 0.045,
      isVermilion: i === 2
    }));

    // Floating fine ink flecks & paper-fiber ash particles
    const flecks = Array.from({ length: 28 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.9 + Math.random() * 2.1,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -0.12 - Math.random() * 0.22,
      alpha: 0.12 + Math.random() * 0.25
    }));

    const drawFrame = (time) => {
      ctx.clearRect(0, 0, width, height);
      const t = time * 0.0004;

      // Render soft watercolor ink clouds
      for (let i = 0; i < clouds.length; i++) {
        const c = clouds[i];
        if (!SUMIE_REDUCED_MOTION) {
          c.x += c.vx + Math.sin(t + c.phase) * 0.12;
          c.y += c.vy + Math.cos(t * 0.8 + c.phase) * 0.1;
          if (c.x < -c.r) c.x = width + c.r;
          if (c.x > width + c.r) c.x = -c.r;
          if (c.y < -c.r) c.y = height + c.r;
          if (c.y > height + c.r) c.y = -c.r;
        }

        const radius = c.r + Math.sin(t * 1.4 + c.phase) * 18;
        const grad = ctx.createRadialGradient(c.x, c.y, radius * 0.08, c.x, c.y, radius);
        if (c.isVermilion) {
          grad.addColorStop(0, `rgba(181, 120, 96, ${c.alpha * 0.7})`);
          grad.addColorStop(0.6, `rgba(181, 120, 96, ${c.alpha * 0.2})`);
          grad.addColorStop(1, 'rgba(21, 21, 21, 0)');
        } else {
          grad.addColorStop(0, `rgba(41, 41, 41, ${c.alpha * 1.6})`);
          grad.addColorStop(0.5, `rgba(216, 201, 169, ${c.alpha * 0.28})`);
          grad.addColorStop(1, 'rgba(21, 21, 21, 0)');
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(c.x, c.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Render drifting ink flecks
      for (let i = 0; i < flecks.length; i++) {
        const f = flecks[i];
        if (!SUMIE_REDUCED_MOTION) {
          f.x += f.vx;
          f.y += f.vy;
          if (f.y < -10) f.y = height + 10;
          if (f.x < -10) f.x = width + 10;
          if (f.x > width + 10) f.x = -10;
        }
        ctx.fillStyle = `rgba(233, 223, 201, ${f.alpha})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    if (SUMIE_REDUCED_MOTION) {
      drawFrame(0);
    } else {
      const loop = (now) => {
        if (!document.hidden) {
          drawFrame(now);
        }
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return React.createElement('canvas', {
    id: 'sumie-ink-canvas',
    ref: canvasRef,
    'aria-hidden': 'true'
  });
}

/* ---------------------------------------------------------------------
   2. SamuraiAtmosphere: Distant Misty Mountains & Bamboo Silhouettes
   --------------------------------------------------------------------- */
function SamuraiAtmosphere() {
  const mountainRef = React.useRef(null);
  const bambooLeftRef = React.useRef(null);

  React.useEffect(() => {
    if (SUMIE_REDUCED_MOTION) return;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY || 0;
        if (mountainRef.current) {
          mountainRef.current.style.transform = `translate3d(0, ${Math.min(60, y * 0.035)}px, 0)`;
        }
        if (bambooLeftRef.current) {
          bambooLeftRef.current.style.transform = `translate3d(0, ${Math.min(45, y * 0.025)}px, 0)`;
        }
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return React.createElement(
    'div',
    { className: 'samurai-atmosphere-layer', 'aria-hidden': 'true' },
    // Subtle Misty Sumi-e Mountain Range Silhouette along bottom horizon
    React.createElement(
      'svg',
      {
        ref: mountainRef,
        viewBox: '0 0 1440 320',
        preserveAspectRatio: 'none',
        className: 'absolute bottom-0 left-0 w-full h-48 sm:h-72 opacity-[0.16] pointer-events-none will-change-transform'
      },
      React.createElement('path', {
        d: 'M0,320 L0,210 Q180,120 340,195 T680,155 T1040,190 T1440,130 L1440,320 Z',
        fill: '#32302c'
      }),
      React.createElement('path', {
        d: 'M0,320 L0,255 Q240,185 490,245 T960,215 T1440,235 L1440,320 Z',
        fill: '#232220'
      })
    ),
    // Subtle Bamboo Silhouette Stalks on far left edge
    React.createElement(
      'svg',
      {
        ref: bambooLeftRef,
        viewBox: '0 0 180 480',
        className: 'hidden lg:block absolute bottom-12 left-0 w-36 h-96 opacity-[0.12] pointer-events-none will-change-transform'
      },
      React.createElement('path', {
        d: 'M24,480 L30,360 M31,354 L36,240 M37,234 L42,110 M43,104 L46,15',
        stroke: '#cbbda5',
        strokeWidth: '4',
        strokeLinecap: 'round'
      }),
      React.createElement('path', {
        d: 'M62,480 L58,340 M57,334 L53,210 M52,204 L48,80',
        stroke: '#A6A29A',
        strokeWidth: '2.5',
        strokeLinecap: 'round'
      }),
      React.createElement('path', {
        d: 'M36,240 Q70,220 96,232 Q68,244 36,240 Z M42,110 Q78,86 108,96 Q74,112 42,110 Z M53,210 Q18,190 -4,202 Q24,214 53,210 Z',
        fill: '#cbbda5'
      })
    )
  );
}

/* ---------------------------------------------------------------------
   3. InkTransition: Organic Ink-Drop Spread & Dissolve Page Transition
   --------------------------------------------------------------------- */
let activeInkTransition = false;

function triggerInkTransition(targetSelector, originX, originY) {
  const targetEl = document.querySelector(targetSelector);
  if (!targetEl) return;

  if (SUMIE_REDUCED_MOTION) {
    targetEl.scrollIntoView({ behavior: 'auto' });
    return;
  }

  let canvas = document.getElementById('sumie-transition-canvas');
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.id = 'sumie-transition-canvas';
    document.body.appendChild(canvas);
  }
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    targetEl.scrollIntoView({ behavior: 'smooth' });
    return;
  }

  if (activeInkTransition) return;
  activeInkTransition = true;

  const w = (canvas.width = window.innerWidth);
  const h = (canvas.height = window.innerHeight);
  const cx = typeof originX === 'number' ? originX : w / 2;
  const cy = typeof originY === 'number' ? originY : h / 2;
  const maxRadius = Math.hypot(Math.max(cx, w - cx), Math.max(cy, h - cy)) * 1.25;

  // Pre-compute organic irregular ink lobes around 360 degrees
  const lobes = 28;
  const offsets = Array.from({ length: lobes }, () => 0.78 + Math.random() * 0.44);

  let scrolled = false;
  const startTime = performance.now();
  const spreadDuration = 420; // ms
  const holdDuration = 120;   // ms
  const dissolveDuration = 460; // ms

  const drawOrganicBlot = (radius, alpha) => {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#232220';
    ctx.beginPath();
    for (let i = 0; i <= lobes; i++) {
      const idx = i % lobes;
      const angle = (idx / lobes) * Math.PI * 2;
      const r = radius * offsets[idx];
      const px = cx + Math.cos(angle) * r;
      const py = cy + Math.sin(angle) * r;
      if (i === 0) {
        ctx.moveTo(px, py);
      } else {
        const prevIdx = (i - 1) % lobes;
        const prevAngle = (prevIdx / lobes) * Math.PI * 2;
        const midAngle = (prevAngle + angle) / 2;
        const midR = radius * ((offsets[prevIdx] + offsets[idx]) * 0.54);
        ctx.quadraticCurveTo(
          cx + Math.cos(midAngle) * midR,
          cy + Math.sin(midAngle) * midR,
          px,
          py
        );
      }
    }
    ctx.closePath();
    ctx.fill();

    // Subtle warm ink bleed edge
    ctx.strokeStyle = 'rgba(181, 120, 96, 0.25)';
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.restore();
  };

  const step = (now) => {
    const elapsed = now - startTime;
    ctx.clearRect(0, 0, w, h);

    if (elapsed < spreadDuration) {
      const p = elapsed / spreadDuration;
      const eased = 1 - Math.pow(1 - p, 3);
      drawOrganicBlot(eased * maxRadius, 0.96);
      requestAnimationFrame(step);
    } else if (elapsed < spreadDuration + holdDuration) {
      if (!scrolled) {
        scrolled = true;
        targetEl.scrollIntoView({ behavior: 'auto' });
      }
      drawOrganicBlot(maxRadius, 0.96);
      requestAnimationFrame(step);
    } else if (elapsed < spreadDuration + holdDuration + dissolveDuration) {
      if (!scrolled) {
        scrolled = true;
        targetEl.scrollIntoView({ behavior: 'auto' });
      }
      const p = (elapsed - spreadDuration - holdDuration) / dissolveDuration;
      const alpha = Math.max(0, 0.96 * (1 - p));
      drawOrganicBlot(maxRadius * (1 + p * 0.08), alpha);
      requestAnimationFrame(step);
    } else {
      ctx.clearRect(0, 0, w, h);
      activeInkTransition = false;
    }
  };

  requestAnimationFrame(step);
}

/* ---------------------------------------------------------------------
   4. InkCursorEffects: Organic Ink Splash Droplets on Click
   --------------------------------------------------------------------- */
function initInkCursorEffects() {
  if (SUMIE_REDUCED_MOTION) return;
  if (window.__sumieInkCursorAttached) return;
  window.__sumieInkCursorAttached = true;

  document.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    const count = 6;
    for (let i = 0; i < count; i++) {
      const drop = document.createElement('span');
      drop.className = 'ink-splash-drop';
      const size = 5 + Math.random() * 9;
      const isVermilion = i === 0;
      drop.style.left = `${e.clientX}px`;
      drop.style.top = `${e.clientY}px`;
      drop.style.width = `${size}px`;
      drop.style.height = `${size}px`;
      drop.style.background = isVermilion ? 'rgba(181, 120, 96, 0.85)' : 'rgba(233, 223, 201, 0.65)';
      document.body.appendChild(drop);

      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.6;
      const dist = 16 + Math.random() * 28;
      if (typeof gsap !== 'undefined') {
        gsap.to(drop, {
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist,
          scale: 0.15,
          opacity: 0,
          duration: 0.45 + Math.random() * 0.2,
          ease: 'power2.out',
          onComplete: () => drop.remove()
        });
      } else {
        setTimeout(() => drop.remove(), 450);
      }
    }
  }, { passive: true });
}

/* ---------------------------------------------------------------------
   5. InkSectionDivider: Calligraphic Sumi-e Brush Stroke + Hanko Seal
   --------------------------------------------------------------------- */
function InkSectionDivider({ kanji }) {
  return React.createElement(
    'div',
    { className: 'max-w-5xl mx-auto px-6 py-4 flex items-center justify-center gap-4 select-none opacity-85' },
    React.createElement(
      'svg',
      { viewBox: '0 0 360 18', className: 'flex-1 h-4 max-w-xs overflow-visible', 'aria-hidden': 'true' },
      React.createElement('path', {
        d: 'M4,9 Q90,3 180,9 T356,8',
        fill: 'none',
        stroke: '#cbbda5',
        strokeWidth: '2.2',
        strokeLinecap: 'round',
        opacity: '0.35'
      }),
      React.createElement('path', {
        d: 'M24,11 Q130,14 260,8 T348,10',
        fill: 'none',
        stroke: '#b57860',
        strokeWidth: '1.1',
        strokeLinecap: 'round',
        opacity: '0.55'
      })
    ),
    React.createElement(
      'span',
      {
        className: 'hanko-seal w-7 h-7 rounded-sm text-xs tracking-tighter shrink-0',
        title: 'Sumi-e Seal'
      },
      kanji || '道'
    ),
    React.createElement(
      'svg',
      { viewBox: '0 0 360 18', className: 'flex-1 h-4 max-w-xs overflow-visible', 'aria-hidden': 'true' },
      React.createElement('path', {
        d: 'M4,8 Q90,14 180,9 T356,9',
        fill: 'none',
        stroke: '#cbbda5',
        strokeWidth: '2.2',
        strokeLinecap: 'round',
        opacity: '0.35'
      }),
      React.createElement('path', {
        d: 'M12,10 Q110,6 240,11 T336,8',
        fill: 'none',
        stroke: '#b57860',
        strokeWidth: '1.1',
        strokeLinecap: 'round',
        opacity: '0.55'
      })
    )
  );
}

/* ---------------------------------------------------------------------
   6. InkButton: Reusable Sumi-e Brush Button
   --------------------------------------------------------------------- */
function InkButton({ children, onClick, href, className = '', ...rest }) {
  const baseClass = `sumie-btn ${className}`;
  if (href) {
    return React.createElement('a', { href, onClick, className: baseClass, ...rest }, children);
  }
  return React.createElement('button', { onClick, className: baseClass, ...rest }, children);
}

/* ---------------------------------------------------------------------
   7. InkReveal: ScrollTrigger Calligraphy Brush & Paper Diffusion Reveals
   --------------------------------------------------------------------- */
function initSumieScrollReveals() {
  if (SUMIE_REDUCED_MOTION || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    return;
  }
  gsap.registerPlugin(ScrollTrigger);

  // Brush-stroke wipe reveal for section headings
  const headings = document.querySelectorAll('main section h2');
  headings.forEach((h2) => {
    gsap.fromTo(
      h2,
      { clipPath: 'inset(0 100% 0 0)', opacity: 0.25 },
      {
        clipPath: 'inset(0 0% 0 0)',
        opacity: 1,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: h2,
          start: 'top 88%',
          once: true
        }
      }
    );
  });

  // Gentle ink diffusion reveal for major sections
  const sections = document.querySelectorAll('main section');
  sections.forEach((sec, idx) => {
    if (idx === 0) return; // Hero visible immediately
    gsap.fromTo(
      sec,
      { y: 26, opacity: 0.15 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sec,
          start: 'top 86%',
          once: true
        }
      }
    );
  });
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initInkCursorEffects);
  } else {
    initInkCursorEffects();
  }
}
