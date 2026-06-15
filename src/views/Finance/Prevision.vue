<template>
  <AdminLayout>
    <div class="p-6 bg-slate-50/50 dark:bg-gray-950/50 min-h-screen backdrop-blur-sm pb-20">

      <!-- Header Section -->
      <div class="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6 animate-fade-in">
        <div class="relative">
          <div
            class="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-amani-primary to-amani-accent rounded-full hidden md:block">
          </div>
          <h1 class="text-3xl font-black text-slate-800 dark:text-white uppercase tracking-tighter ">Prévisions
            <span class="text-amani-primary">& Business Plan</span>
          </h1>
          <p class="text-[11px] text-slate-500 font-black uppercase tracking-[0.2em] mt-1 ml-1 flex items-center gap-2">
            <LineChartIcon class="w-3 h-3 text-amani-primary" />
            Planification financière & projection de rentabilité
          </p>
        </div>

        <nav
          class="p-1.5 bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800 shadow-xl inline-flex flex-wrap gap-2 animate-fade-in-right">
          <button v-for="tab in tabs" :key="tab.id" @click="currentTab = tab.id" :class="[
            currentTab === tab.id ? 'bg-amani-primary text-white shadow-lg shadow-amani-primary/20 scale-105' : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
          ]"
            class="px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 active:scale-95  whitespace-nowrap">
            {{ tab.label }}
          </button>
        </nav>
      </div>

      <!-- Tab Content Area -->
      <div class="animate-fade-in" style="animation-delay: 0.1s">

        <!-- Tab: Plan Financement -->
        <div v-if="currentTab === 'plan'" class="space-y-10">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-10">

            <!-- Besoins -->
            <div
              class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800 shadow-2xl overflow-hidden">
              <div class="px-10 py-6 bg-slate-900 flex justify-between items-center relative overflow-hidden">
                <div class="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white/5 to-transparent"></div>
                <h2 class="text-sm font-black uppercase tracking-widest text-white  relative z-10">Besoins
                  (Emplois)</h2>
                <span
                  class="text-[9px] font-black px-3 py-1 bg-rose-500 text-white rounded-lg uppercase tracking-widest  relative z-10">Sorties</span>
              </div>
              <table class="w-full text-left">
                <tbody class="divide-y divide-slate-100 dark:divide-gray-800/50">
                  <tr v-for="(val, key) in financement.besoins" :key="key"
                    class="hover:bg-rose-500/[0.02] transition-colors">
                    <td class="px-10 py-5 text-[10px] font-black uppercase text-slate-500 tracking-widest ">{{
                      formatLabel(key) }}</td>
                    <td class="px-10 py-5 w-48">
                      <input v-model.number="financement.besoins[key]" type="number"
                        class="w-full bg-slate-50 dark:bg-gray-800 border-none rounded-2xl p-4 text-right font-mono font-black text-sm text-amani-primary focus:ring-4 focus:ring-amani-primary/10 transition-all outline-none">
                    </td>
                  </tr>
                  <tr class="bg-slate-900 text-white">
                    <td class="px-10 py-6 text-xs font-black uppercase tracking-widest ">Total des Besoins</td>
                    <td class="px-10 py-6 text-right font-mono text-xl font-black  tracking-tighter">{{
                      formatNum(totalBesoins) }} $</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <!-- Ressources -->
            <div
              class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800 shadow-2xl overflow-hidden">
              <div class="px-10 py-6 bg-slate-900 flex justify-between items-center relative overflow-hidden">
                <div class="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white/5 to-transparent"></div>
                <h2 class="text-sm font-black uppercase tracking-widest text-white  relative z-10">Ressources</h2>
                <span
                  class="text-[9px] font-black px-3 py-1 bg-emerald-500 text-white rounded-lg uppercase tracking-widest  relative z-10">Entrées</span>
              </div>
              <table class="w-full text-left">
                <tbody class="divide-y divide-slate-100 dark:divide-gray-800/50">
                  <tr v-for="(val, key) in financement.ressources" :key="key"
                    class="hover:bg-emerald-500/[0.02] transition-colors">
                    <td class="px-10 py-5 text-[10px] font-black uppercase text-slate-500 tracking-widest ">{{
                      formatLabel(key) }}</td>
                    <td class="px-10 py-5 w-48">
                      <input v-model.number="financement.ressources[key]" type="number"
                        class="w-full bg-slate-50 dark:bg-gray-800 border-none rounded-2xl p-4 text-right font-mono font-black text-sm text-amani-primary focus:ring-4 focus:ring-amani-primary/10 transition-all outline-none">
                    </td>
                  </tr>
                  <tr class="bg-amani-primary text-white">
                    <td class="px-10 py-6 text-xs font-black uppercase tracking-widest ">Total des Ressources</td>
                    <td class="px-10 py-6 text-right font-mono text-xl font-black  tracking-tighter">{{
                      formatNum(totalRessources) }} $</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div
            :class="totalBesoins === totalRessources ? 'border-emerald-500 bg-emerald-500/10' : 'border-orange-500 bg-orange-500/10'"
            class="p-8 rounded-xl border-l-8 backdrop-blur-xl flex justify-between items-center shadow-xl animate-pulse-slow">
            <div class="flex items-center gap-4">
              <div :class="totalBesoins === totalRessources ? 'bg-emerald-500' : 'bg-orange-500'"
                class="w-3 h-3 rounded-full shadow-lg"></div>
              <span class="text-xs font-black uppercase tracking-widest  text-slate-600 dark:text-zinc-300">Statut
                de l'équilibre financier</span>
            </div>
            <span class="font-mono font-black text-2xl  tracking-tighter"
              :class="totalBesoins === totalRessources ? 'text-emerald-600' : 'text-orange-600'">
              {{ totalRessources - totalBesoins === 0 ? 'COMPTE ÉQUILIBRÉ' : 'ÉCART : ' + formatNum(totalRessources -
                totalBesoins) + ' $' }}
            </span>
          </div>
        </div>

        <!-- Tab: Trading Account -->
        <div v-if="currentTab === 'trading'"
          class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800 shadow-2xl overflow-hidden">
          <div class="px-10 py-8 border-b border-slate-100 dark:border-gray-800 bg-slate-900">
            <h2 class="text-xl font-black uppercase  tracking-tighter text-white">Trading Account <span
                class="text-amani-primary text-xs ml-3 font-black tracking-widest opacity-60">Dr/Cr Management</span>
            </h2>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left">
              <thead class="bg-slate-50/50 dark:bg-gray-800/50">
                <tr class="text-[10px] font-black uppercase text-slate-400 tracking-widest ">
                  <th class="px-10 py-6">Libellé du compte</th>
                  <th v-for="y in 3" :key="y"
                    class="px-10 py-6 text-center border-l border-slate-100 dark:border-gray-700">Année {{ y }}</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 dark:divide-gray-800/50">
                <tr v-for="row in tradingRows" :key="row.key"
                  class="group hover:bg-amani-primary/[0.02] transition-colors">
                  <td class="px-10 py-6 flex items-center gap-4">
                    <span
                      :class="row.type === 'dr' ? 'bg-rose-500 text-white shadow-rose-500/20' : 'bg-emerald-500 text-white shadow-emerald-500/20'"
                      class="px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest shadow-lg ">
                      {{ row.type.toUpperCase() }}
                    </span>
                    <span class="text-xs font-black uppercase  text-slate-800 dark:text-white tracking-tight">{{
                      row.label }}</span>
                  </td>
                  <td v-for="y in 3" :key="y"
                    class="px-8 py-4 border-l border-slate-50 dark:border-gray-800 group-hover:bg-white dark:group-hover:bg-gray-800 transition-colors">
                    <input v-model.number="tradingData[y - 1][row.key]" type="number"
                      class="w-full bg-transparent border-none text-center font-mono font-black text-sm text-slate-700 dark:text-white outline-none focus:ring-0">
                  </td>
                </tr>
                <tr class="bg-amani-primary text-white shadow-2xl">
                  <td class="px-10 py-8 font-black uppercase  tracking-widest text-sm">Résultat Brut (Marge)</td>
                  <td v-for="y in 3" :key="y"
                    class="px-10 py-8 text-center font-mono font-black text-2xl border-l border-white/10 tracking-tighter ">
                    {{ formatNum(calcResultatBrut(y - 1)) }} <span class="text-xs opacity-60">$</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Tab: Exploit -->
        <div v-if="currentTab === 'exploi'"
          class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800 shadow-2xl overflow-hidden">
          <div class="px-10 py-8 border-b border-slate-100 dark:border-gray-800 bg-slate-900">
            <h2 class="text-xl font-black uppercase  tracking-tighter text-white">Compte d'Exploitation <span
                class="text-amani-primary text-xs ml-3 font-black tracking-widest opacity-60">Soldes Intermédiaires de
                Gestion</span></h2>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left">
              <thead class="bg-slate-50/50 dark:bg-gray-800/50">
                <tr class="text-[10px] font-black uppercase text-slate-400 tracking-widest ">
                  <th class="px-10 py-6">Structure des soldes</th>
                  <th v-for="y in 3" :key="y"
                    class="px-10 py-6 text-center border-l border-slate-100 dark:border-gray-700">Année {{ y }}</th>
                </tr>
              </thead>
              <tbody
                class="divide-y divide-slate-100 dark:divide-gray-800/50 text-xs font-black uppercase  tracking-tight">
                <tr v-for="row in exploitationRows" :key="row.key"
                  :class="row.isTotal ? 'bg-slate-900 text-white' : 'hover:bg-amani-primary/[0.02] transition-colors'">
                  <td class="px-10 py-6"
                    :class="row.isTotal ? 'text-amani-primary' : 'text-slate-500 dark:text-zinc-400'">
                    {{ row.label }}
                  </td>
                  <td v-for="y in 3" :key="y"
                    class="px-10 py-6 border-l border-slate-50 dark:border-gray-800 text-center">
                    <input v-if="!row.isTotal" v-model.number="exploitationData[y - 1][row.key]" type="number"
                      class="w-full bg-slate-50 dark:bg-gray-800 border-none rounded-xl p-3 text-center font-mono font-black text-xs text-amani-primary focus:ring-4 focus:ring-amani-primary/10 outline-none">
                    <span v-else class="font-mono font-black text-lg tracking-tighter"
                      :class="calcExploitation(row.key, y - 1) < 0 ? 'text-rose-500' : 'text-white'">
                      {{ formatNum(calcExploitation(row.key, y - 1)) }} $
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Tab: Bilan -->
        <div v-if="currentTab === 'bilan'" class="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <!-- Actif -->
          <div
            class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800 shadow-2xl overflow-hidden">
            <div class="px-10 py-6 bg-slate-900 text-white flex justify-between items-center relative overflow-hidden">
              <div class="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white/5 to-transparent"></div>
              <h2 class="text-sm font-black uppercase tracking-widest  relative z-10">Actif</h2>
              <span
                class="text-[9px] font-black px-3 py-1 bg-amani-primary text-white rounded-lg uppercase tracking-widest  relative z-10">Emplois
                Permanents</span>
            </div>
            <table class="w-full text-left">
              <tbody
                class="divide-y divide-slate-100 dark:divide-gray-800/50 text-[10px] font-black uppercase  tracking-widest text-slate-500">
                <tr v-for="item in bilanItems.actif" :key="item"
                  class="hover:bg-amani-primary/[0.02] transition-colors">
                  <td class="px-10 py-6">{{ item }}</td>
                  <td class="px-10 py-6 w-56">
                    <input type="number"
                      class="w-full bg-slate-50 dark:bg-gray-800 border-none rounded-2xl p-4 text-right font-mono font-black text-sm text-amani-primary focus:ring-4 focus:ring-amani-primary/10 outline-none">
                  </td>
                </tr>
                <tr class="bg-amani-primary text-white">
                  <td class="px-10 py-8 font-black uppercase  text-sm tracking-widest">Total Actif</td>
                  <td class="px-10 py-8 text-right font-mono text-2xl font-black  tracking-tighter">0 <span
                      class="text-xs opacity-60">$</span></td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Passif -->
          <div
            class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800 shadow-2xl overflow-hidden">
            <div class="px-10 py-6 bg-slate-900 text-white flex justify-between items-center relative overflow-hidden">
              <div class="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white/5 to-transparent"></div>
              <h2 class="text-sm font-black uppercase tracking-widest  relative z-10">Passif</h2>
              <span
                class="text-[9px] font-black px-3 py-1 bg-amani-accent text-white rounded-lg uppercase tracking-widest  relative z-10">Ressources
                Permanentes</span>
            </div>
            <table class="w-full text-left">
              <tbody
                class="divide-y divide-slate-100 dark:divide-gray-800/50 text-[10px] font-black uppercase  tracking-widest text-slate-500">
                <tr v-for="item in bilanItems.passif" :key="item"
                  class="hover:bg-amani-accent/[0.02] transition-colors">
                  <td class="px-10 py-6">{{ item }}</td>
                  <td class="px-10 py-6 w-56">
                    <input type="number"
                      class="w-full bg-slate-50 dark:bg-gray-800 border-none rounded-2xl p-4 text-right font-mono font-black text-sm text-amani-accent focus:ring-4 focus:ring-amani-accent/10 outline-none">
                  </td>
                </tr>
                <tr class="bg-amani-accent text-white">
                  <td class="px-10 py-8 font-black uppercase  text-sm tracking-widest">Total Passif</td>
                  <td class="px-10 py-8 text-right font-mono text-2xl font-black  tracking-tighter">0 <span
                      class="text-xs opacity-60">$</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, computed } from 'vue';
