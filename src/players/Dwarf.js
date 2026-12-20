const Warrior = require('./Warrior');
const Axe = require('../weapons/Axe');
const Knife = require('../weapons/Knife');
const Arm = require('../weapons/Arm');

class Dwarf extends Warrior {
  constructor(position, name) {
    super(position, name);
    this.life = 130;
    this.attack = 15;
    this.luck = 20;
    this.description = 'Гном';
    this.weapon = new Axe();
    this.maxLife = this.life;
    this.weaponProgression = [Axe, Knife, Arm];
  }

  takeDamage(damage) {
    if (this.receivedAttacks % 6 === 0 && this.receivedAttacks > 0 && this.getLuck() > 0.5) {
      return super.takeDamage(damage / 2);
    }

    return super.takeDamage(damage);
  }
}

module.exports = Dwarf;
