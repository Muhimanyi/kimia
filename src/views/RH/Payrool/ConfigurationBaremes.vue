<template>
  <div class="grid grid-cols-12 gap-6 animate-in fade-in duration-500">

    <div class="col-span-12 lg:col-span-6 space-y-6">
      <div
        class="bg-white/80 dark:bg-gray-950/50 backdrop-blur-xl p-6 rounded-2xl shadow-xl border border-white/20 dark:border-slate-800/50 relative overflow-hidden group">
        <div
          class="absolute -right-4 -top-4 w-24 h-24 bg-amani-primary/5 rounded-full blur-2xl group-hover:bg-amani-primary/10 transition-all duration-700">
        </div>

        <h3
          class="text-xs font-black uppercase tracking-widest text-amani-primary dark:text-amani-secondary mb-8 flex items-center gap-3 relative z-10">
          <ShieldCheck class="w-4 h-4 text-amani-accent" />
          // Configuration Fiscalité & Social
        </h3>

        <div class="space-y-4 relative z-10">
          <div v-for="taxe in taxes" :key="taxe.id"
            class="p-5 bg-slate-50/50 dark:bg-gray-900/50 rounded-2xl border border-slate-100 dark:border-slate-800 group hover:border-amani-primary/30 hover:bg-white dark:hover:bg-gray-900 transition-all duration-300">
            <div class="flex justify-between items-center">
              <div class="flex items-center gap-4">
                <div
                  class="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 shadow-sm flex items-center justify-center text-amani-primary">
                  <Scale v-if="taxe.type === 'Taxe Fiscale'" class="w-5 h-5" />
                  <Users v-else class="w-5 h-5" />
                </div>
                <div>
                  <p class="text-xs font-black uppercase dark:text-white">{{ taxe.label }}</p>
                  <p class="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-tighter">{{
                    taxe.type }}</p>
                </div>
              </div>
              <div class="flex items-center gap-4">
                <div class="relative group/input">
                  <input type="number" v-model="taxe.valeur"
                    class="w-24 p-3 bg-white dark:bg-slate-800 border-none rounded-xl text-right font-black text-amani-primary dark:text-amani-secondary text-sm focus:ring-2 ring-amani-primary/20 transition-all">
                  <span
                    class="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] font-black text-slate-300 dark:text-slate-600">%</span>
                </div>
                <button @click="supprimerTaxe(taxe.id)"
                  class="opacity-0 group-hover:opacity-100 p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-xl transition-all">
                  <Trash2 class="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <button @click="ajouterTaxe"
            class="w-full py-5 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase hover:border-amani-primary hover:text-amani-primary hover:bg-amani-primary/5 transition-all duration-300 flex items-center justify-center gap-2">
            <Plus class="w-4 h-4" />
            Ajouter une règle fiscale
          </button>
        </div>
      </div>
    </div>

    <div class="col-span-12 lg:col-span-6 space-y-6">
      <div
        class="bg-white/80 dark:bg-gray-950/50 backdrop-blur-xl p-6 rounded-2xl shadow-xl border border-white/20 dark:border-slate-800/50 relative overflow-hidden group">
        <div
          class="absolute -right-4 -top-4 w-24 h-24 bg-amani-accent/5 rounded-full blur-2xl group-hover:bg-amani-accent/10 transition-all duration-700">
        </div>

        <h3
          class="text-xs font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-8 flex items-center gap-3 relative z-10">
          <TrendingUp class="w-4 h-4 text-amani-accent" />
          // Barèmes des Primes (Performance & Social)
        </h3>

        <div class="grid grid-cols-2 gap-4 mb-8 relative z-10">
          <div
            class="p-5 bg-gradient-to-br from-amani-primary to-blue-700 rounded-2xl text-white shadow-xl shadow-amani-primary/20 group/stat">
            <p class="text-[8px] font-black uppercase opacity-70 mb-2 flex items-center gap-1">
              <Zap class="w-3 h-3" /> Valeur Point Performance
            </p>
            <div class="flex items-baseline gap-2">
              <input type="number" value="15"
                class="bg-transparent border-none text-2xl font-black p-0 w-full focus:ring-0 text-white placeholder:text-white/30">
              <span class="text-[10px] font-black opacity-50 uppercase">USD</span>
            </div>
          </div>
          <div
            class="p-5 bg-slate-900 dark:bg-black/40 rounded-2xl text-white shadow-xl border border-white/5 group/stat">
            <p class="text-[8px] font-black uppercase opacity-70 mb-2 flex items-center gap-1">
              <RefreshCw class="w-3 h-3" /> Taux de change (Ref)
            </p>
            <div class="flex items-baseline gap-2">
              <input type="number" value="2800"
                class="bg-transparent border-none text-2xl font-black p-0 w-full focus:ring-0 text-white placeholder:text-white/30">
              <span class="text-[10px] font-black opacity-50 uppercase">CDF</span>
            </div>
          </div>
        </div>

        <div class="space-y-3 relative z-10">
          <div v-for="indem in indemnites" :key="indem.id"
            class="flex items-center justify-between p-4 bg-slate-50/50 dark:bg-gray-900/50 rounded-2xl border border-slate-100 dark:border-slate-800 hover:bg-white dark:hover:bg-gray-900 transition-all duration-300">
            <div class="flex items-center gap-4">
              <div
                class="w-10 h-10 bg-white dark:bg-slate-800 rounded-xl shadow-sm flex items-center justify-center text-amani-accent">
                <DollarSign class="w-5 h-5" />
              </div>
              <p class="text-[10px] font-black uppercase tracking-tighter dark:text-white">{{ indem.label }}</p>
            </div>
            <div class="flex items-center gap-3">
              <input type="number" v-model="indem.montant"
                class="w-20 bg-white dark:bg-slate-800 p-2 rounded-lg border-none text-right font-black text-xs text-amani-primary dark:text-amani-secondary focus:ring-2 ring-amani-primary/20 transition-all">
              <span class="text-[8px] font-bold opacity-30 dark:opacity-50 uppercase">USD</span>
            </div>
          </div>
        </div>
      </div>

      <div
        class="bg-amani-accent/5 dark:bg-amani-accent/10 p-6 rounded-2xl border border-amani-accent/20 dark:border-amani-accent/30 relative overflow-hidden group">
        <div class="absolute -right-10 -bottom-10 w-32 h-32 bg-amani-accent/10 rounded-full blur-2xl"></div>

        <div class="flex justify-between items-center mb-4 relative z-10">
          <h4 class="text-[10px] font-black uppercase text-amani-accent flex items-center gap-2">
            <Calculator class="w-3.5 h-3.5" />
            Simulation Charges Patronales
          </h4>
          <span
            class="px-3 py-1 bg-amani-accent text-white text-[8px] font-black rounded-full uppercase animate-pulse shadow-lg shadow-amani-accent/20">Auto-Calcul</span>
        </div>
        <p class="text-[10px] font-bold text-slate-600 dark:text-slate-300 leading-relaxed relative z-10">
          Pour 1.000 USD de Brut, l'entreprise décaissera réellement <span
            class="font-black text-amani-primary dark:text-white">1.135 USD</span> (incluant
          CNSS Employeur & Taxes Pro).
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import {
  ShieldCheck,
  Scale,
  Users,
  TrendingUp,
  Plus,
  Trash2,
  DollarSign,
  Zap,
  RefreshCw,
  Calculator
} from 'lucide-vue-next';

const taxes = ref([
  { id: 1, label: 'CNSS Part Employé', type: 'Retenue Sociale', valeur: 5 },
  { id: 2, label: 'CNSS Part Patronale', type: 'Charge Entreprise', valeur: 13 },
  { id: 3, label: 'IPR (Impôt sur le Revenu)', type: 'Taxe Fiscale', valeur: 15 },
  { id: 4, label: 'INPP / ONEM', type: 'Charge Patronale', valeur: 2.5 }
]);

const indemnites = ref([
  { id: 1, label: 'Indemnité de Logement', montant: 150 },
  { id: 2, label: 'Prime de Transport', montant: 80 },
  { id: 3, label: 'Allocations Familiales', montant: 45 },
  { id: 4, label: 'Prime de Risque', montant: 120 }
]);

const supprimerTaxe = (id) => {
  taxes.value = taxes.value.filter(t => t.id !== id);
};

const ajouterTaxe = () => {
  taxes.value.push({ id: Date.now(), label: 'Nouvelle Règle', type: 'Configurable', valeur: 0 });
};
</script>

