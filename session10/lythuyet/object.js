// khai bóa đối tượng
// const object_name = {
//     key: value
// }

const user = {
  userName: "nguyễn vĂN A",
  age: 20,
  isMarried: true,
  email: "conmm@gmail.com",
};
console.log(user.userName);

// thao tác đọc tất cả
for (const key in user) {
  console.log("key: ", key);
  ("userName");
  console.log("key - value ", key, user[key]);
}

// lấy danh sách key của đối tượng
console.log("danh sách key: ", Object.keys(user));
console.log("danh sách value: ", Object.values(user));
console.log("dnash sahcs key + value: ", Object.entries(user));

// thêm value
user.dateOfBirth = "20/11/2005";
console.log("user sau khi thêm: ", user);

//cập nhật
user.userName = " siêu nhân gao";
console.log("user sau khi sửa: ", user);

// xóa
delete user.isMarried;
console.log("user sau khi xóa: ", user);
