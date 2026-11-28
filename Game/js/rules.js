/* =====================================================================
   KAGE NO MICHI — Pure Game Rules, Feel Constants & Wave Definitions
   (Zero Phaser dependency — tuned via platformer & game-feel skills)
   ===================================================================== */

const GAME_CONFIG = {
  WIDTH: 1120,
  HEIGHT: 630,
  WORLD_WIDTH: 2400,
  FLOOR_Y: 550,
  TICK_RATE: 60
};

// Platformer feel targets (snappy Celeste-inspired samurai agility)
const PLAYER_TUNING = {
  MOVE_SPEED: 310,
  GROUND_ACCEL: 2600,
  AIR_ACCEL: 1750,
  JUMP_VELOCITY: -580,
  GRAVITY_RISE: 1450,
  GRAVITY_FALL: 2550,      // 1.76x rise gravity for crisp landings
  TERMINAL_FALL: 820,
  TAP_HOP_CUT: 0.48,       // variable jump height multiplier on release
  COYOTE_TICKS: 6,         // ~100ms grace after walking off a ledge
  BUFFER_TICKS: 8,         // ~133ms jump input buffer before landing
  DASH_SPEED: 740,
  DASH_DURATION_MS: 165,
  DASH_COOLDOWN_MS: 520,
  PARRY_WINDOW_MS: 240,
  PARRY_COOLDOWN_MS: 420,
  ATTACK_COOLDOWN_MS: 230,
  MAX_HP: 5,
  MAX_KUNAI: 3
};

// Game-feel juice tiers (game-feel skill)
const JUICE_TIERS = {
  small:  { trauma: 0.14, hitStopMs: 0,   particles: 4 },
  medium: { trauma: 0.36, hitStopMs: 45,  particles: 10 },
  parry:  { trauma: 0.58, hitStopMs: 95,  particles: 22 },
  large:  { trauma: 0.85, hitStopMs: 120, particles: 30 }
};

const ENEMY_TYPES = {
  spearman: {
    name: 'Ashigaru Spearman',
    hp: 2,
    speed: 115,
    damage: 1,
    score: 120,
    attackRange: 88,
    windupMs: 420,
    recoverMs: 700
  },
  ronin: {
    name: 'Shadow Ronin',
    hp: 3,
    speed: 155,
    damage: 1,
    score: 220,
    attackRange: 74,
    windupMs: 340,
    recoverMs: 560
  },
  archer: {
    name: 'Kyudo Archer',
    hp: 2,
    speed: 85,
    damage: 1,
    score: 160,
    attackRange: 440,
    windupMs: 560,
    recoverMs: 1300
  },
  boss: {
    name: 'General Kurogane',
    hp: 12,
    speed: 175,
    damage: 1,
    score: 1000,
    attackRange: 105,
    windupMs: 440,
    recoverMs: 650
  }
};

const WAVES = [
  {
    title: 'ACT I — BAMBOO OUTSKIRTS',
    subtitle: 'Defeat the Ashigaru Patrol',
    spawns: [
      { type: 'spearman', x: 780, y: 490 },
      { type: 'spearman', x: 1180, y: 490 },
      { type: 'archer', x: 1560, y: 340 }
    ]
  },
  {
    title: 'ACT II — TORII COURTYARD',
    subtitle: 'Parry the Ronin & Kyudo Arrows',
    spawns: [
      { type: 'ronin', x: 640, y: 490 },
      { type: 'spearman', x: 1020, y: 490 },
      { type: 'archer', x: 1420, y: 340 },
      { type: 'ronin', x: 1840, y: 490 }
    ]
  },
  {
    title: 'ACT III — GENERAL KUROGANE',
    subtitle: 'Duel the Demon General of the Gate',
    spawns: [
      { type: 'boss', x: 1520, y: 460 },
      { type: 'archer', x: 1960, y: 340 }
    ]
  }
];
