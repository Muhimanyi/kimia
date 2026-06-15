# Spécifications API : Module Marketing - Amani Vision

Ce document détaille tous les points de terminaison (endpoints) nécessaires pour alimenter les fonctionnalités du module Marketing. Il est destiné aux développeurs Back-End pour la mise en œuvre de l'API REST.

---

## 1. CRM & Gestion des Entreprises (`Entreprises`)

| Méthode | Endpoint | Description | Payload Clé |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/marketing/entreprises` | Récupère la liste de tous les partenaires. | - |
| **POST** | `/api/marketing/entreprises` | Créer une nouvelle entreprise. | `{ nomination, siege, contacts, domaines, evaluation_metrics, trade_conditions }` |
| **GET** | `/api/marketing/entreprises/{id}` | Détails d'une entreprise spécifique. | - |
| **PUT** | `/api/marketing/entreprises/{id}` | Mettre à jour les infos d'une entreprise. | `{ ...fields }` |
| **DELETE** | `/api/marketing/entreprises/{id}` | Supprimer une entreprise. | - |
| **PATCH** | `/api/marketing/entreprises/{id}/status` | Changer le statut (Active/Pending/Cancel). | `{ status: string }` |

> **Note :** Les champs `evaluation_metrics`, `trade_conditions` et `social_links` doivent être gérés comme des objets **JSON** en base de données.

---

## 2. Référentiel Produits & Services (`Catalog`)

### Produits
| Méthode | Endpoint | Description | Payload Clé |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/marketing/produits` | Liste des produits. | - |
| **POST** | `/api/marketing/produits` | Créer un produit avec config logistique. | `{ nom, type, company_id, technical_specs, logistics_config }` |
| **PUT** | `/api/marketing/produits/{id}` | Modifier un produit. | `{ ...fields }` |
| **DELETE** | `/api/marketing/produits/{id}` | Supprimer un produit. | - |

### Services
| Méthode | Endpoint | Description | Payload Clé |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/marketing/services` | Liste des prestations de service. | - |
| **POST** | `/api/marketing/services` | Créer un nouveau service. | `{ libele, category, base_price, config_schema }` |

---

## 3. Ventes & Commandes (`Operations`)

### Ventes POS (Directes)
| Méthode | Endpoint | Description | Payload Clé |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/marketing/ventes/catalogue` | Catalogue optimisé pour la vente directe. | - |
| **POST** | `/api/marketing/ventes/checkout` | Enregistrer une vente et générer facture. | `{ client_id, items: [], payment: { received, debt, type } }` |
| **GET** | `/api/marketing/ventes/history` | Suivi de toutes les ventes effectuées. | - |

### Commandes Clients (B2B / Sales Order)
| Méthode | Endpoint | Description | Payload Clé |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/marketing/orders` | Créer une commande avec Incoterms. | `{ client_id, reference, incoterm, delivery_place, items: [] }` |
| **GET** | `/api/marketing/orders/{id}` | Détails de la commande et logistique. | - |
| **GET** | `/api/marketing/settings/incoterms` | Liste des codes Incoterms valides. | - |

---

## 4. Stratégie Marketing (`STP & Strategy`)

### Segmentation & Ciblage
| Méthode | Endpoint | Description | Payload Clé |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/marketing/strategy/segments` | Liste des segments de marché définis. | - |
| **POST** | `/api/marketing/strategy/segments` | Créer un nouveau segment. | `{ name, criteria, potential_size }` |

### Positionnement (Lab)
| Méthode | Endpoint | Description | Payload Clé |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/marketing/strategy/positioning` | Récupérer les segments et leurs axes (X,Y). | - |
| **PUT** | `/api/marketing/strategy/positioning` | Sauvegarder les coordonnées des segments. | `{ segments: [{ id, x, y, name }] }` |
| **PUT** | `/api/marketing/strategy/axes` | Configurer les libellés des axes. | `{ x_left, x_right, y_top, y_bottom }` |

---

## 5. Univers Concurrentiel (`Competitive Intel`)

| Méthode | Endpoint | Description | Payload Clé |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/marketing/competitors` | Arborescence Univers > UCR > Concurrents. | - |
| **POST** | `/api/marketing/competitors/univers` | Créer un nouvel univers concurrentiel. | `{ name }` |
| **POST** | `/api/marketing/competitors/ucr` | Ajouter une Unité de Concurrence Réelle. | `{ univers_id, name }` |
| **POST** | `/api/marketing/competitors/concurrent` | Ajouter un concurrent à une UCR. | `{ ucr_id, name }` |
| **PUT** | `/api/marketing/competitors/{id}/metrics` | Mettre à jour les cotes du concurrent. | `{ metrics: { variable: { desc, cote } } }` |

---

## 6. Paramétrages Spécifiques (`Settings`)

| Méthode | Endpoint | Description | Payload Clé |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/marketing/settings/commissions` | Règles de commissionnement. | - |
| **POST** | `/api/marketing/settings/commissions` | Ajouter une règle de commission. | `{ rule_name, rate, conditions }` |
| **GET** | `/api/marketing/settings/abonnements` | Liste des forfaits d'abonnement. | - |
| **POST** | `/api/marketing/settings/abonnements` | Créer un nouveau modèle d'abonnement. | `{ type, price, duration, features }` |

---

## Directives pour l'implémentation
1.  **Authentification :** Tous les endpoints doivent être protégés par un middleware d'authentification (ex: `auth:sanctum`).
2.  **Validation :** Les schémas JSON doivent être validés côté serveur pour garantir l'intégrité des structures d'emballage et de scoring.
3.  **Formats de Réponse :** Utiliser des Resource Collections Laravel pour garantir un format JSON consistant, même en cas de données manquantes.
