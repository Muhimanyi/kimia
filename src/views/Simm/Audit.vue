<template>
   <AdminLayout>
      <div class="h-screen w-full bg-slate-50 dark:bg-slate-950 flex flex-col overflow-hidden font-inter transition-colors duration-500">
         <!-- Premium Header -->
         <header class="h-32 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-b border-white dark:border-slate-800 flex items-center justify-between px-8 shrink-0 z-20 shadow-xl relative">
            <div class="absolute inset-0 bg-gradient-to-r from-amani-primary/5 to-transparent pointer-events-none"></div>
            <div class="flex items-center gap-6 relative z-10">
               <div class="w-16 h-16 bg-amani-primary rounded-xl flex items-center justify-center shadow-2xl shadow-amani-primary/20 transform rotate-3">
                  <ClipboardCheck class="w-8 h-8 text-white" />
               </div>
               <div>
                  <div class="flex items-center gap-3 mb-2">
                     <span class="px-3 py-1 bg-amani-primary/10 text-amani-primary rounded-xl text-[9px] font-black uppercase border border-amani-primary/20">Protocol Audit v5.0</span>
                     <span class="text-[9px] text-slate-400 font-black uppercase tracking-[0.2em]">Analyse Multidimensionnelle</span>
                  </div>
                  <h1 class="text-3xl font-black font-poppins uppercase tracking-tighter leading-none text-amani-primary dark:text-white">
                     Audit <span class="text-amani-accent">Stratégique</span>
                  </h1>
               </div>
            </div>
            <div class="flex items-center gap-4 relative z-10">
               <span v-if="currentStudyId" class="px-3 py-1.5 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-xl text-[8px] font-black uppercase border border-emerald-200 dark:border-emerald-800">
                  <Clock class="w-3 h-3 inline-block mr-1 -mt-0.5" />
                  {{ currentStudyDate }}
               </span>
               <div class="flex gap-2">
                  <button @click="showSaved = !showSaved"
                     class="px-5 py-3 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl text-[10px] font-black uppercase hover:bg-slate-50 dark:hover:bg-slate-700 transition-all flex items-center gap-2 border border-slate-200 dark:border-slate-700 shadow-lg">
                     <Archive class="w-4 h-4" />
                     Études ({{ savedStudies.length }})
                  </button>
                  <button @click="onSave"
                     class="px-6 py-3 bg-amani-primary text-white rounded-xl text-[10px] font-black uppercase shadow-2xl shadow-amani-primary/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-2">
                     <Save class="w-4 h-4" />
                     Enregistrer
                  </button>
               </div>
            </div>
         </header>

         <!-- Main Surface -->
         <main class="flex-1 overflow-y-auto custom-scrollbar relative">
            <div class="absolute top-0 right-0 w-1/3 h-1/3 bg-amani-primary/5 blur-[120px] rounded-xl pointer-events-none"></div>
            <div class="absolute bottom-0 left-0 w-1/4 h-1/4 bg-amani-accent/5 blur-[100px] rounded-xl pointer-events-none"></div>
            <div class="p-8">
               <div class="max-w-[1600px] mx-auto space-y-8 pb-20">

                   <!-- ======================= SELECTION PRODUIT / DOMAINE ======================= -->
                  <section class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl p-6 space-y-5">
                     <!-- Produits -->
                     <div>
                        <div class="flex items-center gap-2 mb-3">
                           <div class="w-7 h-7 bg-amber-500/10 rounded-lg flex items-center justify-center">
                              <Package class="w-4 h-4 text-amber-500" />
                           </div>
                           <span class="text-[9px] font-black uppercase text-slate-400 tracking-wider">Produits</span>
                        </div>
                        <div class="flex flex-wrap gap-2">
                           <button v-for="p in productPresets" :key="p" @click="selectDomain(p)"
                              :class="domainSelected === p
                                 ? 'bg-amani-primary text-white shadow-md shadow-amani-primary/20 ring-2 ring-amani-primary/30'
                                 : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'"
                              class="px-4 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all flex items-center gap-2">
                              <Box class="w-3.5 h-3.5" /> {{ p }}
                           </button>
                        </div>
                     </div>
                     <!-- Domaines d'Activité -->
                     <div>
                        <div class="flex items-center gap-2 mb-3">
                           <div class="w-7 h-7 bg-indigo-500/10 rounded-lg flex items-center justify-center">
                              <Target class="w-4 h-4 text-indigo-500" />
                           </div>
                           <span class="text-[9px] font-black uppercase text-slate-400 tracking-wider">Domaines d'Activité</span>
                        </div>
                        <div class="flex flex-wrap gap-2">
                           <button v-for="d in domainPresets" :key="d" @click="selectDomain(d)"
                              :class="domainSelected === d
                                 ? 'bg-amani-primary text-white shadow-md shadow-amani-primary/20 ring-2 ring-amani-primary/30'
                                 : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'"
                              class="px-4 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all flex items-center gap-2">
                              <Layers class="w-3.5 h-3.5" /> {{ d }}
                           </button>
                        </div>
                     </div>
                  </section>

                  <!-- ======================= SAVED STUDIES LIST ======================= -->
                  <transition name="slide">
                     <section v-if="showSaved && savedStudies.length"
                        class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl overflow-hidden">
                        <div class="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
                           <div class="flex items-center gap-3">
                              <Archive class="w-5 h-5 text-amani-primary" />
                              <span class="text-[10px] font-black uppercase text-slate-600 dark:text-slate-300">Études Sauvegardées</span>
                              <span class="text-[8px] font-bold text-slate-400">({{ savedStudies.length }})</span>
                           </div>
                           <button @click="showSaved = false" class="p-1 text-slate-400 hover:text-slate-600 transition-colors">
                              <XIcon class="w-4 h-4" />
                           </button>
                        </div>
                        <div class="divide-y divide-slate-100 dark:divide-slate-800 max-h-[300px] overflow-y-auto custom-scrollbar">
                           <button v-for="study in savedStudies" :key="study.id" @click="loadStudy(study.id)"
                              class="w-full text-left px-6 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-all flex items-center justify-between gap-4 group">
                              <div class="flex items-center gap-4 min-w-0">
                                 <div class="w-10 h-10 rounded-xl bg-amani-accent/10 flex items-center justify-center shrink-0">
                                    <FileText class="w-5 h-5 text-amani-accent" />
                                 </div>
                                 <div class="min-w-0">
                                    <span class="text-[11px] font-black text-slate-800 dark:text-white uppercase block truncate">{{ study.domain }}</span>
                                    <span class="text-[8px] text-slate-400 font-bold">{{ formatDate(study.date) }} • {{ countItems(study) }} éléments</span>
                                 </div>
                              </div>
                              <div class="flex items-center gap-2 shrink-0 opacity-0 group-hover:opacity-100 transition-all">
                                 <button @click.stop="deleteStudy(study.id)"
                                    class="p-1.5 text-slate-400 hover:text-red-500 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-all">
                                    <Trash2 class="w-3.5 h-3.5" />
                                 </button>
                              </div>
                           </button>
                        </div>
                     </section>
                  </transition>

                   <!-- ======================= MACRO-ENVIRONNEMENT (PESTEL) ======================= -->
                  <section class="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
                     <div class="flex items-center gap-6">
                        <div class="w-14 h-14 bg-amani-primary text-white rounded-xl flex items-center justify-center shadow-2xl shadow-amani-primary/20">
                           <Globe class="w-7 h-7" />
                        </div>
                        <div>
                           <h2 class="text-4xl font-black font-poppins uppercase tracking-tighter text-amani-primary dark:text-white leading-none">
                              Macro <span class="text-amani-accent">Environnement</span>
                           </h2>
                           <p class="text-[10px] text-slate-400 uppercase font-black tracking-[0.4em] mt-3 flex items-center gap-2">
                              <span class="w-2 h-2 bg-amani-accent rounded-full animate-pulse"></span>
                              Analyse PESTEL — Facteurs Externes
                           </p>
                        </div>
                     </div>

                     <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div v-for="(cat, catKey) in pestelCategories" :key="catKey"
                           class="bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl overflow-hidden">

                           <div class="flex items-center gap-3 px-5 py-4 border-b border-slate-100 dark:border-slate-800"
                              :style="{ background: cat.color + '12' }">
                              <component :is="cat.icon" class="w-5 h-5" :style="{ color: cat.color }" />
                              <span class="text-[10px] font-black uppercase tracking-widest" :style="{ color: cat.color }">{{ cat.label }}</span>
                              <span class="ml-auto text-[9px] font-bold text-slate-400">{{ macroEnvironnement[catKey]?.length || 0 }}</span>
                           </div>

                           <div class="p-4 space-y-2 max-h-[280px] overflow-y-auto custom-scrollbar">
                              <div v-for="(item, idx) in macroEnvironnement[catKey]" :key="item.id"
                                 class="group/item flex items-start gap-2 p-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-all">
                                 <div class="flex-1 min-w-0">
                                    <div class="flex items-center gap-2">
                                       <span class="text-[10px] font-black uppercase text-slate-800 dark:text-white truncate">{{ item.name }}</span>
                                       <span class="px-1.5 py-0.5 rounded text-[7px] font-bold uppercase shrink-0"
                                          :class="item.impact === 'positif' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : item.impact === 'negatif' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'">
                                          {{ item.impact === 'positif' ? '+' : item.impact === 'negatif' ? '-' : '~' }}
                                       </span>
                                    </div>
                                    <p class="text-[8px] text-slate-400 mt-0.5">{{ item.description }}</p>
                                 </div>
                                 <button @click="removePestelItem(catKey, idx)" class="p-1 text-slate-300 hover:text-red-500 opacity-0 group-hover/item:opacity-100 transition-all shrink-0">
                                    <Trash2 class="w-3 h-3" />
                                 </button>
                              </div>
                           </div>

                           <div class="px-4 py-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-800/20 space-y-2">
                              <div class="flex items-center gap-2">
                                 <input v-model="pestelNewName[catKey]" placeholder="Nouveau facteur"
                                    class="flex-1 h-8 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 text-[8px] font-bold uppercase outline-none focus:ring-1 focus:ring-indigo-500/30 placeholder:text-slate-300 dark:placeholder:text-slate-600"
                                    @keyup.enter="addPestelItem(catKey)" />
                                 <select v-model="pestelNewImpact[catKey]"
                                    class="h-8 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2 text-[7px] font-bold uppercase outline-none appearance-none">
                                    <option value="positif">+</option>
                                    <option value="negatif">-</option>
                                    <option value="neutre">~</option>
                                 </select>
                              </div>
                              <div class="flex items-center gap-2">
                                 <input v-model="pestelNewDesc[catKey]" placeholder="Description (optionnelle)"
                                    class="flex-1 h-8 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 text-[7px] outline-none focus:ring-1 focus:ring-indigo-500/30 placeholder:text-slate-300 dark:placeholder:text-slate-600" />
                                 <button @click="addPestelItem(catKey)"
                                    class="h-8 px-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all flex items-center gap-1 shrink-0">
                                    <PlusIcon class="w-3 h-3" />
                                 </button>
                              </div>
                           </div>
                        </div>
                     </div>
                  </section>

                   <!-- ======================= MICRO-ENVIRONNEMENT (SWOT + PORTER) ======================= -->
                  <section class="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150">
                     <div class="flex items-center justify-between">
                        <div class="flex items-center gap-6">
                           <div class="w-14 h-14 bg-amani-accent text-white rounded-xl flex items-center justify-center shadow-2xl shadow-amani-accent/20">
                              <Users class="w-7 h-7" />
                           </div>
                           <div>
                              <h2 class="text-4xl font-black font-poppins uppercase tracking-tighter text-amani-primary dark:text-white leading-none">
                                 Micro <span class="text-amani-accent">Environnement</span>
                              </h2>
                              <p class="text-[10px] text-slate-400 uppercase font-black tracking-[0.4em] mt-3 flex items-center gap-2">
                                 <span class="w-2 h-2 bg-amani-primary rounded-full animate-pulse"></span>
                                 SWOT & 5 Forces de Porter
                              </p>
                           </div>
                        </div>
                     </div>

                     <!-- Sub-tabs -->
                     <div class="flex gap-2">
                        <button v-for="sub in microSubTabs" :key="sub.key" @click="microActiveTab = sub.key"
                           :class="microActiveTab === sub.key ? 'bg-amani-primary text-white shadow-md' : 'bg-white/70 dark:bg-slate-800/70 text-slate-500 hover:bg-white dark:hover:bg-slate-700'"
                           class="px-5 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all flex items-center gap-2">
                           <component :is="sub.icon" class="w-4 h-4" /> {{ sub.label }}
                        </button>
                     </div>

                     <!-- SWOT -->
                     <div v-if="microActiveTab === 'swot'" class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div v-for="(cat, catKey) in swotCategories" :key="catKey"
                           class="bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl overflow-hidden">
                           <div class="flex items-center gap-3 px-5 py-4 border-b border-slate-100 dark:border-slate-800"
                              :style="{ background: cat.color + '12' }">
                              <component :is="cat.icon" class="w-4 h-4" :style="{ color: cat.color }" />
                              <span class="text-[10px] font-black uppercase tracking-widest" :style="{ color: cat.color }">{{ cat.label }}</span>
                           </div>
                           <div class="p-4 space-y-2 max-h-[220px] overflow-y-auto custom-scrollbar">
                              <div v-for="(item, idx) in swotItems(catKey)" :key="item.id"
                                 class="group/item flex items-start gap-2 p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-all">
                                 <div class="flex-1 min-w-0">
                                    <span class="text-[9px] font-black uppercase text-slate-800 dark:text-white">{{ item.name }}</span>
                                    <p v-if="item.description" class="text-[7px] text-slate-400 mt-0.5">{{ item.description }}</p>
                                 </div>
                                 <button @click="removeSwotItem(catKey, idx)" class="p-1 text-slate-300 hover:text-red-500 opacity-0 group-hover/item:opacity-100 transition-all shrink-0">
                                    <Trash2 class="w-3 h-3" />
                                 </button>
                              </div>
                           </div>
                           <div class="px-4 py-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-800/20 flex items-center gap-2">
                              <input v-model="swotNewName[catKey]" placeholder="Ajouter..."
                                 class="flex-1 h-8 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 text-[8px] font-bold uppercase outline-none focus:ring-1 focus:ring-indigo-500/30 placeholder:text-slate-300"
                                 @keyup.enter="addSwotItem(catKey)" />
                              <button @click="addSwotItem(catKey)" class="h-8 w-8 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all flex items-center justify-center shrink-0">
                                 <PlusIcon class="w-3 h-3" />
                              </button>
                           </div>
                        </div>
                     </div>

                     <!-- PORTER -->
                     <div v-if="microActiveTab === 'porter'" class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div v-for="(cat, catKey) in porterCategories" :key="catKey"
                           class="bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl overflow-hidden">
                           <div class="flex items-center gap-3 px-5 py-4 border-b border-slate-100 dark:border-slate-800"
                              :style="{ background: cat.color + '12' }">
                              <component :is="cat.icon" class="w-4 h-4" :style="{ color: cat.color }" />
                              <span class="text-[10px] font-black uppercase tracking-widest" :style="{ color: cat.color }">{{ cat.label }}</span>
                           </div>
                           <div class="p-4 space-y-2 max-h-[300px] overflow-y-auto custom-scrollbar">
                              <div v-for="(item, idx) in porterItems(catKey)" :key="item.id"
                                 class="group/item p-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-all">
                                 <div class="flex items-start justify-between gap-2">
                                    <div class="flex-1 min-w-0">
                                       <span class="text-[9px] font-black uppercase text-slate-800 dark:text-white">{{ item.name }}</span>
                                       <p v-if="item.description" class="text-[7px] text-slate-400 mt-0.5">{{ item.description }}</p>
                                    </div>
                                    <button @click="removePorterItem(catKey, idx)" class="p-1 text-slate-300 hover:text-red-500 opacity-0 group-hover/item:opacity-100 transition-all shrink-0">
                                       <Trash2 class="w-3 h-3" />
                                    </button>
                                 </div>
                                 <div class="mt-2 flex items-center gap-2">
                                    <span class="text-[7px] font-black text-slate-400 uppercase">Niveau</span>
                                    <div class="flex gap-1">
                                       <div v-for="l in 5" :key="l"
                                          class="w-5 h-1.5 rounded-full transition-all cursor-pointer"
                                          :class="l <= (item.level || 1) ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-700'"
                                          @click="item.level = l"></div>
                                    </div>
                                    <span class="text-[8px] font-black text-indigo-600 ml-auto">{{ item.level }}/5</span>
                                 </div>
                              </div>
                           </div>
                           <div class="px-4 py-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-800/20 space-y-2">
                              <div class="flex items-center gap-2">
                                 <input v-model="porterNewName[catKey]" placeholder="Ajouter..."
                                    class="flex-1 h-8 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 text-[8px] font-bold uppercase outline-none focus:ring-1 focus:ring-indigo-500/30 placeholder:text-slate-300"
                                    @keyup.enter="addPorterItem(catKey)" />
                                 <select v-model="porterNewLevel[catKey]"
                                    class="h-8 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2 text-[8px] font-bold outline-none appearance-none">
                                    <option v-for="l in 5" :key="l" :value="l">{{ l }}</option>
                                 </select>
                                 <button @click="addPorterItem(catKey)" class="h-8 w-8 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all flex items-center justify-center shrink-0">
                                    <PlusIcon class="w-3 h-3" />
                                 </button>
                              </div>
                           </div>
                        </div>
                     </div>
                  </section>
               </div>
            </div>
         </main>

         <!-- Toast notification -->
         <transition name="toast">
            <div v-if="toast.show"
               class="fixed bottom-8 right-8 px-6 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl shadow-2xl text-[10px] font-black uppercase flex items-center gap-3 z-50">
               <CheckCircle class="w-4 h-4" />
               {{ toast.message }}
            </div>
         </transition>
      </div>
   </AdminLayout>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import AdminLayout from "@/components/layout/AdminLayout.vue"
