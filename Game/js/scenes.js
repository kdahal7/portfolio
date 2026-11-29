/* =====================================================================
   KAGE NO MICHI — Phaser 3.90 Scenes (Boot, Title, Play, HUD, GameOver)
   Integrates HD Character Sprite Sheets, Slash VFX, Skill Icons & BGs
   ===================================================================== */

const SLASH_VFX = {
  wind:      { prefix: 'vfx-wind-',      count: 18, anim: 'vfx-wind',      fps: 32, scale: 0.24 },
  fire:      { prefix: 'vfx-fire-',      count: 12, anim: 'vfx-fire',      fps: 28, scale: 0.26 },
  lightning: { prefix: 'vfx-lightning-', count: 12, anim: 'vfx-lightning', fps: 28, scale: 0.28 },
  water:     { prefix: 'vfx-water-',     count: 12, anim: 'vfx-water',     fps: 30, scale: 0.30 },
  ultimate:  { prefix: 'vfx-ultimate-',  count: 20, anim: 'vfx-ultimate',  fps: 34, scale: 0.34 }
};

class BootScene extends Phaser.Scene {
  constructor() {
    super('boot');
  }

  preload() {
    const w = GAME_CONFIG.WIDTH;
    const h = GAME_CONFIG.HEIGHT;
    this.cameras.main.setBackgroundColor('#F3EFE4');

    this.add.text(w / 2, h / 2 - 48, '影 の 道  //  LOADING DOJO', {
      fontFamily: '"Shippori Mincho", serif',
      fontSize: '24px',
      fontStyle: 'bold',
      color: '#1E1D1B'
    }).setOrigin(0.5);

    const barBg = this.add.rectangle(w / 2, h / 2 + 4, 380, 14, 0xE5DEC9)
      .setStrokeStyle(2, 0x1E1D1B, 0.35);
    const barFill = this.add.rectangle(w / 2 - 186, h / 2 + 4, 0, 8, 0xA52A2A)
      .setOrigin(0, 0.5);

    this.load.on('progress', (val) => {
      barFill.width = 372 * val;
    });

    // Backgrounds
    this.load.image('bg-sun', 'assets/bg/sumie_red_sun.jpg');
    this.load.image('bg-peaks', 'assets/bg/sumie_pine_peaks.jpg');
    this.load.image('bg-forest', 'assets/bg/bamboo_forest.jpg');
    this.load.image('bg-canopy', 'assets/bg/bamboo_canopy.png');

    // Main Hero (Samurai 128x128)
    this.load.spritesheet('hero-idle',  'assets/Samurai/Idle.png',       { frameWidth: 128, frameHeight: 128 });
    this.load.spritesheet('hero-run',   'assets/Samurai/Run.png',        { frameWidth: 128, frameHeight: 128 });
    this.load.spritesheet('hero-jump',  'assets/Samurai/Jump.png',       { frameWidth: 128, frameHeight: 128 });
    this.load.spritesheet('hero-atk1',  'assets/Samurai/Attack_1.png',   { frameWidth: 128, frameHeight: 128 });
    this.load.spritesheet('hero-atk2',  'assets/Samurai/Attack_2.png',   { frameWidth: 128, frameHeight: 128 });
    this.load.spritesheet('hero-atk3',  'assets/Samurai/Attack_3.png',   { frameWidth: 128, frameHeight: 128 });
    this.load.spritesheet('hero-parry', 'assets/Samurai/Protection.png', { frameWidth: 128, frameHeight: 128 });
    this.load.spritesheet('hero-hurt',  'assets/Samurai/Hurt.png',       { frameWidth: 128, frameHeight: 128 });
    this.load.spritesheet('hero-dead',  'assets/Samurai/Dead.png',       { frameWidth: 128, frameHeight: 128 });

    // Kyudo Archer (128x128)
    this.load.spritesheet('archer-idle', 'assets/Samurai_Archer/Idle.png', { frameWidth: 128, frameHeight: 128 });
    this.load.spritesheet('archer-run',  'assets/Samurai_Archer/Run.png',  { frameWidth: 128, frameHeight: 128 });
    this.load.spritesheet('archer-atk',  'assets/Samurai_Archer/Shot.png', { frameWidth: 128, frameHeight: 128 });
    this.load.spritesheet('archer-hurt', 'assets/Samurai_Archer/Hurt.png', { frameWidth: 128, frameHeight: 128 });
    this.load.spritesheet('archer-dead', 'assets/Samurai_Archer/Dead.png', { frameWidth: 128, frameHeight: 128 });
    this.load.image('archer-arrow', 'assets/Samurai_Archer/Arrow.png');

    // Boss General Kurogane (Samurai_Commander 128x128)
    this.load.spritesheet('boss-idle',  'assets/Samurai_Commander/Idle.png',     { frameWidth: 128, frameHeight: 128 });
    this.load.spritesheet('boss-run',   'assets/Samurai_Commander/Run.png',      { frameWidth: 128, frameHeight: 128 });
    this.load.spritesheet('boss-atk1',  'assets/Samurai_Commander/Attack_1.png', { frameWidth: 128, frameHeight: 128 });
    this.load.spritesheet('boss-atk2',  'assets/Samurai_Commander/Attack_2.png', { frameWidth: 128, frameHeight: 128 });
    this.load.spritesheet('boss-parry', 'assets/Samurai_Commander/Protect.png',  { frameWidth: 128, frameHeight: 128 });
    this.load.spritesheet('boss-hurt',  'assets/Samurai_Commander/Hurt.png',     { frameWidth: 128, frameHeight: 128 });
    this.load.spritesheet('boss-dead',  'assets/Samurai_Commander/Dead.png',     { frameWidth: 128, frameHeight: 128 });

    // Shadow Ronin (TheDarkRedOne 200x200)
    this.load.spritesheet('ronin-idle', 'assets/TheDarkRedOne/Idle.png',     { frameWidth: 200, frameHeight: 200 });
    this.load.spritesheet('ronin-run',  'assets/TheDarkRedOne/Run.png',      { frameWidth: 200, frameHeight: 200 });
    this.load.spritesheet('ronin-atk',  'assets/TheDarkRedOne/Attack1.png',  { frameWidth: 200, frameHeight: 200 });
    this.load.spritesheet('ronin-hurt', 'assets/TheDarkRedOne/Take Hit.png', { frameWidth: 200, frameHeight: 200 });
    this.load.spritesheet('ronin-dead', 'assets/TheDarkRedOne/Death.png',    { frameWidth: 200, frameHeight: 200 });

    // Ashigaru Spearman (NeonPhantom 200x200)
    this.load.spritesheet('spear-idle', 'assets/NeonPhantom/Idle.png',     { frameWidth: 200, frameHeight: 200 });
    this.load.spritesheet('spear-run',  'assets/NeonPhantom/Run.png',      { frameWidth: 200, frameHeight: 200 });
    this.load.spritesheet('spear-atk',  'assets/NeonPhantom/Attack1.png',  { frameWidth: 200, frameHeight: 200 });
    this.load.spritesheet('spear-hurt', 'assets/NeonPhantom/Take Hit.png', { frameWidth: 200, frameHeight: 200 });
    this.load.spritesheet('spear-dead', 'assets/NeonPhantom/Death.png',    { frameWidth: 200, frameHeight: 200 });

    // Animated Slash VFX Frames (800x600)
    const loadVfx = (folder, filePrefix, keyPrefix, count) => {
      for (let i = 1; i <= count; i++) {
        const num = String(i).padStart(2, '0');
        this.load.image(`${keyPrefix}${num}`, `assets/${folder}/PNG/${filePrefix}_Frame_${num}.png`);
      }
    };
    loadVfx('Double Wind Slashes', 'Double Wind Slashes', 'vfx-wind-', 18);
    loadVfx('Fire Slash', 'Fire Slash', 'vfx-fire-', 12);
    loadVfx('Lightning Slash', 'Lightning Slash', 'vfx-lightning-', 12);
    loadVfx('Water Slash', 'Water Slash', 'vfx-water-', 12);
    loadVfx('Ultimate Slash', 'Ultimate Slash', 'vfx-ultimate-', 20);

    // HUD Skill Icons
    this.load.image('icon-wind',      'assets/Icons/PNG/Icons_Wind Slash.png');
    this.load.image('icon-fire',      'assets/Icons/PNG/Icons_Fire Slash.png');
    this.load.image('icon-lightning', 'assets/Icons/PNG/Icons_Lightning Slash.png');
    this.load.image('icon-ultimate',  'assets/Icons/PNG/Icons_Ultimate Slash.png');
  }

