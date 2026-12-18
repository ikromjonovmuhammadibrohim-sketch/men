let getId = location.search;
let id = new URLSearchParams(getId).get("card-id");
console.log(id);

let img = document.querySelector(".singe_img");
let title = document.querySelector(".single_title");
let price = document.querySelector("._single_price");
let text = document.querySelector(".single_tarif");
let allcoments = document.querySelector(".coment_div")
let inp_comment = document.querySelector(".add_comment")
let btn_comment1 = document.querySelector(".btn_cancel")
let btn_comment2 = document.querySelector(".btn_add-cooment")

if (id) {
    fetch(`https://dummyjson.com/products/${id}`)
        .then(res => res.json())
        .then(data => {
            getSingleData(data);
        })
        .catch(err => console.error("API xatosi:", err));
} else {
  
}

function getSingleData(item) {
    console.log(item);
    
    if (img) img.src = item.thumbnail;
    if (title) title.textContent = item.title;
    if (price) price.textContent = `$${item.price}`;
    if (text) text.textContent = item.description;
}

function getallcoments(comments){
   allcoments.innerHTML = ""
let natij = comments.slice(0,5)
console.log(natij);
natij.map(comment=>{
    console.log(comment);

    
   let newDiviv = document.createElement("div")
   newDiviv.innerHTML = `
<div class="com">
    <div class="prafile">
        <i class="fa-solid fa-user"></i>
        <h1>${comment.user.fullName}</h1>
    </div>
    <p>${comment.body}</p>
    <i class="fa-regular fa-thumbs-up"></i>
    <span>${comment.likes ?? 0}</span>
    <i class="fa-regular fa-thumbs-down"></i>
    
</div>
`
    allcoments.appendChild(newDiviv)
})
}
fetch("https://dummyjson.com/comments")
.then(res=>res.json())
.then(data=>{

    getallcoments(data.comments);
    
})

btn_comment2.addEventListener("click",()=>{
  if (!inp_comment.value.trim()) return;

  fetch('https://dummyjson.com/comments/add', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    body:inp_comment.value,
    postId: 3,
    userId: 5,
  })
})
.then(res => res.json())
.then(data=>{
    let newDiviv = document.createElement("div")
    newDiviv.innerHTML = `
<div class="com">
    <div class="prafile">
        <i class="fa-solid fa-user"></i>
        <h1>${data.user.fullName}</h1>
    </div>
    <p>${data.body}</p>
    <i class="fa-regular fa-thumbs-up"></i>
    <span>${data.likes ?? 0}</span>
    <i class="fa-regular fa-thumbs-down"></i>
</div>
`
    allcoments.prepend(newDiviv)
    inp_comment.value = ""
});
})
