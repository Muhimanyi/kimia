# Rapport Technique : Module Marketing - Amani Vision

Ce document cartographie l'ensemble des vues du répertoire `src/views/Marketing`, détaille leurs fonctionnalités, identifie les points de terminaison (API) nécessaires et propose une structure de base de données cohérente pour le développement Back-End.

---

## 1. Analyse des Vues (Front-End)

Le module Marketing est structuré en plusieurs sous-modules spécialisés. Voici le scan complet :

### A. Gestion des Partenaires & CRM
*   **Emplacement :** `src/views/Marketing/Entreprises/Index.vue`
*   **Description :** Interface de gestion centralisée des entreprises partenaires et clientes.
*   **Fonctionnalités clés :**
    *   **Profil Complet :** Informations générales, contacts, réseaux sociaux.
    *   **Scoring Partenaire :** Système de "Variables Évaluatives" permettant d'attribuer des cotes (0-10) sur des critères personnalisés (Fiabilité, Qualité, Délais).
    *   **Conditions Commerciales :** Définition dynamique des conditions d'achat et de vente propres à chaque partenaire.
    *   **Domaines d'Activité :** Classification par secteurs (Agro, Tech, Logistique, etc.).

### B. Référentiel Produits & Services
*   **Emplacement :** `src/views/Marketing/Produits/Index.vue` & `src/views/Marketing/Services/Index.vue`
*   **Description :** Gestion du catalogue des articles et prestations de service.
*   **Fonctionnalités clés :**
    *   **Ingénierie Logistique :** Configuration des emballages sur 3 niveaux (Expédition, Primaire, Secondaire) avec calcul automatique du Poids et du CBM (Volume).
    *   **Specs Techniques :** Variables de caractérisation des produits avec système de notation.
    *   **Liaisons :** Association des produits aux entreprises productrices/fournisseurs.

### C. Opérations Commerciales & POS
*   **Ventes Directes (`src/views/Marketing/Ventes/Index.vue`) :** 
    *   Interface de type Point de Vente (POS).
    *   Gestion du panier mixte (Produits + Services).
    *   Configuration temps-réel des services (Transport, Douane, Transit).
    *   Gestion complexe des paiements : Cash, Crédit Total, Crédit Partiel avec suivi des dettes.
*   **Commandes Clients (`src/views/Marketing/SalesOrder.vue`) :**
    *   Gestion des commandes B2B.
    *   Intégration des **Incoterms** (EXW, FOB, CIF, DDP...) pour définir la répartition des frais et risques.
    *   Suivi logistique et lieux de livraison.

### D. Intelligence & Stratégie Marketing
*   **Analyse Concurrentielle (`src/views/Marketing/UniversConcurentiel/Index.vue`) :**
    *   Structure : Univers > UCR (Unité de Concurrence Réelle) > Concurrents.
    *   Benchmarking : Comparaison des concurrents sur des variables de performance (Notoriété, Prix, Qualité).
*   **Laboratoire Stratégique (`src/views/Marketing/Strategy/Positioning.vue`) :**
    *   Matrice de positionnement 2D.
    *   Axes configurables (ex: Risque vs Attractivité).
    *   Mapping visuel des segments de marché.

---

## 2. Architecture Back-End Recommandée

### Cartographie de la Base de Données (Schéma Conceptuel)

#### Table : `companies` (Entreprises)
*   `id` (Primary Key)
*   `name` (string) - Nom commercial
*   `legal_name` (string) - Nomination officielle
*   `siege` (string) - Adresse du siège
*   `contacts` (json) - Liste des emails/téléphones
*   `social_links` (json) - Liens Facebook, LinkedIn, etc.
*   `evaluation_metrics` (json) - Stockage des variables évaluatives (Cotes)
*   `trade_conditions` (json) - Conditions d'achat et de vente
*   `status` (enum) - Active, Pending, Cancel

#### Table : `products` (Catalogue)
*   `id` (PK)
*   `company_id` (FK) - Lien vers le fournisseur/producteur
*   `name` (string)
*   `type` (string) - Produit fini, Matière première, etc.
*   `technical_specs` (json) - Caractéristiques et cotes
*   `logistics_config` (json) - Détails emballages (Expédition, Primaire, Secondaire)
*   `image_path` (string)

#### Table : `orders` (Commandes B2B)
*   `id` (PK)
*   `client_id` (FK)
*   `reference` (string) - PO#
*   `incoterm` (string) - EXW, FOB...
*   `delivery_place` (string)
*   `total_ht` (decimal)
*   `status` (string)

#### Table : `competitors_analysis`
*   `id` (PK)
*   `univers_id` (integer)
*   `ucr_id` (integer)
*   `competitor_name` (string)
*   `metrics` (json) - Variables et cotes comparatives

---

## 3. Spécifications des Endpoints API

Le Back-End (Laravel) doit fournir les ressources suivantes :

### CRM & Partenaires
*   `GET /api/marketing/companies` : Liste des entreprises avec filtres.
*   `POST /api/marketing/companies` : Création/Maj incluant les objets JSON complexes.
*   `GET /api/marketing/companies/{id}` : Détails complets incluant l'historique.

### Catalogue
*   `GET /api/marketing/products` : Liste des produits avec leurs configurations logistiques.
*   `POST /api/marketing/products` : Enregistrement incluant le traitement d'image et les données JSON.

### Ventes & Commandes
*   `POST /api/marketing/sales` : Traitement d'une vente POS (décrémentation stock, création facture, gestion dette).
*   `POST /api/marketing/orders` : Création d'une commande client B2B.

### Stratégie
*   `GET /api/marketing/competitors` : Récupération de l'arborescence Univers > UCR > Concurrents.
*   `PUT /api/marketing/strategy/positioning` : Sauvegarde des coordonnées (X, Y) des segments de marché.

---

## 4. Notes Techniques Importantes
1.  **Flexibilité JSON :** Étant donné la nature très dynamique des variables (évaluations, specs techniques, conditions), l'utilisation du type `JSON` dans MySQL/PostgreSQL est impérative pour éviter une multiplication de tables pivots.
2.  **Calculs de Cotes :** Le Back-End doit être capable de recalculer les moyennes de scoring à la volée pour les rapports de performance.
3.  **Incoterms :** La logique métier doit intégrer les règles des Incoterms pour impacter éventuellement les frais de port ou les responsabilités d'assurance dans le module Logistique.

---
*Fin du rapport technique.*
