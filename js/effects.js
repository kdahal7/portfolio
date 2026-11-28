/* =====================================================================
   KATANA AUDIO SYNTHESIZER & BLADE SLASH EFFECT (Web Audio API)
   ===================================================================== */
let audioCtx = null;
function getAudioContext() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) audioCtx = new AudioContext();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function playBladeSlashSound() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // White noise swoosh filter
    const bufferSize = ctx.sampleRate * 0.3;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(3400, now);
    filter.frequency.exponentialRampToValueAtTime(400, now + 0.28);
    filter.Q.setValueAtTime(3.5, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.01, now);
    gain.gain.exponentialRampToValueAtTime(0.65, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);

    // Harmonic ring chime
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1550, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.3);

    oscGain.gain.setValueAtTime(0.25, now);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.3);
  } catch (err) {
    // Ignore audio restrictions
  }
}

function triggerVisualSlash() {
  playBladeSlashSound();
  const overlay = document.getElementById('slash-overlay');
  if (!overlay) return;

  const slashEl = document.createElement('div');
  slashEl.style.position = 'absolute';
  slashEl.style.top = `${window.innerHeight * 0.45}px`;
  slashEl.style.left = '-25%';
  slashEl.style.width = '150%';
  slashEl.style.height = '3.5px';
  slashEl.style.background = 'linear-gradient(90deg, transparent, #c98a62, #ffffff, #c87948, transparent)';
  slashEl.style.boxShadow = '0 0 25px 4px rgba(255,87,34,0.9), 0 0 45px 8px rgba(255,112,67,0.6)';
  slashEl.style.transform = 'rotate(-30deg)';
  slashEl.style.transition = 'all 0.35s cubic-bezier(0.1, 0.9, 0.2, 1)';
  slashEl.style.opacity = '1';

  overlay.appendChild(slashEl);

  setTimeout(() => {
    slashEl.style.opacity = '0';
    slashEl.style.transform = 'rotate(-30deg) scaleY(5)';
  }, 90);

  setTimeout(() => {
    slashEl.remove();
  }, 420);
}

/* =====================================================================
   THREE.JS AMBIENT 3D GEOMETRIC & KATANA BLADE (Performance Optimized)
   ===================================================================== */
function initThree() {
  const container = document.getElementById('three-canvas-container');
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 18;

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: "high-performance" });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
  container.appendChild(renderer.domElement);

  const group = new THREE.Group();
  scene.add(group);

  // Modern Wireframe Polyhedron
  const coreGeo = new THREE.IcosahedronGeometry(3.5, 1);
  const coreMat = new THREE.MeshBasicMaterial({
    color: 0x222738,
    wireframe: true,
    transparent: true,
    opacity: 0.4
  });
  const core = new THREE.Mesh(coreGeo, coreMat);
  group.add(core);

  // Warm Amber Orbit Ring
  const ringGeo = new THREE.TorusGeometry(5.8, 0.03, 8, 80);
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xff5722, transparent: true, opacity: 0.4 });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = Math.PI / 3;
  group.add(ring);

  // 3D KATANA BLADE MODEL
  const bladeGroup = new THREE.Group();
  
  // Steel Blade
  const bladeGeo = new THREE.BoxGeometry(0.12, 11, 0.45);
  const bladeMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    metalness: 0.95,
    roughness: 0.15,
    emissive: 0xff5722,
    emissiveIntensity: 0.1
  });
  const blade = new THREE.Mesh(bladeGeo, bladeMat);
  bladeGroup.add(blade);

  // Brass Tsuba (Guard)
  const tsubaGeo = new THREE.CylinderGeometry(0.85, 0.85, 0.15, 24);
  const tsubaMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.25 });
  const tsuba = new THREE.Mesh(tsubaGeo, tsubaMat);
  tsuba.position.y = -3.5;
  bladeGroup.add(tsuba);

  // Wrapped Tsuka (Hilt)
  const hiltGeo = new THREE.CylinderGeometry(0.28, 0.28, 3.2, 16);
  const hiltMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.85 });
  const hilt = new THREE.Mesh(hiltGeo, hiltMat);
  hilt.position.y = -5.1;
  bladeGroup.add(hilt);

  bladeGroup.rotation.z = -Math.PI / 4;
  bladeGroup.position.set(8.5, -2, -3);
  group.add(bladeGroup);

  // Lighting for the blade
  const lightWarm = new THREE.PointLight(0xff7043, 2.5, 45);
  lightWarm.position.set(12, 10, 8);
  scene.add(lightWarm);

  const ambient = new THREE.AmbientLight(0xffffff, 0.6);
  scene.add(ambient);

  // Subtle floating ember sparks
  const pCount = 180;
  const pGeo = new THREE.BufferGeometry();
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 45;
    pPos[i * 3 + 1] = (Math.random() - 0.5) * 35;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 25;
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const pMat = new THREE.PointsMaterial({
    size: 0.12,
    color: 0xff7043,
    transparent: true,
    opacity: 0.55
  });
  const particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);

  let mouseX = 0, mouseY = 0;
  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * -2;
  }, { passive: true });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  function renderLoop() {
    requestAnimationFrame(renderLoop);
    group.rotation.y += 0.003;
    group.rotation.x = mouseY * 0.12;
    group.rotation.z = mouseX * 0.12;

    ring.rotation.z += 0.004;
    bladeGroup.rotation.y += 0.007;
    particles.rotation.y += 0.0006;

    camera.position.x += (mouseX * 1.0 - camera.position.x) * 0.04;
    camera.position.y += (mouseY * 1.0 - camera.position.y) * 0.04;
    renderer.render(scene, camera);
  }
  renderLoop();
}

