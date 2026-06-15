<template>
   <div class="p-4 bg-[#f8fafc] dark:bg-amani-dark-bg min-h-screen space-y-6 transition-colors duration-500">

      <!--  Header with Segmented Control -->
      <div
         class="flex flex-col md:flex-row justify-between items-center gap-3 bg-white dark:bg-amani-dark-surface p-4 rounded-xl border border-slate-100 dark:border-amani-dark-border shadow-xl shadow-amani-primary/5">
         <div class="flex items-center gap-3">
            <div
               class="w-16 h-16 bg-amani-primary text-white rounded-xl flex items-center justify-center shadow-2xl shadow-amani-primary/20">
               <TrendingUp class="w-8 h-8" />
            </div>
            <div>
               <h1
                  class="text-2xl font-black uppercase  tracking-tighter text-amani-primary dark:text-white leading-none">
                  Demande & Parts de Marché</h1>
               <p class="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] mt-2">Analyse structurelle et
                  volumétrie</p>
            </div>
         </div>

         <!-- Segmented Control -->
         <div
            class="flex bg-slate-100 dark:bg-amani-dark-bg p-1.5 rounded-xl border border-slate-200 dark:border-amani-dark-border">
            <button @click="activeTab = 'segment'"
               :class="activeTab === 'segment' ? 'bg-white dark:bg-amani-dark-surface text-amani-primary shadow-sm' : 'text-slate-400 hover:text-slate-600'"
               class="px-8 py-3 rounded-xl text-[10px] font-black uppercase  tracking-widest transition-all">
               Analyse Segment
            </button>
            <button @click="activeTab = 'product'"
               :class="activeTab === 'product' ? 'bg-white dark:bg-amani-dark-surface text-amani-primary shadow-sm' : 'text-slate-400 hover:text-slate-600'"
               class="px-8 py-3 rounded-xl text-[10px] font-black uppercase  tracking-widest transition-all">
               Analyse Produit
            </button>
         </div>
      </div>

      <!-- ================= ANALYSE SEGMENT / UCR ================= -->
      <div v-show="activeTab == 'segment'" class="space-y-5 animate-fade-in">

         <!-- New UCR Entry -->
         <div
            class="bg-white dark:bg-amani-dark-surface p-4 rounded-xl border border-slate-100 dark:border-amani-dark-border shadow-xl">
            <h3 class="text-xs font-black uppercase  tracking-widest text-slate-400 mb-6 flex items-center gap-2">
               <PlusCircle class="w-4 h-4 text-amani-accent" /> Ajouter un Univers de Référence
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
               <div class="space-y-2">
                  <label class="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-2">Désignation du
                     Segment</label>
                  <input v-model="newRef.nom" placeholder="Ex: Énergie électrique"
                     class="w-full h-12 bg-slate-50 dark:bg-amani-dark-bg border border-slate-100 dark:border-amani-dark-border rounded-xl px-4 text-xs font-bold  outline-none focus:ring-4 focus:ring-amani-primary/5" />
               </div>
               <div class="space-y-2">
                  <label class="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-2">Volumétrie
                     (Qte)</label>
                  <input v-model.number="newRef.quantite" type="number" placeholder="0.00"
                     class="w-full h-12 bg-slate-50 dark:bg-amani-dark-bg border border-slate-100 dark:border-amani-dark-border rounded-xl px-4 text-xs font-bold  outline-none focus:ring-4 focus:ring-amani-primary/5" />
               </div>
               <div class="space-y-2">
                  <label class="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-2">Prix Moyen
                     Marché</label>
                  <input v-model.number="newRef.prix" type="number" placeholder="0.00 $"
                     class="w-full h-12 bg-slate-50 dark:bg-amani-dark-bg border border-slate-100 dark:border-amani-dark-border rounded-xl px-4 text-xs font-bold  outline-none focus:ring-4 focus:ring-amani-primary/5" />
               </div>
               <div class="flex items-end">
                  <button @click="addRefForm"
                     class="w-full h-12 bg-amani-primary text-white rounded-xl font-black uppercase  text-[10px] tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-amani-primary/20 flex items-center justify-center gap-2">
                     <Plus class="w-4 h-4" /> Enregistrer Segment
                  </button>
               </div>
            </div>
         </div>

         <!-- UCR Comparative Table -->
         <div
            class="bg-white dark:bg-amani-dark-surface rounded-xl border border-slate-100 dark:border-amani-dark-border shadow-2xl overflow-hidden">
            <table class="min-w-full border-collapse">
               <thead>
                  <tr class="bg-slate-50 dark:bg-amani-dark-bg/50">
                     <th
                        class="px-8 py-6 text-left text-[9px] font-black uppercase tracking-widest  text-slate-400 border-b border-slate-100 dark:border-amani-dark-border">
                        Structure Concurrentielle</th>
                     <th
                        class="px-8 py-6 text-left text-[9px] font-black uppercase tracking-widest  text-slate-400 border-b border-slate-100 dark:border-amani-dark-border">
                        Répartition des Acteurs</th>
                     <th
                        class="px-8 py-6 text-center text-[9px] font-black uppercase tracking-widest  text-slate-400 border-b border-slate-100 dark:border-amani-dark-border">
                        Part de Marché ($)</th>
                  </tr>
               </thead>
               <tbody class="divide-y divide-slate-100 dark:divide-amani-dark-border">
                  <tr v-for="(ucItem, ucIdx) in ucs" :key="ucIdx" class="group/row">
                     <td class="px-8 py-8 align-top w-1/3 bg-slate-50/30 dark:bg-amani-dark-bg/10">
                        <div
                           class="p-2 bg-white dark:bg-amani-dark-surface rounded-xl border border-slate-100 dark:border-amani-dark-border shadow-sm">
                           <h4 class="text-xs font-black uppercase  text-amani-primary dark:text-white mb-4">{{
                              ucItem.nom }}</h4>
                           <div class="grid grid-cols-2 gap-4">
                              <div class="p-3 bg-slate-50 dark:bg-amani-dark-bg rounded-xl border border-slate-100">
                                 <p class="text-[8px] font-black uppercase text-slate-300 mb-1 tracking-widest">Capacité
                                    Qte</p>
                                 <input v-model.number="ucItem.quantite" type="number"
                                    class="w-full bg-transparent text-xs font-black  outline-none text-amani-primary" />
                              </div>
                              <div class="p-3 bg-slate-50 dark:bg-amani-dark-bg rounded-xl border border-slate-100">
                                 <p class="text-[8px] font-black uppercase text-slate-300 mb-1 tracking-widest">Fixation
                                    Prix</p>
                                 <input v-model.number="ucItem.prix" type="number"
                                    class="w-full bg-transparent text-xs font-black  outline-none text-amani-accent" />
                              </div>
                           </div>
                        </div>
                     </td>
                     <td class="px-8 py-8 align-top">
                        <div class="space-y-4">
                           <div v-for="(ref, rIdx) in ucItem.refs" :key="rIdx"
                              class="flex items-center gap-4 p-4 bg-slate-50/50 dark:bg-amani-dark-bg/20 rounded-xl border border-slate-50 dark:border-amani-dark-border group/act">
                              <div class="flex-1">
                                 <span class="text-[10px] font-black uppercase  text-slate-600 dark:text-slate-300">{{
                                    ref.nom }}</span>
                              </div>
                              <div class="flex gap-2">
                                 <input v-model.number="ref.quantite" type="number"
                                    class="w-20 h-8 bg-white dark:bg-amani-dark-surface border border-slate-200 rounded-xl text-[10px] font-black text-center outline-none"
                                    placeholder="Qte" />
                                 <input v-model.number="ref.prix" type="number"
                                    class="w-20 h-8 bg-white dark:bg-amani-dark-surface border border-slate-200 rounded-xl text-[10px] font-black text-center outline-none"
                                    placeholder="Prix" />
                              </div>
                              <button @click="removeRefFromUC(ucIdx, rIdx)"
                                 class="p-2 text-slate-300 hover:text-red-500 opacity-0 group-hover/act:opacity-100 transition-all">
                                 <Trash2 class="w-4 h-4" />
                              </button>
                           </div>
                        </div>
                     </td>
                     <td class="px-8 py-8 align-middle text-center w-48">
                        <div class="relative inline-flex items-center justify-center">
                           <svg class="w-24 h-24 transform -rotate-90">
                              <circle cx="48" cy="48" r="36" stroke="currentColor" stroke-width="8" fill="transparent"
                                 class="text-slate-100 dark:text-amani-dark-bg" />
                              <circle cx="48" cy="48" r="36" stroke="currentColor" stroke-width="8" fill="transparent"
                                 :stroke-dasharray="226" :stroke-dashoffset="226 - (calculatePart(ucItem) / 100) * 226"
                                 class="text-amani-accent transition-all duration-1000" />
                           </svg>
                           <div class="absolute inset-0 flex flex-col items-center justify-center">
                              <span class="text-xs font-black text-amani-primary dark:text-white">{{
                                 calculatePart(ucItem) }}%</span>
                              <span class="text-[7px] font-bold text-slate-400 uppercase ">Part</span>
                           </div>
                        </div>
                     </td>
                  </tr>
               </tbody>
            </table>
         </div>
      </div>

      <!-- ================= ANALYSE PRODUIT DÉTAILLÉE ================= -->
      <div v-show="activeTab == 'product'" class="space-y-5 animate-fade-in">

         <!-- Add Product Advanced -->
         <div
            class="bg-white dark:bg-amani-dark-surface p-6 rounded-xl border border-slate-100 dark:border-amani-dark-border shadow-2xl relative overflow-hidden">
            <div class="absolute top-0 right-0 w-32 h-32 bg-amani-accent/5 rounded-bl-[100%]"></div>
            <h3
               class="text-xs font-black uppercase  tracking-widest text-amani-primary dark:text-white mb-8 border-l-4 border-amani-accent pl-4">
               Enregistrement d'un Nouveau Produit Stratégique</h3>

            <div class="grid grid-cols-1 md:grid-cols-5 gap-3">
               <div class="space-y-2 md:col-span-2">
                  <label class="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-2">Désignation
                     Produit</label>
                  <input v-model="newProduct.nom" placeholder="Ex: Panneau Solaire 400W"
                     class="w-full h-12 bg-slate-50 dark:bg-amani-dark-bg border border-slate-100 dark:border-amani-dark-border rounded-xl px-4 text-xs font-bold  outline-none focus:ring-4 focus:ring-amani-accent/10" />
               </div>
               <div class="space-y-2">
                  <label class="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-2">Stock Dispo
                     (Qte)</label>
                  <input v-model.number="newProduct.qteDispo" type="number" placeholder="0"
                     class="w-full h-12 bg-slate-50 dark:bg-amani-dark-bg border border-slate-100 dark:border-amani-dark-border rounded-xl px-4 text-xs font-bold  outline-none focus:ring-4 focus:ring-amani-primary/5" />
               </div>
               <div class="space-y-2">
                  <label class="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-2">Prix d'Achat
                     Unitaire ($)</label>
                  <input v-model.number="newProduct.prixAchat" type="number" placeholder="0.00"
                     class="w-full h-12 bg-slate-50 dark:bg-amani-dark-bg border border-slate-100 dark:border-amani-dark-border rounded-xl px-4 text-xs font-bold  outline-none focus:ring-4 focus:ring-amani-primary/5" />
               </div>
               <div class="flex items-end">
                  <button @click="addProduct"
                     class="w-full h-12 bg-amani-accent text-white rounded-xl font-black uppercase  text-[10px] tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-amani-accent/20">
                     + Ajouter Produit
                  </button>
               </div>
            </div>
         </div>

         <!-- Detailed Product Matrix -->
         <div
            class="bg-white dark:bg-amani-dark-surface rounded-xl border border-slate-100 dark:border-amani-dark-border shadow-2xl overflow-hidden">
            <div class="overflow-x-auto">
               <table class="w-full border-collapse">
                  <thead class="bg-amani-primary text-white">
                     <tr>
                        <th
                           class="px-6 py-6 text-left text-[9px] font-black uppercase tracking-widest  border-r border-white/10">
                           Produit & Flux</th>
                        <th
                           class="px-6 py-6 text-center text-[9px] font-black uppercase tracking-widest  border-r border-white/10">
                           Similitudes</th>
                        <th
                           class="px-6 py-6 text-center text-[9px] font-black uppercase tracking-widest  border-r border-white/10">
                           Différenciations</th>
                        <th
                           class="px-6 py-6 text-center text-[9px] font-black uppercase tracking-widest  border-r border-white/10">
                           Prévision / Journalier</th>
                        <th class="px-6 py-6 text-center text-[9px] font-black uppercase tracking-widest ">Actions
                        </th>
                     </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100 dark:divide-amani-dark-border">
                     <tr v-for="(p, idx) in products" :key="idx" class="group/p hover:bg-slate-50/50 transition-colors">
                        <td class="px-6 py-8">
                           <div class="flex items-center gap-4">
                              <div
                                 class="w-10 h-10 bg-amani-primary/5 rounded-xl flex items-center justify-center text-amani-primary">
                                 <Package class="w-5 h-5" />
                              </div>
                              <div>
                                 <h5 class="text-xs font-black uppercase  text-amani-primary dark:text-white">{{
                                    p.nom }}</h5>
                                 <p class="text-[9px] font-bold text-slate-400 uppercase tracking-tighter mt-1 ">
                                    Ventes : {{ p.dispoPrixVente?.prix }}$ | Stock : {{ p.qteDispo }} units</p>
                              </div>
                           </div>
                        </td>
                        <td class="px-6 py-8 align-top">
                           <div class="space-y-2">
                              <div v-for="(s, sIdx) in p.similarite" :key="sIdx"
                                 class="flex gap-2 p-2 bg-white dark:bg-amani-dark-bg border border-slate-100 dark:border-amani-dark-border rounded-xl shadow-sm">
                                 <input v-model="s.variable"
                                    class="flex-1 bg-transparent text-[9px] font-bold  outline-none"
                                    placeholder="Critère" />
                                 <input v-model="s.valeur"
                                    class="w-16 bg-transparent text-[9px] font-black text-center  text-amani-primary"
                                    placeholder="Cote" />
                              </div>
                              <button @click="p.similarite.push({ variable: '', valeur: '' })"
                                 class="w-full h-8 border border-dashed border-slate-200 dark:border-amani-dark-border rounded-xl text-[8px] font-black uppercase  text-slate-300 hover:text-amani-primary hover:border-amani-primary transition-all">+
                                 Similitude</button>
                           </div>
                        </td>
                        <td class="px-6 py-8 align-top">
                           <div class="space-y-2">
                              <div v-for="(d, dIdx) in p.differentiation" :key="dIdx"
                                 class="flex gap-2 p-2 bg-white dark:bg-amani-dark-bg border border-slate-100 dark:border-amani-dark-border rounded-xl shadow-sm">
                                 <input v-model="d.variable"
                                    class="flex-1 bg-transparent text-[9px] font-bold  outline-none"
                                    placeholder="Critère" />
                                 <input v-model="d.valeur"
                                    class="w-16 bg-transparent text-[9px] font-black text-center  text-amani-accent"
                                    placeholder="Cote" />
                              </div>
                              <button @click="p.differentiation.push({ variable: '', valeur: '' })"
                                 class="w-full h-8 border border-dashed border-slate-200 dark:border-amani-dark-border rounded-xl text-[8px] font-black uppercase  text-slate-300 hover:text-amani-accent hover:border-amani-accent transition-all">+
                                 Différenciation</button>
                           </div>
                        </td>
                        <td class="px-6 py-8 align-middle text-center">
                           <div class="bg-amani-accent/5 p-4 rounded-xl border border-amani-accent/10">
                              <div class="text-xs font-black text-amani-accent ">{{ moyenneVenteJournaliere(p) }}
                              </div>
                              <div class="text-[8px] font-black uppercase text-slate-400 tracking-widest mt-1">
                                 Ventes/Jour</div>
                           </div>
                        </td>
                        <td class="px-6 py-8 text-center">
                           <button @click="removeProduct(idx)"
                              class="p-3 text-slate-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-all">
                              <Trash2 class="w-5 h-5" />
                           </button>
                        </td>
                     </tr>
                  </tbody>
               </table>
            </div>
         </div>
      </div>
   </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { TrendingUp, PlusCircle, Plus, Trash2, Package, Search } from 'lucide-vue-next'

