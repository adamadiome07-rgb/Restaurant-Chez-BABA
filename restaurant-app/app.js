// State
let cart = [];
let activeCategory = 'Tout';
let searchQuery = '';
let deliveryFee = 0;

// COORDONNÉES DU RESTAURANT (À MODIFIER)
// Allez sur Google Maps, clic droit sur votre resto, et copiez les chiffres.
const RESTAURANT_LOCATION = {
    lat: 14.7167, // Exemple (Dakar)
    lng: -17.4677
};

// DOM Elements
const categoriesContainer = document.getElementById('categories-container');
const menuGrid = document.getElementById('menu-grid');
const cartBadge = document.getElementById('cart-badge');
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalPrice = document.getElementById('cart-total-price');
const searchInput = document.getElementById('search-input');
const successModal = document.getElementById('order-success');
const currentCategoryTitle = document.getElementById('current-category-title');

// Initialize
// Initialize
document.addEventListener('DOMContentLoaded', async () => {
    // Mode CLOUD (S'il est activé, on essaie de charger les données)
    if (typeof db_getMenu === 'function') {
        const cloudMenu = await db_getMenu();
        if (cloudMenu && cloudMenu.length > 0) {
            window.menuItems = cloudMenu;
        }
    }

    renderCategories();
    renderMenu();
    updateCartIcon();

    // Check if we have parameters (like adding to cart from url?) - optional expansion

    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase();
        renderMenu();
    });
});

// Render Categories
function renderCategories() {
    categoriesContainer.innerHTML = categories.map(cat => `
        <button 
            class="category-chip ${cat === activeCategory ? 'active' : ''}" 
            onclick="setCategory('${cat}')"
        >
            ${cat}
        </button>
    `).join('');
}

// Set Active Category
function setCategory(category) {
    activeCategory = category;
    renderCategories();
    renderMenu();
    currentCategoryTitle.textContent = category === 'Tout' ? 'Tous les plats' : category;
}

