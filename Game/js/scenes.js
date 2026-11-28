/* =====================================================================
   KAGE NO MICHI — Phaser 3.90 Scenes (Title, Play, HUD, GameOver)
   ===================================================================== */

class TitleScene extends Phaser.Scene {
  constructor() {
    super('title');
  }

  preload() {
    this.load.image('bg-red-sun', 'assets/bg/sumie_red_sun.jpg');
    this.load.image('bg-pine-peaks', 'assets/bg/sumie_pine_peaks.jpg');
    this.load.image('bg-bamboo', 'assets/bg/bamboo_forest.jpg');
    this.load.image('bg-canopy', 'assets/bg/bamboo_canopy.png');
  }

  create() {
    buildSumieTextures(this);
    const w = GAME_CONFIG.WIDTH;
    const h = GAME_CONFIG.HEIGHT;

    this.cameras.main.setBackgroundColor('#F3EFE4');

    // Sumi-e Red Sun & Mountain Painting Backdrop
    this.add.image(w / 2, h / 2, 'bg-red-sun')
      .setDisplaySize(w, h)
      .setAlpha(0.75);

    this.add.image(w * 0.78, h - 175, 'torii-gate').setAlpha(0.85);
    this.add.image(w * 0.20, h - 108, 'samurai-player').setScale(1.85);

    // Title Typography
    this.add.text(w * 0.5, 110, '影 の 道', {
      fontFamily: '"Shippori Mincho", serif',
      fontSize: '28px',
      color: '#A52A2A'
    }).setOrigin(0.5);

    this.add.text(w * 0.5, 165, 'KAGE NO MICHI', {
      fontFamily: '"Shippori Mincho", serif',
      fontSize: '60px',
      fontStyle: 'bold',
      color: '#1E1D1B'
    }).setOrigin(0.5);

    this.add.text(w * 0.5, 222, '2D SUMI-E SAMURAI ACTION PLATFORMER', {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: '14px',
      color: '#5C5850'
    }).setOrigin(0.5);

    // Controls Panel
    const box = this.add.rectangle(w * 0.5, 365, 560, 175, 0xEAE3D2, 0.92)
      .setStrokeStyle(2, 0x1E1D1B, 0.28);

    const controlsText = [
      'A / D or Arrows  : Move       |  W / Space : Jump (Coyote + Variable)',
      'J / Z / L-Click  : Katana     |  K / X / R-Click : Perfect Parry',
      'Shift / L        : Shadow Dash|  U / C     : Throw Kunai',
      'M                : Mute Audio |  Parry attacks & arrows to stun!'
    ].join('\n');

    this.add.text(box.x, box.y, controlsText, {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: '13px',
      color: '#1E1D1B',
      lineSpacing: 12,
      align: 'center'
    }).setOrigin(0.5);

    // Start Button
    const btn = this.add.rectangle(w * 0.5, 505, 290, 52, 0xA52A2A)
      .setStrokeStyle(2, 0x1E1D1B, 0.4)
      .setInteractive({ useHandCursor: true });

    const btnTxt = this.add.text(w * 0.5, 505, 'ENTER THE DOJO  [SPACE]', {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: '15px',
      fontStyle: 'bold',
      color: '#F3EFE4'
    }).setOrigin(0.5);

    this.tweens.add({
      targets: [btn, btnTxt],
      scale: 1.03,
      duration: 850,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    const startGame = () => {
      GameAudio.startBgm();
      GameAudio.playSlash(1);
      this.scene.start('play');
      this.scene.launch('hud');
    };

    btn.on('pointerdown', startGame);
    this.input.keyboard.once('keydown-SPACE', startGame);
    this.input.keyboard.once('keydown-ENTER', startGame);
  }
}

class PlayScene extends Phaser.Scene {
  constructor() {
    super('play');
  }

  init() {
    this.tick = 0;
    this.coyoteUntil = -9999;
    this.jumpBufferUntil = -9999;
    this.facing = 1;
    this.hp = PLAYER_TUNING.MAX_HP;
    this.kunai = PLAYER_TUNING.MAX_KUNAI;
    this.score = 0;
    this.combo = 0;
    this.parries = 0;
    this.waveIndex = 0;

    this.isDashing = false;
    this.dashUntil = 0;
    this.dashCdUntil = 0;
    this.isParrying = false;
    this.parryUntil = 0;
    this.parryCdUntil = 0;
    this.attackCdUntil = 0;
    this.comboStep = 0;
    this.invulnUntil = 0;

    // Trauma & Hit-Stop (game-feel skill)
    this.trauma = 0;
    this.shakeTime = 0;
    this.hitStopTimer = 0;
  }

  create() {
    buildSumieTextures(this);
    this.input.mouse.disableContextMenu();
    this.physics.world.setBounds(0, 0, GAME_CONFIG.WORLD_WIDTH, GAME_CONFIG.HEIGHT);
    this.cameras.main.setBounds(0, 0, GAME_CONFIG.WORLD_WIDTH, GAME_CONFIG.HEIGHT);
    this.cameras.main.setBackgroundColor('#F3EFE4');

    // Parallax Sumi-e Pine Peaks (far) + Bamboo Forest (mid) + Torii Gates
    this.add.image(GAME_CONFIG.WIDTH / 2, GAME_CONFIG.HEIGHT / 2, 'bg-pine-peaks')
      .setScrollFactor(0.12)
      .setDisplaySize(GAME_CONFIG.WIDTH + 180, GAME_CONFIG.HEIGHT)
      .setAlpha(0.32);

    this.add.image(700, GAME_CONFIG.HEIGHT / 2, 'bg-bamboo')
      .setScrollFactor(0.35)
      .setDisplaySize(1400, GAME_CONFIG.HEIGHT)
      .setAlpha(0.24);
    this.add.image(1950, GAME_CONFIG.HEIGHT / 2, 'bg-canopy')
      .setScrollFactor(0.35)
      .setDisplaySize(1300, GAME_CONFIG.HEIGHT)
      .setAlpha(0.24);

    this.add.image(440, GAME_CONFIG.FLOOR_Y - 120, 'torii-gate').setAlpha(0.82);
    this.add.image(1540, GAME_CONFIG.FLOOR_Y - 120, 'torii-gate').setAlpha(0.88);

    // Platforms Static Group
    this.platforms = this.physics.add.staticGroup();
    // Main continuous floor (solid from all sides)
    for (let x = 120; x < GAME_CONFIG.WORLD_WIDTH; x += 240) {
      this.platforms.create(x, GAME_CONFIG.FLOOR_Y + 14, 'ink-platform').refreshBody();
    }
    // Elevated one-way tactical rooftops / upper tracks (jump up through from below!)
    [
      [420, 440], [760, 335], [1160, 440],
      [1520, 335], [1920, 335], [2160, 440]
    ].forEach(([px, py]) => {
      const plat = this.platforms.create(px, py, 'ink-platform');
      plat.refreshBody();
      plat.body.checkCollision.down = false;
      plat.body.checkCollision.left = false;
      plat.body.checkCollision.right = false;
    });

    // Player Samurai
    this.player = this.physics.add.sprite(220, GAME_CONFIG.FLOOR_Y - 45, 'samurai-player');
    this.player.setCollideWorldBounds(true);
    this.player.body.setSize(28, 56).setOffset(14, 10);
    this.player.body.setMaxVelocityY(PLAYER_TUNING.TERMINAL_FALL);

    // Parry Shield Visual Ring
    this.parryRing = this.add.circle(this.player.x, this.player.y, 40, 0xA52A2A, 0)
      .setStrokeStyle(3, 0xA52A2A, 0.9)
      .setVisible(false);

    // Groups
    this.enemies = this.physics.add.group();
    this.projectiles = this.physics.add.group({ allowGravity: false });
    this.playerKunai = this.physics.add.group({ allowGravity: false });

    // Colliders
    this.physics.add.collider(this.player, this.platforms);
    this.physics.add.collider(this.enemies, this.platforms);

    // Projectile Overlaps
    this.physics.add.overlap(this.player, this.projectiles, this.onPlayerHitProjectile, null, this);
    this.physics.add.overlap(this.playerKunai, this.enemies, this.onKunaiHitEnemy, null, this);

    // Camera follow
    this.cameras.main.startFollow(this.player, true, 0.12, 0.1);

    // Controls
    this.cursors = this.input.keyboard.createCursorKeys();
    this.keys = this.input.keyboard.addKeys({
      a: Phaser.Input.Keyboard.KeyCodes.A,
      d: Phaser.Input.Keyboard.KeyCodes.D,
      w: Phaser.Input.Keyboard.KeyCodes.W,
      j: Phaser.Input.Keyboard.KeyCodes.J,
      z: Phaser.Input.Keyboard.KeyCodes.Z,
      k: Phaser.Input.Keyboard.KeyCodes.K,
      x: Phaser.Input.Keyboard.KeyCodes.X,
      u: Phaser.Input.Keyboard.KeyCodes.U,
      c: Phaser.Input.Keyboard.KeyCodes.C,
      l: Phaser.Input.Keyboard.KeyCodes.L,
      shift: Phaser.Input.Keyboard.KeyCodes.SHIFT,
      m: Phaser.Input.Keyboard.KeyCodes.M
    });

    this.input.on('pointerdown', (ptr) => {
      if (ptr.rightButtonDown()) this.tryParry();
      else this.tryAttack();
    });

    // Spawn Wave 1
    this.spawnWave(0);
    this.emitHud();
  }

  emitHud(extra = {}) {
    this.game.events.emit('hud-update', {
      hp: this.hp,
      maxHp: PLAYER_TUNING.MAX_HP,
      kunai: this.kunai,
      score: this.score,
      combo: this.combo,
      wave: this.waveIndex + 1,
      totalWaves: WAVES.length,
      waveTitle: WAVES[this.waveIndex] ? WAVES[this.waveIndex].title : '',
      ...extra
    });
  }

  addJuice(tierName, x, y, color = 0x1E1D1B) {
    const tier = JUICE_TIERS[tierName] || JUICE_TIERS.small;
    this.trauma = Math.min(1, this.trauma + tier.trauma);
    if (tier.hitStopMs > 0) {
      this.hitStopTimer = Math.max(this.hitStopTimer, tier.hitStopMs / 1000);
    }
    // Spawn ink / vermilion splatter particles
    for (let i = 0; i < tier.particles; i++) {
      const dot = this.add.image(x, y, 'ink-dot')
        .setTint(i % 3 === 0 ? 0xA52A2A : color)
        .setScale(0.6 + Math.random() * 1.1);
      const ang = Math.random() * Math.PI * 2;
      const spd = 70 + Math.random() * 210;
      this.tweens.add({
        targets: dot,
        x: x + Math.cos(ang) * spd * 0.45,
        y: y + Math.sin(ang) * spd * 0.45 + 25,
        alpha: 0,
        scale: 0.1,
        duration: 320 + Math.random() * 240,
        ease: 'Cubic.easeOut',
        onComplete: () => dot.destroy()
      });
    }
  }

  popText(x, y, msg, color = '#A52A2A') {
    const t = this.add.text(x, y - 24, msg, {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: '15px',
      fontStyle: 'bold',
      color
    }).setOrigin(0.5);
    this.tweens.add({
      targets: t,
      y: y - 62,
      alpha: 0,
      duration: 620,
      ease: 'Cubic.easeOut',
      onComplete: () => t.destroy()
    });
  }

  spawnWave(idx) {
    if (idx >= WAVES.length) {
      this.scene.stop('hud');
      this.scene.start('gameover', { won: true, score: this.score, parries: this.parries });
      return;
    }
    this.waveIndex = idx;
    const wave = WAVES[idx];
    this.popText(this.player.x, this.player.y - 60, wave.title, '#A52A2A');

    wave.spawns.forEach((s) => {
      const spec = ENEMY_TYPES[s.type];
      const tex = `enemy-${s.type}`;
      const e = this.enemies.create(s.x, s.y, tex);
      e.setCollideWorldBounds(true);
      if (s.type === 'boss') e.body.setSize(52, 82).setOffset(18, 12);
      else e.body.setSize(30, 54).setOffset(14, 10);

      e.enemyType = s.type;
      e.spec = spec;
      e.hp = spec.hp;
      e.maxHp = spec.hp;
      e.state = 'patrol'; // patrol | windup | recover | stunned
      e.stateUntil = 0;
      e.stunUntil = 0;
      e.warnBadge = this.add.text(e.x, e.y - 46, '!', {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '20px',
        fontStyle: 'bold',
        color: '#A52A2A'
      }).setOrigin(0.5).setVisible(false);
    });
    this.emitHud();
  }

  tryAttack() {
    const now = this.time.now;
    if (now < this.attackCdUntil || this.isDashing || this.hitStopTimer > 0) return;
    this.attackCdUntil = now + PLAYER_TUNING.ATTACK_COOLDOWN_MS;
    this.comboStep = (this.comboStep % 3) + 1;

    GameAudio.playSlash(this.comboStep);
    const hitX = this.player.x + this.facing * 48;
    const hitY = this.player.y - 4;

    const slash = this.add.image(hitX, hitY, 'ink-slash')
      .setFlipX(this.facing < 0)
      .setAngle(this.comboStep === 2 ? -18 * this.facing : 12 * this.facing)
      .setScale(this.comboStep === 3 ? 1.25 : 1.0);

    this.tweens.add({
      targets: slash,
      alpha: 0,
      scaleX: slash.scaleX * 1.15,
      duration: 160,
      onComplete: () => slash.destroy()
    });

    // Forward micro-lunge
    this.player.setVelocityX(this.facing * 180);

    // Check melee overlap against enemies
    const hitBox = new Phaser.Geom.Rectangle(hitX - 42, hitY - 34, 84, 68);
    this.enemies.getChildren().forEach((e) => {
      if (!e.active) return;
      if (Phaser.Geom.Intersects.RectangleToRectangle(hitBox, e.getBounds())) {
        const dmg = this.comboStep === 3 ? 2 : 1;
        this.damageEnemy(e, dmg, this.facing);
      }
    });

    // Deflect arrows if slashed mid-air!
    this.projectiles.getChildren().forEach((p) => {
      if (!p.active || p.reflected) return;
      if (Phaser.Geom.Intersects.RectangleToRectangle(hitBox, p.getBounds())) {
        this.reflectProjectile(p);
      }
    });
  }

  tryParry() {
    const now = this.time.now;
    if (now < this.parryCdUntil || this.isDashing) return;
    this.isParrying = true;
    this.parryUntil = now + PLAYER_TUNING.PARRY_WINDOW_MS;
    this.parryCdUntil = now + PLAYER_TUNING.PARRY_COOLDOWN_MS;
    this.parryRing.setVisible(true).setScale(0.8);
    this.tweens.add({
      targets: this.parryRing,
      scale: 1.15,
      duration: PLAYER_TUNING.PARRY_WINDOW_MS
    });
  }

  tryDash() {
    const now = this.time.now;
    if (now < this.dashCdUntil || this.isDashing) return;
    this.isDashing = true;
    this.dashUntil = now + PLAYER_TUNING.DASH_DURATION_MS;
    this.dashCdUntil = now + PLAYER_TUNING.DASH_COOLDOWN_MS;
    this.invulnUntil = Math.max(this.invulnUntil, this.dashUntil + 40);
    GameAudio.playDash();
    this.addJuice('small', this.player.x, this.player.y);
  }

  tryKunai() {
    if (this.kunai <= 0) return;
    this.kunai -= 1;
    GameAudio.playSlash(2);
    const k = this.playerKunai.create(this.player.x + this.facing * 24, this.player.y - 6, 'kunai');
    k.setFlipX(this.facing < 0);
    k.setVelocityX(this.facing * 640);
    this.time.delayedCall(1200, () => { if (k.active) k.destroy(); });
    this.emitHud();
  }

  reflectProjectile(p) {
    p.reflected = true;
    p.setVelocityX(-p.body.velocity.x * 1.45);
    p.setFlipX(!p.flipX);
    this.parries += 1;
    GameAudio.playParryClang();
    this.addJuice('parry', p.x, p.y, 0xA52A2A);
    this.popText(p.x, p.y, 'PARRY!', '#A52A2A');
  }

  onKunaiHitEnemy(kunai, enemy) {
    kunai.destroy();
    this.damageEnemy(enemy, 1, kunai.body.velocity.x >= 0 ? 1 : -1);
  }

  onPlayerHitProjectile(player, proj) {
    if (proj.reflected) return;
    if (this.isParrying) {
      this.reflectProjectile(proj);
      return;
    }
    proj.destroy();
    this.damagePlayer(1, proj.body.velocity.x >= 0 ? 1 : -1);
  }

  damageEnemy(e, dmg, dir) {
    if (!e.active) return;
    const bonus = e.state === 'stunned' ? 1 : 0;
    e.hp -= (dmg + bonus);
    e.setVelocityX(dir * (e.enemyType === 'boss' ? 110 : 220));
    e.setTint(0xA52A2A);
    this.time.delayedCall(90, () => { if (e.active) e.clearTint(); });

    this.combo += 1;
    const isKill = e.hp <= 0;
    GameAudio.playHit(isKill);
    this.addJuice(isKill ? 'large' : 'medium', e.x, e.y);

    if (isKill) {
      this.score += e.spec.score + this.combo * 15;
      this.kunai = Math.min(PLAYER_TUNING.MAX_KUNAI, this.kunai + 1);
      this.popText(e.x, e.y, `+${e.spec.score}`, '#1E1D1B');
      if (e.warnBadge) e.warnBadge.destroy();
      e.destroy();

      if (this.enemies.countActive(true) === 0) {
        this.time.delayedCall(750, () => this.spawnWave(this.waveIndex + 1));
      }
    }
    this.emitHud();
  }

  damagePlayer(amount, dir) {
    const now = this.time.now;
    if (now < this.invulnUntil) return;
    this.hp = Math.max(0, this.hp - amount);
    this.combo = 0;
    this.invulnUntil = now + 850;
    this.player.setVelocity(dir * 260, -240);
    this.player.setTint(0xA52A2A);
    this.time.delayedCall(140, () => { if (this.player.active) this.player.clearTint(); });

    GameAudio.playHit(true);
    this.addJuice('large', this.player.x, this.player.y, 0xA52A2A);
    this.emitHud();

    if (this.hp <= 0) {
      this.scene.stop('hud');
      this.scene.start('gameover', { won: false, score: this.score, parries: this.parries });
    }
  }

  update(time, delta) {
    const realDt = Math.min(0.05, delta / 1000);

    // Trauma Camera Shake (always decays on real time even during hit-stop!)
    if (this.trauma > 0) {
      this.trauma = Math.max(0, this.trauma - 1.7 * realDt);
      const shake = this.trauma * this.trauma;
      this.shakeTime += realDt * 34;
      this.cameras.main.setFollowOffset(
        Math.sin(this.shakeTime * 1.7) * 14 * shake,
        Math.cos(this.shakeTime * 2.3) * 10 * shake
      );
      if (this.trauma === 0) this.cameras.main.setFollowOffset(0, 0);
    }

    // Hit-Stop visual freeze (safe counter without pausing Phaser physics world)
    if (this.hitStopTimer > 0) {
      this.hitStopTimer -= realDt;
      this.player.setVelocity(0, 0);
      return;
    }

    this.tick += 1;
    const now = this.time.now;

    // Mute toggle
    if (Phaser.Input.Keyboard.JustDown(this.keys.m)) {
      GameAudio.toggleMute();
    }

    // Parry window expiry
    if (this.isParrying && now >= this.parryUntil) {
      this.isParrying = false;
      this.parryRing.setVisible(false);
    }
    this.parryRing.setPosition(this.player.x, this.player.y);

    // Dash state
    if (this.isDashing) {
      this.player.setVelocity(this.facing * PLAYER_TUNING.DASH_SPEED, 0);
      if (this.tick % 2 === 0) {
        const ghost = this.add.image(this.player.x, this.player.y, 'samurai-player')
          .setFlipX(this.facing < 0)
          .setAlpha(0.32)
          .setTint(0x1E1D1B);
        this.tweens.add({ targets: ghost, alpha: 0, duration: 160, onComplete: () => ghost.destroy() });
      }
      if (now >= this.dashUntil) this.isDashing = false;
      return;
    }

    // Platformer Feel Core (coyote + buffer + variable height + asymmetric gravity)
    const onFloor = this.player.body.blocked.down;
    if (onFloor && this.player.body.velocity.y >= 0) {
      this.coyoteUntil = this.tick + PLAYER_TUNING.COYOTE_TICKS;
    }
    const jumpPressed = Phaser.Input.Keyboard.JustDown(this.cursors.up) ||
                        Phaser.Input.Keyboard.JustDown(this.cursors.space) ||
                        Phaser.Input.Keyboard.JustDown(this.keys.w);
    const jumpHeld = this.cursors.up.isDown || this.cursors.space.isDown || this.keys.w.isDown;

    if (jumpPressed) {
      this.jumpBufferUntil = this.tick + PLAYER_TUNING.BUFFER_TICKS;
    }
    if (this.tick <= this.jumpBufferUntil && this.tick <= this.coyoteUntil) {
      this.player.setVelocityY(PLAYER_TUNING.JUMP_VELOCITY);
      this.jumpBufferUntil = -9999;
      this.coyoteUntil = -9999;
      GameAudio.playJump();
      this.addJuice('small', this.player.x, this.player.y + 24);
    }
    if (!jumpHeld && this.player.body.velocity.y < 0) {
      this.player.setVelocityY(this.player.body.velocity.y * PLAYER_TUNING.TAP_HOP_CUT);
    }

    // Asymmetric gravity
    this.player.body.setGravityY(
      this.player.body.velocity.y < 0 ? PLAYER_TUNING.GRAVITY_RISE : PLAYER_TUNING.GRAVITY_FALL
    );

    // Horizontal Movement
    const moveLeft = this.cursors.left.isDown || this.keys.a.isDown;
    const moveRight = this.cursors.right.isDown || this.keys.d.isDown;
    const dir = (moveRight ? 1 : 0) - (moveLeft ? 1 : 0);
    if (dir !== 0) {
      this.facing = dir;
      this.player.setFlipX(dir < 0);
    }
    const accel = onFloor ? PLAYER_TUNING.GROUND_ACCEL : PLAYER_TUNING.AIR_ACCEL;
    const targetVx = dir * PLAYER_TUNING.MOVE_SPEED;
    const curVx = this.player.body.velocity.x;
    const stepVx = accel * realDt;
    if (Math.abs(targetVx - curVx) <= stepVx) this.player.setVelocityX(targetVx);
    else this.player.setVelocityX(curVx + Math.sign(targetVx - curVx) * stepVx);

    // Combat Inputs
    if (Phaser.Input.Keyboard.JustDown(this.keys.j) || Phaser.Input.Keyboard.JustDown(this.keys.z)) {
      this.tryAttack();
    }
    if (Phaser.Input.Keyboard.JustDown(this.keys.k) || Phaser.Input.Keyboard.JustDown(this.keys.x)) {
      this.tryParry();
    }
    if (Phaser.Input.Keyboard.JustDown(this.keys.shift) || Phaser.Input.Keyboard.JustDown(this.keys.l)) {
      this.tryDash();
    }
    if (Phaser.Input.Keyboard.JustDown(this.keys.u) || Phaser.Input.Keyboard.JustDown(this.keys.c)) {
      this.tryKunai();
    }

    // Reflected kunai/arrow check against enemies
    this.projectiles.getChildren().forEach((p) => {
      if (!p.active || !p.reflected) return;
      this.enemies.getChildren().forEach((e) => {
        if (e.active && Phaser.Geom.Intersects.RectangleToRectangle(p.getBounds(), e.getBounds())) {
          p.destroy();
          this.damageEnemy(e, 2, p.body.velocity.x >= 0 ? 1 : -1);
        }
      });
    });

    // Enemy AI State Machine
    let bossHp = null;
    this.enemies.getChildren().forEach((e) => {
      if (!e.active) return;
      if (e.enemyType === 'boss') bossHp = { hp: e.hp, maxHp: e.maxHp, name: e.spec.name };

      const dx = this.player.x - e.x;
      const dist = Math.abs(dx);
      const dy = Math.abs(this.player.y - e.y);
      if (dist > 14) {
        e.setFlipX(dx < 0);
      }
      if (e.warnBadge) e.warnBadge.setPosition(e.x, e.y - (e.enemyType === 'boss' ? 62 : 46));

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
            // Shoot ink arrow toward player horizontally
            const shootDir = dx >= 0 ? 1 : -1;
            const arrow = this.projectiles.create(e.x + shootDir * 20, e.y - 6, 'arrow');
            arrow.setFlipX(shootDir > 0);
            arrow.setVelocityX(shootDir * 410);
            this.time.delayedCall(2200, () => { if (arrow.active) arrow.destroy(); });
          } else {
            // Melee lunge strike
            const lungeDir = dx >= 0 ? 1 : -1;
            e.setVelocityX(lungeDir * (e.enemyType === 'boss' ? 320 : 250));
            if (dist < e.spec.attackRange + 24 && dy < 58) {
              if (this.isParrying) {
                // PERFECT PARRY STUNS ENEMY!
                this.parries += 1;
                e.state = 'stunned';
                e.stunUntil = now + 1350;
                e.setVelocityX(-lungeDir * 260);
                e.setTint(0xD8C9A9);
                GameAudio.playParryClang();
                this.addJuice('parry', (this.player.x + e.x) / 2, this.player.y - 8, 0xA52A2A);
                this.popText(this.player.x, this.player.y - 20, 'PARRY!', '#A52A2A');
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
        if (now >= e.stateUntil) e.state = 'patrol';
        return;
      }

      // Patrol / Chase with horizontal deadzone (prevents back-and-forth jitter when hero is still or above)
      const verticalOk = e.enemyType === 'archer' ? dy < 160 : dy < 72;
      if (dist <= e.spec.attackRange && verticalOk) {
        e.state = 'windup';
        e.stateUntil = now + e.spec.windupMs;
        e.setVelocityX(0);
        if (e.warnBadge) e.warnBadge.setVisible(true);
      } else if (dist > 22 && dist < 640) {
        e.setVelocityX(Math.sign(dx) * e.spec.speed);
      } else {
        e.setVelocityX(0);
      }
    });

    if (bossHp) this.emitHud({ boss: bossHp });
  }
}

class HudScene extends Phaser.Scene {
  constructor() {
    super('hud');
  }

  create() {
    this.hpText = this.add.text(24, 18, '', {
      fontFamily: '"Shippori Mincho", serif',
      fontSize: '20px',
      fontStyle: 'bold',
      color: '#A52A2A'
    });
    this.kunaiText = this.add.text(24, 48, '', {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: '13px',
      color: '#1E1D1B'
    });
    this.waveText = this.add.text(GAME_CONFIG.WIDTH / 2, 20, '', {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: '13px',
      fontStyle: 'bold',
      color: '#1E1D1B'
    }).setOrigin(0.5, 0);
    this.scoreText = this.add.text(GAME_CONFIG.WIDTH - 24, 18, '', {
      fontFamily: '"JetBrains Mono", monospace',
      fontSize: '15px',
      fontStyle: 'bold',
      color: '#1E1D1B'
    }).setOrigin(1, 0);

    // Boss HP Bar (hidden until Wave 3)
    this.bossLabel = this.add.text(GAME_CONFIG.WIDTH / 2, 54, '', {
      fontFamily: '"Shippori Mincho", serif',
      fontSize: '14px',
      fontStyle: 'bold',
      color: '#A52A2A'
    }).setOrigin(0.5, 0).setVisible(false);
    this.bossBarBg = this.add.rectangle(GAME_CONFIG.WIDTH / 2, 80, 320, 10, 0x1E1D1B, 0.2).setVisible(false);
    this.bossBarFill = this.add.rectangle(GAME_CONFIG.WIDTH / 2 - 160, 80, 320, 10, 0xA52A2A, 1)
      .setOrigin(0, 0.5).setVisible(false);

    this._onHudUpdate = (d) => {
      if (!this.scene.isActive()) return;
      const seals = '印 '.repeat(d.hp) + '・ '.repeat(Math.max(0, d.maxHp - d.hp));
      this.hpText.setText(seals.trim());
      this.kunaiText.setText(`KUNAI [U]: ${d.kunai}   |   PARRY [K / R-CLICK]   |   DASH [SHIFT]`);
      this.waveText.setText(`${d.waveTitle} (${d.wave}/${d.totalWaves})`);
      this.scoreText.setText(`SCORE ${d.score}  |  COMBO x${d.combo}`);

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
    });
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
    autoCenter: Phaser.Scale.CENTER_BOTH,
    zoom: window.devicePixelRatio || 1
  },
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 0 }, // controlled per-body for asymmetric fall gravity
      debug: false
    }
  },
  scene: [TitleScene, PlayScene, HudScene, GameOverScene]
};

new Phaser.Game(phaserConfig);
