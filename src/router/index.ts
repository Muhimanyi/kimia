import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, from, savedPosition) {
    return savedPosition || { left: 0, top: 0 }
  },
  routes: [

    {
      path: '/Entreprises',
      name: "Entreprises",
      component: () => import('../views/Marketing/Entreprises/Index.vue'),
      meta: {
        title: "Entreprises Dashboard"
      }
    },
    {
      path: '/STPPortal',
      name: "Portail Strategique",
      component: () => import('../views/Marketing/Strategy/STPPortal.vue'),
      meta: {
        title: "STP Portal"
      }
    },
    {
      path: '/Domaines',
      name: "Domaines",
      component: () => import('../views/Marketing/Domaines/Index.vue'),
      meta: {
        title: "Domaines Dashboard"
      }
    },
    {
      path: '/Domaines/:id',
      name: "Domaines ",
      component: () => import('../views/Marketing/Domaines/Show.vue'),
      meta: {
        title: "Domaines Dashboard"
      }
    },
    {
      path: '/Entreprises/32/Produits/:id',
      name: "produits unique",
      component: () => import('../views/oneProduit.vue'),
      meta: {
        title: "Produits Dashboard"
      }
    },
    {
      path: '/Entreprises/32/Produits',
      name: "produits Entreprises",
      component: () => import('../views/Marketing/Produits/Index.vue'),
      meta: {
        title: "Produits Dashboard"
      }
    },
    {
      path: '/Produits',
      name: "produits ",
      component: () => import('../views/Marketing/Produits/Index.vue'),
      meta: {
        title: "Produits Dashboard"
      }
    },
    {
      path: '/Produits/:id',
      name: "ProduitUnique",
      component: () => import('../views/Marketing/Produits/Show.vue'),
      meta: {
        title: "Produits Dashboard"
      }
    },
    {
      path: '/Services',
      name: "Services",
      component: () => import('../views/Marketing/Services/Index.vue'),
      meta: {
        title: "Services Dashboard"
      }
    }, {
      path: '/Services/:id',
      name: "ServiceUnique",
      component: () => import('../views/Marketing/Services/Show.vue'),
      meta: {
        title: "Services Dashboard"
      }
    },
    {
      path: '/Ventes',
      name: "Ventes Globales",
      component: () => import('../views/Marketing/Ventes/Index.vue'),
      meta: {
        title: "Ventes Dashboard"
      }
    },
    {
      path: '/Univers',
      name: "univers concurentiel",
      component: () => import('../views/Marketing/UniversConcurenciel/Index.vue'),
      meta: {
        title: "Univers Dashboard"
      }
    },
    {
      path: '/Univers/:id',
      name: "Univers de Concurence",
      component: () => import('../views/Marketing/UniversConcurenciel/Show.vue'),
      meta: {
        title: "Univers Concurentiel Dashboard"
      }
    },
    {
      path: '/Etude',
      name: "Etude du marche",
      component: () => import('../views/Etude.vue'),
      meta: {
        title: "Univers Dashboard"
      }
    },
    {
      path: '/Besoin',
      name: 'Besoin marketing',
      component: () => import('../views/Besoin/Marketing.vue'),
      meta: {
        title: 'Besoin marketing'
      }
    },
    {
      path: '/Marketing/Management',
      name: 'Marketing Management',
      component: () => import('../views/Marketing/Management/Index.vue'),
      meta: {
        title: 'Management Partenaires'
      }
    },
    {
      path: '/Marketing/Client',
      name: 'Marketing Client',
      component: () => import('../views/Marketing/Management/Client.vue'),
      meta: {
        title: 'Gestion Clients'
      }
    },
    {
      path: '/Marketing/Orders',
      name: 'Marketing Orders',
      component: () => import('../views/Marketing/SalesOrder.vue'),
      meta: {
        title: 'Commandes Clients'
      }
    },
    {
      path: '/Marketing/Subcontracting',
      name: 'Marketing Subcontracting',
      component: () => import('../views/Marketing/Management/Subcontracting.vue'),
      meta: {
        title: 'Sous-traitance'
      }
    },
    {
      path: '/Entreprises/:id/Ventes',
      name: "Ventes Entreprises",
      component: () => import('../views/VentesEntreprises.vue'),
      meta: {
        title: "Ventes Dashboard"
      }
    },
    {
      path: '/Entreprises/:id/Ventes/:id',
      name: "Ventes Produits",
      component: () => import('../views/OneVente.vue'),
      meta: {
        title: "Ventes Dashboard"
      }
    },

    // Finance Routes
    {
      path: '/Finance',
      name: 'FinanceDashboard',
      component: () => import('../views/Finance/Dashboard.vue'),
      meta: {
        title: 'Finance Dashboard'
      }
    },
    {
      path: '/Finance/prevision',
      name: 'Finance Prevision',
      component: () => import('../views/Finance/Prevision.vue'),
      meta: {
        title: 'Finance Prevision'
      }
    },
    {
      path: '/Finance/treserorie',
      name: 'Finance treserorie',
      component: () => import('../views/Finance/Treserorie.vue'),
      meta: {
        title: 'Finance treserorie'
      }
    },
    {
      path: '/Finance/treserorie2',
      name: 'Finance treserorie2',
      component: () => import('../views/Finance/Treserorie2.vue'),
      meta: {
        title: 'Finance treserorie2'
      }

    },

    {
      path: '/Finance/Produit',
      name: 'Finance produit',
      component: () => import('../views/Finance/Produit.vue'),
      meta: {
        title: 'Finance produit'
      }
    },
    {
      path: '/Finance/besoins',
      name: 'Finance besoin',
      component: () => import('../views/Finance/Besoin.vue'),
      meta: {
        title: 'Besoin Finance'
      }
    },
    {
      path: '/Comptabilite/Comptes',
      name: 'comptabilite comptes',
      component: () => import('../views/Finance/Comptabilite/Comptes.vue'),
      meta: {
        title: 'Comptes'
      }

    },
    {
      path: '/Comptabilite/Plan',
      name: 'comptabilite plan',
      component: () => import('../views/Finance/Comptabilite/Plan.vue'),
      meta: {
        title: 'Plan'
      }
    },
    {
      path: '/Comptabilite/Journaux',
      name: 'comptabilite Journaux',
      component: () => import('../views/Finance/Comptabilite/Journaux.vue'),
      meta: {
        title: 'Journaux'
      }
    },
    {
      path: '/Comptabilite/GrandLivre',
      name: 'comptabilite Grand Livre',
      component: () => import('../views/Finance/Comptabilite/GrandLivre.vue'),
      meta: {
        title: 'Grand Livre'
      }

    },
    {
      path: '/Comptabilite/Balance',
      name: 'comptabilite Balance',
      component: () => import('../views/Finance/Comptabilite/Balance.vue'),
      meta: {
        title: 'Balance'
      }
    },
    {
      path: '/Comptabilite/Etats',
      name: 'comptabilite Etats',
      component: () => import('../views/Finance/Comptabilite/Etats.vue'),
      meta: {
        title: 'Etats Financiers'
      }
    },
    {
      path: '/Comptabilite/Amortissements',
      name: 'comptabilit amortissment',
      component: () => import('../views/Finance/Comptabilite/Amortissements.vue'),
      meta: {
        title: 'Amortissements'
      }
    },
    {
      path: '/Comptabilite/Besoins',
      name: 'comptabilite Besoins',
      component: () => import('../views/Finance/Comptabilite/Besoins.vue'),
      meta: {
        title: 'Besoins'
      }
    },
    {
      path: '/Comptabilite/Paiements',
      name: 'comptabilite Paiements',
      component: () => import('../views/Finance/Comptabilite/Paiements.vue'),
      meta: {
        title: 'Paiements Fournisseurs'
      }
    },
    {
      path: '/Problem',
      name: "Problem",
      component: () => import('../views/Simm/Problem.vue'),
      meta: {
        title: "Problèmes & Diagnostic"
      }
    },
    {
      path: '/Audit',
      name: "Audit",
      component: () => import('../views/Simm/Audit.vue'),
      meta: {
        title: "Audit Stratégique"
      }
    },
    {
      path: '/Recherche',
      name: "Recherche",
      component: () => import('../views/Simm/Recherche.vue'),
      meta: {
        title: "Recherches"
      }
    },
    {
      path: '/Simm',
      name: "SimmDashboard",
      component: () => import('../views/Simm/Dashboard.vue'),
      meta: { title: "SIMM - Intelligence Marketing" }
    },
    {
      path: '/Simm/Invariables',
      name: "SimmInvariables",
      component: () => import('../views/Simm/Invariables.vue'),
      meta: { title: "Invariables SIMM" }
    },
    {
      path: '/Simm/Questionnaires',
      name: "SimmQuestionnaires",
      component: () => import('../views/Simm/Questionnaires.vue'),
      meta: { title: "Questionnaires & Collecte" }
    },
    {
      path: '/Simm/Immobilier',
      name: "SimmImmobilier",
      component: () => import('../views/Simm/Immobilier.vue'),
      meta: { title: "Parc Immobilier" }
    },
    {
      path: '/Simm/Produits',
      name: "SimmProduits",
      component: () => import('../views/Simm/Produits.vue'),
      meta: { title: "Produits, Prix & Coûts" }
    },
    {
      path: '/Simm/Communication',
      name: "SimmCommunication",
      component: () => import('../views/Simm/Communication.vue'),
      meta: { title: "Communication & Investissements" }
    },
    {
      path: '/Simm/collecte/entreprises',
      name: "CollecteEntreprises",
      component: () => import('../views/Simm/collecte/EntreprisesListe.vue'),
      meta: { title: "Collecte - Entreprises" }
    },
    {
      path: '/Simm/collecte/entreprise/:id',
      name: "CollecteEntreprisesDetails",
      component: () => import('../views/Simm/collecte/EntreprisesDetails.vue'),
      meta: { title: "Collecte - Détail Entreprise" }
    },
    {
      path: '/Simm/collecte/domaines',
      name: "CollecteDomaines",
      component: () => import('../views/Simm/collecte/DomainesListe.vue'),
      meta: { title: "Collecte - Domaines" }
    },
    {
      path: '/Simm/collecte/produits',
      name: "CollecteProduits",
      component: () => import('../views/Simm/collecte/ProduitsListe.vue'),
      meta: { title: "Collecte - Produits" }
    },
    {
      path: '/Simm/collecte/univers',
      name: "CollecteUnivers",
      component: () => import('../views/Simm/collecte/UniversConcurrentielListe.vue'),
      meta: { title: "Collecte - Univers Concurrentiel" }
    },
    {
      path: '/Simm/collecte/univers/:id',
      name: "CollecteUniversDetails",
      component: () => import('../views/Simm/collecte/UniversDetails.vue'),
      meta: { title: "Collecte - Détail Univers" }
    },
    {
      path: '/Simm/IntelligenceCollecte',
      name: "SimmIntelligenceCollecte",
      component: () => import('../views/Simm/IntelligenceCollecte.vue'),
      meta: { title: "Intelligence - Collecte de Données" }
    },
    {
      path: '/Segmentation',
      name: "Segmentation",
      component: () => import('../views/Simm/SegmentationList.vue'),
      meta: {
        title: "Segmentations"
      }
    },
    {
      path: '/Segmentation/:id',
      name: "SegmentationDetail",
      component: () => import('../views/Marketing/Strategy/Segmentation.vue'),
      meta: {
        title: "Segmentation"
      }
    },
    {
      path: '/Ciblage',
      name: "Ciblage",
      component: () => import('../views/Marketing/Strategy/Targeting.vue'),
      meta: {
        title: "Outil de Ciblage"
      }
    },
    {
      path: '/Positionement',
      name: "Positionement",
      component: () => import('../views/Marketing/Strategy/Positioning.vue'),
      meta: {
        title: "Outil de Positionnement"
      }
    },
    {
      path: '/Immobilier',
      name: "Imoblier",
      component: () => import('../views/Marketing/Entreprises/Imobilier.vue'),
      meta: {
        title: "Immobilier Dashboard"
      }
    },
    {
      path: '/Plan',
      name: "Plan & Strategies",
      component: () => import('../views/Plan.vue'),
      meta: {
        title: "Plan Dashboard"
      }
    },
    {
      path: '/Invariables',
      name: "Nos Invariables",
      component: () => import('../views/Invariables.vue'),
      meta: {
        title: "Invariables Dashboard"
      }
    },






    {
      path: '/Logistic/Aprovisionement',
      name: "Aprovisionement",
      component: () => import('../views/Logistic/Aprovisionement/Main.vue'),
      meta: {
        title: "Aprovisionement Dashboard"
      }
    },
    {
      path: '/Logistic/Aprovisionement/Dashboard',
      name: "Aprovisionement dash",
      component: () => import('../views/Logistic/Aprovisionement/Main.vue'),
      meta: {
        title: "Aprovisionement Dashboard"
      }
    },

    {
      path: '/Logistic/Produits',
      name: "Produits Logistics",
      component: () => import('../views/Logistic/Produits.vue'),
      meta: {
        title: 'Produits Logistics'
      }
    },
    {
      path: '/Logistic/Fournisseurs',
      name: "Fournisseurs Logistics",
      component: () => import('../views/Logistic/Fournisseurs.vue'),
      meta: {
        title: 'Fournisseurs Logistics'
      }
    },
    {
      path: '/Logistic/Itineraires',
      name: "Itineraires Logistics",
      component: () => import('../views/Logistic/Itineraires.vue'),
      meta: {
        title: 'Itineraires Logistics'
      }
    },
    {
      path: '/Logistic/Livraison',
      name: 'Livraison',
      component: () => import('../views/Logistic/Livraison/Main.vue'),
      meta: {
        title: 'Logistic livraison'
      }
    },

    {
      path: '/Logistic/Stockage',
      name: 'Stockage',
      component: () => import('../views/Logistic/Stockage/Main.vue'),
      meta: {
        title: 'Logistic Stockage'
      }
    },
    {
      path: '/Logistic/Production',
      name: 'Production',
      component: () => import('../views/Logistic/Production/Main.vue'),
      meta: {
        title: 'Production'
      }
    },
    {
      path: '/Logistic/Immobilier',
      name: 'ImmobilierL',
      component: () => import('../views/Logistic/immobilier/Main.vue'),
      meta: {
        title: 'Logisitc Immobiliers'
      }
    },


    {
      path: '/Logistic/Immobilier/:id',
      name: 'Immobilier unique',
      component: () => import('../views/Logistic/immobilier/oneImobilier.vue'),
      meta: {
        title: 'Logisitc Immobiliers unique'
      }
    },
    {
      path: '/Logistic/Besoin',
      name: 'Besoin Logistic',
      component: () => import('../views/Logistic/Besoin.vue'),
      meta: {
        title: 'Besoin marketing'
      }

    },






























    {
      path: '/Documents/Entree',
      name: 'Documents Entree',
      component: () => import('../views/Fichiers/Entree.vue'),
      meta: {
        title: 'Documents d\'Entrée'
      }
    },
    {
      path: '/Documents/Sortie',
      name: 'Documents Sortie',
      component: () => import('../views/Fichiers/Sortie.vue'),
      meta: {
        title: 'Documents de Sortie'
      }
    },
    {
      path: '/Documents/Travail',
      name: 'Documents Travail',
      component: () => import('../views/Fichiers/Travail.vue'),
      meta: {
        title: 'Documents de Travail'
      }
    },
    {
      path: '/Documents/Dossiers',
      name: 'Documents Dossiers',
      component: () => import('../views/Fichiers/Dossiers.vue'),
      meta: {
        title: 'Dossiers Virtuels'
      }
    },
    {
      path: '/Entreprises/:id',
      name: "Entreprises ",
      component: () => import('../views/Marketing/Entreprises/Show.vue'),
      meta: {
        title: "Entreprises Dashboard"
      }
    },
    {
      path: '/Marketing/Commissions',
      name: 'Paramétrage Commissions',
      component: () => import('../views/Marketing/Commissions.vue'),
      meta: { title: 'Paramétrage des Commissions' }
    },
    {
      path: '/Marketing/Abonnements',
      name: 'Abonnements Clients',
      component: () => import('../views/Marketing/Abonnements.vue'),
      meta: { title: 'Abonnements Clients' }
    },






    {
      path: '/Parametrage/Produit',
      name: 'Parametrage Produit',
      component: () => import('../views/Parametrage/Produit.vue'),
      meta: { title: 'Paramétrage Produit' }
    },
    {
      path: '/Parametrage/Service',
      name: 'Parametrage Service',
      component: () => import('../views/Parametrage/Service.vue'),
      meta: { title: 'Paramétrage Service' }
    },
    {
      path: '/Parametrage/Taches',
      name: 'Parametrage Taches',
      component: () => import('../views/Parametrage/Taches.vue'),
      meta: { title: 'Paramétrage Tâches' }
    },
    {
      path: '/Parametrage/Posts',
      name: 'Parametrage Posts',
      component: () => import('../views/Parametrage/Posts.vue'),
      meta: { title: 'Paramétrage Posts' }
    },
    {
      path: '/Parametrage/Documents',
      name: 'Parametrage Documents',
      component: () => import('../views/Parametrage/Documents.vue'),
      meta: { title: 'Paramétrage Documents' }
    },
    {
      path: '/Parametrage/System',
      name: 'Parametrage System',
      component: () => import('../views/Parametrage/System.vue'),
      meta: { title: 'Paramétrage Système' }
    },
    {
      path: '/',
      name: 'Ecommerce',
      component: () => import('../views/Ecommerce.vue'),
      meta: {
        title: 'eCommerce Dashboard',
      },
    },
    {
      path: '/calendar',
      name: 'Calendar',
      component: () => import('../views/Others/Calendar.vue'),
      meta: {
        title: 'Calendar',
      },
    },
    {
      path: '/editor',
      name: 'DocumentEditor',
      component: () => import('../views/Editor/DocumentEditor.vue'),
      meta: {
        title: 'Éditeur de Documents',
      },
    },
    {
      path: '/profile',
      name: 'Profile',
      component: () => import('../views/profil/Dashboard.vue'),
      meta: {
        title: 'Tableau de bord - Profil',
      },
    },
    {
      path: '/profile/finance',
      name: 'ProfileFinance',
      component: () => import('../views/profil/Finance.vue'),
      meta: { title: 'Portefeuille & Salaire' }
    },
    {
      path: '/profile/agenda',
      name: 'ProfileAgenda',
      component: () => import('../views/profil/Agenda.vue'),
      meta: { title: 'Planning & Formations' }
    },
    {
      path: '/profile/cases',
      name: 'ProfileCases',
      component: () => import('../views/profil/Cases.vue'),
      meta: { title: 'Alert & Notification' }
    },
    {
      path: '/profile/performance',
      name: 'ProfilePerformance',
      component: () => import('../views/profil/Performance.vue'),
      meta: { title: 'Mes Objectifs (KPI)' }
    },
    {
      path: '/settings',
      name: 'Settings',
      component: () => import('../views/profil/Settings.vue'),
      meta: { title: 'Paramètres' }
    },
    {
      path: '/logout',
      name: 'Logout',
      component: () => import('../views/profil/Logout.vue'),
      meta: { title: 'Déconnexion' }
    },
    {
      path: '/form-elements',
      name: 'Form Elements',
      component: () => import('../views/Forms/FormElements.vue'),
      meta: {
        title: 'Form Elements',
      },
    },
    {
      path: '/basic-tables',
      name: 'Basic Tables',
      component: () => import('../views/Tables/BasicTables.vue'),
      meta: {
        title: 'Basic Tables',
      },
    },
    {
      path: '/line-chart',
      name: 'Line Chart',
      component: () => import('../views/Chart/LineChart/LineChart.vue'),
    },
    {
      path: '/bar-chart',
      name: 'Bar Chart',
      component: () => import('../views/Chart/BarChart/BarChart.vue'),
    },
    {
      path: '/alerts',
      name: 'Alerts',
      component: () => import('../views/UiElements/Alerts.vue'),
      meta: {
        title: 'Alerts',
      },
    },
    {
      path: '/avatars',
      name: 'Avatars',
      component: () => import('../views/UiElements/Avatars.vue'),
      meta: {
        title: 'Avatars',
      },
    },
    {
      path: '/badge',
      name: 'Badge',
      component: () => import('../views/UiElements/Badges.vue'),
      meta: {
        title: 'Badge',
      },
    },

    {
      path: '/buttons',
      name: 'Buttons',
      component: () => import('../views/UiElements/Buttons.vue'),
      meta: {
        title: 'Buttons',
      },
    },

    {
      path: '/images',
      name: 'Images',
      component: () => import('../views/UiElements/Images.vue'),
      meta: {
        title: 'Images',
      },
    },
    {
      path: '/videos',
      name: 'Videos',
      component: () => import('../views/UiElements/Videos.vue'),
      meta: {
        title: 'Videos',
      },
    },
    {
      path: '/blank',
      name: 'Blank',
      component: () => import('../views/Pages/BlankPage.vue'),
      meta: {
        title: 'Blank',
      },
    },

    {
      path: '/error-404',
      name: '404 Error',
      component: () => import('../views/Errors/FourZeroFour.vue'),
      meta: {
        title: '404 Error',
      },
    },

    {
      path: '/signin',
      name: 'Signin',
      component: () => import('../views/Auth/Signin.vue'),
      meta: {
        title: 'Signin',
      },
    },
    {
      path: '/signup',
      name: 'Signup',
      component: () => import('../views/Auth/Signup.vue'),
      meta: {
        title: 'Signup',
      },
    },

    {
      path: '/RH/Structure',
      name: 'RH Structure',
      component: () => import('../views/RH/Structure.vue'),
      meta: {
        title: 'RH Structure'
      }
    },
    {
      path: '/RH/Personnel',
      name: 'RH Personnel',
      component: () => import('../views/RH/Personnel.vue'),
      meta: {
        title: 'RH Personnel'
      }
    },
    {
      path: '/RH/Payroll',
      name: 'RH Payroll',
      component: () => import('../views/RH/Payroll.vue'),
      meta: {
        title: 'RH Payroll'
      }
    },
    {
      path: '/RH/Suivi',
      name: 'RH Suivi',
      component: () => import('../views/RH/Suivi.vue'),
      meta: {
        title: 'RH Suivi'
      }
    },
    {
      path: '/RH/Workflow',
      name: 'RH Workflow',
      component: () => import('../views/RH/Workflow.vue'),
      meta: {
        title: 'Dispatch & Arbitrage RH'
      }
    }


  ],
})

export default router

router.beforeEach((to, from, next) => {
  document.title = `${to.meta.title}`
  next()
})