import {
   Globe, Users, Trash2, ClipboardCheck, Plus as PlusIcon, Save,
   Landmark, TrendingUp, Cpu, Leaf, Scale,
   ArrowUp, ArrowDown, TrendingDown, Briefcase, ShoppingCart, DoorOpen, Replace, GitFork,
   Package, Target, Box, Layers, Archive, FileText, Clock, CheckCircle, X as XIcon
} from 'lucide-vue-next'

defineOptions({ name: 'SimmAudit' })
let _idCounter = 0

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface PestelItem { id: string; name: string; description: string; impact: 'positif' | 'negatif' | 'neutre' }
interface SwotItem { id: string; name: string; description: string }
interface PorterItem { id: string; name: string; description: string; level: number }

interface AuditStudy {
   id: string
   domain: string
   date: string
   macroEnvironnement: Record<string, PestelItem[]>
   microEnvironnement: {
      swot: Record<string, SwotItem[]>
      porter: Record<string, PorterItem[]>
   }
}

/* ------------------------------------------------------------------ */
/*  Predefined domains & concrete examples                             */
/* ------------------------------------------------------------------ */

const productPresets = ['Panneaux Solaires', 'Agroalimentaire', 'E-commerce', 'Industrie Automobile', 'Immobilier']
const domainPresets = ['Transport Logistique', 'Énergie', 'Santé & Pharmaceutique', 'Éducation & Formation', 'Fintech & Banque', 'Télécommunications', 'Hôtellerie & Tourisme']

