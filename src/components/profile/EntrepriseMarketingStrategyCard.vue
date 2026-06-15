<template>
  <div class="animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div class="backdrop-blur-xl bg-white/60 dark:bg-gray-900/60 border border-gray-200/50 dark:border-gray-700/50 rounded-2xl shadow-xl overflow-hidden transition-all duration-300">
      
      <!-- Sub-Tabs Header -->
      <div class="px-8 py-6 border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/20 flex flex-wrap items-center gap-4">
        <button 
          v-for="tab in subTabs" 
          :key="tab.id"
          @click="activeSubTab = tab.id"
          :class="[
            'px-6 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2',
            activeSubTab === tab.id 
              ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/30' 
              : 'bg-white dark:bg-gray-800 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700'
          ]"
        >
          <component :is="tab.icon" class="w-4 h-4" />
          {{ tab.label }}
        </button>
      </div>

      <div class="p-8">
        <!-- Segmentation Section -->
        <div v-if="activeSubTab === 'segmentation'" class="space-y-6">
          <div class="flex items-center justify-between">
            <h4 class="text-xl font-bold text-gray-900 dark:text-white">Segmentation du Marché</h4>
            <button class="p-2 bg-brand-50 text-brand-600 rounded-lg hover:bg-brand-100 transition-colors">
              <Plus class="w-5 h-5" />
            </button>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div v-for="seg in segments" :key="seg.title" class="p-5 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm">
              <div class="flex items-center gap-3 mb-3">
                <div class="p-2 bg-blue-50 text-blue-600 rounded-lg">
                  <Users class="w-5 h-5" />
                </div>
                <h5 class="font-bold text-gray-900 dark:text-white">{{ seg.title }}</h5>
              </div>
              <p class="text-sm text-gray-500 mb-4">{{ seg.desc }}</p>
              <div class="flex flex-wrap gap-2">
                <span v-for="tag in seg.criteria" :key="tag" class="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-[10px] font-bold rounded-lg uppercase">
                  {{ tag }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Targeting Section -->
        <div v-if="activeSubTab === 'ciblage'" class="space-y-6">
          <h4 class="text-xl font-bold text-gray-900 dark:text-white">Ciblage Stratégique</h4>
          <div class="p-6 rounded-2xl bg-brand-500/5 border border-brand-500/20">
            <div class="flex items-start gap-4">
              <div class="p-3 bg-brand-500 text-white rounded-2xl">
                <Crosshair class="w-6 h-6" />
              </div>
              <div>
                <h5 class="font-bold text-lg text-gray-900 dark:text-white mb-2">Cible Prioritaire</h5>
                <p class="text-gray-600 dark:text-gray-400 leading-relaxed">
                  Entreprises de construction de taille moyenne (20-100 employés) situées dans le Grand Katanga, 
                  recherchant des solutions de cimenterie haute performance avec livraison sur site.
                </p>
                <div class="mt-4 flex gap-4">
                  <div class="flex flex-col">
                    <span class="text-[10px] font-bold text-gray-400 uppercase">Potentiel</span>
                    <span class="text-brand-600 font-bold">Élevé (8/10)</span>
                  </div>
                  <div class="flex flex-col">
                    <span class="text-[10px] font-bold text-gray-400 uppercase">Accessibilité</span>
                    <span class="text-emerald-600 font-bold">Directe</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Positioning Section -->
        <div v-if="activeSubTab === 'positionnement'" class="space-y-6">
          <h4 class="text-xl font-bold text-gray-900 dark:text-white">Positionnement de la Marque</h4>
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div class="p-6 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm relative overflow-hidden group">
              <div class="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <BarChart3 class="w-24 h-24" />
              </div>
              <h5 class="font-bold text-gray-900 dark:text-white mb-4">Proposition de Valeur</h5>
              <ul class="space-y-3">
                <li v-for="item in valueProps" :key="item" class="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300">
                  <CheckCircle2 class="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  {{ item }}
                </li>
              </ul>
            </div>
            
            <div class="p-6 rounded-2xl bg-gradient-to-br from-gray-900 to-gray-800 text-white shadow-xl">
              <h5 class="font-bold mb-4 flex items-center gap-2">
                <Zap class="w-5 h-5 text-yellow-400" /> Slogan & Identité
              </h5>
              <div class="p-4 bg-white/10 rounded-xl backdrop-blur-md italic text-center text-lg">
                "Bâtir demain avec la force d'aujourd'hui."
              </div>
              <div class="mt-6 space-y-2">
                <p class="text-xs text-gray-400 uppercase tracking-widest">Attributs clés</p>
                <div class="flex flex-wrap gap-2">
                  <span v-for="attr in attributes" :key="attr" class="px-3 py-1 bg-white/10 rounded-full text-xs font-medium">
                    {{ attr }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { 
  Users, Crosshair, BarChart3, Plus, 
  CheckCircle2, Zap, LayoutGrid, Target, Flag 
} from 'lucide-vue-next'

const activeSubTab = ref('segmentation')

const subTabs = [
  { id: 'segmentation', label: 'Segmentation', icon: Users },
  { id: 'ciblage', label: 'Ciblage', icon: Crosshair },
  { id: 'positionnement', label: 'Positionnement', icon: Flag }
]

const segments = [
  { title: 'BTP Résidentiel', desc: 'Petites et moyennes entreprises de construction de logements.', criteria: ['Géo: Local', 'Volume: Moyen'] },
  { title: 'Grands Projets Publics', desc: 'Infrastructures d\'état, routes et ponts à grande échelle.', criteria: ['Géo: National', 'Volume: Massif'] }
]

const valueProps = [
  'Qualité supérieure certifiée ISO 9001',
  'Logistique intégrée (livraison sous 24h)',
  'Assistance technique sur chantier offerte',
  'Tarification dégressive par volume'
]

const attributes = ['Fiabilité', 'Puissance', 'Innovation', 'Éco-responsable']
</script>
