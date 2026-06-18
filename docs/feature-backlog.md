# feature-backlog.md — Périmètre & parking à idées Dalal

> Sépare ce qui se construit **maintenant** de ce qui attend. Toute idée hors v1 vit ici, pas dans le code.
> Principe directeur : **valider et vendre avant d'industrialiser.**

---

## ✅ V1 — Périmètre verrouillé (on ne dépasse pas)

| # | Feature | Précision |
|---|---|---|
| 1 | Configurateur de personnalisation | tissu, couleur, broderie, mesures |
| 2 | Visionneuse 3D générique (Three.js) | mannequin neutre + **fallback 2D** |
| 3 | Catalogue 4 collections | depuis Airtable |
| 4 | Panier + Checkout | |
| 5 | Paiement Stripe (CB + Apple Pay) | |
| 6 | Paiement Wave / Orange Money | marché Sénégal |
| 7 | Suivi de commande (statut manuel) | reçue → production → expédiée → livrée |
| 8 | Compte cliente | mesures, favoris, historique |
| 9 | Bilingue FR / EN | i18n, aucun texte en dur |
| 10 | Email de confirmation (Resend) | |
| 11 | WhatsApp click-to-chat | bouton flottant |
| 12 | Mobile-first responsive | priorité absolue |

---

## 🟧 Phase 2 — Après les premières ventes

| Feature | Pourquoi reporté |
|---|---|
| Arabe + RTL | gros travail technique (sens de lecture), pas bloquant pour vendre |
| WhatsApp Business API (notifs auto via n8n) | dépend de l'approbation Meta, souvent longue |
| Agent IA (chatbot / recommandations) | ne fait pas vendre une abaya de plus aujourd'hui |
| Intégration QNB directe | Apple Pay via Stripe couvre déjà le besoin Qatar |
| Suivi transporteur via API | statut manuel suffit au démarrage |
| Programme de fidélité / points | nécessite une base de clientes d'abord |
| Avis clients automatisés | |
| App mobile native | le web responsive d'abord |

---

## 🟪 Parking à idées — Vision (v3+)

| Idée | Note |
|---|---|
| **Avatar 3D à l'image de la cliente** | LA vision. Scan/photo → corps 3D → drapé réaliste. Chantier lourd, à financer par les revenus. |
| Blog / contenu éditorial | SEO + storytelling marque |
| Marketplace / autres créateurs | hors ADN sur-mesure pour l'instant |
| Marché Paris / diaspora | 3ᵉ marché une fois Qatar + Sénégal rodés |
| Gestion de stock multi-entrepôts | quand le volume le justifie |

---

## 🚫 Exclusions explicites v1 (décidées)

- ❌ Avatar 3D personnalisé
- ❌ Gestion de stock complexe / multi-entrepôts
- ❌ Marketplace / autres créateurs
- ❌ Back-office admin custom (→ Airtable)

---

## Règle d'arbitrage

> Avant d'ajouter une feature en cours de route, se demander : **« Est-ce que ça me fait vendre une abaya de plus, cette semaine ? »**
> Si non → ici, dans le backlog. Pas dans le code.