const EXAMPLES: Record<string, {
   pestel: Record<string, PestelItem[]>
   swot: Record<string, SwotItem[]>
   porter: Record<string, PorterItem[]>
}> = {
   default: {
      pestel: {
         politique:     [
            mkPestel('Stabilité gouvernementale', 'Impact des changements politiques sur le secteur', 'neutre'),
            mkPestel('Politiques fiscales', 'Taux d\'imposition et incitations fiscales', 'positif'),
            mkPestel('Réglementations commerciales', 'Barrières tarifaires et accords commerciaux', 'negatif'),
         ],
         economique:    [
            mkPestel('Croissance du PIB', 'Taux de croissance économique du marché cible', 'positif'),
            mkPestel('Inflation', 'Hausse des prix et impact sur le pouvoir d\'achat', 'negatif'),
            mkPestel('Taux de change', 'Fluctuations monétaires affectant les coûts d\'import/export', 'neutre'),
         ],
         socioculturel: [
            mkPestel('Évolution démographique', 'Croissance et vieillissement de la population', 'neutre'),
            mkPestel('Changement des modes de vie', 'Urbanisation et digitalisation des comportements', 'positif'),
            mkPestel('Niveau d\'éducation', 'Qualification de la main-d\'œuvre disponible', 'positif'),
         ],
         technologique: [
            mkPestel('Innovation technologique', 'Rythme d\'adoption des nouvelles technologies', 'positif'),
            mkPestel('Automatisation', 'Potentiel d\'automatisation des processus', 'positif'),
            mkPestel('R&D', 'Investissement en recherche et développement', 'neutre'),
         ],
         environnemental: [
            mkPestel('Changement climatique', 'Risques climatiques et réglementations carbone', 'negatif'),
            mkPestel('Durabilité', 'Exigences croissantes en matière de développement durable', 'positif'),
            mkPestel('Empreinte carbone', 'Coûts liés à la réduction des émissions', 'negatif'),
         ],
         legal:         [
            mkPestel('Droit du travail', 'Flexibilité et coût de la main-d\'œuvre', 'neutre'),
            mkPestel('Protection des consommateurs', 'Réglementations sur la qualité et la sécurité', 'neutre'),
            mkPestel('Propriété intellectuelle', 'Protection des brevets et marques', 'positif'),
         ],
      },
      swot: {
         strengths:     [
            mkSwot('Marque reconnue', 'Notoriété et image de marque solides sur le marché'),
            mkSwot('Équipe expérimentée', 'Savoir-faire technique et expertise métier'),
            mkSwot('Réseau de distribution', 'Couverture géographique étendue et partenaires fiables'),
         ],
         weaknesses:    [
            mkSwot('Dépendance fournisseurs', 'Concentration des achats sur un nombre limité de fournisseurs'),
            mkSwot('Coûts élevés', 'Structure de coûts moins compétitive que la moyenne du marché'),
            mkSwot('Présence digitale faible', 'Site web et stratégie numérique à développer'),
         ],
         opportunities: [
            mkSwot('Nouveaux marchés (Afrique)', 'Demande croissante dans les pays émergents'),
            mkSwot('Tendances vertes', 'Opportunités liées aux produits éco-responsables'),
            mkSwot('Digitalisation', 'Adoption du e-commerce et des outils digitaux'),
         ],
         threats:       [
            mkSwot('Concurrence accrue', 'Arrivée de nouveaux concurrents internationaux'),
            mkSwot('Réglementation stricte', 'Nouvelles normes sectorielles contraignantes'),
            mkSwot('Crise économique', 'Baisse du pouvoir d\'achat des consommateurs'),
         ],
      },
      porter: {
         supplierPower: [
            mkPorter('Concentration des fournisseurs', 'Peu d\'alternatives pour les matières premières clés', 4),
            mkPorter('Coûts de changement', 'Frais élevés pour changer de fournisseur', 3),
         ],
         buyerPower:    [
            mkPorter('Concentration des clients', 'Quelques grands comptes représentent 60% du CA', 3),
            mkPorter('Sensibilité au prix', 'Clients très sensibles aux variations de prix', 4),
         ],
         newEntrants:   [
            mkPorter('Barrières réglementaires', 'Licences et certifications nécessaires à l\'entrée', 2),
            mkPorter('Économies d\'échelle', 'Avantage de coût des acteurs établis', 3),
         ],
         substitution:  [
            mkPorter('Produits alternatifs', 'Solutions de substitution disponibles à moindre coût', 3),
            mkPorter('Innovation technologique', 'Nouvelles technologies rendant le produit obsolète', 2),
         ],
         rivalry:       [
            mkPorter('Nombre de concurrents', 'Marché fragmenté avec plus de 10 concurrents directs', 4),
            mkPorter('Croissance du marché', 'Marché en croissance modérée limitant les parts disponibles', 3),
         ],
      },
   },
}

