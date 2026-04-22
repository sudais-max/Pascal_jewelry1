// 1. Page load hotay hi purana cart data check karo
document.addEventListener('DOMContentLoaded', () => {
    updateCartUI();
});

// 2. Add to Cart Function (Isko apne menu ke links par lagao)
// Example: <a href="#" onclick="addToCart('Gold Ring', 5000)">Original</a>
function addToCart(itemName, price) {
    let cart = JSON.parse(localStorage.getItem('userCart')) || [];

    // Item ka data object
    const newItem = {
        id: Date.now(),
        name: itemName,
        price: price
    };

    cart.push(newItem);
    
    // Local Storage mein save karo
    localStorage.setItem('userCart', JSON.stringify(cart));
    
    // Counter update karo
    updateCartUI();
    
    alert(itemName + " aapke cart mein save ho gaya!");
}

// 3. Cart Count ko update karne ka function
function updateCartUI() {
    let cart = JSON.parse(localStorage.getItem('userCart')) || [];
    const countElement = document.getElementById('cart-count');
    if(countElement) {
        countElement.innerText = cart.length;
    }
}

// 4. Cart dekhne ke liye function
function showCart() {
    let cart = JSON.parse(localStorage.getItem('userCart')) || [];
    if(cart.length === 0) {
        alert("Aapka cart abhi khali hai.");
    } else {
        console.log("Cart Items:", cart);
        alert("Cart mein total " + cart.length + " items hain. Details console mein check karein.");
    }
}
