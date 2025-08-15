// Ürünleri JS ile ekleme (canlı veri simülasyonu)
const products = [
    { name: "Spor Ayakkabılar", img: "images/nike airforce.jpeg", url: "shoespor.html" },
    { name: "Bot & Çizmeler",  img: "images/kahverengibot.webp", url: "shoebot.html" },
    { name: "Terlikler",  img: "images/terlik.webp", url: "shoeterlik.html" }
    
];

const productList = document.getElementById("product-list");

products.forEach(p => {
    const item = document.createElement("div");
    item.classList.add("product");
    item.innerHTML = `
        <img src="${p.img}" alt="${p.name}" width="100%">
        <h3>${p.name}</h3>
        <button class="view-btn">Detayına Git</button>
    `;

    // Butona tıklayınca ilgili ürün sayfasına yönlendir
    const btn = item.querySelector(".view-btn");
    btn.addEventListener("click", () => {
        window.location.href = p.url;
    });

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