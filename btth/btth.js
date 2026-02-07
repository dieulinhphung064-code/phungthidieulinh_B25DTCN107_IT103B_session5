let choose;
let books = ["Nha Gia Kim", "Dac Nhan Tam", "Tuan Lam Viec 4 Gio"];

do {
    choose = +prompt(
        `       THƯ VIỆN KHOA HỌC 
            1. Xem danh sách
            2. Nhập sách mới
            3. Mượn sách (Xóa)
            4. Sửa tên sách
            5. Sắp xếp kệ
            0. Thoát`
    );
    
    if (choose === 1) {
        console.log(`=> Danh sách hiện tại (${books.length} cuốn):`);
        for (let i = 0; i < books.length; i++) {
            console.log((i + 1) + ". " + books[i]);
        }
    }

    else if (choose === 2) {
        let newBook = prompt("Nhập tên sách mới:");
        if (newBook === "") {
            console.log("=> Lỗi: Tên sách không được để trống!");
        } else {
            books.push(newBook);
            console.log("=> Đã thêm thành công!");
        }
    }

    else if (choose === 3) {
        let borrowBook = prompt("Nhập tên sách muốn mượn:");
        let index = books.indexOf(borrowBook);
        if (index === -1) {
            console.log("=> Lỗi: Không tìm thấy sách " + borrowBook + "!");
        } else {
            books.splice(index, 1);
            console.log("=> Đã cho mượn cuốn '" + borrowBook + "'.");
        }
    }

    else if (choose === 4) {
        let oldName = prompt("Nhập tên sách cần sửa:");
        let index = books.indexOf(oldName);
        if (index === -1) {
            console.log("=> Lỗi: Không tìm thấy sách!");
        } else {
            let newName = prompt("Nhập tên mới:");
            if (newName === "") {
                console.log("=> Lỗi: Tên mới không được để trống!");
            } else {
                books[index] = newName;
                console.log("=> Đã cập nhật tên sách!");
            }
        }
    }

    else if (choose === 5) {
        books.sort();
        console.log("=> Danh sách sau khi sắp xếp:");
        for (let i = 0; i < books.length; i++) {
            console.log((i + 1) + ". " + books[i]);
        }
    }

    else if (choose === 0) {
        console.log("Đã thoát chương trình");
    }

    else {
        console.log("Lựa chọn không hợp lệ!");
    }

} while (choose !== 0);