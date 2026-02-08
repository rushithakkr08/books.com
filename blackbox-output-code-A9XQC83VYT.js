let cart = [];
let cartCount = 0;
let cartTotal = 0;

document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', () => {
        const id = button.dataset.id;
        const name = button.dataset.name;
        const price = parseFloat(button.dataset.price);
        
        cart.push({ id, name, price });
        cartCount++;
        cartTotal += price;
        
        updateCart();
    });
});

function updateCart() {
    document.getElementById('cart-count').textContent = cartCount;
    document.getElementById('cart-total').textContent = cartTotal.toFixed(2);
    
    const cartItems = document.getElementById('cart-items');
    cartItems.innerHTML = '';
    cart.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.name} - $${item.price}`;
        cartItems.appendChild(li);
    });
    
    document.getElementById('cart').style.display = cart.length > 0 ? 'block' : 'none';
}

document.getElementById('checkout').addEventListener('click', () => {
    alert('Checkout functionality not implemented. Integrate with a payment gateway like Stripe.');
});