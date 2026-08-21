// Storage Keys
const KEYS = {
  MENU: 'addiseats_menu',
  ORDERS: 'addiseats_orders',
  CART: 'addiseats_cart',
  FAVORITES: 'addiseats_favorites',
  THEME: 'addiseats_theme'
};

let menu = [];
let cart = JSON.parse(localStorage.getItem(KEYS.CART)) || [];
let activeCategory = 'all';

document.addEventListener('DOMContentLoaded', async () => {
  initTheme();
  await loadMenu();
  setupEventListeners();
  renderCart();
});

function initTheme() {
  const savedTheme = localStorage.getItem(KEYS.THEME) || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
}

async function loadMenu() {
  const localData = localStorage.getItem(KEYS.MENU);
  if (localData) {
    menu = JSON.parse(localData);
  } else {
    try {
      const res = await fetch('data/menu.json');
      menu = await res.json();
      localStorage.setItem(KEYS.MENU, JSON.stringify(menu));
    } catch (err) {
      console.error('Failed to load menu:', err);
    }
  }
  renderMenu();
}

function renderMenu() {
  const grid = document.getElementById('menuGrid');
  const search = document.getElementById('searchInput').value.toLowerCase();
  
  const filtered = menu.filter(item => {
    const matchesCat = activeCategory === 'all' || item.category.toLowerCase() === activeCategory.toLowerCase();
    const matchesSearch = item.name.toLowerCase().includes(search) || 
                          item.ingredients.some(i => i.toLowerCase().includes(search));
    return matchesCat && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p>No dishes found matching your criteria.</p>`;
    return;
  }

  grid.innerHTML = filtered.map(item => `
    <div class="card">
      <img src="${item.image}" alt="${item.name}">
      <div class="card-body">
        <div class="card-title">
          <span>${item.name}</span>
          <span class="price">${item.price} ETB</span>
        </div>
        <p class="card-desc">${item.description}</p>
        <div class="card-footer">
          <button class="btn-primary" onclick="addToCart(${item.id})">Add to Cart</button>
        </div>
      </div>
    </div>
  `).join('');
}

function addToCart(id) {
  const item = menu.find(m => m.id === id);
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  saveCart();
}

function updateQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(c => c.id !== id);
  }
  saveCart();
}

function saveCart() {
  localStorage.setItem(KEYS.CART, JSON.stringify(cart));
  renderCart();
}

function renderCart() {
  const itemsContainer = document.getElementById('cartItems');
  const countBadge = document.getElementById('cartCount');
  
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  
  countBadge.textContent = totalCount;
  
  if (cart.length === 0) {
    itemsContainer.innerHTML = '<p>Your cart is empty.</p>';
  } else {
    itemsContainer.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div>
          <h4>${item.name}</h4>
          <p>${item.price} ETB x ${item.qty}</p>
        </div>
        <div>
          <button onclick="updateQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button onclick="updateQty(${item.id}, 1)">+</button>
        </div>
      </div>
    `).join('');
  }

  const delivery = subtotal > 0 ? 50 : 0;
  document.getElementById('subtotalPrice').textContent = `${subtotal} ETB`;
  document.getElementById('deliveryPrice').textContent = `${delivery} ETB`;
  document.getElementById('totalPrice').textContent = `${subtotal + delivery} ETB`;
}

function setupEventListeners() {
  document.getElementById('themeToggle').addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem(KEYS.THEME, next);
  });

  document.getElementById('searchInput').addEventListener('input', renderMenu);

  document.getElementById('categoryFilters').addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON') {
      document.querySelectorAll('#categoryFilters button').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      activeCategory = e.target.dataset.cat;
      renderMenu();
    }
  });

  document.getElementById('cartBtn').addEventListener('click', () => {
    document.getElementById('cartDrawer').classList.add('open');
  });

  document.getElementById('closeCartBtn').addEventListener('click', () => {
    document.getElementById('cartDrawer').classList.remove('open');
  });

    document.querySelector('a[href="#favorites"]').addEventListener('click', (e) => {
    e.preventDefault();
    showFavorites();
  });

  document.querySelector('a[href="#orders"]').addEventListener('click', (e) => {
    e.preventDefault();
    showOrders();
  });

  document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) return alert('Cart is empty!');
    document.getElementById('checkoutModal').classList.remove('hidden');
  });

  document.getElementById('checkoutForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const orders = JSON.parse(localStorage.getItem(KEYS.ORDERS)) || [];
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    
    const newOrder = {
      id: Date.now(),
      customer: {
        name: document.getElementById('custName').value,
        phone: document.getElementById('custPhone').value,
        area: document.getElementById('custArea').value,
      },
      notes: document.getElementById('orderNotes').value,
      items: [...cart],
      total: subtotal + 50,
      status: 'pending',
      timestamp: new Date().toISOString()
    };

    orders.push(newOrder);
    localStorage.setItem(KEYS.ORDERS, JSON.stringify(orders));
    cart = [];
    saveCart();

    document.getElementById('checkoutModal').classList.add('hidden');
    document.getElementById('cartDrawer').classList.remove('open');
    alert('Order placed successfully!');
  });
}

