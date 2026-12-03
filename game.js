/* ============ 1. RNG ============ */
const RNG = (() => {
  let seed = Math.floor(Math.random() * 2147483647);
  let state = seed;
  function next() { state = (state * 1103515245 + 12345) & 0x7fffffff; return state / 0x7fffffff; }
  function int(a, b) { return Math.floor(next() * (b - a + 1)) + a; }
  function pick(arr) { return arr[Math.floor(next() * arr.length)]; }
  function chance(p) { return next() < p; }
  function reseed(s) { seed = s; state = s; }
  // Deterministic RNG cho shop inventory (seed = floor number)
  function seededNext(s) {
    let x = s;
    x = (x * 1103515245 + 12345) & 0x7fffffff;
    return x / 0x7fffffff;
  }
  return { next, int, pick, chance, reseed, getSeed: () => seed, seededNext };
})();

/* ============ 2. DATA ============ */
const Data = (() => {
  const ELEMENTS = {
    none:      { name: 'Vật lý',    icon: '⚔️', color: '#aab' },
    fire:      { name: 'Lửa',       icon: '🔥', color: '#ff8844' },
    ice:       { name: 'Băng',      icon: '❄️', color: '#66ddff' },
    lightning: { name: 'Điện',      icon: '⚡', color: '#ffdd44' },
    holy:      { name: 'Thánh',     icon: '✨', color: '#ffeedd' },
    poison:    { name: 'Độc',       icon: '☠️', color: '#88ee55' },
  };
  const ELEM_ITEMS = {
    fire_arrow:  { name: 'Fire Arrow',  icon: '🏹', element: 'fire',      power: 80,  price: 45,
                   desc: 'Gây 80 dmg lửa. ×2.5 nếu địch yếu lửa' },
    fireball:    { name: 'Fireball',    icon: '🔥', element: 'fire',      power: 150, price: 90,
                   desc: 'Gây 150 dmg lửa. ×2.5 nếu địch yếu lửa' },
    ice_shard:   { name: 'Ice Shard',   icon: '🧊', element: 'ice',       power: 80,  price: 45,
                   desc: 'Gây 80 dmg băng. ×2.5 nếu địch yếu băng' },
    blizzard:    { name: 'Blizzard',    icon: '❄️', element: 'ice',       power: 150, price: 90,
                   desc: 'Gây 150 dmg băng. ×2.5 nếu địch yếu băng' },
    thunder:     { name: 'Thunder',     icon: '⚡', element: 'lightning', power: 80,  price: 45,
                   desc: 'Gây 80 dmg điện. ×2.5 nếu địch yếu điện' },
    holy_water:  { name: 'Holy Water',  icon: '💧', element: 'holy',      power: 100, price: 60,
                   desc: 'Gây 100 dmg thánh. ×2.5 nếu địch yếu thánh' },
    poison_vial: { name: 'Poison Vial', icon: '🧴', element: 'poison',    power: 70,  price: 40,
                   desc: 'Gây 70 dmg độc. ×2.5 nếu địch yếu độc' },
  };
  const SKILLS = {
    focus:   { name: 'Focus',      mp: 0,  target: 'self'  },
    guard:   { name: 'Guard',      mp: 0,  target: 'self'  },
    cure:    { name: 'Cure',       mp: 6,  target: 'ally',  power: 60 },
    cura:    { name: 'Cura',       mp: 16, target: 'ally',  power: 200 },
    protect: { name: 'Protect',    mp: 10, target: 'ally'  },
    raise:   { name: 'Raise',      mp: 25, target: 'dead'  },
    steal:   { name: 'Steal',      mp: 0,  target: 'enemy' },
    rapid:   { name: 'Rapid Fire', mp: 8,  target: 'enemy' },
  };
  const ITEMS = {
    potion:  { name: 'Potion',       icon: '🧪', target: 'ally', desc: 'Hồi 120 HP',      price: 30 },
    ether:   { name: 'Ether',        icon: '✨', target: 'ally', desc: 'Hồi 30 MP',       price: 60 },
    phoenix: { name: 'Phoenix Down', icon: '🪶', target: 'dead', desc: 'Hồi sinh 30% HP', price: 150 },
  };
  const WEAPONS = {
    iron_sword:  { name: 'Iron Sword',   icon: '🗡️', slot: 'weapon', atk: 6,  mag: 0,  price: 80,  jobs: ['Knight', 'Thief'], desc: '+6 ATK' },
    steel_sword: { name: 'Steel Sword',  icon: '⚔️', slot: 'weapon', atk: 14, mag: 0,  price: 220, jobs: ['Knight', 'Thief'], desc: '+14 ATK' },
    flame_blade: { name: 'Flame Blade',  icon: '🔥', slot: 'weapon', atk: 26, mag: 4,  price: 550, jobs: ['Knight', 'Thief'], desc: '+26 ATK, +4 MAG' },
    oak_staff:   { name: 'Oak Staff',    icon: '🪄', slot: 'weapon', atk: 0,  mag: 8,  price: 90,  jobs: ['White Mage'],      desc: '+8 MAG' },
    holy_rod:    { name: 'Holy Rod',     icon: '🌟', slot: 'weapon', atk: 0,  mag: 18, price: 260, jobs: ['White Mage'],      desc: '+18 MAG' },
    sage_staff:  { name: 'Sage Staff',   icon: '🔮', slot: 'weapon', atk: 4,  mag: 30, price: 620, jobs: ['White Mage'],      desc: '+30 MAG, +4 ATK' },
  };
  const ARMORS = {
    leather:  { name: 'Leather Vest', icon: '🥋', slot: 'armor', def: 4,  spr: 2,  price: 60,  jobs: ['Knight', 'Thief', 'White Mage'], desc: '+4 DEF, +2 SPR' },
    chain:    { name: 'Chain Mail',   icon: '🛡️', slot: 'armor', def: 10, spr: 4,  price: 180, jobs: ['Knight'], desc: '+10 DEF, +4 SPR' },
    robe:     { name: 'Mage Robe',    icon: '👘', slot: 'armor', def: 3,  spr: 12, price: 160, jobs: ['White Mage'], desc: '+3 DEF, +12 SPR' },
    plate:    { name: 'Plate Armor',  icon: '⚜️', slot: 'armor', def: 22, spr: 8,  price: 480, jobs: ['Knight'], desc: '+22 DEF, +8 SPR' },
    shadow:   { name: 'Shadow Cloak', icon: '🌑', slot: 'armor', def: 8,  spr: 6,  price: 240, jobs: ['Thief'], desc: '+8 DEF, +6 SPR' },
    holy_robe:{ name: 'Holy Robe',    icon: '☀️', slot: 'armor', def: 8,  spr: 24, price: 520, jobs: ['White Mage'], desc: '+8 DEF, +24 SPR' },
  };
  const PARTY_TPL = [
    { id: 'alden', name: 'Alden', job: 'Knight',     sprite: '🗡️', maxHp: 220, maxMp: 0,
      atk: 34, def: 22, mag: 4,  spr: 12, spd: 22, skills: ['focus', 'guard'], equip: { weapon: null, armor: null } },
    { id: 'mira', name: 'Mira', job: 'White Mage', sprite: '✨', maxHp: 150, maxMp: 70,
      atk: 18, def: 14, mag: 36, spr: 26, spd: 18, skills: ['cure', 'cura', 'protect', 'raise'], equip: { weapon: null, armor: null } },
    { id: 'neris', name: 'Neris', job: 'Thief',      sprite: '🏹', maxHp: 180, maxMp: 30,
      atk: 29, def: 16, mag: 10, spr: 14, spd: 30, skills: ['steal', 'rapid'], equip: { weapon: null, armor: null } },
  ];
  const ENEMY_CLASSES = {
    goblin: { name: 'Goblin', weaknessElement: 'fire' },
    armored: { name: 'Giáp nặng', weaknessElement: 'ice' },
    shadow: { name: 'Bóng tối', weaknessElement: 'holy' },
    undead: { name: 'Bất tử', weaknessElement: 'holy' },
    beast: { name: 'Thú', weaknessElement: 'lightning' },
    ooze: { name: 'Chất nhờn', weaknessElement: 'fire' },
    brute: { name: 'Khổng lồ', weaknessElement: 'ice' },
    demon: { name: 'Ác quỷ', weaknessElement: 'holy' },
  };
  const ENEMY_BASE = [
    { id: 'goblin',       name: 'Goblin',        enemyClass: 'goblin',  sprite: '👺', size: 1,    hp: 90,  atk: 20, def: 8,  spd: 14, ai: 'basic',
      weakness: { parts: ['head'], hint: 'Đầu Goblin mỏng manh' } },
    { id: 'goblin_king',  name: 'Goblin King',   enemyClass: 'armored', sprite: '👑', size: 1.7,  hp: 360, atk: 32, def: 16, spd: 15, ai: 'king',
      weakness: { parts: ['torso'], hint: 'Giáp vua làm từ băng cứng' } },
    { id: 'black_goblin', name: 'Black Goblin',  enemyClass: 'shadow',  sprite: '👹', size: 1.15, hp: 150, atk: 26, def: 12, spd: 19, ai: 'black',
      weakness: { parts: ['head', 'torso'], hint: 'Sinh vật bóng tối' },
      resistance: { element: 'poison' } },
    { id: 'skeleton',     name: 'Skeleton',      enemyClass: 'undead',  sprite: '💀', size: 1,    hp: 130, atk: 24, def: 14, spd: 16, ai: 'basic',
      weakness: { parts: ['torso'], hint: 'Xương khô sợ ánh sáng thánh' },
      resistance: { element: 'poison' },
      immuneParts: ['head'] },
    { id: 'bat',          name: 'Cave Bat',      enemyClass: 'beast',   sprite: '🦇', size: 0.8,  hp: 60,  atk: 18, def: 4,  spd: 26, ai: 'basic',
      weakness: { parts: ['legs'], hint: 'Cánh mỏng, sợ điện' } },
    { id: 'slime',        name: 'Ooze',          enemyClass: 'ooze',    sprite: '🟢', size: 1,    hp: 200, atk: 16, def: 20, spd: 8, ai: 'basic',
      weakness: { parts: ['torso'], hint: 'Lõi dễ cháy' },
      immuneParts: ['head'],
      resistance: { element: 'poison' } },
    { id: 'ghost',        name: 'Wraith',        enemyClass: 'undead',  sprite: '👻', size: 1.1,  hp: 120, atk: 22, def: 6,  spd: 21, ai: 'black',
      weakness: { parts: ['head'], hint: 'Linh hồn yếu ở đầu' },
      resistance: { element: 'poison' } },
    { id: 'ogre',         name: 'Ogre',          enemyClass: 'brute',   sprite: '👹', size: 1.5,  hp: 340, atk: 34, def: 18, spd: 10, ai: 'king',
      weakness: { parts: ['legs'], hint: 'Chân Ogre yếu, sợ băng' } },
    { id: 'imp',          name: 'Imp',           enemyClass: 'demon',   sprite: '😈', size: 0.9,  hp: 100, atk: 22, def: 10, spd: 24, ai: 'black',
      weakness: { parts: ['head'], hint: 'Ác quỷ nhỏ sợ thánh' },
      resistance: { element: 'fire' } },
    { id: 'lich',         name: 'Lich',          enemyClass: 'undead',  sprite: '🧙', size: 1.2,  hp: 260, atk: 30, def: 12, spd: 20, ai: 'king',
      weakness: { parts: ['arms', 'torso'], hint: 'Pháp sư xương, tay là nguồn phép' },
      resistance: { element: 'ice' } },
  ];
  return { ELEMENTS, ELEM_ITEMS, SKILLS, ITEMS, WEAPONS, ARMORS, PARTY_TPL, ENEMY_CLASSES, ENEMY_BASE };
})();

/* ============ 3. EQUIPMENT ============ */
const Equipment = (() => {
  function statsOf(unit) {
    let atk = unit.atk, def = unit.def, mag = unit.mag, spr = unit.spr;
    if (unit.equip) {
      for (const slot of ['weapon', 'armor']) {
        const key = unit.equip[slot];
        if (!key) continue;
        const item = Data.WEAPONS[key] || Data.ARMORS[key];
        if (!item) continue;
        atk += item.atk || 0;
        def += item.def || 0;
        mag += item.mag || 0;
        spr += item.spr || 0;
      }
    }
    return { atk, def, mag, spr };
  }
  function canEquip(unit, item) {
    if (!item.jobs) return true;
    return item.jobs.includes(unit.job);
  }
  function equip(unit, key) {
    const item = Data.WEAPONS[key] || Data.ARMORS[key];
    if (!item) return { ok: false };
    if (!canEquip(unit, item)) return { ok: false };
    unit.equip[item.slot] = key;
    return { ok: true };
  }
  return { statsOf, canEquip, equip };
})();

/* ============ 4. COMBAT ============ */
const Combat = (() => {
  function calcPhysicalDamage(attacker, target, mult = 1) {
    const aStats = Equipment.statsOf(attacker);
    const tStats = Equipment.statsOf(target);
    let base = aStats.atk * 2.4 - tStats.def * 1.6;
    base = Math.max(1, base);
    let dmg = base * mult * (0.9 + RNG.next() * 0.2);
    if (target.guarding) dmg *= 0.5;
    if (target.protect > 0) dmg *= 0.7;
    return Math.max(1, Math.round(dmg));
  }
  function calcElementalDamage(item, target) {
    let mult = 1.0, note = '';
    if (target.weakness && target.weakness.element === item.element) { mult = 2.5; note = ' ⚡ ĐIỂM YẾU!'; }
    else if (target.resistance && target.resistance.element === item.element) { mult = 0.5; note = ' 🛡️ Kháng cự'; }
    return { dmg: Math.round(item.power * mult * (0.9 + RNG.next() * 0.2)), mult, note };
  }
  function resolveAttack(actor, enemy, partKey) {
    const part = enemy.parts[partKey];
    if (!part) return { hit: false, log: 'invalid part' };
    if (RNG.next() > part.hit) {
      return { hit: false, log: `${actor.name} đánh trượt ${part.name} của ${enemy.name}!` };
    }
    let mult = part.dmgMult, focusNote = '', weakNote = '';
    if (actor.focus > 0) { mult *= 2.5; actor.focus = 0; focusNote = ' [Focus]'; }
    if (enemy.weakness && enemy.weakness.parts && enemy.weakness.parts.includes(partKey)) {
      mult *= 1.4; weakNote = ' ⚡ Điểm yếu!';
    }
    const dmg = calcPhysicalDamage(actor, enemy, mult);
    const oldHp = part.hp;
    const newHp = Math.max(0, oldHp - dmg);
    const destroyed = newHp === 0 && oldHp > 0;
    let debuff = null;
    if (destroyed && part.debuff) debuff = { type: part.debuff, factor: part.debuff === 'atk' ? 0.5 : 0.4 };
    const killed = destroyed && part.kill;
    return {
      hit: true, dmg, oldHp, newHp, destroyed, debuff, killed, focusNote, weakNote,
      log: `${actor.name} đánh ${part.name} của ${enemy.name}! ${dmg} sát thương.${focusNote}${weakNote}`,
    };
  }
  function applyResult(enemy, partKey, result) {
    const part = enemy.parts[partKey];
    part.hp = result.newHp;
    if (result.debuff) {
      if (result.debuff.type === 'atk') enemy.atk = Math.floor(enemy.atk * result.debuff.factor);
      if (result.debuff.type === 'spd') enemy.spd = Math.floor(enemy.spd * result.debuff.factor);
    }
    if (result.killed || enemy.parts.head.hp <= 0 || enemy.parts.torso.hp <= 0) enemy.alive = false;
  }
  function enemyHp(e) { return Object.values(e.parts).reduce((s, p) => s + p.hp, 0); }
  function enemyMaxHp(e) { return Object.values(e.parts).reduce((s, p) => s + p.maxHp, 0); }
  function enemyHpPct(e) { return e.alive ? enemyHp(e) / enemyMaxHp(e) : 0; }
  return { calcPhysicalDamage, calcElementalDamage, resolveAttack, applyResult, enemyHp, enemyMaxHp, enemyHpPct };
})();

