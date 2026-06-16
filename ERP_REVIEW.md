# KIMIA V2 — ERP Review

> **Project:** tailadmin-vue-pro-2.0.1  
> **Stack:** Vue 3 + TypeScript + Vite 6 + Tailwind CSS 4  
> **Date:** June 2026  

---

## 1. Architecture Overview

### Technology Stack

| Layer | Technology |
|-------|-----------|
| Framework | Vue 3 (Composition API, `<script setup>`) |
| Language | TypeScript |
| Build | Vite 6 |
| CSS | Tailwind CSS 4 + PostCSS |
| Routing | Vue Router 4 (hash-based) |
| State | Custom composable stores (no Pinia/Vuex) |
| Icons | lucide-vue-next + 49 custom SVG icons |
| Charts | ApexCharts, Chart.js, ECharts |
| Maps | Leaflet, jsVectorMap |
| PDF | jsPDF + autotable |
| Rich Text | TipTap |
| Drag/Drop | VueDraggable, Vue-Kanban |
| Calendar | FullCalendar |
| Linting | ESLint + Prettier |

### Project Structure

```
src/
  ├── App.vue                    # Root component
  ├── main.ts                    # Entry point
  ├── assets/main.css            # Global Tailwind styles
  ├── components/                # 13 categories of reusable components
  │   ├── charts/                # Chart wrappers
  │   ├── common/                # Shared utilities (9 files)
  │   ├── ecommerce/             # Sales dashboard widgets
  │   ├── forms/                 # Form input components
  │   ├── layout/                # AdminLayout, Sidebar, Header, Theme
  │   ├── logistic/              # Logistic nav helpers
  │   ├── logistics/             # DynamicDocModal, DynamicDocPreview
  │   ├── marketing/             # ClientSelector
  │   ├── profile/               # Profile cards, Modal
  │   ├── segmentation/          # Segmentation widgets
  │   ├── strategy/              # Funnel, StepWizard
  │   ├── tables/                # Basic table demos
  │   └── ui/                    # Alert, Avatar, Badge, Button, Modal, etc.
  ├── composables/               # 12 stores & utilities
  ├── icons/                     # 49 custom SVG icons
  ├── router/index.ts            # 80+ routes
  ├── types/                     # document.ts, simm.ts
  └── views/                     # ~212 Vue files across 15+ modules
```

---

## 2. Modules Overview

### Logistic (`src/views/Logistic/`) — ~63 files
The largest module. Covers the full supply chain:

| Sub-module | Files | Description |
|-----------|-------|-------------|
| `Aprovisionement/` | 22 | Procurement plans, supplier selection, commands, reception, execution |
| `Stockage/` | 13 | Storage/warehousing, inventory, transit, stock reception, agents |
| `Production/` | 7 | Dashboard, nomenclature/BOM, order of fabrication, production execution |
| `Livraison/` | 4 | Delivery dashboard, expedition processing, client expedition |
| `Immobilier/` | 10 | Asset management, maintenance, missions, locations |
| Root views | 7 | High-level logistic views (products, suppliers, itineraries) |

### Marketing (`src/views/Marketing/`) — ~47 files
Full marketing & sales suite:

| Sub-module | Files | Description |
|-----------|-------|-------------|
| `Entreprises/` | 3 | Company directory & details |
| `Produits/` | 2 | Product catalog |
| `Services/` | 2 | Service catalog |
| `Domaines/` | 2 | Business domains |
| `UniversConcurenciel/` | 16 | Competitive universe with SWOT, budgets, distribution, costs, etc. |
| `Ventes/` | 9 | Sales management with cart, invoices, client sidebar |
| `Management/` | 3 | Client lifecycle, subcontracting |
| `Strategy/` | 4 | STP portal, segmentation, targeting, positioning |
| Root | 4 | Subscriptions, commissions, sales orders |

### Finance (`src/views/Finance/`) — ~62 files
Full accounting & finance:

| Sub-module | Files | Description |
|-----------|-------|-------------|
| `Comptabilite/` | 16 | Accounts, journal, general ledger, balance sheet, amortization |
| `tresorerie/` | 11 | Cash management |
| `budgets/` | 8 | Budget management |
| `credits/` | 5 | Credit management |
| `immobilisations/` | 3 | Fixed assets |
| `transversal/` | 6 | Cross-cutting financial tools |
| Root | 13 | Dashboard, forecasts, treasury, products, needs |

### Human Resources (`src/views/RH/`) — ~21 files

| Sub-module | Files | Description |
|-----------|-------|-------------|
| `Structure/` | 5 | Organizational structure |
| `Personnel/` | 3 | Employee management |
| `Payrool/` | 3 | Payroll processing |
| `Suivi/` | 3 | Monitoring & tracking |
| Root | 7 | Dashboard, workflow, organizational design |

### SIMM (`src/views/Simm/`) — ~22 files
Marketing Intelligence System:

| Sub-module | Files | Description |
|-----------|-------|-------------|
| `collecte/` | 9 | Data collection (companies, domains, products, competitive universe) |
| Root | 13 | Dashboard, invariables, questionnaires, audit, research |

### Documents (`src/views/Fichiers/`) — 4 files
- `Entree.vue` — Incoming documents (purchase orders, reception)
- `Sortie.vue` — Outgoing documents (delivery notes, invoices)
- `Travail.vue` — Working documents (transfer orders, stock sheets)
- `Dossiers.vue` — Virtual folder browsing

