// Function to handle Image Switching in the Gallery
function changeImg(src) {
    document.getElementById('main-product-img').src = src;
}

// Function to handle Interactive Tabs (Description, Ingredients, etc.)
function openTab(evt, tabName) {
    let i, tabcontent, tabbtns;
    // Hide all tab content
    tabcontent = document.getElementsByClassName("tab-content");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
    }
    // Deactivate all tab buttons
    tabbtns = document.getElementsByClassName("tab-btn");
    for (i = 0; i < tabbtns.length; i++) {
        tabbtns[i].className = tabbtns[i].className.replace(" active", "");
    }
    // Show current tab and set button as active
    document.getElementById(tabName).style.display = "block";
    evt.currentTarget.className += " active";
}

// Function to add product to LocalStorage WITHOUT redirecting
function addToCart(name, price, image, size) {
    let cart = JSON.parse(localStorage.getItem('agroCart')) || [];
    
    const product = {
        name: name,
        price: price,
        image: image,
        size: size,
        quantity: 1
    };

    cart.push(product);
    localStorage.setItem('agroCart', JSON.stringify(cart));

    // Show visual confirmation
    showToast(name);
    // Update the counter in the header
    updateCartCounter();
}

// Function to create and show the Toast Notification
function showToast(name) {
    const toast = document.createElement('div');
    toast.className = 'cart-toast';
    toast.innerHTML = `
        <i class="fas fa-check-circle"></i> 
        <span><strong>${name}</strong> added to cart!</span>
        <a href="cart.html" class="toast-link">View Cart</a>
    `;
    document.body.appendChild(toast);

    // Fade out and remove after 3.5 seconds
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 500);
    }, 3500);
}

// Function to update the cart count badge in the navigation
function updateCartCounter() {
    let cart = JSON.parse(localStorage.getItem('agroCart')) || [];
    const cartLink = document.getElementById('cart-link'); // Ensure your header link has this ID
    
    if (cart.length > 0) {
        cartLink.innerHTML = `Inquiry Cart <i class="fas fa-shopping-cart"></i> <span class="cart-badge">${cart.length}</span>`;
    }
}

// Ensure the counter is correct when the page loads
document.addEventListener('DOMContentLoaded', updateCartCounter);