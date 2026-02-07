let bookIds = [];
let bookNames = [];
let bookStatuses = [];
let totalBooks = Number(prompt("Có bao nhiêu cuốn sách cần kiểm tra tình trạng hôm nay"));

for (let i = 0; i < totalBooks; i++) {
    let bookId;
    do {
        bookId = prompt(`Nhập mã sách ${i + 1} (không để trống):`);
    } while (bookId === "");

    let bookName;
    do {
        bookName = prompt(`Nhập tên sách ${i + 1} (không để trống):`);
    } while (bookName === "");

    let choice;
    do {
        choice = Number(
            prompt(
                "Chọn tình trạng:\n" +
                "1. Hỏng nhẹ\n" +
                "2. Hỏng nặng\n" +
                "3. Cần sửa gấp"
            )
        );
    } while (choice < 1 || choice > 3);

    let status;
    if (choice === 1) status = "Hỏng nhẹ";
    else if (choice === 2) status = "Hỏng nặng";
    else status = "Cần sửa gấp";

    bookIds.push(bookId);
    bookNames.push(bookName);
    bookStatuses.push(status);
}

function showList() {
    console.log(`Danh sách hiện tại (${bookIds.length} cuốn):`);
    for (let i = 0; i < bookIds.length; i++) {
        console.log(
            (i + 1) + ". " +
            bookIds[i] + " - " +
            bookNames[i] + " - " +
            bookStatuses[i]
        );
    }
}

showList();

while (true) {
    let menu = Number(
        prompt(
            "Chọn chức năng:\n" +
            "1. Sửa tình trạng sách\n" +
            "2. Loại bỏ sách\n" +
            "0. Kết thúc"
        )
    );

    if (menu === 0) break;

    if (menu === 1) {
        let editId = prompt("Nhập mã sách cần sửa:");
        let found = false;
        for (let i = 0; i < bookIds.length; i++) {
            if (bookIds[i] === editId) {

                let newChoice;
                do {
                    newChoice = Number(
                        prompt(
                            "Chọn tình trạng mới:\n" +
                            "1. Hỏng nhẹ\n" +
                            "2. Hỏng nặng\n" +
                            "3. Cần sửa gấp\n" +
                            "4. Đã sửa xong\n" +
                            "5. Loại bỏ"
                        )
                    );
                } while (newChoice < 1 || newChoice > 5);

                if (newChoice === 1) bookStatuses[i] = "Hỏng nhẹ";
                else if (newChoice === 2) bookStatuses[i] = "Hỏng nặng";
                else if (newChoice === 3) bookStatuses[i] = "Cần sửa gấp";
                else if (newChoice === 4) bookStatuses[i] = "Đã sửa xong";
                else bookStatuses[i] = "Loại bỏ";

                found = true;
                break;
            }
        }

        if (!found) alert("Không tìm thấy mã sách");
        showList();
    }

    if (menu === 2) {
        let deleteId = prompt("Nhập mã sách cần xóa:");
        let index = -1;

        for (let i = 0; i < bookIds.length; i++) {
            if (bookIds[i] === deleteId) {
                index = i;
                break;
            }
        }

        if (index !== -1) {
            bookIds.splice(index, 1);
            bookNames.splice(index, 1);
            bookStatuses.splice(index, 1);
            alert("Đã xóa sách");
        } else {
            alert("Không tìm thấy mã sách");
        }

        showList();
    }
}

let fixedCount = 0;
let removedCount = 0;

for (let i = 0; i < bookStatuses.length; i++) {
    if (bookStatuses[i] === "Đã sửa xong") fixedCount++;
    if (bookStatuses[i] === "Loại bỏ") removedCount++;
}

console.log("Tổng số sách còn lại:", bookIds.length);
console.log("Số sách đã sửa xong:", fixedCount);
console.log("Số sách loại bỏ:", removedCount);

if (bookIds.length > 0) {
    console.log("Danh sách sách còn lại:");
    showList();
}