const activeTab = ref('segment')

// ================= Segment / UCR =================
const ucs = reactive([
   {
      nom: 'Énergie électrique', quantite: 10000, prix: 15, refs: [
         { nom: 'SNEL', quantite: 4000, prix: 12 },
         { nom: 'Virunga SARL', quantite: 3000, prix: 18 }
      ]
   },
   {
      nom: 'Gaz domestique', quantite: 5000, prix: 25, refs: [
         { nom: 'Gazolex', quantite: 2000, prix: 22 }
      ]
   }
])

const newRef = reactive({ nom: '', quantite: null, prix: null })

const addRefForm = () => {
   if (!newRef.nom) return
   ucs.push({ ...newRef, refs: [] })
   newRef.nom = ''
   newRef.quantite = null
   newRef.prix = null
}

const removeRefFromUC = (ucIdx, rIdx) => {
   ucs[ucIdx].refs.splice(rIdx, 1)
}

const calculatePart = (ucItem) => {
   const total = ucItem.refs.reduce((sum, r) => sum + (r.quantite || 0), 0)
   return ucItem.quantite ? ((total / ucItem.quantite) * 100).toFixed(1) : '0.0'
}

// ================= Produit =================
const products = reactive([
   {
      nom: 'Générateur Industriel Type A', qteDispo: 100, qtePrevue: 80, qteDemande: 90, prixAchat: 500, prixVente: 750,
      differentiation: [{ variable: 'Autonomie', valeur: '+4h' }],
      similarite: [{ variable: 'Consommation', valeur: 'Standard' }],
      previsionEntreprise: 85, dispoPrixVente: { qte: 60, prix: 750 }
   },
   {
      nom: 'Batterie Solaire Lithium', qteDispo: 200, qtePrevue: 150, qteDemande: 170, prixAchat: 400, prixVente: 600,
      differentiation: [{ variable: 'Cycles', valeur: '6000+' }],
      similarite: [],
      previsionEntreprise: 160, dispoPrixVente: { qte: 120, prix: 600 }
   }
])

const newProduct = reactive({
   nom: '', qteDispo: null, qtePrevue: null, qteDemande: null, prixAchat: null, prixVente: null,
   differentiation: [], similarite: [], previsionEntreprise: null, dispoPrixVente: { qte: null, prix: null }
})

const addProduct = () => {
   if (!newProduct.nom) return
   products.push(JSON.parse(JSON.stringify(newProduct)))
   Object.keys(newProduct).forEach(k => {
      if (typeof newProduct[k] === 'object' && newProduct[k] !== null) {
         if (Array.isArray(newProduct[k])) newProduct[k] = []
         else newProduct[k] = { qte: null, prix: null }
      } else newProduct[k] = null
   })
}

const removeProduct = (idx) => {
   products.splice(idx, 1)
}

const moyenneVenteJournaliere = (p) => {
   if (!p.qteDemande || !p.qtePrevue) return 0
   return ((p.qteDemande + p.qtePrevue) / 2).toFixed(1)
}
</script>

<style scoped>
.animate-fade-in {
   animation: fadeIn 0.5s ease-out;
}

@keyframes fadeIn {
   from {
      opacity: 0;
      transform: translateY(10px);
   }

   to {
      opacity: 1;
      transform: translateY(0);
   }
}
</style>