/* ------------------------------------------------------------------ */
/*  Pre‑populated example studies (seeded in code, not localStorage)    */
/* ------------------------------------------------------------------ */

const SEED_STUDIES: AuditStudy[] = [
   {
      id: 'seed-panneaux',
      domain: 'Panneaux Solaires',
      date: '2025-11-15T10:30:00.000Z',
      macroEnvironnement: {
         politique: [
            { id: 'sp1', name: 'Subventions État', description: 'Crédits d\'impôt pour l\'énergie solaire', impact: 'positif' },
            { id: 'sp2', name: 'Instabilité réglementaire', description: 'Changements fréquents des tarifs de rachat', impact: 'negatif' },
         ],
         economique: [
            { id: 'se1', name: 'Baisse coût panneaux', description: '-80% du coût des modules en 10 ans', impact: 'positif' },
            { id: 'se2', name: 'Taux d\'intérêt', description: 'Impact sur le financement des installations', impact: 'neutre' },
         ],
         socioculturel: [
            { id: 'ss1', name: 'Sensibilité écologique', description: 'Demande croissante pour énergie propre', impact: 'positif' },
         ],
         technologique: [
            { id: 'st1', name: 'Rendement cellules', description: 'Efficacité passe de 18% à 26%', impact: 'positif' },
            { id: 'st2', name: 'Stockage batterie', description: 'Amélioration du stockage domestique', impact: 'positif' },
         ],
         environnemental: [
            { id: 'sen1', name: 'Empreinte carbone', description: 'Fabrication encore énergivore', impact: 'negatif' },
         ],
         legal: [
            { id: 'sl1', name: 'Normes bâtiment', description: 'Obligation solaire sur nouveaux bâtiments', impact: 'positif' },
         ],
      },
      microEnvironnement: {
         swot: {
            strengths: [
               { id: 'ssw1', name: 'Technologie mature', description: 'Panneaux éprouvés avec +25 ans de durée de vie' },
               { id: 'ssw2', name: 'Coûts en baisse', description: 'Prix au watt divisé par 5 en 5 ans' },
            ],
            weaknesses: [
               { id: 'sw1', name: 'Intermittence', description: 'Production dépendante de l\'ensoleillement' },
               { id: 'sw2', name: 'Stockage coûteux', description: 'Batteries encore trop chères pour le résidentiel' },
            ],
            opportunities: [
               { id: 'so1', name: 'Marché Afrique', description: 'Fort potentiel en zones non connectées au réseau' },
               { id: 'so2', name: 'Agrivoltaïsme', description: 'Synergie agriculture + production solaire' },
            ],
            threats: [
               { id: 'sth1', name: 'Concurrence chinoise', description: 'Surcapacité de production et dumping' },
               { id: 'sth2', name: 'Fin des subventions', description: 'Risque de baisse des aides publiques' },
            ],
         },
         porter: {
            supplierPower: [
               { id: 'sps1', name: 'Concentration amont', description: 'Top 4 fabricants = 70% production mondiale', level: 4 },
            ],
            buyerPower: [
               { id: 'spb1', name: 'Grands groupes', description: 'Appels d\'offres géants pour fermes solaires', level: 3 },
            ],
            newEntrants: [
               { id: 'spn1', name: 'Barrière technologique', description: 'Investissement R&D nécessaire pour être compétitif', level: 3 },
            ],
            substitution: [
               { id: 'spsu1', name: 'Éolien', description: 'Alternative renouvelable concurrente', level: 3 },
            ],
            rivalry: [
               { id: 'spr1', name: 'Guerre des prix', description: 'Marge compressée par surcapacité mondiale', level: 5 },
            ],
         },
      },
   },
   {
      id: 'seed-agro',
      domain: 'Agroalimentaire',
      date: '2025-12-01T08:15:00.000Z',
      macroEnvironnement: {
         politique: [
            { id: 'ap1', name: 'PAC', description: 'Politique Agricole Commune et subventions', impact: 'positif' },
            { id: 'ap2', name: 'Accords commerciaux', description: 'ALE avec pays tiers impactant les importations', impact: 'negatif' },
         ],
         economique: [
            { id: 'ae1', name: 'Inflation alimentaire', description: 'Hausse des prix des matières premières', impact: 'negatif' },
            { id: 'ae2', name: 'Pouvoir d\'achat', description: 'Arbitrage des consommateurs vers premiers prix', impact: 'neutre' },
         ],
         socioculturel: [
            { id: 'as1', name: 'Bien-être animal', description: 'Exigence croissante pour produits issus d\'élevages respectueux', impact: 'positif' },
            { id: 'as2', name: 'Bio & Local', description: 'Tendance vers consommation locale et biologique', impact: 'positif' },
         ],
         technologique: [
            { id: 'at1', name: 'Agriculture de précision', description: 'Drones, IoT et IA pour optimisation des rendements', impact: 'positif' },
         ],
         environnemental: [
            { id: 'aen1', name: 'Sécheresse', description: 'Épisodes de sécheresse affectant les récoltes', impact: 'negatif' },
            { id: 'aen2', name: 'Emballages plastique', description: 'Réglementation anti-plastique à usage unique', impact: 'negatif' },
         ],
         legal: [
            { id: 'al1', name: 'Traçabilité', description: 'Obligation de traçabilité complète de la fourche à la fourchette', impact: 'neutre' },
            { id: 'al2', name: 'Étiquetage nutritionnel', description: 'Nutri-Score obligatoire dans l\'UE', impact: 'neutre' },
         ],
      },
      microEnvironnement: {
         swot: {
            strengths: [
               { id: 'asw1', name: 'Filière intégrée', description: 'De la production à la distribution, maîtrise de la chaîne' },
               { id: 'asw2', name: 'Marques fortes', description: 'Portefeuille de marques historiques reconnues' },
            ],
            weaknesses: [
               { id: 'aw1', name: 'Dépendance matières premières', description: 'Cours volatils des céréales et oléagineux' },
            ],
            opportunities: [
               { id: 'ao1', name: 'Protéines végétales', description: 'Marché en forte croissance, alternative à la viande' },
               { id: 'ao2', name: 'Export Afrique', description: 'Demande croissante pour produits transformés' },
            ],
            threats: [
               { id: 'ath1', name: 'MDD distributeurs', description: 'Montée en puissance des marques de distributeur' },
               { id: 'ath2', name: 'Réglementation sucre', description: 'Taxation des boissons sucrées et restrictions publicité' },
            ],
         },
         porter: {
            supplierPower: [
               { id: 'aps1', name: 'Concentration amont agricole', description: 'Coopératives puissantes face aux industriels', level: 3 },
            ],
            buyerPower: [
               { id: 'apb1', name: 'Grande distribution', description: 'Centrales d\'achat pèsent sur les marges', level: 5 },
            ],
            newEntrants: [
               { id: 'apn1', name: 'Frais fixe élevés', description: 'Investissements usines et R&D', level: 3 },
            ],
            substitution: [
               { id: 'apsu1', name: 'Alternatives végétales', description: 'Substitution viande par produits végétaux', level: 4 },
            ],
            rivalry: [
               { id: 'apr1', name: 'Consolidation secteur', description: 'Méga-fusion entre géants mondiaux', level: 4 },
            ],
         },
      },
   },
]

