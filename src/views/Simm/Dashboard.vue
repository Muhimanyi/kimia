<template>
   <AdminLayout>
      <div class="h-screen w-full bg-slate-50 dark:bg-slate-950 flex flex-col overflow-hidden font-inter transition-colors duration-500">
         <header class="h-32 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-b border-white dark:border-slate-800 flex items-center justify-between px-8 shrink-0 z-20 shadow-xl relative">
            <div class="absolute inset-0 bg-gradient-to-r from-amani-primary/5 to-transparent pointer-events-none"></div>
            <div class="flex items-center gap-6 relative z-10">
               <div class="w-16 h-16 bg-gradient-to-br from-amani-primary to-blue-600 rounded-xl flex items-center justify-center shadow-2xl shadow-amani-primary/20 transform -rotate-3">
                  <BrainCircuit class="w-8 h-8 text-white" />
               </div>
               <div>
                  <div class="flex items-center gap-3 mb-2">
                     <span class="px-3 py-1 bg-amani-primary/10 text-amani-primary rounded-xl text-[9px] font-black uppercase border border-amani-primary/20">SIMM v1.0</span>
                     <span class="text-[9px] text-slate-400 font-black uppercase tracking-[0.2em]">Système d'Intelligence et de Management Marketing</span>
                  </div>
                  <h1 class="text-3xl font-black font-poppins uppercase tracking-tighter leading-none text-amani-primary dark:text-white">
                     Tableau de <span class="text-amani-accent">Bord</span>
                  </h1>
               </div>
            </div>
            <div class="flex items-center gap-4 relative z-10">
               <span class="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-xl text-[8px] font-black uppercase border border-slate-200 dark:border-slate-700">
                  <Clock class="w-3 h-3 inline-block mr-1 -mt-0.5" />
                  {{ currentDate }}
               </span>
            </div>
         </header>

         <main class="flex-1 overflow-y-auto custom-scrollbar relative">
            <div class="absolute top-0 right-0 w-1/3 h-1/3 bg-amani-primary/5 blur-[120px] rounded-xl pointer-events-none"></div>
            <div class="absolute bottom-0 left-0 w-1/4 h-1/4 bg-amani-accent/5 blur-[100px] rounded-xl pointer-events-none"></div>
            <div class="p-8">
               <div class="max-w-[1600px] mx-auto space-y-8 pb-20">

                  <!-- Stats Cards -->
                  <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-in fade-in slide-in-from-bottom-8 duration-700">
                     <div v-for="stat in stats" :key="stat.label"
                        class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl p-6 flex items-center gap-5 group hover:scale-[1.02] transition-all duration-300">
                        <div class="w-14 h-14 rounded-xl flex items-center justify-center shrink-0"
                           :class="stat.bgClass">
                           <component :is="stat.icon" class="w-7 h-7" :class="stat.iconClass" />
                        </div>
                        <div>
                           <span class="text-3xl font-black font-poppins text-slate-800 dark:text-white leading-none">{{ stat.value }}</span>
                           <p class="text-[9px] font-black uppercase text-slate-400 tracking-wider mt-1.5">{{ stat.label }}</p>
                        </div>
                     </div>
                  </section>

                  <!-- Module Navigation Grid -->
                  <section class="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150">
                     <div class="flex items-center gap-6">
                        <div class="w-14 h-14 bg-gradient-to-br from-amani-primary to-blue-600 text-white rounded-xl flex items-center justify-center shadow-2xl shadow-amani-primary/20">
                           <LayoutDashboard class="w-7 h-7" />
                        </div>
                        <div>
                           <h2 class="text-4xl font-black font-poppins uppercase tracking-tighter text-amani-primary dark:text-white leading-none">
                              Modules <span class="text-amani-accent">SIMM</span>
                           </h2>
                           <p class="text-[10px] text-slate-400 uppercase font-black tracking-[0.4em] mt-3 flex items-center gap-2">
                              <span class="w-2 h-2 bg-amani-accent rounded-full animate-pulse"></span>
                              Accès Rapide aux Modules Marketing
                           </p>
                        </div>
                     </div>

                     <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <router-link v-for="card in navCards" :key="card.to" :to="card.to"
                           class="bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl overflow-hidden group hover:scale-[1.02] active:scale-[0.98] transition-all duration-300">
                           <div class="p-6">
                              <div class="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                                 :class="card.bgClass">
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
   BrainCircuit, LayoutDashboard, ArrowRight, Clock,
   FileText, ClipboardCheck, Database, Building,
   SlidersHorizontal, Layers, Building2, Tags,
   Receipt, Megaphone, TrendingUp, Box, TableProperties, PieChart
} from 'lucide-vue-next'

