let getId = location.search;
let id = new URLSearchParams(getId).get("card-id");

let img = document.querySelector(".singe_img");
let title = document.querySelector(".single_title");
let price = document.querySelector("._single_price");
let text = document.querySelector(".single_tarif");
let catEl = document.querySelector(".single_cat");
let ratingEl = document.querySelector(".single_rating");
let allcoments = document.querySelector(".coment_div");
let inp_comment = document.querySelector(".add_comment");
let btn_comment1 = document.querySelector(".btn_cancel");
let btn_comment2 = document.querySelector(".btn_add-cooment");

if (id) {
    fetch(`https://dummyjson.com/products/${id}`)
        .then(res => res.json())
        .then(data => {
            getSingleData(data);
        })
        .catch(err => console.error("API xatosi:", err));
}

function getSingleData(item) {
    if (img) {
        img.src = item.thumbnail;
        img.alt = item.title || "Mahsulot";
    }
    if (title) title.textContent = item.title;
    if (price) price.textContent = `$${item.price}`;
    if (text) text.textContent = item.description;
    if (catEl && item.category) catEl.textContent = item.category;
    if (ratingEl && item.rating !== undefined) ratingEl.textContent = `⭐ ${item.rating}`;
}

function createCommentElement(comment) {
    let wrapper = document.createElement("div");
    let authorName = (comment.user && (comment.user.fullName || comment.user.username)) || "Foydalanuvchi";
    wrapper.innerHTML = `
        <div class="com">
            <div class="prafile">
                <i class="fa-solid fa-user"></i>
                <h1>${authorName}</h1>
            </div>
            <p>${comment.body}</p>
            <div class="com_actions">
                <i class="fa-regular fa-thumbs-up"></i>
                <span>${comment.likes ?? 0}</span>
                <i class="fa-regular fa-thumbs-down"></i>
            </div>
        </div>
    `;
    return wrapper;
}

function getallcoments(comments) {
    allcoments.innerHTML = "";
    let natij = comments.slice(0, 5);
    natij.forEach(comment => {
        allcoments.appendChild(createCommentElement(comment));
    });
}

fetch("https://dummyjson.com/comments")
    .then(res => res.json())
    .then(data => {
        getallcoments(data.comments);
    })
    .catch(err => console.error("Izohlarni yuklash xatosi:", err));

if (btn_comment1) {
    btn_comment1.addEventListener("click", () => {
        inp_comment.value = "";
    });
}

if (btn_comment2) {
    btn_comment2.addEventListener("click", () => {
        if (!inp_comment.value.trim()) return;

        fetch("https://dummyjson.com/comments/add", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                body: inp_comment.value.trim(),
                postId: 3,
                userId: 5
            })
        })
            .then(res => res.json())
            .then(data => {
                allcoments.prepend(createCommentElement(data));
                inp_comment.value = "";
            })
            .catch(err => console.error("Izoh yuborish xatosi:", err));
    });
}
