# Plan d'Intégration Logistique — Unification Document & Code

## État des lieux

| Légende | Signification |
|---------|---------------|
| ✅ Existe | Implémenté et aligné avec le document |
| ⚠️ Partiel | Existe mais ne couvre pas tout le périmètre |
| ❌ Manquant | Pas encore implémenté |
| 🏗️ À restructurer | Existe mais doit être réorganisé |

---

## 1. Hiérarchie des Plans & Projets

### Document
```
Plan Marketing → Projets N1
  → Plans Généraux (Département Principal)
    → Projets N2
      → Plans Secondaires (Départements secondaires)
        → Projets N3
```

### Code actuel
- ❌ Pas de structure hiérarchique des plans (N1 → N2 → N3)
- ❌ Pas de sélection de départements intervenants par projet
- ⚠️ Les onglets `PlanAprovisionement` et `PlanAprovisionementGenerale` sont isolés, non connectés à une hiérarchie marketing

### Actions
- [ ] Créer une entité `Plan` avec niveaux (marketing, général, exécution)
- [ ] Créer l'entité `Projet` avec niveau et département responsable
- [ ] Ajouter le champ `departementsIntervenants` sur les plans
- [ ] Relier `Besoin` → `Plan` → `Projet` dans le store
- [ ] Ajouter la notion de "projet additionnel" (niveaux 2/3) pour les problèmes

---

## 2. Itinéraires & Points Géographiques

### Document
- Point géographique comme entité : distance, coefficient qualité route, commentaires
- Itinéraire : chaîne de points géographiques
- Besoin par point géographique et par action
- Tonnage permis par trajectoire + pénalité excédent

### Code actuel
- ⚠️ Carte Leaflet dans `Plans/PlanAprovisionement.vue` avec des `pointsReseau` mockés
- ❌ Pas d'entité `PointGeographique` réutilisable
- ❌ Pas de structure distance/coefficient/commentaire
- ❌ Itinéraire non relié aux besoins

### Actions
- [ ] Créer `types/itineraire.ts` avec interfaces `PointGeographique`, `Itineraire`, `Troncon`
- [ ] Créer `composables/useItineraireStore.ts` (CRUD points, itinéraires)
- [ ] Ajouter `coefficientRoute`, `distance`, `commentaire` sur les points
- [ ] Ajouter `tonnageMax` et `penaliteExcedent` sur les tronçons
- [ ] Relier les besoins aux points géographiques
- [ ] Extraire la carte Leaflet dans un composant réutilisable

---

## 3. Approvisionement (Détails)

### Document vs Code

| Fonctionnalité | Statut | Fichier(s) concerné(s) |
|----------------|--------|------------------------|
| Processus d'établissement du plan de réappro | ✅ Existe | `Planning.vue`, `Plans/PlanAprovisionement.vue` |
| Sélection produit, quantité, matériel, fourniture | ✅ Existe | `dashboard.vue`, `Planning.vue` |
| Sélection itinéraire | ❌ Manquant | — |
| Procédures (réception, transfert, livraison) | ⚠️ Partiel | `Stock.vue`, `TransferConfirmation.vue` |
| Besoins par point géographique et par action | ❌ Manquant | — |
| Stockage d'approvisionnement | ⚠️ Partiel | `Stock.vue` (pas lié aux points géo) |
| Sélection de fournisseur avec critères de comparaison | ❌ Manquant | `Fournisseurs.vue` (pas de classement) |
| Commande : DP → Proforma → BC → Facture → Paiement | ✅ Existe | `Plans/Execution.vue` |
| Liste fournisseurs et leur quotition | ✅ Existe | `Fournisseurs.vue` |
| Liste produits à acheter (MP, marchandises, fournitures, immo, services) | ⚠️ Partiel | `dashboard.vue` mocké |
| Liste commandes par fournisseur avec délais | ✅ Existe | `Stock.vue` |
| Commandes en cours / déjà livrées | ✅ Existe | `Stock.vue` (filtre statut) |
| **Tonnage permis par trajectoire + pénalité** | ❌ Manquant | — |
| **Durée obligatoire dans tous les plans** | ❌ Manquant | — |

### Actions
- [ ] Ajouter `itineraireId` sur `PlanAprovisionement` et `Besoin`
- [ ] Ajouter `critères` sur fournisseur (prix, délai, qualité, fiabilité) avec classement
- [ ] Ajouter `duree` comme champ obligatoire sur tous les plans/activités
- [ ] Définir `tonnageMax` + `penalité` sur itinéraire/immobilier
- [ ] Ajouter la catégorisation fine des produits (MP, marchandise, fourniture, immo, service)

---

## 4. Stockage (Détails)

### Document vs Code

