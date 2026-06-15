# Audit Ergonomie et Conformité - Amani Vision ERP

Ce document répertorie les opportunités d'amélioration de l'architecture logicielle, de l'ergonomie et de la réutilisabilité du système avant le passage au développement du Back-end. L'objectif est d'alléger les vues principales, de centraliser la logique métier et d'unifier l'interface utilisateur.

## 1. Analyse des Vues Volumineuses (> 500 lignes)

Les fichiers suivants dépassent le seuil critique de 500 lignes. Ils contiennent souvent de la logique métier mélangée à du code de présentation, des données de test (mocks) et des modals complexes qui devraient être extraits.

| Chemin du Fichier | Lignes | État | Recommandation |
| :--- | :--- | :--- | :--- |
| `src/views/Logistic/Aprovisionement/Plans/Aprovisionement.vue` | 798 | 🔴 Critique | Extraire le système de prévisualisation de documents et la gestion des plans. |
| `src/views/Logistic/Aprovisionement/Plans/Execution.vue` | 753 | 🔴 Critique | Extraire les formulaires de saisie de pro-formas et les tableaux de produits. |
| `src/views/Logistic/Livraison/DeliveryOrderProcessing.vue` | 709 | 🔴 Critique | Centraliser la logique de traitement des commandes de livraison. |
| `src/views/Logistic/immobilier/oneImobilier.vue` | 689 | 🔴 Critique | Extraire les onglets (Location, Maintenance) en sous-composants. |
| `src/views/Finance/Treserorie.vue` | 676 | 🔴 Critique | Séparer les onglets (BFR, Plan, Comptes, Caisse) en composants distincts. |
| `src/views/Marketing/Client.vue` | 570 | 🟡 Élevé | Extraire les étapes du workflow (Quote, Proforma, Order) en composants. |

---

## 2. Opportunités d'Unification (Composants Réutilisables)

Plusieurs motifs (patterns) se répètent à travers les modules. Voici les composants stratégiques à créer pour uniformiser le système.

### A. Gestion des Documents (`DocumentHub`)
*   **Constat** : Le système de prévisualisation, impression et archivage des documents (BC, BL, Rapports) est implémenté ad-hoc dans chaque module logistique.
*   **Proposition** : Créer un pack `components/common/DocumentSystem` incluant :
    *   `DocumentViewer.vue` : Modal universelle de prévisualisation.
    *   `ArchiveList.vue` : Badge et liste des versions archivées.
    *   `printService.ts` : Utilitaire central pour la gestion `window.print` et formats A4.

### B. Tableaux Transactionnels (`SmartTable`)
*   **Constat** : Les tableaux avec calculs en temps réel, édition en ligne (inline editing) et totaux dynamiques sont partout (Trésorerie, Approvisionnement, Clients).
*   **Proposition** : Créer `components/ui/TransactionalTable.vue` capable de :
    *   Gérer des lignes éditables.
    *   Calculer automatiquement les totaux par colonne.
    *   Gérer les états "Négocié / En attente".

### C. Structure "Master-Detail" avec Sidebar Interne
*   **Constat** : De nombreuses vues réimplémentent une barre latérale de sélection (Clients, Plans, Immobilier).
*   **Proposition** : Créer `components/layout/InnerSidebarLayout.vue` pour unifier l'ergonomie de navigation interne aux modules.

### D. Indicateurs de Performance (`StatCards`)
*   **Constat** : Les cartes de statistiques en haut de page utilisent des styles variés.
*   **Proposition** : Unifier dans `components/ui/StatCard.vue` avec support pour les jauges de progression et les variations de couleurs.

---

## 3. Règles de l'Art et Bonnes Pratiques

### Séparation de la Logique Métier (Stores & Composables)
*   **Action** : Déplacer les données "Mock" (bibliothequePlans, mockClients, etc.) dans des stores Pinia ou des fichiers de données séparés. 
*   **Bénéfice** : Facilite la transition vers les appels API réelle sans toucher au Template.

### Gestion des États de Navigation (Workflow)
*   **Action** : Au lieu de `v-if="currentStep === '...'"` géant, utiliser des composants dynamiques `<component :is="activeStep" />` ou des sous-routes Vue Router.
*   **Bénéfice** : Allège considérablement la charge CPU et rend le code lisible.

### Centralisation des Formatages
*   **Action** : Créer `composables/useFormatter.ts` pour centraliser les fonctions `formatNumber`, `formatDate`, conversion de devises.

---

## Conclusion de l'Audit

Le système est **visuellement riche et fonctionnel**, mais souffre d'une **surcharge de code dans les vues principales**. Avant l'intégration du Back-end, il est fortement conseillé de procéder à un "Dégraissage" (Refactoring) des 10 vues les plus lourdes en extrayant les Modals et les Tableaux. 

Cela garantira une maintenance facilitée et une scalabilité réelle lors de la connexion aux bases de données.
