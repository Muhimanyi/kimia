<template>
  <div class="space-y-8 animate-in fade-in duration-700 pb-20">
    <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-2xl p-10 shadow-2xl border border-white dark:border-slate-800 relative overflow-hidden">
      <div class="flex items-start justify-between mb-10">
        <div>
          <span class="text-[9px] font-black uppercase text-amani-accent tracking-[0.3em] font-poppins">Liste</span>
          <h3 class="text-2xl font-black text-amani-primary dark:text-white uppercase tracking-tighter font-poppins mt-2">
            Commandes <span class="text-amani-accent">Fournisseurs</span>
          </h3>
        </div>
      </div>

      <!-- Filtres -->
      <div class="flex gap-3 mb-8">
        <button v-for="filtre in filtres" :key="filtre.key"
          @click="filtreActif = filtre.key"
          class="px-6 py-3 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all font-poppins"
          :class="filtreActif === filtre.key ? 'bg-amani-primary text-white shadow-lg' : 'bg-slate-100 dark:bg-slate-800 text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'">
          {{ filtre.label }}
        </button>
      </div>

      <div class="overflow-x-auto rounded-xl border border-slate-100 dark:border-slate-700">
        <table class="w-full text-left">
          <thead>
            <tr class="text-[9px] font-black uppercase tracking-widest text-slate-400 bg-slate-50 dark:bg-slate-950/50 font-poppins">
              <th class="p-4">N° Commande</th>
              <th class="p-4">Fournisseur</th>
              <th class="p-4">Produit</th>
              <th class="p-4 text-right">Montant</th>
              <th class="p-4 text-center">Date Commande</th>
              <th class="p-4 text-center">Délai (j)</th>
              <th class="p-4 text-center">Statut</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 dark:divide-slate-700">
            <tr v-for="c in commandesFiltrees" :key="c.id" class="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
              <td class="p-4 font-black text-xs font-poppins">{{ c.ref }}</td>
              <td class="p-4 text-[10px] font-black text-slate-500">{{ c.fournisseur }}</td>
              <td class="p-4 text-[10px] font-black text-slate-500">{{ c.produit }}</td>
              <td class="p-4 text-right font-black font-poppins">{{ c.montant.toLocaleString() }}$</td>
              <td class="p-4 text-center text-[10px] font-black">{{ c.dateCommande }}</td>
              <td class="p-4 text-center font-black font-poppins">{{ c.delai }}</td>
              <td class="p-4 text-center">
                <span class="px-3 py-1.5 rounded-lg text-[8px] font-black uppercase tracking-widest inline-block min-w-[90px]"
                  :class="{
                    'bg-emerald-100 text-emerald-600 dark:bg-emerald-950/20': c.statut === 'Livrée',
                    'bg-amber-100 text-amber-600 dark:bg-amber-950/20': c.statut === 'En Cours',
                    'bg-blue-100 text-blue-600 dark:bg-blue-950/20': c.statut === 'En Transit'
                  }">
                  {{ c.statut }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-if="commandesFiltrees.length === 0" class="py-20 text-center opacity-30">
        <Package class="w-20 h-20 mx-auto mb-4" />
        <p class="text-sm font-black uppercase tracking-widest">Aucune commande {{ filtreActif === 'en-cours' ? 'en cours' : 'livrée' }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { Package } from 'lucide-vue-next';

const filtreActif = ref('en-cours');

const filtres = [
  { key: 'en-cours', label: 'En Cours' },
  { key: 'livree', label: 'Déjà Livrée' },
];

const toutesCommandes = [
  { id: 1, ref: 'BC-2026-042', fournisseur: 'Alpha Fourniture SARL', produit: 'Ciment Portland', montant: 45800, dateCommande: '01/06/2026', delai: 15, statut: 'En Cours' },
  { id: 2, ref: 'BC-2026-041', fournisseur: 'Beta Composants S.A.', produit: 'Fer à Béton D12', montant: 12500, dateCommande: '25/05/2026', delai: 20, statut: 'En Transit' },
  { id: 3, ref: 'BC-2026-040', fournisseur: 'Gamma Logistics Ltd', produit: 'Panneaux Solaires', montant: 8900, dateCommande: '10/05/2026', delai: 30, statut: 'Livrée' },
  { id: 4, ref: 'BC-2026-039', fournisseur: 'Delta Supply RDC', produit: 'Sable Granulométrique', montant: 3200, dateCommande: '05/05/2026', delai: 5, statut: 'Livrée' },
  { id: 5, ref: 'BC-2026-038', fournisseur: 'Alpha Fourniture SARL', produit: 'Carburant Diesel', montant: 18000, dateCommande: '01/06/2026', delai: 7, statut: 'En Cours' },
];

const commandesFiltrees = computed(() => {
  if (filtreActif.value === 'en-cours') return toutesCommandes.filter(c => c.statut !== 'Livrée');
  return toutesCommandes.filter(c => c.statut === 'Livrée');
});
</script>