/* ============ 5. ENEMY FACTORY ============ */
const EnemyFactory = (() => {
  function makeUnit(cfg, uid) {
    const base = cfg.maxHp;
    const enemyClass = Data.ENEMY_CLASSES[cfg.enemyClass];
    if (!enemyClass) throw new Error(`Unknown enemy class: ${cfg.enemyClass}`);
    const parts = {
      head:  { name: 'Đầu',  maxHp: Math.round(base * 0.25), hp: Math.round(base * 0.25), hit: 0.45, dmgMult: 1.5, kill: true },
      torso: { name: 'Thân', maxHp: Math.round(base * 0.80), hp: Math.round(base * 0.80), hit: 1.00, dmgMult: 1.0, kill: true },
      arms:  { name: 'Tay',  maxHp: Math.round(base * 0.40), hp: Math.round(base * 0.40), hit: 0.72, dmgMult: 0.7, debuff: 'atk' },
      legs:  { name: 'Chân', maxHp: Math.round(base * 0.50), hp: Math.round(base * 0.50), hit: 0.78, dmgMult: 0.7, debuff: 'spd' },
    };
    if (cfg.immuneParts) {
      for (const p of cfg.immuneParts) {
        if (parts[p]) { parts[p].kill = false; parts[p].immune = true; parts[p].hit = 0; }
      }
    }
    return {
      uid, id: cfg.id, name: cfg.name, side: 'enemy',
      sprite: cfg.sprite, size: cfg.size || 1, parts,
      atk: cfg.atk, def: cfg.def, spd: cfg.spd, ai: cfg.ai || 'basic',
      enemyClass: cfg.enemyClass,
      weakness: cfg.weakness ? { ...cfg.weakness, element: enemyClass.weaknessElement } : null,
      resistance: cfg.resistance || null,
      alive: true, guarding: false, protect: 0,
    };
  }
  function scale(base, floor) {
    return {
      ...base,
      maxHp: Math.round(base.hp * (1 + (floor - 1) * 0.18)),
      atk:   Math.round(base.atk * (1 + (floor - 1) * 0.14)),
      def:   Math.round(base.def * (1 + (floor - 1) * 0.10)),
      spd:   Math.round(base.spd * (1 + (floor - 1) * 0.05)),
    };
  }
  function generate(floor, bossEncounter = false) {
    const isBoss = bossEncounter && floor % 5 === 0;
    if (isBoss) {
      const bossBase = RNG.pick(Data.ENEMY_BASE.filter(e => e.hp >= 200));
      const boss = scale(bossBase, floor + 2);
      boss.name = '💀 ' + boss.name + ' (BOSS)';
      boss.size = 1.9;
      const out = [boss];
      const addCount = RNG.int(1, 2);
      for (let i = 0; i < addCount; i++) {
        const b = RNG.pick(Data.ENEMY_BASE.filter(e => e.hp < 200));
        out.push(scale(b, floor));
      }
      return out;
    }
    const count = floor < 3 ? RNG.int(1, 2) : floor < 6 ? RNG.int(2, 3) : floor < 10 ? RNG.int(2, 3) : RNG.int(3, 4);
    const out = [];
    for (let i = 0; i < count; i++) {
      const base = RNG.pick(Data.ENEMY_BASE.filter(e => e.hp < 300 || floor >= 4));
      out.push(scale(base, floor));
    }
    return out;
  }
  return { makeUnit, scale, generate };
})();

/* ============ 6. SHOP INVENTORY (deterministic per floor) ============ */
const ShopInventory = (() => {
  // Sinh inventory cố định cho từng tầng — không đổi khi quay lại
  // Floor càng sâu, item càng xịn và càng đắt
  function generateForFloor(floor) {
    // Seed = floor * 99991 (deterministic)
    let seed = floor * 99991 + 12345;
    const next = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
    const int = (a, b) => Math.floor(next() * (b - a + 1)) + a;
    const pickUnique = (pool, count) => {
      const available = [...pool];
      const selected = [];
      for (let i = 0; i < Math.min(count, available.length); i++) {
        const index = int(i, available.length - 1);
        [available[i], available[index]] = [available[index], available[i]];
        selected.push(available[i]);
      }
      return selected;
    };

    const items = [];  // { key, type: 'consumable'|'elem'|'weapon'|'armor', priceMult }

    // Consumables unlock by tier.
    items.push({ key: 'potion', type: 'consumable', stock: 3 });
    if (floor >= 3) items.push({ key: 'ether', type: 'consumable', stock: 2 });
    if (floor >= 6) items.push({ key: 'phoenix', type: 'consumable', stock: 1 });

    // Elem items — số lượng scale theo tầng
    const elemPool = Object.keys(Data.ELEM_ITEMS).filter(k => {
      const it = Data.ELEM_ITEMS[k];
      if (k === 'blizzard' && floor < 6) return false;
      if (it.power >= 150 && k !== 'fireball' && floor < 3) return false;
      return true;
    });
    const elemCount = Math.min(elemPool.length, floor < 3 ? 3 : floor < 6 ? 4 : 5);
    for (const key of pickUnique(elemPool, elemCount)) {
      items.push({ key, type: 'elem', stock: int(1, 3) });
    }

    // Weapons — more choices as new tiers unlock.
    const weaponPool = Object.keys(Data.WEAPONS).filter(k => {
      const w = Data.WEAPONS[k];
      if (w.price >= 500 && floor < 6) return false;  // Flame Blade, Sage Staff chỉ từ tầng 6
      if (w.price >= 200 && floor < 3) return false;  // Steel Sword, Holy Rod từ tầng 3
      return true;
    });
    const weaponCount = Math.min(weaponPool.length, floor < 3 ? 2 : floor < 6 ? 3 : 4);
    for (const key of pickUnique(weaponPool, weaponCount)) {
      items.push({ key, type: 'weapon', stock: 1 });
    }

    // Armors — more choices as new tiers unlock.
    const armorPool = Object.keys(Data.ARMORS).filter(k => {
      const a = Data.ARMORS[k];
      if (a.price >= 450 && floor < 6) return false;
      if (a.price >= 180 && floor < 3) return false;
      return true;
    });
    const armorCount = Math.min(armorPool.length, floor < 3 ? 2 : floor < 6 ? 3 : 4);
    for (const key of pickUnique(armorPool, armorCount)) {
      items.push({ key, type: 'armor', stock: 1 });
    }

    return items;
  }

  // Giá thay đổi nhẹ theo tầng (tầng sâu đắt hơn 5%/tầng)
  function priceFor(key, type, floor) {
    let base = 0;
    if (type === 'consumable') base = Data.ITEMS[key].price;
    else if (type === 'elem') base = Data.ELEM_ITEMS[key].price;
    else if (type === 'weapon') base = Data.WEAPONS[key].price;
    else if (type === 'armor') base = Data.ARMORS[key].price;
    const mult = 1 + (floor - 1) * 0.05;
    return Math.round(base * mult);
  }

  return { generateForFloor, priceFor };
})();

/* ============ 7. DUNGEON GEN ============ */
const Dungeon = (() => {
  const W = 7, H = 5;
  const directions = [
    { dx: 0, dy: -1, side: 'top', opposite: 'bottom' },
    { dx: 1, dy: 0, side: 'right', opposite: 'left' },
    { dx: 0, dy: 1, side: 'bottom', opposite: 'top' },
    { dx: -1, dy: 0, side: 'left', opposite: 'right' },
  ];
  const wallSides = ['top', 'right', 'bottom', 'left'];
  const indexOf = (x, y) => y * W + x;
  const inBounds = (x, y) => x >= 0 && x < W && y >= 0 && y < H;
  function isWalkable(dungeon, pos) {
    if (!dungeon || !dungeon.cells || !pos ||
        !Number.isInteger(pos.x) || !Number.isInteger(pos.y) ||
        !inBounds(pos.x, pos.y)) return false;
    const cell = dungeon.cells[indexOf(pos.x, pos.y)];
    return Boolean(cell && cell.type === 'floor');
  }
  function openBetween(a, b) {
    const direction = directions.find(d => a.x + d.dx === b.x && a.y + d.dy === b.y);
    if (!direction) return;
    a.walls[direction.side] = false;
    b.walls[direction.opposite] = false;
  }
  function initializeMaze(dungeon) {
    for (const cell of dungeon.cells) {
      cell.type = 'floor';
      cell.walls = { top: true, right: true, bottom: true, left: true };
    }

    const startIndex = indexOf(dungeon.start.x, dungeon.start.y);
    const seen = new Set([startIndex]);
    const stack = [dungeon.cells[startIndex]];
    while (stack.length) {
      const current = stack[stack.length - 1];
      const options = directions
        .map(direction => ({
          direction,
          cell: inBounds(current.x + direction.dx, current.y + direction.dy)
            ? dungeon.cells[indexOf(current.x + direction.dx, current.y + direction.dy)]
            : null,
        }))
        .filter(option => option.cell && !seen.has(indexOf(option.cell.x, option.cell.y)));
      if (!options.length) {
        stack.pop();
        continue;
      }
      const next = RNG.pick(options);
      openBetween(current, next.cell);
      seen.add(indexOf(next.cell.x, next.cell.y));
      stack.push(next.cell);
    }

    const loopEdges = [];
    for (const cell of dungeon.cells) {
      if (cell.x < W - 1 && cell.walls.right) loopEdges.push({ cell, next: dungeon.cells[indexOf(cell.x + 1, cell.y)] });
      if (cell.y < H - 1 && cell.walls.bottom) loopEdges.push({ cell, next: dungeon.cells[indexOf(cell.x, cell.y + 1)] });
    }
    const loopCount = Math.round(W * H * 0.15);
    for (let i = 0; i < loopCount && loopEdges.length; i++) {
      const edge = loopEdges.splice(RNG.int(0, loopEdges.length - 1), 1)[0];
      openBetween(edge.cell, edge.next);
    }
  }
  function ensureConnectivity(dungeon) {
    if (!dungeon || !Array.isArray(dungeon.cells)) return false;
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const index = indexOf(x, y);
        if (!dungeon.cells[index]) {
          dungeon.cells[index] = { x, y, type: 'floor', visited: false, content: null, adj: [] };
        } else {
          dungeon.cells[index].x = x;
          dungeon.cells[index].y = y;
          dungeon.cells[index].type = 'floor';
        }
        if (!Array.isArray(dungeon.cells[index].adj)) dungeon.cells[index].adj = [];
      }
    }

    if (!dungeon.start || !Number.isInteger(dungeon.start.x) || !Number.isInteger(dungeon.start.y) ||
        dungeon.start.x < 0 || dungeon.start.x >= W || dungeon.start.y < 0 || dungeon.start.y >= H) {
      const firstFloor = dungeon.cells.find(cell => cell.type === 'floor');
      dungeon.start = firstFloor
        ? { x: firstFloor.x, y: firstFloor.y }
        : { x: Math.floor(W / 2), y: Math.floor(H / 2) };
    }
    dungeon.cells[indexOf(dungeon.start.x, dungeon.start.y)].type = 'floor';

    const hasMaze = dungeon.cells.every(cell => cell.walls &&
      wallSides.every(side => typeof cell.walls[side] === 'boolean'));
    if (!hasMaze) initializeMaze(dungeon);
    else {
      for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
          const cell = dungeon.cells[indexOf(x, y)];
          if (y === 0) cell.walls.top = true;
          if (x === W - 1) cell.walls.right = true;
          if (y === H - 1) cell.walls.bottom = true;
          if (x === 0) cell.walls.left = true;
          if (x < W - 1) {
            const neighbor = dungeon.cells[indexOf(x + 1, y)];
            cell.walls.right = neighbor.walls.left = cell.walls.right || neighbor.walls.left;
          }
          if (y < H - 1) {
            const neighbor = dungeon.cells[indexOf(x, y + 1)];
            cell.walls.bottom = neighbor.walls.top = cell.walls.bottom || neighbor.walls.top;
          }
        }
      }
    }

    const floodFill = () => {
      const queue = [dungeon.start];
      const connected = new Set([indexOf(dungeon.start.x, dungeon.start.y)]);
      for (let i = 0; i < queue.length; i++) {
        const current = queue[i];
        const currentCell = dungeon.cells[indexOf(current.x, current.y)];
        for (const direction of directions) {
          const x = current.x + direction.dx, y = current.y + direction.dy;
          if (!inBounds(x, y) || currentCell.walls[direction.side]) continue;
          const index = indexOf(x, y);
          if (!dungeon.cells[index].walls[direction.opposite] && !connected.has(index)) {
            connected.add(index);
            queue.push({ x, y });
          }
        }
      }
      return connected;
    };

    let connected = floodFill();
    while (true) {
      const isolated = dungeon.cells.find(cell => !connected.has(indexOf(cell.x, cell.y)));
      if (!isolated) break;
      const anchor = dungeon.cells
        .filter(cell => connected.has(indexOf(cell.x, cell.y)))
        .reduce((nearest, cell) => {
          const distance = Math.abs(cell.x - isolated.x) + Math.abs(cell.y - isolated.y);
          return distance < nearest.distance ? { cell, distance } : nearest;
        }, { cell: dungeon.cells[indexOf(dungeon.start.x, dungeon.start.y)], distance: Infinity }).cell;
      let x = isolated.x, y = isolated.y;
      while (x !== anchor.x) {
        const nextX = x + Math.sign(anchor.x - x);
        openBetween(dungeon.cells[indexOf(x, y)], dungeon.cells[indexOf(nextX, y)]);
        x = nextX;
      }
      while (y !== anchor.y) {
        const nextY = y + Math.sign(anchor.y - y);
        openBetween(dungeon.cells[indexOf(x, y)], dungeon.cells[indexOf(x, nextY)]);
        y = nextY;
      }
      connected = floodFill();
    }

    for (const cell of dungeon.cells) {
      cell.adj = [];
      for (const direction of directions) {
        const x = cell.x + direction.dx, y = cell.y + direction.dy;
        if (!inBounds(x, y) || cell.walls[direction.side]) continue;
        if (!dungeon.cells[indexOf(x, y)].walls[direction.opposite]) cell.adj.push({ x, y });
      }
    }
    return true;
  }
  function generate(floor) {
    const cells = [];
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        cells.push({
          x, y, type: 'floor', visited: false, content: null, adj: [],
          walls: { top: true, right: true, bottom: true, left: true },
        });
      }
    }
    const idx = (x, y) => y * W + x;
    const get = (x, y) => (x >= 0 && x < W && y >= 0 && y < H) ? cells[idx(x, y)] : null;

    // Start position: random nhưng không phải góc
    const start = { x: RNG.int(1, W - 2), y: RNG.int(1, H - 2) };
    initializeMaze({ cells, start });

    // Stairs down: random, but always at least four steps from the start.
    const stairCandidates = cells.filter(cell =>
      Math.abs(cell.x - start.x) + Math.abs(cell.y - start.y) >= 4);
    const stairs = RNG.pick(stairCandidates);

    const upCell = floor > 1
      ? RNG.pick(directions
        .map(direction => ({
          direction,
          cell: get(start.x + direction.dx, start.y + direction.dy),
        }))
        .filter(option => option.cell && !get(start.x, start.y).walls[option.direction.side])).cell
      : null;
    const floorCells = cells.filter(cell =>
      !(cell.x === start.x && cell.y === start.y) &&
      !(cell.x === stairs.x && cell.y === stairs.y) &&
      !(upCell && cell.x === upCell.x && cell.y === upCell.y));
    floorCells.sort(() => RNG.next() - 0.5);
    const shopCell = floorCells[0];
    const contentCells = floorCells.slice(1);
    const bossCell = floor % 5 === 0 ? contentCells[0] : null;
    const otherContentCells = bossCell ? contentCells.slice(1) : contentCells;

    const contents = [];
    const shopCount = 1;
    const monsterCount = Math.max(bossCell ? 1 : 0, Math.min(contentCells.length, 2 + Math.floor(floor / 2)));
    const regularMonsterCount = monsterCount - (bossCell ? 1 : 0);
    const lootCount = Math.max(0, Math.min(otherContentCells.length - regularMonsterCount, 1 + Math.floor(floor / 3)));
    const restCount = (floor % 3 === 0) ? 1 : 0;
    const treasureCount = RNG.chance(0.4) ? 1 : 0;
    const trapCount = floor >= 2 && RNG.chance(0.3) ? 1 : 0;

    for (let i = 0; i < regularMonsterCount; i++) contents.push('monster');
    for (let i = 0; i < lootCount; i++) contents.push('loot');
    for (let i = 0; i < restCount; i++) contents.push('rest');
    for (let i = 0; i < treasureCount; i++) contents.push('treasure');
    for (let i = 0; i < trapCount; i++) contents.push('trap');
    contents.sort(() => RNG.next() - 0.5);

    const mapData = cells.map(c => ({ ...c, walls: { ...c.walls } }));
    for (let i = 0; i < otherContentCells.length; i++) {
      const cell = otherContentCells[i];
      if (i < contents.length) mapData[idx(cell.x, cell.y)].content = contents[i];
    }
    if (shopCount && shopCell) mapData[idx(shopCell.x, shopCell.y)].content = 'shop';
    if (bossCell) mapData[idx(bossCell.x, bossCell.y)].content = 'boss';
    mapData[idx(stairs.x, stairs.y)].content = 'stairs-down';
    mapData[idx(stairs.x, stairs.y)].type = 'floor';
    mapData[idx(start.x, start.y)].content = 'start';
    mapData[idx(start.x, start.y)].type = 'floor';
    mapData[idx(start.x, start.y)].visited = true;

    if (upCell) {
      mapData[idx(upCell.x, upCell.y)].content = 'stairs-up';
    }

    const dungeon = { cells: mapData, start, stairs, floor, bossPlaced: Boolean(bossCell) };
    ensureConnectivity(dungeon);
    return dungeon;
  }
  function canMoveTo(dungeon, pos, x, y) {
    if (!isWalkable(dungeon, pos) || !Number.isInteger(x) || !Number.isInteger(y) ||
        !inBounds(x, y)) return false;
    const target = dungeon.cells[indexOf(x, y)];
    if (!target || target.type !== 'floor') return false;
    const direction = directions.find(d => pos.x + d.dx === x && pos.y + d.dy === y);
    if (!direction) return false;
    const current = dungeon.cells[indexOf(pos.x, pos.y)];
    return !current.walls[direction.side] && !target.walls[direction.opposite];
  }
  return { generate, canMoveTo, ensureConnectivity, isWalkable, W, H };
})();

