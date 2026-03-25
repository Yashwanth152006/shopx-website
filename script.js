let products = [
    { name: "Headphones", price: 1500 },
    { name: "Shoes", price: 2000 },
    { name: "Watch", price: 3000 }
];

let productList = document.getElementById("productList");

products.forEach((p) => {
    let div = document.createElement("div");
    div.classList.add("card");

    div.innerHTML = `
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button onclick="addToCart('${p.name}', ${p.price})">Add to Cart</button>
    `;

    productList.appendChild(div);
});

function addToCart(name, price) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push({ name, price });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart!");
    updateCartCount();
}
function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    document.getElementById("count").innerText = cart.length;
}

function searchProduct() {
    let value = document.getElementById("search").value.toLowerCase();
    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        let text = card.innerText.toLowerCase();
        card.style.display = text.includes(value) ? "block" : "none";
    });
}
