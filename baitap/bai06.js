let cardIds = [];
let readerNames = [];
let borrowedLists = [];
let lateCounts = [];
let totalLateReaders = Number(prompt("Hôm nay có bao nhiêu bạn đọc bị ghi nhận quá hạn?"));

for (let index = 0; index < totalLateReaders; index++) {
    let cardId;
    while (true) {
        cardId = prompt(
            "Nhập mã thẻ bạn đọc thứ " + (index + 1) + ":"
        ).trim();

        let isDuplicate = false;
        for (let i = 0; i < cardIds.length; i++) {
            if (cardIds[i] === cardId) {
                isDuplicate = true;
                break;
            }
        }

        if (cardId !== "" && !isDuplicate) break;
    }
    cardIds.push(cardId);

    let readerName;
    while (true) {
        readerName = prompt(
            "Nhập tên bạn đọc cho thẻ " + cardId + ":"
        ).trim();
        if (readerName !== "") break;
    }
    readerNames.push(readerName);

    let borrowedBooks = prompt(
        "Nhập các mã sách đang mượn (cách nhau bởi dấu phẩy):"
    );
    borrowedLists.push(borrowedBooks);

    let lateDays;
    while (true) {
        lateDays = Number(
            prompt("Nhập số ngày quá hạn cho " + readerName + ":")
        );
        if (!isNaN(lateDays) && lateDays >= 0) break;
    }
    lateCounts.push(lateDays);
}

let over10Total = 0;
let jsPyReaders = [];
let maxLateIndex = 0;
let over7Total = 0;

for (let i = 0; i < lateCounts.length; i++) {
    if (lateCounts[i] >= 10) {
        over10Total++;
    }

    let codes = borrowedLists[i].split(",");
    let hasJS = false;
    let hasPYT = false;

    for (let j = 0; j < codes.length; j++) {
        let code = codes[j].trim().toUpperCase();
        if (code.startsWith("JS")) hasJS = true;
        if (code.startsWith("PYT")) hasPYT = true;
    }

    if (hasJS && hasPYT) {
        jsPyReaders.push(cardIds[i]);
    }

    if (lateCounts[i] > lateCounts[maxLateIndex]) {
        maxLateIndex = i;
    }

    if (lateCounts[i] >= 7) {
        over7Total++;
    }
}

console.log("Tổng số bạn đọc quá hạn >= 10 ngày:", over10Total, "người");
console.log(
    "Các bạn đọc mượn cả sách JS* và PYT*:",
    jsPyReaders.join(", ")
);
console.log(
    "Bạn đọc quá hạn nhiều nhất:",
    readerNames[maxLateIndex] +
    " (" + lateCounts[maxLateIndex] + " ngày)"
);

if (over7Total === 0) {
    console.log("Tình hình trả sách hôm nay khá tốt");
} else if (over7Total <= 4) {
    console.log("Cần gửi nhắc nhở cho một số bạn đọc");
} else {
    console.log("Tình trạng quá hạn nghiêm trọng! Cần liên hệ ngay.");
}