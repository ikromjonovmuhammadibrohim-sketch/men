let quti = document.querySelector("#contaner");
let qidiruv = document.querySelector(".search");
let sorted = document.querySelector("#select");
let logout = document.querySelector(".sign");

let auth = localStorage.getItem("auth");

if (auth) {
  logout.innerHTML = "chiqish";
  fetch("https://dummyjson.com/products")
    .then(res => res.json())
    .then(data => {
      getData(data.products);
    })
    .catch(err => console.error("Xatolik:", err));
} else {
  logout.innerHTML = "kirish";
  alert("siz ro'yhatan o'tishingiz kerak");
  window.location.href = "../html/login.html";
}

function wordcut(item, len) {
  if (!item) return "";
  return item.length > len ? item.slice(0, len) + "..." : item;
}

function wordcutTitle(item, len) {
  if (!item) return "";
  return item.length > len ? item.slice(0, len) + "..." : item;
}

function getData(item) {
  quti.innerHTML = "";

  if (!Array.isArray(item) || item.length === 0) {
    quti.innerHTML = `<div class="empty_state">Hech qanday mahsulot topilmadi.</div>`;
    return;
  }

  item.forEach(i => {
    let newDiv = document.createElement("div");
    newDiv.className = "div";
    newDiv.innerHTML = `
      <a href="./single.html?card-id=${i.id}" class="div_link">
        <div class="div_img_box">
          <img class="div_img" src="${i.thumbnail}" alt="${i.title}">
        </div>
        <div class="div_meta">
          <span class="div_cat">${i.category || "mahsulot"}</span>
          <span class="div_rating">⭐ ${i.rating ?? "4.5"}</span>
        </div>
        <h2 class="div_title">${wordcutTitle(i.title, 24)}</h2>
        <strong class="div_price">$${i.price}</strong>
        <p class="div_desc">${wordcut(i.description, 90)}</p>
      </a>
      <a href="./single.html?card-id=${i.id}" class="div_btn">Batafsil ko'rish</a>
    `;
    quti.appendChild(newDiv);
  });
}

let searchTimer;
qidiruv.addEventListener("input", (e) => {
  clearTimeout(searchTimer);
  const query = e.target.value.trim();

  searchTimer = setTimeout(() => {
    const url = query
      ? `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}`
      : "https://dummyjson.com/products";

    fetch(url)
      .then(res => res.json())
      .then(data => {
        getData(data.products);
      })
      .catch(err => console.error("Qidiruv xatoligi:", err));
  }, 250);
});

sorted.addEventListener("change", (e) => {
  const url = e.target.value
    ? `https://dummyjson.com/products?sortBy=price&order=${e.target.value}`
    : "https://dummyjson.com/products";

  fetch(url)
    .then(res => res.json())
    .then(data => {
      getData(data.products);
    })
    .catch(err => console.error("Saralash xatoligi:", err));
});

logout.addEventListener("click", () => {
  localStorage.removeItem("auth");
  alert("siz tizimdan chiqtingiz");
  setTimeout(() => {
    window.location.href = "../html/login.html";
  }, 1500);
});