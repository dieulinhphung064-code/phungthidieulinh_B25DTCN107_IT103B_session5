let lateBooks = [];
let totalLateBooks = Number(prompt("Có bao nhiêu sách trả muộn hôm nay:"));

let currentIndex = 0;
while (currentIndex < totalLateBooks) {
    let bookTitle = prompt("Nhập tên sách trả muộn " + (currentIndex + 1));
    lateBooks[lateBooks.length] = bookTitle;
    currentIndex++;
}

console.log("Tổng số sách trả muộn:", lateBooks.length);
console.log("Danh sách sách trả muộn:");

for (let i = 0; i < lateBooks.length; i++) {
    console.log((i + 1) + ". " + lateBooks[i]);
}

let longTitleCount = 0;
for (let i = 0; i < lateBooks.length; i++) {
    if (lateBooks[i].length > 20) {
        longTitleCount++;
    }
}

console.log("Số sách có tên dài hơn 20 ký tự:", longTitleCount);