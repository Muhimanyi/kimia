<template>
  <div class="space-y-8 animate-in fade-in duration-700 pb-20">
    <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-2xl p-10 shadow-2xl border border-white dark:border-slate-800 relative overflow-hidden">
      <div class="flex items-start justify-between mb-10">
        <div>
          <span class="text-[9px] font-black uppercase text-amani-accent tracking-[0.3em] font-poppins">Liste</span>
          <h3 class="text-2xl font-black text-amani-primary dark:text-white uppercase tracking-tighter font-poppins mt-2">
            Produits à <span class="text-amani-accent">Acheter</span>
          </h3>
        </div>
      </div>

      <!-- Catégories -->
      <div v-for="(cat, ci) in categories" :key="ci" class="mb-8 last:mb-0">
        <div class="flex items-center gap-3 mb-4">
          <component :is="cat.icon" class="w-5 h-5" :class="cat.color" />
          <h4 class="text-[11px] font-black uppercase tracking-[0.3em] font-poppins" :class="cat.color">{{ cat.nom }}</h4>
          <span class="text-xs font-black text-slate-300">({{ cat.articles.length }})</span>
        </div>
        <div class="overflow-x-auto rounded-xl border border-slate-100 dark:border-slate-700">
          <table class="w-full text-left">
            <thead>
              <tr class="text-[9px] font-black uppercase tracking-widest text-slate-400 bg-slate-50 dark:bg-slate-950/50 font-poppins">
                <th class="p-3">Réf.</th>
                <th class="p-3">Désignation</th>
                <th class="p-3 text-right">Quantité</th>
                <th class="p-3 text-right">P.U. ($)</th>
                <th class="p-3 text-right">Total ($)</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 dark:divide-slate-700">
              <tr v-for="art in cat.articles" :key="art.ref" class="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                <td class="p-3 font-black text-[10px] font-poppins">{{ art.ref }}</td>
                <td class="p-3 text-xs font-black text-slate-500">{{ art.nom }}</td>
                <td class="p-3 text-right font-black font-poppins">{{ art.qte }}</td>
                <td class="p-3 text-right font-black font-poppins">{{ art.pu.toLocaleString() }}</td>
                <td class="p-3 text-right font-black font-poppins text-amani-primary">{{ (art.qte * art.pu).toLocaleString() }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Package, ShoppingBag, Wrench, Building2, Briefcase } from 'lucide-vue-next';

const categories = [
  {
    nom: 'Matière Première', icon: Package, color: 'text-amani-primary',
    articles: [
      { ref: 'MP-001', nom: 'Ciment Portland 42.5', qte: 5000, pu: 8.5 },
      { ref: 'MP-002', nom: 'Fer à Béton D12', qte: 2000, pu: 45 },
      { ref: 'MP-003', nom: 'Sable Granulométrique', qte: 10000, pu: 2.5 },
    ]
  },
  {
    nom: 'Marchandises', icon: ShoppingBag, color: 'text-emerald-500',
    articles: [
      { ref: 'MCH-001', nom: 'Panneaux Solaires 450W', qte: 500, pu: 180 },
      { ref: 'MCH-002', nom: 'Groupes Électrogènes 250KVA', qte: 10, pu: 25000 },
    ]
  },
  {
    nom: 'Fournitures & Consommables', icon: Wrench, color: 'text-amber-500',
    articles: [
      { ref: 'FRS-001', nom: 'EPI Complets (Casque, Gants, Bottes)', qte: 2000, pu: 15 },
      { ref: 'FRS-002', nom: 'Carburant Diesel (Litres)', qte: 50000, pu: 1.2 },
    ]
  },
  {
    nom: 'Immobilier', icon: Building2, color: 'text-purple-500',
    articles: [
      { ref: 'IMM-001', nom: 'Entrepôt Modulaire 500m²', qte: 2, pu: 45000 },
    ]
  },
  {
    nom: 'Services', icon: Briefcase, color: 'text-rose-500',
    articles: [
      { ref: 'SVC-001', nom: 'Transport Maritime Fret', qte: 1, pu: 7500 },
      { ref: 'SVC-002', nom: 'Inspection Qualité SGS', qte: 1, pu: 3200 },
    ]
  },
];
</script>