/* ============ 8. SOUND ============ */
const Sound = (() => {
  let ctx = null, enabled = true;
  function ensure() {
    if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return false; } }
    if (ctx.state === 'suspended') ctx.resume();
    return true;
  }
  function tone(freq, dur, type = 'square', vol = 0.12, delay = 0) {
    if (!enabled || !ensure()) return;
    const t = ctx.currentTime + delay;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(ctx.destination);
    o.start(t); o.stop(t + dur);
  }
  function sweep(from, to, dur, type = 'sawtooth', vol = 0.18) {
    if (!enabled || !ensure()) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(from, t);
    o.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(ctx.destination);
    o.start(t); o.stop(t + dur);
  }
  function noise(dur, cutoff = 1200, vol = 0.25) {
    if (!enabled || !ensure()) return;
    const t = ctx.currentTime;
    const len = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource(); src.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = cutoff;
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f).connect(g).connect(ctx.destination);
    src.start(t);
  }
  function arp(freqs, dur = 0.15, type = 'triangle', vol = 0.14) { freqs.forEach((f, i) => tone(f, dur, type, vol, i * dur * 0.8)); }
  return {
    ensure,
    get enabled() { return enabled; }, set enabled(v) { enabled = v; },
    select() { tone(660, 0.05, 'square', 0.07); },
    confirm() { tone(880, 0.06, 'square', 0.09); tone(1320, 0.07, 'square', 0.07, 0.05); },
    cancel() { tone(380, 0.08, 'square', 0.08); },
    hit() { noise(0.13, 900, 0.28); tone(150, 0.09, 'square', 0.18); },
    crit() { noise(0.22, 2200, 0.32); sweep(360, 80, 0.28, 'sawtooth', 0.22); },
    miss() { noise(0.14, 3000, 0.08); },
    heal() { arp([523, 659, 784, 1047], 0.13, 'sine', 0.11); },
    buff() { arp([392, 523, 784], 0.12, 'triangle', 0.12); },
    death() { sweep(420, 60, 0.6, 'sawtooth', 0.2); },
    victory() { arp([523, 659, 784, 1047, 1319], 0.2, 'triangle', 0.15); },
    defeat() { [400, 320, 240, 160].forEach((f, i) => tone(f, 0.35, 'triangle', 0.15, i * 0.22)); },
    turn() { tone(523, 0.05, 'sine', 0.08); },
    enemyTurn() { tone(330, 0.07, 'square', 0.07); },
    step() { tone(440, 0.05, 'square', 0.08); tone(330, 0.06, 'square', 0.06, 0.04); },
    stairsDown() { arp([880, 659, 523, 392], 0.18, 'triangle', 0.13); },
    stairsUp() { arp([392, 523, 659, 880], 0.18, 'triangle', 0.13); },
    loot() { arp([659, 880, 1047], 0.12, 'sine', 0.13); },
    save() { arp([523, 784, 1047], 0.14, 'sine', 0.12); },
    rest() { arp([392, 523, 659, 784, 1047], 0.2, 'sine', 0.11); },
    shop() { arp([523, 659, 784], 0.12, 'triangle', 0.12); },
    buy() { arp([784, 1047, 1319], 0.12, 'sine', 0.13); },
    flee() { sweep(600, 200, 0.3, 'triangle', 0.15); },
    fleeSuccess() { arp([523, 659], 0.15, 'sine', 0.12); },
    fleeFail() { sweep(300, 150, 0.35, 'sawtooth', 0.15); },
    elemHit() { sweep(800, 200, 0.25, 'sawtooth', 0.22); arp([880, 1320], 0.15, 'square', 0.12); },
  };
})();
document.addEventListener('pointerdown', () => Sound.ensure(), { once: true });

/* ============ 9. STATE ============ */
const SAVE_KEY = 'old_hunter_dungeon_v1_2';
let G = null;
let B = null;
const $ = s => document.querySelector(s);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const LEVEL_GROWTH = {
  Knight: { hp: 24, mp: 0, atk: 3, def: 2, mag: 0, spr: 1, spd: 1 },
  'White Mage': { hp: 14, mp: 10, atk: 1, def: 1, mag: 3, spr: 2, spd: 1 },
  Thief: { hp: 18, mp: 4, atk: 3, def: 1, mag: 1, spr: 1, spd: 2 },
};

function expToNextLevel(level) { return level * 100; }

function ensurePartyProgression(party) {
  if (!Array.isArray(party)) return;
  for (const member of party) {
    member.level = Number.isInteger(member.level) && member.level > 0 ? member.level : 1;
    member.exp = Number.isFinite(member.exp) && member.exp >= 0 ? Math.floor(member.exp) : 0;
  }
}

function awardBattleExperience(enemies) {
  const experience = enemies.reduce((total, enemy) =>
    total + Math.round(20 + G.floor * 12 + Combat.enemyMaxHp(enemy) * 0.08), 0);
  const levelUps = [];
  for (const member of G.party) {
    member.exp += experience;
    while (member.exp >= expToNextLevel(member.level)) {
      member.exp -= expToNextLevel(member.level);
      member.level++;
      const growth = LEVEL_GROWTH[member.job];
      if (!growth) throw new Error(`Unknown party job: ${member.job}`);
      member.maxHp += growth.hp;
      member.maxMp += growth.mp;
      member.atk += growth.atk;
      member.def += growth.def;
      member.mag += growth.mag;
      member.spr += growth.spr;
      member.spd += growth.spd;
      if (member.alive) {
        member.hp = Math.min(member.maxHp, member.hp + growth.hp);
        member.mp = Math.min(member.maxMp, member.mp + growth.mp);
      }
      levelUps.push({ name: member.name, level: member.level, hp: growth.hp });
    }
  }
  return { experience, levelUps };
}

function dLog(msg, cls = '') {
  G.log.push({ msg, cls });
  if (G.log.length > 20) G.log.shift();
  UI.renderDungeonLog();
}

function newGame() {
  G = {
    floor: 1, gold: 100,
    items: { potion: 5, ether: 2, phoenix: 1 },
    elemItems: {},
    party: Data.PARTY_TPL.map(p => ({
      ...p, hp: p.maxHp, mp: p.maxMp, alive: true,
      level: 1, exp: 0,
      guarding: false, focus: 0, protect: 0,
      equip: { weapon: null, armor: null },
    })),
    dungeon: null, position: null, discovered: [], log: [],
    totalKills: 0, deepestFloor: 1,
    seenEnemies: {},
    // Shop state: floor → { purchases: {key: count}, inventory: [{key, type, stock}] }
    shops: {},
    floors: {},
    // Kỷ niệm: đã ghé shop tầng nào
    visitedShops: {},
  };
  G.dungeon = Dungeon.generate(1);
  G.position = { ...G.dungeon.start };
  G.discovered = [G.dungeon.start.y * Dungeon.W + G.dungeon.start.x];
  // Gen shop cho tầng 1
  initShop(1);
  saveCurrentFloor();
  UI.switchScene('dungeon');
  UI.renderDungeon();
  Dialogue.map('start');
}

function initShop(floor) {
  const inventory = ShopInventory.generateForFloor(floor);
  const shop = G.shops[floor];
  if (shop) {
    const existingKeys = new Set(shop.inventory.map(item => item.key));
    for (const item of inventory) {
      if (!existingKeys.has(item.key)) {
        shop.inventory.push(item);
        existingKeys.add(item.key);
      }
    }
    return;
  }
  G.shops[floor] = {
    inventory,
    purchases: {},
  };
}

function generateFloor(floor, entry = 'down') {
  initShop(floor);
  const savedFloor = G.floors && G.floors[floor];
  if (savedFloor) {
    G.dungeon = savedFloor.dungeon;
    ensureBossCell(G.dungeon);
    Dungeon.ensureConnectivity(G.dungeon);
    const savedPosition = entry === 'up' && savedFloor.position
      ? savedFloor.position
      : G.dungeon.start;
    G.position = Dungeon.isWalkable(G.dungeon, savedPosition)
      ? { ...savedPosition }
      : { ...G.dungeon.start };
    G.discovered = Array.isArray(savedFloor.discovered)
      ? [...savedFloor.discovered]
      : [G.dungeon.start.y * Dungeon.W + G.dungeon.start.x];
    const currentIndex = G.position.y * Dungeon.W + G.position.x;
    if (!G.discovered.includes(currentIndex)) G.discovered.push(currentIndex);
    return;
  }

  G.dungeon = Dungeon.generate(floor);
  ensureBossCell(G.dungeon);
  G.position = { ...G.dungeon.start };
  G.discovered = [G.dungeon.start.y * Dungeon.W + G.dungeon.start.x];
  const upCell = G.dungeon.cells.find(cell => cell.content === 'stairs-up');
  if (upCell) G.discovered.push(upCell.y * Dungeon.W + upCell.x);
  saveCurrentFloor();
}

function ensureBossCell(dungeon) {
  if (!dungeon || dungeon.floor % 5 !== 0 || dungeon.bossPlaced) return;
  const existingBoss = dungeon.cells.find(cell => cell.content === 'boss');
  if (existingBoss) {
    dungeon.bossPlaced = true;
    return;
  }
  const candidate = dungeon.cells.find(cell => cell.content === 'monster');
  if (candidate) candidate.content = 'boss';
  dungeon.bossPlaced = true;
}

function saveCurrentFloor() {
  if (!G || !G.dungeon || !G.position) return;
  if (!G.floors) G.floors = {};
  G.floors[G.floor] = {
    dungeon: G.dungeon,
    position: { ...G.position },
    discovered: [...(G.discovered || [])],
  };
}

function saveGame() {
  try {
    saveCurrentFloor();
    localStorage.setItem(SAVE_KEY, JSON.stringify(G));
    Sound.save();
    dLog('💾 Đã lưu game!', 'highlight');
  } catch (e) { dLog('❌ Lưu thất bại: ' + e.message, 'danger'); }
}

function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return false;
    G = JSON.parse(raw);
    if (!G.dungeon) return false;
    ensurePartyProgression(G.party);
    if (!G.elemItems) G.elemItems = {};
    if (!G.seenEnemies) G.seenEnemies = {};
    if (!G.shops) G.shops = {};
    if (!G.visitedShops) G.visitedShops = {};
    if (!G.floors) G.floors = {};
    ensureBossCell(G.dungeon);
    Dungeon.ensureConnectivity(G.dungeon);
    for (const state of Object.values(G.floors)) {
      if (state && state.dungeon) {
        ensureBossCell(state.dungeon);
        Dungeon.ensureConnectivity(state.dungeon);
      }
    }
    if (!Dungeon.isWalkable(G.dungeon, G.position)) G.position = { ...G.dungeon.start };
    if (!Array.isArray(G.discovered)) G.discovered = [];
    const currentIndex = G.position.y * Dungeon.W + G.position.x;
    if (!G.discovered.includes(currentIndex)) G.discovered.push(currentIndex);
    initShop(G.floor);
    saveCurrentFloor();
    UI.switchScene('dungeon');
    UI.renderDungeon();
    dLog('📂 Đã tải save. Tầng ' + G.floor + ', sâu nhất ' + G.deepestFloor, 'highlight');
    return true;
  } catch (e) { return false; }
}

