<template>
  <aside :class="[
    'fixed mt-16 flex flex-col lg:mt-0 top-0 px-5 left-0 bg-white/90 dark:bg-gray-950/80 backdrop-blur-2xl text-gray-900 h-screen transition-all duration-300 ease-in-out z-99999 border-r border-white/20 dark:border-slate-800/50',
    {
      'lg:w-[290px]': isExpanded || isMobileOpen || isHovered,
      'lg:w-[90px]': !isExpanded && !isHovered,
      'translate-x-0 w-[290px]': isMobileOpen,
      '-translate-x-full': !isMobileOpen,
      'lg:translate-x-0': true,
    },
  ]" @mouseenter="!isExpanded && (isHovered = true)" @mouseleave="isHovered = false">
    <div :class="[
      'py-8 flex px-3 mb-4 border-b border-white/5 dark:border-slate-800/30',
      !isExpanded && !isHovered ? 'lg:justify-center' : 'justify-start',
    ]">
      <router-link to="/" class="transition-transform duration-300 hover:scale-105">
        <img v-if="isExpanded || isHovered || isMobileOpen" class="dark:hidden" src="/decline-2-png.png" alt="Logo"
          width="140" height="35" />
        <img v-if="isExpanded || isHovered || isMobileOpen" class="hidden dark:block" src="/decline-2-bg-black-png.png"
          alt="Logo" width="140" height="35" />
        <img v-else src="/icone.png" alt="Logo" width="36" height="36" class="rounded-xl shadow-lg" />
      </router-link>
    </div>
    <div class="flex flex-col overflow-y-auto duration-300 ease-linear no-scrollbar">
      <nav class="mb-6">
        <div class="flex flex-col gap-4">
          <div v-for="(menuGroup, groupIndex) in menuGroups" :key="groupIndex">
            <h2 :class="[
              'mb-6 text-[10px] font-black uppercase flex leading-[20px] text-slate-400 dark:text-slate-500 tracking-[0.2em] px-3',
              !isExpanded && !isHovered ? 'lg:justify-center' : 'justify-start',
            ]">
              <template v-if="isExpanded || isHovered || isMobileOpen">
                {{ menuGroup.title }}
              </template>
              <HorizontalDots v-else />
            </h2>
            <ul class="flex flex-col gap-4">
              <li v-for="(item, index) in menuGroup.items" :key="item.name">
                <button v-if="item.subItems" @click="toggleSubmenu(groupIndex, index)" :class="[
                  'menu-item group w-full transition-all duration-300 relative overflow-hidden',
                  {
                    'menu-item-active shadow-lg shadow-amani-primary/5': isSubmenuOpen(
                      groupIndex,
                      index,
                    ),
                    'menu-item-inactive hover:bg-slate-50/50 dark:hover:bg-white/5':
                      !isSubmenuOpen(groupIndex, index),
                  },
                  !isExpanded && !isHovered ? 'lg:justify-center' : 'lg:justify-start',
                ]">
                  <!-- Active Indicator -->
                  <div v-if="isSubmenuOpen(groupIndex, index)"
                    class="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-amani-primary rounded-full"></div>

                  <span :class="[
                    'transition-colors duration-300',
                    isSubmenuOpen(groupIndex, index)
                      ? 'menu-item-icon-active'
                      : 'menu-item-icon-inactive',
                  ]">
                    <component :is="item.icon" :size="20" stroke-width="2.5" />
                  </span>
                  <span v-if="isExpanded || isHovered || isMobileOpen"
                    class="menu-item-text font-black uppercase tracking-wider text-[11px]">{{ item.name }}</span>
                  <ChevronDownIcon v-if="isExpanded || isHovered || isMobileOpen" :class="[
                    'ml-auto w-4 h-4 transition-transform duration-300',
                    {
                      'rotate-180 text-amani-primary': isSubmenuOpen(groupIndex, index),
                    },
                  ]" />
                </button>
                <router-link v-else-if="item.path" :to="item.path" :class="[
                  'menu-item group transition-all duration-300 relative overflow-hidden',
                  {
                    'menu-item-active shadow-lg shadow-amani-primary/5': isActive(item.path),
                    'menu-item-inactive hover:bg-slate-50/50 dark:hover:bg-white/5': !isActive(
                      item.path,
                    ),
                  },
                ]">
                  <!-- Active Indicator -->
                  <div v-if="isActive(item.path)"
                    class="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-amani-primary rounded-full"></div>

                  <span :class="[
                    'transition-colors duration-300',
                    isActive(item.path) ? 'menu-item-icon-active' : 'menu-item-icon-inactive',
                  ]">
                    <component :is="item.icon" :size="20" stroke-width="2.5" />
                  </span>
                  <span v-if="isExpanded || isHovered || isMobileOpen"
                    class="menu-item-text font-black uppercase tracking-wider text-[11px]">{{ item.name }}</span>
                </router-link>
                <transition @enter="startTransition" @after-enter="endTransition" @before-leave="startTransition"
                  @after-leave="endTransition">
                  <div v-show="isSubmenuOpen(groupIndex, index) && (isExpanded || isHovered || isMobileOpen)
                    ">
                    <ul class="mt-2 space-y-1 ml-9">
                      <li v-for="subItem in item.subItems" :key="subItem.name">
                        <router-link :to="subItem.path" :class="[
                          'menu-dropdown-item transition-all duration-300',
                          {
                            'menu-dropdown-item-active': isActive(subItem.path),
                            'menu-dropdown-item-inactive hover:translate-x-1': !isActive(
                              subItem.path,
                            ),
                          },
                        ]">
                          <span class="text-[10px] font-bold uppercase tracking-tight">{{
                            subItem.name
                            }}</span>
                          <span class="flex items-center gap-1 ml-auto">
                            <span v-if="subItem.new" :class="[
                              'menu-dropdown-badge',
                              {
                                'menu-dropdown-badge-active': isActive(subItem.path),
                                'menu-dropdown-badge-inactive': !isActive(subItem.path),
                              },
                            ]">
                              new
                            </span>
                            <span v-if="subItem.pro" :class="[
                              'menu-dropdown-badge',
                              'bg-amani-primary shadow-lg shadow-amani-primary/20',
                            ]">
                              pro
                            </span>
                          </span>
                        </router-link>
                      </li>
                    </ul>
                  </div>
                </transition>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  </aside>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import {
  DollarSign,
  EuroIcon,
  Folder,
  LucideSettings,
  Search,
  User,
  Users,
  FileText,
} from 'lucide-vue-next'
import { GridIcon, ChevronDownIcon, HorizontalDots, ListIcon, Logistic } from '../../icons'
import { useSidebar } from '@/composables/useSidebar'
import Settings from '@/views/profil/Settings.vue'

