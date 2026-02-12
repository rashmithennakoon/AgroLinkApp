document.addEventListener('DOMContentLoaded', function() {
    renderCart();
});

function renderCart() {
    const displayArea = document.getElementById('cart-display');
    const summaryPanel = document.getElementById('summary-panel');
    
    // Load the items stored from the Product Page
    let cartItems = JSON.parse(localStorage.getItem('agroCart')) || [];

    if (cartItems.length === 0) {
        displayArea.innerHTML = `
            <div class="glass empty-msg">
                <h2>Your cart is empty</h2>
                <p>Add some fresh Sri Lankan juices to start an inquiry.</p>
                <button class="btn-continue" onclick="window.location.href='products.html'">Browse Products</button>
            </div>`;
        summaryPanel.style.display = 'none';
        return;
    }

    // Clear display and render each stored item
    summaryPanel.style.display = 'block';
    displayArea.innerHTML = "";
    let subtotal = 0;

    cartItems.forEach((item, index) => {
        subtotal += item.price;
        displayArea.innerHTML += `
            <div class="item-card glass">
                <div class="item-img"></div>
                <div class="item-info">
                    <h3>${item.name}</h3>
                    <p class="specs">Order Size: ${item.size}</p>
                    <p>Price: $${item.price.toFixed(2)}</p>
                </div>
                <button class="remove-btn" onclick="deleteItem(${index})"><i class="fas fa-times"></i></button>
            </div>
        `;
    });

    calculateTotals(subtotal);
}

function calculateTotals(subtotal) {
    const exportQuote = 75.00; // Fixed export fee
    const grandTotal = subtotal + exportQuote;

    document.getElementById('subtotal-val').innerText = `$${subtotal.toFixed(2)}`;
    document.getElementById('grand-total-val').innerText = `$${grandTotal.toFixed(2)}`;
}

function deleteItem(index) {
    let cart = JSON.parse(localStorage.getItem('agroCart'));
    cart.splice(index, 1); // Remove the item at this specific index
    localStorage.setItem('agroCart', JSON.stringify(cart));
    renderCart(); // Instantly refresh the view
}