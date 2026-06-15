<template>
   <div class="p-4 bg-[#f8fafc] dark:bg-amani-dark-bg min-h-screen space-y-6 transition-colors duration-500">

      <div
         class="flex flex-col md:flex-row justify-between items-center gap-3 bg-white dark:bg-amani-dark-surface p-4 rounded-xl border border-slate-100 dark:border-amani-dark-border shadow-xl shadow-amani-primary/5">
         <div class="flex items-center gap-3">
            <div
               class="w-16 h-16 bg-amani-primary text-white rounded-xl flex items-center justify-center shadow-2xl shadow-amani-primary/20">
               <Target class="w-8 h-8" />
            </div>
            <div>
               <h1
                  class="text-2xl font-black uppercase  tracking-tighter text-amani-primary dark:text-white leading-none">
                  Cahier de Charge Stratégique</h1>
               <p class="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] mt-2">Objectifs & Architecture
                  de Solution</p>
            </div>
         </div>
         <button @click="sauvegarder"
            class="px-8 py-3 bg-amani-primary text-white rounded-xl font-black uppercase  text-[10px] tracking-widest shadow-xl shadow-amani-primary/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-3">
            <Save class="w-4 h-4" /> Enregistrer Stratégie
         </button>
      </div>

      <!-- Section 1: Problème & Valeur Client -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
         <div
            class="bg-white dark:bg-amani-dark-surface p-6 rounded-xl border border-slate-100 dark:border-amani-dark-border shadow-2xl space-y-8 relative overflow-hidden">
            <div class="absolute -top-4 -left-4 w-24 h-24 bg-red-500/5 rounded-full blur-2xl"></div>
            <div class="flex items-center gap-4 border-b border-slate-50 pb-6 mb-8">
               <div class="w-2 h-10 bg-red-500 rounded-full"></div>
               <h2 class="text-xs font-black uppercase  tracking-[0.2em] text-amani-primary dark:text-white">
                  Définition du Périmètre (UCR)</h2>
            </div>

            <div class="space-y-6">
               <div class="space-y-2">
                  <label class="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-2 ">Univers de
                     Référence Cible</label>
                  <input v-model="form.ucr" type="text" placeholder="Ex : Marché des jus de fruits naturels"
                     class="w-full h-12 bg-slate-50 dark:bg-amani-dark-bg border border-slate-100 dark:border-amani-dark-border rounded-xl px-6 text-xs font-black  text-amani-primary outline-none focus:ring-4 focus:ring-amani-primary/5 transition-all shadow-inner" />
               </div>

               <div class="space-y-2 text-rose-500">
                  <label class="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-2 ">Problème
                     Identifié (Douleur)</label>
                  <textarea v-model="form.probleme" rows="3" placeholder="Description de la friction marché..."
                     class="w-full p-6 bg-slate-50 dark:bg-amani-dark-bg border border-slate-100 dark:border-amani-dark-border rounded-xl text-sm font-bold  outline-none focus:ring-4 focus:ring-red-500/5 transition-all" />
               </div>

               <div class="space-y-2 text-emerald-500">
                  <label class="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-2 ">Valeur
                     Client (Solution Coeur)</label>
                  <textarea v-model="form.valeurClient" rows="3" placeholder="La promesse de valeur unique..."
                     class="w-full p-6 bg-slate-50 dark:bg-amani-dark-bg border border-slate-100 dark:border-amani-dark-border rounded-xl text-sm font-bold  outline-none focus:ring-4 focus:ring-emerald-500/5 transition-all" />
               </div>
            </div>
         </div>

         <!-- Section 2: Objectifs & Stratégies -->
         <div
            class="bg-white dark:bg-amani-dark-surface p-6 rounded-xl border border-slate-100 dark:border-amani-dark-border shadow-2xl space-y-8 relative overflow-hidden">
            <div class="absolute -top-4 -right-4 w-24 h-24 bg-amani-accent/5 rounded-full blur-2xl"></div>
            <div class="flex items-center gap-4 border-b border-slate-50 pb-6 mb-8">
               <div class="w-2 h-10 bg-amani-accent rounded-full"></div>
               <h2 class="text-xs font-black uppercase  tracking-[0.2em] text-amani-primary dark:text-white">
                  Objectifs & Déploiement</h2>
            </div>

            <div class="space-y-6">
               <div class="space-y-2">
                  <label class="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-2 ">Objectifs
                     Généraux (Macro)</label>
                  <textarea v-model="form.objectifs.generaux" rows="2" placeholder="Positionnement final visé..."
                     class="w-full p-6 bg-slate-50 dark:bg-amani-dark-bg border border-slate-100 dark:border-amani-dark-border rounded-xl text-sm font-bold  outline-none focus:ring-4 focus:ring-amani-accent/5 transition-all shadow-inner" />
               </div>

               <div class="space-y-2">
                  <label class="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-2 ">Objectifs
                     Spécifiques (KPIs)</label>
                  <textarea v-model="form.objectifs.specifiques" rows="2" placeholder="Métriques clefs de succès..."
                     class="w-full p-6 bg-slate-50 dark:bg-amani-dark-bg border border-slate-100 dark:border-amani-dark-border rounded-xl text-sm font-bold  outline-none focus:ring-4 focus:ring-amani-accent/5 transition-all shadow-inner" />
               </div>

               <div class="space-y-2">
                  <label class="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-2 ">Stratégies
                     de Différenciation</label>
                  <textarea v-model="form.strategies" rows="3" placeholder="Leviers d'action stratégique..."
                     class="w-full p-6 bg-amani-primary/5 dark:bg-amani-dark-bg/40 border-2 border-dashed border-amani-primary/20 rounded-xl text-sm font-black  outline-none focus:ring-4 focus:ring-amani-primary/5 transition-all" />
               </div>
            </div>
         </div>
      </div>

      <!-- Section 3: Concurrents & Solutions -->
      <div
         class="bg-white dark:bg-amani-dark-surface p-6 rounded-xl border border-slate-100 dark:border-amani-dark-border shadow-2xl space-y-10">
         <div class="flex flex-col md:flex-row justify-between items-center gap-4">
            <div class="flex items-center gap-3">
               <Users class="w-5 h-5 text-amani-primary" />
               <h2 class="text-xs font-black uppercase  tracking-widest text-amani-primary dark:text-white">
                  Matrice des Solutions Concurrentielles</h2>
            </div>
            <button @click="openModalProd = true"
               class="px-6 py-2 bg-slate-50 dark:bg-amani-dark-bg rounded-xl text-[9px] font-black uppercase  tracking-widest text-slate-400 hover:text-amani-accent hover:border-amani-accent border border-slate-100 transition-all">+
               Nouveau Concurrent</button>
         </div>

         <div v-if="form.produits.length" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div v-for="(p, i) in form.produits" :key="i"
               class="p-6 bg-slate-50/50 dark:bg-amani-dark-bg/20 rounded-xl border border-slate-100 dark:border-amani-dark-border hover:shadow-xl transition-all group relative">
               <button @click="form.produits.splice(i, 1)"
                  class="absolute top-4 right-4 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all">
                  <X class="w-5 h-5" />
               </button>
               <div class="flex items-center gap-4 mb-6">
                  <div
                     class="w-12 h-12 bg-amani-primary text-white rounded-xl flex items-center justify-center font-black  shadow-lg shadow-amani-primary/10">
                     {{ p.nom[0] }}</div>
                  <div>
                     <h4 class="text-xs font-black uppercase  text-amani-primary leading-tight">{{ p.nom }}</h4>
                     <p class="text-[8px] font-black uppercase tracking-widest text-amani-accent ">{{ p.prix }}$
                        Cible</p>
                  </div>
               </div>
               <div class="space-y-4">
                  <div class="p-4 bg-white dark:bg-amani-dark-surface rounded-xl border border-slate-50">
                     <p class="text-[8px] font-black uppercase text-slate-400 mb-1 tracking-widest ">Solution
                        Proposée</p>
                     <p class="text-[11px] font-bold  text-slate-600 leading-relaxed">{{ p.solution }}</p>
                  </div>
                  <div class="p-4 bg-white dark:bg-amani-dark-surface rounded-xl border border-slate-50">
                     <p class="text-[8px] font-black uppercase text-slate-400 mb-1 tracking-widest ">Communication
                     </p>
                     <p class="text-[11px] font-bold  text-amani-primary leading-relaxed">{{ p.communication }}
                     </p>
                  </div>
               </div>
            </div>
         </div>
      </div>

      <!-- Modal Adjt Concurrent -->
      <transition name="fade-scale">
         <div v-if="openModalProd"
            class="fixed inset-0 backdrop-blur-md bg-amani-primary/20 flex items-center justify-center z-[100]"
            @click.self="openModalProd = false">
            <div
               class="bg-white dark:bg-amani-dark-surface rounded-xl p-6 w-full max-w-2xl shadow-2xl border border-white dark:border-amani-dark-border max-h-[90vh] overflow-y-auto no-scrollbar">
               <h3
                  class="text-xl font-black uppercase  tracking-tighter text-amani-primary mb-8 border-l-4 border-amani-accent pl-4">
                  Ajouter un Concurrent de Référence</h3>

               <div class="space-y-6">
                  <div class="grid grid-cols-2 gap-3">
                     <div class="space-y-2">
                        <label class="text-[9px] font-black uppercase  tracking-widest text-slate-400">Nom /
                           Marque</label>
                        <input v-model="nouveauProduit.nom" type="text"
                           class="w-full h-12 bg-slate-50 border border-slate-100 rounded-xl px-4 text-xs font-bold  outline-none"
                           placeholder="Ex: Innocent Juice" />
                     </div>
                     <div class="space-y-2">
                        <label class="text-[9px] font-black uppercase  tracking-widest text-slate-400">Prix
                           (€)</label>
                        <input v-model.number="nouveauProduit.prix" type="number"
                           class="w-full h-12 bg-slate-50 border border-slate-100 rounded-xl px-4 text-xs font-bold  outline-none"
                           placeholder="Ex: 2.50" />
                     </div>
                  </div>
                  <div class="space-y-2">
                     <label class="text-[9px] font-black uppercase  tracking-widest text-slate-400">Détail de la
                        Solution</label>
                     <textarea v-model="nouveauProduit.solution" rows="2"
                        class="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold  outline-none"
                        placeholder="Quelle réponse apportent-ils au problème ?" />
                  </div>
                  <div class="space-y-2">
                     <label class="text-[9px] font-black uppercase  tracking-widest text-slate-400">Canaux de
                        Com.</label>
                     <input v-model="nouveauProduit.communication" type="text"
                        class="w-full h-12 bg-slate-50 border border-slate-100 rounded-xl px-4 text-xs font-bold  outline-none"
                        placeholder="Ex: Réseaux Sociaux..." />
                  </div>

                  <div class="flex gap-4 pt-6 border-t border-slate-100">
                     <button @click="openModalProd = false"
                        class="flex-1 h-12 bg-slate-100 text-slate-400 rounded-xl font-black uppercase  text-[10px] tracking-widest">Annuler</button>
                     <button @click="ajouterProduit"
                        class="flex-1 h-12 bg-amani-primary text-white rounded-xl font-black uppercase  text-[10px] tracking-widest shadow-xl shadow-amani-primary/20">Enregistrer</button>
                  </div>
               </div>
            </div>
         </div>
      </transition>
   </div>
