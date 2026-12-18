let alluser = document.querySelector(".container");
let searchInput = document.querySelector("#adminSearch");
let clearSearchBtn = document.querySelector("#clearSearch");
let genderFilter = document.querySelector("#genderFilter");
let userCountEl = document.querySelector("#userCount");
let adminLogoutBtn = document.querySelector("#adminLogout");

let auth = JSON.parse(localStorage.getItem("authLogin"));
let allUsers = [];

if (auth) {
    fetch("https://dummyjson.com/users?limit=0")
        .then(res => res.json())
        .then(data => {
            allUsers = Array.isArray(data.users) ? data.users : [];
            applyFilters();
        })
        .catch(err => {
            console.error("Foydalanuvchilarni yuklashda xatolik:", err);
            if (userCountEl) userCountEl.textContent = "Xatolik";
            if (alluser) {
                alluser.innerHTML = `<div class="empty_state">Foydalanuvchilarni yuklab bo'lmadi.</div>`;
            }
        });
} else {
    alert("siz ro'yhatan o'tishingiz kerak");
    window.location.href = "../html/login.html";
}

function applyFilters() {
    const query = (searchInput?.value || "").trim().toLowerCase();
    const gender = genderFilter?.value || "";

    if (clearSearchBtn) {
        clearSearchBtn.hidden = query.length === 0;
    }

    const filtered = allUsers.filter(u => {
        const matchesGender = !gender || u.gender === gender;
        if (!matchesGender) return false;

        if (!query) return true;

        const fullName = `${u.firstName || ""} ${u.lastName || ""}`.toLowerCase();
        const username = (u.username || "").toLowerCase();
        const email = (u.email || "").toLowerCase();
        const phone = (u.phone || "").toLowerCase();
        const role = (u.role || "").toLowerCase();

        return (
            fullName.includes(query) ||
            username.includes(query) ||
            email.includes(query) ||
            phone.includes(query) ||
            role.includes(query)
        );
    });

    getUser(filtered);
}

function getUser(items) {
    if (!alluser || !Array.isArray(items)) return;
    alluser.innerHTML = "";

    if (userCountEl) {
        userCountEl.textContent = `${items.length} ta foydalanuvchi`;
    }

    if (items.length === 0) {
        alluser.innerHTML = `<div class="empty_state">Qidiruv bo'yicha foydalanuvchi topilmadi.</div>`;
        return;
    }

    items.forEach(i => {
        const portraitIndex = ((i.id - 1) % 99) + 1;
        const portraitGroup = i.gender === "female" ? "women" : "men";
        const avatarUrl = `https://randomuser.me/api/portraits/${portraitGroup}/${portraitIndex}.jpg`;

        let newUser = document.createElement("div");
        newUser.className = "user_card";
        newUser.innerHTML = `
            <a href="../html/admin%20single.html?user-id=${i.id}" class="user_card_link">
                <img
                    src="${avatarUrl}"
                    alt="${i.firstName} ${i.lastName || ""}"
                    class="all_img"
                    onerror="this.onerror=null;this.src='${i.image || ""}';"
                >
                <div class="all_body">
                    <h2 class="all_title">${i.firstName} ${i.lastName || ""}</h2>
                    ${i.username ? `<span class="all_username">@${i.username}</span>` : ""}
                    <strong class="all_phone">${i.phone}</strong>
                    <p class="all_email">${i.email}</p>
                    <p class="all_gander">${i.gender}</p>
                </div>
            </a>
        `;
        alluser.appendChild(newUser);
    });
}

if (searchInput) {
    searchInput.addEventListener("input", applyFilters);
}

if (clearSearchBtn && searchInput) {
    clearSearchBtn.addEventListener("click", () => {
        searchInput.value = "";
        applyFilters();
        searchInput.focus();
    });
}

if (genderFilter) {
    genderFilter.addEventListener("change", applyFilters);
}

if (adminLogoutBtn) {
    adminLogoutBtn.addEventListener("click", () => {
        localStorage.removeItem("authLogin");
        window.location.href = "../html/login.html";
    });
}