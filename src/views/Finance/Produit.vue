<template>
  <AdminLayout>
    <div class="p-6 bg-slate-50/50 dark:bg-gray-950/50 min-h-screen backdrop-blur-sm pb-20">

      <!-- Header Section -->
      <div class="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6 animate-fade-in">
        <div class="relative">
          <div
            class="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-amani-primary to-amani-accent rounded-full hidden md:block">
          </div>
          <h1 class="text-3xl font-black text-slate-800 dark:text-white uppercase tracking-tighter ">Ingénierie & <span
              class="text-amani-primary">Produits Financiers</span></h1>
          <p class="text-[11px] text-slate-500 font-black uppercase tracking-[0.2em] mt-1 ml-1 flex items-center gap-2">
            <CpuIcon class="w-3 h-3 text-amani-primary" />
            Calculateur de Crédits, Découverts et Modèles Économiques
          </p>
        </div>
      </div>

      <div class="grid grid-cols-1 xl:grid-cols-12 gap-10">

        <!-- Left Sidebar: Configuration -->
        <div class="xl:col-span-4 space-y-8 animate-fade-in-left">

          <!-- Business Models -->
          <section
            class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl p-8 rounded-xl border border-white/20 dark:border-gray-800 shadow-2xl">
            <h2 class="text-xs font-black uppercase mb-6 flex items-center gap-3">
              <div class="w-1.5 h-6 bg-amani-primary rounded-full shadow-lg shadow-amani-primary/20"></div>
              Modèle Économique Business
            </h2>
            <div class="grid grid-cols-2 gap-3">
              <button v-for="m in businessModels" :key="m" @click="selectedModel = m" :class="[
                'px-4 py-3 rounded-xl text-[10px] font-black uppercase transition-all duration-300 active:scale-95 border',
                selectedModel === m ? 'bg-amani-primary text-white border-amani-primary shadow-xl shadow-amani-primary/20' : 'bg-slate-50 dark:bg-gray-800 text-slate-500 border-transparent hover:bg-slate-100 dark:hover:bg-gray-700'
              ]">
                {{ m }}
              </button>
            </div>
          </section>

          <!-- Commercial Credit -->
          <section
            class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl p-8 rounded-xl border border-white/20 dark:border-gray-800 shadow-2xl">
            <h2 class="text-xs font-black uppercase mb-6 flex items-center gap-3 text-emerald-600">
              <div class="w-1.5 h-6 bg-emerald-500 rounded-full shadow-lg shadow-emerald-500/20"></div>
              Crédit Commercial
            </h2>
            <div class="space-y-6">
              <div class="grid grid-cols-2 gap-3">
                <button @click="commType = 'pre'"
                  :class="['py-3 rounded-xl text-[10px] font-black uppercase border transition-all duration-300', commType === 'pre' ? 'bg-emerald-600 text-white border-emerald-600 shadow-xl shadow-emerald-600/20' : 'bg-slate-50 dark:bg-gray-800 border-transparent']">Précompté</button>
                <button @click="commType = 'post'"
                  :class="['py-3 rounded-xl text-[10px] font-black uppercase border transition-all duration-300', commType === 'post' ? 'bg-emerald-600 text-white border-emerald-600 shadow-xl shadow-emerald-600/20' : 'bg-slate-50 dark:bg-gray-800 border-transparent']">Post-Compté</button>
              </div>
              <div class="space-y-4">
                <div class="space-y-2">
                  <label class="text-[9px] font-black uppercase text-slate-400 tracking-widest ml-1">Délai par défaut
                    (Jours)</label>
                  <input type="number" v-model="commCredit.delay"
                    class="w-full bg-slate-50 dark:bg-gray-800 border-none rounded-xl p-4 text-sm font-mono font-black text-emerald-600 outline-none focus:ring-4 focus:ring-emerald-500/10 transition-all">
                </div>
                <div class="space-y-2">
                  <label class="text-[9px] font-black uppercase text-slate-400 tracking-widest ml-1">Client
                    Éligible</label>
                  <input type="text" v-model="commCredit.client" placeholder="Nom du client"
                    class="w-full bg-slate-50 dark:bg-gray-800 border-none rounded-xl p-4 text-sm font-black dark:text-white outline-none focus:ring-4 focus:ring-amani-primary/10 transition-all">
                </div>
                <div class="space-y-2">
                  <label class="text-[9px] font-black uppercase text-slate-400 tracking-widest ml-1">Montant Limite
                    ($)</label>
                  <input type="number" v-model="commCredit.limit"
                    class="w-full bg-slate-50 dark:bg-gray-800 border-none rounded-xl p-4 text-sm font-mono font-black text-emerald-600 outline-none focus:ring-4 focus:ring-emerald-500/10 transition-all">
                </div>
              </div>
            </div>
          </section>

          <!-- Global Parameters -->
          <section class="bg-slate-900 p-8 rounded-xl shadow-2xl text-white relative overflow-hidden group">
            <div class="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white/5 to-transparent"></div>
            <h2 class="text-xs font-black uppercase mb-8 flex items-center gap-3 text-amani-primary">
              <SettingsIcon class="w-4 h-4" />
              Paramètres du Crédit
            </h2>
            <div class="space-y-6 relative z-10">
              <div class="space-y-2">
                <label class="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Type de
                  Produit</label>
                <select v-model="creditConfig.type"
                  class="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-[11px] font-black uppercase outline-none focus:bg-white/10 transition-all cursor-pointer">
                  <option value="fixe" class="bg-slate-900">Crédit Bancaire Fixe</option>
                  <option value="compose" class="bg-slate-900">Intérêt Composé</option>
                  <option value="infine" class="bg-slate-900">Crédit In Fine</option>
                  <option value="decouvert" class="bg-slate-900">Découvert / Balance Journalière</option>
                </select>
              </div>
              <div class="grid grid-cols-2 gap-4">
                <div class="space-y-2">
                  <label class="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Montant
                    Nominal</label>
                  <input type="number" v-model.number="creditConfig.nominal"
                    class="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm font-mono font-black text-white outline-none focus:bg-white/10 transition-all">
                </div>
                <div class="space-y-2">
                  <label class="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Taux d'Intérêt
                    (%)</label>
                  <input type="number" v-model.number="creditConfig.rate"
                    class="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm font-mono font-black text-amani-primary outline-none focus:bg-white/10 transition-all">
                </div>
              </div>
              <div class="grid grid-cols-2 gap-4">
                <div class="space-y-2">
                  <label class="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Période</label>
                  <select v-model="creditConfig.frequency"
                    class="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-[11px] font-black uppercase outline-none focus:bg-white/10 transition-all cursor-pointer">
                    <option value="daily" class="bg-slate-900">Journalier</option>
                    <option value="monthly" class="bg-slate-900">Mensuel</option>
                  </select>
                </div>
                <div class="space-y-2">
                  <label class="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Pénalité de
                    retard</label>
                  <input type="number" v-model.number="creditConfig.penalty" placeholder="Forfait $"
                    class="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm font-mono font-black text-rose-500 outline-none focus:bg-white/10 transition-all">
                </div>
              </div>
            </div>
          </section>
        </div>

        <!-- Right Content Area: Results -->
        <div class="xl:col-span-8 space-y-10 animate-fade-in-right">

          <!-- Table: Amortization -->
          <div v-if="creditConfig.type !== 'decouvert'"
            class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800 shadow-2xl overflow-hidden">
            <div class="px-10 py-8 bg-slate-900 flex justify-between items-center relative overflow-hidden">
              <div class="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white/5 to-transparent"></div>
              <h3 class="text-xs font-black uppercase tracking-widest text-white  relative z-10">Tableau d'amortissement
                (Crédit Bancaire)</h3>
              <div class="flex gap-8 relative z-10">
                <div class="text-right">
                  <p class="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Somme Intérêts</p>
                  <p class="text-sm font-mono font-black text-amani-primary">{{ formatNumber(totalInterest) }} $</p>
                </div>
                <div class="text-right">
                  <p class="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Total à Payer</p>
                  <p class="text-sm font-mono font-black text-rose-500">{{ formatNumber(creditConfig.nominal +
                    totalInterest) }} $</p>
                </div>
              </div>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-[11px] text-left">
                <thead
                  class="bg-slate-50/50 dark:bg-gray-800/50 border-b border-slate-100 dark:border-gray-800 uppercase font-black text-slate-400 tracking-widest ">
                  <tr>
                    <th class="px-10 py-5">Échéance</th>
                    <th class="px-10 py-5 text-right">Capital</th>
                    <th class="px-10 py-5 text-right">Intérêt</th>
                    <th class="px-10 py-5 text-right text-slate-800 dark:text-white">Annuité</th>
                    <th class="px-10 py-5 text-center">Paiement</th>
                    <th class="px-10 py-5 text-right">Solde</th>
                    <th class="px-10 py-5 text-right text-rose-500">Pénalité</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 dark:divide-gray-800/50 font-mono">
                  <tr v-for="(row, idx) in amortTable" :key="idx"
                    class="hover:bg-amani-primary/[0.02] transition-colors group">
                    <td class="px-10 py-5 text-slate-900 dark:text-white font-black ">{{ row.date }}</td>
                    <td class="px-10 py-5 text-right text-slate-500">{{ formatNumber(row.capital) }} $</td>
                    <td class="px-10 py-5 text-right text-amani-primary font-black">{{ formatNumber(row.interest) }} $
                    </td>
                    <td class="px-10 py-5 text-right text-slate-900 dark:text-white font-black text-sm">{{
                      formatNumber(row.totalDue) }} $</td>
                    <td class="px-10 py-5">
                      <input type="number" v-model.number="row.paid"
                        class="w-full bg-slate-50 dark:bg-gray-800 border-none rounded-xl p-3 text-right font-black text-amani-primary focus:ring-4 focus:ring-amani-primary/10 outline-none transition-all">
                    </td>
                    <td
                      :class="['px-10 py-5 text-right font-black', row.totalDue - row.paid > 0 ? 'text-rose-600' : 'text-emerald-600']">
                      {{ formatNumber(row.totalDue - row.paid) }} $
                    </td>
                    <td class="px-10 py-5 text-right text-rose-500 font-black">
                      <span v-if="row.totalDue - row.paid > 0" class="flex items-center justify-end gap-1">
                        <AlertCircleIcon class="w-3 h-3" />
                        {{ formatNumber(creditConfig.penalty) }} $
                      </span>
                      <span v-else class="text-slate-200 dark:text-gray-800 opacity-20">0.00</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Table: Overdraft -->
          <div v-if="creditConfig.type === 'decouvert'"
            class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800 shadow-2xl overflow-hidden">
            <div class="px-10 py-8 bg-slate-900 flex justify-between items-center relative overflow-hidden">
              <div class="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white/5 to-transparent"></div>
              <h3 class="text-xs font-black uppercase tracking-widest text-white  relative z-10">Suivi Découvert &
                Balance Journalière</h3>
              <span
                class="text-[10px] font-black px-4 py-2 bg-amani-primary/20 text-amani-primary rounded-xl border border-amani-primary/20 relative z-10 uppercase tracking-widest ">
                Taux: {{ creditConfig.rate }}% / {{ creditConfig.frequency === 'daily' ? 'Jour' : 'Mois' }}
              </span>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-[11px] text-left">
                <thead
                  class="bg-slate-50/50 dark:bg-gray-800/50 border-b border-slate-100 dark:border-gray-800 uppercase font-black text-slate-400 tracking-widest ">
                  <tr>
                    <th class="px-10 py-5">Date</th>
                    <th class="px-10 py-5 text-right">Utilisé</th>
                    <th class="px-10 py-5 text-right text-amani-primary">Intérêt</th>
                    <th class="px-10 py-5 text-center">Paiement</th>
                    <th class="px-10 py-5 text-right">Écart</th>
                    <th class="px-10 py-5 text-right text-rose-500">Pénalité</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 dark:divide-gray-800/50 font-mono">
                  <tr v-for="n in 7" :key="n" class="hover:bg-amani-primary/[0.02] transition-colors group">
                    <td class="px-10 py-5 text-slate-900 dark:text-white font-black ">0{{ n }}/01/26</td>
                    <td class="px-10 py-5">
                      <input type="number" placeholder="Utilisation"
                        class="w-full bg-slate-50 dark:bg-gray-800 border-none rounded-xl p-3 text-right font-black dark:text-white focus:ring-4 focus:ring-amani-primary/10 outline-none transition-all">
                    </td>
                    <td class="px-10 py-5 text-right text-amani-primary font-black">{{ formatNumber(creditConfig.nominal
                      * (creditConfig.rate / 100)) }} $</td>
                    <td class="px-10 py-5">
                      <input type="number"
                        class="w-full bg-slate-100 dark:bg-gray-800 border-none rounded-xl p-3 text-right font-black dark:text-white focus:ring-4 focus:ring-amani-primary/10 outline-none transition-all">
                    </td>
                    <td class="px-10 py-5 text-right text-slate-300 dark:text-gray-800 opacity-30 ">Balance auto</td>
                    <td class="px-10 py-5 text-right text-rose-500 font-black">{{ creditConfig.penalty }} $</td>
                  </tr>
                  <tr class="bg-slate-900 text-white font-black shadow-2xl">
                    <td class="px-10 py-8 text-xs uppercase tracking-widest ">Somme Périodique</td>
                    <td class="px-10 py-8 text-right text-slate-400">--</td>
                    <td class="px-10 py-8 text-right text-amani-primary text-xl tracking-tighter  tabular-nums">{{
                      formatNumber(creditConfig.nominal * (creditConfig.rate / 100) * 7) }} $</td>
                    <td class="px-10 py-8 text-right text-slate-400">--</td>
                    <td class="px-10 py-8 text-right text-slate-400">--</td>
                    <td class="px-10 py-8 text-right text-rose-500 text-xl tracking-tighter  tabular-nums">{{
                      formatNumber(creditConfig.penalty * 7) }} $</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Bottom Actions -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div
              class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl p-8 rounded-xl border border-white/20 dark:border-gray-800 shadow-2xl group transition-all duration-500 hover:-translate-y-2">
              <h3
                class="text-[10px] font-black uppercase text-amani-accent mb-6 flex items-center gap-2 tracking-widest ">
                <BellIcon class="w-3 h-3" />
                Rappel et Suivis de Paiement
              </h3>
              <div class="flex gap-4 items-end">
                <div class="flex-1 space-y-2">
                  <label class="text-[9px] font-black uppercase text-slate-400 tracking-widest  ml-1">Sélectionner Date
                    de relance</label>
                  <input type="date"
                    class="w-full bg-slate-50 dark:bg-gray-800 border-none rounded-xl p-4 text-[11px] font-black dark:text-white outline-none focus:ring-4 focus:ring-amani-accent/10 transition-all">
                </div>
                <button
                  class="bg-amani-accent text-white px-8 py-4 rounded-xl text-[10px] font-black uppercase shadow-xl shadow-amani-accent/20 hover:scale-105 active:scale-95 transition-all duration-300  tracking-widest">Programmer</button>
              </div>
            </div>

            <div
              class="bg-slate-900 p-10 rounded-xl flex items-center justify-between text-white shadow-2xl relative overflow-hidden group transition-all duration-500 hover:-translate-y-2">
              <div
                class="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-rose-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
              </div>
              <div class="relative z-10">
                <p class="text-[9px] font-black uppercase text-slate-400 tracking-widest mb-2 ">Total Pénalités Estimées
                </p>
                <p class="text-3xl font-mono font-black text-rose-500 tracking-tighter  tabular-nums">{{
                  formatNumber(creditConfig.penalty * 7) }} <span class="text-sm">$</span></p>
              </div>
              <button
                class="bg-amani-primary hover:bg-amani-primary/90 text-white px-6 py-4 rounded-xl text-[10px] font-black uppercase shadow-xl shadow-amani-primary/20 hover:scale-105 active:scale-95 transition-all duration-300  tracking-widest flex items-center gap-2 relative z-10">
                <FileTextIcon class="w-3 h-3" />
                Exporter Simulation
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, reactive, computed } from 'vue';
import AdminLayout from '@/components/layout/AdminLayout.vue';
import {
  CpuIcon, SettingsIcon, AlertCircleIcon,
  BellIcon, FileTextIcon
} from 'lucide-vue-next';

