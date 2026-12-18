let ism = document.querySelector(".login_username");
let parol = document.querySelector(".login_password");
let btn = document.querySelector(".login_btn");
let form = document.querySelector(".login");
let togglePass = document.querySelector(".toggle_pass");

if (togglePass && parol) {
    togglePass.addEventListener("click", () => {
        const isPassword = parol.type === "password";
        parol.type = isPassword ? "text" : "password";
        togglePass.textContent = isPassword ? "🙈" : "👁️";
    });
}

form.addEventListener("submit", (e) => {
    e.preventDefault();

    let user = {
        username: ism.value.trim(),
        password: parol.value.trim()
    };

    if (user.username === "Muhammadibrohim" && user.password === "Muhammadibrohim14") {
        localStorage.setItem("authLogin", JSON.stringify(user));
        alert("siz admin panelga o'tingiz");
        setTimeout(() => {
            window.location.href = "../html/admin.html";
        }, 1500);
        return;
    }

    fetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            username: user.username,
            password: user.password
        })
    })
        .then((res) => res.json())
        .then((data) => {
            authdata(data, user);
        })
        .catch(() => {
            alert("qandaydur xatolik bor");
        });
});

function authdata(item, user) {
    if (item && item.accessToken) {
        localStorage.setItem("auth", JSON.stringify(item.accessToken));
        alert("Siz tizimga kirdingiz");
        setTimeout(() => {
            window.location.href = "../html/index.html";
        }, 2000);
    } else {
        alert("qandaydur xatolik bor");
    }
}