# CLAUDE.md — Manuel d'instruction pour Claude Code

> Ce fichier est la **première source de vérité** de Claude Code sur le projet **Dalal**.
> Lis-le entièrement avant toute action. En cas de doute, reviens ici.

---

## 1. Le projet en une phrase

Dalal est une boutique e-commerce premium qui permet aux clientes de **personnaliser leur abaya sur-mesure** (tissu, couleur, broderie, mesures), de **commander et payer**, et de **suivre leur commande en temps réel**.

- **Nom commercial :** Dalal *(nom d'héritage interne : Naïba)*
- **Marchés v1 :** Qatar (Doha) + Sénégal (Dakar)
- **Langues v1 :** Français + Anglais *(arabe + RTL = phase 2)*
- **Différenciateur :** personnalisation sur-mesure + configurateur 3D (innovation absente chez les concurrents)

---

## 2. Règles d'or (NON NÉGOCIABLES)

1. **AVANT de nommer le moindre champ ou la moindre table, consulter `data-dictionary.md`.**
   - Si le nom existe déjà → le réutiliser tel quel.
   - Si c'est un nouveau nom → l'ajouter d'abord au `data-dictionary.md`, *puis* l'utiliser dans le code.
   - **Aucun nom de table/champ ne doit exister dans le code sans exister dans le dictionnaire.**

2. **Convention de nommage base de données : `snake_case` partout.**
   - Tables, colonnes, clés étrangères, vues : tout en `snake_case` (ex. `order_status_history`, `customer_id`).
   - Pas de camelCase, pas de PascalCase, pas d'espaces, pas d'accents dans les noms techniques.

3. **Airtable = source de vérité du CATALOGUE PRODUIT uniquement.**
   - Produits, collections, tissus, couleurs, broderies, prix → gérés dans Airtable, synchronisés vers Supabase (lecture seule côté app).
   - **Supabase = source de vérité de TOUT LE RESTE** : clientes, auth, mesures, panier, commandes, statuts, configurations 3D.
   - Ne jamais écrire un prix produit en dur dans le code.

4. **Le configurateur 3D ne doit JAMAIS bloquer la vente.**
   - Si la visionneuse 3D échoue (navigateur, perf, bug) → **fallback 2D automatique** (image + sélecteurs).
   - La cliente doit toujours pouvoir choisir ses options et commander, même sans 3D.

5. **Identité visuelle : ivoire dominant, pas noir dominant.**
   - Fond clair, aéré, frais. Le noir est un **accent**, jamais la couleur de fond principale.
   - Toujours se référer à `brand-brief.md` pour couleurs, typos et ton.

6. **Bilingue dès le départ.**
   - Aucun texte en dur dans les composants. Tous les libellés passent par le système de traduction (clés FR/EN).
   - Tutoiement en français. Ton élégant + doux (voir `brand-brief.md`).

7. **Journaliser les erreurs.**
   - Toute erreur non triviale rencontrée et résolue → l'ajouter à `errors-log.md` (date, cause, correctif). On ne corrige pas deux fois le même bug à l'aveugle.

---

## 3. Stack technique

| Couche | Choix | Rôle |
|---|---|---|
| Frontend | React + Tailwind CSS | UI, déjà démarré |
| 3D | Three.js | Configurateur (visionneuse générique) |
| Base app | Supabase (PostgreSQL) | Clientes, auth, mesures, commandes, configs |
| Catalogue | Airtable | Back-office produit (source de vérité catalogue) |
| Paiement | Stripe (CB + Apple Pay) + Wave / Orange Money | Encaissement |
| Email | Resend | Confirmations de commande |
| Hébergement | Vercel | Mise en ligne |
| Versioning | GitHub | Code |

> Détails et variables d'environnement : voir `integrations.md`.

---

## 4. Structure de dossiers attendue

```
/
├── docs/                  ← ces 7 documents (toujours à jour)
│   ├── CLAUDE.md
│   ├── data-dictionary.md
│   ├── brand-brief.md
│   ├── app-spec.md
│   ├── feature-backlog.md
│   ├── integrations.md
│   └── errors-log.md
├── src/
│   ├── components/        ← composants réutilisables
│   ├── pages/             ← une page = un écran (voir app-spec.md)
│   ├── lib/               ← clients Supabase, Airtable, Stripe, Resend
│   ├── configurator/      ← logique Three.js + fallback 2D
│   ├── i18n/              ← traductions FR / EN
│   └── styles/            ← tokens couleurs/typo (issus de brand-brief.md)
├── public/
└── .env.local             ← clés (jamais commité)
```

---

## 5. Conventions de code

- **Composants React :** PascalCase pour les fichiers composants (`ProductCard.jsx`), camelCase pour les variables/fonctions JS.
- **Base de données :** `snake_case` strict (règle d'or n°2).
- **Couleurs / typos :** jamais en dur. Toujours via les tokens définis dans `brand-brief.md` / `styles/`.
- **Textes :** jamais en dur. Toujours via les clés i18n.
- **Argent :** stocker les montants en **plus petite unité entière** (centimes / centimes XOF), avec la devise (`currency_code`). Jamais de float pour de l'argent.
- **Dates :** UTC en base, formatage à l'affichage.

---

## 6. Ce qu'il ne faut PAS faire

- ❌ Inventer un nom de table/champ sans passer par le dictionnaire.
- ❌ Mettre du texte, une couleur ou un prix en dur.
- ❌ Construire un back-office admin custom (on gère via Airtable en v1).
- ❌ Ajouter une feature hors périmètre v1 (voir `feature-backlog.md`).
- ❌ Bloquer le checkout si la 3D plante.
- ❌ Stocker des secrets dans le code ou dans Git.

---

## 7. Avant de livrer une feature

Checklist rapide :

- [ ] Les noms de tables/champs sont dans `data-dictionary.md` ?
- [ ] Aucun texte/couleur/prix en dur ?
- [ ] FR + EN gérés ?
- [ ] Fonctionne sur mobile (priorité absolue, clientes majoritairement mobile) ?
- [ ] Le parcours d'achat reste possible même sans 3D ?
- [ ] Erreurs rencontrées consignées dans `errors-log.md` ?