import AdminLayout from '@/components/layout/AdminLayout.vue';
import {
  LineChartIcon, TrendingUpIcon, TrendingDownIcon,
  BarChart3Icon, TargetIcon
} from 'lucide-vue-next';

const currentTab = ref('plan');
const tabs = [
  { id: 'plan', label: '1. Plan Financement' },
  { id: 'trading', label: '2. Trading Account' },
  { id: 'exploi', label: "3. Compte d'Exploitation" },
  { id: 'bilan', label: '4. Bilan' }
];

// --- 1. PLAN DE FINANCEMENT ---
const financement = ref({
  besoins: { immateriel: 0, materiel: 0, financier: 0, bfr: 0, tresorerie: 0 },
  ressources: { capital: 0, associes: 0, primes: 0, pretBancaire: 0, autresPrets: 0 }
});
const totalBesoins = computed(() => Object.values(financement.value.besoins).reduce((a, b) => a + (b || 0), 0));
const totalRessources = computed(() => Object.values(financement.value.ressources).reduce((a, b) => a + (b || 0), 0));

// --- 2. TRADING ACCOUNT ---
const tradingRows = [
  { key: 'stockInit', label: 'Stock Initial', type: 'dr' },
  { key: 'achats', label: 'Achats (Net)', type: 'dr' },
  { key: 'purReturn', label: 'Purchase Return', type: 'dr' },
  { key: 'coutDir', label: 'Coûts Directs', type: 'dr' },
  { key: 'ventes', label: 'Ventes (Chiffre d\'Affaires)', type: 'cr' },
  { key: 'salesReturn', label: 'Sales Return', type: 'cr' },
  { key: 'stockFin', label: 'Stock Final', type: 'cr' }
];
const tradingData = ref([{}, {}, {}]);
const calcResultatBrut = (year) => {
  const d = tradingData.value[year];
  const dr = (d.stockInit || 0) + (d.achats || 0) + (d.purReturn || 0) + (d.coutDir || 0);
  const cr = (d.ventes || 0) + (d.salesReturn || 0) + (d.stockFin || 0);
  return cr - dr;
};

