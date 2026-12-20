const Weapon = require('../src/Weapon');
const Arm = require('../src/weapons/Arm');
const Bow = require('../src/weapons/Bow');
const Sword = require('../src/weapons/Sword');
const Knife = require('../src/weapons/Knife');
const Staff = require('../src/weapons/Staff');
const LongBow = require('../src/weapons/LongBow');
const Axe = require('../src/weapons/Axe');
const StormStaff = require('../src/weapons/StormStaff');

describe('Weapon', () => {
  test('stores weapon characteristics', () => {
    const weapon = new Weapon('Тест', 20, 10, 1);
    expect(weapon).toMatchObject({ name: 'Тест', attack: 20, durability: 10, initDurability: 10, range: 1 });
  });

  test('reduces durability without going below zero', () => {
    const weapon = new Weapon('Тест', 20, 10, 1);
    weapon.takeDamage(5);
    expect(weapon.durability).toBe(5);
    weapon.takeDamage(50);
    expect(weapon.durability).toBe(0);
  });

  test('does not damage an infinite durability weapon', () => {
    const arm = new Arm();
    arm.takeDamage(20);
    expect(arm.durability).toBe(Infinity);
    expect(arm.isBroken()).toBe(false);
  });

  test('reduces damage below thirty percent durability', () => {
    const bow = new Bow();
    bow.takeDamage(150);
    expect(bow.getDamage()).toBe(5);
    bow.takeDamage(50);
    expect(bow.getDamage()).toBe(0);
  });

  test('creates all weapon variants with expected values', () => {
    expect(new Sword().attack).toBe(25);
    expect(new Knife().durability).toBe(300);
    expect(new Staff().range).toBe(2);
    expect(new LongBow()).toMatchObject({ attack: 15, range: 4, durability: 200 });
    expect(new Axe()).toMatchObject({ attack: 27, durability: 800, range: 1 });
    expect(new StormStaff()).toMatchObject({ attack: 10, range: 3, durability: 300 });
  });
});
