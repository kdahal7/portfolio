/* =====================================================================
   KAGE NO MICHI — Procedural Sumi-e Ink & Washi Texture Generator
   ===================================================================== */

function buildSumieTextures(scene) {
  if (scene.textures.exists('samurai-player')) return;

  // 1. Player Samurai (Kasa Hat, Haori Cloak, Katana)
  const pCanvas = scene.textures.createCanvas('samurai-player', 56, 68);
  const pCtx = pCanvas.getContext();
  // Kasa straw hat
  pCtx.fillStyle = '#292521';
  pCtx.beginPath();
  pCtx.moveTo(8, 20);
  pCtx.lineTo(28, 7);
  pCtx.lineTo(48, 20);
  pCtx.closePath();
  pCtx.fill();
  // Hat rim highlight
  pCtx.strokeStyle = '#A52A2A';
  pCtx.lineWidth = 2;
  pCtx.beginPath();
  pCtx.moveTo(10, 20);
  pCtx.lineTo(46, 20);
  pCtx.stroke();
  // Head & scarf
  pCtx.fillStyle = '#1E1D1B';
  pCtx.fillRect(22, 20, 12, 10);
  pCtx.fillStyle = '#A52A2A';
  pCtx.fillRect(18, 28, 18, 5);
  // Flowing scarf tail
  pCtx.beginPath();
  pCtx.moveTo(18, 29);
  pCtx.lineTo(5, 36);
  pCtx.lineTo(9, 41);
  pCtx.lineTo(20, 33);
  pCtx.fill();
  // Haori kimono torso
  pCtx.fillStyle = '#1E1D1B';
  pCtx.beginPath();
  pCtx.moveTo(17, 33);
  pCtx.lineTo(39, 33);
  pCtx.lineTo(43, 53);
  pCtx.lineTo(13, 53);
  pCtx.closePath();
  pCtx.fill();
  // Hakama legs
  pCtx.fillRect(16, 53, 8, 13);
  pCtx.fillRect(32, 53, 8, 13);
  // Katana scabbard
  pCtx.strokeStyle = '#5C5850';
  pCtx.lineWidth = 3;
  pCtx.beginPath();
  pCtx.moveTo(10, 48);
  pCtx.lineTo(47, 37);
  pCtx.stroke();
  pCanvas.refresh();

  // 2. Ashigaru Spearman (Conical Jingasa Hat & Long Yari Spear)
  const sCanvas = scene.textures.createCanvas('enemy-spearman', 64, 64);
  const sCtx = sCanvas.getContext();
  sCtx.fillStyle = '#36332F';
  sCtx.beginPath();
  sCtx.moveTo(14, 18);
  sCtx.lineTo(32, 8);
  sCtx.lineTo(50, 18);
  sCtx.closePath();
  sCtx.fill();
  sCtx.fillStyle = '#24221F';
  sCtx.fillRect(23, 18, 18, 30);
  sCtx.fillRect(24, 48, 6, 14);
  sCtx.fillRect(34, 48, 6, 14);
  // Yari spear
  sCtx.strokeStyle = '#1E1D1B';
  sCtx.lineWidth = 3;
  sCtx.beginPath();
  sCtx.moveTo(6, 36);
  sCtx.lineTo(58, 28);
  sCtx.stroke();
  sCtx.fillStyle = '#A52A2A';
  sCtx.beginPath();
  sCtx.moveTo(4, 36);
  sCtx.lineTo(14, 32);
  sCtx.lineTo(14, 40);
  sCtx.closePath();
  sCtx.fill();
  sCanvas.refresh();

  // 3. Shadow Ronin (Dark Topknot & Vermilion Sash)
  const rCanvas = scene.textures.createCanvas('enemy-ronin', 56, 66);
  const rCtx = rCanvas.getContext();
  rCtx.fillStyle = '#1E1D1B';
  rCtx.fillRect(24, 6, 8, 6);
  rCtx.beginPath();
  rCtx.arc(28, 18, 8, 0, Math.PI * 2);
  rCtx.fill();
  rCtx.beginPath();
  rCtx.moveTo(16, 26);
  rCtx.lineTo(40, 26);
  rCtx.lineTo(44, 52);
  rCtx.lineTo(12, 52);
  rCtx.closePath();
  rCtx.fill();
  rCtx.fillStyle = '#A52A2A';
  rCtx.fillRect(16, 38, 24, 5);
  rCtx.fillStyle = '#1E1D1B';
  rCtx.fillRect(18, 52, 7, 13);
  rCtx.fillRect(31, 52, 7, 13);
  rCanvas.refresh();

  // 4. Kyudo Archer (Yumi Bow)
  const aCanvas = scene.textures.createCanvas('enemy-archer', 56, 66);
  const aCtx = aCanvas.getContext();
  aCtx.fillStyle = '#3B3732';
  aCtx.beginPath();
  aCtx.arc(28, 17, 7, 0, Math.PI * 2);
  aCtx.fill();
  aCtx.fillRect(20, 25, 16, 25);
  aCtx.fillRect(21, 50, 6, 14);
  aCtx.fillRect(29, 50, 6, 14);
  // Tall Yumi bow
  aCtx.strokeStyle = '#A52A2A';
  aCtx.lineWidth = 3;
  aCtx.beginPath();
  aCtx.arc(22, 34, 18, Math.PI * 0.65, Math.PI * 1.35);
  aCtx.stroke();
  aCanvas.refresh();

  // 5. Boss — General Kurogane (Horned Kabuto Helmet & Heavy Odachi)
  const bCanvas = scene.textures.createCanvas('enemy-boss', 88, 96);
  const bCtx = bCanvas.getContext();
  // Kabuto horns
  bCtx.strokeStyle = '#A52A2A';
  bCtx.lineWidth = 5;
  bCtx.beginPath();
  bCtx.moveTo(26, 20);
  bCtx.lineTo(14, 4);
  bCtx.moveTo(62, 20);
  bCtx.lineTo(74, 4);
  bCtx.stroke();
  // Kabuto dome & oni mask
  bCtx.fillStyle = '#151515';
  bCtx.beginPath();
  bCtx.arc(44, 24, 16, Math.PI, 0);
  bCtx.fill();
  bCtx.fillStyle = '#A52A2A';
  bCtx.fillRect(33, 24, 22, 10);
  // Broad armored torso
  bCtx.fillStyle = '#1E1D1B';
  bCtx.beginPath();
  bCtx.moveTo(16, 36);
  bCtx.lineTo(72, 36);
  bCtx.lineTo(66, 74);
  bCtx.lineTo(22, 74);
  bCtx.closePath();
  bCtx.fill();
  // Gold/vermilion chest mon
  bCtx.strokeStyle = '#D8C9A9';
  bCtx.lineWidth = 2;
  bCtx.strokeRect(36, 46, 16, 14);
  // Legs
  bCtx.fillStyle = '#151515';
  bCtx.fillRect(26, 74, 12, 20);
  bCtx.fillRect(50, 74, 12, 20);
  bCanvas.refresh();

  // 6. Sumi-e Slash Arc
  const slCanvas = scene.textures.createCanvas('ink-slash', 84, 56);
  const slCtx = slCanvas.getContext();
  slCtx.strokeStyle = '#1E1D1B';
  slCtx.lineWidth = 7;
  slCtx.lineCap = 'round';
  slCtx.beginPath();
  slCtx.arc(22, 28, 34, -0.9, 0.9);
  slCtx.stroke();
  slCtx.strokeStyle = '#A52A2A';
  slCtx.lineWidth = 2.5;
  slCtx.beginPath();
  slCtx.arc(26, 28, 30, -0.75, 0.75);
  slCtx.stroke();
  slCanvas.refresh();

  // 7. Kunai / Shuriken & Arrow
  const kCanvas = scene.textures.createCanvas('kunai', 22, 8);
  const kCtx = kCanvas.getContext();
  kCtx.fillStyle = '#1E1D1B';
  kCtx.beginPath();
  kCtx.moveTo(22, 4);
  kCtx.lineTo(6, 0);
  kCtx.lineTo(8, 4);
  kCtx.lineTo(6, 8);
  kCtx.closePath();
  kCtx.fill();
  kCtx.fillStyle = '#A52A2A';
  kCtx.fillRect(0, 3, 6, 2);
  kCanvas.refresh();

  const arCanvas = scene.textures.createCanvas('arrow', 28, 6);
  const arCtx = arCanvas.getContext();
  arCtx.fillStyle = '#1E1D1B';
  arCtx.fillRect(4, 2, 20, 2);
  arCtx.fillStyle = '#A52A2A';
  arCtx.beginPath();
  arCtx.moveTo(0, 3);
  arCtx.lineTo(7, 0);
  arCtx.lineTo(7, 6);
  arCtx.closePath();
  arCtx.fill();
  arCanvas.refresh();

  // 8. Ink Particle Drop
  const ptCanvas = scene.textures.createCanvas('ink-dot', 10, 10);
  const ptCtx = ptCanvas.getContext();
  ptCtx.fillStyle = '#1E1D1B';
  ptCtx.beginPath();
  ptCtx.arc(5, 5, 4, 0, Math.PI * 2);
  ptCtx.fill();
  ptCanvas.refresh();

  // 9. Platform Tile (Sumi Ink Slab with Brush Top)
  const plCanvas = scene.textures.createCanvas('ink-platform', 240, 28);
  const plCtx = plCanvas.getContext();
  plCtx.fillStyle = '#2A2824';
  plCtx.fillRect(0, 4, 240, 24);
  plCtx.fillStyle = '#1E1D1B';
  plCtx.fillRect(0, 0, 240, 6);
  plCtx.fillStyle = '#A52A2A';
  plCtx.fillRect(8, 7, 32, 2);
  plCanvas.refresh();

  // 10. Torii Gate Background Prop
  const tCanvas = scene.textures.createCanvas('torii-gate', 220, 240);
  const tCtx = tCanvas.getContext();
  tCtx.fillStyle = '#A52A2A';
  // Top kasagi beam
  tCtx.beginPath();
  tCtx.moveTo(6, 22);
  tCtx.quadraticCurveTo(110, 36, 214, 22);
  tCtx.lineTo(208, 38);
  tCtx.quadraticCurveTo(110, 48, 12, 38);
  tCtx.closePath();
  tCtx.fill();
  // Secondary nuki beam
  tCtx.fillRect(24, 62, 172, 12);
  // Pillars
  tCtx.fillStyle = '#1E1D1B';
  tCtx.fillRect(46, 36, 18, 204);
  tCtx.fillRect(156, 36, 18, 204);
  tCtx.fillStyle = '#A52A2A';
  tCtx.fillRect(46, 36, 18, 150);
  tCtx.fillRect(156, 36, 18, 150);
  tCanvas.refresh();
}
