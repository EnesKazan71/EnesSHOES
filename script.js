// Ürünleri JS ile ekleme (canlı veri simülasyonu)
const products = [
    { name: "Siyah Spor Ayakkabı", price: 899, img: "images/nike airforce.jpeg" },
    { name: "Kahverengi Bot", price: 1299, img: "images/kahverengibot.webp" },
    { name: "Beyaz Sneaker", price: 999, img: "images/beyaz.webp" },
    { name: "Yazlık Terlik", price: 299, img: "images/terlik.webp" }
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

// Mobilde alt kategori aç/kapa
document.querySelectorAll('.dropdown-toggle').forEach(toggle => {
    toggle.addEventListener('click', e => {
        if (window.innerWidth <= 768) {
            e.preventDefault();
            const parent = toggle.parentElement;
            parent.classList.toggle('open');
        }
    });
});