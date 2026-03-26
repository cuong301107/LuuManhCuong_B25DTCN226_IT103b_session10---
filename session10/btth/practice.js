let squad = [
  { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },
  { id: 2, name: "Tran Van B", goals: 5, position: "MF" },
  { id: 3, name: "Le Van C", goals: 0, position: "DF" },
  { id: 4, name: "Pham Van D", goals: 12, position: "FW" },
  { id: 5, name: "Dang Van E", goals: 0, position: "GK" },
];
// hiển thị danh sách cầu thủ
const renderData = (spuads) => {
  spuads.forEach((spuad) => {
    console.log(
      ` Mã: ${squad.id} - ${squad.name}(${squad.position}):${spuad.goals} bàn `,
    );
  });
};
// thêm cầu thủ vào đầu mảng
const createPlayer = (player) => {
  const name = prompt(" nhập tên cầu thủ: ");
  const goals = prompt(" nhập bàn thắng: ");
  const position = prompt(" nhập vị trí: ");
  const id = squad.length + 1;

  // gom thông tin thành 1 đối tượng
  const newPlayer = {
    id,
    name,
    position,
    goals,
  }; 
};

const 

do {
  choie = prompt(`
 --- FOOTBALL MANAGER PRO ---
1. Xem đội hình
2. Thêm cầu thủ
3. Tìm kiếm (theo ID)
4. Cập nhật bàn thắng
5. Xóa cầu thủ (Chuyển nhượng)

0. Thoát`);
  switch (choice) {
    case 1:
      console.log("-- Danh sách cầu thủ -- ");
      renderData(squad);
      break;
    case 2:
      break;
    case 3:
      break;
    case 4:
      break;
    case 5:
      break;
    case 0:
      break;
    default:
      break;
  }
} while (condition);
