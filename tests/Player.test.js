const Player = require('../src/Player');
const Warrior = require('../src/players/Warrior');
const Archer = require('../src/players/Archer');
const Mage = require('../src/players/Mage');
const Dwarf = require('../src/players/Dwarf');
const Crossbowman = require('../src/players/Crossbowman');
const Demiurge = require('../src/players/Demiurge');
const Arm = require('../src/weapons/Arm');
const Knife = require('../src/weapons/Knife');

const originalRandom = Math.random;

afterEach(() => {
  Math.random = originalRandom;
});

describe('Player', () => {
  test('uses default characteristics and calculates luck', () => {
    Math.random = () => 0.5;
    const player = new Player(10, 'Тест');
    expect(player.getLuck()).toBe(0.6);
    expect(player).toMatchObject({ life: 100, magic: 20, speed: 1, attack: 10, agility: 5, luck: 10 });
  });

  test('calculates damage and checks weapon range', () => {
    Math.random = () => 0.5;
    const player = new Player(0, 'Тест');
    expect(player.getDamage(1)).toBeCloseTo(6.6);
    expect(player.getDamage(2)).toBe(0);
  });

  test('takes damage and detects death', () => {
    const player = new Player(0, 'Тест');
    player.takeDamage(150);
    expect(player.life).toBe(0);
    expect(player.isDead()).toBe(true);
  });

  test('moves no farther than speed', () => {
    const player = new Warrior(6, 'Воин');
    player.moveLeft(5);
    expect(player.position).toBe(4);
    player.moveRight(10);
    expect(player.position).toBe(6);
    player.move(-1);
    expect(player.position).toBe(4);
  });

  test('can block and dodge based on luck', () => {
    Math.random = () => 0.99;
    const player = new Warrior(0, 'Воин');
    expect(player.isAttackBlocked()).toBe(true);
    expect(player.dodged()).toBe(true);
  });

  test('replaces broken weapon with the next weapon', () => {
    const player = new Warrior(0, 'Воин');
    player.weapon.takeDamage(500);
    player.checkWeapon();
    expect(player.weapon).toBeInstanceOf(Knife);
  });

  test('selects the weakest living enemy', () => {
    const player = new Player(0, 'Игрок');
    const strong = new Player(1, 'Сильный');
    const weak = new Player(2, 'Слабый');
    weak.life = 10;
    expect(player.chooseEnemy([player, strong, weak])).toBe(weak);
    expect(player.chooseEnemy([player])).toBeNull();
  });

  test('moves toward enemy and attacks when in range', () => {
    Math.random = () => 0.5;
    const player = new Warrior(0, 'Воин');
    const enemy = new Player(3, 'Враг');
    player.moveToEnemy(enemy);
    expect(player.position).toBe(2);
    expect(player.tryAttack(enemy)).toBeGreaterThan(0);
    player.moveToEnemy(enemy);
    player.tryAttack(enemy);
    expect(enemy.life).toBeLessThan(100);
  });

  test('uses the special archer damage formula', () => {
    Math.random = () => 0.5;
    const archer = new Archer(0, 'Лучник');
    expect(archer.getDamage(3)).toBeCloseTo(9);
  });

  test('warrior can spend magic instead of life below half health', () => {
    Math.random = () => 0.99;
    const warrior = new Warrior(0, 'Воин');
    warrior.life = 50;
    warrior.takeDamage(5);
    expect(warrior.magic).toBe(15);
    expect(warrior.life).toBe(50);
  });

  test('mage spends magic and receives half damage while magic is above half', () => {
    const mage = new Mage(0, 'Маг');
    mage.takeDamage(20);
    expect(mage.life).toBe(60);
    expect(mage.magic).toBe(88);
  });

  test('creates enhanced fighters with expected characteristics', () => {
    expect(new Dwarf(0, 'Гном')).toMatchObject({ life: 130, attack: 15, luck: 20 });
    expect(new Crossbowman(0, 'Арбалетчик')).toMatchObject({ life: 85, attack: 8, agility: 20, luck: 15 });
    expect(new Demiurge(0, 'Демиург')).toMatchObject({ life: 80, magic: 120, attack: 6, luck: 12 });
  });

  test('demiurge can increase damage while magic remains', () => {
    Math.random = () => 0.99;
    const demiurge = new Demiurge(0, 'Демиург');
    const damage = demiurge.getDamage(1);
    expect(damage).toBeGreaterThan(0);
  });

  test('dwarf applies its sixth-hit reduction', () => {
    Math.random = () => 0.5;
    const dwarf = new Dwarf(0, 'Гном');
    for (let hit = 0; hit < 5; hit += 1) {
      dwarf.takeAttack(1);
    }
    const lifeBeforeSixthHit = dwarf.life;
    dwarf.takeAttack(20);
    expect(dwarf.life).toBe(lifeBeforeSixthHit - 10);
  });
});