// --- 3. COMPTE D'EXPLOITATION ---
const exploitationRows = [
  { key: 'resBrut', label: 'Résultat Brut (Marge commerciale)', isTotal: true },
  { key: 'chargeExt', label: 'Charges Externes', isTotal: false },
  { key: 'valAjout', label: 'Valeur Ajoutée', isTotal: true },
  { key: 'salaires', label: 'Salaires & Charges Patronales', isTotal: false },
  { key: 'ebe', label: 'EBE (Excédent Brut d\'Exploitation)', isTotal: true },
  { key: 'amort', label: 'Amortissements & Prévisions', isTotal: false },
  { key: 'resExploi', label: "Résultat d'Exploitation", isTotal: true },
  { key: 'resFin', label: 'Résultat Financier (Produits/Charges)', isTotal: false },
  { key: 'resAvantImpôt', label: 'Résultat Courant Avant Impôt', isTotal: true },
  { key: 'taxes', label: 'Taxes & Impôts sur le résultat', isTotal: false },
  { key: 'resNet', label: 'Résultat Net Comptable', isTotal: true }
];
const exploitationData = ref([{}, {}, {}]);
const calcExploitation = (key, year) => {
  const d = exploitationData.value[year];
  const resBrut = calcResultatBrut(year);
  const va = resBrut - (d.chargeExt || 0);
  const ebe = va - (d.salaires || 0);
  const rex = ebe - (d.amort || 0);
  const rai = rex + (d.resFin || 0);
  const net = rai - (d.taxes || 0);
  const res = { resBrut, valAjout: va, ebe, resExploi: rex, resAvantImpôt: rai, resNet: net };
  return res[key] || 0;
};

// --- 4. BILAN ---
const bilanItems = {
  actif: ['Immobilisations incorporelles', 'Immobilisations corporelles', 'Stocks de marchandises', 'Créances clients', 'Trésorerie Active'],
  passif: ['Capital Social / Apports', 'Résultat de l\'exercice', 'Emprunts et dettes long terme', 'Dettes fournisseurs', 'Dettes fiscales et sociales']
};

const formatLabel = (s) => s.replace(/([A-Z])/g, ' $1').toUpperCase();
const formatNum = (v) => new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 1 }).format(v || 0);
</script>

<style scoped>
.animate-pulse-slow {
  animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes pulse {

  0%,
  100% {
    opacity: 1;
  }

  50% {
    opacity: 0.8;
  }
}
</style>
