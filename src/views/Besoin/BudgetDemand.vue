<template>
  <div class="space-y-5 animate-in fade-in duration-700 font-inter text-amani-neutral dark:text-slate-100">

    <!-- HEADER SECTION -->
    <div class="relative group">
      <div
        class="absolute -inset-1 bg-gradient-to-r from-amani-primary to-amani-accent rounded-xl blur opacity-10 group-hover:opacity-20 transition duration-1000">
      </div>
      <div
        class="relative flex flex-col md:flex-row justify-between items-center bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl p-5 rounded-xl border border-white dark:border-slate-800 shadow-2xl overflow-hidden">
        <div class="absolute top-0 right-0 w-64 h-64 bg-amani-primary/5 rounded-xl -mr-32 -mt-32"></div>

        <div class="flex items-center gap-6 relative z-10">
          <div
            class="w-16 h-16 bg-amani-primary text-white rounded-xl flex items-center justify-center shadow-2xl rotate-3 group-hover:rotate-0 transition-transform duration-500">
            <BarChart3 class="w-8 h-8" />
          </div>
          <div class="text-left">
            <h1
              class="text-3xl font-black text-amani-primary dark:text-white uppercase tracking-tighter leading-none font-poppins">
              Plan Budgétaire <span class="text-amani-accent">Annuel</span>
            </h1>
            <p class="text-[11px] font-black text-slate-400 uppercase tracking-[0.4em] mt-4 flex items-center gap-2">
              <span class="w-2 h-2 bg-amani-accent rounded-full animate-pulse"></span>
              Ventilation des ressources • Cycles M1 - M12
            </p>
          </div>
        </div>

        <div
          class="bg-amani-primary px-6 py-5 rounded-xl text-right shadow-[0_30px_60px_-15px_rgba(23,34,82,0.4)] relative overflow-hidden group/budget">
          <div
            class="absolute -right-4 -top-4 w-20 h-20 bg-white/5 rounded-xl group-hover/budget:scale-150 transition-transform duration-1000">
          </div>
          <p class="text-[10px] font-black text-blue-300/50 uppercase tracking-[0.3em] mb-2 relative z-10">Total
            Engagement Estimé</p>
          <div class="flex items-baseline justify-end gap-3 relative z-10">
            <p class="text-4xl font-black text-white tabular-nums tracking-tighter drop-shadow-xl">{{
              formatNumber(totalGlobal) }}</p>
            <span class="text-xl font-black text-amani-accent">$</span>
          </div>
        </div>
      </div>
    </div>

    <!-- MAIN BUDGET TABLE -->
    <div
      class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-2xl overflow-hidden animate-in slide-in-from-bottom-8 duration-1000 delay-200">
      <div
        class="p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 flex justify-between items-center">
        <h3
          class="text-xl font-black text-amani-primary dark:text-white uppercase tracking-tighter flex items-center gap-4 font-poppins">
          <div class="w-8 h-1 bg-amani-accent rounded-xl"></div>
          Matrice de <span class="text-amani-accent">Ventilation</span>
        </h3>
        <div
          class="px-5 py-2 bg-white dark:bg-slate-800 rounded-xl text-[9px] font-black uppercase text-slate-400 tracking-[0.3em] border border-slate-100 dark:border-slate-700 shadow-sm">
          Vue Chronologique ISO-2024
        </div>
      </div>

      <div class="overflow-x-auto scrollbar-hide">
        <table class="w-full text-left border-separate border-spacing-0">
          <thead>
            <tr class="bg-slate-900 dark:bg-slate-800 text-white font-black uppercase text-[10px] tracking-widest">
              <th
                class="px-6 py-6 sticky left-0 bg-slate-900 dark:bg-slate-800 z-30 min-w-[300px] border-r border-white/5 shadow-2xl">
                Audit Libellé & Unités</th>
              <th class="px-6 py-6 min-w-[140px] text-center border-r border-white/5">P.U ($)</th>
              <th v-for="m in 12" :key="m"
                class="px-5 py-6 text-center border-r border-white/5 last:border-r-0 min-w-[80px]">M{{ m }}</th>
              <th class="px-6 py-6 text-right bg-amani-primary min-w-[180px] border-l-4 border-amani-accent">Ligne
                Totale</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 dark:divide-slate-800 font-black">
            <tr v-for="(item, index) in budgetItems" :key="index"
              class="group hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-all duration-300">

              <td
                class="px-6 py-6 sticky left-0 bg-white dark:bg-slate-900 group-hover:bg-slate-50 dark:group-hover:bg-slate-800 transition-all z-20 border-r border-slate-100 dark:border-slate-800 shadow-2xl shadow-slate-200/20">
                <div class="flex items-center gap-4">
                  <div
                    class="w-1.5 h-8 bg-amani-primary/10 dark:bg-white/10 rounded-xl group-hover:bg-amani-accent transition-colors">
                  </div>
                  <div>
                    <p
                      class="text-sm font-black uppercase text-amani-primary dark:text-white tracking-tighter leading-none mb-2">
                      {{ item.label }}</p>
                    <div class="flex gap-2">
                      <span
                        class="text-[8px] font-black bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-xl uppercase text-slate-400 tracking-widest border border-slate-200/50">{{
                          item.qty }} {{ item.unit }}</span>
                      <span
                        class="text-[8px] font-black bg-amani-primary/5 dark:bg-amani-primary/20 px-3 py-1 rounded-xl uppercase text-amani-primary dark:text-blue-400 border border-amani-primary/10 tracking-widest">{{
                          item.duration }}</span>
                    </div>
                  </div>
                </div>
              </td>

              <td class="px-6 py-6 text-center font-mono font-black border-r border-slate-50 dark:border-slate-800">
                <div class="flex items-center justify-center gap-2 group/input">
                  <input v-model.number="item.pu" type="number"
                    class="w-20 bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent p-2 rounded-xl text-center text-sm font-black text-amani-primary dark:text-white focus:border-amani-accent outline-none transition-all shadow-inner tabular-nums">
                  <span class="text-sm text-amani-accent">$</span>
                </div>
              </td>

              <td v-for="m in 12" :key="m"
                class="px-3 py-6 border-r border-slate-50 dark:border-slate-800 last:border-r-0">
                <div class="relative group/cell">
                  <input v-model.number="item.periods[m - 1]" type="number" placeholder="0"
                    class="w-full text-center bg-transparent p-3 text-xs font-black rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-amani-primary transition-all outline-none tabular-nums"
                    :class="item.periods[m - 1] > 0 ? 'text-amani-primary dark:text-blue-400 opacity-100 scale-110' : 'text-slate-200 dark:text-slate-700 opacity-30 hover:opacity-100'">
                </div>
              </td>

              <td
                class="px-6 py-6 text-right font-mono font-black text-amani-primary dark:text-blue-400 bg-slate-50/50 dark:bg-slate-800/20 text-lg tabular-nums tracking-tighter origin-right group-hover:scale-105 transition-transform">
                {{ formatNumber(calculateLineTotal(item)) }} <span class="text-[10px]">$</span>
              </td>
            </tr>
          </tbody>
        </table>
        <div v-if="!budgetItems.length" class="py-32 text-center flex flex-col items-center gap-6 opacity-10">
          <BarChart3 class="w-24 h-24" />
          <p class="text-[10px] font-black uppercase tracking-[0.5em]">Matrice de Ventilation Vierge</p>
        </div>
      </div>
    </div>

    <!-- QUARTERLY SUMMARY -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6 animate-in slide-in-from-bottom-12 duration-1000 delay-500">
      <div v-for="(stat, idx) in ['Q1 (Jan-Mar)', 'Q2 (Avr-Juin)', 'Q3 (Juil-Sept)', 'Q4 (Oct-Déc)']" :key="stat"
        class="group bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-6 rounded-xl border border-white dark:border-slate-800 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all relative overflow-hidden">
        <div
          class="absolute -right-4 -top-4 w-20 h-20 bg-amani-primary/5 rounded-xl group-hover:scale-150 transition-transform duration-700">
        </div>
        <div class="flex items-center gap-3 mb-6 relative z-10">
          <div class="w-2 h-2 rounded-xl" :class="idx % 2 === 0 ? 'bg-amani-accent' : 'bg-amani-primary'"></div>
          <p class="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">{{ stat }}</p>
        </div>
        <div class="flex items-baseline gap-2 relative z-10">
          <p
            class="text-3xl font-black text-amani-primary dark:text-white tabular-nums tracking-tighter leading-none font-poppins">
            {{ formatNumber(Math.random() * 5000 + 1000) }}</p>
          <span class="text-sm font-black text-amani-accent">$</span>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { BarChart3, TrendingUp, DollarSign } from 'lucide-vue-next';