/* ============ 10. UI ============ */
const UI = (() => {
  function findUnit(uid) {
    if (!B) return null;
    return [...B.party, ...B.enemies].find(u => u.uid === uid);
  }
  function switchScene(name) {
    document.querySelectorAll('.scene').forEach(s => s.classList.remove('active'));
    $('#scene-' + name).classList.add('active');
  }

  function renderDungeon() {
    if (!G) return;
    $('#dFloor').textContent = G.floor;
    $('#dGold').textContent = G.gold;
    $('#dPotion').textContent = G.items.potion;
    $('#dEther').textContent = G.items.ether;
    $('#dPhoenix').textContent = G.items.phoenix;
    $('#dPartyStatus').innerHTML = G.party.map(p => {
      const st = Equipment.statsOf(p);
      const hpPct = p.alive ? (p.hp / p.maxHp * 100) : 0;
      const col = !p.alive ? '#666' : hpPct < 30 ? '#ff6b6b' : hpPct < 60 ? '#ffd84d' : '#5ceb9a';
      const wKey = p.equip.weapon, aKey = p.equip.armor;
      const w = wKey ? Data.WEAPONS[wKey].icon : '—';
      const a = aKey ? Data.ARMORS[aKey].icon : '—';
      return `<div class="inv-item" data-dialogue-id="${p.id}" style="border-color:${col}" title="EXP ${p.exp}/${expToNextLevel(p.level)} · ATK ${st.atk} / DEF ${st.def} / MAG ${st.mag}">
        <span class="party-avatar ${p.id}" aria-hidden="true">${p.sprite}</span>
        <span class="party-card-details">
          <span>${p.name} Lv${p.level} <b style="color:${col}">${p.alive ? p.hp : 'KO'}</b></span>
          <span class="party-card-equipment">⚔️ ${w} · 🛡️ ${a}</span>
        </span>
        <span class="character-dialogue ${p.id} hidden" role="status">
          <strong class="dialogue-speaker"></strong>
          <span class="dialogue-line"></span>
        </span>
      </div>`;
    }).join(' ');
    renderElemInventory();
    renderMap();
    renderDungeonLog();
    Dialogue.renderMap();
  }

  function renderElemInventory() {
    const el = $('#elemList');
    const items = Object.keys(Data.ELEM_ITEMS).filter(k => (G.elemItems[k] || 0) > 0);
    if (!items.length) {
      el.innerHTML = '<span class="elem-badge none">Chưa có item khắc chế</span>';
      return;
    }
    el.innerHTML = items.map(k => {
      const it = Data.ELEM_ITEMS[k];
      const elem = Data.ELEMENTS[it.element];
      return `<span class="elem-badge ${it.element}" title="${it.desc}">${elem.icon} ${it.name} ×${G.elemItems[k]}</span>`;
    }).join('');
  }

  function renderDungeonLog() {
    const el = $('#dungeon-log');
    if (!el || !G) return;
    el.innerHTML = G.log.map(l => `<div class="dlog-line ${l.cls}">${l.msg}</div>`).join('');
    el.scrollTop = el.scrollHeight;
  }

  function contentIcon(c) {
    switch (c) {
      case 'stairs-down': return '🪜';
      case 'stairs-up': return '🔺';
      case 'boss': return '💀';
      case 'monster': return '👹';
      case 'loot': return '💰';
      case 'treasure': return '💎';
      case 'rest': return '🏕️';
      case 'trap': return '⚠️';
      case 'shop': return '🏪';
      case 'start': return '🏁';
      default: return '';
    }
  }

  function renderMap() {
    const el = $('#map');
    el.innerHTML = '';
    const W = Dungeon.W, H = Dungeon.H;
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const cell = G.dungeon.cells[y * W + x];
        const div = document.createElement('div');
        div.className = 'cell';
        const walls = cell.walls || { top: true, right: true, bottom: true, left: true };
        if (walls.top) div.classList.add('wall-top');
        if (walls.left) div.classList.add('wall-left');
        if (y === H - 1 && walls.bottom) div.classList.add('wall-bottom');
        if (x === W - 1 && walls.right) div.classList.add('wall-right');
        const isCurrent = G.position.x === x && G.position.y === y;
        const isAdjacent = Dungeon.canMoveTo(G.dungeon, G.position, x, y);
        const isDiscovered = G.discovered.includes(y * W + x);
        if (!isDiscovered && !isCurrent) div.classList.add('fog');
        else {
          div.textContent = contentIcon(cell.content);
          if (!isCurrent) div.classList.add('visited');
          if (cell.content === 'stairs-down') div.classList.add('stairs-down');
          if (cell.content === 'stairs-up') div.classList.add('stairs-up');
          if (cell.content === 'boss') div.classList.add('boss');
          if (cell.content === 'rest') div.classList.add('rest');
          if (cell.content === 'loot' || cell.content === 'treasure') div.classList.add('loot');
          if (cell.content === 'shop') div.classList.add('shop');
          if (cell.content === 'trap') div.classList.add('trap');
        }
        if (isCurrent) {
          div.classList.add('current');
          div.textContent = '🧍';
          div.style.background = '#2a2340';
        }
        if (isAdjacent && !isCurrent) {
          div.classList.add('clickable', 'adjacent');
          div.title = 'Có thể di chuyển đến ô này';
          div.onclick = () => Flow.moveTo(x, y);
        }
        el.appendChild(div);
      }
    }
  }

  function renderBattle() {
    if (!B) return;
    renderTurnOrder();
    renderEnemies();
    renderParty();
    renderMenu();
    renderLog();
    Dialogue.renderBattle();
  }

  function renderTurnOrder() {
    const box = $('#turnorder');
    const items = [];
    if (B.currentActorId) {
      const cur = findUnit(B.currentActorId);
      if (cur) items.push({ u: cur, cur: true });
    }
    for (const u of B.queue) {
      if (u.alive && items.length < 8) items.push({ u, cur: false });
    }
    box.innerHTML = '<span class="to-label">LƯỢT</span>' +
      (items.length
        ? items.map(o => `<span class="to-chip ${o.cur ? 'cur' : ''} ${o.u.side}">${o.u.sprite}</span>`).join('')
        : '<span class="to-chip">—</span>');
  }

  function renderEnemies() {
    const box = $('#enemies');
    box.innerHTML = '';
    for (const e of B.enemies) {
      const d = document.createElement('div');
      d.id = 'u-' + e.uid;
      d.className = 'fighter enemy' + (e.alive ? '' : ' dead');
      if (B.currentActorId === e.uid) d.classList.add('active');
      const canTarget = B.menuMode === 'target'
        && (B.targetKind === 'enemy' || B.targetKind === 'enemy-body' || B.targetKind === 'elem-target')
        && e.alive;
      if (canTarget) d.classList.add('targetable');
      const hpPct = Combat.enemyHpPct(e) * 100;
      let elemBadge = '';
      if (e.weakness && G.seenEnemies[e.id]) {
        const el = Data.ELEMENTS[e.weakness.element];
        const enemyClass = Data.ENEMY_CLASSES[e.enemyClass];
        elemBadge = `<span class="fighter-elem ${e.weakness.element}" title="${enemyClass.name} — điểm yếu theo class">${el.icon} ${el.name}</span>`;
      }
      d.innerHTML = `
        <div class="fighter-sprite" style="font-size:${Math.round(56 * e.size)}px">${e.sprite}</div>
        <div class="fighter-name">${e.name}</div>
        ${elemBadge}
        <div class="fighter-bars"><div class="bar ehp"><i style="width:${hpPct}%"></i></div></div>
      `;
      if (canTarget) d.onclick = () => Flow.pickTarget(e);
      box.appendChild(d);
    }
  }

  function renderParty() {
    const box = $('#partyField');
    box.innerHTML = '';
    for (const p of B.party) {
      const d = document.createElement('div');
      d.id = 'u-' + p.uid;
      d.dataset.dialogueId = p.id;
      d.className = 'fighter party-member' + (p.alive ? '' : ' dead');
      if (B.currentActorId === p.uid) d.classList.add('active');
      const canTarget = B.menuMode === 'target'
        && ((B.targetKind === 'ally' && p.alive) || (B.targetKind === 'dead' && !p.alive));
      if (canTarget) d.classList.add('targetable');
      const hpPct = (p.hp / p.maxHp) * 100;
      const mpPct = p.maxMp ? (p.mp / p.maxMp) * 100 : 0;
      const icons = [];
      if (p.guarding) icons.push('<span class="status-icon" style="color:#7db3ff">🛡️</span>');
      if (p.protect > 0) icons.push('<span class="status-icon" style="color:#a0ffd0">✨</span>');
      if (p.focus > 0) icons.push('<span class="status-icon" style="color:#ffd84d">🔆</span>');
      d.innerHTML = `
        <div class="status-row">${icons.join('')}</div>
        <div class="fighter-sprite">${p.sprite}</div>
        <div class="fighter-name">${p.name}</div>
        <div class="fighter-bars">
          <div class="bar hp"><i style="width:${hpPct}%"></i></div>
          ${p.maxMp ? `<div class="bar mp"><i style="width:${mpPct}%"></i></div>` : ''}
        </div>
        <div class="character-dialogue ${p.id} hidden" role="status">
          <strong class="dialogue-speaker"></strong>
          <span class="dialogue-line"></span>
        </div>
      `;
      if (canTarget) d.onclick = () => Flow.pickTarget(p);
      box.appendChild(d);
    }
  }

  function renderMenu() {
    const box = $('#command');
    if (!B.menuActor || B.menuMode === 'idle') {
      box.innerHTML = '<div class="cmd-idle">⋯</div>';
      return;
    }
    if (B.menuMode === 'target') {
      const labels = {
        enemy: 'kẻ địch', 'enemy-body': 'kẻ địch (chọn bộ phận)',
        ally: 'đồng đội', dead: 'đồng đội đã gục',
        'elem-target': 'kẻ địch (dùng item khắc chế)',
      };
      box.innerHTML = `
        <div class="cmd-title">CHỌN MỤC TIÊU</div>
        <div class="cmd-hint">→ Nhấp vào ${labels[B.targetKind] || 'mục tiêu'}</div>
        <button class="cmd" id="btn-cancel"><span>◀ Quay lại</span></button>
      `;
      $('#btn-cancel').onclick = Flow.cancelTarget;
      return;
    }
    if (B.menuMode === 'skill') {
      const a = B.menuActor;
      let html = `<div class="cmd-title">KỸ NĂNG — ${a.name}</div>`;
      for (const key of a.skills) {
        const sk = Data.SKILLS[key];
        const dis = a.mp < sk.mp;
        html += `<button class="cmd ${dis ? 'disabled' : ''}" data-skill="${key}" ${dis ? 'disabled' : ''}>
          <span>${sk.name}</span><span class="cmd-sub">${sk.mp ? sk.mp + ' MP' : '—'}</span>
        </button>`;
      }
      html += `<button class="cmd" id="btn-back"><span>◀ Quay lại</span></button>`;
      box.innerHTML = html;
      box.querySelectorAll('[data-skill]').forEach(b => {
        b.onclick = () => {
          const key = b.dataset.skill;
          const sk = Data.SKILLS[key];
          if (B.menuActor.mp < sk.mp) return;
          Sound.confirm();
          const actor = B.menuActor;
          if (sk.target === 'self') {
            B.menuMode = 'idle'; Flow.executeSkill(actor, key, actor);
          } else {
            B.returnMode = 'skill';
            Flow.enterTarget(sk.target, t => Flow.executeSkill(actor, key, t));
          }
        };
      });
      $('#btn-back').onclick = () => { B.menuMode = 'main'; Sound.cancel(); renderBattle(); };
      return;
    }
    if (B.menuMode === 'item') {
      let html = `<div class="cmd-title">VẬT PHẨM</div>`;
      let any = false;
      for (const key in Data.ITEMS) {
        const n = G.items[key] || 0;
        const dis = n <= 0;
        if (!dis) any = true;
        html += `<button class="cmd ${dis ? 'disabled' : ''}" data-item="${key}" ${dis ? 'disabled' : ''}>
          <span>${Data.ITEMS[key].icon} ${Data.ITEMS[key].name}</span>
          <span class="cmd-sub">x${n}</span>
        </button>`;
      }
      if (!any) html += `<div class="cmd-hintbox">Không còn vật phẩm.</div>`;
      html += `<button class="cmd" id="btn-back"><span>◀ Quay lại</span></button>`;
      box.innerHTML = html;
      box.querySelectorAll('[data-item]').forEach(b => {
        b.onclick = () => {
          const key = b.dataset.item;
          if ((G.items[key] || 0) <= 0) return;
          Sound.confirm();
          const actor = B.menuActor;
          B.returnMode = 'item';
          Flow.enterTarget(Data.ITEMS[key].target, t => Flow.useItem(actor, key, t));
        };
      });
      $('#btn-back').onclick = () => { B.menuMode = 'main'; Sound.cancel(); renderBattle(); };
      return;
    }
    if (B.menuMode === 'elem') {
      const avail = Object.keys(Data.ELEM_ITEMS).filter(k => (G.elemItems[k] || 0) > 0);
      let html = `<div class="cmd-title">NGUYÊN TỐ KHẮC CHẾ</div>`;
      if (!avail.length) {
        html += `<div class="cmd-hintbox">Không có item khắc chế. Hãy bỏ chạy và khám phá map!</div>`;
      } else {
        for (const key of avail) {
          const it = Data.ELEM_ITEMS[key];
          const el = Data.ELEMENTS[it.element];
          html += `<button class="cmd elem-btn ${it.element}" data-elem="${key}">
            <span>${el.icon} ${it.name}</span>
            <span class="cmd-sub">x${G.elemItems[key]} · ${it.power} dmg</span>
          </button>`;
        }
      }
      html += `<button class="cmd" id="btn-back"><span>◀ Quay lại</span></button>`;
      box.innerHTML = html;
      box.querySelectorAll('[data-elem]').forEach(b => {
        b.onclick = () => {
          const key = b.dataset.elem;
          if ((G.elemItems[key] || 0) <= 0) return;
          Sound.confirm();
          const actor = B.menuActor;
          B.returnMode = 'elem';
          B.elemItemKey = key;
          Flow.enterTarget('elem-target', t => Flow.useElemItem(actor, key, t));
        };
      });
      $('#btn-back').onclick = () => { B.menuMode = 'main'; Sound.cancel(); renderBattle(); };
      return;
    }
    const a = B.menuActor;
    const elemCount = Object.keys(Data.ELEM_ITEMS).reduce((s, k) => s + (G.elemItems[k] || 0), 0);
    box.innerHTML = `
      <div class="cmd-title">${a.name.toUpperCase()} — ${a.job}</div>
      <button class="cmd" id="c-attack"><span>⚔️ Tấn công</span><span class="cmd-sub">chọn bộ phận</span></button>
      ${a.skills.length ? `<button class="cmd" id="c-skill"><span>✨ Kỹ năng</span></button>` : ''}
      <button class="cmd" id="c-elem"><span>🔥 Nguyên tố</span><span class="cmd-sub">${elemCount} item</span></button>
      <button class="cmd" id="c-item"><span>🧪 Vật phẩm</span></button>
      <button class="cmd" id="c-defend"><span>🛡️ Phòng thủ</span></button>
      <button class="cmd flee" id="c-flee"><span>🏃 Bỏ chạy</span></button>
    `;
    $('#c-attack').onclick = () => {
      Sound.confirm();
      const actor = B.menuActor;
      B.returnMode = 'main';
      Flow.enterTarget('enemy-body', (enemy, partKey) => Flow.doAttackPart(actor, enemy, partKey));
    };
    const skillBtn = $('#c-skill');
    if (skillBtn) skillBtn.onclick = () => { B.menuMode = 'skill'; Sound.select(); renderBattle(); };
    $('#c-elem').onclick = () => { B.menuMode = 'elem'; Sound.select(); renderBattle(); };
    $('#c-item').onclick = () => { B.menuMode = 'item'; Sound.select(); renderBattle(); };
    $('#c-defend').onclick = () => { Sound.confirm(); Flow.doDefend(B.menuActor); };
    $('#c-flee').onclick = () => { Sound.flee(); Flow.doFlee(B.menuActor); };
  }

  function renderLog() {
    const el = $('#log');
    if (!B) return;
    const last3 = B.log.slice(-3);
    el.innerHTML = last3.map(l => `<div class="logline ${l.cls || ''}">${l.msg || l}</div>`).join('');
  }

  function renderBodyFigure(enemy) {
    const wrap = $('#bodyFigureWrap');
    const P = enemy.parts;
    const pct = k => Math.max(0, Math.round(P[k].hp / P[k].maxHp * 100));
    const fill = k => {
      if (!P[k] || P[k].hp <= 0) return '#1a0808';
      const v = P[k].hp / P[k].maxHp;
      if (v < 0.3) return '#7a1818';
      if (v < 0.6) return '#a02828';
      return '#d04040';
    };
    const dc = k => (P[k] && P[k].hp <= 0) ? 'destroyed' : '';
    const weakClass = k => (enemy.weakness && enemy.weakness.parts && enemy.weakness.parts.includes(k) && P[k].hp > 0) ? 'weak' : '';
    const weakElemIcon = enemy.weakness ? Data.ELEMENTS[enemy.weakness.element].icon : '';
    $('#bodyModalSub').innerHTML = enemy.weakness
      ? `Chọn bộ phận · Điểm yếu: ${weakElemIcon} ${Data.ELEMENTS[enemy.weakness.element].name} — ${enemy.weakness.hint}`
      : 'Chọn bộ phận để tấn công';

    wrap.innerHTML = `
      <svg viewBox="0 0 240 300" class="body-figure">
        <ellipse cx="120" cy="285" rx="60" ry="8" fill="rgba(0,0,0,0.5)"/>
        <g class="part-group ${dc('legs')} ${weakClass('legs')}" data-part="legs">
          <rect x="96" y="180" width="18" height="95" rx="5" fill="${fill('legs')}" class="body-part"/>
          <rect x="126" y="180" width="18" height="95" rx="5" fill="${fill('legs')}" class="body-part"/>
          <text x="205" y="220" class="part-label" text-anchor="start">Chân</text>
          <text x="205" y="235" class="part-pct" text-anchor="start">${pct('legs')}%</text>
        </g>
        <g class="part-group ${dc('arms')} ${weakClass('arms')}" data-part="arms">
          <rect x="52" y="110" width="18" height="85" rx="5" fill="${fill('arms')}" class="body-part"/>
          <text x="14" y="145" class="part-label" text-anchor="start">Tay</text>
          <text x="14" y="160" class="part-pct" text-anchor="start">${pct('arms')}%</text>
        </g>
        <g class="part-group ${dc('arms')} ${weakClass('arms')}" data-part="arms">
          <rect x="170" y="110" width="18" height="85" rx="5" fill="${fill('arms')}" class="body-part"/>
        </g>
        <g class="part-group ${dc('torso')} ${weakClass('torso')}" data-part="torso">
          <rect x="70" y="105" width="100" height="85" rx="12" fill="${fill('torso')}" class="body-part"/>
          <text x="120" y="155" class="part-label" text-anchor="middle" style="fill:#fff">Thân</text>
          <text x="120" y="173" class="part-pct" text-anchor="middle">${pct('torso')}%</text>
        </g>
        <g class="part-group ${dc('head')} ${weakClass('head')}" data-part="head">
          <circle cx="120" cy="62" r="36" fill="${fill('head')}" class="body-part"/>
          <text x="195" y="55" class="part-label" text-anchor="start">Đầu</text>
          <text x="195" y="70" class="part-pct" text-anchor="start">${pct('head')}%</text>
          <text x="120" y="70" class="part-label" text-anchor="middle" style="fill:#fff">Đầu</text>
        </g>
      </svg>
    `;
    wrap.querySelectorAll('.part-group').forEach(g => {
      const k = g.dataset.part;
      if (P[k].hp <= 0 || P[k].immune) return;
      g.addEventListener('click', () => {
        if (!B.bodyModalEnemy) return;
        const enemyRef = B.bodyModalEnemy;
        const cb = B.bodyModalCallback;
        closeBodyModal();
        if (cb) cb(enemyRef, k);
      });
    });
  }

  function openBodyModal(enemy, cb) {
    B.bodyModalEnemy = enemy;
    B.bodyModalCallback = cb;
    $('#bodyModalTitle').textContent = `TẤN CÔNG — ${enemy.name}`;
    renderBodyFigure(enemy);
    $('#bodyModal').classList.remove('hidden');
    Sound.select();
  }

  function closeBodyModal() {
    $('#bodyModal').classList.add('hidden');
    B.bodyModalEnemy = null;
    B.bodyModalCallback = null;
  }

  function floatText(unit, text, color, isElem = false) {
    const el = document.getElementById('u-' + unit.uid);
    if (!el) return;
    const d = document.createElement('div');
    d.className = 'floatdmg' + (isElem ? ' elem-hit' : '');
    d.textContent = text;
    d.style.color = color;
    el.appendChild(d);
    setTimeout(() => d.remove(), isElem ? 1100 : 880);
  }
  function hurtFx(unit) {
    const el = document.getElementById('u-' + unit.uid);
    if (!el) return;
    el.classList.add('hurt');
    setTimeout(() => el.classList.remove('hurt'), 340);
  }
  function attackFx(unit) {
    const el = document.getElementById('u-' + unit.uid);
    if (!el) return;
    el.classList.add('attacking');
    setTimeout(() => el.classList.remove('attacking'), 420);
  }

  function showEventModal(title, bodyHTML, buttons) {
    const box = $('#eventBox');
    let html = `<div class="modal-title">${title}</div><div class="modal-sub" style="margin-bottom:16px">${bodyHTML}</div>`;
    buttons.forEach((btn, i) => {
      html += `<button class="cmd" data-i="${i}" style="justify-content:center;margin-bottom:6px"><span>${btn.label}</span></button>`;
    });
    box.innerHTML = html;
    $('#eventModal').classList.remove('hidden');
    box.querySelectorAll('[data-i]').forEach(b => {
      b.onclick = () => {
        const i = +b.dataset.i;
        Sound.confirm();
        $('#eventModal').classList.add('hidden');
        if (buttons[i].cb) buttons[i].cb();
      };
    });
  }

  function showRewardModal(gold, drops, elemDrops, experience = 0, levelUps = []) {
    let html = `
      <div class="modal-title">🏆 CHIẾN THẮNG!</div>
      <div class="modal-sub">Chiến lợi phẩm</div>
      <div class="reward-list">
        <div class="reward-item"><span>💰 Vàng</span><span>+${gold}</span></div>
        <div class="reward-item"><span>✨ Kinh nghiệm mỗi nhân vật</span><span>+${experience} EXP</span></div>
        ${drops.map(d => `<div class="reward-item"><span>${d}</span><span>+1</span></div>`).join('')}
        ${(elemDrops || []).map(d => `<div class="reward-item" style="color:#7bdfff"><span>${d}</span><span>+1</span></div>`).join('')}
        ${levelUps.map(level => `<div class="reward-item"><span>🎉 ${level.name} lên cấp ${level.level}</span><span>+${level.hp} HP</span></div>`).join('')}
      </div>
      <button class="cmd" id="rewardContinue" style="justify-content:center"><span>▶ Tiếp tục</span></button>
    `;
    $('#rewardBox').innerHTML = html;
    $('#rewardModal').classList.remove('hidden');
    $('#rewardContinue').onclick = () => {
      $('#rewardModal').classList.add('hidden');
      Flow.returnToDungeon();
    };
  }

  /* ---------- SHOP ---------- */
  function openShop(floor) {
    Sound.shop();
    G.visitedShops[floor] = true;
    renderShop(floor, 'consumable');
    $('#shopModal').classList.remove('hidden');
  }

  function renderShop(floor, tab = 'consumable') {
    const box = $('#shopBox');
    const shop = G.shops[floor];
    if (!shop) { box.innerHTML = '<div class="modal-title">Không có shop</div>'; return; }

    // Filter inventory theo tab
    let listHTML = '';
    const visibleItems = shop.inventory.filter(it => {
      if (tab === 'consumable') return it.type === 'consumable';
      if (tab === 'elem') return it.type === 'elem';
      if (tab === 'weapon') return it.type === 'weapon';
      if (tab === 'armor') return it.type === 'armor';
      return false;
    });

    if (!visibleItems.length) {
      listHTML = `<div class="cmd-hintbox" style="padding:20px">Không có gì trong tab này. Quay lại sau!</div>`;
    } else {
      for (const it of visibleItems) {
        let name, icon, desc, color, equippedBy = null, canEquip = false;
        const price = ShopInventory.priceFor(it.key, it.type, floor);
        const soldCount = shop.purchases[it.key] || 0;
        const remaining = it.stock - soldCount;
        if (it.type === 'consumable') {
          const data = Data.ITEMS[it.key];
          name = data.name; icon = data.icon; desc = data.desc;
        } else if (it.type === 'elem') {
          const data = Data.ELEM_ITEMS[it.key];
          const el = Data.ELEMENTS[data.element];
          name = data.name; icon = el.icon; desc = data.desc; color = el.color;
        } else if (it.type === 'weapon') {
          const data = Data.WEAPONS[it.key];
          name = data.name; icon = data.icon; desc = data.desc + ' · ' + data.jobs.join(', ');
          equippedBy = G.party.find(p => p.equip.weapon === it.key);
          canEquip = G.party.some(p => Equipment.canEquip(p, data) && !p.equip.weapon);
        } else if (it.type === 'armor') {
          const data = Data.ARMORS[it.key];
          name = data.name; icon = data.icon; desc = data.desc + ' · ' + data.jobs.join(', ');
          equippedBy = G.party.find(p => p.equip.armor === it.key);
          canEquip = G.party.some(p => Equipment.canEquip(p, data) && !p.equip.armor);
        }

        // Sold out?
        const isSoldOut = (it.type === 'weapon' || it.type === 'armor') && (equippedBy || remaining <= 0);
        const canBuy = G.gold >= price && (remaining > 0) && !isSoldOut;
        let btnLabel, btnClass = '';
        if (isSoldOut) { btnLabel = 'Đã có'; btnClass = 'sold-out'; }
        else if (remaining <= 0) { btnLabel = 'Hết'; btnClass = 'sold-out'; }
        else { btnLabel = `Mua (${remaining})`; }

        listHTML += `
          <div class="shop-item ${btnClass}">
            <div class="si-icon">${icon}</div>
            <div class="si-body">
              <div class="si-name" ${color ? `style="color:${color}"` : ''}>${name}</div>
              <div class="si-desc">${desc}</div>
            </div>
            <div class="si-price">${price}💰</div>
            <button class="si-buy" data-buy-key="${it.key}" data-buy-type="${it.type}" ${canBuy ? '' : 'disabled'}>${btnLabel}</button>
          </div>
        `;
      }
    }

    box.innerHTML = `
      <div class="modal-title">🏪 CỬA HÀNG — TẦNG ${floor}</div>
      <div class="modal-sub">Item khác nhau mỗi tầng. Quay lại sau để mua thêm!</div>
      <div class="shop-tabs">
        <button class="shop-tab ${tab === 'consumable' ? 'active' : ''}" data-tab="consumable">🧪 Tiêu hao</button>
        <button class="shop-tab ${tab === 'elem' ? 'active' : ''}" data-tab="elem">🔥 Nguyên tố</button>
        <button class="shop-tab ${tab === 'weapon' ? 'active' : ''}" data-tab="weapon">⚔️ Vũ khí</button>
        <button class="shop-tab ${tab === 'armor' ? 'active' : ''}" data-tab="armor">🛡️ Giáp</button>
      </div>
      <div class="shop-gold">💰 Vàng: <b>${G.gold}</b></div>
      <div class="shop-list">${listHTML}</div>
      <button class="cmd" id="shopClose" style="justify-content:center"><span>◀ Đóng</span></button>
    `;
    box.querySelectorAll('.shop-tab').forEach(b => {
      b.onclick = () => { Sound.select(); renderShop(floor, b.dataset.tab); };
    });
    box.querySelectorAll('[data-buy-key]').forEach(b => {
      b.onclick = () => buyItem(floor, b.dataset.buyKey, b.dataset.buyType, b.dataset.tab || tab);
    });
    $('#shopClose').onclick = () => {
      Sound.cancel();
      $('#shopModal').classList.add('hidden');
      Dialogue.map('shop');
    };
  }

  function buyItem(floor, key, type, currentTab) {
    const shop = G.shops[floor];
    if (!shop) return;
    const inv = shop.inventory.find(x => x.key === key);
    if (!inv) return;
    const price = ShopInventory.priceFor(key, type, floor);
    if (G.gold < price) return;
    const sold = shop.purchases[key] || 0;
    if (sold >= inv.stock) return;

    if (type === 'consumable') {
      G.gold -= price;
      G.items[key] = (G.items[key] || 0) + 1;
      shop.purchases[key] = sold + 1;
      Sound.buy();
      dLog(`🛒 Mua ${Data.ITEMS[key].name} (−${price}💰)`, 'highlight');
    } else if (type === 'elem') {
      G.gold -= price;
      G.elemItems[key] = (G.elemItems[key] || 0) + 1;
      shop.purchases[key] = sold + 1;
      Sound.buy();
      dLog(`🛒 Mua ${Data.ELEM_ITEMS[key].name} (−${price}💰)`, 'highlight');
    } else if (type === 'weapon' || type === 'armor') {
      // Kiểm tra đã có ai equip chưa
      const slot = type === 'weapon' ? 'weapon' : 'armor';
      const alreadyOwned = G.party.some(p => p.equip[slot] === key);
      if (alreadyOwned) return;
      const itemData = type === 'weapon' ? Data.WEAPONS[key] : Data.ARMORS[key];
      const target = G.party.find(p => Equipment.canEquip(p, itemData) && !p.equip[slot]);
      if (!target) { dLog(`❌ Không có ai phù hợp với ${itemData.name}`, 'danger'); return; }
      G.gold -= price;
      Equipment.equip(target, key);
      shop.purchases[key] = sold + 1;
      Sound.buy();
      dLog(`🛒 ${target.name} nhận ${itemData.name} (−${price}💰)`, 'highlight');
    }
    UI.renderDungeon();
    renderShop(floor, currentTab);
  }

  return {
    switchScene, renderDungeon, renderDungeonLog, renderElemInventory,
    renderBattle, renderMenu, renderLog, renderBodyFigure,
    openBodyModal, closeBodyModal, floatText, hurtFx, attackFx,
    showEventModal, showRewardModal, openShop, renderShop, buyItem,
    contentIcon, findUnit,
  };
})();

