const Weapon = require('./Weapon');
const Player = require('./Player');
const play = require('./play');

const weapons = {
  Arm: require('./weapons/Arm'),
  Bow: require('./weapons/Bow'),
  Sword: require('./weapons/Sword'),
  Knife: require('./weapons/Knife'),
  Staff: require('./weapons/Staff'),
  LongBow: require('./weapons/LongBow'),
  Axe: require('./weapons/Axe'),
  StormStaff: require('./weapons/StormStaff')
};

const players = {
  Warrior: require('./players/Warrior'),
  Archer: require('./players/Archer'),
  Mage: require('./players/Mage'),
  Dwarf: require('./players/Dwarf'),
  Crossbowman: require('./players/Crossbowman'),
  Demiurge: require('./players/Demiurge')
};

module.exports = {
  Weapon,
  Player,
  play,
  ...weapons,
  ...players
};

if (require.main === module) {
  const fighters = [
    new players.Warrior(0, 'Алёша Попович'),
    new players.Archer(4, 'Леголас'),
    new players.Mage(8, 'Гендальф')
  ];

  play(fighters);
}