/* ------------------------------------------------------------------ */
/*  State                                                              */
/* ------------------------------------------------------------------ */

const STORAGE_KEY = 'amani_audit_studies'

const domainSelected = ref('')
const currentStudyId = ref<string | null>(null)
const savedStudies = ref<AuditStudy[]>([])
const showSaved = ref(false)
const microActiveTab = ref<'swot' | 'porter'>('swot')

const microSubTabs: { key: 'swot' | 'porter'; label: string; icon: unknown }[] = [
   { key: 'swot',   label: 'SWOT',         icon: ArrowUp },
   { key: 'porter', label: '5 Forces Porter', icon: Briefcase },
]

const toast = reactive({ show: false, message: '', timer: 0 })

const macroEnvironnement = reactive<Record<string, PestelItem[]>>({})
const microEnvironnement = reactive<{ swot: Record<string, SwotItem[]>; porter: Record<string, PorterItem[]> }>({
   swot: {}, porter: {},
})

const pestelNewName = reactive<Record<string, string>>({})
const pestelNewDesc = reactive<Record<string, string>>({})
const pestelNewImpact = reactive<Record<string, string>>({})

const swotNewName = reactive<Record<string, string>>({})

const porterNewName = reactive<Record<string, string>>({})
const porterNewLevel = reactive<Record<string, number>>({})