  create() {
    buildSumieTextures(this);
    this.createAnimations();
    this.scene.start('title');
  }

  createAnimations() {
    const makeSheetAnim = (key, sheet, fps, repeat = -1) => {
      if (this.anims.exists(key)) return;
      this.anims.create({
        key,
        frames: this.anims.generateFrameNumbers(sheet),
        frameRate: fps,
        repeat
      });
    };

    // Hero
    makeSheetAnim('hero-idle',  'hero-idle',  9, -1);
    makeSheetAnim('hero-run',   'hero-run',   14, -1);
    makeSheetAnim('hero-jump',  'hero-jump',  14, 0);
    makeSheetAnim('hero-atk1',  'hero-atk1',  18, 0);
    makeSheetAnim('hero-atk2',  'hero-atk2',  20, 0);
    makeSheetAnim('hero-atk3',  'hero-atk3',  18, 0);
    makeSheetAnim('hero-parry', 'hero-parry', 14, 0);
    makeSheetAnim('hero-hurt',  'hero-hurt',  12, 0);
    makeSheetAnim('hero-dead',  'hero-dead',  10, 0);

    // Archer
    makeSheetAnim('archer-idle', 'archer-idle', 8, -1);
    makeSheetAnim('archer-run',  'archer-run',  12, -1);
    makeSheetAnim('archer-atk',  'archer-atk',  18, 0);
    makeSheetAnim('archer-hurt', 'archer-hurt', 12, 0);
    makeSheetAnim('archer-dead', 'archer-dead', 10, 0);

    // Boss
    makeSheetAnim('boss-idle',  'boss-idle',  8, -1);
    makeSheetAnim('boss-run',   'boss-run',   12, -1);
    makeSheetAnim('boss-atk1',  'boss-atk1',  15, 0);
    makeSheetAnim('boss-atk2',  'boss-atk2',  16, 0);
    makeSheetAnim('boss-parry', 'boss-parry', 12, 0);
    makeSheetAnim('boss-hurt',  'boss-hurt',  12, 0);
    makeSheetAnim('boss-dead',  'boss-dead',  9, 0);

    // Ronin
    makeSheetAnim('ronin-idle', 'ronin-idle', 9, -1);
    makeSheetAnim('ronin-run',  'ronin-run',  13, -1);
    makeSheetAnim('ronin-atk',  'ronin-atk',  16, 0);
    makeSheetAnim('ronin-hurt', 'ronin-hurt', 12, 0);
    makeSheetAnim('ronin-dead', 'ronin-dead', 10, 0);

    // Spearman
    makeSheetAnim('spear-idle', 'spear-idle', 9, -1);
    makeSheetAnim('spear-run',  'spear-run',  12, -1);
    makeSheetAnim('spear-atk',  'spear-atk',  15, 0);
    makeSheetAnim('spear-hurt', 'spear-hurt', 12, 0);
    makeSheetAnim('spear-dead', 'spear-dead', 10, 0);

    // Slash VFX frame sequences
    Object.values(SLASH_VFX).forEach((spec) => {
      if (this.anims.exists(spec.anim)) return;
      const frames = [];
      for (let i = 1; i <= spec.count; i++) {
        frames.push({ key: `${spec.prefix}${String(i).padStart(2, '0')}` });
      }
      this.anims.create({
        key: spec.anim,
        frames,
        frameRate: spec.fps,
        repeat: 0
      });
    });
  }
}

class TitleScene extends Phaser.Scene {
  constructor() {
    super('title');
  }

  create() {
    const w = GAME_CONFIG.WIDTH;
    const h = GAME_CONFIG.HEIGHT;

    this.cameras.main.setBackgroundColor('#F3EFE4');

    // Sumi-e Red Sun Backdrop
    const bg = this.add.image(w / 2, h / 2, 'bg-sun').setAlpha(0.45);
    bg.setScale(Math.max(w / bg.width, h / bg.height));

    this.add.image(w - 190, h - 180, 'torii-gate').setScale(0.95).setAlpha(0.85);
    this.add.rectangle(w / 2, h - 42, w, 84, 0x1E1D1B, 0.14);

    // Animated Samurai Silhouette on Title
    this.add.sprite(220, h - 148, 'hero-idle').setScale(1.65).play('hero-idle');

    // Title Header
    this.add.text(w / 2, 96, '影 の 道', {
      fontFamily: '"Shippori Mincho", serif',
      fontSize: '26px',
      color: '#A52A2A'
    }).setOrigin(0.5);

    this.add.text(w / 2, 148, 'KAGE NO MICHI', {
      fontFamily: '"Shippori Mincho", serif',
      fontSize: '56px',
      fontStyle: 'bold',
      color: '#1E1D1B'
    }).setOrigin(0.5);

    this.add.text(w / 2, 198, '2D SUMI-E SAMURAI ACTION PLATFORMER', {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: '13px',
      color: '#5C5850',
      letterSpacing: 3
    }).setOrigin(0.5);

    // Controls Parchment Box
    this.add.rectangle(w / 2, 336, 670, 178, 0xEAE4D3, 0.9)
      .setStrokeStyle(1.5, 0x1E1D1B, 0.35);

    const controls = [
      'A / D or Arrows  : Move       |  W / Space : Jump (Coyote + Variable)',
      'J / Z / L-Click  : 3-Hit Combo|  K / X / R-Click : Perfect Parry',
      'Shift / L        : Shadow Dash|  U / C     : Throw Kunai',
      'E / F (100% Spirit): Kage Storm Ultimate  |  M : Mute Audio'
    ];
    this.add.text(w / 2, 336, controls.join('\n'), {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: '13px',
      color: '#1E1D1B',
      lineSpacing: 13,
      align: 'center'
    }).setOrigin(0.5);

    // Enter Button
    const btn = this.add.rectangle(w / 2, 488, 286, 52, 0xA52A2A)
      .setStrokeStyle(2, 0x1E1D1B, 0.35)
      .setInteractive({ useHandCursor: true });

    const btnTxt = this.add.text(w / 2, 488, 'ENTER THE DOJO  [SPACE]', {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: '14px',
      fontStyle: 'bold',
      color: '#F3EFE4'
    }).setOrigin(0.5);

    const startGame = () => {
      GameAudio.startBgm();
      GameAudio.playSlash(1);
      this.scene.start('play');
      this.scene.launch('hud');
    };

    btn.on('pointerover', () => { btn.setFillStyle(0x881D1D); btnTxt.setScale(1.03); });
    btn.on('pointerout',  () => { btn.setFillStyle(0xA52A2A); btnTxt.setScale(1); });
    btn.on('pointerdown', startGame);
    this.input.keyboard.once('keydown-SPACE', startGame);
    this.input.keyboard.once('keydown-ENTER', startGame);
  }
}

class PlayScene extends Phaser.Scene {
  constructor() {
    super('play');
  }

