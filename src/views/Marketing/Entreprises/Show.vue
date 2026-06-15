<template>
  <admin-layout>
    <PageBreadcrumb :pageTitle="currentPageTitle" />

    <div
      class="rounded-xl border border-gray-100 bg-white shadow-sm dark:border-gray-800 dark:bg-white/[0.03] overflow-hidden">

      <div
        class="flex items-center gap-1 border-b border-gray-100 p-2 dark:border-gray-800 bg-gray-50/50 dark:bg-transparent">

        <button v-for="tab in tabs" :key="tab.id" @click="activeBlock = tab.id" :class="[
          'flex flex-1 items-center justify-center gap-3 px-6 py-3 text-sm font-bold transition-all duration-200 rounded-xl',
          activeBlock === tab.id
            ? 'bg-white dark:bg-slate-800 text-sky-600 shadow-sm ring-1 ring-black/5 dark:text-sky-400'
            : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-slate-800/50'
        ]">
          <component :is="tab.icon" :size="18" />
          {{ tab.label }}
        </button>

      </div>

      <div class="p-6 lg:p-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
        <personal-info-card v-if="activeBlock === 'profil'" />
        <address-card v-if="activeBlock === 'succursales'" />
        <!-- New Blocks for Activity Domains and Products -->
        <activity-domains-card v-if="activeBlock === 'domaines'" />
        <product-catalog-card v-if="activeBlock === 'produits'" />
        <marketing-strategy-card v-if="activeBlock === 'strategie'" />
      </div>

    </div>
  </admin-layout>
</template>

<script setup lang="ts">
import { ref, markRaw } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import PageBreadcrumb from '@/components/common/PageBreadcrumb.vue'
import PersonalInfoCard from '@/components/profile/EntrepriseInfoCard.vue'
import AddressCard from '@/components/profile/EntrepriseAddressCard.vue'
import ActivityDomainsCard from '@/components/profile/EntrepriseActivityDomainsCard.vue'
import ProductCatalogCard from '@/components/profile/EntrepriseProductCatalogCard.vue'
import MarketingStrategyCard from '@/components/profile/EntrepriseMarketingStrategyCard.vue'
import { User, Building, LayoutGrid, ShoppingBag, Target } from 'lucide-vue-next'

const currentPageTitle = ref('Configuration Entreprise')
const activeBlock = ref('profil')

// Structure de données pour les onglets
const tabs = [
  { id: 'profil', label: 'Identification', icon: markRaw(User) },
  { id: 'succursales', label: 'Succursales & Sites', icon: markRaw(Building) },
  { id: 'domaines', label: "Domaines d'Activité", icon: markRaw(LayoutGrid) },
  { id: 'produits', label: 'Catalogue Produits', icon: markRaw(ShoppingBag) },
  { id: 'strategie', label: 'Stratégie Marketing', icon: markRaw(Target) }
]
</script>

<style scoped>
/* Ajout de micro-interactions si nécessaire via SASS ou Tailwind */
.animate-in {
  animation-fill-mode: forwards;
}
</style>

