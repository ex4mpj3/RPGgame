const Arm = require('./weapons/Arm');

class Player {
  constructor(position, name) {
    this.life = 100;
    this.magic = 20;
    this.speed = 1;
    this.attack = 10;
    this.agility = 5;
    this.luck = 10;
    this.description = 'Игрок';
    this.weapon = new Arm();
    this.position = position;
    this.name = name;
    this.maxLife = this.life;
    this.maxMagic = this.magic;
    this.weaponProgression = [Arm];
    this.receivedAttacks = 0;
  }

  getLuck() {
    return (Math.random() * 100 + this.luck) / 100;
  }

  getDamage(distance) {
    if (distance > this.weapon.range || distance <= 0) {
      return 0;
    }

    return (this.attack + this.weapon.getDamage()) * this.getLuck() / distance;
  }

  takeDamage(damage) {
    this.life = Math.max(0, this.life - Math.max(0, damage));
    return this.life;
  }

  isDead() {
    return this.life === 0;
  }

  moveLeft(distance) {
    const movement = Math.min(Math.abs(distance), this.speed);
    this.position -= movement;
    return this.position;
  }

  moveRight(distance) {
    const movement = Math.min(Math.abs(distance), this.speed);
    this.position += movement;
    return this.position;
  }

  move(distance) {
    if (distance < 0) {
      return this.moveLeft(this.speed);
    }

    return this.moveRight(this.speed);
  }

  isAttackBlocked() {
    return this.getLuck() > (100 - this.luck) / 100;
  }

  dodged() {
    return this.getLuck() > (100 - this.agility - this.speed * 3) / 100;
  }

  takeAttack(damage) {
    this.receivedAttacks += 1;

    if (this.isAttackBlocked()) {
      this.weapon.takeDamage(damage);
      this.checkWeapon();
      return 'blocked';
    }

    if (this.dodged()) {
      return 'dodged';
    }

    this.takeDamage(damage);
    return 'hit';
  }

  checkWeapon() {
    if (!this.weapon.isBroken()) {
      return this.weapon;
    }

    const currentIndex = this.weaponProgression.findIndex((WeaponClass) => {
      return this.weapon instanceof WeaponClass;
    });

    if (currentIndex >= 0 && currentIndex < this.weaponProgression.length - 1) {
      const NextWeapon = this.weaponProgression[currentIndex + 1];
      this.weapon = new NextWeapon();
    }

    return this.weapon;
  }

  tryAttack(enemy) {
    if (!enemy || enemy.isDead()) {
      return 0;
    }

    const distance = Math.abs(this.position - enemy.position);

    if (distance > this.weapon.range) {
      return 0;
    }

    this.weapon.takeDamage(10 * this.getLuck());

    const attackDistance = distance === 0 ? 1 : distance;
    let damage = this.getDamage(attackDistance);

    if (this.position === enemy.position) {
      enemy.position += 1;
      damage *= 2;
    }

    enemy.takeAttack(damage);
    this.checkWeapon();
    return damage;
  }

  chooseEnemy(players) {
    const enemies = players.filter((player) => {
      return player !== this && !player.isDead();
    });

    if (enemies.length === 0) {
      return null;
    }

    return enemies.reduce((weakest, player) => {
      return player.life < weakest.life ? player : weakest;
    });
  }

  moveToEnemy(enemy) {
    if (!enemy || this.position === enemy.position) {
      return this.position;
    }

    const direction = enemy.position > this.position ? 1 : -1;
    const distance = Math.min(this.speed, Math.abs(enemy.position - this.position));
    return this.move(direction * distance);
  }

  turn(players) {
    if (this.isDead()) {
      return null;
    }

    const enemy = this.chooseEnemy(players);

    if (!enemy) {
      return null;
    }

    this.moveToEnemy(enemy);
    return this.tryAttack(enemy);
  }
}

module.exports = Player;
