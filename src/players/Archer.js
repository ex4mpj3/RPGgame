const Player = require('../Player');
const Bow = require('../weapons/Bow');
const Knife = require('../weapons/Knife');
const Arm = require('../weapons/Arm');

class Archer extends Player {
  constructor(position, name) {
    super(position, name);
    this.life = 80;
    this.magic = 35;
    this.attack = 5;
    this.agility = 10;
    this.description = 'Лучник';
    this.weapon = new Bow();
    this.maxLife = this.life;
    this.maxMagic = this.magic;
    this.weaponProgression = [Bow, Knife, Arm];
  }

  getDamage(distance) {
    if (distance > this.weapon.range || distance <= 0) {
      return 0;
    }

    return (this.attack + this.weapon.getDamage()) * this.getLuck() * distance / this.weapon.range;
  }
}

module.exports = Archer;