// --- DATA ---
const props = defineProps({ items: Array }); // Injected from parent if needed

const budgetItems = ref([
  { label: 'Dépliant Marketing Opti', qty: 2000, unit: 'pièces', duration: '3 mois', pu: 0.5, periods: [2000, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
  { label: 'Flux Radio Diffusion', qty: 50, unit: 'diffusion', duration: '3 mois', pu: 15, periods: [0, 20, 15, 15, 0, 0, 0, 0, 0, 0, 0, 0] },
  { label: 'Stylos Custom Amani', qty: 3000, unit: 'pièces', duration: '2 mois', pu: 0.8, periods: [3000, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
  { label: 'Agents de Sensibilisation', qty: 4, unit: 'Agent', duration: '2 mois', pu: 250, periods: [4, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
  { label: 'Protocole Transport', qty: 4, unit: 'Agent', duration: '2 mois', pu: 50, periods: [4, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
  { label: 'Certification ISO-9001', qty: 1, unit: 'Doc', duration: 'Annuel', pu: 100, periods: [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] }
]);

// --- CALCULS ---
const calculateLineTotal = (item) => {
  const totalQty = item.periods.reduce((a, b) => a + (b || 0), 0);
  return totalQty * (item.pu || 0);
};

const totalGlobal = computed(() => {
  return budgetItems.value.reduce((acc, item) => acc + calculateLineTotal(item), 0);
});

// --- HELPERS ---
const formatNumber = (num) => {
  return new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 0 }).format(num || 0);
};
</script>

<style scoped>
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}

.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.animate-in {
  animation: fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

input::-webkit-outer-spin-button,
input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

.shadow-3xl {
  box-shadow: 0 35px 80px -15px rgba(23, 34, 82, 0.2);
}
</style>
