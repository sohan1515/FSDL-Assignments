// Sample product data
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "electronics",
        price: 99.99,
        image: "https://via.placeholder.com/200x200?text=Headphones"
    },
    {
        id: 2,
        name: "T-Shirt",
        category: "clothing",
        price: 19.99,
        image: "https://via.placeholder.com/200x200?text=T-Shirt"
    },
    {
        id: 3,
        name: "JavaScript Book",
        category: "books",
        price: 29.99,
        image: "https://via.placeholder.com/200x200?text=JS+Book"
    },
    {
        id: 4,
        name: "Smartphone",
        category: "electronics",
        price: 599.99,
        image: "https://via.placeholder.com/200x200?text=Smartphone"
    },
    {
        id: 5,
        name: "Jeans",
        category: "clothing",
        price: 49.99,
        image: "https://via.placeholder.com/200x200?text=Jeans"
    },
    {
        id: 6,
        name: "Python Programming Book",
        category: "books",
        price: 34.99,
        image: "https://via.placeholder.com/200x200?text=Python+Book"
    },
    {
        id: 7,
        name: "Garden Hose",
        category: "home",
        price: 25.99,
        image: "https://via.placeholder.com/200x200?text=Garden+Hose"
    },
    {
        id: 8,
        name: "Bluetooth Speaker",
        category: "electronics",
        price: 79.99,
        image: "https://via.placeholder.com/200x200?text=Speaker"
    },
    {
        id: 9,
        name: "Throw Pillow",
        category: "home",
        price: 15.99,
        image: "https://via.placeholder.com/200x200?text=Pillow"
    },
    {
        id: 10,
        name: "Sweater",
        category: "clothing",
        price: 39.99,
        image: "https://via.placeholder.com/200x200?text=Sweater"
    },
    {
        id: 11,
        name: "Laptop Computer",
        category: "electronics",
        price: 899.99,
        image: "https://via.placeholder.com/200x200?text=Laptop"
    },
    {
        id: 12,
        name: "Coffee Mug",
        category: "home",
        price: 12.99,
        image: "https://via.placeholder.com/200x200?text=Coffee+Mug"
    },
    {
        id: 13,
        name: "Running Shoes",
        category: "clothing",
        price: 89.99,
        image: "https://via.placeholder.com/200x200?text=Running+Shoes"
    },
    {
        id: 14,
        name: "Data Structures Book",
        category: "books",
        price: 45.99,
        image: "https://via.placeholder.com/200x200?text=Data+Structures"
    },
    {
        id: 15,
        name: "Wall Clock",
        category: "home",
        price: 32.99,
        image: "https://via.placeholder.com/200x200?text=Wall+Clock"
    },
    {
        id: 16,
        name: "Tablet",
        category: "electronics",
        price: 349.99,
        image: "https://via.placeholder.com/200x200?text=Tablet"
    },
    {
        id: 17,
        name: "Dress Shirt",
        category: "clothing",
        price: 59.99,
        image: "https://via.placeholder.com/200x200?text=Dress+Shirt"
    },
    {
        id: 18,
        name: "Cooking Recipe Book",
        category: "books",
        price: 24.99,
        image: "https://via.placeholder.com/200x200?text=Cooking+Book"
    },
    {
        id: 19,
        name: "Outdoor Grill",
        category: "home",
        price: 199.99,
        image: "https://via.placeholder.com/200x200?text=Grill"
    },
    {
        id: 20,
        name: "Wireless Mouse",
        category: "electronics",
        price: 29.99,
        image: "https://via.placeholder.com/200x200?text=Mouse"
    }
];

// Function to render products
function renderProducts(productsToShow) {
    const productsGrid = document.getElementById('products-grid');
    productsGrid.innerHTML = '';

    productsToShow.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p class="category">${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</p>
            <p class="price">$${product.price.toFixed(2)}</p>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Function to apply all filters
function applyFilters() {
    let filteredProducts = [...products];

    // Category filter
    const selectedCategory = document.getElementById('category-filter').value;
    if (selectedCategory !== 'all') {
        filteredProducts = filteredProducts.filter(product => product.category === selectedCategory);
    }

    // Search filter
    const searchTerm = document.getElementById('search-input').value.toLowerCase().trim();
    if (searchTerm) {
        filteredProducts = filteredProducts.filter(product =>
            product.name.toLowerCase().includes(searchTerm)
        );
    }

    // Price range filter
    const minPrice = parseFloat(document.getElementById('price-min').value) || 0;
    const maxPrice = parseFloat(document.getElementById('price-max').value) || Infinity;
    filteredProducts = filteredProducts.filter(product =>
        product.price >= minPrice && product.price <= maxPrice
    );

    // Sorting
    const sortBy = document.getElementById('sort-select').value;
    switch (sortBy) {
        case 'name-asc':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'name-desc':
            filteredProducts.sort((a, b) => b.name.localeCompare(a.name));
            break;
        case 'price-asc':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        default:
            // Keep default order
            break;
    }

    renderProducts(filteredProducts);
}

// Function to clear all filters
function clearAllFilters() {
    document.getElementById('category-filter').value = 'all';
    document.getElementById('search-input').value = '';
    document.getElementById('price-min').value = '';
    document.getElementById('price-max').value = '';
    document.getElementById('sort-select').value = 'default';
    applyFilters();
}

// Event listeners
document.getElementById('category-filter').addEventListener('change', applyFilters);
document.getElementById('search-input').addEventListener('input', applyFilters);
document.getElementById('price-min').addEventListener('input', applyFilters);
document.getElementById('price-max').addEventListener('input', applyFilters);
document.getElementById('sort-select').addEventListener('change', applyFilters);
document.getElementById('clear-filters').addEventListener('click', clearAllFilters);

// Initial render
renderProducts(products);