<template>
  <AdminLayout>
    <div class="space-y-6">
      <!-- Header Section -->
      <div
        class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white dark:bg-gray-900 p-8 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm relative overflow-hidden group"
      >
        <div
          class="absolute -right-10 -top-10 w-40 h-40 bg-[#3F5EB5]/5 rounded-full blur-3xl group-hover:bg-[#3F5EB5]/10 transition-all duration-500"
        ></div>
        <div class="relative z-10">
          <div
            class="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-[#f67043] mb-2"
          >
            <Zap class="w-3 h-3" /> Stratégie & Croissance
          </div>
          <h1
            class="text-3xl font-black uppercase tracking-tight text-[#3F5EB5] dark:text-white leading-none"
          >
            Plan Stratégique <span class="text-[#f67043]">&</span> Marketing
          </h1>
          <p class="mt-3 text-sm text-gray-500 dark:text-gray-400 max-w-xl font-medium">
            Pilotez le développement de votre écosystème commercial, de la gestion des entités à
            l'analyse concurrentielle de vos marchés.
          </p>
        </div>
        <div class="flex gap-3 relative z-10">
          <button
            class="px-6 py-3 bg-[#3F5EB5] text-white rounded-xl font-bold text-xs uppercase tracking-widest shadow-lg shadow-[#3F5EB5]/20 hover:bg-[#2d468a] transition-all flex items-center gap-2"
          >
            <Save class="w-4 h-4" /> Enregistrer tout
          </button>
        </div>
      </div>

      <!-- Navigation Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <router-link
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="group bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl hover:shadow-[#3F5EB5]/5 hover:border-[#3F5EB5]/20 transition-all duration-300 flex flex-col h-full relative overflow-hidden"
        >
          <!-- Background Accent -->
          <div
            :class="`absolute -right-4 -bottom-4 w-24 h-24 ${item.bgAccent} opacity-10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 shadow-sm`"
          ></div>

          <div class="flex justify-between items-start mb-6">
            <div
              :class="`p-3 rounded-xl ${item.iconBg} ${item.iconColor} shadow-sm group-hover:scale-110 transition-transform duration-300 shadow-sm`"
            >
              <component :is="item.icon" class="w-6 h-6" />
            </div>
            <ArrowUpRight
              class="w-5 h-5 text-gray-300 group-hover:text-[#3F5EB5] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
            />
          </div>

          <div class="relative z-10">
            <h3
              class="text-lg font-black uppercase tracking-tight text-gray-800 dark:text-white mb-2 group-hover:text-[#3F5EB5] transition-colors"
            >
              {{ item.title }}
            </h3>
            <p class="text-xs text-gray-500 dark:text-gray-400 font-medium leading-relaxed">
              {{ item.description }}
            </p>
          </div>

          <div class="mt-8 flex items-center gap-2">
            <div class="h-1 w-8 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
              <div
                :class="`h-full ${item.progressColor} w-0 group-hover:w-full transition-all duration-700 shadow-sm`"
              ></div>
            </div>
            <span
              class="text-[9px] font-black uppercase text-gray-400 tracking-widest opacity-0 group-hover:opacity-100 transition-opacity"
              >Accéder</span
            >
          </div>
        </router-link>
      </div>

      <!-- Quick Stats / Insights -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-4">
        <div class="lg:col-span-2 bg-[#3F5EB5] rounded-2xl p-8 text-white relative overflow-hidden">
          <div
            class="absolute right-0 top-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl"
          ></div>
          <div class="relative z-10 flex flex-col h-full justify-between">
            <div>
              <h4 class="text-sm font-black uppercase tracking-[0.2em] mb-4 opacity-80">
                Vision Stratégique
              </h4>
              <p class="text-xl font-bold leading-relaxed max-w-lg">
                "La stratégie n'est pas une question de planification, mais une question de
                positionnement sur le marché et de création de valeur durable."
              </p>
            </div>
            <div class="mt-8 flex items-center gap-4">
              <div class="flex -space-x-2">
                <div
                  v-for="i in 3"
                  :key="i"
                  class="w-8 h-8 rounded-full border-2 border-[#3F5EB5] bg-white/20 backdrop-blur-sm"
                ></div>
              </div>
              <span class="text-[10px] font-bold uppercase tracking-widest opacity-60"
                >12 experts collaborent sur ce plan</span
              >
            </div>
          </div>
          <TrendingUp class="absolute -right-8 -bottom-8 w-48 h-48 text-white/5 -rotate-12" />
        </div>

        <div
          class="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col justify-between"
        >
          <h4 class="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-4">
            Indicateur de Performance
          </h4>
          <div class="flex items-end gap-3 mb-6">
            <span class="text-4xl font-black text-[#3F5EB5] dark:text-white leading-none">84%</span>
            <span class="text-xs font-bold text-emerald-500 mb-1 flex items-center gap-1">
              <TrendingUp class="w-3 h-3" /> +12%
            </span>
          </div>
          <p class="text-xs text-gray-500 font-medium leading-relaxed">
            Taux d'achèvement des objectifs marketing pour le trimestre en cours.
          </p>
          <div
            class="mt-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl flex items-center justify-between"
          >
            <span class="text-[10px] font-black uppercase text-gray-400">Status</span>
            <span
              class="px-2 py-1 bg-emerald-500/10 text-emerald-500 text-[9px] font-black uppercase rounded-lg"
              >Optimal</span
            >
          </div>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup>