/* ============ 10. CHARACTER DIALOGUE ============ */
const Dialogue = (() => {
  const lines = {
    map: {
      start: [
        { speaker: 'alden', text: 'Ta đi đầu. Cứ bám sát nhau.' },
        { speaker: 'mira', text: 'Hãy giữ sức; hành trình này còn dài.' },
        { speaker: 'neris', text: 'Tôi sẽ để mắt đến những lối khuất.' },
      ],
      explore: [
        { speaker: 'alden', text: 'Tường đá này có vẻ đã bị nứt từ lâu.' },
        { speaker: 'mira', text: 'Có luồng khí lạnh thoảng qua phía trước.' },
        { speaker: 'neris', text: 'Không có gì đáng ngờ... lúc này thôi.' },
      ],
      stairsDown: [
        { speaker: 'alden', text: 'Chuẩn bị đi. Tầng dưới sẽ nguy hiểm hơn.' },
        { speaker: 'mira', text: 'Hãy kiểm tra phép thuật trước khi xuống.' },
        { speaker: 'neris', text: 'Hy vọng tầng dưới có kho báu.' },
      ],
      stairsUp: [
        { speaker: 'mira', text: 'Trở lại tiếp tế cũng là một lựa chọn khôn ngoan.' },
        { speaker: 'alden', text: 'Chúng ta sẽ quay lại khi đã sẵn sàng.' },
        { speaker: 'neris', text: 'Tôi nhớ còn một cửa hàng ở phía trên.' },
      ],
      loot: [
        { speaker: 'neris', text: 'Có thứ gì đó bị bỏ lại ở đây!' },
        { speaker: 'mira', text: 'Món đồ này có thể giúp ích cho cả đội.' },
        { speaker: 'alden', text: 'Thu lấy rồi tiếp tục thôi.' },
      ],
      treasure: [
        { speaker: 'neris', text: 'Một chiếc rương! Để tôi kiểm tra.' },
        { speaker: 'alden', text: 'Cẩn thận với bẫy trước khi mở.' },
        { speaker: 'mira', text: 'Mong rằng bên trong có thứ chúng ta cần.' },
      ],
      rest: [
        { speaker: 'mira', text: 'Nghỉ một lát nhé. Tôi sẽ chăm sóc mọi người.' },
        { speaker: 'alden', text: 'Tận dụng lúc này để lấy lại sức.' },
        { speaker: 'neris', text: 'Tôi canh chừng lối vào.' },
      ],
      trap: [
        { speaker: 'neris', text: 'Bẫy! Lần sau để tôi đi trước.' },
        { speaker: 'alden', text: 'Đội hình lại. Đừng để bị bất ngờ lần nữa.' },
        { speaker: 'mira', text: 'Để tôi xem vết thương có nghiêm trọng không.' },
      ],
      shop: [
        { speaker: 'alden', text: 'Ưu tiên những món giúp cả đội sống sót.' },
        { speaker: 'mira', text: 'Một Ether đúng lúc có thể đổi chiều trận đấu.' },
        { speaker: 'neris', text: 'Cứ xem hàng đã. Biết đâu có món hời.' },
      ],
      floorDown: [
        { speaker: 'alden', text: 'Đi sát nhau. Chúng ta sẽ vượt qua tầng này.' },
        { speaker: 'mira', text: 'Tôi vẫn còn đủ phép để hỗ trợ.' },
        { speaker: 'neris', text: 'Được rồi, cùng xem phía trước có gì.' },
      ],
      floorUp: [
        { speaker: 'mira', text: 'Giờ chúng ta có thể chuẩn bị tốt hơn.' },
        { speaker: 'alden', text: 'Nghỉ ngơi và tiếp tế, rồi lại đi tiếp.' },
        { speaker: 'neris', text: 'Tôi biết ngay quay lại đây sẽ có ích.' },
      ],
      return: [
        { speaker: 'alden', text: 'Tập hợp lại. Chúng ta vẫn còn việc phải làm.' },
        { speaker: 'mira', text: 'Mọi người ổn chứ? Hãy kiểm tra lại đội hình.' },
        { speaker: 'neris', text: 'Đường đã thông. Đi tiếp nào.' },
      ],
      flee: [
        { speaker: 'neris', text: 'Tôi mở được lối rồi! Rút thôi.' },
        { speaker: 'alden', text: 'Lùi lại có trật tự. Đừng tách đội.' },
        { speaker: 'mira', text: 'Thoát được rồi. Hãy bình tĩnh lại.' },
      ],
    },
    battle: {
      start: [
        { speaker: 'alden', text: 'Giữ đội hình! Đừng để chúng áp sát Mira.' },
        { speaker: 'mira', text: 'Tôi sẽ giữ phép sẵn sàng.' },
        { speaker: 'neris', text: 'Tôi sẽ tìm điểm yếu của chúng.' },
      ],
      attack: [
        { speaker: 'alden', text: 'Đòn này sẽ mở đường!' },
        { speaker: 'mira', text: 'Tôi cũng có thể chiến đấu!' },
        { speaker: 'neris', text: 'Nhanh gọn thôi!' },
      ],
      weak: [
        { speaker: 'alden', text: 'Đúng điểm yếu! Tiếp tục tấn công!' },
        { speaker: 'mira', text: 'Phòng thủ của chúng đang suy yếu!' },
        { speaker: 'neris', text: 'Trúng chỗ hiểm rồi!' },
      ],
      miss: [
        { speaker: 'alden', text: 'Đòn vừa rồi hụt mất. Tập trung lại!' },
        { speaker: 'mira', text: 'Chúng di chuyển nhanh quá.' },
        { speaker: 'neris', text: 'Lần sau tôi sẽ nhắm chuẩn hơn.' },
      ],
      skill: [
        { speaker: 'alden', text: 'Ta sẽ bảo vệ mọi người.' },
        { speaker: 'mira', text: 'Phép thuật, xin hãy đáp lời!' },
        { speaker: 'neris', text: 'Một chút khéo léo sẽ tạo khác biệt.' },
      ],
      defend: [
        { speaker: 'alden', text: 'Đứng sau khiên của ta!' },
        { speaker: 'mira', text: 'Tôi cần một nhịp để tập trung.' },
        { speaker: 'neris', text: 'Để chúng tốn sức trước.' },
      ],
      item: [
        { speaker: 'alden', text: 'Dùng vật phẩm ngay lúc này.' },
        { speaker: 'mira', text: 'Hãy để tôi hỗ trợ mọi người.' },
        { speaker: 'neris', text: 'May là chúng ta đã chuẩn bị.' },
      ],
      hurt: [
        { speaker: 'alden', text: 'Ta vẫn đứng vững!' },
        { speaker: 'mira', text: 'Cố lên, tôi sẽ chữa trị cho bạn.' },
        { speaker: 'neris', text: 'Chưa trúng đòn chí mạng đâu.' },
      ],
      flee: [
        { speaker: 'alden', text: 'Chưa thoát được! Giữ vững hàng ngũ!' },
        { speaker: 'mira', text: 'Chúng ta phải tìm cơ hội khác.' },
        { speaker: 'neris', text: 'Lối ra bị chặn mất rồi!' },
      ],
      defeat: [
        { speaker: 'alden', text: 'Ta xin lỗi... đã không thể bảo vệ mọi người.' },
        { speaker: 'mira', text: 'Xin hãy đứng dậy... chúng ta vẫn còn hy vọng.' },
        { speaker: 'neris', text: 'Chuyến đi này chưa thể kết thúc như vậy...' },
      ],
    },
  };
  const cursors = new Map();
  const timers = {};
  let activeSpeech = null;

  function show(scene, topic, speakerId) {
    const options = lines[scene]?.[topic];
    if (!options) throw new Error(`Unknown dialogue: ${scene}.${topic}`);
    const candidates = speakerId
      ? options.filter(line => line.speaker === speakerId)
      : options;
    if (!candidates.length) throw new Error(`No dialogue for speaker: ${speakerId}`);
    const cursorKey = `${scene}:${topic}:${speakerId || 'all'}`;
    const index = cursors.get(cursorKey) || 0;
    const line = candidates[index % candidates.length];
    cursors.set(cursorKey, index + 1);
    const speaker = G.party.find(member => member.id === line.speaker);
    if (!speaker) throw new Error(`Unknown dialogue character: ${line.speaker}`);

    const speech = { scene, speaker: speaker.id, name: speaker.name, text: line.text };
    activeSpeech = speech;
    render(scene);
    clearTimeout(timers[scene]);
    timers[scene] = setTimeout(() => {
      if (activeSpeech !== speech) return;
      activeSpeech = null;
      render(scene);
    }, scene === 'map' ? 3800 : 3200);
  }

  function render(scene) {
    const selector = scene === 'map'
      ? '#dPartyStatus [data-dialogue-id]'
      : '#partyField [data-dialogue-id]';
    document.querySelectorAll(selector).forEach(target => {
      const bubble = target.querySelector('.character-dialogue');
      if (!bubble) throw new Error(`Missing dialogue bubble for ${target.dataset.dialogueId}`);
      const visible = activeSpeech?.scene === scene
        && activeSpeech.speaker === target.dataset.dialogueId;
      target.classList.toggle('speaking', visible);
      bubble.classList.toggle('hidden', !visible);
      if (!visible) return;
      bubble.querySelector('.dialogue-speaker').textContent = activeSpeech.name;
      bubble.querySelector('.dialogue-line').textContent = activeSpeech.text;
    });
  }

  return {
    map: (topic, speakerId) => show('map', topic, speakerId),
    battle: (topic, speakerId) => show('battle', topic, speakerId),
    renderMap: () => render('map'),
    renderBattle: () => render('battle'),
  };
})();

