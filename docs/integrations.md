# integrations.md — Intégrations & services externes Dalal

> Tous les services tiers, leur rôle, leur statut, et les variables d'environnement attendues.
> ⚠️ Aucun secret n'est commité dans Git. Tout vit dans `.env.local` (et les variables Vercel).

---

## Vue d'ensemble

| Service | Rôle | v1 ? | Statut |
|---|---|---|---|
| Supabase | Base app + auth | ✅ | à configurer |
| Airtable | Catalogue produit (source de vérité) | ✅ | base existante à brancher |
| Stripe | Paiement CB + Apple Pay | ✅ | à configurer |
| Wave / Orange Money | Paiement mobile Sénégal | ✅ | à intégrer |
| Resend | Emails transactionnels | ✅ | à configurer |
| WhatsApp (click-to-chat) | Contact SAV | ✅ | simple lien |
| Three.js | Configurateur 3D | ✅ | librairie front |
| Vercel | Hébergement | ✅ | à connecter à GitHub |
| GitHub | Versioning | ✅ | à confirmer |
| WhatsApp Business API | Notifs auto | ❌ phase 2 | — |

---

## Supabase
- **Rôle :** clientes, auth, mesures, panier, commandes, statuts, configurations 3D.
- **Variables :**
  - `SUPABASE_URL`
  - `SUPABASE_ANON_KEY` (front)
  - `SUPABASE_SERVICE_ROLE_KEY` (serveur uniquement, jamais exposé au front)
- **Notes :** activer Row Level Security. Une cliente ne lit/écrit que ses propres données.

## Airtable
- **Rôle :** back-office catalogue (produits, collections, tissus, couleurs, broderies, prix). **Source de vérité produit.**
- **Variables :**
  - `AIRTABLE_API_KEY`
  - `AIRTABLE_BASE_ID`
- **Notes :** synchro **Airtable → Supabase en lecture seule** côté app. Ne jamais écrire un prix produit ailleurs.

## Stripe
- **Rôle :** CB + **Apple Pay inclus nativement** (couvre le besoin Qatar sans intégration QNB séparée).
- **Variables :**
  - `STRIPE_PUBLISHABLE_KEY` (front)
  - `STRIPE_SECRET_KEY` (serveur)
  - `STRIPE_WEBHOOK_SECRET` (confirmation de paiement)
- **Notes :** confirmer le paiement via **webhook**, jamais en se fiant au retour client. Montants en plus petite unité.

## Wave / Orange Money (Sénégal)
- **Rôle :** paiement mobile, attendu par la cliente Aïda.
- **Variables :** dépend du prestataire retenu (ex. `WAVE_API_KEY`, `ORANGE_MONEY_CLIENT_ID`, `ORANGE_MONEY_CLIENT_SECRET`).
- **Notes :** à confirmer selon agrégateur. Démarrer avec **un** rail mobile fiable plutôt que deux à moitié intégrés.

## Resend (email)
- **Rôle :** confirmations de commande, mises à jour de statut.
- **Variables :**
  - `RESEND_API_KEY`
  - `EMAIL_FROM` (ex. `commandes@dalal.com`)
- **Notes :** templates bilingues FR/EN, ton de `brand-brief.md`.

## WhatsApp (v1 : click-to-chat)
- **Rôle :** contact SAV.
- **Variables :**
  - `WHATSAPP_PHONE_NUMBER` (format international, ex. `+974...`)
- **Notes :** simple lien `https://wa.me/<numero>`. L'**API Business** (notifs auto via n8n) est en **phase 2**.

## Three.js
- **Rôle :** visionneuse 3D du configurateur.
- **Notes :** pas une API. Charger les modèles depuis `model_3d_url` (Airtable). **Fallback 2D obligatoire** si le rendu échoue.

## Vercel + GitHub
- **Rôle :** déploiement continu (push GitHub → build Vercel).
- **Notes :** reporter toutes les variables d'env dans le dashboard Vercel. Brancher le domaine quand prêt.

---

## Checklist secrets (`.env.local`)
```
SUPABASE_URL=
SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
AIRTABLE_API_KEY=
AIRTABLE_BASE_ID=
STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
RESEND_API_KEY=
EMAIL_FROM=
WHATSAPP_PHONE_NUMBER=
# Wave / Orange Money : à compléter selon prestataire
```
> `.env.local` doit être dans `.gitignore`. Aucun secret dans le code.
