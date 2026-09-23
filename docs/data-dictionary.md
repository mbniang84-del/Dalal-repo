# data-dictionary.md — Dictionnaire de données Dalal

> **Règle absolue :** aucun nom de table ou de champ ne doit apparaître dans le code sans figurer ici.
> Convention : **`snake_case`** partout. Argent en entier (plus petite unité) + `currency_code`.
> Source de vérité : **Airtable** pour le catalogue produit · **Supabase** pour le reste.

---

## Légende
- 🟦 **Airtable** (catalogue, géré par Mo) → synchronisé en lecture vers l'app
- 🟩 **Supabase** (app, écrit par l'app)
- `PK` clé primaire · `FK` clé étrangère

---

## 🟦 Catalogue produit (Airtable → source de vérité)

### `collections`
| champ | type | notes |
|---|---|---|
| `collection_id` | text PK | ex. `sakura_floral` |
| `name_fr` | text | nom français |
| `name_en` | text | nom anglais |
| `tagline_fr` | text | accroche FR |
| `tagline_en` | text | accroche EN |
| `signature_color_hex` | text | couleur signature de la ligne |
| `positioning` | text | usage / occasion |
| `display_order` | number | ordre d'affichage |
| `is_active` | boolean | visible ou non |

### `products`
| champ | type | notes |
|---|---|---|
| `product_id` | text PK | identifiant unique |
| `collection_id` | FK → `collections` | ligne d'appartenance |
| `name_fr` / `name_en` | text | nom du modèle |
| `description_fr` / `description_en` | text | description |
| `base_price_minor` | number | prix de base, plus petite unité |
| `currency_code` | text | `XOF`, `QAR` |
| `is_customizable` | boolean | passe par le configurateur ? |
| `main_image_url` | text | visuel principal |
| `gallery_image_urls` | text[] | galerie |
| `model_3d_url` | text | modèle Three.js (si dispo) |
| `is_active` | boolean | en vente |

### `fabrics` (tissus)
| champ | type | notes |
|---|---|---|
| `fabric_id` | text PK | ex. `crepe`, `nida`, `satin` |
| `name_fr` / `name_en` | text | |
| `price_modifier_minor` | number | surcoût éventuel |
| `texture_image_url` | text | swatch / texture 3D |
| `is_active` | boolean | |

### `colors`
| champ | type | notes |
|---|---|---|
| `color_id` | text PK | ex. `rose_poudre` |
| `name_fr` / `name_en` | text | |
| `hex_value` | text | code couleur |
| `is_active` | boolean | |

### `embroidery_patterns` (broderies)
| champ | type | notes |
|---|---|---|
| `embroidery_id` | text PK | |
| `name_fr` / `name_en` | text | |
| `preview_image_url` | text | aperçu motif |
| `price_modifier_minor` | number | surcoût |
| `is_active` | boolean | |

---

## 🟩 Clientes & comptes (Supabase)

### `customers`
| champ | type | notes |
|---|---|---|
| `customer_id` | uuid PK | |
| `auth_user_id` | uuid FK | lien Supabase Auth |
| `first_name` | text | |
| `last_name` | text | |
| `email` | text | unique |
| `phone` | text | format international |
| `preferred_language` | text | `fr` / `en` |
| `market` | text | `qatar` / `senegal` |
| `created_at` | timestamptz | UTC |

### `measurements` (mesures sur-mesure)
| champ | type | notes |
|---|---|---|
| `measurement_id` | uuid PK | |
| `customer_id` | FK → `customers` | |
| `label` | text | ex. "Mes mesures", "Pour ma sœur" |
| `size_standard` | text | `s`,`m`,`l`,`xl` ou `custom` |
| `height_cm` | number | |
| `shoulder_cm` | number | |
| `bust_cm` | number | |
| `sleeve_length_cm` | number | |
| `total_length_cm` | number | |
| `is_default` | boolean | mesure par défaut |
| `created_at` | timestamptz | |

### `addresses`
| champ | type | notes |
|---|---|---|
| `address_id` | uuid PK | |
| `customer_id` | FK → `customers` | |
| `recipient_name` | text | |
| `line_1` / `line_2` | text | |
| `city` | text | |
| `country_code` | text | `QA`, `SN` |
| `phone` | text | |
| `is_default` | boolean | |

---

## 🟩 Configurateur & panier (Supabase)

### `configurations` (abaya personnalisée sauvegardée)
| champ | type | notes |
|---|---|---|
| `configuration_id` | uuid PK | |
| `customer_id` | FK → `customers` | null si invité |
| `product_id` | FK → `products` | modèle de base |
| `fabric_id` | FK → `fabrics` | |
| `color_id` | FK → `colors` | |
| `embroidery_id` | FK → `embroidery_patterns` | nullable |
| `measurement_id` | FK → `measurements` | nullable |
| `computed_price_minor` | number | prix calculé (base + modifs) |
| `currency_code` | text | |
| `preview_image_url` | text | rendu sauvegardé |
| `created_at` | timestamptz | |

### `cart_items`
| champ | type | notes |
|---|---|---|
| `cart_item_id` | uuid PK | |
| `customer_id` | FK → `customers` | ou session invité |
| `configuration_id` | FK → `configurations` | |
| `quantity` | number | |
| `unit_price_minor` | number | figé au moment de l'ajout |
| `currency_code` | text | |
| `created_at` | timestamptz | |

---

## 🟩 Commandes & suivi (Supabase)

### `orders`
| champ | type | notes |
|---|---|---|
| `order_id` | uuid PK | |
| `order_number` | text | lisible, ex. `DAL-2026-0001` |
| `customer_id` | FK → `customers` | |
| `shipping_address_id` | FK → `addresses` | |
| `total_minor` | number | total payé |
| `currency_code` | text | |
| `payment_method` | text | `stripe_card`,`apple_pay`,`wave`,`orange_money` |
| `payment_status` | text | `pending`,`paid`,`failed`,`refunded` |
| `fulfillment_status` | text | `received`,`in_production`,`shipped`,`delivered`,`cancelled` |
| `created_at` | timestamptz | |

### `order_items`
| champ | type | notes |
|---|---|---|
| `order_item_id` | uuid PK | |
| `order_id` | FK → `orders` | |
| `configuration_id` | FK → `configurations` | |
| `quantity` | number | |
| `unit_price_minor` | number | |
| `currency_code` | text | |

### `order_status_history` (suivi temps réel)
| champ | type | notes |
|---|---|---|
| `status_history_id` | uuid PK | |
| `order_id` | FK → `orders` | |
| `status` | text | même domaine que `fulfillment_status` |
| `note_fr` / `note_en` | text | message affiché à la cliente |
| `changed_by` | text | `system` / `admin` |
| `created_at` | timestamptz | horodatage de l'étape |

### `payment_transactions`
| champ | type | notes |
|---|---|---|
| `transaction_id` | uuid PK | |
| `order_id` | FK → `orders` | |
| `provider` | text | `stripe`,`wave`,`orange_money` |
| `provider_reference` | text | id externe |
| `amount_minor` | number | |
| `currency_code` | text | |
| `status` | text | `pending`,`success`,`failed` |
| `created_at` | timestamptz | |

---

## Valeurs d'énumération de référence

- `market` : `qatar`, `senegal`
- `preferred_language` : `fr`, `en`
- `currency_code` : `XOF` (Sénégal), `QAR` (Qatar)
- `payment_method` : `stripe_card`, `apple_pay`, `wave`, `orange_money`
- `payment_status` : `pending`, `paid`, `failed`, `refunded`
- `fulfillment_status` : `received`, `in_production`, `shipped`, `delivered`, `cancelled`

---

## 🟩 Génération vidéo marketing (Supabase)

### `master_briefs`
| champ | type | notes |
|---|---|---|
| `master_brief_id` | uuid PK | |
| `title` | text | nom interne du brief |
| `tagline` | text | accroche principale de la campagne |
| `key_message` | text | message clé à transmettre |
| `visual_direction` | text | direction artistique et ambiance visuelle |
| `hook_id` | text FK → `video_hooks` | type de hook d'accroche vidéo |
| `collection_id` | text FK → `collections` | collection Airtable associée (nullable) |
| `market` | text | `qatar` / `senegal` / `all` |
| `language` | text | `fr` / `en` |
| `status` | text | `draft` / `active` / `archived` |
| `created_at` | timestamptz | UTC |

### `video_hooks`
| champ | type | notes |
|---|---|---|
| `hook_id` | text PK | ex. `question_hook`, `statement_hook`, `reveal_hook` |
| `name_fr` / `name_en` | text | libellé |
| `description` | text | comment utiliser ce hook |
| `prompt_prefix` | text | amorce de prompt injectée en tête |

### `video_generations`
| champ | type | notes |
|---|---|---|
| `generation_id` | uuid PK | |
| `master_brief_id` | uuid FK → `master_briefs` | |
| `higgsfield_job_id` | text | id du job renvoyé par Higgsfield (null si dry_run) |
| `prompt_used` | text | prompt exact soumis à Higgsfield |
| `model` | text | ex. `seedance_2_5`, `kling3_0` |
| `aspect_ratio` | text | `9:16`, `16:9` |
| `duration_seconds` | integer | |
| `dry_run` | boolean | true = test local sans appel Higgsfield |
| `status` | text | `pending` / `processing` / `completed` / `failed` |
| `video_url` | text | URL finale (null si dry_run ou en cours) |
| `created_at` | timestamptz | UTC |

---

> ⚠️ Toute nouvelle table/champ doit être ajoutée ici **avant** d'apparaître dans le code (règle d'or CLAUDE.md).