  create() {
    this.physics.world.setBounds(0, 0, GAME_CONFIG.WORLD_WIDTH, GAME_CONFIG.HEIGHT);
    this.cameras.main.setBounds(0, 0, GAME_CONFIG.WORLD_WIDTH, GAME_CONFIG.HEIGHT);
    this.cameras.main.setBackgroundColor('#F3EFE4');

    // Combat & Feel State
    this.trauma = 0;
    this.hitStopUntil = 0;
    this.lastRealNow = performance.now();
    this.score = 0;
    this.combo = 0;
    this.comboTimer = 0;
    this.parries = 0;
    this.waveIndex = 0;
    this.waveClearDelay = false;
    this.gameEnded = false;

    this.createParallaxWorld();
    this.createPlayer();

    this.enemies = this.physics.add.group();
    this.projectiles = this.physics.add.group();

    this.physics.add.collider(this.player, this.platforms);
    this.physics.add.collider(this.enemies, this.platforms);
    this.physics.add.overlap(this.player, this.projectiles, this.onProjectileHitPlayer, null, this);

    this.setupInput();
    this.cameras.main.startFollow(this.player, true, 0.12, 0.12);
    this.cameras.main.setFollowOffset(-80, 40);

    this.startWave(0);
    this.emitHud();
  }

  createParallaxWorld() {
    const W = GAME_CONFIG.WORLD_WIDTH;
    const H = GAME_CONFIG.HEIGHT;
    const hw = GAME_CONFIG.WIDTH;

    // Single clean atmospheric backdrop per Act (no overlapping rectangles)
    this.actBg = this.add.image(hw / 2, H / 2, 'bg-sun')
      .setScrollFactor(0.04)
      .setAlpha(0.36)
      .setDepth(0);
    this.actBg.setScale(Math.max((hw + 120) / this.actBg.width, H / this.actBg.height));

    // Solid Torii Landmarks (100% opaque, placed cleanly between platforms)
    this.add.image(180, GAME_CONFIG.FLOOR_Y - 128, 'torii-gate').setAlpha(1).setDepth(1);
    this.add.image(1120, GAME_CONFIG.FLOOR_Y - 128, 'torii-gate').setAlpha(1).setDepth(1);
    this.add.image(2240, GAME_CONFIG.FLOOR_Y - 128, 'torii-gate').setAlpha(1).setDepth(1);

    // Static Ground & One-Way Rooftop Platforms
    this.platforms = this.physics.add.staticGroup();
    const ground = this.platforms.create(W / 2, GAME_CONFIG.FLOOR_Y + 40, 'ink-platform');
    ground.setDisplaySize(W, 80).setDepth(2).refreshBody();

    const tiers = [
      { x: 520,  y: 440, w: 230 },
      { x: 920,  y: 360, w: 250 },
      { x: 1360, y: 440, w: 240 },
      { x: 1740, y: 350, w: 240 },
      { x: 2080, y: 440, w: 210 }
    ];
    tiers.forEach((p) => {
      const plat = this.platforms.create(p.x, p.y, 'ink-platform');
      plat.setDisplaySize(p.w, 22).setDepth(2).refreshBody();
      plat.body.checkCollision.down = false;
      plat.body.checkCollision.left = false;
      plat.body.checkCollision.right = false;
    });
  }

  createPlayer() {
    this.player = this.physics.add.sprite(240, GAME_CONFIG.FLOOR_Y - 64, 'hero-idle');
    this.player.setCollideWorldBounds(true);
    this.player.setMaxVelocity(860, PLAYER_TUNING.TERMINAL_FALL);
    // 128x128 sprite has feet at bottom y=128 -> hitbox 30x68 centered horizontally
    this.player.body.setSize(30, 68).setOffset(49, 60);
    this.player.setDepth(5);
    this.player.play('hero-idle');

    this.facing = 1;
    this.hp = PLAYER_TUNING.MAX_HP;
    this.kunai = PLAYER_TUNING.MAX_KUNAI;
    this.spirit = 0;
    this.coyoteTicks = 0;
    this.jumpBufferTicks = 0;
    this.isDashing = false;
    this.dashCooldownUntil = 0;
    this.dashSlashUntil = 0;
    this.isParrying = false;
    this.parryUntil = 0;
    this.parryCooldownUntil = 0;
    this.attackCooldownUntil = 0;
    this.comboStep = 0;
    this.lastAttackAt = 0;
    this.invulnUntil = 0;
    this.actionLockUntil = 0;
  }

  setupInput() {
    this.cursors = this.input.keyboard.createCursorKeys();
    this.keys = this.input.keyboard.addKeys({
      a: Phaser.Input.Keyboard.KeyCodes.A,
      d: Phaser.Input.Keyboard.KeyCodes.D,
      w: Phaser.Input.Keyboard.KeyCodes.W,
      e: Phaser.Input.Keyboard.KeyCodes.E,
      f: Phaser.Input.Keyboard.KeyCodes.F,
      j: Phaser.Input.Keyboard.KeyCodes.J,
      k: Phaser.Input.Keyboard.KeyCodes.K,
      l: Phaser.Input.Keyboard.KeyCodes.L,
      u: Phaser.Input.Keyboard.KeyCodes.U,
      z: Phaser.Input.Keyboard.KeyCodes.Z,
      x: Phaser.Input.Keyboard.KeyCodes.X,
      c: Phaser.Input.Keyboard.KeyCodes.C,
      m: Phaser.Input.Keyboard.KeyCodes.M,
      space: Phaser.Input.Keyboard.KeyCodes.SPACE,
      shift: Phaser.Input.Keyboard.KeyCodes.SHIFT
    });

    this.touchInput = { left: false, right: false, jumpHeld: false, jumpJustPressed: false };
    this.input.mouse.disableContextMenu();
    this.input.keyboard.addCapture([
      Phaser.Input.Keyboard.KeyCodes.SPACE,
      Phaser.Input.Keyboard.KeyCodes.UP,
      Phaser.Input.Keyboard.KeyCodes.DOWN,
      Phaser.Input.Keyboard.KeyCodes.LEFT,
      Phaser.Input.Keyboard.KeyCodes.RIGHT
    ]);
    this.input.on('pointerdown', (pointer) => {
      window.focus();
      if (this.gameEnded || pointer.wasTouch) return;
      if (pointer.rightButtonDown()) this.tryParry();
      else this.tryAttack();
    });

    this.keys.m.on('down', () => {
      GameAudio.toggleMute();
    });
  }

  startWave(index) {
    this.waveIndex = index;
    const wave = WAVES[index];
    this.game.events.emit('wave-banner', { title: wave.title, subtitle: wave.subtitle });

    // Switch atmospheric background cleanly per Act
    if (this.actBg) {
      const bgKeys = ['bg-sun', 'bg-peaks', 'bg-forest'];
      const key = bgKeys[index] || 'bg-sun';
      this.actBg.setTexture(key);
      this.actBg.setScale(Math.max((GAME_CONFIG.WIDTH + 120) / this.actBg.width, GAME_CONFIG.HEIGHT / this.actBg.height));
      this.actBg.setAlpha(index === 2 ? 0.28 : 0.36);
    }

    wave.spawns.forEach((s) => {
      this.spawnEnemy(s.type, s.x, s.y);
    });
    this.emitHud();
  }

  getEnemyAnimKeys(type) {
    if (type === 'archer') {
      return {
        idle: 'archer-idle', run: 'archer-run', atk: 'archer-atk',
        hurt: 'archer-hurt', dead: 'archer-dead',
        size: [30, 68], offset: [49, 60], scale: 1.0
      };
    }
    if (type === 'boss') {
      return {
        idle: 'boss-idle', run: 'boss-run', atk: 'boss-atk1', atk2: 'boss-atk2',
        hurt: 'boss-hurt', dead: 'boss-dead',
        size: [34, 72], offset: [47, 56], scale: 1.24
      };
    }
    if (type === 'ronin') {
      return {
        idle: 'ronin-idle', run: 'ronin-run', atk: 'ronin-atk',
        hurt: 'ronin-hurt', dead: 'ronin-dead',
        size: [36, 56], offset: [82, 70], scale: 1.15
      };
    }
    // spearman (NeonPhantom)
    return {
      idle: 'spear-idle', run: 'spear-run', atk: 'spear-atk',
      hurt: 'spear-hurt', dead: 'spear-dead',
      size: [36, 56], offset: [82, 70], scale: 1.15
    };
  }