| Fonctionnalité | Statut | Fichier(s) concerné(s) |
|----------------|--------|------------------------|
| Plan de stockage général : sélection produit + conditions de stockage | ❌ Manquant | — |
| Articles même catégorie → capacité → provision → besoin | ❌ Manquant | — |
| Capacité volume + poids vs disponible par lieu géo | ❌ Manquant | — |
| Catégorisation des produits stockables ensemble | ❌ Manquant | — |
| Sélection itinéraire | ❌ Manquant | — |
| Création itinéraire : points géo, distance, coefficient, commentaire | ❌ Manquant | — |
| Insertion besoins en appro/livraison : plan → point géo → besoin → projet | ❌ Manquant | — |
| Réception : BL fournisseur/client → BT interne → BL client | ❌ Manquant | — |
| Documents : BR, BT, interchanging (tiers) | ❌ Manquant | — |
| Disponibiliser un immo loué : facture → indisponibiliser | ❌ Manquant | — |
| Disponibiliser un immo alloué : livraison fournisseur → disponibiliser | ❌ Manquant | — |
| État des lieux entrée/sortie + PV remise + restitution | ❌ Manquant | — |
| Fiche de stock constitutif de l'immobilier | ❌ Manquant | — |
| **Stock** (tableaux) | ✅ Existe | `produits.vue`, `StockInventory.vue` |
| **Stock en transit** | ✅ Existe | `StockTransit.vue` (virtuel) |
| **Stock en livraison** | ❌ Manquant | — |
| **Liste des immobiliers par catégorie** | ✅ Existe | `Immobiliers.vue` |
| **Liste des produits par immobilier (fiche de stock)** | ⚠️ Partiel | `produits.vue` (pas lié à un immo spécifique) |
| **Liste des agents** | ❌ Manquant | — |

### Actions
- [ ] Ajouter `conditionsStockage` sur `StockItem` (température, humidité, dangerosité)
- [ ] Ajouter `categorieStockage` pour regrouper les produits stockables ensemble
- [ ] Créer le processus formel de réception (BR fournisseur → BT interne → BL client)
- [ ] Ajouter les documents : `interchanging`, `PV remise`, `état des lieux`
- [ ] Créer le store/composant pour "disponibiliser/indisponibiliser" un immobilier
- [ ] Ajouter `stockEnLivraison` séparé du stock disponible
- [ ] Lier `Immobilier` aux `StockItem` (fiche de stock par immo)
- [ ] Créer une entité `Agent` pour la main d'œuvre logistique

---

## 5. Immobilier (sous Stockage)

### Document vs Code

| Fonctionnalité | Statut |
|----------------|--------|
| Plan de Maintenance général : immo → charges → unité temps → départements | ❌ Manquant |
| Insérer panne : description → besoin | ❌ Manquant |
| Plan de maintenance panne : panne/service → charges → départements → activité | ❌ Manquant |
| Plan de mission : charges plan stockage → charges + amortissement → départements → activité | ❌ Manquant |
| Maintenance : sélection activité → date début → date fin | ❌ Manquant |
| Mission : sélection activité → date début → date fin | ❌ Manquant |
| Stockage dans immobilier : BR → BL | ❌ Manquant |
| Livraison immo : état lieu entrée / PV remise / état lieu sortie / restitution | ❌ Manquant |

### Actions
- [ ] Créer `composables/useImmobilierMaintenanceStore.ts`
- [ ] Entités : `Panne`, `Mission`, `Maintenance`, `Activite`, `Charge`
- [ ] Ajouter les états des lieux : `EtatLieuEntree`, `PVRemise`, `EtatLieuSortie`, `Restitution`
- [ ] Créer `views/Logistic/immobilier/Maintenance.vue`
- [ ] Créer `views/Logistic/immobilier/Missions.vue`

---

## 6. Livraison

### Document vs Code

| Fonctionnalité | Statut |
|----------------|--------|
| Plan de livraison : articles en lot + date → transfert dépôt → prix final | ❌ Manquant |
| Plan livraison via facture proforma : incoterm + lieu → itinéraire → besoin → projet | ❌ Manquant |
| Processus livraison : articles par incoterm/date/client/zone géo → clic facture | ❌ Manquant |
| Liste clients à livrer + lieu | ❌ Manquant |
| Liste factures proforma pour besoins incoterm | ❌ Manquant |

### Actions
- [ ] Créer `views/Logistic/Livraison/` avec sous-composants
- [ ] Entité `LotLivraison` avec `dateLivraison`, `incoterm`, `client`, `zoneGeo`
- [ ] Lier facture proforma → livraison avec incoterm
- [ ] Ajouter le calcul du prix final de livraison
- [ ] Créer `composables/useLivraisonStore.ts`

