<template>
  <div class="space-y-8 animate-in fade-in duration-700 pb-20">
    <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-2xl p-10 shadow-2xl border border-white dark:border-slate-800 relative overflow-hidden">
      <div class="flex items-start justify-between mb-10">
        <div>
          <span class="text-[9px] font-black uppercase text-amani-accent tracking-[0.3em] font-poppins">Liste</span>
          <h3 class="text-2xl font-black text-amani-primary dark:text-white uppercase tracking-tighter font-poppins mt-2">
            Fournisseurs & <span class="text-amani-accent">Quotition</span>
          </h3>
        </div>
      </div>

      <div class="overflow-x-auto rounded-xl border border-slate-100 dark:border-slate-700">
        <table class="w-full text-left">
          <thead>
            <tr class="text-[9px] font-black uppercase tracking-widest text-slate-400 bg-slate-50 dark:bg-slate-950/50 font-poppins">
              <th class="p-4">Fournisseur</th>
              <th class="p-4">Contact</th>
              <th class="p-4">Localisation</th>
              <th class="p-4 text-right">Délai (j)</th>
              <th class="p-4 text-right">Quotition (%)</th>
              <th class="p-4">Catégorie</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 dark:divide-slate-700">
            <tr v-for="f in fournisseurs" :key="f.id" class="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
              <td class="p-4">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 bg-slate-100 dark:bg-slate-700 rounded-xl flex items-center justify-center text-sm font-black font-poppins">{{ f.nom.charAt(0) }}</div>
                  <span class="text-sm font-black font-poppins">{{ f.nom }}</span>
                </div>
              </td>
              <td class="p-4 text-[10px] font-black text-slate-500">{{ f.contact }}</td>
              <td class="p-4 text-[10px] font-black text-slate-500">{{ f.ville }}, {{ f.pays }}</td>
              <td class="p-4 text-right font-black font-poppins">{{ f.delai }}</td>
              <td class="p-4 text-right">
                <div class="flex items-center justify-end gap-3">
                  <div class="w-24 h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div class="h-full rounded-full bg-amani-primary" :style="{ width: f.quotition + '%' }"></div>
                  </div>
                  <span class="text-xs font-black font-poppins w-10 text-right">{{ f.quotition }}%</span>
                </div>
              </td>
              <td class="p-4">
                <span class="px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest"
                  :class="f.categorie === 'Stratégique' ? 'bg-purple-100 text-purple-600 dark:bg-purple-950/20' : f.categorie === 'Standard' ? 'bg-blue-100 text-blue-600 dark:bg-blue-950/20' : 'bg-slate-100 text-slate-600 dark:bg-slate-800'">
                  {{ f.categorie }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
const fournisseurs = [
  { id: 1, nom: 'Alpha Fourniture SARL', contact: 'Jean Dubois', ville: 'Paris', pays: 'France', delai: 15, quotition: 35, categorie: 'Stratégique' },
  { id: 2, nom: 'Beta Composants S.A.', contact: 'Anna Schmidt', ville: 'Berlin', pays: 'Allemagne', delai: 20, quotition: 25, categorie: 'Stratégique' },
  { id: 3, nom: 'Gamma Logistics Ltd', contact: 'James Mwangi', ville: 'Mombasa', pays: 'Kenya', delai: 10, quotition: 20, categorie: 'Standard' },
  { id: 4, nom: 'Delta Supply RDC', contact: 'Paul Kabongo', ville: 'Goma', pays: 'RDC', delai: 5, quotition: 12, categorie: 'Local' },
  { id: 5, nom: 'Epsilon Trading SARL', contact: 'Marie Kaseya', ville: 'Lubumbashi', pays: 'RDC', delai: 7, quotition: 8, categorie: 'Local' },
];
</script>
