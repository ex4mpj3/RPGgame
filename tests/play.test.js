
const play = require('../src/play');
const Player = require('../src/Player');

describe('play', () => {
  beforeEach(() => {
    jest.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('returns the only living player', () => {
    const winner = new Player(0, 'Победитель');
    const loser = new Player(1, 'Побеждённый');

    loser.takeDamage(100);

    expect(play([winner, loser])).toBe(winner);
  });

  test('returns null when all players are defeated', () => {
    const first = new Player(0, 'Первый');
    const second = new Player(1, 'Второй');

    first.takeDamage(100);
    second.takeDamage(100);

    expect(play([first, second])).toBeNull();
  });

  test('returns null when there are no players', () => {
    expect(play([])).toBeNull();
  });

  test('returns null when round limit is zero', () => {
    const first = new Player(0, 'Первый');
    const second = new Player(1, 'Второй');

    expect(play([first, second], { maxRounds: 0 })).toBeNull();
  });

  test('returns the only survivor when round limit is zero', () => {
    const winner = new Player(0, 'Победитель');
    const loser = new Player(1, 'Побеждённый');

    loser.takeDamage(100);

    expect(play([winner, loser], { maxRounds: 0 })).toBe(winner);
  });

  test('returns null when round limit is exhausted', () => {
    const first = new Player(0, 'Первый');
    const second = new Player(1, 'Второй');

    expect(play([first, second], { maxRounds: 1 })).toBeNull();
  });
});
