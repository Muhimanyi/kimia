<template>
   <AdminLayout shadow-2xl>
      <div
         class="h-screen w-full font-sans bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col overflow-hidden  font-bold animate-in fade-in duration-700">

         <!-- Header: Operational Target Hub -->
         <header
            class="h-28 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-12 z-20 shrink-0 shadow-sm">
            <div class="flex items-center gap-6">
               <div
                  class="w-14 h-14 bg-indigo-600/10 rounded-xl flex items-center justify-center border border-indigo-600/30">
                  <Target class="w-7 h-7 text-indigo-600" />
               </div>
               <div>
                  <div class="flex items-center gap-3 mb-1">
                     <span
                        class="px-3 py-1 bg-indigo-600/10 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-xl text-[8px] font-black uppercase  border border-indigo-600/20 dark:border-indigo-400/20">Protocole
                        Targeting</span>
                     <span
                        class="text-[9px] text-slate-500 dark:text-slate-400 font-black uppercase tracking-widest ">Sélection
                        des
                        Segments Prioritaires</span>
                  </div>
                  <h1
                     class="text-4xl font-black uppercase tracking-tighter  leading-none text-slate-900 dark:text-white">
                     Ciblage <span class="text-indigo-600 dark:text-indigo-400">Opérationnel</span>
                  </h1>
               </div>
            </div>

            <nav class="flex gap-4">
               <router-link to="/Segmentation"
                  class="px-6 py-4 bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-xl text-[9px] uppercase font-black  transition-all flex items-center gap-3 border border-transparent shadow-inner">
                  <ArrowLeft class="w-4 h-4" /> Retour Segmentation
               </router-link>
               <router-link to="/Positionement"
                  class="px-8 py-4 bg-slate-900 dark:bg-indigo-600 text-white rounded-xl text-[10px] uppercase font-black  transition-all flex items-center gap-4 shadow-2xl hover:scale-105 active:scale-95">
                  Positionnement Lab
                  <ChevronRight class="w-5 h-5" />
               </router-link>
            </nav>
         </header>

         <!-- Main Workspace -->
         <main class="flex-1 overflow-y-auto p-6 bg-slate-50 dark:bg-slate-950 custom-scrollbar relative">
            <div
               class="absolute top-0 right-0 w-1/2 h-1/2 bg-indigo-600/5 blur-[120px] rounded-full pointer-events-none">
            </div>

            <div class="max-w-7xl mx-auto space-y-10">

               <!-- Summary Matrix Stats -->
               <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div
                     class="md:col-span-2 bg-slate-900 rounded-xl p-6 text-white shadow-2xl relative overflow-hidden group">
                     <div
                        class="absolute inset-0 bg-gradient-to-br from-indigo-600/20 to-transparent pointer-events-none">
                     </div>
                     <div class="relative z-10 flex items-end justify-between">
                        <div>
                           <p class="text-[9px] font-black text-indigo-400 uppercase mb-2 tracking-[0.3em]">Volume de
                              Marché Ciblé</p>
                           <p class="text-6xl font-black  tracking-tighter tabular-nums leading-none">{{
                              formatNumber(totalVolume) }}</p>
                           <p class="text-[9px] text-white/30 font-black uppercase mt-4 tracking-widest">Habitants
                              Hautement Qualifiés</p>
                        </div>
                        <Users class="w-16 h-16 text-white/10" />
                     </div>
                  </div>

                  <div
                     class="bg-white/40 dark:bg-slate-900/40 backdrop-blur-md rounded-xl p-6 border border-white dark:border-white/5 shadow-xl flex flex-col justify-between transition-all hover:bg-white dark:hover:bg-slate-800 focus-within:ring-2 focus-within:ring-indigo-500">
                     <div class="flex justify-between items-start">
                        <p class="text-[9px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                           Segments Actifs</p>
                        <div
                           class="w-8 h-8 bg-indigo-600/10 dark:bg-indigo-500/10 rounded-xl flex items-center justify-center border border-indigo-600/20 dark:border-indigo-400/20">
                           <LayoutGrid class="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                        </div>
                     </div>
                     <p
                        class="text-4xl font-black  tracking-tighter text-slate-900 dark:text-white tabular-nums leading-none mt-4">
                        {{ potentialTargets.length }}</p>
                     <div class="w-full h-1 bg-slate-100 dark:bg-white/10 rounded-full overflow-hidden mt-4">
                        <div class="h-full bg-indigo-500" :style="{ width: (potentialTargets.length * 10) + '%' }">
                        </div>
                     </div>
                  </div>

                  <div
                     class="bg-white/40 dark:bg-slate-900/40 backdrop-blur-md rounded-xl p-6 border border-white dark:border-white/5 shadow-xl flex flex-col justify-between transition-all hover:bg-white dark:hover:bg-slate-800 focus-within:ring-2 focus-within:ring-emerald-500">
                     <div class="flex justify-between items-start">
                        <p class="text-[9px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                           Score de Priorité</p>
                        <div
                           class="w-8 h-8 bg-emerald-600/10 dark:bg-emerald-500/10 rounded-xl flex items-center justify-center border border-emerald-600/20 dark:border-emerald-400/20">
                           <Zap class="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        </div>
                     </div>
                     <p
                        class="text-4xl font-black  tracking-tighter text-emerald-600 dark:text-emerald-400 tabular-nums leading-none mt-4">
                        {{ Math.min(potentialTargets.length * 25, 100) }}%</p>
                     <p class="text-[8px] text-slate-500 dark:text-slate-400 font-bold uppercase mt-4 tracking-widest ">
                        Optimisation Stratégique</p>
                  </div>
               </div>

               <!-- Selection Registry -->
               <div
                  class="bg-white/40 dark:bg-slate-900/40 backdrop-blur-md rounded-xl p-6 border border-white dark:border-white/5 shadow-[0_30px_60px_rgba(0,0,0,0.05)] relative overflow-hidden">
                  <div class="flex justify-between items-center mb-10 px-4">
                     <div class="flex items-center gap-4">
                        <div
                           class="w-12 h-12 bg-slate-900 dark:bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                           <List class="w-6 h-6 text-white" />
                        </div>
                        <div>
                           <h2
                              class="text-2xl font-black uppercase  tracking-tighter leading-none text-slate-900 dark:text-white">
                              Registre des <span class="text-indigo-600 dark:text-indigo-400">Cibles</span></h2>
                           <p
                              class="text-[9px] text-slate-500 dark:text-slate-400 uppercase font-black tracking-widest mt-2 ">
                              Validation & Monitoring des Segments</p>
                        </div>
                     </div>
                     <div class="flex gap-3">
                        <div
                           class="px-4 py-2 bg-slate-100 dark:bg-slate-800/50 rounded-xl text-[9px] font-black uppercase  text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-white/5 shadow-sm">
                           Auto-Save Active</div>
                     </div>
                  </div>

                  <div v-if="potentialTargets.length > 0" class="overflow-x-auto custom-scrollbar-dark pb-6">
                     <table class="w-full text-left">
                        <thead>
                           <tr
                              class="text-[10px] font-black uppercase text-slate-500 dark:text-slate-400  border-b border-slate-100 dark:border-white/5">
                              <th class="py-6 px-6">Identifiant Segment</th>
                              <th class="py-6 px-6 font-black">Axe Stratégique</th>
                              <th class="py-6 px-6 text-right">Potentiel (Hab.)</th>
                              <th class="py-6 px-6 text-right">Ratio Flux</th>
                              <th class="py-6 px-6 text-center">Actions</th>
                           </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-50 dark:divide-white/5">
                           <tr v-for="target in potentialTargets" :key="target.id"
                              class="group hover:bg-indigo-50/30 dark:hover:bg-indigo-900/10 transition-all">
                              <td class="py-10 px-6">
                                 <div class="flex items-center gap-5">
                                    <div
                                       class="w-12 h-12 rounded-xl bg-slate-900 dark:bg-indigo-600 flex items-center justify-center text-white text-xs font-black  shadow-lg group-hover:scale-110 transition-transform">
                                       {{ target.name.substring(0, 2).toUpperCase() }}
                                    </div>
                                    <div>
                                       <span
                                          class="text-base font-black text-slate-900 dark:text-white uppercase  tracking-tight">{{
                                             target.name }}</span>
                                       <p
                                          class="text-[8px] text-slate-500 dark:text-slate-500 font-bold uppercase mt-1 tracking-widest">
                                          UID: {{ target.id }}</p>
                                    </div>
                                 </div>
                              </td>
                              <td class="py-10 px-6">
                                 <span
                                    class="px-4 py-2 bg-slate-100 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 text-[10px] font-black uppercase rounded-xl border border-slate-200 dark:border-white/5 ">
                                    {{ target.category }}
                                 </span>
                              </td>
                              <td class="py-10 px-6 text-right">
                                 <span class="text-lg font-black text-indigo-600 dark:text-indigo-400 tabular-nums ">{{
                                    formatNumber(target.volume) }}</span>
                              </td>
                              <td class="py-10 px-6 text-right">
                                 <span
                                    class="text-[11px] font-black text-slate-500 dark:text-slate-500 tabular-nums uppercase">{{
                                       (target.ratio * 100).toFixed(2) }}% flux</span>
                              </td>
                              <td class="py-10 px-6 text-center">
                                 <button @click="removePotentialTarget(target.id)"
                                    class="w-10 h-10 flex items-center justify-center bg-red-100 dark:bg-red-900/20 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all active:scale-90 shadow-sm border border-red-500/10">
                                    <Trash2 class="w-4 h-4" />
                                 </button>
                              </td>
                           </tr>
                        </tbody>
                     </table>
                  </div>

                  <div v-else
                     class="py-32 flex flex-col items-center justify-center text-center space-y-8 animate-in zoom-in duration-500">
                     <div
                        class="w-32 h-32 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-white/5 flex items-center justify-center text-slate-200 shadow-inner">
                        <Search class="w-16 h-16 opacity-20" />
                     </div>
                     <div class="space-y-3">
                        <h4 class="text-3xl font-black text-slate-900 dark:text-white uppercase  tracking-tighter">
                           Néant Stratégique</h4>
                        <p
                           class="text-xs text-slate-500 dark:text-slate-400 font-bold max-w-sm mx-auto uppercase tracking-widest leading-relaxed">
                           Aucun segment n'a encore été extrait de la matrice de segmentation. Veuillez initialiser vos
                           cibles prioritaires.
                        </p>
                     </div>
                     <router-link to="/Segmentation"
                        class="px-10 py-5 bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase  tracking-widest hover:bg-slate-900 transition-all shadow-2xl shadow-indigo-500/20 active:scale-95 flex items-center gap-4">
                        Injecter des Données
                        <Play class="w-4 h-4" />
                     </router-link>
                  </div>
               </div>

            </div>
         </main>
      </div>
   </AdminLayout>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { Target, ChevronRight, List, Trash2, Search, ArrowLeft, Users, LayoutGrid, Zap, Play } from 'lucide-vue-next';
import AdminLayout from "@/components/layout/AdminLayout.vue";
import { useStrategyStore } from '@/composables/useStrategyStore';

const { potentialTargets, removePotentialTarget } = useStrategyStore();

const totalVolume = computed(() => {
   return potentialTargets.value.reduce((acc, target) => acc + target.volume, 0);
});

const formatNumber = (num: number) => Math.round(num).toLocaleString('fr-FR');
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
   width: 6px;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
   background: rgba(0, 0, 0, 0.1);
   border-radius: 10px;
}

.custom-scrollbar-dark::-webkit-scrollbar-thumb {
   background: rgba(255, 255, 255, 0.05);
   border-radius: 10px;
}
</style>