import {
  Building2,
  LayoutGrid,
  Package,
  Globe,
  Settings2,
  Zap,
  Save,
  ArrowUpRight,
  TrendingUp,
} from 'lucide-vue-next'
import AdminLayout from '@/components/layout/AdminLayout.vue'

const navItems = [
  {
    title: 'Nos Entreprises',
    description:
      'Structurez votre organisation en gérant vos différentes entités légales et filiales.',
    path: '/Entreprises',
    icon: Building2,
    iconBg: 'bg-blue-50 dark:bg-blue-500/10',
    iconColor: 'text-blue-600 dark:text-blue-400',
    bgAccent: 'bg-blue-500',
    progressColor: 'bg-blue-500',
  },
  {
    title: "Domaines d'activités",
    description:
      "Définissez et segmentez vos secteurs d'intervention stratégiques pour un meilleur ciblage.",
    path: '/Domaines',
    icon: LayoutGrid,
    iconBg: 'bg-purple-50 dark:bg-purple-500/10',
    iconColor: 'text-purple-600 dark:text-purple-400',
    bgAccent: 'bg-purple-500',
    progressColor: 'bg-purple-500',
  },
  {
    title: 'Nos Produits',
    description:
      'Catalogue centralisé de vos biens et services avec gestion des caractéristiques clés.',
    path: '/Produits',
    icon: Package,
    iconBg: 'bg-orange-50 dark:bg-orange-500/10',
    iconColor: 'text-orange-600 dark:text-orange-400',
    bgAccent: 'bg-orange-500',
    progressColor: 'bg-orange-500',
  },
  {
    title: 'Univers concurrentiels',
    description:
      'Cartographiez votre environnement de marché et surveillez vos concurrents directs.',
    path: '/Univers',
    icon: Globe,
    iconBg: 'bg-emerald-50 dark:bg-emerald-500/10',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
    bgAccent: 'bg-emerald-500',
    progressColor: 'bg-emerald-500',
  },
  {
    title: 'Invariables',
    description:
      "Paramètres transverses et configurations de base applicables à l'ensemble du plan.",
    path: '/Invariables',
    icon: Settings2,
    iconBg: 'bg-rose-50 dark:bg-rose-500/10',
    iconColor: 'text-rose-600 dark:text-rose-400',
    bgAccent: 'bg-rose-500',
    progressColor: 'bg-rose-500',
  },
]
</script>
