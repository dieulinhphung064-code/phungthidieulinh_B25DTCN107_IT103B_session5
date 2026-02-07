let books = [];
let numberOfBooks = prompt("Bạn muốn trả bao nhiêu sách?");

for (let i = 0; i < numberOfBooks; i++) {
    let title = prompt("Nhập tên cuốn sách thứ " + (i + 1) + ":");
    books.push(title);
    alert("Thêm sách thành công!");
}

console.log("Tổng số sách đã được trả:", books.length);
console.log("Danh sách sách đã trả:");

for (let i = 0; i < books.length; i++) {
    console.log((i + 1) + ". " + books[i]);
}