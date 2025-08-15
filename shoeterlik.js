const products = [
    { name: "Yazlık Terlik", price: 299, img: "images/terlik.webp" },
    { name: "Yazlık Terlik", price: 299, img: "images/terlik.webp" },
    { name: "Yazlık Terlik", price: 299, img: "images/terlik.webp" },
    { name: "Yazlık Terlik", price: 299, img: "images/terlik.webp" },
    { name: "Yazlık Terlik", price: 299, img: "images/terlik.webp" },
    { name: "Yazlık Terlik", price: 299, img: "images/terlik.webp" },
    { name: "Yazlık Terlik", price: 299, img: "images/terlik.webp" },
    { name: "Yazlık Terlik", price: 299, img: "images/terlik.webp" },
    { name: "Yazlık Terlik", price: 299, img: "images/terlik.webp" },
    { name: "Yazlık Terlik", price: 299, img: "images/terlik.webp" },
    { name: "Yazlık Terlik", price: 299, img: "images/terlik.webp" },
    { name: "Yazlık Terlik", price: 299, img: "images/terlik.webp" },

];

const productList = document.getElementById("product-list");

// 🔹 Sepete ekle fonksiyonu
function addToCart(product) {
    // Sepet dizisini localStorage'tan oku (yoksa boş array al)
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    
    // Sepete ürünü ekle
    cart.push(product);

    // Geri localStorage'e kaydet
    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Ürün sepete eklendi!");
}

products.forEach(p => {
    const item = document.createElement("div");
    item.classList.add("product");
    item.innerHTML = `
        <img src="${p.img}" alt="${p.name}" width="100%">
        <h3>${p.name}</h3>
        <p>${p.price} TL</p>
        <button class="add-cart-btn">Sepete Ekle</button>
    `;
    
    // Butona tıklama ekle
    const btn = item.querySelector(".add-cart-btn");
    btn.addEventListener("click", () => addToCart(p));

    productList.appendChild(item);
});
// Hamburger menü aç/kapa
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});