// --- DATA ---
const businessModels = ['Vente directe', 'Intérêt', 'Abonnement', 'Commission', 'Licence', 'Location'];
const selectedModel = ref('Vente directe');

const commType = ref('pre');
const commCredit = reactive({
  delay: 30,
  client: '',
  limit: 5000
});

const creditConfig = reactive({
  type: 'fixe', // fixe, compose, infine, decouvert
  nominal: 10000,
  rate: 5,
  frequency: 'monthly',
  penalty: 50
});

// --- LOGIQUE CALCULS ---
const formatNumber = (num) => new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 2 }).format(num || 0);

const calculateInterestRow = (n) => {
  const { nominal, rate, type } = creditConfig;
  if (type === 'fixe') return nominal * (rate / 100);
  if (type === 'compose') return nominal * Math.pow((1 + rate / 100), n) - nominal;
  if (type === 'infine') return nominal * (rate / 100);
  return 0;
};

const amortTable = computed(() => {
  const rows = [];
  const periods = 7; // Simulation demandée sur 1/1 à 1/7

  for (let i = 1; i <= periods; i++) {
    const interest = calculateInterestRow(i);
    const capitalPortion = creditConfig.type === 'infine' ? (i === periods ? creditConfig.nominal : 0) : (creditConfig.nominal / periods);

    rows.push({
      date: `0${i}/01/26`,
      capital: creditConfig.nominal,
      interest: interest,
      totalDue: capitalPortion + (creditConfig.type === 'infine' ? interest : (interest / periods)),
      paid: 0,
    });
  }
  return rows;
});

const totalInterest = computed(() => {
  return amortTable.value.reduce((sum, row) => sum + row.interest, 0);
});
</script>

<style scoped>
input[type="number"]::-webkit-inner-spin-button,
input[type="number"]::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

.animate-fade-in-left {
  animation: fade-in-left 0.8s cubic-bezier(0.16, 1, 0.3, 1) both;
}

.animate-fade-in-right {
  animation: fade-in-right 0.8s cubic-bezier(0.16, 1, 0.3, 1) both;
}

@keyframes fade-in-left {
  from {
    opacity: 0;
    transform: translateX(-30px);
  }

  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes fade-in-right {
  from {
    opacity: 0;
    transform: translateX(30px);
  }

  to {
    opacity: 1;
    transform: translateX(0);
  }
}
</style>