  spawnEnemy(type, x, y) {
    const spec = ENEMY_TYPES[type];
    const anims = this.getEnemyAnimKeys(type);
    const enemy = this.enemies.create(x, y, anims.idle);
    enemy.setCollideWorldBounds(true);
    enemy.setScale(anims.scale);
    enemy.body.setSize(anims.size[0], anims.size[1]).setOffset(anims.offset[0], anims.offset[1]);
    enemy.body.setGravityY(PLAYER_TUNING.GRAVITY_FALL);
    enemy.setDepth(4);
    enemy.play(anims.idle);

    enemy.enemyType = type;
    enemy.spec = spec;
    enemy.animKeys = anims;
    enemy.hp = spec.hp;
    enemy.maxHp = spec.hp;
    enemy.state = 'patrol';
    enemy.stateUntil = 0;
    enemy.stunUntil = 0;
    enemy.actionLockUntil = 0;
    enemy.patrolDir = -1;
    enemy.patrolOriginX = x;

    enemy.warnBadge = this.add.text(x, y - 48, '!', {
      fontFamily: '"Shippori Mincho", serif',
      fontSize: '26px',
      fontStyle: 'bold',
      color: '#A52A2A'
    }).setOrigin(0.5).setVisible(false).setDepth(10);

    return enemy;
  }

  addJuice(tierName, x, y, color = 0x1E1D1B) {
    const tier = JUICE_TIERS[tierName] || JUICE_TIERS.small;
    this.trauma = Math.min(1, this.trauma + tier.trauma);
    if (tier.hitStopMs > 0) {
      this.hitStopUntil = Math.max(this.hitStopUntil, performance.now() + tier.hitStopMs);
    }
    for (let i = 0; i < tier.particles; i++) {
      const p = this.add.image(x, y, 'ink-dot')
        .setTint(i % 3 === 0 ? 0xA52A2A : color)
        .setScale(Phaser.Math.FloatBetween(0.5, 1.35))
        .setDepth(8);
      const angle = Phaser.Math.FloatBetween(0, Math.PI * 2);
      const speed = Phaser.Math.FloatBetween(65, 290);
      this.tweens.add({
        targets: p,
        x: x + Math.cos(angle) * speed * 0.25,
        y: y + Math.sin(angle) * speed * 0.25 - 12,
        alpha: 0,
        scale: 0.1,
        duration: Phaser.Math.Between(180, 360),
        onComplete: () => p.destroy()
      });
    }
  }

  playSlashVfx(vfxName, x, y, facing, angleDeg = 0, scaleOverride = null) {
    const spec = SLASH_VFX[vfxName] || SLASH_VFX.wind;
    const vfx = this.add.sprite(x, y, `${spec.prefix}01`)
      .setScale(scaleOverride || spec.scale)
      .setFlipX(facing < 0)
      .setAngle(angleDeg)
      .setDepth(9);
    vfx.play(spec.anim);
    vfx.once('animationcomplete', () => vfx.destroy());
  }

  gainSpirit(amount) {
    const prev = this.spirit;
    this.spirit = Math.min(PLAYER_TUNING.MAX_SPIRIT, this.spirit + amount);
    if (prev < PLAYER_TUNING.MAX_SPIRIT && this.spirit >= PLAYER_TUNING.MAX_SPIRIT) {
      this.popText(this.player.x, this.player.y - 42, 'SPIRIT FULL [E / F]!', '#D97706');
    }
    this.emitHud();
  }

  tryUltimate() {
    const now = this.time.now;
    if (this.spirit < PLAYER_TUNING.MAX_SPIRIT || this.gameEnded) return;

    this.spirit = 0;
    this.invulnUntil = Math.max(this.invulnUntil, now + 550);
    this.actionLockUntil = now + 380;
    this.player.play('hero-atk3', true);
    this.player.setVelocityX(this.facing * 260);

    GameAudio.playParryClang();
    GameAudio.playSlash(3);
    this.game.events.emit('skill-flash', 'ultimate');
    this.popText(this.player.x, this.player.y - 44, '影嵐 // KAGE STORM!', '#A52A2A');

    this.playSlashVfx('ultimate', this.player.x + this.facing * 90, this.player.y - 6, this.facing, 0, 0.58);
    this.playSlashVfx('water', this.player.x + this.facing * 60, this.player.y + 8, this.facing, 0, 0.42);
    this.addJuice('large', this.player.x + this.facing * 70, this.player.y, 0xA52A2A);

    this.enemies.getChildren().forEach((e) => {
      if (!e.active || e.state === 'dead') return;
      const dist = Phaser.Math.Distance.Between(this.player.x, this.player.y, e.x, e.y);
      if (dist <= 320) {
        const hitDir = e.x >= this.player.x ? 1 : -1;
        this.damageEnemy(e, 4, hitDir, false);
        if (e.active && e.state !== 'dead') {
          e.state = 'stunned';
          e.stunUntil = now + 900;
          e.setTint(0xD8C9A9);
        }
      }
    });
    this.emitHud();
  }

  tryAttack() {
    const now = this.time.now;
    if (now < this.attackCooldownUntil || this.isDashing || this.gameEnded) return;

    const isDashSlash = now <= this.dashSlashUntil;
    this.dashSlashUntil = 0;

    this.attackCooldownUntil = now + PLAYER_TUNING.ATTACK_COOLDOWN_MS;
    this.comboStep = (now - this.lastAttackAt < 650) ? (this.comboStep % 3) + 1 : 1;
    this.lastAttackAt = now;
    this.actionLockUntil = now + 220;

    GameAudio.playSlash(isDashSlash ? 3 : this.comboStep);

    const animKey = isDashSlash ? 'hero-atk3' : (this.comboStep === 1 ? 'hero-atk1' : (this.comboStep === 2 ? 'hero-atk2' : 'hero-atk3'));
    this.player.play(animKey, true);

    const vfxKey = isDashSlash ? 'water' : (this.comboStep === 1 ? 'wind' : (this.comboStep === 2 ? 'fire' : 'lightning'));
    const slashX = this.player.x + this.facing * (isDashSlash ? 68 : 52);
    const slashY = this.player.y + 4;
    this.playSlashVfx(vfxKey, slashX, slashY, this.facing, this.comboStep === 2 ? -10 * this.facing : 0);

    // Emit active combo step for HUD skill highlight
    this.game.events.emit('skill-flash', isDashSlash ? 'ultimate' : vfxKey);

    // Hitbox check against enemies
    let hitAny = false;
    const reach = isDashSlash ? 135 : 98;
    const dmg = isDashSlash ? 2 : (this.comboStep === 3 ? 2 : 1);

    this.enemies.getChildren().forEach((e) => {
      if (!e.active || e.state === 'dead') return;
      const dx = e.x - this.player.x;
      const dy = Math.abs(e.y - this.player.y);
      if (Math.sign(dx || this.facing) === this.facing && Math.abs(dx) <= reach && dy <= 70) {
        this.damageEnemy(e, dmg, this.facing);
        hitAny = true;
      }
    });

    // Deflect incoming enemy arrows with well-timed katana slash
    this.projectiles.getChildren().forEach((proj) => {
      if (!proj.active || proj.reflected) return;
      const dx = proj.x - this.player.x;
      const dy = Math.abs(proj.y - this.player.y);
      if (Math.abs(dx) <= reach && dy <= 60) {
        proj.reflected = true;
        proj.setVelocityX(this.facing * 540);
        proj.setFlipX(this.facing < 0);
        proj.setTint(0xA52A2A);
        GameAudio.playParryClang();
        this.addJuice('small', proj.x, proj.y, 0xA52A2A);
      }
    });

    if (hitAny && this.player.body.velocity.x === 0) {
      this.player.setVelocityX(this.facing * 90);
    }
  }