/* ------------------------------------------------------------------ */
/*  Categories definitions                                             */
/* ------------------------------------------------------------------ */

interface CatDef { label: string; icon: unknown; color: string }

const pestelCategories: Record<string, CatDef> = {
   politique:        { label: 'Politique',       icon: Landmark,    color: '#6366f1' },
   economique:       { label: 'Économique',      icon: TrendingUp,  color: '#10b981' },
   socioculturel:    { label: 'Socioculturel',   icon: Users,       color: '#f59e0b' },
   technologique:    { label: 'Technologique',   icon: Cpu,         color: '#3b82f6' },
   environnemental:  { label: 'Environnemental', icon: Leaf,        color: '#22c55e' },
   legal:            { label: 'Légal',            icon: Scale,       color: '#ef4444' },
}

const swotCategories: Record<string, CatDef> = {
   strengths:     { label: 'Forces',        icon: ArrowUp,        color: '#22c55e' },
   weaknesses:    { label: 'Faiblesses',    icon: ArrowDown,      color: '#ef4444' },
   opportunities: { label: 'Opportunités',  icon: TrendingUp,     color: '#3b82f6' },
   threats:       { label: 'Menaces',       icon: TrendingDown,   color: '#f59e0b' },
}

const porterCategories: Record<string, CatDef> = {
   supplierPower: { label: 'Pouvoir Fournisseurs', icon: ShoppingCart, color: '#8b5cf6' },
   buyerPower:    { label: 'Pouvoir Clients',      icon: Users,        color: '#ec4899' },
   newEntrants:   { label: 'Nouveaux Entrants',    icon: DoorOpen,     color: '#f97316' },
   substitution:  { label: 'Substitution',         icon: Replace,      color: '#14b8a6' },
   rivalry:       { label: 'Rivalité Interne',     icon: GitFork,      color: '#6b7280' },
}

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function uid(prefix: string) {
   return prefix + '-' + Date.now() + '-' + (++_idCounter)
}

