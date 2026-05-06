// Hàm cập nhật Badge trên Header (Dùng chung cho mọi trang)
function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem('atelier_cart')) || [];
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const badge = document.getElementById('cart-badge');
    if (badge) {
        badge.innerText = totalQty;
        // Ẩn badge nếu giỏ hàng trống (tùy chọn)
        badge.style.opacity = totalQty > 0 ? "1" : "0";
    }
}

// Chạy hàm cập nhật ngay khi trang vừa tải xong
document.addEventListener('DOMContentLoaded', updateCartBadge);
function addToCart(name, price, img) {
    let qtyInput = document.getElementById('detail-qty');
    let qty = qtyInput ? parseInt(qtyInput.value) : 1;
    
    // Lấy giỏ hàng hiện tại từ localStorage
    let cart = JSON.parse(localStorage.getItem('atelier_cart')) || [];
    
    // Kiểm tra trùng lặp
    let existingItem = cart.find(item => item.name === name);
    if (existingItem) {
        existingItem.qty += qty;
    } else {
        cart.push({ name, price, qty, img });
    }
    
    // Lưu lại vào localStorage
    localStorage.setItem('atelier_cart', JSON.stringify(cart));
    
    // Cập nhật Badge ngay lập tức
    updateCartBadge();
    
    alert(`Đã thêm ${qty} ${name} vào giỏ hàng!`);
}

function renderCart() {
    // Đọc từ localStorage thay vì biến tạm
    const cart = JSON.parse(localStorage.getItem('atelier_cart')) || [];
    const container = document.getElementById('cart-items-container');
    
    if (cart.length === 0) {
        container.innerHTML = "Giỏ hàng trống";
        updateSummary(0);
        updateCartBadge();
        return;
    }

    let html = '';
    let subtotal = 0;

    cart.forEach((item, index) => {
        subtotal += item.price * item.qty;
        html += `
            <div class="bg-white p-6 rounded-3xl flex justify-between items-center border border-gray-100 shadow-sm">
                <div class="flex items-center space-x-6">
                    <img src="${item.img}" class="w-20 h-20 rounded-xl object-cover">
                    <div>
                        <h4 class="serif text-xl">${item.name}</h4>
                        <div class="flex items-center border rounded-lg mt-2">
                            <button onclick="updateQty(${index}, -1)" class="px-2">-</button>
                            <span class="px-3">${item.qty}</span>
                            <button onclick="updateQty(${index}, 1)" class="px-2">+</button>
                        </div>
                    </div>
                </div>
                <div class="text-right">
                    <p class="font-bold text-[#A07855]">$${(item.price * item.qty).toFixed(2)}</p>
                    <button onclick="deleteItem(${index})" class="text-gray-300 hover:text-red-500">×</button>
                </div>
            </div>`;
    });

    container.innerHTML = html;
    updateSummary(subtotal);
    updateCartBadge(); // Luôn cập nhật Header
}

function updateQty(index, delta) {
    let cart = JSON.parse(localStorage.getItem('atelier_cart'));
    cart[index].qty += delta;
    if (cart[index].qty <= 0) cart.splice(index, 1);
    
    localStorage.setItem('atelier_cart', JSON.stringify(cart));
    renderCart();
}
