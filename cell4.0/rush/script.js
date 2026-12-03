// 1. ข้อมูลสินค้า (การ์ดใบเดี่ยว และ Pack การ์ด)
const products = [
    {
        id: 1,
        name: "Charizard ex (Special Art)",
        category: "single",
        price: 2500,
        image: "https://images.pokemontcg.io/sv3pt5/199_hires.png"
    },
    {
        id: 2,
        name: "Pikachu VMAX",
        category: "single",
        price: 1200,
        image: "https://images.pokemontcg.io/swsh4/44_hires.png"
    },
    {
        id: 3,
        name: "Mewtwo VSTAR",
        category: "single",
        price: 950,
        image: "https://images.pokemontcg.io/swsh10/31_hires.png"
    },
    {
        id: 4,
        name: "Scarlet & Violet 151 Booster Pack",
        category: "pack",
        price: 180,
        image: "https://images.pokemontcg.io/sv3pt5/logo.png"
    },
    {
        id: 5,
        name: "Obsidian Flames Booster Box",
        category: "pack",
        price: 3800,
        image: "https://images.pokemontcg.io/sv3/logo.png"
    }
];

let cart = [];

// 2. ฟังก์ชันแสดงสินค้าในกรอบตรงกลางตามหมวดหมู่ที่กด
function filterProducts(category) {
    const displayArea = document.getElementById("display-area");
    const subtitle = document.getElementById("category-subtitle");
    const btnSingle = document.getElementById("btn-single");
    const btnPack = document.getElementById("btn-pack");

    // สลับสถานะปุ่ม Active ด้านขวา
    if (category === "single") {
        btnSingle.classList.add("active");
        btnPack.classList.remove("active");
        subtitle.textContent = "หมวดหมู่: การ์ดโปเกมอนใบเดี่ยว (Single Cards)";
    } else {
        btnPack.classList.add("active");
        btnSingle.classList.remove("active");
        subtitle.textContent = "หมวดหมู่: ซองสุ่มและกล่องการ์ด (Booster Packs)";
    }

    // กรองรายการสินค้าและสร้าง HTML
    const filtered = products.filter(item => item.category === category);
    displayArea.innerHTML = "";

    filtered.forEach(item => {
        const cardDiv = document.createElement("div");
        cardDiv.className = "product-card";
        cardDiv.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <h4>${item.name}</h4>
            <p class="price">${item.price.toLocaleString()} บาท</p>
            <button class="btn-add" onclick="addToCart(${item.id})">+ ใส่ตะกร้า</button>
        `;
        displayArea.appendChild(cardDiv);
    });
}

// 3. ฟังก์ชันเพิ่มสินค้าลงตะกร้า
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.push(product);
        updateCartUI();
    }
}

// 4. อัปเดตหน้าตาตะกร้าสินค้าด้านซ้าย
function updateCartUI() {
    const cartItemsEl = document.getElementById("cart-items");
    const cartCountEl = document.getElementById("cart-count");
    const cartTotalEl = document.getElementById("cart-total");

    cartItemsEl.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        const li = document.createElement("li");
        li.innerHTML = `
            <span>${item.name}</span>
            <span>${item.price.toLocaleString()} ฿ <button onclick="removeFromCart(${index})" style="color:red;border:none;background:none;cursor:pointer;">x</button></span>
        `;
        cartItemsEl.appendChild(li);
    });

    cartCountEl.textContent = cart.length;
    cartTotalEl.textContent = total.toLocaleString();
}

// 5. ลบสินค้าออกจากตะกร้า
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// 6. ปุ่มชำระเงิน
document.getElementById("checkout-btn").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("กรุณาเลือกการ์ดโปเกมอนลงตะกร้าก่อนชำระเงิน!");
    } else {
        const total = cart.reduce((sum, item) => sum + item.price, 0);
        alert(`ขอบคุณที่สั่งซื้อกับร้าน SABUI!\nจำนวนสินค้า: ${cart.length} ชิ้น\nยอดชำระทั้งหมด: ${total.toLocaleString()} บาท`);
        cart = [];
        updateCartUI();
    }
});

// โหลดหน้าเว็บครั้งแรกให้แสดงหมวด "ซื้อการ์ด" ทันที
window.onload = () => {
    filterProducts("single");
};
