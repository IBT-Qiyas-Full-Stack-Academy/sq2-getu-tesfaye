let dishes = [
  { name: 'Doro Wat', price: 250, category: 'Ethiopian' },
  { name: 'Tibs', price: 450, category: 'Ethiopian' },
  { name: 'Shiro Wat', price: 180, category: 'Ethiopian' }
];

const orders = [
  { id: '#1001', items: 'Doro Wat (x1), Tibs (x1)', total: '700 ETB', status: 'Preparing' },
  { id: '#1002', items: 'Shiro Wat (x2)', total: '360 ETB', status: 'Completed' }
];

// 1. Render Menu Cards
function renderCards() {
  const container = document.getElementById('dishGrid');
  const countEl = document.getElementById('activeDishCount');
  if (countEl) countEl.innerText = dishes.length;
  if (!container) return;

  container.innerHTML = dishes.map((dish, index) => `
    <div class="admin-card">
      <div>
        <h4>${dish.name}</h4>
        <p>Category: ${dish.category}</p>
        <p class="card-price">${dish.price} ETB</p>
      </div>
      <button class="delete-btn" onclick="deleteDish(${index})">Delete</button>
    </div>
  `).join('');
}

function deleteDish(index) {
  dishes.splice(index, 1);
  renderCards();
}

// 2. Render Orders Table
function renderOrders() {
  const container = document.getElementById('ordersTableBody');
  if (!container) return;

  container.innerHTML = orders.map(o => `
    <tr>
      <td>${o.id}</td>
      <td>${o.items}</td>
      <td>${o.total}</td>
      <td><strong>${o.status}</strong></td>
    </tr>
  `).join('');
}

// 3. Tab Navigation & Modal Handlers
document.addEventListener('DOMContentLoaded', () => {
  renderCards();
  renderOrders();

  // Tab switching logic
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');

      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      document.getElementById(targetTab).classList.add('active');
    });
  });

  // Modal logic
  const modal = document.getElementById('addModal');
  const openBtn = document.getElementById('openAddModal');
  const closeBtn = document.getElementById('closeAddModal');
  const saveBtn = document.getElementById('saveDishBtn');

  if (openBtn) openBtn.onclick = () => modal.style.display = 'flex';
  if (closeBtn) closeBtn.onclick = () => modal.style.display = 'none';

  if (saveBtn) {
    saveBtn.onclick = () => {
      const name = document.getElementById('dishName').value;
      const price = document.getElementById('dishPrice').value;
      const category = document.getElementById('dishCategory').value;

      if (name && price) {
        dishes.push({ name, price: Number(price), category: category || 'General' });
        renderCards();
        
        document.getElementById('dishName').value = '';
        document.getElementById('dishPrice').value = '';
        document.getElementById('dishCategory').value = '';
        modal.style.display = 'none';
      }
    };
  }
});