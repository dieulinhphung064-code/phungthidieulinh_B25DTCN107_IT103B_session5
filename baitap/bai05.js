let codes = [];
let titles = [];
let genres = [];
let stocks = [];
let totalBooks = parseInt(
    prompt("Có bao nhiêu loại sách cần nhập thông tin hôm nay?")
);

for (let index = 0; index < totalBooks; index++) {
    let bookCode;
    while (true) {
        bookCode = prompt("Nhập mã sách thứ " + (index + 1) + ":");
        if (bookCode !== "" && !codes.includes(bookCode)) {
            break;
        }
    }
    codes.push(bookCode);

    let bookTitle;
    while (true) {
        bookTitle = prompt("Nhập tên sách cho mã " + bookCode + ":");
        if (bookTitle !== "") {
            break;
        }
    }
    titles.push(bookTitle);

    let bookGenre = prompt(
        "Nhập các thể loại cho sách " + bookTitle + " (cách nhau bằng dấu phẩy):"
    );
    genres.push(bookGenre);

    let stockAmount;
    while (true) {
        stockAmount = parseInt(
            prompt("Nhập số lượng tồn kho cho sách " + bookTitle + ":")
        );
        if (!isNaN(stockAmount) && stockAmount >= 0) {
            break;
        }
    }
    stocks.push(stockAmount);
}

let programmingTotal = 0;
for (let i = 0; i < genres.length; i++) {
    if (genres[i].toLowerCase().includes("lập trình")) {
        programmingTotal++;
    }
}

console.log("Tổng số sách thuộc thể loại 'Lập trình':", programmingTotal);

let jsWebList = [];
for (let i = 0; i < genres.length; i++) {
    let genreText = genres[i].toLowerCase();
    if (genreText.includes("javascript") && genreText.includes("web")) {
        jsWebList.push(codes[i]);
    }
}

console.log(
    "Các mã sách thuộc cả 'JavaScript' và 'Web':",
    jsWebList.join(", ")
);

let minStockIndex = 0;
for (let i = 1; i < stocks.length; i++) {
    if (stocks[i] < stocks[minStockIndex]) {
        minStockIndex = i;
    }
}

console.log("Sách có số lượng tồn kho thấp nhất:");
console.log(
    "- Mã: " + codes[minStockIndex] +
    "\n- Tên: " + titles[minStockIndex] +
    "\n- Thể loại: " + genres[minStockIndex] +
    "\n- Tồn kho: " + stocks[minStockIndex]
);