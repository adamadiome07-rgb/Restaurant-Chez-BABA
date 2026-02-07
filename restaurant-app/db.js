// --- CONFIGURATION DE LA BASE DE DONNÉES EN LIGNE ---
// 1. Allez sur https://supabase.com/dashboard/project/_/settings/api
// 2. Regardez la section "Project API keys"
// 3. Copiez la clé "anon" "public" (Elle commence par eyJhbGci...)

const SUPABASE_URL = 'https://mjmavasnrgvsfiqiakml.supabase.co';
const SUPABASE_KEY = 'VOTRE_CLE_ANON_ICI'; // <-- COLLER LA CLÉ QUI COMMENCE PAR "ey..." ICI

// --- NE PAS TOUCHER EN DESSOUS ---

let supabase;

// Initialisation de Supabase
if (typeof window.supabase !== 'undefined' && SUPABASE_KEY !== 'VOTRE_CLE_ANON_ICI') {
    try {
        supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
        console.log("Connecté à Supabase (Cloud)");
    } catch (e) {
        console.error("Erreur de connexion Supabase:", e);
    }
} else {
    console.log("Mode Local (Pas de clés Supabase détectées)");
}

// 4. Récupérer le Menu
async function db_getMenu() {
    if (supabase) {
        // Mode CLOUD
        const { data, error } = await supabase.from('menu').select('*').limit(1);
        if (!error && data && data.length > 0) {
            return data[0].json_content;
        }
        return null;
    }
    // Fallback Local
    const stored = localStorage.getItem('restaurantMenu');
    return stored ? JSON.parse(stored) : null;
}

// 5. Sauvegarder le Menu
async function db_saveMenu(menuItemsArray) {
    if (supabase) {
        // Mode CLOUD
        await supabase.from('menu').delete().neq('id', 0);
        const { error } = await supabase.from('menu').insert([{ json_content: menuItemsArray }]);
        if (error) console.error("Erreur sauvegarde menu cloud:", error);
    } else {
        // Mode LOCAL
        localStorage.setItem('restaurantMenu', JSON.stringify(menuItemsArray));
    }
}

// 6. Sauvegarder Commande (Historique)
async function db_saveOrder(order) {
    if (supabase) {
        // Envoi vers le Cloud (Supabase)
        const { error } = await supabase.from('orders').insert([order]);
        if (error) {
            console.error("Erreur sauvegarde commande cloud:", error);
            // Si erreur cloud, on garde au moins en local
            saveOrderLocally(order);
        }
    } else {
        saveOrderLocally(order);
    }
}

function saveOrderLocally(order) {
    let orders = JSON.parse(localStorage.getItem('restaurantOrders')) || [];
    orders.unshift(order);
    localStorage.setItem('restaurantOrders', JSON.stringify(orders));
}