  tryParry() {
    const now = this.time.now;
    if (now < this.parryCooldownUntil || this.isDashing || this.gameEnded) return;

    this.isParrying = true;
    this.parryUntil = now + PLAYER_TUNING.PARRY_WINDOW_MS;
    this.parryCooldownUntil = now + PLAYER_TUNING.PARRY_COOLDOWN_MS;
    this.actionLockUntil = now + PLAYER_TUNING.PARRY_WINDOW_MS;

    this.player.play('hero-parry', true);
    this.player.setTint(0xEFE3C8);

    const ring = this.add.circle(this.player.x, this.player.y + 8, 36)
      .setStrokeStyle(2.5, 0xA52A2A, 0.85)
      .setDepth(7);
    this.tweens.add({
      targets: ring,
      scale: 1.45,
      alpha: 0,
      duration: PLAYER_TUNING.PARRY_WINDOW_MS,
      onComplete: () => ring.destroy()
    });
  }

  tryDash() {
    const now = this.time.now;
    if (now < this.dashCooldownUntil || this.isDashing || this.gameEnded) return;

    this.isDashing = true;
    this.dashCooldownUntil = now + PLAYER_TUNING.DASH_COOLDOWN_MS;
    this.dashSlashUntil = now + 420;
    this.invulnUntil = Math.max(this.invulnUntil, now + PLAYER_TUNING.DASH_DURATION_MS);
    this.player.setVelocityX(this.facing * PLAYER_TUNING.DASH_SPEED);
    this.player.setVelocityY(0);
    this.player.play('hero-run', true);
    GameAudio.playDash();

    for (let i = 0; i < 4; i++) {
      this.time.delayedCall(i * 35, () => {
        if (!this.player.active) return;
        const ghost = this.add.sprite(this.player.x, this.player.y, 'hero-run', i % 4)
          .setFlipX(this.facing < 0)
          .setAlpha(0.32)
          .setTint(0x1E1D1B)
          .setDepth(3);
        this.tweens.add({ targets: ghost, alpha: 0, duration: 180, onComplete: () => ghost.destroy() });
      });
    }

    this.time.delayedCall(PLAYER_TUNING.DASH_DURATION_MS, () => {
      this.isDashing = false;
    });
  }

  tryKunai() {
    if (this.kunai <= 0 || this.gameEnded) return;
    this.kunai -= 1;
    this.actionLockUntil = this.time.now + 160;
    GameAudio.playSlash(1);
    this.player.play('hero-atk1', true);

    const k = this.projectiles.create(this.player.x + this.facing * 24, this.player.y + 4, 'kunai');
    k.reflected = true;
    k.setFlipX(this.facing < 0);
    k.setVelocityX(this.facing * 640);
    k.setDepth(6);
    this.time.delayedCall(1800, () => { if (k.active) k.destroy(); });
    this.emitHud();
  }

  damageEnemy(enemy, dmg, dir, grantSpirit = true) {
    if (enemy.state === 'dead') return;
    const isStunned = enemy.state === 'stunned';
    const finalDmg = isStunned ? dmg + 1 : dmg;
    enemy.hp -= finalDmg;
    if (grantSpirit) this.gainSpirit(enemy.hp <= 0 ? 20 : 12);

    enemy.setVelocityX(dir * (enemy.enemyType === 'boss' ? 140 : 210));
    enemy.setTintFill(0xFFFFFF);
    this.time.delayedCall(80, () => {
      if (enemy.active && enemy.state !== 'dead') {
        enemy.clearTint();
        if (enemy.state === 'stunned') enemy.setTint(0xD8C9A9);
      }
    });

    this.combo += 1;
    this.comboTimer = this.time.now + 2400;
    this.score += 25 * Math.min(this.combo, 5);
    GameAudio.playHit(finalDmg > 1 || enemy.hp <= 0);
    this.addJuice(enemy.hp <= 0 ? 'large' : 'medium', enemy.x, enemy.y, 0x1E1D1B);

    if (enemy.hp <= 0) {
      enemy.state = 'dead';
      enemy.setVelocityX(0);
      if (enemy.warnBadge) enemy.warnBadge.destroy();
      enemy.play(enemy.animKeys.dead, true);
      this.score += enemy.spec.score;
      this.kunai = Math.min(PLAYER_TUNING.MAX_KUNAI, this.kunai + 1);
      this.popText(enemy.x, enemy.y - 24, `+${enemy.spec.score}`, '#A52A2A');

      this.checkWaveClear();

      enemy.once('animationcomplete', () => {
        if (enemy.active) enemy.destroy();
        this.checkWaveClear();
      });
      this.time.delayedCall(900, () => {
        if (enemy.active) enemy.destroy();
        this.checkWaveClear();
      });
    } else {
      enemy.actionLockUntil = this.time.now + 220;
      enemy.play(enemy.animKeys.hurt, true);
    }
    this.emitHud();
  }

  checkWaveClear() {
    if (this.gameEnded || this.waveClearDelay) return;
    const alive = this.enemies.getChildren().some((e) => e.active && e.state !== 'dead');
    if (alive) return;

    if (this.waveIndex + 1 < WAVES.length) {
      this.waveClearDelay = true;
      this.hp = Math.min(PLAYER_TUNING.MAX_HP, this.hp + 1);
      this.time.delayedCall(1200, () => {
        this.waveClearDelay = false;
        this.startWave(this.waveIndex + 1);
      });
    } else {
      this.endGame(true);
    }
  }

  damagePlayer(dmg, knockDir) {
    const now = this.time.now;
    if (now < this.invulnUntil || this.gameEnded) return;

    this.hp = Math.max(0, this.hp - dmg);
    this.combo = 0;
    this.invulnUntil = now + 950;
    this.actionLockUntil = now + 260;
    this.player.setVelocity(knockDir * 240, -220);
    this.player.play('hero-hurt', true);
    this.player.setTint(0xA52A2A);
    this.time.delayedCall(180, () => { if (this.player.active) this.player.clearTint(); });

    GameAudio.playHit(true);
    this.addJuice('medium', this.player.x, this.player.y, 0xA52A2A);
    this.emitHud();

    if (this.hp <= 0) {
      this.player.play('hero-dead', true);
      this.time.delayedCall(650, () => this.endGame(false));
    }
  }

  onProjectileHitPlayer(player, proj) {
    if (!proj.active || proj.reflected || this.gameEnded) return;
    const dir = proj.body.velocity.x >= 0 ? 1 : -1;

    if (this.isParrying) {
      proj.reflected = true;
      proj.setVelocityX(-proj.body.velocity.x * 1.45);
      proj.setFlipX(proj.body.velocity.x < 0);
      proj.setTint(0xA52A2A);
      this.parries += 1;
      this.score += 150;
      this.gainSpirit(35);
      GameAudio.playParryClang();
      this.playSlashVfx('ultimate', player.x + this.facing * 26, player.y, this.facing);
      this.game.events.emit('skill-flash', 'ultimate');
      this.addJuice('parry', proj.x, proj.y, 0xA52A2A);
      this.popText(player.x, player.y - 28, 'PARRY!', '#A52A2A');
      this.emitHud();
      return;
    }

    proj.destroy();
    this.damagePlayer(1, dir);
  }

  popText(x, y, msg, color) {
    const txt = this.add.text(x, y, msg, {
      fontFamily: '"Shippori Mincho", serif',
      fontSize: '18px',
      fontStyle: 'bold',
      color
    }).setOrigin(0.5).setDepth(12);
    this.tweens.add({
      targets: txt,
      y: y - 34,
      alpha: 0,
      duration: 620,
      onComplete: () => txt.destroy()
    });
  }