// Default items if localStorage is empty
const defaultMenu = [
    { name: "Doro Wat", category: "Ethiopian", price: "250 ETB" },
    { name: "Tibs", category: "Ethiopian", price: "450 ETB" },
    { name: "Shiro Wat", category: "Ethiopian", price: "180 ETB" },
    { name: "Kitfo", category: "Ethiopian", price: "400 ETB" }
];

// Read from shared localStorage key
function displayCustomerMenu() {
    const container = document.getElementById('customer-menu-container');
    if (!container) return;

    // Retrieve items updated by admin dashboard
    const menuItems = JSON.parse(localStorage.getItem('addisEatsMenu')) || defaultMenu;

    // Render cards to customer view
    container.innerHTML = menuItems.map(item => `
        <div class="menu-card">
            <h3>${item.name}</h3>
            <p class="category">${item.category}</p>
            <p class="price">${item.price}</p>
            <button class="order-btn">Add to Order</button>
        </div>
    `).join('');
}

// Render on page load
document.addEventListener('DOMContentLoaded', displayCustomerMenu);


function loadAdminDishes() {
    const container = document.getElementById('admin-added-dishes');
    if (!container) return;

    // Get dishes added from the Admin Dashboard
    const adminDishes = JSON.parse(localStorage.getItem('addisEatsMenu')) || [];

    if (adminDishes.length === 0) {
        container.innerHTML = `<p style="color: #666;">No custom dishes added yet.</p>`;
        return;
    }

    // Render cards matching your main menu styling
    container.innerHTML = adminDishes.map(item => `
        <div class="card">
            <div class="card-content">
                <div class="card-header">
                    <h3>${item.name}</h3>
                    <span class="price">${item.price}</span>
                </div>
                <p class="description">${item.category}</p>
                <button class="add-to-cart-btn">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

// ==========================================
// FAVORITES
// ==========================================

function showFavorites() {
    const section = document.getElementById('favorites');

    if (!section) return;

    section.scrollIntoView({
        behavior: 'smooth'
    });

    renderFavorites();
}

function renderFavorites() {
    const container = document.getElementById('favoritesContainer');

    if (!container) return;

    const favorites =
        JSON.parse(localStorage.getItem(KEYS.FAVORITES)) || [];

    if (favorites.length === 0) {
        container.innerHTML =
            '<p class="empty-message">No favorite dishes yet.</p>';
        return;
    }

    container.innerHTML = favorites.map(item => `
        <div>
            <h3>${item.name}</h3>
            <p>${item.price} ETB</p>
        </div>
    `).join('');
}


// ==========================================
// ORDERS
// ==========================================

function showOrders() {
    const section = document.getElementById('orders');

    if (!section) return;

    section.scrollIntoView({
        behavior: 'smooth'
    });

    renderOrders();
}

function renderOrders() {
    const container = document.getElementById('ordersContainer');

    if (!container) return;

    const orders =
        JSON.parse(localStorage.getItem(KEYS.ORDERS)) || [];

    if (orders.length === 0) {
        container.innerHTML =
            '<p class="empty-message">No orders yet.</p>';
        return;
    }

    container.innerHTML = orders.map(order => `
        <div class="order-history-item">
            <h3>Order #${order.id}</h3>
            <p>Status: ${order.status}</p>
            <p>Total: ${order.total} ETB</p>
        </div>
    `).join('');
}


