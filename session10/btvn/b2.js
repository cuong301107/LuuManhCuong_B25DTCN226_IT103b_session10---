const player = {
  name: "De Bruyne",
  position: "Midfielder",
  goals: 8,
  assists: 25,
  matchesPlayed: 35,
  isKeyPlayer: false,
};

const addPerformanceScore = (players) => {
  performancePerMatch =
    (players.goals + players.assists) / players.matchesPlayed;
  // làm tròn
  performancePerMatch = Number(performancePerMatch.toFixed(2));

  players.performancePerMatch = performancePerMatch;
  if (performancePerMatch >= 1) {
    players.isKeyPlayer = true;
  }
};
addPerformanceScore(player);
console.log(player);