  emitHud() {
    const wave = WAVES[this.waveIndex];
    const boss = this.enemies.getChildren().find((e) => e.active && e.state !== 'dead' && e.enemyType === 'boss');
    this.game.events.emit('hud-update', {
      hp: this.hp,
      maxHp: PLAYER_TUNING.MAX_HP,
      kunai: this.kunai,
      spirit: this.spirit,
      maxSpirit: PLAYER_TUNING.MAX_SPIRIT,
      score: this.score,
      combo: this.combo,
      wave: this.waveIndex + 1,
      totalWaves: WAVES.length,
      waveTitle: wave ? wave.title : '',
      boss: boss ? { name: boss.spec.name, hp: boss.hp, maxHp: boss.maxHp } : null
    });
  }

  endGame(won) {
    if (this.gameEnded) return;
    this.gameEnded = true;
    GameAudio.stopBgm();
    this.scene.stop('hud');
    this.scene.start('gameover', { won, score: this.score, parries: this.parries });
  }

  update(time, delta) {
    const realNow = performance.now();
    const realDt = Math.min(0.05, Math.max(0.001, (realNow - this.lastRealNow) / 1000));
    this.lastRealNow = realNow;

    // Trauma Camera Shake
    if (this.trauma > 0) {
      this.trauma = Math.max(0, this.trauma - 2.6 * realDt);
      const shake = this.trauma * this.trauma * 12;
      this.cameras.main.setFollowOffset(
        -80 + Phaser.Math.FloatBetween(-shake, shake),
        40 + Phaser.Math.FloatBetween(-shake, shake)
      );
    }

    // Real-time Hitstop Freeze (never blocks future frames)
    if (realNow < this.hitStopUntil) {
      this.physics.world.pause();
      return;
    } else if (this.physics.world.isPaused) {
      this.physics.world.resume();
    }

    if (this.gameEnded) return;
    const now = this.time.now;

    if (this.isParrying && now >= this.parryUntil) {
      this.isParrying = false;
      this.player.clearTint();
    }
    if (this.combo > 0 && now >= this.comboTimer) {
      this.combo = 0;
      this.emitHud();
    }

    const onFloor = this.player.body.blocked.down || this.player.body.touching.down;
    this.coyoteTicks = onFloor ? PLAYER_TUNING.COYOTE_TICKS : Math.max(0, this.coyoteTicks - 1);

    const jumpJustPressed = Phaser.Input.Keyboard.JustDown(this.keys.w)
      || Phaser.Input.Keyboard.JustDown(this.keys.space)
      || Phaser.Input.Keyboard.JustDown(this.cursors.up)
      || this.touchInput.jumpJustPressed;
    this.touchInput.jumpJustPressed = false;
    const jumpHeld = this.keys.w.isDown || this.keys.space.isDown || this.cursors.up.isDown || this.touchInput.jumpHeld;

    if (jumpJustPressed) this.jumpBufferTicks = PLAYER_TUNING.BUFFER_TICKS;
    else this.jumpBufferTicks = Math.max(0, this.jumpBufferTicks - 1);

    if (this.jumpBufferTicks > 0 && this.coyoteTicks > 0 && !this.isDashing) {
      this.player.setVelocityY(PLAYER_TUNING.JUMP_VELOCITY);
      this.coyoteTicks = 0;
      this.jumpBufferTicks = 0;
      GameAudio.playJump();
      this.addJuice('small', this.player.x, this.player.y + 30);
    }
    if (!jumpHeld && this.player.body.velocity.y < 0) {
      this.player.setVelocityY(this.player.body.velocity.y * PLAYER_TUNING.TAP_HOP_CUT);
    }

    this.player.body.setGravityY(
      this.player.body.velocity.y < 0 ? PLAYER_TUNING.GRAVITY_RISE : PLAYER_TUNING.GRAVITY_FALL
    );

    const moveLeft = this.cursors.left.isDown || this.keys.a.isDown || this.touchInput.left;
    const moveRight = this.cursors.right.isDown || this.keys.d.isDown || this.touchInput.right;
    const dir = (moveRight ? 1 : 0) - (moveLeft ? 1 : 0);
    if (dir !== 0 && !this.isDashing) {
      this.facing = dir;
      this.player.setFlipX(dir < 0);
    }

    if (!this.isDashing) {
      const accel = onFloor ? PLAYER_TUNING.GROUND_ACCEL : PLAYER_TUNING.AIR_ACCEL;
      const targetVx = dir * PLAYER_TUNING.MOVE_SPEED;
      const curVx = this.player.body.velocity.x;
      const stepVx = accel * realDt;
      if (Math.abs(targetVx - curVx) <= stepVx) this.player.setVelocityX(targetVx);
      else this.player.setVelocityX(curVx + Math.sign(targetVx - curVx) * stepVx);
    }

    // Player Locomotion Animation (when not locked in attack/parry/hurt/dead)
    if (now >= this.actionLockUntil && !this.isDashing && this.hp > 0) {
      if (!onFloor) {
        if (this.player.anims.currentAnim?.key !== 'hero-jump') this.player.play('hero-jump', true);
      } else if (Math.abs(this.player.body.velocity.x) > 25) {
        if (this.player.anims.currentAnim?.key !== 'hero-run') this.player.play('hero-run', true);
      } else {
        if (this.player.anims.currentAnim?.key !== 'hero-idle') this.player.play('hero-idle', true);
      }
    }

    // Combat Inputs
    if (Phaser.Input.Keyboard.JustDown(this.keys.j) || Phaser.Input.Keyboard.JustDown(this.keys.z)) this.tryAttack();
    if (Phaser.Input.Keyboard.JustDown(this.keys.k) || Phaser.Input.Keyboard.JustDown(this.keys.x)) this.tryParry();
    if (Phaser.Input.Keyboard.JustDown(this.keys.shift) || Phaser.Input.Keyboard.JustDown(this.keys.l)) this.tryDash();
    if (Phaser.Input.Keyboard.JustDown(this.keys.u) || Phaser.Input.Keyboard.JustDown(this.keys.c)) this.tryKunai();
    if (Phaser.Input.Keyboard.JustDown(this.keys.e) || Phaser.Input.Keyboard.JustDown(this.keys.f)) this.tryUltimate();

    // Reflected projectiles hit enemies
    this.projectiles.getChildren().forEach((p) => {
      if (!p.active || !p.reflected || !p.body) return;
      const pBounds = p.getBounds();
      const hitDir = p.body.velocity.x >= 0 ? 1 : -1;
      for (const e of this.enemies.getChildren()) {
        if (e.active && e.state !== 'dead' && Phaser.Geom.Intersects.RectangleToRectangle(pBounds, e.getBounds())) {
          p.destroy();
          this.damageEnemy(e, 2, hitDir);
          break;
        }
      }
    });

    // Enemy AI State Machine
    this.enemies.getChildren().forEach((e) => {
      if (!e.active || e.state === 'dead') return;
      const dx = this.player.x - e.x;
      const dist = Math.abs(dx);
      const dy = Math.abs(this.player.y - e.y);

      if (dist > 18) e.setFlipX(dx < 0);
      if (e.warnBadge) e.warnBadge.setPosition(e.x, e.y - (e.enemyType === 'boss' ? 66 : 48));

      if (e.state === 'stunned') {
        e.setVelocityX(e.body.velocity.x * 0.9);
        if (now >= e.stunUntil) {
          e.state = 'patrol';
          e.clearTint();
        }
        return;
      }

      if (e.state === 'windup') {
        e.setVelocityX(0);
        if (now >= e.stateUntil) {
          if (e.warnBadge) e.warnBadge.setVisible(false);
          if (e.enemyType === 'archer') {
            const shootDir = dx >= 0 ? 1 : -1;
            const arrow = this.projectiles.create(e.x + shootDir * 22, e.y - 2, 'archer-arrow');
            arrow.setScale(0.65);
            arrow.setFlipX(shootDir < 0);
            arrow.setVelocityX(shootDir * 420);
            arrow.setDepth(6);
            this.time.delayedCall(2200, () => { if (arrow.active) arrow.destroy(); });
          } else {
            const lungeDir = dx >= 0 ? 1 : -1;
            const atkAnim = (e.enemyType === 'boss' && Math.random() < 0.45) ? e.animKeys.atk2 : e.animKeys.atk;
            e.actionLockUntil = now + 320;
            e.play(atkAnim, true);
            e.setVelocityX(lungeDir * (e.enemyType === 'boss' ? 320 : 250));

            if (dist < e.spec.attackRange + 26 && dy < 64) {
              if (this.isParrying) {
                this.parries += 1;
                this.gainSpirit(35);
                e.state = 'stunned';
                e.stunUntil = now + 1350;
                e.setVelocityX(-lungeDir * 260);
                e.setTint(0xD8C9A9);
                GameAudio.playParryClang();
                this.playSlashVfx('ultimate', (this.player.x + e.x) / 2, this.player.y, this.facing);
                this.game.events.emit('skill-flash', 'ultimate');
                this.addJuice('parry', (this.player.x + e.x) / 2, this.player.y - 8, 0xA52A2A);
                this.popText(this.player.x, this.player.y - 24, 'PARRY!', '#A52A2A');
                this.emitHud();
                return;
              } else {
                this.damagePlayer(e.spec.damage, lungeDir);
              }
            }
          }
          e.state = 'recover';
          e.stateUntil = now + e.spec.recoverMs;
        }
        return;
      }

      if (e.state === 'recover') {
        e.setVelocityX(e.body.velocity.x * 0.88);
        if (now >= e.stateUntil) e.state = 'chase';
        return;
      }

      // Patrol / Chase with 18px hysteresis deadzone so enemies never jitter back and forth
      const aggroRange = e.enemyType === 'boss' ? 760 : 520;
      if (dist <= e.spec.attackRange && dy < 90) {
        e.state = 'windup';
        e.stateUntil = now + e.spec.windupMs;
        e.setVelocityX(0);
        if (e.enemyType === 'archer') e.play(e.animKeys.atk, true);
        else e.play(e.animKeys.idle, true);
        if (e.warnBadge) e.warnBadge.setVisible(true);
      } else if (dist <= aggroRange) {
        e.state = 'chase';
        if (dist <= 18) {
          e.setVelocityX(0);
          if (now >= e.actionLockUntil && e.anims.currentAnim?.key !== e.animKeys.idle) {
            e.play(e.animKeys.idle, true);
          }
        } else {
          e.setVelocityX(Math.sign(dx) * e.spec.speed);
          if (now >= e.actionLockUntil && e.anims.currentAnim?.key !== e.animKeys.run) {
            e.play(e.animKeys.run, true);
          }
        }
      } else {
        e.state = 'patrol';
        if (Math.abs(e.x - e.patrolOriginX) > 110) {
          e.patrolDir = e.x > e.patrolOriginX ? -1 : 1;
        }
        e.setVelocityX(e.patrolDir * e.spec.speed * 0.5);
        e.setFlipX(e.patrolDir < 0);
        if (now >= e.actionLockUntil && e.anims.currentAnim?.key !== e.animKeys.run) {
          e.play(e.animKeys.run, true);
        }
      }
    });
  }
}