---

## 7. Production (survol, hors scope prioritaire)

### Constat
- Structure de base existante (`views/Logistic/Production/`)
- Procédure de production par étapes avec output manquante
- Insertion de besoins dans les étapes manquante

---

## 8. Fonctionnalités Transverses

### Document
| Fonctionnalité | Statut | Action |
|----------------|--------|--------|
| Activités (libellé + charges) par département | ❌ Manquant | Créer composant + store |
| Remise commerciale (rabais sur quantité) | ❌ Manquant | Ajouter sur BC/facture |
| Tonnage par trajectoire + pénalité | ❌ Manquant | Voir section itinéraire |
| Durée obligatoire dans tous les plans | ❌ Manquant | Validation globale |
| Montants liés à réception, transfert, livraison | ❌ Manquant | Ajouter sur chaque étape |
| Délai de validité des factures proforma | ❌ Manquant | Ajouter champ `validite` + alerte |
| **Liste des agents** | ❌ Manquant | Créer entité `Agent` |
| Rabais sur quantité (achat/vente) | ❌ Manquant | Ajouter sur les lignes produit |

---

## 9. Modèle de Données Cible (Types à créer/étendre)

### Nouveaux fichiers `src/types/logistic.ts`
```typescript
// Itinéraire
interface PointGeographique {
  id: string
  nom: string
  latitude: number
  longitude: number
  adresse: string
  zone: string
  departement: string
}

interface TronconItineraire {
  id: string
  sourceId: string      // PointGeographique
  destinationId: string // PointGeographique
  distanceKm: number
  coefficientRoute: 1 | 2 | 3 | 4 | 5  // qualité
  commentaire: string
  tonnageMax: number
  penaliteExcedent: number
}

interface Itineraire {
  id: string
  nom: string
  troncons: TronconItineraire[]
  dureeEstimee: number   // jours
}

// Hiérarchie des plans
interface PlanMarketing {
  id: string
  titre: string
  universConcurrentielId: string
  etudeMarcheId: string
  budgetVente: number
  projetsN1: Projet[]
}

interface PlanGeneral {
  id: string
  planMarketingId: string
  departementPrincipal: string
  projetsN2: Projet[]
  plansSecondaires: PlanSecondaire[]
}

interface PlanSecondaire {
  id: string
  planGeneralId: string
  departement: string
  besoins: Besoin[]
  projetsN3: Projet[]
}

interface Projet {
  id: string
  niveau: 1 | 2 | 3
  departementResponsable: string
  departementsIntervenants: string[]
  estAdditionnel: boolean  // pour les "problèmes"
  planParentId: string
  activites: Activite[]
}

// Stockage & Immobilier
interface ConditionStockage {
  temperatureMin?: number
  temperatureMax?: number
  humiditeMax?: number
  dangereux: boolean
  compatibleAvec: string[]  // catégories compatibles
}

interface StockItem {
  ref: string
  name: string
  qty: number
  unit: string
  location: string
  category: string
  conditionsStockage?: ConditionStockage
  immobilierId?: string
}

interface MouvementStock {
  id: string
  type: 'RECEPTION' | 'TRANSFERT' | 'LIVRAISON' | 'SORTIE_PERTE' | 'ENTREE_GAIN'
  date: string
  documentRef: string   // BR, BT, BL
  items: { ref: string; qty: number }[]
  sourceId?: string     // PointGeographique ou Immobilier
  destinationId?: string
  interchangingRef?: string
  montant?: number
}

// Activité
interface Activite {
  id: string
  libelle: string
  charges: Charge[]
  duree: number  // jours
  dateDebut?: string
  dateFin?: string
}

interface Charge {
  id: string
  label: string
  montant: number
  type: 'DIRECT' | 'INDIRECT'
  mode: 'FORFAIT' | 'UNITAIRE'
}

// Agent
interface Agent {
  id: string
  nom: string
  fonction: string
  departement: string
  contact: string
}

// Livraison
interface LotLivraison {
  id: string
  clientId: string
  factureProformaId: string
  incoterm: string
  lieuLivraison: string
  zoneGeographique: string
  dateLivraison: string
  itineraireId: string
  items: { ref: string; qty: number }[]
  montantFinal: number
}
```

---

## 10. Plan de Travail Prioritaire

### Phase 1 — Fondations (semaine 1)
1. Créer `types/logistic.ts` avec les interfaces ci-dessus
2. Créer `composables/useItineraireStore.ts`
3. Créer `composables/usePlanStore.ts` (hiérarchie marketing → général → exécution)

### Phase 2 — Itinéraires & Géographie (semaine 2)
4. Créer `views/Logistic/Itineraires/` avec CRUD complet
5. Extraire la carte Leaflet en composant réutilisable
6. Relier les besoins aux points géographiques

