<template>
  <div class="space-y-8 animate-in fade-in duration-700 pb-20">
    <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-2xl p-10 shadow-2xl border border-white dark:border-slate-800 relative overflow-hidden">
      <div class="flex items-start justify-between mb-10">
        <div>
          <span class="text-[9px] font-black uppercase text-amani-accent tracking-[0.3em] font-poppins">Processus 2</span>
          <h3 class="text-2xl font-black text-amani-primary dark:text-white uppercase tracking-tighter font-poppins mt-2">
            Sélection & <span class="text-amani-accent">Classement</span>
          </h3>
        </div>
      </div>

      <!-- Critères de comparaison -->
      <div class="mb-10">
        <h4 class="text-xs font-black text-amani-primary uppercase tracking-[0.3em] font-poppins mb-6 flex items-center gap-3">
          <Target class="w-4 h-4 text-amani-accent" /> Critères de Comparaison
        </h4>
        <div class="overflow-x-auto rounded-xl border border-slate-100 dark:border-slate-700">
          <table class="w-full text-left">
            <thead>
              <tr class="text-[9px] font-black uppercase tracking-widest text-slate-400 bg-slate-50 dark:bg-slate-950/50 font-poppins">
                <th class="p-4">Critère</th>
                <th class="p-4 text-center">Poids (%)</th>
                <th class="p-4 text-center">Note Fournisseur A</th>
                <th class="p-4 text-center">Note Fournisseur B</th>
                <th class="p-4 text-center">Note Fournisseur C</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 dark:divide-slate-700">
              <tr v-for="(c, i) in criteres" :key="i" class="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                <td class="p-4 font-black text-sm font-poppins">{{ c.nom }}</td>
                <td class="p-4"><input type="number" v-model.number="c.poids" class="w-20 mx-auto block text-center bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl py-2 text-xs font-black outline-none focus:border-amani-primary transition-all dark:text-white"/></td>
                <td class="p-4 text-center"><input type="number" v-model.number="c.notes[0]" class="w-20 inline-block text-center bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl py-2 text-xs font-black outline-none focus:border-amani-primary transition-all dark:text-white"/></td>
                <td class="p-4 text-center"><input type="number" v-model.number="c.notes[1]" class="w-20 inline-block text-center bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl py-2 text-xs font-black outline-none focus:border-amani-primary transition-all dark:text-white"/></td>
                <td class="p-4 text-center"><input type="number" v-model.number="c.notes[2]" class="w-20 inline-block text-center bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl py-2 text-xs font-black outline-none focus:border-amani-primary transition-all dark:text-white"/></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Résultat classement -->
      <div>
        <h4 class="text-xs font-black text-emerald-600 uppercase tracking-[0.3em] font-poppins mb-6 flex items-center gap-3">
          <BarChart3 class="w-4 h-4 text-emerald-500" /> Classement Final
        </h4>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div v-for="(f, i) in fournisseursClasses" :key="f.id"
            class="p-8 rounded-2xl border-2 transition-all relative overflow-hidden"
            :class="i === 0 ? 'border-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/10 shadow-xl' : 'border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-800'">
            <div v-if="i === 0" class="absolute top-0 right-0 bg-emerald-500 text-white px-4 py-1 rounded-bl-xl text-[9px] font-black uppercase tracking-widest">N°1</div>
            <div v-if="i === 1" class="absolute top-0 right-0 bg-blue-500 text-white px-4 py-1 rounded-bl-xl text-[9px] font-black uppercase tracking-widest">N°2</div>
            <div v-if="i === 2" class="absolute top-0 right-0 bg-slate-400 text-white px-4 py-1 rounded-bl-xl text-[9px] font-black uppercase tracking-widest">N°3</div>
            <div class="flex items-center gap-4 mb-4">
              <div class="w-12 h-12 bg-slate-100 dark:bg-slate-700 rounded-xl flex items-center justify-center text-xl font-black font-poppins">{{ f.nom.charAt(0) }}</div>
              <div>
                <h4 class="text-sm font-black uppercase font-poppins">{{ f.nom }}</h4>
                <p class="text-[9px] text-slate-400 font-black uppercase tracking-widest">{{ f.contact }}</p>
              </div>
            </div>
            <div class="flex items-end gap-2 mt-6">
              <span class="text-3xl font-black font-poppins" :class="i === 0 ? 'text-emerald-500' : 'text-slate-500'">{{ f.scoreTotal.toFixed(1) }}</span>
              <span class="text-[10px] font-black text-slate-400 mb-1">/ 100</span>
            </div>
            <div class="mt-4 h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
              <div class="h-full rounded-full transition-all duration-1000" :class="i === 0 ? 'bg-emerald-500' : 'bg-amani-primary'" :style="{ width: f.scoreTotal + '%' }"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { Target, BarChart3 } from 'lucide-vue-next';

const criteres = [
  { nom: 'Prix', poids: 30, notes: [8, 6, 7] },
  { nom: 'Délai de Livraison', poids: 25, notes: [7, 8, 5] },
  { nom: 'Qualité Produit', poids: 20, notes: [9, 7, 8] },
  { nom: 'Service Après-Vente', poids: 15, notes: [6, 9, 6] },
  { nom: 'Localisation', poids: 10, notes: [5, 7, 9] },
];

const fournisseurs = [
  { id: 'F-01', nom: 'Alpha Fourniture SARL', contact: 'Paris, France' },
  { id: 'F-02', nom: 'Beta Composants S.A.', contact: 'Berlin, Allemagne' },
  { id: 'F-03', nom: 'Gamma Logistics Ltd', contact: 'Mombasa, Kenya' },
];

const fournisseursClasses = computed(() => {
  return fournisseurs.map((f, idx) => {
    const pondere = criteres.reduce((acc, c) => acc + (c.notes[idx] * c.poids), 0);
    const totalPoids = criteres.reduce((acc, c) => acc + c.poids, 0);
    return { ...f, scoreTotal: totalPoids > 0 ? (pondere / totalPoids) * 10 : 0 };
  }).sort((a, b) => b.scoreTotal - a.scoreTotal);
});
</script>
