// State
let appData = [];
let appOrders = [];
let editingId = null;

// Init
document.addEventListener('DOMContentLoaded', () => {
    loadData();
    loadOrders();
    initUI();
});

// Load Menu Data
async function loadData() {
    const cloudMenu = await db_getMenu();
    if (cloudMenu) {
        appData = cloudMenu;
    } else {
        appData = menuItems; // From data.js
    }
    renderAdminList();
    updateStats();
}

// Load Orders
function loadOrders() {
    appOrders = JSON.parse(localStorage.getItem('restaurantOrders')) || [];
    renderOrders();
    updateStats();
}

// Update Dashboard Stats
function updateStats() {
    const totalOrders = appOrders.length;
    const totalRevenue = appOrders.reduce((sum, order) => sum + order.total, 0);
    const activeItems = appData.length;

    document.getElementById('stat-total-orders').textContent = totalOrders;
    document.getElementById('stat-total-revenue').textContent = totalRevenue + " FCFA";
    document.getElementById('stat-total-items').textContent = activeItems;
}

// Initialize UI Elements
function initUI() {
    // Populate Categories in Modal
    const categorySelect = document.getElementById('edit-category');
    const cats = typeof categories !== 'undefined' ? categories : ["Petit Déjeuner", "Déjeuner", "Dîner", "Boissons"];
    categorySelect.innerHTML = cats.filter(c => c !== 'Tout').map(c => `<option value="${c}">${c}</option>`).join('');
}

// View Switching
window.switchSection = function (sectionId) {
    // Update Nav Items
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    const clickedItem = document.querySelector(`.nav-item[onclick*="${sectionId}"]`);
    if (clickedItem) clickedItem.classList.add('active');

    // Update Sections
    document.querySelectorAll('.section-container').forEach(el => el.classList.remove('active'));
    document.getElementById(`section-${sectionId}`).classList.add('active');

    // Update Header Title
    const titles = {
        'dashboard': 'Vue d\'ensemble',
        'orders': 'Gestion des Commandes',
        'menu': 'Gestion du Menu'
    };
    document.getElementById('section-title').textContent = titles[sectionId];
}

// Render Orders
function renderOrders() {
    const dashboardList = document.getElementById('dashboard-orders-list');
    const fullList = document.getElementById('full-orders-list');

    // Dashboard View (Last 5)
    const recentOrders = appOrders.slice(0, 5);
    dashboardList.innerHTML = recentOrders.map(order => `
        <tr>
            <td>${new Date(order.id).toLocaleDateString()}</td>
            <td><strong>${order.total} F</strong></td>
            <td><span class="status-badge status-pending">Nouveau</span></td>
            <td><button class="btn btn-outline" onclick="showOrderDetails(${order.id})">Voir</button></td>
        </tr>
    `).join('');

    if (recentOrders.length === 0) {
        dashboardList.innerHTML = '<tr><td colspan="4" style="text-align:center; padding: 20px;">Aucune commande pour le moment</td></tr>';
    }

    // Full History View
    fullList.innerHTML = appOrders.map(order => `
        <tr>
            <td>#${order.id.toString().slice(-4)}</td>
            <td>${order.date}</td>
            <td>${order.total} F</td>
            <td><span class="status-badge status-pending">Nouveau</span></td>
            <td>${order.location ? '📍 GPS' : 'Sur Place'}</td>
            <td>
                <button class="btn btn-outline" onclick="showOrderDetails(${order.id})">
                    <ion-icon name="eye-outline"></ion-icon>
                </button>
            </td>
        </tr>
    `).join('');

    if (appOrders.length === 0) {
        fullList.innerHTML = '<tr><td colspan="6" style="text-align:center; padding: 20px;">Historique vide</td></tr>';
    }
}

// Show Order Details (Simple Alert or Console for now)
window.showOrderDetails = function (id) {
    const order = appOrders.find(o => o.id === id);
    let details = `COMMANDE #${id}\nTotal: ${order.total} FCFA\n\nArticles:\n`;
    order.items.forEach(item => {
        details += `- ${item.quantity}x ${item.name} (${item.price * item.quantity} F)\n`;
        if (item.note) details += `   Note: ${item.note}\n`;
    });
    alert(details);
}

// Render Menu Management List
function renderAdminList() {
    const container = document.getElementById('admin-list');
    container.innerHTML = appData.map(item => `
        <div class="admin-item-card">
            <img src="${item.image}" alt="${item.name}">
            <div class="item-details">
                <div style="font-weight:600;">${item.name}</div>
                <div style="color:var(--text-muted); font-size:0.85rem;">${item.price} FCFA - ${item.category}</div>
            </div>
            <div class="item-actions">
                <button class="btn btn-outline" onclick="openModal(${item.id})">
                    <ion-icon name="create-outline"></ion-icon>
                </button>
                <button class="btn btn-danger" onclick="deleteItem(${item.id})">
                    <ion-icon name="trash-outline"></ion-icon>
                </button>
            </div>
        </div>
    `).join('');
}

// Modal Logic
window.openModal = function (id = null) {
    const modal = document.getElementById('edit-modal');
    const title = document.getElementById('modal-title');
    editingId = id;

    if (id) {
        const item = appData.find(i => i.id === id);
        title.textContent = "Modifier le Plat";
        document.getElementById('edit-name').value = item.name;
        document.getElementById('edit-desc').value = item.description;
        document.getElementById('edit-price').value = item.price;
        document.getElementById('edit-category').value = item.category;
        document.getElementById('edit-image').value = item.image;
    } else {
        title.textContent = "Nouveau Plat";
        document.getElementById('edit-name').value = "";
        document.getElementById('edit-desc').value = "";
        document.getElementById('edit-price').value = "";
        document.getElementById('edit-category').value = "Déjeuner";
        document.getElementById('edit-image').value = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c";
    }
    modal.style.display = 'flex';
}

window.closeModal = function () {
    document.getElementById('edit-modal').style.display = 'none';
}

window.saveItem = async function () {
    const name = document.getElementById('edit-name').value;
    const desc = document.getElementById('edit-desc').value;
    const price = parseInt(document.getElementById('edit-price').value);
    const category = document.getElementById('edit-category').value;
    const image = document.getElementById('edit-image').value;

    if (!name || isNaN(price)) {
        alert("Veuillez remplir correctement le nom et le prix.");
        return;
    }

    if (editingId) {
        const index = appData.findIndex(i => i.id === editingId);
        appData[index] = { ...appData[index], name, description: desc, price, category, image };
    } else {
        const newId = appData.length > 0 ? Math.max(...appData.map(i => i.id)) + 1 : 1;
        appData.push({ id: newId, name, description: desc, price, category, image });
    }

    await db_saveMenu(appData);
    closeModal();
    loadData();
    alert("C'est enregistré !");
}

window.deleteItem = async function (id) {
    if (confirm("Voulez-vous vraiment supprimer ce plat ?")) {
        appData = appData.filter(i => i.id !== id);
        await db_saveMenu(appData);
        loadData();
    }
}

// Sync to Cloud
window.syncToCloud = async function () {
    if (confirm("Voulez-vous synchroniser tous les plats vers le cloud ?")) {
        await db_saveMenu(appData);
        alert("Synchronisation réussie !");
    }
}

// Logout Function
window.logout = function () {
    if (confirm("Voulez-vous vraiment vous déconnecter ?")) {
        sessionStorage.removeItem('adminAuth');
        window.location.href = 'dashboard.html';
    }
}
