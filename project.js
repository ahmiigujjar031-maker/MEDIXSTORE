// =============================
// LOADER
// =============================
window.addEventListener("load", () => {
    setTimeout(() => {
        const loader = document.getElementById("loader");
        if (loader) loader.style.display = "none";
    }, 800);
});


// =============================
// TOAST
// =============================
function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;

    toast.innerText = msg;
    toast.classList.add("show");

    setTimeout(() => toast.classList.remove("show"), 2500);
}


// =============================
// DATA (UPDATED)
// =============================
const medicines = [
    {
        id: 1,
        name: "Panadol Extra",
        category: "Pain Relief",
        company: "GSK",
        quantity: 120,
        price: 220,
        description: "Fever & headache relief",
        image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae",
        availableAt: "City Care Pharmacy"
    },
    {
        id: 2,
        name: "Brufen 400mg",
        category: "Pain Relief",
        company: "Abbott",
        quantity: 80,
        price: 380,
        description: "Pain & inflammation relief",
        image: "https://images.unsplash.com/photo-1603398938378-e54eab446dde",
        availableAt: "HealthPlus Medical"
    },
    {
        id: 3,
        name: "Vitamin C",
        category: "Supplements",
        company: "Nutrifactor",
        quantity: 200,
        price: 450,
        description: "Immunity booster",
        image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843",
        availableAt: "City Care Pharmacy"
    }
];

const stores = [
    {
        id: 1,
        name: "City Care Pharmacy",
        address: "Johar Town Lahore",
        rating: 4.9,
        lat: 31.4697,
        lng: 74.2728
    },
    {
        id: 2,
        name: "HealthPlus Medical",
        address: "DHA Lahore",
        rating: 4.7,
        lat: 31.4751,
        lng: 74.3572
    }
];


// =============================
// AUTH
// =============================
const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const authSection = document.getElementById("authSection");
const app = document.getElementById("app");

signupTab?.addEventListener("click", () => {
    signupForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
});

loginTab?.addEventListener("click", () => {
    loginForm.classList.remove("hidden");
    signupForm.classList.add("hidden");
});

signupForm?.addEventListener("submit", (e) => {
    e.preventDefault();

    localStorage.setItem("user", JSON.stringify({
        email: signupEmail.value,
        password: signupPassword.value
    }));

    showToast("Signup Successful");
});

loginForm?.addEventListener("submit", (e) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) return showToast("Please signup first");

    if (loginEmail.value === user.email && loginPassword.value === user.password) {
        authSection.style.display = "none";
        app.classList.remove("hidden");

        init();
        showToast("Login Success");
    } else {
        showToast("Invalid Login");
    }
});


// =============================
// DISPLAY MEDICINES (FIXED)
// =============================
function displayMedicines(list) {
    const box = document.getElementById("medicineResults");
    box.innerHTML = "";

    list.forEach(med => {

        box.innerHTML += `
        <div class="col-md-4">
            <div class="card p-2">

                <img src="${med.image}" style="height:140px;object-fit:cover">

                <h5>${med.name}</h5>

                <p>${med.description}</p>

                <p><b>Price:</b> Rs ${med.price}</p>

                <p><b>Available At:</b> ${med.availableAt}</p>

                <p><b>Stock:</b> ${med.quantity}</p>

                <button class="btn btn-primary btn-sm"
                    onclick="addToCart(${med.id})">
                    Add To Cart
                </button>

            </div>
        </div>
        `;
    });
}


// =============================
// STORES (FIXED + RATING)
// =============================
function displayStores() {
    const box = document.getElementById("storeGrid");
    box.innerHTML = "";

    stores.forEach(s => {
        box.innerHTML += `
        <div class="col-md-6">
            <div class="card p-3">

                <h5>${s.name}</h5>
                <p>${s.address}</p>
                <p>⭐ Rating: ${s.rating}</p>

                <button class="btn btn-dark btn-sm"
                    onclick="openMap(${s.lat},${s.lng})">
                    View Map
                </button>

            </div>
        </div>
        `;
    });
}


// =============================
// SEARCH FIX
// =============================
document.getElementById("searchBtn")?.addEventListener("click", () => {
    const q = medicineSearch.value.toLowerCase();

    const filtered = medicines.filter(m =>
        m.name.toLowerCase().includes(q)
    );

    displayMedicines(filtered);
});


// =============================
// CART
// =============================
let cart = [];

function addToCart(id) {
    const med = medicines.find(m => m.id === id);
    if (!med) return;

    const exist = cart.find(i => i.id === id);

    if (exist) exist.qty++;
    else cart.push({ ...med, qty: 1 });

    renderCart();
    showToast("Added to cart");
}

function renderCart() {
    const box = document.getElementById("cartItems");
    const totalBox = document.getElementById("checkoutSummary");
    const count = document.getElementById("cartCount");

    box.innerHTML = "";

    let total = 0;

    cart.forEach(item => {
        total += item.price * item.qty;

        box.innerHTML += `
        <div class="d-flex justify-content-between border p-2 mb-2">

            <div>
                <b>${item.name}</b><br>
                <small>Rs ${item.price}</small>
            </div>

            <div>
                <button onclick="changeQty(${item.id},-1)">-</button>
                ${item.qty}
                <button onclick="changeQty(${item.id},1)">+</button>
            </div>

        </div>
        `;
    });

    totalBox.innerHTML = `<h4>Total: Rs ${total}</h4>`;
    count.innerText = cart.length;
}

function changeQty(id, val) {
    const item = cart.find(i => i.id === id);
    if (!item) return;

    item.qty += val;

    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== id);
    }

    renderCart();
}


// =============================
// MAP FIX
// =============================
function openMap(lat, lng) {
    window.open(`https://www.google.com/maps?q=${lat},${lng}`, "_blank");
}


// =============================
// PAYMENT FIX (NEW ADDED)
// =============================
document.getElementById("checkoutBtn")?.addEventListener("click", () => {

    if (cart.length === 0) {
        showToast("Cart is empty");
        return;
    }

    const modal = new bootstrap.Modal(
        document.getElementById("paymentModal")
    );

    modal.show();
});


document.getElementById("placeOrderBtn")?.addEventListener("click", () => {

    let method = "";

    if (cardPayment.checked) method = "Card Payment";
    else if (codPayment.checked) method = "Cash On Delivery";
    else if (jazzcashPayment.checked) method = "JazzCash";

    showToast("Order placed via " + method);

    cart = [];
    renderCart();

    bootstrap.Modal.getInstance(
        document.getElementById("paymentModal")
    ).hide();
});


// =============================
// VIEW MEDICINE
// =============================
function viewMedicine(id) {
    const med = medicines.find(m => m.id === id);
    if (!med) return;

    showToast(
        `${med.name} | Stock: ${med.quantity} | Store: ${med.availableAt}`
    );
}


// =============================
// INIT
// =============================
function init() {
    displayMedicines(medicines);
    displayStores();

    document.getElementById("medicineCount").innerText = medicines.length;
    document.getElementById("storeCount").innerText = stores.length;
}