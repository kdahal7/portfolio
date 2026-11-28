/* =====================================================================
   JAPANESE SAMURAI SUMI-E INK WASH EXPERIENCE SYSTEM
   Light Warm Washi Paper (#F3EFE4) + Sumi Charcoal Ink (#1E1D1B) + Vermilion (#A52A2A)
   ===================================================================== */

const SUMIE_REDUCED_MOTION =
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------------------------------------------------------------
   1. GlobalInkBackground: Procedural Black Ink Clouds & Particles on Washi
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

    // Organic slowly drifting Sumi-e ink-wash clouds on warm Washi paper
    const clouds = Array.from({ length: 7 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 200 + Math.random() * 250,
      vx: (Math.random() - 0.5) * 0.16,
      vy: (Math.random() - 0.5) * 0.12,
      phase: i * 1.4,
      alpha: 0.032 + Math.random() * 0.03,
      isVermilion: i === 3
    }));

    // Floating fine black sumi ink flecks
    const flecks = Array.from({ length: 26 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.8 + Math.random() * 1.9,
      vx: (Math.random() - 0.5) * 0.24,
      vy: -0.1 - Math.random() * 0.18,
      alpha: 0.12 + Math.random() * 0.22
    }));

    const drawFrame = (time) => {
      ctx.clearRect(0, 0, width, height);
      const t = time * 0.00038;

      for (let i = 0; i < clouds.length; i++) {
        const c = clouds[i];
        if (!SUMIE_REDUCED_MOTION) {
          c.x += c.vx + Math.sin(t + c.phase) * 0.1;
          c.y += c.vy + Math.cos(t * 0.8 + c.phase) * 0.08;
          if (c.x < -c.r) c.x = width + c.r;
          if (c.x > width + c.r) c.x = -c.r;
          if (c.y < -c.r) c.y = height + c.r;
          if (c.y > height + c.r) c.y = -c.r;
        }

        const radius = c.r + Math.sin(t * 1.3 + c.phase) * 16;
        const grad = ctx.createRadialGradient(c.x, c.y, radius * 0.06, c.x, c.y, radius);
        if (c.isVermilion) {
          grad.addColorStop(0, `rgba(165, 42, 42, ${c.alpha * 0.55})`);
          grad.addColorStop(0.6, `rgba(165, 42, 42, ${c.alpha * 0.15})`);
          grad.addColorStop(1, 'rgba(243, 239, 228, 0)');
        } else {
          grad.addColorStop(0, `rgba(30, 29, 27, ${c.alpha * 1.4})`);
          grad.addColorStop(0.55, `rgba(92, 88, 80, ${c.alpha * 0.45})`);
          grad.addColorStop(1, 'rgba(243, 239, 228, 0)');
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(c.x, c.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < flecks.length; i++) {
        const f = flecks[i];
        if (!SUMIE_REDUCED_MOTION) {
          f.x += f.vx;
          f.y += f.vy;
          if (f.y < -10) f.y = height + 10;
          if (f.x < -10) f.x = width + 10;
          if (f.x > width + 10) f.x = -10;
        }
        ctx.fillStyle = `rgba(30, 29, 27, ${f.alpha})`;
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
   2. SamuraiAtmosphere: Sumi-e Painting & Misty Mountain Parallax on Washi
   --------------------------------------------------------------------- */
function SamuraiAtmosphere() {
  const inkArtRef = React.useRef(null);
  const mountainRef = React.useRef(null);

  React.useEffect(() => {
    if (SUMIE_REDUCED_MOTION) return;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY || 0;
        if (inkArtRef.current) {
          inkArtRef.current.style.transform = `translate3d(0, ${Math.min(55, y * 0.03)}px, 0)`;
        }
        if (mountainRef.current) {
          mountainRef.current.style.transform = `translate3d(0, ${Math.min(45, y * 0.025)}px, 0)`;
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
    // Subtle Sumi-e Ink Bleed Texture on top-left corner blended into Washi paper
    React.createElement('img', {
      src: 'assets/sumie/paper_ink_mist.jpg',
      alt: '',
      className: 'absolute top-0 left-0 w-full h-full object-cover opacity-[0.16] mix-blend-multiply pointer-events-none select-none'
    }),
    // Authentic Sumi-e Cliff Samurai Ink Painting softly blended on the right horizon
    React.createElement('img', {
      ref: inkArtRef,
      src: 'assets/sumie/samurai_cliff_ink.jpg',
      alt: '',
      className: 'hidden md:block absolute top-16 right-0 w-[44vw] max-w-[620px] h-auto object-contain opacity-[0.14] mix-blend-multiply pointer-events-none select-none will-change-transform'
    }),
    // Misty Mountain Horizon Silhouette along bottom
    React.createElement(
      'svg',
      {
        ref: mountainRef,
        viewBox: '0 0 1440 320',
        preserveAspectRatio: 'none',
        className: 'absolute bottom-0 left-0 w-full h-44 sm:h-64 opacity-[0.09] pointer-events-none will-change-transform'
      },
      React.createElement('path', {
        d: 'M0,320 L0,210 Q180,120 340,195 T680,155 T1040,190 T1440,130 L1440,320 Z',
        fill: '#5C5850'
      }),
      React.createElement('path', {
        d: 'M0,320 L0,255 Q240,185 490,245 T960,215 T1440,235 L1440,320 Z',
        fill: '#1E1D1B'
      })
    )
  );
}

/* ---------------------------------------------------------------------
   3. InkTransition: Organic Ink-Drop Spread & Paper-Fiber Dissolve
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

  const lobes = 30;
  const offsets = Array.from({ length: lobes }, () => 0.76 + Math.random() * 0.46);

  let scrolled = false;
  const startTime = performance.now();
  const spreadDuration = 400;
  const holdDuration = 110;
  const dissolveDuration = 440;

  const drawOrganicBlot = (radius, alpha) => {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#1E1D1B';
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

    // Subtle charcoal watercolor bleed ring
    ctx.strokeStyle = 'rgba(92, 88, 80, 0.35)';
    ctx.lineWidth = 10;
    ctx.stroke();
    ctx.restore();
  };

  const step = (now) => {
    const elapsed = now - startTime;
    ctx.clearRect(0, 0, w, h);

    if (elapsed < spreadDuration) {
      const p = elapsed / spreadDuration;
      const eased = 1 - Math.pow(1 - p, 3);
      drawOrganicBlot(eased * maxRadius, 0.94);
      requestAnimationFrame(step);
    } else if (elapsed < spreadDuration + holdDuration) {
      if (!scrolled) {
        scrolled = true;
        targetEl.scrollIntoView({ behavior: 'auto' });
      }
      drawOrganicBlot(maxRadius, 0.94);
      requestAnimationFrame(step);
    } else if (elapsed < spreadDuration + holdDuration + dissolveDuration) {
      if (!scrolled) {
        scrolled = true;
        targetEl.scrollIntoView({ behavior: 'auto' });
      }
      const p = (elapsed - spreadDuration - holdDuration) / dissolveDuration;
      const alpha = Math.max(0, 0.94 * (1 - p));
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
   4. InkCursorEffects: Organic Sumi Ink Splash Droplets on Click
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
      const size = 4 + Math.random() * 8;
      const isVermilion = i === 0;
      drop.style.left = `${e.clientX}px`;
      drop.style.top = `${e.clientY}px`;
      drop.style.width = `${size}px`;
      drop.style.height = `${size}px`;
      drop.style.background = isVermilion ? 'rgba(165, 42, 42, 0.8)' : 'rgba(30, 29, 27, 0.65)';
      document.body.appendChild(drop);

      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.6;
      const dist = 14 + Math.random() * 26;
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
   5. InkSectionDivider: SVG-Filtered Calligraphic Brush Stroke + Hanko Seal
   --------------------------------------------------------------------- */
function InkSectionDivider({ kanji }) {
  return React.createElement(
    'div',
    { className: 'max-w-5xl mx-auto px-6 py-4 flex items-center justify-center gap-4 select-none opacity-90' },
    React.createElement(
      'svg',
      { viewBox: '0 0 360 18', className: 'flex-1 h-4 max-w-xs overflow-visible sumie-ink-filter', 'aria-hidden': 'true' },
      React.createElement('path', {
        d: 'M4,9 Q90,3 180,9 T356,8',
        fill: 'none',
        stroke: '#1E1D1B',
        strokeWidth: '2.4',
        strokeLinecap: 'round',
        opacity: '0.42'
      }),
      React.createElement('path', {
        d: 'M24,11 Q130,14 260,8 T348,10',
        fill: 'none',
        stroke: '#A52A2A',
        strokeWidth: '1.1',
        strokeLinecap: 'round',
        opacity: '0.45'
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
      { viewBox: '0 0 360 18', className: 'flex-1 h-4 max-w-xs overflow-visible sumie-ink-filter', 'aria-hidden': 'true' },
      React.createElement('path', {
        d: 'M4,8 Q90,14 180,9 T356,9',
        fill: 'none',
        stroke: '#1E1D1B',
        strokeWidth: '2.4',
        strokeLinecap: 'round',
        opacity: '0.42'
      }),
      React.createElement('path', {
        d: 'M12,10 Q110,6 240,11 T336,8',
        fill: 'none',
        stroke: '#A52A2A',
        strokeWidth: '1.1',
        strokeLinecap: 'round',
        opacity: '0.45'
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

  const sections = document.querySelectorAll('main section');
  sections.forEach((sec, idx) => {
    if (idx === 0) return;
    gsap.fromTo(
      sec,
      { y: 24, opacity: 0.15 },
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