/* =====================================================================
   CUSTOM SAMURAI KATANA MOUSE CURSOR
   ===================================================================== */
function initKatanaCursor() {
  if (!window.matchMedia || !window.matchMedia('(pointer: fine)').matches) return;

  const dot = document.createElement('div');
  dot.className = 'katana-cursor-dot';
  dot.innerHTML = `<svg viewBox="0 0 32 32" width="28" height="28" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 3 L24 14 L15 17 L12 26 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M3 3 L15 17" stroke="#c87948" stroke-width="1.4" stroke-linecap="round"/>
    <circle cx="15" cy="17" r="2.2" fill="#c87948" stroke="#0f172a" stroke-width="1"/>
  </svg>`;

  const ring = document.createElement('div');
  ring.className = 'katana-cursor-ring';

  document.body.appendChild(ring);
  document.body.appendChild(dot);
  document.body.classList.add('has-custom-cursor');

  let targetX = -100;
  let targetY = -100;
  let ringX = -100;
  let ringY = -100;
  let isDown = false;
  let visible = false;

  const interactiveSelector = 'a, button, input, textarea, select, [role="button"], .cursor-pointer';

  document.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
    if (!visible) {
      visible = true;
      dot.style.opacity = '1';
      ring.style.opacity = '1';
    }
    dot.style.transform = `translate3d(${targetX - 3}px, ${targetY - 3}px, 0)`;

    const hovering = e.target && e.target.closest && e.target.closest(interactiveSelector);
    if (hovering) ring.classList.add('is-hover');
    else ring.classList.remove('is-hover');
  }, { passive: true });

  document.addEventListener('mousedown', () => {
    isDown = true;
    ring.classList.add('is-active');
    dot.style.transform = `translate3d(${targetX - 3}px, ${targetY - 3}px, 0) scale(0.85) rotate(-12deg)`;
  });

  document.addEventListener('mouseup', () => {
    isDown = false;
    ring.classList.remove('is-active');
    dot.style.transform = `translate3d(${targetX - 3}px, ${targetY - 3}px, 0)`;
  });

  document.addEventListener('mouseleave', () => {
    visible = false;
    dot.style.opacity = '0';
    ring.style.opacity = '0';
  });

  function animateRing() {
    ringX += (targetX - ringX) * 0.2;
    ringY += (targetY - ringY) * 0.2;
    const scale = isDown ? 0.78 : 1;
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) scale(${scale})`;
    requestAnimationFrame(animateRing);
  }
  animateRing();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initKatanaCursor);
} else {
  initKatanaCursor();
}

/* =====================================================================
   REACT COMPONENTS & ARCHITECTURE
   ===================================================================== */
