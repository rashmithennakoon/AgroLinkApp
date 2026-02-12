// 1. Your Actual Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyCk0PCNJBUUV8YRr71fbyMFpa4cwbh8hL8",
    authDomain: "agrolink-8423d.firebaseapp.com",
    databaseURL: "https://agrolink-8423d-default-rtdb.firebaseio.com",
    projectId: "agrolink-8423d",
    storageBucket: "agrolink-8423d.firebasestorage.app",
    messagingSenderId: "585654263786",
    appId: "1:585654263786:web:476748d2efcde579969c93",
    measurementId: "G-NYF7GH3DXG"
};

// 2. Initialize Firebase using the Compat SDK (Best for GitHub Pages)
firebase.initializeApp(firebaseConfig);
const database = firebase.database();

document.addEventListener('DOMContentLoaded', () => {
    loadCheckoutSummary();
});

// Function to display items from LocalStorage
function loadCheckoutSummary() {
    const itemsList = document.getElementById('checkout-items');
    const cart = JSON.parse(localStorage.getItem('agroCart')) || [];
    let subtotal = 0;

    if (cart.length === 0) {
        itemsList.innerHTML = "<p style='color:rgba(255,255,255,0.5)'>Your cart is empty.</p>";
        return;
    }

    itemsList.innerHTML = "";
    cart.forEach(item => {
        subtotal += parseFloat(item.price);
        itemsList.innerHTML += `
            <div class="row" style="margin-bottom: 10px; border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 5px;">
                <span>${item.name} (${item.size})</span>
                <span>$${parseFloat(item.price).toFixed(2)}</span>
            </div>
        `;
    });

    const deliveryFee = 2.00;
    const total = subtotal + deliveryFee;

    document.getElementById('subtotal').innerText = `$${subtotal.toFixed(2)}`;
    document.getElementById('total').innerText = `$${total.toFixed(2)}`;
}

// Function to collect data and save to database
function confirmOrder() {
    // Collect Delivery Information from your form
    const deliveryDetails = {
        fullName: document.getElementById('cust-name').value.trim(),
        address: document.getElementById('cust-address').value.trim(),
        city: document.getElementById('cust-city').value.trim(),
        country: document.getElementById('cust-country').value.trim(),
        phone: document.getElementById('cust-phone').value.trim(),
        instructions: document.getElementById('cust-notes').value.trim(),
        orderDate: new Date().toLocaleString()
    };

    // Validation: Require Name, Address, and Phone
    if (!deliveryDetails.fullName || !deliveryDetails.phone || !deliveryDetails.address) {
        alert("Please fill in your Name, Address, and Telephone Number.");
        return;
    }

    const cartItems = JSON.parse(localStorage.getItem('agroCart')) || [];
    const grandTotal = document.getElementById('total').innerText;

    // 3. Push to Firebase Realtime Database
    const ordersRef = database.ref('orders');
    const newOrderRef = ordersRef.push();
    
    newOrderRef.set({
        customerInfo: deliveryDetails,
        itemsOrdered: cartItems,
        totalAmount: grandTotal,
        status: "Awaiting Payment"
    })
    .then(() => {
        // Clear cart after successful order save
        localStorage.removeItem('agroCart');
        // Success: Go to the payment page
        window.location.href = 'payment.html';
    })
    .catch((error) => {
        console.error("Database Error: ", error);
        alert("Submission failed. Ensure your Database Rules are set to true.");
    });
}