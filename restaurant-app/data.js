const menuItems = [
    // --- PETIT DÉJEUNER ---
    {
        id: 1,
        name: "Omelette Sandwich",
        description: "Pain croustillant garni d'une omelette moelleuse, idéal pour commencer la journée.",
        price: 1500,
        category: "Petit Déjeuner",
        image: "https://images.unsplash.com/photo-1525351484163-7529414395d8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2,
        name: "Tacos Poulet / Viande",
        description: "Tacos gratiné avec frites et sauce fromagère (Choix: Poulet ou Viande).",
        price: 2500,
        category: "Petit Déjeuner",
        image: "https://images.unsplash.com/photo-1629814249584-bd4d53cf0e7d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        name: "Panini",
        description: "Sandwich pressé chaud et croustillant (Fromage, Jambon, ou Poulet).",
        price: 2000,
        category: "Petit Déjeuner",
        image: "https://images.unsplash.com/photo-1509722747741-090ed2699150?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4,
        name: "Sandwich Thon",
        description: "Sandwich frais avec rillettes de thon, salade et tomates.",
        price: 1500,
        category: "Petit Déjeuner",
        image: "https://images.unsplash.com/photo-1550507992-eb63ffee0847?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 5,
        name: "Shawarma",
        description: "Spécialité libanaise : viande marinée rôtie, sauce ail et crudités dans un pain pita.",
        price: 2000,
        category: "Petit Déjeuner",
        image: "https://images.unsplash.com/photo-1561651881-d3f00ad159e3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },

    // --- DÉJEUNER ---
    {
        id: 6,
        name: "Thiéboudienne (Ceebu Jën)",
        description: "Le plat national du Sénégal : Riz au poisson, légumes mijotés (carotte, chou, manioc) et persillade.",
        price: 3000,
        category: "Déjeuner",
        image: "https://images.unsplash.com/photo-1627308595260-6fade42928e8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 7,
        name: "Thiébou Yapp",
        description: "Riz à la viande, cuisiné avec des oignons et des épices locales.",
        price: 3000,
        category: "Déjeuner",
        image: "https://images.unsplash.com/photo-1598514983318-2f64f8f4796c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 8,
        name: "Yassa Poulet / Poisson",
        description: "Sauce aux oignons caramélisés et citron vert, servie avec du riz blanc.",
        price: 3000,
        category: "Déjeuner",
        image: "https://images.unsplash.com/photo-1536304993881-ff00228b4db8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 9,
        name: "Mafé",
        description: "Sauce onctueuse à la pâte d'arachide avec de la viande et des légumes.",
        price: 2500,
        category: "Déjeuner",
        image: "https://images.unsplash.com/photo-1547496502-ffa222302956?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 10,
        name: "Thiou Viande / Poisson / Boulettes",
        description: "Ragoût savoureux servi avec du riz blanc.",
        price: 2500,
        category: "Déjeuner",
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 11,
        name: "Soupe Kandia",
        description: "Sauce gombo à l'huile de palme, servie avec du riz blanc.",
        price: 2500,
        category: "Déjeuner",
        image: "https://images.unsplash.com/photo-1559847844-5315695dadae?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 12,
        name: "Thiou Tomate Viande",
        description: "Sauce tomate riche mijotée avec de la viande tendre.",
        price: 2500,
        category: "Déjeuner",
        image: "https://images.unsplash.com/photo-1574484284008-86d47dc6b90d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 13,
        name: "Domoda",
        description: "Variante acidulée du Mafé, à base de pâte d'arachide et tomate.",
        price: 2500,
        category: "Déjeuner",
        image: "https://images.unsplash.com/photo-1549646429-178ad0175b28?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 14,
        name: "Riz Cantonnais",
        description: "Riz sauté façon asiatique avec légumes, œufs et dés de jambon/viande.",
        price: 2500,
        category: "Déjeuner",
        image: "https://images.unsplash.com/photo-1522851493019-38c23232c4a4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },

    // --- DÎNER ---
    {
        id: 15,
        name: "Couscous Viande",
        description: "Couscous sénégalais (Thiéré) ou marocain servi avec sauce et légumes.",
        price: 3000,
        category: "Dîner",
        image: "https://images.unsplash.com/photo-1585937421612-70a008356f36?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 16,
        name: "Burger",
        description: "Burger classique avec steak, fromage, crudités et frites.",
        price: 2500,
        category: "Dîner",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 17,
        name: "Tacos (Dîner)",
        description: "Tacos gratiné avec frites et sauce fromagère.",
        price: 2500,
        category: "Dîner",
        image: "https://images.unsplash.com/photo-1629814249584-bd4d53cf0e7d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 18,
        name: "Sandwich (Dîner)",
        description: "Sandwich complet viande ou poulet.",
        price: 2000,
        category: "Dîner",
        image: "https://images.unsplash.com/photo-1550507992-eb63ffee0847?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 19,
        name: "Soupe",
        description: "Soupe légère du soir (Légumes ou Poisson).",
        price: 2000,
        category: "Dîner",
        image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 20,
        name: "Brochettes + Légumes",
        description: "Brochettes tendres (poulet ou viande) avec légumes sautés.",
        price: 3500,
        category: "Dîner",
        image: "https://images.unsplash.com/photo-1529312266912-b33cf6227e2f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 21,
        name: "Attiéké + Poisson",
        description: "Attiéké (semoule de manioc) servi avec poisson braisé et alloco.",
        price: 3500,
        category: "Dîner",
        image: "https://images.unsplash.com/photo-1467003909585-2f8a7270028d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },

    // --- BOISSONS ---
    {
        id: 22,
        name: "Jus de Bissap",
        description: "Fleurs d'hibiscus infusées, sucré et parfumé à la menthe/vanille.",
        price: 1000,
        category: "Boissons",
        image: "https://images.unsplash.com/photo-1615484477778-ca3b77940c25?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 23,
        name: "Jus de Citron",
        description: "Citronnade maison fraîche.",
        price: 1000,
        category: "Boissons",
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 24,
        name: "Jus de Gingembre",
        description: "Un classique piquant et rafraîchissant.",
        price: 1000,
        category: "Boissons",
        image: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 25,
        name: "Jus de Bouye",
        description: "Jus de fruit du baobab, riche et onctueux.",
        price: 1000,
        category: "Boissons",
        image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 26,
        name: "Cocktail de Fruits",
        description: "Mélange vitaminé de fruits de saison.",
        price: 1500,
        category: "Boissons",
        image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    }
];

const categories = ["Tout", "Petit Déjeuner", "Déjeuner", "Dîner", "Boissons"];
