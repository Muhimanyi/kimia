<template>
   <AdminLayout>
      <div class="min-h-screen w-full bg-slate-50 dark:bg-slate-950 flex flex-col font-inter transition-colors duration-500">
         <header class="h-24 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-b border-white dark:border-slate-800 flex items-center justify-between px-8 shrink-0 z-20 shadow-xl relative">
            <div class="absolute inset-0 bg-gradient-to-r from-amani-primary/5 to-transparent pointer-events-none"></div>
            <div class="flex items-center gap-5 relative z-10">
               <div class="w-14 h-14 bg-gradient-to-br from-amani-primary to-blue-600 rounded-xl flex items-center justify-center shadow-2xl shadow-amani-primary/20">
                  <Database class="w-7 h-7 text-white" />
               </div>
               <div>
                  <div class="flex items-center gap-3 mb-1">
                     <span class="px-3 py-1 bg-amani-primary/10 text-amani-primary rounded-xl text-[9px] font-black uppercase border border-amani-primary/20">Collecte</span>
                     <span class="text-[9px] text-slate-400 font-black uppercase tracking-[0.2em]">Intelligence Marketing</span>
                  </div>
                  <h1 class="text-2xl font-black font-poppins uppercase tracking-tighter leading-none text-amani-primary dark:text-white">
                     Intelligence <span class="text-amani-accent">Collecte de Données</span>
                  </h1>
               </div>
            </div>
            <div class="flex items-center gap-3 relative z-10">
               <span class="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-xl text-[8px] font-black uppercase border border-slate-200 dark:border-slate-700 flex items-center gap-1.5">
                  <Clock class="w-3 h-3" />{{ currentDate }}
               </span>
            </div>
         </header>

         <main class="flex-1 overflow-y-auto custom-scrollbar relative">
            <div class="absolute top-0 right-0 w-1/3 h-1/3 bg-amani-primary/5 blur-[120px] rounded-xl pointer-events-none"></div>
            <div class="absolute bottom-0 left-0 w-1/4 h-1/4 bg-amani-accent/5 blur-[100px] rounded-xl pointer-events-none"></div>
            <div class="p-8">
               <div class="max-w-[1600px] mx-auto space-y-8 pb-20">
                  <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-in fade-in slide-in-from-bottom-8 duration-700">
                     <div v-for="stat in stats" :key="stat.label"
                        class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl p-6 flex items-center gap-5 group hover:scale-[1.02] transition-all duration-300">
                        <div class="w-14 h-14 rounded-xl flex items-center justify-center shrink-0" :class="stat.bgClass">
                           <component :is="stat.icon" class="w-7 h-7" :class="stat.iconClass" />
                        </div>
                        <div>
                           <span class="text-3xl font-black font-poppins text-slate-800 dark:text-white leading-none">{{ stat.value }}</span>
                           <p class="text-[9px] font-black uppercase text-slate-400 tracking-wider mt-1.5">{{ stat.label }}</p>
                        </div>
                     </div>
                  </section>

                  <section class="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150">
                     <div class="flex items-center gap-6">
                        <div class="w-14 h-14 bg-gradient-to-br from-amani-primary to-blue-600 text-white rounded-xl flex items-center justify-center shadow-2xl shadow-amani-primary/20">
                           <LayoutDashboard class="w-7 h-7" />
                        </div>
                        <div>
                           <h2 class="text-4xl font-black font-poppins uppercase tracking-tighter text-amani-primary dark:text-white leading-none">
                              Modules de <span class="text-amani-accent">Collecte</span>
                           </h2>
                           <p class="text-[10px] text-slate-400 uppercase font-black tracking-[0.4em] mt-3 flex items-center gap-2">
                              <span class="w-2 h-2 bg-amani-accent rounded-full animate-pulse"></span>
                              Gestion des données marketing
                           </p>
                        </div>
                     </div>

                     <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <router-link v-for="card in navCards" :key="card.to" :to="card.to"
                           class="bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl overflow-hidden group hover:scale-[1.02] active:scale-[0.98] transition-all duration-300">
                           <div class="p-6">
                              <div class="w-12 h-12 rounded-xl flex items-center justify-center mb-4" :class="card.bgClass">
                                 <component :is="card.icon" class="w-6 h-6" :class="card.iconClass" />
                              </div>
                              <h3 class="text-[11px] font-black uppercase tracking-wider text-slate-800 dark:text-white">{{ card.title }}</h3>
                              <p class="text-[8px] text-slate-400 font-bold mt-1.5 leading-relaxed">{{ card.description }}</p>
                           </div>
                           <div class="px-6 py-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-800/20 flex items-center gap-2 group-hover:bg-amani-primary/5 transition-colors">
                              <span class="text-[7px] font-black uppercase text-amani-primary tracking-wider">Accéder</span>
                              <ArrowRight class="w-3 h-3 text-amani-primary group-hover:translate-x-1 transition-transform" />
                           </div>
                        </router-link>
                     </div>
                  </section>
               </div>
            </div>
         </main>
      </div>
   </AdminLayout>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import AdminLayout from "@/components/layout/AdminLayout.vue"
import { useSimmStore } from '@/composables/useSimmStore'
import {
   Database, Clock, LayoutDashboard, ArrowRight,
   Building2, Layers, Box, TableProperties, PackageSearch
} from 'lucide-vue-next'

defineOptions({ name: 'IntelligenceCollecteDashboard' })

const store = useSimmStore()

const currentDate = computed(() =>
   new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
)

const stats = computed(() => [
   { label: 'Entreprises', value: store.entreprises.value.length, icon: Building2, bgClass: 'bg-amani-primary/10', iconClass: 'text-amani-primary' },
   { label: "Domaines d'Activité", value: store.domaines.value.length, icon: Layers, bgClass: 'bg-indigo-500/10', iconClass: 'text-indigo-500' },
   { label: 'Produits', value: store.produits.value.length, icon: Box, bgClass: 'bg-orange-500/10', iconClass: 'text-orange-500' },
   { label: 'Invariables', value: store.invariables.value.length, icon: TableProperties, bgClass: 'bg-amber-500/10', iconClass: 'text-amber-500' },
   { label: 'Univers Concurrentiel', value: store.universConcurrentiel.value.length, icon: PackageSearch, bgClass: 'bg-violet-500/10', iconClass: 'text-violet-500' },
])

interface NavCard { to: string; title: string; description: string; icon: unknown; bgClass: string; iconClass: string }
const navCards: NavCard[] = [
   { to: '/Simm/collecte/entreprises', title: 'Liste des Entreprises', description: 'Créer, modifier, gérer l\'immobilier, lier des domaines et les invariables', icon: Building2, bgClass: 'bg-amani-primary/10', iconClass: 'text-amani-primary' },
   { to: '/Simm/collecte/domaines', title: "Liste des Domaines d'Activité", description: 'Créer, modifier, lier des entreprises, insérer des produits et les invariables', icon: Layers, bgClass: 'bg-indigo-500/10', iconClass: 'text-indigo-500' },
   { to: '/Simm/collecte/produits', title: 'Liste des Produits', description: 'Créer, modifier, lier un domaine et les invariables', icon: Box, bgClass: 'bg-orange-500/10', iconClass: 'text-orange-500' },
   { to: '/Simm/collecte/univers', title: 'Univers Concurrentiel', description: 'Créer, segmenter, gérer les UCR et les invariables', icon: PackageSearch, bgClass: 'bg-violet-500/10', iconClass: 'text-violet-500' },
]
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 6px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.1); border-radius: 3px; }
.dark .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); }
</style>
