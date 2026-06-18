# app-spec.md — Spécification produit Dalal

> Le « quoi » et le « pour qui ». Toute feature doit servir ce périmètre. Hors périmètre → `feature-backlog.md`.

---

## 1. En une phrase

Une boutique e-commerce premium qui permet aux clientes de **personnaliser leur abaya sur-mesure** (tissu, couleur, broderie, mesures), de **commander et payer**, et de **suivre leur commande en temps réel**.

---

## 2. Marchés & langues

- **Qatar (Doha)** — devise `QAR`
- **Sénégal (Dakar)** — devise `XOF`
- **Langues v1 :** Français + Anglais *(arabe + RTL → phase 2)*

---

## 3. Clientes cibles

### Noor — 30 ans, Doha 🇶🇦
Expat ou locale aisée. L'abaya est son vêtement quotidien **et** statutaire ; elle en possède beaucoup et cherche la pièce qui la distingue (coupe, broderie, tissu noble). Achète en boutique (souqs, malls) et sur Instagram. Exigeante sur le premium, le service et la livraison rapide. **Paie pour la qualité.**

### Aïda — 34 ans, Dakar 🇸🇳
Cadre ou entrepreneuse, classe moyenne-supérieure. L'abaya est une **pièce d'exception** pour les grandes occasions (Korité, Tabaski, mariages, Magal). Veut se démarquer, adore le « fait pour moi », mais **se méfie des arnaques Instagram**. Valorise le rapport qualité-prix, le **mobile money** et la preuve sociale.

---

## 4. Problème résolu

Le marché souffre de deux manques que Dalal attaque frontalement :

1. **Manque de personnalisation / sur-mesure** — les clientes ne trouvent pas de pièce vraiment faite pour elles.
2. **Manque d'innovation** — l'achat d'abaya reste figé (photos Instagram, aucun outil moderne).

**Proposition de valeur :** un configurateur qui transforme l'achat en expérience — la cliente compose sa pièce et la visualise — adossé à un service premium et à un suivi rassurant.

---

## 5. Stade actuel

- Direction visuelle posée (charte, typos, tokens).
- Code démarré : front **React + Tailwind** (page d'accueil existante), prototype de configurateur existant.
- À structurer : Supabase, synchro Airtable, paiement, suivi.

---

## 6. Fonctionnalités v1 (périmètre verrouillé)

1. **Personnaliser / configurer son abaya**
   - Choix : modèle de base → tissu → couleur → broderie → mesures (standard `s`–`xl` **ou** sur-mesure).
   - **Visionneuse 3D générique (Three.js)** : mannequin neutre, matière/couleur en temps réel.
   - **Fallback 2D obligatoire** si la 3D échoue — la vente ne doit jamais être bloquée.
2. **Commander & payer**
   - Stripe (CB + Apple Pay) · Wave / Orange Money.
3. **Suivre sa commande en temps réel**
   - États : reçue → en production → expédiée → livrée. Statut mis à jour manuellement (Airtable/Supabase), visible par la cliente.
4. **Contacter le service client**
   - Bouton WhatsApp click-to-chat flottant.

---

## 7. Écrans v1

| Écran | Rôle |
|---|---|
| Accueil | vitrine premium + collections phares |
| Collections | les 4 lignes (Sakura, Élégance, Urban, Dreamy) |
| Produit | détail d'une abaya |
| **Configurateur 3D** | cœur de l'app — personnalisation |
| Panier | récap des pièces configurées |
| Checkout | paiement |
| Suivi de commande | état temps réel |
| Compte cliente | mesures, favoris, historique |
| À propos | histoire de la marque |
| Contact | + WhatsApp flottant |
| Connexion / Inscription | auth Supabase |

> **Pas de back-office admin custom** en v1 : gestion via Airtable.

---

## 8. Architecture (résumé)

- **Front :** React + Tailwind + Three.js
- **App DB / auth :** Supabase (clientes, mesures, panier, commandes, configs)
- **Catalogue :** Airtable (source de vérité produit) → sync vers Supabase
- **Paiement :** Stripe + Wave / Orange Money
- **Email :** Resend
- **Héberg. :** Vercel · **Code :** GitHub

Détails : `integrations.md`.

---

## 9. Critères de réussite v1

- Une cliente peut configurer une abaya, payer, et voir l'évolution de sa commande — **sur mobile**, en FR ou EN.
- Le parcours d'achat fonctionne **même sans la 3D**.
- Mo gère son catalogue **sans toucher au code** (via Airtable).
- Première vente réelle encaissée → signal de validation avant d'industrialiser.
