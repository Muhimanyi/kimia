<template>
  <div class="space-y-6">
    <!-- Problems & Solutions Text Areas -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="space-y-4">
        <div class="flex items-center gap-3">
          <div class="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse shadow-lg shadow-red-500/20"></div>
          <h4 class="text-[10px] font-black uppercase  tracking-[0.3em] text-slate-400">Périmètre des Problèmes
          </h4>
        </div>
        <textarea v-model="section.data.problemes" rows="8"
          class="w-full p-4 bg-slate-50 dark:bg-amani-dark-bg border border-slate-100 dark:border-amani-dark-border rounded-xl outline-none focus:ring-4 focus:ring-red-500/5 focus:border-red-400/50 text-sm font-bold  leading-relaxed text-slate-600 dark:text-slate-300 transition-all shadow-inner"
          placeholder="Détaillez les points friction du marché..." />
      </div>
      <div class="space-y-4">
        <div class="flex items-center gap-3">
          <div class="w-2.5 h-2.5 bg-emerald-500 rounded-full shadow-lg shadow-emerald-500/20"></div>
          <h4 class="text-[10px] font-black uppercase  tracking-[0.3em] text-slate-400">Valeur Client & Solutions
          </h4>
        </div>
        <textarea v-model="section.data.solutions" rows="8"
          class="w-full p-4 bg-slate-50 dark:bg-amani-dark-bg border border-slate-100 dark:border-amani-dark-border rounded-xl outline-none focus:ring-4 focus:ring-emerald-500/5 focus:border-emerald-400/50 text-sm font-bold  leading-relaxed text-slate-600 dark:text-slate-300 transition-all shadow-inner"
          placeholder="Arguments de défense de la solution..." />
      </div>
    </div>

    <!-- Positioning & Differentiation -->
    <div class="pt-12 border-t border-slate-100 dark:border-amani-dark-border relative">
      <div
        class="absolute -top-4 left-10 px-6 py-1 bg-amani-primary text-white text-[9px] font-black uppercase  tracking-[0.4em] rounded-full shadow-lg">
        Stratégie de Positionnement</div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-10">
        <!-- Similarity Column -->
        <div
          class="bg-slate-50/30 dark:bg-amani-dark-bg/10 rounded-xl p-6 border border-slate-100 dark:border-amani-dark-border shadow-inner">
          <div class="flex items-center justify-between mb-8">
            <h5 class="text-[11px] font-black uppercase  text-amani-primary dark:text-white tracking-widest">
              Points de Parité (Similarité)</h5>
            <span class="w-12 h-1 bg-amani-primary/10 rounded-full"></span>
          </div>
          <div class="space-y-4">
            <div v-for="(crit, idx) in section.data.similarite" :key="idx"
              class="flex gap-4 items-center group animate-slide-in">
              <input v-model="crit.nom" placeholder="Critère Standard"
                class="h-14 bg-white dark:bg-amani-dark-surface border border-slate-200 dark:border-amani-dark-border rounded-xl px-6 text-xs font-black  outline-none flex-1 focus:ring-4 focus:ring-amani-primary/5 focus:border-amani-primary/50 transition-all shadow-sm" />
              <input v-model="crit.cote" placeholder="0"
                class="h-14 w-24 bg-white dark:bg-amani-dark-surface border border-slate-200 dark:border-amani-dark-border rounded-xl px-6 text-xs font-black text-center  outline-none focus:ring-4 focus:ring-amani-primary/5 focus:border-amani-primary/50 transition-all shadow-sm" />
              <button @click="section.data.similarite.splice(idx, 1)"
                class="p-4 text-slate-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-all opacity-0 group-hover:opacity-100">
                <Trash2 class="w-5 h-5" />
              </button>
            </div>
          </div>
          <button @click="section.data.similarite.push({ nom: '', cote: '' })"
            class="mt-10 w-full py-5 bg-white dark:bg-amani-dark-surface border-2 border-dashed border-slate-200 dark:border-amani-dark-border rounded-xl text-[10px] font-black uppercase  text-slate-400 hover:border-amani-accent hover:text-amani-accent hover:bg-amani-accent/5 transition-all flex items-center justify-center gap-2 group">
            <Plus class="w-4 h-4 group-hover:rotate-90 transition-transform" /> Ajouter un Facteur d'Alignement
          </button>
        </div>

        <!-- Differentiation Column -->
        <div class="space-y-8">
          <div class="flex items-center justify-between mb-8 border-b-2 border-amani-accent/20 pb-4">
            <h5 class="text-[11px] font-black uppercase  text-amani-accent tracking-widest">Leviers de
              Différenciation</h5>
            <Zap class="w-5 h-5 text-amani-accent" />
          </div>

          <div class="space-y-6">
            <div v-for="(prod, pidx) in section.data.differenciation" :key="pidx"
              class="p-4 bg-white dark:bg-amani-dark-surface border border-slate-200 dark:border-amani-dark-border rounded-xl shadow-xl shadow-amani-primary/5 relative group/diff hover:scale-[1.01] transition-transform">
              <div class="grid grid-cols-1 gap-6">
                <div class="relative">
                  <div class="absolute -left-12 top-1/2 -translate-y-1/2 w-8 h-0.5 bg-amani-accent/20"></div>
                  <input v-model="prod.produit" placeholder="Nom de l'Offre Stratégique"
                    class="w-full h-12 bg-slate-50 dark:bg-amani-dark-bg border border-slate-100 dark:border-amani-dark-border rounded-xl px-4 text-xs font-black  outline-none focus:ring-4 focus:ring-amani-accent/10 focus:border-amani-accent transition-all" />
                </div>

                <div class="grid grid-cols-2 gap-4">
                  <div class="space-y-2">
                    <p class="text-[8px] font-black uppercase tracking-widest text-slate-300 ">Facteur Invariable
                    </p>
                    <input v-model="prod.invariable" placeholder="Ex: Qualité Acier"
                      class="w-full h-10 px-4 bg-slate-50 dark:bg-amani-dark-bg border border-slate-100 dark:border-amani-dark-border rounded-xl text-[10px] font-bold  outline-none" />
                  </div>
                  <div class="space-y-2">
                    <p class="text-[8px] font-black uppercase tracking-widest text-slate-300 ">Vecteur Variable
                    </p>
                    <input v-model="prod.variable" placeholder="Ex: Service après-vente"
                      class="w-full h-10 px-4 bg-slate-50 dark:bg-amani-dark-bg border border-slate-100 dark:border-amani-dark-border rounded-xl text-[10px] font-bold  outline-none" />
                  </div>
                </div>

                <div class="grid grid-cols-2 gap-4">
                  <div class="space-y-2">
                    <p class="text-[8px] font-black uppercase tracking-widest text-slate-300 ">Prix Cible
                      Stratégique</p>
                    <input v-model="prod.prixCible" placeholder="Prix"
                      class="w-full h-10 px-4 bg-slate-50 dark:bg-amani-dark-bg border border-slate-100 dark:border-amani-dark-border rounded-xl text-[10px] font-bold  outline-none" />
                  </div>
                  <div class="space-y-2">
                    <p class="text-[8px] font-black uppercase tracking-widest text-slate-300 ">Communication</p>
                    <input v-model="prod.communication" placeholder="Canal Pub"
                      class="w-full h-10 px-4 bg-slate-50 dark:bg-amani-dark-bg border border-slate-100 dark:border-amani-dark-border rounded-xl text-[10px] font-bold  outline-none" />
                  </div>
                </div>
              </div>

              <button @click="section.data.differenciation.splice(pidx, 1)"
                class="absolute -top-4 -right-4 w-10 h-10 bg-red-500 text-white rounded-xl flex items-center justify-center shadow-xl shadow-red-500/20 opacity-0 group-hover/diff:opacity-100 transition-all hover:rotate-12 hover:scale-110">
                <X class="w-5 h-5" />
              </button>
            </div>
          </div>

          <button
            @click="section.data.differenciation.push({ produit: '', invariable: '', variable: '', prixCible: '', communication: '' })"
            class="w-full py-5 bg-amani-accent text-white rounded-xl text-[10px] font-black uppercase  tracking-[0.2em] shadow-xl shadow-amani-accent/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 group">
            <Plus class="w-4 h-4 group-hover:rotate-90 transition-transform" /> Déployer une Nouvelle Offre Différenciée
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Trash2, Plus, X, Zap } from 'lucide-vue-next'

const props = defineProps({
  section: {
    type: Object,
    required: true
  }
})
</script>

<style scoped>
@keyframes slide-in {
  from {
    opacity: 0;
    transform: translateX(-10px);
  }

  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.animate-slide-in {
  animation: slide-in 0.4s cubic-bezier(0.23, 1, 0.32, 1) forwards;
}
</style>