function mkPestel(name: string, desc: string, impact: PestelItem['impact']): PestelItem {
   return { id: uid('p'), name, description: desc, impact }
}

function mkSwot(name: string, desc: string): SwotItem {
   return { id: uid('s'), name, description: desc }
}

function mkPorter(name: string, desc: string, level: number): PorterItem {
   return { id: uid('pr'), name, description: desc, level }
}

function initCatKeys() {
   for (const k of Object.keys(pestelCategories)) {
      macroEnvironnement[k] = []
      pestelNewName[k] = ''
      pestelNewDesc[k] = ''
      pestelNewImpact[k] = 'neutre'
   }
   for (const k of Object.keys(swotCategories)) {
      if (!microEnvironnement.swot[k]) microEnvironnement.swot[k] = []
      swotNewName[k] = ''
   }
   for (const k of Object.keys(porterCategories)) {
      if (!microEnvironnement.porter[k]) microEnvironnement.porter[k] = []
      porterNewName[k] = ''
      porterNewLevel[k] = 3
   }
}

function loadExamples() {
   const ex = EXAMPLES.default
   for (const k of Object.keys(pestelCategories)) {
      macroEnvironnement[k] = [...ex.pestel[k] || []]
   }
   for (const k of Object.keys(swotCategories)) {
      microEnvironnement.swot[k] = [...ex.swot[k] || []]
   }
   for (const k of Object.keys(porterCategories)) {
      microEnvironnement.porter[k] = [...ex.porter[k] || []]
   }
}

function resetForm() {
   initCatKeys()
   loadExamples()
   currentStudyId.value = null
}

/* ------------------------------------------------------------------ */
/*  Domain selector                                                    */
/* ------------------------------------------------------------------ */

function selectDomain(name: string) {
   domainSelected.value = name
   currentStudyId.value = null
   resetForm()
}

/* ------------------------------------------------------------------ */
/*  PESTEL CRUD                                                       */
/* ------------------------------------------------------------------ */

function addPestelItem(catKey: string) {
   const name = pestelNewName[catKey]
   if (!name || !name.trim()) return
   if (!macroEnvironnement[catKey]) macroEnvironnement[catKey] = []
   macroEnvironnement[catKey].push({
      id: uid('p'),
      name: name.trim(),
      description: pestelNewDesc[catKey] || '',
      impact: (pestelNewImpact[catKey] as PestelItem['impact']) || 'neutre',
   })
   pestelNewName[catKey] = ''
   pestelNewDesc[catKey] = ''
}

function removePestelItem(catKey: string, idx: number) {
   macroEnvironnement[catKey]?.splice(idx, 1)
}

/* ------------------------------------------------------------------ */
/*  SWOT CRUD                                                         */
/* ------------------------------------------------------------------ */

function swotItems(catKey: string) {
   return microEnvironnement.swot[catKey] || []
}

function addSwotItem(catKey: string) {
   const name = swotNewName[catKey]
   if (!name || !name.trim()) return
   if (!microEnvironnement.swot[catKey]) microEnvironnement.swot[catKey] = []
   microEnvironnement.swot[catKey].push({
      id: uid('s'),
      name: name.trim(),
      description: '',
   })
   swotNewName[catKey] = ''
}

function removeSwotItem(catKey: string, idx: number) {
   microEnvironnement.swot[catKey]?.splice(idx, 1)
}

/* ------------------------------------------------------------------ */
/*  PORTER CRUD                                                       */
/* ------------------------------------------------------------------ */

function porterItems(catKey: string) {
   return microEnvironnement.porter[catKey] || []
}

