const API_BASE = 'http://localhost:3000';

const API_URL = `${API_BASE}/api/cart`;


// =========================
// NOTIFICATION
// =========================
function showNotification(
    message,
    type = 'success'
) {

    const notification =
        document.getElementById(
            'notification'
        );

    if (!notification) return;

    const box =
        document.getElementById(
            'notification-box'
        );

    const text =
        document.getElementById(
            'notification-text'
        );

    const icon =
        document.getElementById(
            'notification-icon'
        );

    text.innerText = message;

    if (type === 'success') {

        box.className =
            'bg-green-500 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 min-w-[300px]';

        icon.setAttribute(
            'data-lucide',
            'check-circle'
        );

    } else {

        box.className =
            'bg-red-500 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 min-w-[300px]';

        icon.setAttribute(
            'data-lucide',
            'alert-circle'
        );
    }

    lucide.createIcons();

    notification.classList.remove(
        'translate-x-[150%]'
    );

    setTimeout(() => {

        notification.classList.add(
            'translate-x-[150%]'
        );

    }, 2500);
}


// =========================
// UPDATE BADGE
// =========================
async function updateCartBadge() {

    try {

        const res =
            await fetch(API_URL);

        const cart =
            await res.json();

        const totalQty =
            cart.reduce((sum, item) => {

                return sum + item.qty;

            }, 0);

        const badge =
            document.getElementById(
                'cart-badge'
            );

        if (badge) {

            badge.innerText =
                totalQty;

            badge.style.opacity =
                totalQty > 0 ? '1' : '0';
        }

    } catch (err) {

        console.log(err);
    }
}


// =========================
// ADD TO CART
// =========================
async function addToCart(
    productId,
    name,
    price,
    img,
    qty = 1
) {

    // CHECK LOGIN
    const user =
        localStorage.getItem('user');

    if (!user) {

        showNotification(
            'Please login to buy products',
            'error'
        );

        setTimeout(() => {

            window.location.href =
                'login.html';

        }, 1500);

        return;
    }

    try {

        const response =
            await fetch(API_URL, {

                method: 'POST',

                headers: {
                    'Content-Type':
                        'application/json'
                },

                body: JSON.stringify({

                    productId,

                    name,

                    price,

                    qty,

                    img
                })
            });

        const data =
            await response.json();

        if (response.ok) {

            updateCartBadge();

            showNotification(
                `${name} added to cart`,
                'success'
            );

        } else {

            showNotification(
                data.message ||
                'Failed to add product',
                'error'
            );
        }

    } catch (err) {

        console.log(err);

        showNotification(
            'Server connection failed',
            'error'
        );
    }
}


// =========================
// CART PAGE
// =========================
async function renderCart() {

    const container =
        document.getElementById(
            'cart-items-container'
        );

    if (!container) return;

    try {

        const res =
            await fetch(API_URL);

        const cart =
            await res.json();

        if (cart.length === 0) {

            container.innerHTML = `
                <div class="text-center text-gray-400 italic p-10">
                    Your cart is empty.
                </div>
            `;

            return;
        }

        let html = '';

        cart.forEach(item => {

            html += `
            <div class="bg-white p-6 rounded-3xl flex justify-between items-center border border-gray-100 shadow-sm">

                <div class="flex items-center gap-6">

                    <img
                        src="${item.img}"
                        class="w-20 h-20 rounded-xl object-cover"
                    >

                    <div>

                        <h4 class="serif text-xl">
                            ${item.name}
                        </h4>

                        <p class="text-[#A07855] font-bold mt-2">
                            $${item.price}
                        </p>

                    </div>

                </div>

                <button
                    onclick="deleteItem('${item._id}')"
                    class="text-red-400 hover:text-red-600"
                >
                    Remove
                </button>

            </div>
            `;
        });

        container.innerHTML = html;

    } catch (err) {

        console.log(err);
    }
}


// =========================
// DELETE ITEM
// =========================
async function deleteItem(id) {

    await fetch(`${API_URL}/${id}`, {

        method: 'DELETE'
    });

    renderCart();

    updateCartBadge();
}


// =========================
// INIT
// =========================
document.addEventListener(
    'DOMContentLoaded',
    () => {

        updateCartBadge();

        renderCart();

        lucide.createIcons();
    }
);