class HudScene extends Phaser.Scene {
  constructor() {
    super('hud');
  }

  create() {
    const w = GAME_CONFIG.WIDTH;
    const h = GAME_CONFIG.HEIGHT;

    this.add.rectangle(w / 2, 32, w, 64, 0xF3EFE4, 0.88)
      .setStrokeStyle(1, 0x1E1D1B, 0.18);

    this.hpText = this.add.text(24, 14, '', {
      fontFamily: '"Shippori Mincho", serif',
      fontSize: '20px',
      fontStyle: 'bold',
      color: '#A52A2A'
    });

    this.kunaiText = this.add.text(24, 40, '', {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: '11px',
      color: '#5C5850'
    });

    // Spirit Power Gauge (top-left beside HP)
    this.spiritBg = this.add.rectangle(196, 23, 130, 10, 0x1E1D1B, 0.16)
      .setOrigin(0, 0.5)
      .setStrokeStyle(1, 0x1E1D1B, 0.35);
    this.spiritFill = this.add.rectangle(198, 23, 0, 6, 0xA52A2A)
      .setOrigin(0, 0.5);
    this.spiritLabel = this.add.text(334, 17, 'SPIRIT 0%', {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: '10px',
      fontStyle: 'bold',
      color: '#5C5850'
    });

    this.waveText = this.add.text(w / 2, 16, '', {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: '12px',
      fontStyle: 'bold',
      color: '#1E1D1B'
    }).setOrigin(0.5, 0);

    this.scoreText = this.add.text(w - 24, 16, '', {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: '14px',
      fontStyle: 'bold',
      color: '#1E1D1B'
    }).setOrigin(1, 0);

    const isTouch = this.sys.game.device.input.touch || (window.matchMedia && window.matchMedia('(pointer: coarse)').matches);

    // 4 Skill Icons Bar (Top-right on touch so bottom corners stay clear for thumbs)
    const skills = [
      { key: 'wind',      icon: 'icon-wind',      label: '1' },
      { key: 'fire',      icon: 'icon-fire',      label: '2' },
      { key: 'lightning', icon: 'icon-lightning', label: '3' },
      { key: 'ultimate',  icon: 'icon-ultimate',  label: 'ULT [E]' }
    ];
    this.skillFrames = {};
    skills.forEach((s, idx) => {
      const sx = w - 210 + idx * 54;
      const sy = isTouch ? 92 : h - 36;
      const frame = this.add.rectangle(sx, sy, 46, 46, 0x1E1D1B, 0.72)
        .setStrokeStyle(1.5, 0xD8C9A9, 0.75);
      this.add.image(sx, sy - 2, s.icon).setDisplaySize(34, 34);
      this.add.text(sx, sy + 18, s.label, {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '9px',
        color: '#F3EFE4'
      }).setOrigin(0.5);
      this.skillFrames[s.key] = frame;
    });

    // Virtual Multi-Touch Controls (Mobile & Tablet Browsers)
    if (isTouch) {
      this.createTouchControls(w, h);
    }

    this._onSkillFlash = (skillKey) => {
      const f = this.skillFrames[skillKey];
      if (!f || !f.active) return;
      f.setStrokeStyle(2.5, 0xA52A2A, 1).setScale(1.14);
      this.tweens.add({
        targets: f,
        scale: 1,
        duration: 240,
        onComplete: () => { if (f.active) f.setStrokeStyle(1.5, 0xD8C9A9, 0.75); }
      });
    };
    this.game.events.on('skill-flash', this._onSkillFlash);

    // Boss HP Bar
    this.bossLabel = this.add.text(w / 2, h - 56, '', {
      fontFamily: '"Shippori Mincho", serif',
      fontSize: '15px',
      fontStyle: 'bold',
      color: '#1E1D1B'
    }).setOrigin(0.5).setVisible(false);

    this.bossBarBg = this.add.rectangle(w / 2, h - 32, 324, 14, 0x1E1D1B, 0.2)
      .setStrokeStyle(1.5, 0x1E1D1B, 0.6).setVisible(false);
    this.bossBarFill = this.add.rectangle(w / 2 - 160, h - 32, 320, 10, 0xA52A2A)
      .setOrigin(0, 0.5).setVisible(false);

    // Wave Banner
    this.banner = this.add.text(w / 2, 130, '', {
      fontFamily: '"Shippori Mincho", serif',
      fontSize: '30px',
      fontStyle: 'bold',
      color: '#1E1D1B',
      backgroundColor: '#F3EFE4CC',
      padding: { x: 22, y: 10 }
    }).setOrigin(0.5).setAlpha(0);

    this._onWaveBanner = (info) => {
      this.banner.setText(`${info.title}\n${info.subtitle}`).setAlpha(0);
      this.tweens.killTweensOf(this.banner);
      this.tweens.add({
        targets: this.banner,
        alpha: 1,
        duration: 300,
        hold: 1500,
        yoyo: true
      });
    };
    this.game.events.on('wave-banner', this._onWaveBanner);

    this._onHudUpdate = (d) => {
      let seals = '';
      for (let i = 0; i < d.maxHp; i++) seals += i < d.hp ? '◆ ' : '◇ ';
      this.hpText.setText(seals.trim());
      this.kunaiText.setText(`KUNAI [U]: ${d.kunai}   |   PARRY [K / R-CLICK]   |   DASH [SHIFT]   |   ULT [E / F]`);
      this.waveText.setText(`${d.waveTitle} (${d.wave}/${d.totalWaves})`);
      this.scoreText.setText(`SCORE ${d.score}  |  COMBO x${d.combo}`);

      const spiritPct = Math.round(((d.spirit || 0) / (d.maxSpirit || 100)) * 100);
      this.spiritFill.width = 126 * (spiritPct / 100);
      if (spiritPct >= 100) {
        this.spiritFill.setFillStyle(0xD97706);
        this.spiritLabel.setText('KAGE STORM [E / F]!').setColor('#A52A2A');
      } else {
        this.spiritFill.setFillStyle(0xA52A2A);
        this.spiritLabel.setText(`SPIRIT ${spiritPct}%`).setColor('#5C5850');
      }

      if (this.ultTouchBtn) {
        this.ultTouchBtn.setStrokeStyle(2.5, spiritPct >= 100 ? 0xD97706 : 0xD8C9A9, spiritPct >= 100 ? 1 : 0.45);
        this.ultTouchBtn.setFillStyle(spiritPct >= 100 ? 0xA52A2A : 0x1E1D1B, spiritPct >= 100 ? 0.88 : 0.45);
      }

      if (d.boss) {
        this.bossLabel.setText(d.boss.name).setVisible(true);
        this.bossBarBg.setVisible(true);
        this.bossBarFill.setVisible(true).width = Math.max(0, (d.boss.hp / d.boss.maxHp) * 320);
      } else {
        this.bossLabel.setVisible(false);
        this.bossBarBg.setVisible(false);
        this.bossBarFill.setVisible(false);
      }
    };
    this.game.events.on('hud-update', this._onHudUpdate);

    this.events.once('shutdown', () => {
      this.game.events.off('hud-update', this._onHudUpdate);
      this.game.events.off('wave-banner', this._onWaveBanner);
      this.game.events.off('skill-flash', this._onSkillFlash);
    });
  }

