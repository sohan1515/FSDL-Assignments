let allProducts = [];
let filteredProducts = [];
let currentPage = 1;
const itemsPerPage = 6;
let cart = JSON.parse(localStorage.getItem('cart')) || [];

document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('search-input');
    const sortSelect = document.getElementById('sort-select');
    const cartIcon = document.getElementById('cart-icon');
    const modal = document.getElementById('product-modal');
    const closeBtn = document.querySelector('.close');

    searchInput.addEventListener('input', filterProducts);
    sortSelect.addEventListener('change', sortProducts);
    cartIcon.addEventListener('click', showCart);
    closeBtn.addEventListener('click', () => modal.style.display = 'none');
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });

    fetch('products.json')
        .then(response => response.json())
        .then(products => {
            allProducts = products;
            filteredProducts = [...allProducts];
            sortProducts();
            displayProducts();
            updateCartCount();
        })
        .catch(error => {
            console.error('Error loading products:', error);
            document.getElementById('product-gallery').innerHTML = '<p>Error loading products. Please try again later.</p>';
        });
});

function filterProducts() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    filteredProducts = allProducts.filter(product =>
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm)
    );
    sortProducts();
    currentPage = 1;
    displayProducts();
}

function sortProducts() {
    const sortValue = document.getElementById('sort-select').value;
    filteredProducts.sort((a, b) => {
        switch (sortValue) {
            case 'name-asc':
                return a.name.localeCompare(b.name);
            case 'name-desc':
                return b.name.localeCompare(a.name);
            case 'price-asc':
                return a.price - b.price;
            case 'price-desc':
                return b.price - a.price;
            default:
                return 0;
        }
    });
    displayProducts();
}

function displayProducts() {
    const gallery = document.getElementById('product-gallery');
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const productsToDisplay = filteredProducts.slice(startIndex, endIndex);

    gallery.innerHTML = '';
    productsToDisplay.forEach(product => {
        const card = createProductCard(product);
        gallery.appendChild(card);
    });

    renderPagination();
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'card';

    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <div class="card-content">
            <h3>${product.name}</h3>
            <p class="price">$${product.price.toFixed(2)}</p>
            <p>${product.description}</p>
            <button class="btn btn-secondary" onclick="viewDetails(${product.id})">View Details</button>
            <button class="btn" onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
    `;

    return card;
}

function viewDetails(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (product) {
        const modalDetails = document.getElementById('modal-details');
        modalDetails.innerHTML = `
            <img src="${product.image}" alt="${product.name}" style="width: 100%; max-width: 300px; height: auto;">
            <h2>${product.name}</h2>
            <p class="price">$${product.price.toFixed(2)}</p>
            <p>${product.description}</p>
            <button class="btn" onclick="addToCart(${product.id}); document.getElementById('product-modal').style.display='none';">Add to Cart</button>
        `;
        document.getElementById('product-modal').style.display = 'block';
    }
}

function addToCart(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (product) {
        const existingItem = cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        alert(`${product.name} added to cart!`);
    }
}

function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function showCart() {
    const modalDetails = document.getElementById('modal-details');
    if (cart.length === 0) {
        modalDetails.innerHTML = '<p>Your cart is empty.</p>';
    } else {
        let cartHTML = '<h2>Your Cart</h2><ul>';
        let total = 0;
        cart.forEach(item => {
            cartHTML += `<li>${item.name} - $${item.price.toFixed(2)} x ${item.quantity} = $${(item.price * item.quantity).toFixed(2)}</li>`;
            total += item.price * item.quantity;
        });
        cartHTML += `</ul><p><strong>Total: $${total.toFixed(2)}</strong></p>`;
        cartHTML += '<button class="btn" onclick="checkout()">Checkout</button>';
        modalDetails.innerHTML = cartHTML;
    }
    document.getElementById('product-modal').style.display = 'block';
}

function checkout() {
    alert('Checkout functionality not implemented. This is a demo!');
}

function renderPagination() {
    const pagination = document.getElementById('pagination');
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    pagination.innerHTML = '';

    for (let i = 1; i <= totalPages; i++) {
        const button = document.createElement('button');
        button.textContent = i;
        button.className = i === currentPage ? 'active' : '';
        button.addEventListener('click', () => {
            currentPage = i;
            displayProducts();
        });
        pagination.appendChild(button);
    }
}