### Phase 3 — Immobilier (semaine 3)
7. Créer stores Panne, Mission, Maintenance
8. Créer composants états des lieux, PV remise, restitution
9. Ajouter conditions de stockage et capacité

### Phase 4 — Livraison (semaine 4)
10. Créer `views/Logistic/Livraison/` avec lots, incoterms, clients
11. Relier facture proforma → livraison

### Phase 5 — Transverse (semaine 5)
12. Système d'activités (libellé + charges) par département
13. Remise commerciale et rabais
14. Tonnage + pénalité sur itinéraires
15. Durée obligatoire sur tous les plans
16. Montants par étape (réception, transfert, livraison)
17. Entité Agent

### Phase 6 — Intégration & Tests (semaine 6)
18. Relier tous les modules entre eux
19. Tests fonctionnels
20. Nettoyage du code mocké → données cohérentes

---

## 11. Réorganisation du Dossier `views/Logistic/`

```
Logistic/
├── PLAN_INTEGRATION.md         ← Ce fichier
├── Aprovisionement/
│   ├── Main.vue                ← ✅ Existant
│   ├── dashboard.vue           ← ✅ Existant
│   ├── Stock.vue               ← ✅ Existant
│   ├── Planning.vue            ← ✅ Existant
│   ├── Fournisseurs.vue        ← ⚠️ Ajouter classement + critères
│   └── Plans/                  ← ✅ Existant
│       ├── PlanAprovisionement.vue
│       ├── PlanAprovisionementGenerale.vue  ← ⚠️ Relier hiérarchie plans
│       ├── Aprovisionement.vue
│       ├── Execution.vue
│       ├── Reception.vue
│       └── TransferConfirmation.vue
├── Stockage/
│   ├── Main.vue                ← ✅ Existant
│   ├── Dashboard.vue           ← ✅ Existant
│   ├── Immobiliers.vue         ← ⚠️ Ajouter conditions stockage
│   ├── produits.vue            ← ⚠️ Ajouter fiche de stock par immo
│   ├── StockTransit.vue        ← ✅ Existant
│   └── StockInventory.vue      ← ✅ Existant
├── StockageImmobilier/         ← 🏗️ NOUVEAU
│   ├── Maintenances.vue
│   ├── Missions.vue
│   ├── EtatsDesLieux.vue
│   └── Pannes.vue
├── Livraison/                  ← 🏗️ À REFONDRE
│   ├── Main.vue
│   ├── PlanLivraison.vue
│   ├── ProcessLivraison.vue
│   └── Lots.vue
├── Itineraires/                ← 🏗️ NOUVEAU
│   ├── Main.vue
│   ├── PointsGeographiques.vue
│   └── Routes.vue
├── Agents.vue                  ← 🏗️ NOUVEAU
├── Activites.vue               ← 🏗️ NOUVEAU
├── Production/
│   └── Main.vue                ← ✅ Existant (survol)
├── Immobilier.vue              ← ✅ Existant
├── Besoin.vue                  ← ✅ Existant
└── Fournisseurs.vue            ← ⚠️ Déplacer ou lier depuis Aprovisionement
```

---

## 12. Composants Réutilisables à Créer

| Composant | Rôle | Utilisateurs |
|-----------|------|--------------|
| `LogisticMap.vue` | Carte Leaflet avec points, itinéraires, tronçons | Itinéraires, Plans |
| `PointGeoPicker.vue` | Sélecteur de point géographique | Tous les plans |
| `CapacityGauge.vue` | Jauge volume/poids vs capacité | Stockage, Immobilier |
| `DocumentAnnexe.vue` | Upload/affichage BR, BT, interchanging, PV | Réception, Livraison |
| `ChargeEditor.vue` | Création/modification de charges | Activités, Plans |
| `AgentSelector.vue` | Sélection d'agents | Main d'œuvre logistique |

---

## 13. Notes clés du document à ne pas oublier

- **Rabais sur quantité** lors de l'achat et vente
- **Interchanging** obligatoire en cas d'immobilier de tiers (transporteur, stockage, transit, département immobilier)
- **Bon de réception de tiers** (quand un tiers gère le stockage/transport)
- **Durée** obligatoire dans **tous** les plans et activités
- **Montants** liés spécifiquement à chaque étape : réception, transfert, livraison
- **Délai** sur les factures proforma
- **Tonnage max par trajectoire** + pénalité si dépassement
- **Par point géographique** : les besoins, les itinéraires, les stockages sont rattachés à des points géographiques
- **Projets additionnels N2/N3** : mécanisme de "problème" où on ajoute un projet supplémentaire dans un plan existant