</template>

<script setup>
import { ref } from "vue";
import { Target, Save, Users, Plus, X, ListTodo } from "lucide-vue-next";

const openModalProd = ref(false);
const form = ref({
   ucr: "Secteur Énergie Solaire Domestique",
   probleme: "L'accès à l'énergie est coûteux et instable, impactant la productivité des ménages.",
   valeurClient: "Fournir un kit solaire hybride haute performance accessible via micro-crédit.",
   produits: [
      { nom: "GoSol Pro", solution: "Kit 5kVA, Batteries LFP, Installation Incluse", prix: 1200, communication: "Showrooms & Radio Locale" }
   ],
   objectifs: {
      generaux: "Devenir le leader du solaire prépayé dans la province.",
      specifiques: "Équiper 5000 foyers d'ici fin 2025 avec un taux de satisfaction > 90%."
   },
   strategies: "Différenciation par un SAV ultra-rapide (24h) et une application de monitoring IoT en temps réel.",
});

const nouveauProduit = ref({
   nom: "",
   solution: "",
   similarites: [],
   differenciations: [],
   prix: "",
   communication: "",
});

function ajouterProduit() {
   if (!nouveauProduit.value.nom) return;
   form.value.produits.push({ ...nouveauProduit.value });
   nouveauProduit.value = { nom: "", solution: "", similarites: [], differenciations: [], prix: "", communication: "" };
   openModalProd.value = false;
}

function sauvegarder() {
   alert("Cahier de charge stratégique enregistré avec succès.");
}
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
   display: none;
}

.fade-scale-enter-active,
.fade-scale-leave-active {
   transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.fade-scale-enter-from,
.fade-scale-leave-to {
   opacity: 0;
   transform: scale(0.9);
}
</style>
