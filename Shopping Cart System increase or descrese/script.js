const products = [
    { id: 1, name: 'Product A', price: 10.00 },
    { id: 2, name: 'Product B', price: 20.00 },
    { id: 3, name: 'Product C', price: 15.00 }
];

const cart = {};

function renderAvailableProducts() {
    const container = document.getElementById('products-container');
    container.innerHTML = '';
    products.forEach(product => {
        const productDiv = document.createElement('div');
        productDiv.className = 'product';
        productDiv.innerHTML = `
            <div class="product-name">${product.name}</div>
            <div class="product-price">$${product.price.toFixed(2)}</div>
            <button onclick="addToCart(${product.id})" class="add-btn">Add to Cart</button>
        `;
        container.appendChild(productDiv);
    });
}

function renderCart() {
    const container = document.getElementById('cart-container');
    container.innerHTML = '';
    products.forEach(product => {
        const qty = cart[product.id] || 0;
        if (qty > 0) {
            const productDiv = document.createElement('div');
            productDiv.className = 'product';
            productDiv.innerHTML = `
                <div class="product-name">${product.name}</div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="quantity-controls">
                    <button onclick="changeQuantity(${product.id}, -1)">-</button>
                    <input type="number" class="quantity" id="qty-${product.id}" value="${qty}" min="0" onchange="updateQuantity(${product.id})">
                    <button onclick="changeQuantity(${product.id}, 1)">+</button>
                </div>
                <button onclick="removeItem(${product.id})" class="remove-btn">Remove</button>
            `;
            container.appendChild(productDiv);
        }
    });
}

function changeQuantity(id, delta) {
    const qtyInput = document.getElementById(`qty-${id}`);
    let qty = parseInt(qtyInput.value) || 0;
    qty += delta;
    if (qty < 0) qty = 0;
    qtyInput.value = qty;
    cart[id] = qty;
    updateTotal();
}

function addToCart(id) {
    cart[id] = (cart[id] || 0) + 1;
    renderCart();
    updateTotal();
}

function updateQuantity(id) {
    const qtyInput = document.getElementById(`qty-${id}`);
    let qty = parseInt(qtyInput.value) || 0;
    if (qty < 0) qty = 0;
    qtyInput.value = qty;
    cart[id] = qty;
    updateTotal();
    renderCart(); // to hide if qty becomes 0
}

function removeItem(id) {
    cart[id] = 0;
    renderCart();
    updateTotal();
}

function updateTotal() {
    let total = 0;
    products.forEach(product => {
        const qty = cart[product.id] || 0;
        total += qty * product.price;
    });
    const totalSpan = document.getElementById('total-price');
    totalSpan.textContent = total.toFixed(2);
    totalSpan.classList.add('updating');
    setTimeout(() => totalSpan.classList.remove('updating'), 500);
}

function checkout() {
    let total = 0;
    products.forEach(product => {
        const qty = cart[product.id] || 0;
        total += qty * product.price;
    });
    if (total > 0) {
        alert(`Checkout successful! Total: $${total.toFixed(2)}`);
    } else {
        alert('Your cart is empty.');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    renderAvailableProducts();
    renderCart();
});