defineOptions({ name: 'SimmDashboard' })

const store = useSimmStore()

const currentDate = computed(() =>
   new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
)

const invariableCount = computed(() => store.invariables.value.length)
const questionnaireCount = computed(() => store.questionnaires.value.length)
const reponseCount = computed(() => store.reponses.value.length)
const entiteCount = computed(() =>
   store.segments.value.length +
   store.universReferences.value.length +
   store.immobilier.value.length +
   store.positionnements.value.length +
   store.communications.value.length +
   store.coutsDirects.value.length +
   store.disponibilites.value.length +
   store.prix.value.length
)

const stats = computed(() => [
   {
      label: "Nombre d'Invariables",
      value: invariableCount.value,
      icon: FileText,
      bgClass: 'bg-indigo-500/10',
      iconClass: 'text-indigo-500',
   },
   {
      label: 'Questionnaires',
      value: questionnaireCount.value,
      icon: ClipboardCheck,
      bgClass: 'bg-emerald-500/10',
      iconClass: 'text-emerald-500',
   },
   {
      label: 'Réponses Collectées',
      value: reponseCount.value,
      icon: Database,
      bgClass: 'bg-amber-500/10',
      iconClass: 'text-amber-500',
   },
   {
      label: 'Entités Enregistrées',
      value: entiteCount.value,
      icon: Building,
      bgClass: 'bg-rose-500/10',
      iconClass: 'text-rose-500',
   },
])

interface NavCard {
   to: string
   title: string
   description: string
   icon: unknown
   bgClass: string
   iconClass: string
}

const navCards: NavCard[] = [
   {
      to: '/Simm/IntelligenceCollecte',
      title: 'Intelligence - Collecte',
      description: 'Gérer les entreprises, domaines, produits et leurs invariables en un seul endroit',
      icon: TableProperties,
      bgClass: 'bg-rose-500/10',
      iconClass: 'text-rose-500',
   },
   {
      to: '/Simm/Invariables',
      title: 'Invariables SIMM',
      description: 'Gérer les invariables de cotation et les variables de base du marché',
      icon: SlidersHorizontal,
      bgClass: 'bg-violet-500/10',
      iconClass: 'text-violet-500',
   },
   {
      to: '/Simm/Questionnaires',
      title: 'Questionnaires & Collecte',
      description: 'Créer des questionnaires, collecter des réponses et arranger les données',
      icon: ClipboardCheck,
      bgClass: 'bg-emerald-500/10',
      iconClass: 'text-emerald-500',
   },
   {
      to: '/Simm/Immobilier',
      title: 'Parc Immobilier',
      description: 'Suivre et gérer le patrimoine immobilier des entités',
      icon: Building2,
      bgClass: 'bg-cyan-500/10',
      iconClass: 'text-cyan-500',
   },
   {
      to: '/Simm/Produits',
      title: 'Produits & Coûts',
      description: 'Gérer la disponibilité, les prix et les coûts directs des produits',
      icon: Tags,
      bgClass: 'bg-orange-500/10',
      iconClass: 'text-orange-500',
   },
   {
      to: '/Simm/Communication',
      title: 'Communication & Investissements',
      description: 'Gérer les communications et suivre les investissements marketing',
       icon: Megaphone,
       bgClass: 'bg-indigo-500/10',
       iconClass: 'text-indigo-500',
    },
    {
       to: '/Segmentation',
       title: 'Segmentations',
       description: 'Créer, gérer et analyser plusieurs segmentations de marché',
       icon: PieChart,
       bgClass: 'bg-indigo-500/10',
       iconClass: 'text-indigo-500',
    },
]
</script>
