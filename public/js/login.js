// login.js

document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector("form");
    const usernameInput = document.getElementById("username");
    const passwordInput = document.getElementById("password");
    const rememberCheckbox = document.getElementById("remember");

    form.addEventListener("submit", function (e) {
        e.preventDefault(); // chặn reload trang

        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();

        // Kiểm tra rỗng
        if (username === "" || password === "") {
            alert("Vui lòng nhập đầy đủ username và mật khẩu!");
            return;
        }

        // Tài khoản demo (giả lập)
        if (username === "admin" && password === "123456") {
            if (rememberCheckbox.checked) {
                localStorage.setItem("username", username);
            } else {
                localStorage.removeItem("username");
            }

            alert("Đăng nhập thành công!");
            // Chuyển trang (ví dụ)
            window.location.href = "index.html";
        } else {
            alert("Sai username hoặc mật khẩu!");
        }
    });

    // Tự động điền username nếu đã ghi nhớ
    const savedUsername = localStorage.getItem("username");
    if (savedUsername) {
        usernameInput.value = savedUsername;
        rememberCheckbox.checked = true;
    }
});
