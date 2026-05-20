const API_URL = 'http://localhost:3000/api/cart';


// ===============================
// LOAD CART BADGE
// ===============================
async function loadCartBadge() {

    try {

        const res = await fetch(API_URL);

        const cart = await res.json();

        let totalQty = 0;

        cart.forEach(item => {

            totalQty += Number(item.qty);

        });

        const badge =
            document.getElementById('cart-badge');

        if (badge) {

            badge.innerText = totalQty;

        }

    } catch (err) {

        console.log('Badge Error:', err);

    }
}


// ===============================
// ADD TO CART
// ===============================
async function addToCart(id, name, price, img) {

    // =========================
    // CHECK LOGIN
    // =========================

    const user =
        localStorage.getItem("user");

    if (!user) {

        alert(
            "Please login to add products to cart."
        );

        window.location.href =
            "/login.html";

        return;
    }

    try {

        const res = await fetch(API_URL, {

            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({

                productId: id,

                name: name,

                price: Number(price),

                qty: 1,

                img: img

            })

        });

        const data = await res.json();

        console.log(data);

        loadCartBadge();

        alert(name + ' added to cart!');

    } catch (err) {

        console.log('Add Error:', err);

    }
}


// ===============================
// LOAD CART PAGE
// ===============================
async function loadCartPage() {

    const container =
        document.getElementById(
            'cart-items-container'
        );

    if (!container) return;

    try {

        const res = await fetch(API_URL);

        const cart = await res.json();

        // EMPTY CART
        if (cart.length === 0) {

            container.innerHTML = `

                <div class="bg-white rounded-3xl p-12 text-center border border-gray-100">

                    <h2 class="text-2xl serif mb-3">
                        Your cart is empty
                    </h2>

                    <p class="text-gray-400 text-sm">
                        Add products to continue shopping.
                    </p>

                </div>

            `;

            updateSummary(0);

            return;
        }

        let subtotal = 0;

        let html = '';

        cart.forEach(item => {

            const price =
                Number(item.price);

            const qty =
                Number(item.qty);

            const total =
                price * qty;

            subtotal += total;

            html += `

            <div class="bg-white border border-gray-100 rounded-[28px] p-5 flex items-center justify-between shadow-sm hover:shadow-md transition-all">

                <!-- LEFT -->
                <div class="flex items-center gap-5">

                    <img
                        src="${item.img}"
                        class="w-28 h-28 rounded-2xl object-cover">

                    <div>

                        <h3 class="serif text-3xl leading-none mb-3">

                            ${item.name}

                        </h3>

                        <p class="text-[#A07855] text-2xl font-medium mb-4">

                            $${price.toFixed(2)}

                        </p>

                        <!-- QUANTITY -->
                        <div class="flex items-center gap-4">

                            <button
                                onclick="changeQty('${item._id}', ${qty - 1})"
                                class="w-10 h-10 rounded-full border border-gray-200 hover:bg-gray-50 transition">

                                -

                            </button>

                            <span class="font-semibold text-lg min-w-[20px] text-center">

                                ${qty}

                            </span>

                            <button
                                onclick="changeQty('${item._id}', ${qty + 1})"
                                class="w-10 h-10 rounded-full border border-gray-200 hover:bg-gray-50 transition">

                                +

                            </button>

                        </div>

                    </div>

                </div>

                <!-- RIGHT -->
                <div class="text-right">

                    <div class="text-4xl font-bold serif mb-5">

                        $${total.toFixed(2)}

                    </div>

                    <button
                        onclick="removeItem('${item._id}')"
                        class="text-red-400 hover:text-red-600 text-sm transition">

                        Remove

                    </button>

                </div>

            </div>

            `;
        });

        container.innerHTML = html;

        updateSummary(subtotal);

        loadCartBadge();

    } catch (err) {

        console.log('Cart Page Error:', err);

    }
}


// ===============================
// UPDATE SUMMARY
// ===============================
function updateSummary(subtotal) {

    const tax = subtotal * 0.08;

    const total = subtotal + tax;

    const subtotalEl =
        document.getElementById(
            'summary-subtotal'
        );

    const taxEl =
        document.getElementById(
            'summary-tax'
        );

    const totalEl =
        document.getElementById(
            'summary-total'
        );

    if (subtotalEl) {

        subtotalEl.innerText =
            '$' + subtotal.toFixed(2);

    }

    if (taxEl) {

        taxEl.innerText =
            '$' + tax.toFixed(2);

    }

    if (totalEl) {

        totalEl.innerText =
            '$' + total.toFixed(2);

    }
}


// ===============================
// CHANGE QUANTITY
// ===============================
async function changeQty(id, qty) {

    if (qty < 1) {

        removeItem(id);

        return;
    }

    try {

        await fetch(API_URL + '/' + id, {

            method: 'PUT',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({

                qty: Number(qty)

            })

        });

        loadCartPage();

    } catch (err) {

        console.log('Qty Error:', err);

    }
}


// ===============================
// REMOVE ITEM
// ===============================
async function removeItem(id) {

    try {

        await fetch(API_URL + '/' + id, {

            method: 'DELETE'

        });

        loadCartPage();

    } catch (err) {

        console.log('Delete Error:', err);

    }
}


// ===============================
// INIT
// ===============================
loadCartBadge();

loadCartPage();