const route = useRoute()

const { isExpanded, isMobileOpen, isHovered, openSubmenu } = useSidebar()

const menuGroups = [
  {
    title: 'Menu',
    items: [
      {
        icon: GridIcon,
        name: 'Dashboard',
        path: '/',
      },
      {
        name: 'Marketing',
        icon: ListIcon,
        subItems: [
          { name: 'Entreprises', path: '/Entreprises', pro: false },
          // { name: 'Portail Stratégique (STP)', path: '/STPPortal', pro: false },
          // { name: 'Commandes Clients', path: '/Marketing/Orders', pro: false },
          { name: 'Partenaires', path: '/Marketing/Management', pro: false },
          { name: 'Ventes', path: '/Ventes', pro: false },
          { name: 'Univers concurentiels', path: '/Univers', pro: false },
          // { name: 'Immobilier', path: '/Immobilier', pro: false },
          { name: 'Besoin', path: '/Besoin', pro: false },
        ],
      },
      {
        name: 'SIMM',
        icon: Search,
        subItems: [
          { name: 'Dashboard', path: '/Simm', pro: false, new: true },
          { name: 'Collecte de donees', path: '/Simm/IntelligenceCollecte', pro: false, new: true },
          // { name: 'Invariables', path: '/Simm/Invariables', pro: false, new: true },
          { name: 'Questionnaires', path: '/Simm/Questionnaires', pro: false, new: true },
          // { name: 'Parc Immobilier', path: '/Simm/Immobilier', pro: false, new: true },
          // { name: 'Produits & Coûts', path: '/Simm/Produits', pro: false, new: true },
          // { name: 'Communication', path: '/Simm/Communication', pro: false, new: true },
          { name: 'Problemes', path: '/Problem', pro: false },
          { name: 'Audit Stratégique', path: '/Audit', pro: true },
         
        ],
      },
      {
        name: 'Logistic',
        icon: Logistic,
        subItems: [
          { name: 'Immobiliers', path: '/Logistic/Immobilier', pro: false },
          { name: 'Approvisionement', path: '/Logistic/Aprovisionement', pro: false },
          { name: 'Production', path: '/Logistic/Production', pro: false },
          { name: 'Stockage', path: '/Logistic/Stockage', pro: false },
          { name: 'Livraison', path: '/Logistic/Livraison', pro: false },
          { name: 'Besoins', path: '/Logistic/Besoin', pro: true },
        ],
      },
      {
        name: 'Comptabilité',
        icon: EuroIcon,
        subItems: [
          { name: 'Comptes', path: '/Comptabilite/Comptes', pro: false },
          { name: 'Plan Comptable', path: '/Comptabilite/Plan', pro: false },
          { name: 'Journaux', path: '/Comptabilite/Journaux', pro: false },
          { name: 'Grand Livre', path: '/Comptabilite/GrandLivre', pro: false },
          { name: 'Balance', path: '/Comptabilite/Balance', pro: false },
          { name: 'États Financiers', path: '/Comptabilite/Etats', pro: false },
          { name: 'Amortissements', path: '/Comptabilite/Amortissements', pro: true },
          { name: 'Paiements Fournisseurs', path: '/Comptabilite/Paiements', pro: false },
          { name: 'Besoins', path: '/Comptabilite/Besoins', pro: true },
        ],
      },
      {
        name: 'Finance',
        icon: DollarSign,
        subItems: [
          { name: 'États Financiers Prévisionnels', path: '/Finance/prevision', pro: true },
          // { name: 'Gestion des finances des entreprises', path: '/Finance/Gestion', pro: true },
          { name: 'Tresorerie1', path: '/Finance/treserorie', pro: true },
          // { name: 'Tresorerie2', path: '/Finance/treserorie2', pro: true },
          { name: 'Produit Financier', path: '/Finance/Produit', pro: true },
          { name: 'Besoins', path: '/Finance/besoins', pro: true },
          // { name: 'Crédits & Dettes', path: '/Finance/Credits', pro: false },
          // // { name: 'Budgets & Prévisions', path: '/Finance/Budgets', pro: false },
          // { name: 'Transversales & Projets', path: '/Finance/Projets', pro: true },
        ],
      },
      {
        name: 'Ressources Humaines',
        icon: Users,
        subItems: [
          { name: 'Structure', path: '/RH/Structure', pro: false },
          { name: 'Capital Humain', path: '/RH/Personnel', pro: false },
          { name: 'Payroll', path: '/RH/Payroll', pro: false },
          { name: 'Suivi Operationel', path: '/RH/Suivi', pro: false },
          { name: 'Dispatch & Arbitrage', path: '/RH/Workflow', pro: false },
          { name: 'Procedures', path: '/RH/procedure', pro: true },
        ],
      },
    ],
  },

  {
    title: 'Private',
    items: [
      {
        icon: FileText,
        name: 'Éditeur Documents',
        path: '/editor',
      },
      {
        icon: User,
        name: 'Mon compte',
        subItems: [
          {
            name: 'Tableau de bord',
            path: '/profile',
            pro: false,
          },
          {
            name: 'Portefeuille & Salaire', // Compte salaire / bonus / retenu
            path: '/profile/finance',
            pro: false,
          },
          {
            name: 'Planning & Formations', // Formation x, y / Socialisation
            path: '/profile/agenda',
            pro: false,
          },
          {
            name: 'Alert & Notification', // Insérer cas / Cas spéciaux
            path: '/profile/cases',
            pro: false,
          },
          {
            name: 'Mes Objectifs (KPI)', // Quota vs réalisation
            path: '/profile/performance',
            pro: false,
          },
        ],
      },

      {
        name: 'Fichiers/Bibliotheque',
        icon: Folder,
        subItems: [
          { name: "Doccument d'entree", path: '/Documents/Entree', pro: true },
          { name: 'Doccument de sortie', path: '/Documents/Sortie', pro: true },
          { name: 'Doccument de travail', path: '/Documents/Travail', pro: true },
          { name: 'Dossiers Virtuels', path: '/Documents/Dossiers', pro: false },
        ],
      },
      {
        name: 'Outils & M.Economique',
        icon: LucideSettings,
        subItems: [
          { name: ' Produit', path: '/Parametrage/Produit', pro: true },
          { name: ' Service', path: '/Parametrage/Service', pro: true },
          // { name: ' Taches', path: '/Parametrage/Taches', pro: true },
          // {name: ' Posts', path: '/Parametrage/Posts', pro: true },
          // { name: ' Documents', path: '/Parametrage/Documents', pro: true },
          // { name: ' System', path: '/Parametrage/System', pro: true },
          { name: 'Paramétrage Commissions', path: '/Marketing/Commissions', pro: true },
          { name: 'Abonnements Clients', path: '/Marketing/Abonnements', pro: true },
        ],
      },

      // {
      //   icon: PieChartIcon,
      //   name: 'Charts',
      //   subItems: [
      //     { name: 'Line Chart', path: '/line-chart', pro: false },
      //     { name: 'Bar Chart', path: '/bar-chart', pro: false },
      //   ],
      // },
      // {
      //   icon: BoxCubeIcon,
      //   name: 'Ui Elements',
      //   subItems: [
      //     { name: 'Alerts', path: '/alerts', pro: false },
      //     { name: 'Avatars', path: '/avatars', pro: false },
      //     { name: 'Badge', path: '/badge', pro: false },
      //     { name: 'Buttons', path: '/buttons', pro: false },
      //     { name: 'Images', path: '/images', pro: false },
      //     { name: 'Videos', path: '/videos', pro: false },
      //   ],
      // },
      // {
      //   icon: PlugInIcon,
      //   name: 'Authentication',
      //   subItems: [
      //     { name: 'Signin', path: '/signin', pro: false },
      //     { name: 'Signup', path: '/signup', pro: false },
      //   ],
      // },
      // ... Add other menu items here
    ],
  },
]

const isActive = (path) => route.path === path

const toggleSubmenu = (groupIndex, itemIndex) => {
  const key = `${groupIndex}-${itemIndex}`
  openSubmenu.value = openSubmenu.value === key ? null : key
}

const isAnySubmenuRouteActive = computed(() => {
  return menuGroups.some((group) =>
    group.items.some(
      (item) => item.subItems && item.subItems.some((subItem) => isActive(subItem.path)),
    ),
  )
})

const isSubmenuOpen = (groupIndex, itemIndex) => {
  const key = `${groupIndex}-${itemIndex}`
  return (
    openSubmenu.value === key ||
    (isAnySubmenuRouteActive.value &&
      menuGroups[groupIndex].items[itemIndex].subItems?.some((subItem) => isActive(subItem.path)))
  )
}

const startTransition = (el) => {
  el.style.height = 'auto'
  const height = el.scrollHeight
  el.style.height = '0px'
  el.offsetHeight
  el.style.height = height + 'px'
}

const endTransition = (el) => {
  el.style.height = ''
}
</script>
