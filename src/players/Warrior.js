const Player = require('../Player');
const Sword = require('../weapons/Sword');
const Knife = require('../weapons/Knife');
const Arm = require('../weapons/Arm');

class Warrior extends Player {
  constructor(position, name) {
    super(position, name);
    this.life = 120;
    this.speed = 2;
    this.description = 'Воин';
    this.weapon = new Sword();
    this.maxLife = this.life;
    this.weaponProgression = [Sword, Knife, Arm];
  }

  takeDamage(damage) {
    if (this.life < this.maxLife * 0.5 && this.magic > 0 && this.getLuck() > 0.8) {
      const magicDamage = Math.min(this.magic, damage);
      this.magic -= magicDamage;
      const remainingDamage = damage - magicDamage;

      if (remainingDamage > 0) {
        super.takeDamage(remainingDamage);
      }

      return this.life;
    }

    return super.takeDamage(damage);
  }
}

module.exports = Warrior;