/* ============ 11. FLOW ============ */
const Flow = (() => {
  function moveTo(x, y) {
    if (!Dungeon.canMoveTo(G.dungeon, G.position, x, y)) return;
    G.position = { x, y };
    const cell = G.dungeon.cells[y * Dungeon.W + x];
    cell.visited = true;
    if (!G.discovered.includes(y * Dungeon.W + x)) G.discovered.push(y * Dungeon.W + x);
    Sound.step();
    handleCellContent(cell);
    saveCurrentFloor();
    UI.renderDungeon();
  }

  function handleCellContent(cell) {
    const c = cell.content;
    // Không xóa content ngay — shop/stairs có thể mở lại
    if (!c) {
      Dialogue.map('explore');
      return;
    }

    if (c === 'stairs-down') {
      Sound.stairsDown();
      dLog('🪜 Cầu thang đi xuống!', 'highlight');
      Dialogue.map('stairsDown');
      UI.showEventModal('🪜 CẦU THANG XUỐNG',
        `Đi xuống tầng ${G.floor + 1}?<br>Kẻ địch mạnh hơn, nhưng shop mới cũng xịn hơn.`, [
        { label: '▼ Đi xuống', cb: descendFloor },
        { label: '◀ Ở lại', cb: () => {} },
      ]);
    } else if (c === 'stairs-up') {
      Sound.stairsUp();
      dLog('🔺 Cầu thang đi lên!', 'go-up');
      Dialogue.map('stairsUp');
      UI.showEventModal('🔺 CẦU THANG LÊN',
        `Quay lại tầng ${G.floor - 1}?<br>Bạn có thể mua lại item đã thấy ở shop tầng trên.`, [
        { label: '▲ Đi lên', cb: ascendFloor },
        { label: '◀ Ở lại', cb: () => {} },
      ]);
    } else if (c === 'monster' || c === 'boss') {
      cell.content = null;  // Quái biến mất
      dLog(c === 'boss' ? '💀 Boss xuất hiện!' : '👹 Quái vật xuất hiện!');
      startBattle(EnemyFactory.generate(G.floor, c === 'boss'), 'dungeon');
    } else if (c === 'loot') {
      cell.content = null;
      Sound.loot();
      const gold = RNG.int(5, 15) + G.floor * RNG.int(2, 6);
      G.gold += gold;
      dLog(`💰 +${gold} vàng.`, 'highlight');
      if (RNG.chance(0.6)) {
        const elemKeys = Object.keys(Data.ELEM_ITEMS);
        const key = RNG.pick(elemKeys);
        G.elemItems[key] = (G.elemItems[key] || 0) + 1;
        const it = Data.ELEM_ITEMS[key];
        const el = Data.ELEMENTS[it.element];
        dLog(`${el.icon} Nhặt được ${it.name}!`, 'info');
      } else {
        const r = RNG.next();
        if (r < 0.5) { G.items.potion++; dLog('🧪 +1 Potion.', 'highlight'); }
        else if (r < 0.8) { G.items.ether++; dLog('✨ +1 Ether.', 'highlight'); }
        else { G.items.phoenix++; dLog('🪶 +1 Phoenix Down.', 'highlight'); }
      }
      UI.renderDungeon();
      Dialogue.map('loot');
    } else if (c === 'treasure') {
      cell.content = null;
      Sound.loot();
      const gold = RNG.int(30, 80) + G.floor * RNG.int(5, 15);
      G.gold += gold;
      dLog(`💎 Rương! +${gold} vàng.`, 'highlight');
      const elemKeys = Object.keys(Data.ELEM_ITEMS);
      const key = RNG.pick(elemKeys);
      const count = 2 + Math.floor(G.floor / 3);
      G.elemItems[key] = (G.elemItems[key] || 0) + count;
      const it = Data.ELEM_ITEMS[key];
      const el = Data.ELEMENTS[it.element];
      dLog(`${el.icon} Nhặt được ${it.name} ×${count}!`, 'info');
      UI.renderDungeon();
      Dialogue.map('treasure');
    } else if (c === 'rest') {
      cell.content = null;
      Sound.rest();
      dLog('🏕️ Nghỉ ngơi! Hồi full HP/MP.', 'highlight');
      for (const p of G.party) {
        p.hp = p.maxHp; p.mp = p.maxMp; p.alive = true;
        p.guarding = false; p.focus = 0; p.protect = 0;
      }
      UI.renderDungeon();
      UI.showEventModal('🏕️ ĐIỂM NGHỈ', 'Hồi full HP/MP.<br>Lưu game tại đây?', [
        { label: '💾 Lưu & Tiếp tục', cb: () => { saveGame(); Dialogue.map('rest'); } },
        { label: '▶ Tiếp tục', cb: () => Dialogue.map('rest') },
      ]);
    } else if (c === 'trap') {
      cell.content = null;
      Sound.crit();
      const dmg = RNG.int(10, 25) + G.floor * 3;
      const alive = G.party.filter(p => p.alive);
      if (alive.length) {
        const victim = RNG.pick(alive);
        victim.hp = Math.max(1, victim.hp - dmg);
        dLog(`⚠️ Bẫy! ${victim.name} −${dmg} HP.`, 'danger');
      }
      UI.renderDungeon();
      Dialogue.map('trap');
    } else if (c === 'shop') {
      // KHÔNG xóa content — shop mở lại được
      if (G.visitedShops[G.floor]) {
        dLog('🏪 Cửa hàng quen thuộc. Mở lại để xem!', 'highlight');
      } else {
        dLog('🏪 Cửa hàng! Hãy xem có gì mới.', 'highlight');
      }
      UI.openShop(G.floor);
    }
  }

  function descendFloor() {
    saveCurrentFloor();
    G.floor++;
    if (G.floor > G.deepestFloor) G.deepestFloor = G.floor;
    dLog(`🪜 Xuống tầng ${G.floor}...`, 'highlight');
    generateFloor(G.floor);
    for (const p of G.party) {
      if (p.alive) {
        p.hp = Math.min(p.maxHp, p.hp + Math.floor(p.maxHp * 0.2));
        p.mp = Math.min(p.maxMp, p.mp + Math.floor(p.maxMp * 0.2));
      }
    }
    Sound.stairsDown();
    if (G.floor % 5 === 0) dLog('⚠️ TẦNG BOSS!', 'danger');
    UI.renderDungeon();
    Dialogue.map('floorDown');
  }

  function ascendFloor() {
    if (G.floor <= 1) {
      dLog('❌ Đã ở tầng thấp nhất rồi!', 'danger');
      return;
    }
    saveCurrentFloor();
    G.floor--;
    dLog(`🔺 Lên tầng ${G.floor}...`, 'go-up');
    generateFloor(G.floor, 'up');
    Sound.stairsUp();
    dLog(`🏪 Shop tầng ${G.floor} vẫn còn đó — ghé mua nhé!`, 'info');
    UI.renderDungeon();
    Dialogue.map('floorUp');
  }

  function startBattle(enemiesCfg, source) {
    B = {
      source: source || 'dungeon',
      round: 0,
      party: G.party.map(p => ({ ...p, uid: 'p_' + p.id, equip: { ...p.equip } })),
      enemies: enemiesCfg.map((cfg, i) => EnemyFactory.makeUnit(cfg, 'e_' + cfg.id + '_' + Date.now() + '_' + i)),
      over: false, queue: [], currentActorId: null,
      menuActor: null, menuMode: 'idle', targetKind: null, targetCallback: null,
      returnMode: 'main', resolveInput: null,
      bodyModalEnemy: null, bodyModalCallback: null, log: [],
      elemItemKey: null,
    };
    for (const e of B.enemies) {
      if (!G.seenEnemies[e.id]) {
        G.seenEnemies[e.id] = true;
        if (e.weakness) {
          const el = Data.ELEMENTS[e.weakness.element];
          const enemyClass = Data.ENEMY_CLASSES[e.enemyClass];
          addLog(`📖 Lần đầu gặp ${e.name} (${enemyClass.name})! ${el.icon} Yếu ${el.name.toLowerCase()} — ${e.weakness.hint}`, 'weakness');
        }
      }
    }
    UI.switchScene('battle');
    addLog('⚔️  Trận chiến bắt đầu!');
    UI.renderBattle();
    Dialogue.battle('start');
    battleLoop().catch(err => {
      console.error('[battleLoop error]', err);
      addLog('❌ Lỗi: ' + err.message);
      UI.renderBattle();
    });
  }

  async function battleLoop() {
    while (!B.over) {
      if (B.enemies.every(e => !e.alive)) { await endBattle(true); return; }
      if (B.party.every(p => !p.alive)) { await endBattle(false); return; }
      if (B.queue.length === 0) startRound();
      const actor = B.queue.shift();
      if (!actor || !actor.alive) continue;
      actor.guarding = false;
      B.currentActorId = actor.uid;
      UI.renderBattle();
      if (actor.side === 'enemy') { Sound.enemyTurn(); await sleep(320); }
      else { Sound.turn(); await sleep(180); }
      if (actor.side === 'enemy') await enemyAct(actor);
      else                        await playerAct(actor);
      B.currentActorId = null;
      UI.renderBattle();
      await sleep(140);
    }
  }

  function startRound() {
    B.round++;
    B.queue = [...B.party, ...B.enemies].filter(u => u.alive)
      .map(u => ({ u, k: u.spd + RNG.next() * 3 }))
      .sort((a, b) => b.k - a.k)
      .map(o => o.u);
    for (const u of B.queue) if (u.protect > 0) u.protect--;
    addLog(`── Lượt ${B.round} ──`);
    UI.renderBattle();
  }

  function playerAct(actor) {
    return new Promise(res => {
      B.resolveInput = res;
      B.menuActor = actor;
      B.menuMode = 'main';
      B.targetKind = null; B.targetCallback = null;
      UI.renderBattle();
    });
  }

  function finishAction() {
    B.menuActor = null; B.menuMode = 'idle';
    B.targetKind = null; B.targetCallback = null;
    UI.renderBattle();
    const r = B.resolveInput;
    B.resolveInput = null;
    if (r) r();
  }

  function enterTarget(kind, cb) {
    B.targetKind = kind; B.targetCallback = cb;
    B.menuMode = 'target';
    UI.renderBattle();
  }

  function pickTarget(unit) {
    if (B.targetKind === 'enemy-body') {
      if (!unit.alive) return;
      const cb = B.targetCallback;
      UI.openBodyModal(unit, (enemy, partKey) => {
        B.targetKind = null; B.targetCallback = null; B.menuMode = 'idle';
        UI.renderBattle();
        cb(enemy, partKey);
      });
      return;
    }
    if (B.targetKind === 'elem-target') {
      if (!unit.alive) return;
      const cb = B.targetCallback;
      B.targetKind = null; B.targetCallback = null; B.menuMode = 'idle';
      UI.renderBattle();
      Sound.confirm();
      if (cb) cb(unit);
      return;
    }
    const cb = B.targetCallback;
    B.targetKind = null; B.targetCallback = null; B.menuMode = 'idle';
    UI.renderBattle();
    Sound.confirm();
    if (cb) cb(unit);
  }

  function cancelTarget() {
    B.targetKind = null; B.targetCallback = null;
    B.menuMode = B.returnMode;
    Sound.cancel();
    UI.renderBattle();
  }

  async function doAttackPart(actor, enemy, partKey) {
    B.menuMode = 'idle';
    UI.renderBattle();
    UI.attackFx(actor);
    await sleep(180);
    const result = Combat.resolveAttack(actor, enemy, partKey);
    const part = enemy.parts[partKey];
    if (!result.hit) {
      Sound.miss();
      addLog(result.log);
      Dialogue.battle('miss', actor.id);
      await sleep(360);
      finishAction();
      return;
    }
    Dialogue.battle(result.weakNote ? 'weak' : 'attack', actor.id);
    Combat.applyResult(enemy, partKey, result);
    if (partKey === 'head') { Sound.crit(); UI.floatText(enemy, `-${result.dmg}`, '#ffdd00'); }
    else { Sound.hit(); UI.floatText(enemy, `-${result.dmg}`, '#ff6b6b'); }
    UI.hurtFx(enemy);
    addLog(result.log, result.weakNote ? 'weakness' : '');
    UI.renderBattle();
    await sleep(300);
    if (result.destroyed) {
      if (result.killed) { addLog(`💀 ${enemy.name} mất ${part.name.toLowerCase()}! Tử vong!`); Sound.crit(); }
      else if (result.debuff?.type === 'atk') addLog(`💢 Tay ${enemy.name} bị hủy! ATK giảm.`);
      else if (result.debuff?.type === 'spd') addLog(`🦵 Chân ${enemy.name} bị hủy! SPD giảm.`);
      UI.renderBattle();
      await sleep(280);
    }
    if (!enemy.alive) {
      Sound.death();
      UI.floatText(enemy, 'DEAD', '#ff4444');
      addLog(`💀 ${enemy.name} đã bị hạ!`);
      UI.renderBattle();
      await sleep(500);
    }
    finishAction();
  }

  async function useElemItem(actor, key, enemy) {
    const item = Data.ELEM_ITEMS[key];
    G.elemItems[key]--;
    B.menuMode = 'idle';
    UI.renderBattle();
    Dialogue.battle('item', actor.id);
    await sleep(180);
    if (!RNG.chance(0.85)) {
      Sound.miss();
      addLog(`💨 ${actor.name} ném ${item.name} nhưng trượt!`);
      await sleep(360);
      finishAction();
      return;
    }
    const result = Combat.calcElementalDamage(item, enemy);
    const partKeys = Object.keys(enemy.parts).filter(k => enemy.parts[k].hp > 0);
    const dmgPerPart = Math.ceil(result.dmg / partKeys.length);
    for (const k of partKeys) enemy.parts[k].hp = Math.max(0, enemy.parts[k].hp - dmgPerPart);
    const el = Data.ELEMENTS[item.element];
    if (result.mult > 1.5) { Sound.elemHit(); UI.floatText(enemy, `-${result.dmg}`, el.color, true); }
    else if (result.mult < 0.75) { Sound.hit(); UI.floatText(enemy, `-${result.dmg}`, '#888'); }
    else { Sound.hit(); UI.floatText(enemy, `-${result.dmg}`, el.color); }
    UI.hurtFx(enemy);
    addLog(`${el.icon} ${actor.name} dùng ${item.name} → ${enemy.name}! ${result.dmg} dmg.${result.note}`,
      result.mult > 1.5 ? 'weakness' : '');
    if (enemy.parts.head.hp <= 0 || enemy.parts.torso.hp <= 0) enemy.alive = false;
    UI.renderBattle();
    await sleep(400);
    if (!enemy.alive) {
      Sound.death();
      UI.floatText(enemy, 'DEAD', '#ff4444');
      addLog(`💀 ${enemy.name} đã bị hạ!`);
      UI.renderBattle();
      await sleep(500);
    }
    finishAction();
  }

  async function doFlee(actor) {
    B.menuMode = 'idle';
    UI.renderBattle();
    await sleep(200);
    const aliveEnemies = B.enemies.filter(e => e.alive);
    const avgEnemySpd = aliveEnemies.reduce((s, e) => s + e.spd, 0) / Math.max(1, aliveEnemies.length);
    const fleeChance = clamp(0.5 + (actor.spd - avgEnemySpd) * 0.02, 0.3, 0.85);
    if (RNG.chance(fleeChance)) {
      Sound.fleeSuccess();
      addLog(`🏃 ${actor.name} bỏ chạy thành công!`, 'flee-success');
      await sleep(500);
      B.over = true;
      if (B.resolveInput) { const r = B.resolveInput; B.resolveInput = null; r(); }
      for (const bp of B.party) {
        const gp = G.party.find(p => p.id === bp.id);
        if (gp) { gp.hp = bp.hp; gp.mp = bp.mp; gp.alive = bp.alive; }
      }
      await sleep(500);
      returnToDungeon('flee');
      dLog('🏃 Đã bỏ chạy về dungeon. Khám phá thêm để tìm item khắc chế!', 'info');
    } else {
      Sound.fleeFail();
      addLog(`❌ ${actor.name} không chạy được!`, 'flee-fail');
      await sleep(400);
      finishAction();
    }
  }

  async function doDefend(actor) {
    B.menuMode = 'idle';
    actor.guarding = true;
    Sound.buff();
    addLog(`🛡️ ${actor.name} phòng thủ.`);
    UI.renderBattle();
    await sleep(280);
    Dialogue.battle('defend', actor.id);
    finishAction();
  }

  async function executeSkill(actor, key, target) {
    const sk = Data.SKILLS[key];
    actor.mp -= sk.mp;
    B.menuMode = 'idle';
    UI.renderBattle();
    Dialogue.battle('skill', actor.id);
    await sleep(140);
    switch (key) {
      case 'focus': actor.focus = 1; Sound.buff(); addLog(`🔆 ${actor.name} tập trung!`); break;
      case 'guard': actor.guarding = true; Sound.buff(); addLog(`🛡️ ${actor.name} phòng thủ.`); break;
      case 'cure': case 'cura': {
        const heal = Math.round(sk.power + Equipment.statsOf(actor).mag * 1.2);
        target.hp = clamp(target.hp + heal, 0, target.maxHp);
        UI.floatText(target, '+' + heal, '#5ceb9a'); Sound.heal();
        addLog(`💚 ${actor.name} ${sk.name} → ${target.name} +${heal} HP.`);
        break;
      }
      case 'protect': target.protect = 3; Sound.buff(); addLog(`🛡️ ${actor.name} Protect → ${target.name}.`); break;
      case 'raise':
        target.alive = true;
        target.hp = Math.floor(target.maxHp * 0.25);
        target.guarding = false;
        Sound.heal();
        addLog(`✨ ${actor.name} Raise → ${target.name} hồi sinh!`);
        break;
      case 'steal': {
        if (RNG.chance(0.6)) {
          const item = RNG.chance(0.7) ? 'potion' : 'ether';
          G.items[item]++;
          Sound.confirm();
          addLog(`💰 ${actor.name} lấy ${Data.ITEMS[item].name}!`);
          UI.floatText(actor, '+1', '#ffd84d');
        } else { Sound.miss(); addLog(`❌ ${actor.name} không lấy được gì.`); }
        break;
      }
      case 'rapid': {
        for (let i = 0; i < 2; i++) {
          if (!target.alive) break;
          UI.attackFx(actor);
          await sleep(140);
          const dmg = Combat.calcPhysicalDamage(actor, target, 0.6);
          target.hp = Math.max(0, target.hp - dmg);
          UI.hurtFx(target); UI.floatText(target, '-' + dmg, '#ff6b6b');
          Sound.hit();
          addLog(`⚡ ${actor.name} đánh nhanh ${target.name}! ${dmg} sát thương.`);
          if (target.hp <= 0 && target.alive) { target.alive = false; Sound.death(); addLog(`💀 ${target.name} gục!`); }
          UI.renderBattle();
          await sleep(220);
        }
        break;
      }
    }
    UI.renderBattle();
    await sleep(280);
    finishAction();
  }

  async function useItem(actor, key, target) {
    G.items[key]--;
    B.menuMode = 'idle';
    UI.renderBattle();
    Dialogue.battle('item', actor.id);
    await sleep(140);
    if (key === 'potion') {
      target.hp = clamp(target.hp + 120, 0, target.maxHp);
      UI.floatText(target, '+120', '#5ceb9a'); Sound.heal();
      addLog(`🧪 ${actor.name} Potion → ${target.name} +120 HP.`);
    } else if (key === 'ether') {
      target.mp = clamp(target.mp + 30, 0, target.maxMp);
      UI.floatText(target, '+30 MP', '#7db3ff'); Sound.heal();
      addLog(`🧪 ${actor.name} Ether → ${target.name} +30 MP.`);
    } else if (key === 'phoenix') {
      target.alive = true;
      target.hp = Math.floor(target.maxHp * 0.3);
      Sound.heal();
      addLog(`🪶 ${actor.name} Phoenix → ${target.name} hồi sinh!`);
    }
    UI.renderBattle();
    await sleep(300);
    finishAction();
  }

  async function enemyAct(e) {
    await sleep(320);
    const targets = B.party.filter(p => p.alive);
    if (!targets.length) return;
    if (e.ai === 'king' && RNG.chance(0.28)) {
      e.atk += 5; Sound.buff();
      addLog(`👑 ${e.name} gầm lên! ATK tăng!`);
      UI.renderBattle(); await sleep(500);
      return;
    }
    let mult = 1, label = 'tấn công';
    if (e.ai === 'black' && RNG.chance(0.35)) { mult = 1.7; label = 'đòn mạnh lên'; }
    const target = RNG.pick(targets);
    UI.attackFx(e);
    await sleep(200);
    const dmg = Combat.calcPhysicalDamage(e, target, mult);
    target.hp = Math.max(0, target.hp - dmg);
    Dialogue.battle('hurt', target.id);
    UI.hurtFx(target); UI.floatText(target, '-' + dmg, '#ff6b6b'); Sound.hit();
    addLog(`👺 ${e.name} ${label} ${target.name}! ${dmg} sát thương.`);
    if (target.hp <= 0 && target.alive) {
      target.alive = false; target.guarding = false; target.protect = 0; target.focus = 0;
      Sound.death(); addLog(`💀 ${target.name} gục ngã!`);
    }
    UI.renderBattle();
    await sleep(220);
  }

  async function endBattle(win) {
    B.over = true; B.currentActorId = null;
    UI.renderBattle();
    await sleep(700);
    if (win) Sound.victory(); else Sound.defeat();
    for (const bp of B.party) {
      const gp = G.party.find(p => p.id === bp.id);
      if (gp) { gp.hp = bp.hp; gp.mp = bp.mp; gp.alive = bp.alive; }
    }
    if (win) {
      const gold = B.enemies.reduce((s, e) => s + Math.round(Combat.enemyMaxHp(e) * 0.06 + 3 + B.round * 2), 0);
      G.gold += gold;
      G.totalKills += B.enemies.length;
      const progression = awardBattleExperience(B.enemies);
      const drops = [];
      const elemDrops = [];
      if (RNG.chance(0.4)) { G.items.potion++; drops.push('🧪 Potion'); }
      if (RNG.chance(0.25)) { G.items.ether++; drops.push('✨ Ether'); }
      if (RNG.chance(0.08)) { G.items.phoenix++; drops.push('🪶 Phoenix Down'); }
      if (RNG.chance(0.5)) {
        const elemKeys = Object.keys(Data.ELEM_ITEMS);
        const key = RNG.pick(elemKeys);
        G.elemItems[key] = (G.elemItems[key] || 0) + 1;
        const it = Data.ELEM_ITEMS[key];
        elemDrops.push(`${Data.ELEMENTS[it.element].icon} ${it.name}`);
      }
      UI.showRewardModal(gold, drops, elemDrops, progression.experience, progression.levelUps);
    } else {
      Dialogue.battle('defeat');
      $('#overlay').classList.remove('hidden');
      $('#overlay-box').innerHTML = `
        <h2>💀 THẤT BẠI...</h2>
        <p>Cả đội gục ngã tại tầng ${G.floor}.<br>Sâu nhất: tầng ${G.deepestFloor}.</p>
        <button class="cmd" id="ovRestart"><span>▶ Chơi lại</span></button>
        <button class="cmd" id="ovLoad"><span>📂 Tải save</span></button>
      `;
      $('#ovRestart').onclick = () => { localStorage.removeItem(SAVE_KEY); $('#overlay').classList.add('hidden'); newGame(); };
      $('#ovLoad').onclick = () => { $('#overlay').classList.add('hidden'); if (!loadGame()) { dLog('❌ Không có save!', 'danger'); newGame(); } };
    }
  }

  function returnToDungeon(dialogueTopic = 'return') {
    B = null;
    UI.switchScene('dungeon');
    UI.renderDungeon();
    Dialogue.map(dialogueTopic);
  }

  function addLog(msg, cls = '') {
    B.log.push({ msg, cls });
    if (B.log.length > 20) B.log.shift();
    UI.renderLog();
  }

  return {
    moveTo, startBattle, pickTarget, cancelTarget,
    doAttackPart, doDefend, executeSkill, useItem, useElemItem, doFlee,
    returnToDungeon, addLog, enterTarget, finishAction, playerAct,
    descendFloor, ascendFloor,
  };
})();

