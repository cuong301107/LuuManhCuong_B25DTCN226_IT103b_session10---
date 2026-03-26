const players = [
  {
    name: "Messi",
    position: "Forward",
    age: 36,
    goals: 25,
    assists: 15,
    matches: 34,
  },
  {
    name: "Ronaldo",
    position: "Forward",
    age: 39,
    goals: 30,
    assists: 10,
    matches: 38,
  },
  {
    name: "Neymar",
    position: "Forward",
    age: 32,
    goals: 18,
    assists: 20,
    matches: 32,
  },
  {
    name: "De Bruyne",
    position: "Midfielder",
    age: 33,
    goals: 8,
    assists: 25,
    matches: 35,
  },
  {
    name: "Kante",
    position: "Midfielder",
    age: 33,
    goals: 2,
    assists: 5,
    matches: 36,
  },
  {
    name: "Van Dijk",
    position: "Defender",
    age: 33,
    goals: 5,
    assists: 3,
    matches: 33,
  },
  {
    name: "Alisson",
    position: "Goalkeeper",
    age: 31,
    goals: 0,
    assists: 1,
    matches: 37,
  },
];
let totalGoals = 0;

function getFilteredTotalGoals(minGoals, teamPlayers) {
  // so sánh goals của tất cả cầu thủ với minGoals
  for (let i = 0; i < teamPlayers.length; i++) {
    if (teamPlayers[i].goals > minGoals) {
      totalGoals += teamPlayers[i].goals;
    }
  }
}
let minGoals = 12;
getFilteredTotalGoals(minGoals, players);
console.log(
  `tổng bàn thắng của các cầu thủ có bàn thắng lớn hơn ${minGoals} là: ${totalGoals}`,
);
