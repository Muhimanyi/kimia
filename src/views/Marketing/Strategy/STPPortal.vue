<template>
  <admin-layout>
    <PageBreadcrumb :pageTitle="currentPageTitle" />

    <div class="space-y-8 animate-in fade-in duration-700">
      
      <!-- Top Overview Cards -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="relative group overflow-hidden backdrop-blur-xl bg-white/60 dark:bg-gray-900/60 border border-gray-200/50 dark:border-gray-700/50 rounded-3xl p-8 transition-all hover:shadow-2xl hover:shadow-brand-500/10">
          <div class="absolute -top-12 -right-12 w-32 h-32 bg-brand-500/10 rounded-full blur-2xl group-hover:bg-brand-500/20 transition-colors"></div>
          <Users class="w-10 h-10 text-brand-500 mb-4" />
          <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">Segmentation</h3>
          <p class="text-sm text-gray-500 dark:text-gray-400">Définissez vos segments de marché par critères géographiques et démographiques.</p>
          <div class="mt-6 flex items-center justify-between">
            <span class="text-xs font-bold text-gray-400 uppercase">12 Segments actifs</span>
            <div class="w-8 h-8 rounded-full bg-brand-50 dark:bg-brand-500/10 flex items-center justify-center text-brand-600">
              <ChevronRight class="w-4 h-4" />
            </div>
          </div>
        </div>

        <div class="relative group overflow-hidden backdrop-blur-xl bg-white/60 dark:bg-gray-900/60 border border-gray-200/50 dark:border-gray-700/50 rounded-3xl p-8 transition-all hover:shadow-2xl hover:shadow-blue-500/10">
          <div class="absolute -top-12 -right-12 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-colors"></div>
          <Crosshair class="w-10 h-10 text-blue-500 mb-4" />
          <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">Ciblage</h3>
          <p class="text-sm text-gray-500 dark:text-gray-400">Identifiez les cibles prioritaires pour optimiser votre retour sur investissement.</p>
          <div class="mt-6 flex items-center justify-between">
            <span class="text-xs font-bold text-gray-400 uppercase">5 Cibles définies</span>
            <div class="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center text-blue-600">
              <ChevronRight class="w-4 h-4" />
            </div>
          </div>
        </div>

        <div class="relative group overflow-hidden backdrop-blur-xl bg-white/60 dark:bg-gray-900/60 border border-gray-200/50 dark:border-gray-700/50 rounded-3xl p-8 transition-all hover:shadow-2xl hover:shadow-purple-500/10">
          <div class="absolute -top-12 -right-12 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition-colors"></div>
          <Flag class="w-10 h-10 text-purple-500 mb-4" />
          <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">Positionnement</h3>
          <p class="text-sm text-gray-500 dark:text-gray-400">Construisez une image de marque unique et mémorable sur votre marché.</p>
          <div class="mt-6 flex items-center justify-between">
            <span class="text-xs font-bold text-gray-400 uppercase">3 Stratégies d'image</span>
            <div class="w-8 h-8 rounded-full bg-purple-50 dark:bg-purple-500/10 flex items-center justify-center text-purple-600">
              <ChevronRight class="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>

      <!-- Main Enterprise Strategy Table -->
      <div class="backdrop-blur-xl bg-white/60 dark:bg-gray-900/60 border border-gray-200/50 dark:border-gray-700/50 rounded-3xl shadow-xl overflow-hidden">
        <div class="p-8 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
          <h4 class="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
            <LayoutGrid class="w-7 h-7 text-gray-400" />
            Suivi Stratégique par Entreprise
          </h4>
          <div class="flex items-center gap-4">
             <div class="relative">
               <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
               <input type="text" placeholder="Filtrer par entreprise..." class="pl-10 pr-4 py-2 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm outline-none focus:ring-2 focus:ring-brand-500/20" />
             </div>
          </div>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left">
            <thead>
              <tr class="bg-gray-50/50 dark:bg-gray-800/50">
                <th class="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Entreprise</th>
                <th class="px-6 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Segmentation</th>
                <th class="px-6 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Ciblage</th>
                <th class="px-6 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Positionnement</th>
                <th class="px-8 py-5 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100 dark:divide-gray-800">
              <tr v-for="ent in enterprises" :key="ent.id" class="hover:bg-brand-50/30 dark:hover:bg-brand-500/5 transition-colors group">
                <td class="px-8 py-5">
                  <div class="flex items-center gap-4">
                    <div class="w-12 h-12 rounded-2xl overflow-hidden border-2 border-white dark:border-gray-800 shadow-sm">
                      <img :src="ent.logo" class="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p class="font-bold text-gray-900 dark:text-white">{{ ent.name }}</p>
                      <p class="text-xs text-gray-500">{{ ent.sector }}</p>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-5">
                  <div class="flex flex-col gap-1.5">
                    <div class="flex items-center justify-between text-[10px] font-bold">
                      <span class="text-gray-400">{{ ent.stp.segmentation }}%</span>
                    </div>
                    <div class="w-24 h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                      <div class="h-full bg-brand-500 rounded-full transition-all duration-1000" :style="{ width: ent.stp.segmentation + '%' }"></div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-5">
                   <div class="flex flex-col gap-1.5">
                    <div class="flex items-center justify-between text-[10px] font-bold">
                      <span class="text-gray-400">{{ ent.stp.targeting }}%</span>
                    </div>
                    <div class="w-24 h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                      <div class="h-full bg-blue-500 rounded-full transition-all duration-1000" :style="{ width: ent.stp.targeting + '%' }"></div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-5">
                   <div class="flex flex-col gap-1.5">
                    <div class="flex items-center justify-between text-[10px] font-bold">
                      <span class="text-gray-400">{{ ent.stp.positioning }}%</span>
                    </div>
                    <div class="w-24 h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                      <div class="h-full bg-purple-500 rounded-full transition-all duration-1000" :style="{ width: ent.stp.positioning + '%' }"></div>
                    </div>
                  </div>
                </td>
                <td class="px-8 py-5 text-right">
                  <router-link :to="'/Entreprises/' + ent.id" class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-xs font-bold text-gray-700 dark:text-gray-300 hover:border-brand-500 hover:text-brand-600 transition-all shadow-sm">
                    Configurer STP
                    <ArrowUpRight class="w-3 h-3" />
                  </router-link>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </admin-layout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import PageBreadcrumb from '@/components/common/PageBreadcrumb.vue'
import { 
  Users, Crosshair, Flag, ChevronRight, 
  LayoutGrid, Search, ArrowUpRight 
} from 'lucide-vue-next'

const currentPageTitle = ref('Portail Stratégique STP')

const enterprises = ref([
  { 
    id: 32, 
    name: 'Mulose Entreprise', 
    logo: '/images/user/user-17.jpg', 
    sector: 'Logistique',
    stp: { segmentation: 85, targeting: 60, positioning: 45 }
  },
  { 
    id: 33, 
    name: 'Amani Corp', 
    logo: '/images/user/user-18.jpg', 
    sector: 'Technologie',
    stp: { segmentation: 100, targeting: 90, positioning: 80 }
  },
  { 
    id: 34, 
    name: 'Safina SARL', 
    logo: '/images/user/user-19.jpg', 
    sector: 'Commerce',
    stp: { segmentation: 30, targeting: 10, positioning: 5 }
  }
])
</script>

<style scoped>
.animate-in {
  animation-fill-mode: forwards;
}
</style>
