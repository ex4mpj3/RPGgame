const Player = require('../Player');
const Staff = require('../weapons/Staff');
const Knife = require('../weapons/Knife');
const Arm = require('../weapons/Arm');

class Mage extends Player {
  constructor(position, name) {
    super(position, name);
    this.life = 70;
    this.magic = 100;
    this.attack = 5;
    this.agility = 8;
    this.description = 'Маг';
    this.weapon = new Staff();
    this.maxLife = this.life;
    this.maxMagic = this.magic;
    this.weaponProgression = [Staff, Knife, Arm];
  }

  takeDamage(damage) {
    if (this.magic > this.maxMagic * 0.5) {
      this.magic = Math.max(0, this.magic - 12);
      return super.takeDamage(damage / 2);
    }

    return super.takeDamage(damage);
  }
}

module.exports = Mage;
