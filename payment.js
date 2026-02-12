document.addEventListener('DOMContentLoaded', () => {
    // Show the total from previous pages
    const cart = JSON.parse(localStorage.getItem('agroCart')) || [];
    let subtotal = cart.reduce((acc, item) => acc + parseFloat(item.price), 0);
    const total = subtotal + 75.00; // Adding export fee
    
    document.getElementById('display-total').innerText = `$${total.toFixed(2)}`;
});

function handlePayment(event) {
    event.preventDefault(); // Stop form from actually submitting

    // 1. Show the success modal
    const modal = document.getElementById('success-modal');
    modal.style.display = 'flex';

    // 2. Clear the cart data
    localStorage.removeItem('agroCart');

    // 3. Wait 3 seconds, then go home
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 3500);
}