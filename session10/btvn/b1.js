const Cauthu = {
  name: "Messi",
  type: "Forward",
  age: 36,
  win: 25,
  goal: 15,
  total: 40,
};
const showPlayerInfo = (players) => {
  console.log(`    ------ cầu thủ ------
    Tên: ${players.name}
    Vị trí: ${players.type}
    Tuổi: ${players.age}
    Bàn thắng mùa này: ${players.win}
    Kiến tạo mùa này: ${players.goal}

    tổng đóng góp: ${players.total}`);
};
showPlayerInfo(Cauthu);