// Render Menu
function renderMenu() {
    let filteredItems = menuItems;

    // Filter by category
    if (activeCategory !== 'Tout') {
        filteredItems = filteredItems.filter(item => item.category === activeCategory);
    }

    // Filter by search
    if (searchQuery) {
        filteredItems = filteredItems.filter(item =>
            item.name.toLowerCase().includes(searchQuery) ||
            item.description.toLowerCase().includes(searchQuery)
        );
    }

    menuGrid.innerHTML = filteredItems.map(item => `
        <div class="menu-item">
            <img src="${item.image}" alt="${item.name}" class="menu-item-img" loading="lazy">
            <div class="menu-item-info">
                <div class="menu-item-header">
                    <div class="menu-item-title">${item.name}</div>
                </div>
                <div class="menu-item-desc">${item.description}</div>
                <div class="menu-item-footer">
                    <span class="price">${item.price.toFixed(0)} FCFA</span>
                    <button class="add-btn" onclick="addToCart(${item.id})">
                        <ion-icon name="add-outline"></ion-icon>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Add to Cart
function addToCart(id) {
    const item = menuItems.find(i => i.id === id);
    const existingItem = cart.find(i => i.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...item, quantity: 1 });
    }

    updateCartIcon();
    renderCart();

    // Optional: Visual feedback
    const btn = event.currentTarget;
    btn.style.transform = 'scale(1.2)';
    setTimeout(() => btn.style.transform = 'scale(1)', 200);
}

// Update Cart Badge
function updateCartIcon() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = count;
    if (count > 0) {
        cartBadge.classList.remove('hidden');
    } else {
        cartBadge.classList.add('hidden');
    }
}

// Toggle Cart Overlay
function toggleCart() {
    if (cartOverlay.classList.contains('hidden')) {
        renderCart();
        cartOverlay.classList.remove('hidden');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    } else {
        cartOverlay.classList.add('hidden');
        document.body.style.overflow = '';
    }
}

// Render Cart Items
function renderCart() {
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart-msg">Votre panier est vide</div>';
        cartTotalPrice.textContent = '0 FCFA';
        deliveryFee = 0; // Reset delivery fee if cart empty
        return;
    }

    let subtotal = 0;

    cartItemsContainer.innerHTML = cart.map((item, index) => {
        subtotal += item.price * item.quantity;
        return `
        <div class="cart-item" style="flex-direction: column; align-items: flex-start; padding: 15px 0;">
            <div style="display: flex; width: 100%; align-items: center; margin-bottom: 10px;">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-details" style="flex-grow: 1;">
                    <h4 style="margin: 0; font-size: 1rem;">${item.name}</h4>
                    <div class="price" style="font-size: 0.9rem;">${item.price} FCFA</div>
                </div>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">
                        <ion-icon name="remove-outline"></ion-icon>
                    </button>
                    <span style="font-weight: 600;">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">
                        <ion-icon name="add-outline"></ion-icon>
                    </button>
                </div>
            </div>
            
            <!-- Zone Autre précisions -->
            <div class="precision-box" style="width: 100%;">
                <label style="font-size: 0.75rem; color: #666; font-weight: 500; margin-bottom: 4px; display: block;">
                    ✨ Autre précisions (Piment, Sel, Cuisson...)
                </label>
                <div style="position: relative;">
                    <ion-icon name="create-outline" style="position: absolute; left: 10px; top: 10px; color: #999;"></ion-icon>
                    <input type="text" 
                           placeholder="Ex: sans piment, beaucoup de sel..." 
                           value="${item.note || ''}" 
                           oninput="updateItemNote(${index}, this.value)"
                           style="width: 100%; padding: 10px 10px 10px 35px; border: 1.5px dashed #ff6b35; border-radius: 10px; font-size: 0.85rem; background: #fffcf9; outline: none; transition: 0.3s; font-family: inherit;">
                </div>
            </div>
        </div>
    `;
    }).join('');

    // Calculate Total
    let total = subtotal + (customerLocation ? deliveryFee : 0);

    // Display Logic
    if (customerLocation) {
        cartTotalPrice.innerHTML = `
            <div style="font-size: 0.8em; font-weight: 400; color: #666;">Sous-total: ${subtotal} FCFA</div>
            <div style="font-size: 0.8em; font-weight: 400; color: #2ecc71;">Livraison: +${deliveryFee} FCFA</div>
            <div>${total} FCFA</div>
        `;
    } else {
        cartTotalPrice.textContent = total + ' FCFA';
    }
}

// Nouvelle fonction pour sauvegarder la note
window.updateItemNote = function (index, note) {
    cart[index].note = note;
}

// Update Item Quantity
function updateQuantity(id, change) {
    const itemIndex = cart.findIndex(i => i.id === id);
    if (itemIndex > -1) {
        cart[itemIndex].quantity += change;
        if (cart[itemIndex].quantity <= 0) {
            cart.splice(itemIndex, 1);
        }
    }
    updateCartIcon();
    renderCart();
}

// Location Logic
let customerLocation = null;

window.getUserLocation = function () {
    const statusDiv = document.getElementById('loc-status');
    const btn = document.getElementById('loc-btn');

    if (!navigator.geolocation) {
        alert("La géolocalisation n'est pas supportée par votre navigateur.");
        return;
    }

    btn.innerHTML = '<ion-icon name="sync-outline" class="spin"></ion-icon> Localisation en cours...';

    navigator.geolocation.getCurrentPosition(
        (position) => {
            customerLocation = {
                lat: position.coords.latitude,
                lng: position.coords.longitude
            };

            // Calculer la distance et les frais
            const distanceKm = calculateDistance(
                RESTAURANT_LOCATION.lat, RESTAURANT_LOCATION.lng,
                customerLocation.lat, customerLocation.lng
            );

            // Règle: 100F par Km entamé (ex: 1.2km = 2km = 200F)
            deliveryFee = Math.ceil(distanceKm) * 100;
            if (deliveryFee < 100) deliveryFee = 100; // Minimum 100F

            // UI Feedback
            btn.style.background = '#e8f5e9';
            btn.style.color = '#2ecc71';
            btn.innerHTML = `<ion-icon name="checkmark-circle"></ion-icon> Position validée (+${deliveryFee} FCFA)`;
            statusDiv.textContent = `Distance: ${distanceKm.toFixed(1)} km - Livraison: ${deliveryFee} FCFA`;
            statusDiv.style.display = 'block';

            // Mettre à jour le total
            renderCart();
        },
        (error) => {
            console.error(error);
            alert("Erreur: Impossible de vous localiser. Vérifiez que le GPS est activé.");
            btn.innerHTML = '<ion-icon name="location-outline"></ion-icon> Réessayer la localisation';
        }
    );
}

// Helper: Haversine Formula for distance
function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Radius of the earth in km
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // Distance in km
}

function deg2rad(deg) {
    return deg * (Math.PI / 180);
}

// Checkout Function
function checkout() {
    if (cart.length === 0) return;

    let subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    let finalTotal = subtotal + (customerLocation ? deliveryFee : 0);

    // Create Order Object
    const newOrder = {
        id: Date.now(), // Simple unique ID
        date: new Date().toLocaleString(),
        items: cart,
        total: finalTotal, // Use final total
        status: 'En attente',
        location: customerLocation, // Add location
        deliveryFee: customerLocation ? deliveryFee : 0
    };

    // --- ENVOI VIA WHATSAPP (Fiable à 100%) ---
    // Remplacez le numéro ci-dessous par le vôtre (format international sans +)
    // Ex: 221770000000 pour le Sénégal
    // Votre Numéro WhatsApp : 00221 77 556 72 62
    const NUMERO_CHEF = "221775567262";

    let msg = `*NOUVELLE COMMANDE* 🍽️%0A`;
    msg += `---------------------------%0A`;
    newOrder.items.forEach(item => {
        msg += `${item.quantity}x ${item.name} (${item.price * item.quantity} F)%0A`;
        if (item.note) {
            msg += `   📝 Note: ${item.note}%0A`;
        }
    });
    msg += `---------------------------%0A`;
    msg += `*TOTAL: ${newOrder.total} FCFA*`;

    if (newOrder.location) {
        msg += `%0A📍 Livraison: https://maps.google.com/?q=${newOrder.location.lat},${newOrder.location.lng}`;
        msg += `%0A(Frais inclus: ${newOrder.deliveryFee} F)`;
    } else {
        msg += `%0A(À emporter ou Sans position)`;
    }

    // Ouvrir WhatsApp
    window.open(`https://wa.me/${NUMERO_CHEF}?text=${msg}`, '_blank');

    // Sauvegarder la commande localement pour le dashboard
    if (typeof db_saveOrder === 'function') {
        db_saveOrder(newOrder);
    }

    toggleCart(); // Close cart
    successModal.classList.remove('hidden');

    // Reset Cart & Location
    cart = [];
    customerLocation = null;
    document.getElementById('loc-status').style.display = 'none';
    const btn = document.getElementById('loc-btn');
    if (btn) {
        btn.style.background = '#eee';
        btn.style.color = 'inherit';
        btn.innerHTML = '<ion-icon name="location-outline"></ion-icon> Ajouter ma position pour la livraison';
    }

    updateCartIcon();
}

// Close Success Modal
function closeSuccessModal() {
    successModal.classList.add('hidden');
}

// Navigation (Mock)
function navigate(page) {
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    event.currentTarget.classList.add('active');

    // In a real SPA, this would route. 
    // For now, we just scroll to top if home is clicked.
    if (page === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (page === 'menu') {
        const menuSection = document.querySelector('.menu-section');
        if (menuSection) menuSection.scrollIntoView({ behavior: 'smooth' });
    }
}