function addPorterItem(catKey: string) {
   const name = porterNewName[catKey]
   if (!name || !name.trim()) return
   if (!microEnvironnement.porter[catKey]) microEnvironnement.porter[catKey] = []
   microEnvironnement.porter[catKey].push({
      id: uid('pr'),
      name: name.trim(),
      description: '',
      level: porterNewLevel[catKey] || 3,
   })
   porterNewName[catKey] = ''
}

function removePorterItem(catKey: string, idx: number) {
   microEnvironnement.porter[catKey]?.splice(idx, 1)
}

/* ------------------------------------------------------------------ */
/*  Persistence                                                        */
/* ------------------------------------------------------------------ */

function buildSnapshot(): AuditStudy {
   const macro: Record<string, PestelItem[]> = {}
   const swot: Record<string, SwotItem[]> = {}
   const porter: Record<string, PorterItem[]> = {}

   for (const k of Object.keys(pestelCategories)) macro[k] = [...(macroEnvironnement[k] || [])]
   for (const k of Object.keys(swotCategories)) swot[k] = [...(microEnvironnement.swot[k] || [])]
   for (const k of Object.keys(porterCategories)) porter[k] = [...(microEnvironnement.porter[k] || [])]

   return {
      id: currentStudyId.value || uid('audit'),
      domain: domainSelected.value,
      date: new Date().toISOString(),
      macroEnvironnement: macro,
      microEnvironnement: { swot, porter },
   }
}

function applySnapshot(study: AuditStudy) {
   domainSelected.value = study.domain
   currentStudyId.value = study.id

   for (const k of Object.keys(pestelCategories)) {
      macroEnvironnement[k] = [...(study.macroEnvironnement[k] || [])]
   }
   for (const k of Object.keys(swotCategories)) {
      microEnvironnement.swot[k] = [...(study.microEnvironnement.swot[k] || [])]
   }
   for (const k of Object.keys(porterCategories)) {
      microEnvironnement.porter[k] = [...(study.microEnvironnement.porter[k] || [])]
   }

   for (const k of Object.keys(pestelCategories)) {
      pestelNewName[k] = ''
      pestelNewDesc[k] = ''
      pestelNewImpact[k] = 'neutre'
   }
   for (const k of Object.keys(swotCategories)) swotNewName[k] = ''
   for (const k of Object.keys(porterCategories)) { porterNewName[k] = ''; porterNewLevel[k] = 3 }
}

function persistStudies() {
   localStorage.setItem(STORAGE_KEY, JSON.stringify(savedStudies.value))
}

function loadStudiesFromStorage() {
   try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
         savedStudies.value = JSON.parse(raw)
      } else {
         savedStudies.value = [...SEED_STUDIES]
         persistStudies()
      }
   } catch { savedStudies.value = [...SEED_STUDIES] }
}

const currentStudyDate = computed(() => {
   if (!currentStudyId.value) return ''
   const s = savedStudies.value.find(x => x.id === currentStudyId.value)
   return s ? formatDate(s.date) : ''
})

function countItems(study: AuditStudy): number {
   let c = 0
   for (const v of Object.values(study.macroEnvironnement)) c += v.length
   for (const v of Object.values(study.microEnvironnement.swot)) c += v.length
   for (const v of Object.values(study.microEnvironnement.porter)) c += v.length
   return c
}

function formatDate(iso: string) {
   try { return new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }) }
   catch { return iso }
}

function showToast(msg: string) {
   toast.message = msg
   toast.show = true
   clearTimeout(toast.timer)
   toast.timer = window.setTimeout(() => { toast.show = false }, 2500)
}

/* ------------------------------------------------------------------ */
/*  Save                                                               */
/* ------------------------------------------------------------------ */

function onSave() {
   if (!domainSelected.value) {
      showToast('Veuillez sélectionner un produit ou domaine')
      return
   }
   const snapshot = buildSnapshot()
   const idx = savedStudies.value.findIndex(s => s.id === snapshot.id)
   if (idx >= 0) {
      savedStudies.value[idx] = snapshot
   } else {
      savedStudies.value.unshift(snapshot)
      currentStudyId.value = snapshot.id
   }
   persistStudies()
   showToast(`Étude "${snapshot.domain}" enregistrée`)
}

/* ------------------------------------------------------------------ */
/*  Load / Delete                                                      */
/* ------------------------------------------------------------------ */

function loadStudy(id: string) {
   const study = savedStudies.value.find(s => s.id === id)
   if (!study) return
   applySnapshot(study)
   showSaved.value = false
   showToast(`Étude "${study.domain}" chargée`)
}

function deleteStudy(id: string) {
   savedStudies.value = savedStudies.value.filter(s => s.id !== id)
   persistStudies()
   if (currentStudyId.value === id) {
      selectDomain(productPresets[0])
   }
   showToast('Étude supprimée')
}

/* ------------------------------------------------------------------ */
/*  Init                                                               */
/* ------------------------------------------------------------------ */

onMounted(() => {
   loadStudiesFromStorage()
   initCatKeys()
   if (!domainSelected.value) selectDomain(productPresets[0])
})
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 5px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(63, 94, 181, 0.15); border-radius: 12px; }
.custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(246, 112, 67, 0.3); }

.slide-enter-active, .slide-leave-active {
   transition: all 0.25s ease;
}
.slide-enter-from, .slide-leave-to {
   opacity: 0;
   transform: translateY(-12px);
}
.toast-enter-active, .toast-leave-active {
   transition: all 0.3s ease;
}
.toast-enter-from, .toast-leave-to {
   opacity: 0;
   transform: translateY(16px);
}
</style>
