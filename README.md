# Amani Vision ERP

Ce document fournit une vue d'ensemble exhaustive de l'architecture, des modules et des routes du projet Amani Vision. Il sert de point d'entrée pour comprendre l'organisation du code et le contexte métier de chaque section.

> **Note :** Ce système est inspiré et construit sur la base de **[TailAdmin Vue](https://tailadmin.com)**, un template d'administration puissant et moderne utilisant **Vue.js 3** et **Tailwind CSS**.

---

## 1. Points d'Entrée (Entry Points)

Le projet est une application web construite avec **Vue.js 3** (Composition API) et **Vite**.

*   **`src/main.ts`** : Le point d'entrée principal de l'application. Il initialise l'instance Vue, injecte le routeur (`src/router/index.ts`), charge les styles globaux (Tailwind CSS, Swiper, ApexCharts, Flatpickr) et monte l'application sur `#app`.
*   **`src/App.vue`** : Le composant racine. Généralement chargé de structurer les layouts principaux (ex: `AdminLayout`, `FullScreenLayout` selon les métadonnées des routes).
*   **`src/router/index.ts`** : Le cœur de la navigation. Contient la définition complète de toutes les routes de l'application (plus de 800 lignes de configuration), associant les chemins (URLs) aux composants situés dans le dossier `src/views/`.

## 2. Structure des Dossiers

La structure principale se trouve dans le répertoire `src/` :

*   **`assets/`** : Ressources statiques, CSS globaux.
*   **`components/`** : Composants réutilisables (graphiques, formulaires, UI, layouts, etc.).
    *   **`layout/`** : Contient notamment `AppSidebar.vue` (la barre de navigation principale) et `AppHeader.vue`.
*   **`composables/`** : Fonctions réutilisables (Composition API), comme `useSidebar.ts`.
*   **`icons/`** : Icônes SVG ou composants d'icônes personnalisés.
*   **`router/`** : Configuration du routage Vue (`index.ts`).
*   **`views/`** : Les vues principales associées aux routes, organisées par modules métier (Marketing, Finance, Logistic, etc.).

## 3. Modules Métier (selon `AppSidebar.vue`)

L'ERP Amani Vision est divisé en plusieurs grands modules fonctionnels. Voici leur contexte et leurs composants :

### 3.1. Dashboard (`/`)
*   **Contexte** : Vue d'ensemble de l'ERP. Tableau de bord principal.

### 3.2. Marketing
*   **Contexte** : Gestion de la relation client, des ventes, et de la stratégie marketing. Permet de positionner l'entreprise sur son marché.
*   **Sous-modules** :
    *   **Entreprises** (`/Entreprises`) : Gestion des fiches entreprises.
    *   **Domaines d'activité** (`/Domaines`) : Secteurs d'intervention.
    *   **Produits & Services** (`/produits`, `/Services`) : Catalogue commercial.
    *   **Commandes Clients** (`/Marketing/Orders`) : Gestion des bons de commande.
    *   **Marketing Management** (`/Marketing/Management`) : Gestion des partenaires et clients.
    *   **Ventes & Achats** (`/Ventes`) : Suivi des transactions commerciales.
    *   **Univers concurrentiels** (`/Univers`) : Analyse de la concurrence.
    *   **Stratégie** : Segmentation (`/Segmentation`), Ciblage (`/Ciblage`), Positionnement (`/Positionement`).
    *   **Besoin** (`/Besoin`) : Expression des besoins marketing.

### 3.3. SIMM (Système d'Intelligence et Management de Marché)
*   **Contexte** : Outils d'analyse stratégique, de diagnostic et de veille pour guider les décisions de l'entreprise.
*   **Sous-modules** :
    *   **Intelligence & Collecte** (`/Simm/Intelligence`) : Veille et collecte de données marché.
    *   **Problèmes** (`/Problem`) : Diagnostic et identification des dysfonctionnements.
    *   **Audit Stratégique** (`/Audit`) : Évaluation globale de l'organisation.
    *   **Questionnaires / Recherches** (`/Recherche`) : Outils de sondage et d'étude.
    *   **Plan** (`/Plan`) : Élaboration des plans d'action stratégiques.
    *   **Besoin** (`/Besoin`) : Besoins liés aux études.

### 3.4. Logistique (Logistic)
*   **Contexte** : Gestion de la chaîne d'approvisionnement, des stocks, de la production et de l'immobilier.
*   **Sous-modules** :
    *   **Immobiliers** (`/Logistic/Immobilier`) : Gestion du parc immobilier (achats, baux, entretiens).
    *   **Approvisionnement** (`/Logistic/Aprovisionement`) : Gestion des achats et fournisseurs.
    *   **Production** (`/Logistic/Production`) : Suivi des processus de fabrication ou de réalisation technique.
    *   **Stockage** (`/Logistic/Stockage`) : Gestion des inventaires et entrepôts.
    *   **Livraison** (`/Logistic/Livraison`) : Expédition et logistique de distribution.
    *   **Besoins** (`/Logistic/Besoin`) : Demandes d'achat et besoins logistiques.

### 3.5. Comptabilité
*   **Contexte** : Suivi comptable strict et génération des états réglementaires.
*   **Sous-modules** :
    *   **Comptes & Plan Comptable** (`/Comptabilite/Comptes`, `/Comptabilite/Plan`).
    *   **Journaux & Grand Livre** (`/Comptabilite/Journaux`, `/Comptabilite/GrandLivre`).
    *   **Balance & États Financiers** (`/Comptabilite/Balance`, `/Comptabilite/Etats`).
    *   **Amortissements** (`/Comptabilite/Amortissements`) : Gestion des immobilisations.
    *   **Paiements Fournisseurs** (`/Comptabilite/Paiements`).

### 3.6. Finance
*   **Contexte** : Gestion de la trésorerie, prévisions financières et gestion du portefeuille.
*   **Sous-modules** :
    *   **États Prévisionnels** (`/Finance/prevision`) : Budgets et anticipations.
    *   **Trésorerie** (`/Finance/treserorie`).
    *   **Produit Financier** (`/Finance/Produit`).
    *   **Besoins** (`/Finance/besoins`).

### 3.7. Ressources Humaines (RH)
*   **Contexte** : Gestion du cycle de vie des employés, de la structure de l'entreprise et de la paie.
*   **Sous-modules** :
    *   **Structure** (`/RH/Structure`) : Organigramme et départements.
    *   **Capital Humain** (`/RH/Personnel`) : Dossiers des employés.
    *   **Payroll** (`/RH/Payroll`) : Gestion de la paie.
    *   **Suivi Opérationnel** (`/RH/Suivi`) : Présences, performances.
    *   **Dispatch & Arbitrage** (`/RH/Workflow`) : Affectation des tâches.
    *   **Procédures** (`/RH/procedure`) : Règles internes.

### 3.8. Profil & Outils Collaboratifs (Private)
*   **Contexte** : Espace personnel de l'utilisateur connecté et outils de productivité.
*   **Sous-modules** :
    *   **Éditeur Documents** (`/editor`) : WYSIWYG pour la création de courriers et documents.
    *   **Mon Compte** (`/profile`) : Tableau de bord personnel, Portefeuille/Salaire, Planning/Agenda, Alertes, KPI personnels.

### 3.9. Fichiers / Bibliothèque (GED)
*   **Contexte** : Gestion Électronique des Documents de l'entreprise.
*   **Sous-modules** :
    *   **Documents d'entrée** (`/Documents/Entree`) : Courriers et pièces reçues.
    *   **Documents de sortie** (`/Documents/Sortie`) : Documents émis.
    *   **Documents de travail** (`/Documents/Travail`) : Brouillons et encours.
    *   **Dossiers Virtuels** (`/Documents/Dossiers`) : Classement thématique.

### 3.10. Outils & Paramétrage (M. Économique)
*   **Contexte** : Configuration racine de l'ERP pour adapter le système au modèle économique de l'entreprise.
*   **Sous-modules** :
    *   **Paramétrages globaux** : Produit (`/Parametrage/Produit`), Service (`/Parametrage/Service`), Tâches (`/Parametrage/Taches`), Posts (`/Parametrage/Posts`), Documents, Système.
    *   **Modèles spécifiques** : Paramétrage Commissions (`/Marketing/Commissions`), Abonnements Clients (`/Marketing/Abonnements`).

## 4. Technologies et Design System
*   **Framework** : Vue.js 3, Vue Router.
*   **Styling** : Tailwind CSS avec prise en charge du **Dark Mode** (`dark:bg-gray-950`).
*   **Design** : L'interface utilise des effets de *glassmorphism* (`backdrop-blur-2xl`, `bg-white/90`), des animations fluides (`transition-all duration-300`), et des icônes issues de **Lucide Vue Next**. L'esthétique vise un rendu "Premium".
*   **Graphiques** : ApexCharts (`vue3-apexcharts`).

Ce document constitue la carte mentale nécessaire pour intervenir sur n'importe quelle partie de l'application Amani Vision.
