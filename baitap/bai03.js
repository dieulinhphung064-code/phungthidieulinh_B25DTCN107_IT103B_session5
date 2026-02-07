let ids = [];
let titles = [];
let quantities = [];
let totalBooks = Number(prompt("Có bao nhiêu loại sách cần kiểm tra bổ sung hôm nay?"));

let index = 0;
while (index < totalBooks) {
    let bookId;
    do {
        bookId = prompt("Nhập mã sách thứ " + (index + 1) + ":");
    } while (bookId === "");

    let bookName;
    do {
        bookName = prompt("Nhập tên sách thứ " + (index + 1) + ":");
    } while (bookName === "");

    let stock;
    do {
        stock = Number(prompt("Nhập số lượng tồn kho hiện tại:"));
    } while (isNaN(stock) || stock < 0);

    ids.push(bookId);
    titles.push(bookName);
    quantities.push(stock);
    index++;
}

console.log(
    "Danh sách sách cần xem xét bổ sung (" + ids.length + " loại):"
);

for (let i = 0; i < ids.length; i++) {
    console.log(
        (i + 1) +
        ". Mã: " + ids[i] +
        " - Tên: " + titles[i] +
        " - Còn: " + quantities[i] + " bản"
    );
}

let lowStockTotal = 0;
for (let i = 0; i < quantities.length; i++) {
    if (quantities[i] < 5) {
        lowStockTotal++;
    }
}

let outOfStockList = "";
for (let i = 0; i < quantities.length; i++) {
    if (quantities[i] === 0) {
        outOfStockList += ids[i] + " ";
    }
}

console.log("Số sách có tồn kho < 5 bản:", lowStockTotal, "loại");
console.log("Các mã sách đã hết hàng (0 bản):", outOfStockList);