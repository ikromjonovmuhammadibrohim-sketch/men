let url = location.search;
let id = new URLSearchParams(url).get("user-id");
let rasmi = document.querySelector(".all_img");
let ismi = document.querySelector(".all_title");
let telefon = document.querySelector(".all_phone");
let email = document.querySelector(".all_email");
let jinsi = document.querySelector(".all_gander");
let locationn = document.querySelector(".loacion__src");
let delet = document.querySelector(".delete-btn");

if (id) {
    fetch(`https://dummyjson.com/users/${id}`)
        .then(res => res.json())
        .then(data => getOneUser(data))
        .catch(err => console.error("Foydalanuvchini yuklashda xatolik:", err));
}

function getOneUser(person) {
    if (!person || !person.id) return;

    const coords = person.address && person.address.coordinates ? person.address.coordinates : {};
    const lng = coords.lng ?? coords.lang ?? 0;
    const lat = coords.lat ?? 0;

    const portraitIndex = ((person.id - 1) % 99) + 1;
    const portraitGroup = person.gender === "female" ? "women" : "men";

    rasmi.src = `https://randomuser.me/api/portraits/${portraitGroup}/${portraitIndex}.jpg`;
    rasmi.onerror = function () {
        this.onerror = null;
        if (person.image) this.src = person.image;
    };

    ismi.textContent = `${person.firstName || ""} ${person.lastName || ""}`.trim();
    telefon.textContent = person.phone || "";
    email.textContent = person.email || "";
    jinsi.textContent = person.gender || "";
    locationn.src = `https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed`;
}

if (delet) {
    delet.addEventListener("click", () => {
        fetch(`https://dummyjson.com/users/${id}`, {
            method: "DELETE"
        })
            .then(res => res.json())
            .then(data => {
                if (data) {
                    alert("Bu inson o'chirildi");
                    setTimeout(() => {
                        window.location.href = "../html/admin.html";
                    }, 2000);
                } else {
                    alert("Tizimda qandaydur xatolik bor");
                }
            })
            .catch(() => {
                alert("Tizimda qandaydur xatolik bor");
            });
    });
}