### Other Modules
- **Besoin** (9 files) — Cross-module needs management
- **Parametrage** (6 files) — System configuration
- **Profil** (7 files) — User profile & settings
- **Auth** — Signin/Signup

---

## 3. Document System

A flexible template-based document generation system:

- **`useDocumentTemplates.ts`** — 18 core document templates defined with field schemas
- **`useDocumentsStore.ts`** — CRUD store for all documents with categories (entree/sortie/travail)
- **`DynamicDocModal.vue`** — Dynamic form modal that renders fields from template definition
- **`DynamicDocPreview.vue`** — A4 print-preview for any document type

Supported document types:
- **Entree:** Bon de Commande, Bon de Réception, Bon de Déchargement
- **Sortie:** Bon de Livraison, CMR (Lettre de Voiture), Packing List, Bordereau d'Expédition, Bill of Lading, Certificat d'Origine, Autorisation de DéDouanement, Bon de Sortie
- **Travail:** Ordre de Transfert, Bon de Transfert, Fiche de Stock, Bon de Transbordement, Fiche d'Imputation, Contrat de Prestation, Ordre de Fabrication

---

## 4. Logistic Module Deep-Dive

### Stockage (Warehousing)
- `produits.vue` — 4 categorized stock views (Physique, Transit, Livraison, Production) with filters by depot, type, document type
- `StockTransit.vue` — Transit stock with document preview
- `ReceptionStockage.vue` — Stock reception with document preview
- `StockInventory.vue` — Inventory management

### Production
- `Main.vue` — Tab navigation (Dashboard, Nomenclature, Ordres Fab., Exécution, Stocks Prod., Plan Prod., Besoins)
- `Nomenclature.vue` — BOM management with product table, process blocks, step card editing
- `OrdreFabrication.vue` — OF generator with material needs, production tables (produits à produire, procédures, productions à faire, procédures par production)
- `Dashboard.vue` — Production KPIs and performance metrics
- `PlanProduction.vue` — Production planning

### Livraison (Delivery)
- `Main.vue` — Tab navigation (Dashboard, Logistique Expédition, Commandes Clients, Planification)
- `DeliveryOrderProcessing.vue` — Full delivery order processing with 4 tabs:
  - **Plan de Livraison:** Proforma invoice selection, itinerary, project, batch articles, depot transfer, final pricing
  - **Exécution:** Incoterm management, approach costs, product loading table, document preview
  - **Clients & Proformas:** Client list by geographic zone, proforma invoice list with needs
  - **Documents:** 8 transport document types (Packing List, BL, CMR, Bordereau, B/L, Certificat d'Origine, DéDouanement, Bon de Sortie)
- `ExpeditionClient.vue` — Client expedition with financial audit, items list, incoterm/charges
- `Dashboard.vue` — Delivery KPIs, alerts, carrier ranking

---

## 5. Design System

Consistent design language across the Logistic module:

- **Cards:** `bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-white dark:border-slate-800 shadow`
- **Table headers:** `text-[8px] font-black uppercase tracking-widest font-poppins`
- **Body text:** `text-xs font-black` (titles), `text-[8px]` (metadata)
- **Padding:** `p-4` max for cards, `p-3` for table cells
- **Typography:** Poppins for headings, Inter for body
- **Icons:** lucide-vue-next with colored icon boxes
- **Colors:** amani-primary (#3F5EB5), emerald-500 (success), amber-500 (warning), rose-500 (danger)

---

## 6. Key Observations

### Strengths
- Comprehensive ERP covering Supply Chain, Finance, HR, Marketing, and Document Management
- Consistent use of Vue 3 Composition API with `<script setup>`
- Flexible document template system that separates schema from rendering
- Rich UI with maps (Leaflet), charts (ApexCharts/ECharts), and PDF generation
- Modular architecture with clear separation of concerns

### Areas for Improvement
- **State management:** Custom composable stores work but could benefit from Pinia for scalability
- **Testing:** No test suite detected (no Jest/Vitest dependencies)
- **TypeScript coverage:** Some views lack full typing; `any` usage in places
- **API layer:** No dedicated API client; mock data used directly in many components
- **Accessibility:** Keyboard navigation and ARIA labels not consistently applied
- **Performance:** Some views load all mock data upfront rather than paginating
- **Documentation:** Only 3 markdown files found across the entire project

---

## 7. Route Map (80+ Routes)

| Module | Routes |
|--------|--------|
| **Marketing** | /, /Entreprises, /Produits, /Services, /Domaines, /Ventes, /Univers, /Etude, /Besoin, /Marketing/* |
| **Strategy** | /STPPortal, /Segmentation, /Ciblage, /Positionement, /Plan |
| **Finance** | /Finance, /Finance/*, /Comptabilite/* |
| **Logistic** | /Logistic/Aprovisionement, /Logistic/Produits, /Logistic/Fournisseurs, /Logistic/Itineraires, /Logistic/Livraison, /Logistic/Stockage, /Logistic/Production, /Logistic/Immobilier, /Logistic/Besoin |
| **SIMM** | /Simm, /Simm/* |
| **RH** | /RH/* |
| **Documents** | /Documents/* |
| **Parametrage** | /Parametrage/* |
| **Profile** | /profile, /profile/*, /settings, /logout |
| **Auth** | /signin, /signup |
| **Other** | /calendar, /editor, /form-elements, /basic-tables, /ui-elements/* |