/* ============ 14. CODEX (sổ tay lore) ============ */
const Codex = (() => {
  const TABS = [
    { id: 'characters', label: '👥 Nhân vật', title: 'HỒ SƠ NHÂN VẬT' },
    { id: 'monsters',   label: '👹 Quái vật', title: 'SỔ TAY QUÁI VẬT' },
    { id: 'items',      label: '🎒 Vật phẩm', title: 'SỔ TAY VẬT PHẨM' },
    { id: 'story',      label: '📜 Cốt truyện', title: 'BIÊN NIÊN SỬ' },
  ];
  const PART_LABEL = { head: 'Đầu', torso: 'Thân', arms: 'Tay', legs: 'Chân' };
  let tab = 'characters';
  let detail = null;
  const revealed = { monsters: false, story: false };

  const loreRoot = () => window.Lore || {};
  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  const seenMonster = id => revealed.monsters || !!(G && G.seenEnemies && G.seenEnemies[id]);
  const floorReached = () => (G && G.deepestFloor) || 1;

  function entries() {
    const L = loreRoot();
    if (tab === 'characters') {
      return Object.keys(L.characters || {}).map(id => {
        const c = L.characters[id];
        return { id, icon: c.icon || '👤', name: c.name || id, sub: c.title || '', locked: false };
      });
    }
    if (tab === 'monsters') {
      return Data.ENEMY_BASE.map(e => {
        const seen = seenMonster(e.id);
        const cls = Data.ENEMY_CLASSES[e.enemyClass] || {};
        const lore = ((L.monsters || {})[e.id]) || {};
        return {
          id: e.id,
          icon: seen ? e.sprite : '❔',
          name: seen ? e.name : '???',
          sub: seen ? (lore.title || cls.name || '') : 'Chưa chạm trán',
          locked: !seen,
        };
      });
    }
    if (tab === 'story') {
      return (((L.story || {}).chapters) || []).map(c => {
        const open = floorReached() >= c.floor || revealed.story;
        return {
          id: c.id,
          icon: open ? '📜' : '🔒',
          name: open ? c.title : 'Chương bị niêm phong',
          sub: open ? 'Mở ở tầng ' + c.floor : 'Cần xuống tầng ' + c.floor,
          locked: !open,
        };
      });
    }
    const out = [];
    for (const key in Data.ITEMS) {
      out.push({ id: key, type: 'consumable', icon: Data.ITEMS[key].icon, name: Data.ITEMS[key].name, sub: 'Tiêu hao' });
    }
    for (const key in Data.ELEM_ITEMS) {
      const it = Data.ELEM_ITEMS[key];
      out.push({ id: key, type: 'elem', icon: it.icon, name: it.name, sub: 'Nguyên tố · ' + Data.ELEMENTS[it.element].name });
    }
    for (const key in Data.WEAPONS) {
      out.push({ id: key, type: 'weapon', icon: Data.WEAPONS[key].icon, name: Data.WEAPONS[key].name, sub: 'Vũ khí · ' + Data.WEAPONS[key].jobs.join(', ') });
    }
    for (const key in Data.ARMORS) {
      out.push({ id: key, type: 'armor', icon: Data.ARMORS[key].icon, name: Data.ARMORS[key].name, sub: 'Giáp · ' + Data.ARMORS[key].jobs.join(', ') });
    }
    return out;
  }

  function statRow(pairs) {
    return '<div class="codex-stats">' + pairs
      .filter(p => p[1] !== undefined && p[1] !== null && p[1] !== '')
      .map(p => `<div>${esc(p[0])}<b>${esc(p[1])}</b></div>`).join('') + '</div>';
  }

  function characterDetail(id) {
    const c = ((loreRoot().characters) || {})[id];
    if (!c) return '<div class="cd-locked">Chưa có hồ sơ cho nhân vật này.</div>';
    const tpl = Data.PARTY_TPL.find(p => p.id === id) || {};
    let html = `<div class="cd-sprite">${esc(c.icon || '👤')}</div>
      <h3>${esc(c.name || id)}</h3><div class="cd-sub">${esc(c.title || '')}</div>`;
    if (c.quote) html += `<div class="cd-quote">“${esc(c.quote)}”</div>`;
    html += statRow([['CLASS', tpl.job], ['HP', tpl.maxHp], ['MP', tpl.maxMp],
                     ['ATK', tpl.atk], ['DEF', tpl.def], ['MAG', tpl.mag]]);
    if (c.desc) html += `<p>${esc(c.desc)}</p>`;
    (c.backstory || []).forEach(p => { html += `<p>${esc(p)}</p>`; });
    return html;
  }

  function monsterDetail(id) {
    const base = Data.ENEMY_BASE.find(e => e.id === id) || {};
    if (!seenMonster(id)) {
      return '<div class="cd-locked">Bạn chưa chạm trán sinh vật này.<br>Xuống sâu hơn để ghi tên nó vào sổ tay.</div>';
    }
    const m = ((loreRoot().monsters) || {})[id] || {};
    const cls = Data.ENEMY_CLASSES[base.enemyClass] || {};
    const el = Data.ELEMENTS[cls.weaknessElement] || {};
    const parts = ((base.weakness && base.weakness.parts) || []).map(k => PART_LABEL[k] || k).join(', ');
    const resist = base.resistance ? (Data.ELEMENTS[base.resistance.element] || {}).name : '';
    let html = `<div class="cd-sprite">${esc(base.sprite || '👹')}</div>
      <h3>${esc(base.name || id)}</h3><div class="cd-sub">${esc(m.title || cls.name || '')}</div>`;
    html += statRow([['HP', base.hp], ['ATK', base.atk], ['DEF', base.def], ['SPD', base.spd],
                     ['YẾU', el.icon ? el.icon + ' ' + el.name : ''], ['KHÁNG', resist]]);
    if (parts) html += `<p><b>Điểm yếu bộ phận:</b> ${esc(parts)}</p>`;
    if (m.desc) html += `<p>${esc(m.desc)}</p>`;
    (m.lore || []).forEach(p => { html += `<p>${esc(p)}</p>`; });
    if (m.tactic) html += `<div class="cd-quote">Chiến thuật: ${esc(m.tactic)}</div>`;
    return html;
  }

  function itemDetail(id, type) {
    const L = ((loreRoot().items) || {})[id] || {};
    let data, group, stats;
    if (type === 'elem') {
      data = Data.ELEM_ITEMS[id]; group = 'Nguyên tố';
      const el = data ? Data.ELEMENTS[data.element] || {} : {};
      stats = [['SỨC MẠNH', data && data.power], ['HỆ', el.name], ['GIÁ GỐC', data && data.price]];
    } else if (type === 'weapon') {
      data = Data.WEAPONS[id]; group = 'Vũ khí';
      stats = [['ATK', data && data.atk], ['MAG', data && data.mag], ['GIÁ GỐC', data && data.price], ['DÙNG BỞI', data && data.jobs.join(', ')]];
    } else if (type === 'armor') {
      data = Data.ARMORS[id]; group = 'Giáp';
      stats = [['DEF', data && data.def], ['SPR', data && data.spr], ['GIÁ GỐC', data && data.price], ['DÙNG BỞI', data && data.jobs.join(', ')]];
    } else {
      data = Data.ITEMS[id]; group = 'Tiêu hao';
      stats = [['GIÁ GỐC', data && data.price], ['CÔNG DỤNG', data && data.desc]];
    }
    if (!data) return '<div class="cd-locked">Chưa có dữ liệu vật phẩm.</div>';
    let html = `<div class="cd-sprite">${esc(data.icon || '🎒')}</div>
      <h3>${esc(data.name)}</h3><div class="cd-sub">${esc(group)}</div>`;
    html += statRow(stats);
    if (L.flavor) html += `<div class="cd-quote">${esc(L.flavor)}</div>`;
    if (L.lore) html += `<p>${esc(L.lore)}</p>`;
    return html;
  }

  function storyDetail(id) {
    const ch = (((loreRoot().story) || {}).chapters || []).find(c => c.id === id);
    if (!ch) return '<div class="cd-locked">Chưa có chương này.</div>';
    if (floorReached() < ch.floor && !revealed.story) {
      return `<div class="cd-locked">Chương này còn bị niêm phong.<br>Xuống tới tầng ${esc(ch.floor)} để mở.</div>`;
    }
    let html = `<h3>${esc(ch.title)}</h3><div class="cd-sub">Mở ở tầng ${esc(ch.floor)}</div>`;
    (ch.text || []).forEach(p => { html += `<p>${esc(p)}</p>`; });
    return html;
  }

  function detailHTML() {
    if (detail.kind === 'characters') return characterDetail(detail.id);
    if (detail.kind === 'monsters') return monsterDetail(detail.id);
    if (detail.kind === 'story') return storyDetail(detail.id);
    return itemDetail(detail.id, detail.type);
  }

  function render() {
    const box = $('#codexBox');
    if (!box) return;
    const t = TABS.find(x => x.id === tab) || TABS[0];
    let html = `<div class="modal-title">📖 SỔ TAY</div>
      <div class="modal-sub">${t.title} · v1.3</div>`;
    if (detail) {
      html += `<div class="codex-detail">${detailHTML()}</div>`;
      html += `<button class="cmd" id="codexBack" style="justify-content:center;margin-top:10px"><span>◀ Quay lại</span></button>`;
    } else {
      html += '<div class="codex-tabs">' + TABS.map(x =>
        `<button class="codex-tab ${x.id === tab ? 'active' : ''}" data-tab="${x.id}">${x.label}</button>`).join('') + '</div>';
      const list = entries();
      const showReveal = tab === 'monsters' || tab === 'story';
      const isReveal = !!revealed[tab];
      html += `<div class="codex-tabs-row"><span class="codex-count">${list.length} MỤC</span>`
        + (showReveal
          ? `<button class="codex-reveal ${isReveal ? 'on' : ''}" id="codexReveal">${isReveal ? '👁 Đang hiện hết' : '👁 Hiện toàn bộ'}</button>`
          : '') + '</div>';
      html += '<div class="codex-list">' + (list.length
        ? list.map(e => `<button class="codex-item ${e.locked ? 'locked' : ''}" data-entry="${e.id}" data-kind="${tab}" data-type="${e.type || ''}">
             <span class="ci-icon">${esc(e.icon)}</span>
             <span class="ci-body"><span class="ci-name">${esc(e.name)}</span><span class="ci-sub">${esc(e.sub)}</span></span>
             <span class="ci-arrow">▶</span>
           </button>`).join('')
        : '<div class="cmd-hintbox">Chưa có nội dung.</div>') + '</div>';
      html += '<button class="cmd" id="codexClose" style="justify-content:center"><span>◀ Đóng</span></button>';
    }
    box.innerHTML = html;
    bind();
  }

  function bind() {
    const box = $('#codexBox');
    box.querySelectorAll('[data-tab]').forEach(b => {
      b.onclick = () => { tab = b.dataset.tab; detail = null; Sound.select(); render(); };
    });
    box.querySelectorAll('[data-entry]').forEach(b => {
      b.onclick = () => {
        detail = { kind: b.dataset.kind, id: b.dataset.entry, type: b.dataset.type };
        Sound.confirm();
        render();
      };
    });
    const reveal = $('#codexReveal');
    if (reveal) reveal.onclick = () => { revealed[tab] = !revealed[tab]; Sound.select(); render(); };
    const back = $('#codexBack');
    if (back) back.onclick = () => { detail = null; Sound.cancel(); render(); };
    const close = $('#codexClose');
    if (close) close.onclick = () => closeCodex();
  }

  function open() {
    detail = null;
    render();
    $('#codexModal').classList.remove('hidden');
    Sound.select();
  }

  function closeCodex() {
    $('#codexModal').classList.add('hidden');
    Sound.cancel();
  }

  return { open, close: closeCodex, render, get tab() { return tab; }, get detail() { return detail; } };
})();

/* ============ 12. WIRE ============ */
$('#bodyModalCancel').onclick = () => { Sound.cancel(); UI.closeBodyModal(); UI.renderBattle(); };
$('#soundToggle').onclick = () => {
  Sound.enabled = !Sound.enabled;
  const t = Sound.enabled ? '🔊' : '🔇';
  $('#soundToggle').textContent = t;
  $('#dSoundToggle').textContent = t;
  $('#soundToggle').classList.toggle('off', !Sound.enabled);
  if (Sound.enabled) Sound.select();
};
$('#dSoundToggle').onclick = () => $('#soundToggle').click();
$('#saveBtn').onclick = () => saveGame();
$('#codexBtn').onclick = () => Codex.open();

/* ============ 13. BOOT ============ */
function boot() {
  if (!loadGame()) {
    newGame();
    dLog('🏰 Chào mừng! Đi tới 🪜 để xuống tầng.', 'highlight');
    dLog('💡 🏪 = shop mỗi tầng. 🔺 = đi lên tầng cũ.', 'info');
    dLog('🔥 Nhặt item khắc chế để đánh quái!', 'info');
    dLog('📖 Mở sổ tay để đọc hồ sơ, quái vật và cốt truyện.', 'info');
  }
}
boot();