  createTouchControls(w, h) {
    const play = this.scene.get('play');
    const makeBtn = (x, y, r, label, color, onDown, onUp) => {
      const bg = this.add.circle(x, y, r, color, 0.58)
        .setStrokeStyle(2, 0xD8C9A9, 0.85)
        .setInteractive({ useHandCursor: false });
      this.add.text(x, y, label, {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: r > 32 ? '13px' : '11px',
        fontStyle: 'bold',
        color: '#F3EFE4'
      }).setOrigin(0.5);

      bg.on('pointerdown', () => {
        bg.setScale(0.92).setAlpha(0.92);
        if (onDown) onDown();
      });
      const release = () => {
        bg.setScale(1).setAlpha(0.58);
        if (onUp) onUp();
      };
      bg.on('pointerup', release);
      bg.on('pointerout', release);
      bg.on('pointercancel', release);
      return bg;
    };

    // Left / Right D-Pad
    makeBtn(74, h - 72, 34, '◀', 0x1E1D1B,
      () => { if (play.touchInput) play.touchInput.left = true; },
      () => { if (play.touchInput) play.touchInput.left = false; }
    );
    makeBtn(162, h - 72, 34, '▶', 0x1E1D1B,
      () => { if (play.touchInput) play.touchInput.right = true; },
      () => { if (play.touchInput) play.touchInput.right = false; }
    );

    // Action Cluster (Bottom-Right)
    makeBtn(w - 72, h - 150, 34, 'JUMP', 0x1E1D1B,
      () => { if (play.touchInput) { play.touchInput.jumpJustPressed = true; play.touchInput.jumpHeld = true; } },
      () => { if (play.touchInput) play.touchInput.jumpHeld = false; }
    );
    makeBtn(w - 154, h - 72, 38, 'SLASH', 0xA52A2A, () => play.tryAttack && play.tryAttack());
    makeBtn(w - 242, h - 72, 30, 'PARRY', 0x1E1D1B, () => play.tryParry && play.tryParry());
    makeBtn(w - 164, h - 154, 28, 'DASH', 0x1E1D1B, () => play.tryDash && play.tryDash());
    makeBtn(w - 244, h - 154, 28, 'KUNAI', 0x1E1D1B, () => play.tryKunai && play.tryKunai());
    this.ultTouchBtn = makeBtn(w - 322, h - 72, 28, 'ULT', 0x1E1D1B, () => play.tryUltimate && play.tryUltimate());
  }
}

class GameOverScene extends Phaser.Scene {
  constructor() {
    super('gameover');
  }

  init(data) {
    this.won = Boolean(data && data.won);
    this.finalScore = (data && data.score) || 0;
    this.finalParries = (data && data.parries) || 0;
  }

  create() {
    const w = GAME_CONFIG.WIDTH;
    const h = GAME_CONFIG.HEIGHT;
    this.cameras.main.setBackgroundColor('#F3EFE4');

    this.add.text(w / 2, 160, this.won ? '勝 利 // HONOR RESTORED' : '敗 北 // FALLEN IN BATTLE', {
      fontFamily: '"Shippori Mincho", serif',
      fontSize: '42px',
      fontStyle: 'bold',
      color: this.won ? '#1E1D1B' : '#A52A2A'
    }).setOrigin(0.5);

    this.add.text(w / 2, 260, `FINAL SCORE: ${this.finalScore}\nPERFECT PARRIES: ${this.finalParries}`, {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: '18px',
      color: '#5C5850',
      align: 'center',
      lineSpacing: 14
    }).setOrigin(0.5);

    const retry = this.add.rectangle(w / 2, 380, 260, 50, 0xA52A2A)
      .setStrokeStyle(2, 0x1E1D1B, 0.35)
      .setInteractive({ useHandCursor: true });

    this.add.text(w / 2, 380, 'PLAY AGAIN  [R / SPACE]', {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: '14px',
      fontStyle: 'bold',
      color: '#F3EFE4'
    }).setOrigin(0.5);

    const restart = () => {
      GameAudio.startBgm();
      GameAudio.playSlash(1);
      this.scene.start('play');
      this.scene.launch('hud');
    };

    retry.on('pointerdown', restart);
    this.input.keyboard.once('keydown-R', restart);
    this.input.keyboard.once('keydown-SPACE', restart);
  }
}

// Boot Phaser 3.90 Game (HD Crisp Rendering)
const phaserConfig = {
  type: Phaser.AUTO,
  parent: 'game',
  width: GAME_CONFIG.WIDTH,
  height: GAME_CONFIG.HEIGHT,
  backgroundColor: '#F3EFE4',
  render: {
    antialias: true,
    roundPixels: false
  },
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
  input: {
    activePointers: 4
  },
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 0 },
      debug: false
    }
  },
  scene: [BootScene, TitleScene, PlayScene, HudScene, GameOverScene]
};

new Phaser.Game(phaserConfig);
