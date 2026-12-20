function play(players, options = {}) {
  const maxRounds = options.maxRounds ?? 1000;
  let round = 0;

  while (round < maxRounds) {
    const alivePlayers = players.filter((player) => {
      return !player.isDead();
    });

    if (alivePlayers.length <= 1) {
      const winner = alivePlayers[0] || null;

      if (winner) {
        console.log(`Победитель: ${winner.name} (${winner.description})`);
      } else {
        console.log('В поединке нет победителя.');
      }

      return winner;
    }

    round += 1;
    console.log(`Раунд ${round}`);

    alivePlayers.forEach((player) => {
      const currentPlayers = players.filter((item) => {
        return !item.isDead();
      });

      if (!player.isDead() && currentPlayers.length > 1) {
        player.turn(currentPlayers);
      }
    });
  }

  const survivors = players.filter((player) => {
    return !player.isDead();
  });
  const winner = survivors.length === 1 ? survivors[0] : null;

  console.log(winner ? `Победитель: ${winner.name}` : 'Лимит раундов исчерпан.');
  return winner;
}

module.exports = play;
