# 🚀 Comment mettre votre Restaurant en ligne (Guide étape par étape)

Comme je suis un assistant virtuel, je ne peux pas créer de compte Internet à votre place. Mais j'ai préparé tout le code. Il ne vous reste que 2 étapes simples à faire vous-même pour obtenir vos liens.

---

## Étape 1 : Obtenir vos liens (Hébergement)

Cette étape rend votre site accessible sur Internet.

1.  Ouvrez ce site : [https://app.netlify.com/drop](https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEMD9k0K29-x-Qo0m3261a3K3r_v4e-DkI26A6t58rK84Jk1u77sC94sKzF5I4Q9sA2iQfR09W6y9XJ09D-Cj5-h6w5kE6XwF2a9J7H7T8Q6Z9a4s5b3n1c0d2e)
2.  Ouvrez votre dossier `Documents` sur votre ordinateur.
3.  Prenez le dossier `restaurant-app` et glissez-le dans la zone "Drop folder here" sur la page web.
4.  Attendez quelques secondes. Netlify va vous donner un lien vert (ex: `https://baba-resto.netlify.app`).

**Vos liens seront alors :**
*   📱 **Clients (Menu)** : `https://votre-site.netlify.app/`
*   👨‍🍳 **Dashboard (Admin)** : `https://votre-site.netlify.app/admin.html`

---

## Étape 2 : Connecter les commandes (Base de données)

**C'est l'étape CRUCIALE.** Sans ça, les commandes passées par les clients n'apparaîtront pas sur votre Dashboard.

1.  Allez sur [Supabase.com](https://supabase.com) et cliquez "Start Project" (Gratuit).
2.  Créez un projet "Restaurant".
3.  Allez dans **Settings > API**. Copiez l'URL et la "anon key".
4.  Ouvrez le fichier `db.js` sur votre ordinateur.
5.  Collez vos clés à la place des textes d'exemple.
6.  Retournez sur Supabase, allez dans **Table Editor**, créez une table nommée `orders`.
7.  Refaites l'Étape 1 (glisser le dossier sur Netlify) pour mettre à jour le site.

---

### Résumé
*   Si vous faites seulement l'étape 1 : Le site marche, mais les commandes restent bloquées sur le téléphone du client.
*   Si vous faites l'étape 1 + 2 : Tout fonctionne parfaitement à distance !
