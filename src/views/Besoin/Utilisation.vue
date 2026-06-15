<template>
  <div class="space-y-8 animate-in fade-in duration-700 font-inter text-amani-neutral dark:text-slate-100 pb-20">

    <!-- HEADER SECTION -->
    <div class="relative group">
      <div
        class="absolute -inset-1 bg-gradient-to-r from-amani-primary to-amani-accent rounded-xl blur opacity-10 group-hover:opacity-20 transition duration-1000">
      </div>
      <div
        class="relative bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl p-6 rounded-xl border border-white dark:border-slate-800 shadow-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6 overflow-hidden">
        <div class="absolute top-0 right-0 w-64 h-64 bg-amani-primary/5 rounded-xl -mr-32 -mt-32 transition-transform group-hover:scale-110 duration-1000"></div>

        <div class="flex items-center gap-6 relative z-10">
          <div
            class="p-5 bg-amani-accent text-white rounded-xl shadow-2xl rotate-3 group-hover:rotate-0 transition-transform duration-500 flex items-center justify-center">
            <TrendingDown class="w-8 h-8 drop-shadow-lg" />
          </div>
          <div>
            <h1
              class="text-3xl font-black uppercase tracking-tighter text-amani-primary dark:text-white leading-none font-poppins">
              Suivi d' <span class="text-amani-accent">Utilisation</span>
            </h1>
            <p class="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-3 flex items-center gap-2">
              <span class="w-2 h-2 bg-amani-accent rounded-full animate-pulse"></span>
              Comparatif Prévisions vs Consommation Réelle
            </p>
          </div>
        </div>

        <div
          class="bg-amani-primary px-6 py-5 rounded-xl text-right shadow-2xl shadow-amani-primary/30 group/stat hover:-translate-y-1 transition-all relative overflow-hidden">
          <div
            class="absolute -right-4 -top-4 w-16 h-16 bg-white/5 rounded-xl group-hover/stat:scale-150 transition-transform duration-1000">
          </div>
          <p class="text-[9px] font-black text-blue-300/50 uppercase tracking-widest mb-1 relative z-10">
            Écart Global Consommation</p>
          <p :class="globalGap >= 0 ? 'text-emerald-400' : 'text-rose-400'"
            class="text-3xl font-black text-white tabular-nums tracking-tighter relative z-10 drop-shadow-xl font-poppins">
            {{ globalGap > 0 ? '+' : '' }}{{ formatNumber(globalGap) }} <span class="text-sm text-amani-accent ml-1">U</span></p>
        </div>
      </div>
    </div>

    <!-- MAIN TABLE SECTION -->
    <div
      class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-2xl overflow-hidden animate-in slide-in-from-bottom-8 duration-1000 delay-200">
      <div
        class="p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 flex justify-between items-center">
        <h3
          class="text-xl font-black text-amani-primary dark:text-white uppercase tracking-tighter flex items-center gap-4 font-poppins">
          <div class="w-8 h-1 bg-amani-accent rounded-xl"></div>
          Matrice de <span class="text-amani-accent">Consommation</span>
        </h3>
        <div
          class="px-5 py-2 bg-white dark:bg-slate-800 rounded-xl text-[9px] font-black uppercase text-slate-400 tracking-[0.3em] border border-slate-100 dark:border-slate-700 shadow-sm">
          Audit des Flux P1 - P10
        </div>
      </div>

      <div class="overflow-x-auto scrollbar-hide">
        <table class="w-full text-left border-separate border-spacing-0">
          <thead>
            <tr class="bg-slate-900 dark:bg-slate-800 text-white font-black uppercase text-[10px] tracking-widest">
              <th
                class="px-6 py-6 sticky left-0 bg-slate-900 dark:bg-slate-800 z-30 min-w-[280px] border-r border-white/5 shadow-2xl">
                Ressource & Nature</th>
              <th class="px-6 py-6 text-center border-r border-white/5">Flux</th>
              <th v-for="p in 10" :key="p" class="px-5 py-6 text-center border-r border-white/5 min-w-[80px]">P{{ p }}</th>
              <th class="px-6 py-6 text-right bg-amani-primary min-w-[150px] border-l-4 border-amani-accent">Total Cumulé
              </th>
            </tr>
          </thead>

          <tbody class="divide-y divide-slate-100 dark:divide-slate-800 font-black">
            <template v-for="(resource, resIdx) in usageData" :key="resIdx">
              <!-- PLANNED ROW -->
              <tr class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all">
                <td rowspan="3"
                  class="px-6 py-8 sticky left-0 bg-white dark:bg-slate-900 group-hover:bg-slate-50 dark:group-hover:bg-slate-800 transition-all z-20 border-r border-slate-100 dark:border-slate-800 shadow-2xl">
                  <div class="flex items-center gap-4">
                    <div class="w-1.5 h-12 bg-amani-primary rounded-xl"></div>
                    <div>
                      <p class="text-sm font-black uppercase text-amani-primary dark:text-white tracking-tighter leading-none mb-2 font-poppins">
                        {{ resource.label }}</p>
                      <span class="text-[8px] font-black px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-400 rounded-xl uppercase tracking-widest border border-slate-200/50">
                        Charge : {{ resource.type }}</span>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 text-[9px] font-black text-amani-primary uppercase bg-amani-primary/5 text-center border-r border-slate-50 dark:border-slate-800">
                  Prévu</td>
                <td v-for="p in 10" :key="p"
                  class="px-3 py-4 border-r border-slate-50 dark:border-slate-800 bg-amani-primary/[0.02]">
                  <input v-model.number="resource.planned[p - 1]" type="number"
                    class="w-full text-center bg-transparent p-1 text-xs font-black text-amani-primary dark:text-blue-400 outline-none tabular-nums">
                </td>
                <td class="px-6 py-4 text-right font-mono font-black text-amani-primary dark:text-blue-400 bg-amani-primary/5 text-lg tabular-nums">
                  {{ formatNumber(sumArray(resource.planned)) }}
                </td>
              </tr>

              <!-- ACTUAL ROW -->
              <tr class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all">
                <td class="px-6 py-4 text-[9px] font-black text-emerald-500 uppercase bg-emerald-50/30 dark:bg-emerald-900/10 text-center border-r border-slate-50 dark:border-slate-800">
                  Réel</td>
                <td v-for="p in 10" :key="p"
                  class="px-3 py-4 border-r border-slate-50 dark:border-slate-800 bg-emerald-50/5 dark:bg-emerald-900/5">
                  <input v-model.number="resource.actual[p - 1]" type="number"
                    class="w-full text-center bg-transparent p-1 text-xs font-black text-emerald-600 outline-none placeholder:opacity-20 tabular-nums"
                    placeholder="0">
                </td>
                <td class="px-6 py-4 text-right font-mono font-black text-emerald-600 bg-emerald-50/20 dark:bg-emerald-900/10 text-lg tabular-nums">
                  {{ formatNumber(sumArray(resource.actual)) }}
                </td>
              </tr>

              <!-- GAP ROW -->
              <tr class="bg-slate-50/50 dark:bg-slate-800/50">
                <td class="px-6 py-2 text-[8px] font-black text-right uppercase text-slate-400 border-r border-slate-100 dark:border-slate-800">Écart</td>
                <td v-for="p in 10" :key="p" class="px-3 py-2 text-center text-[10px] font-mono font-black border-r border-slate-100 dark:border-slate-800 last:border-r-0"
                  :class="getGapColor(resource.planned[p - 1], resource.actual[p - 1])">
                  {{ (resource.planned[p - 1] || 0) - (resource.actual[p - 1] || 0) }}
                </td>
                <td class="px-6 py-2"></td>
              </tr>
            </template>
          </tbody>
        </table>
      </div>
    </div>

    <!-- LEGEND SECTION -->
    <div class="flex flex-wrap gap-8 px-6 animate-in slide-in-from-bottom-12 duration-1000 delay-500">
      <div class="flex items-center gap-3">
        <div class="w-3 h-3 bg-amani-primary rounded-full shadow-lg shadow-amani-primary/20"></div>
        <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Prévision (Cible)</p>
      </div>
      <div class="flex items-center gap-3">
        <div class="w-3 h-3 bg-emerald-500 rounded-full shadow-lg shadow-emerald-500/20"></div>
        <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Consommation Terrain</p>
      </div>
      <div class="flex items-center gap-3">
        <div class="w-3 h-3 bg-rose-500 rounded-full shadow-lg shadow-rose-500/20 animate-pulse"></div>
        <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Alerte Surconsommation</p>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { TrendingDown } from 'lucide-vue-next';

// --- DATA ---
const props = defineProps({ resourceName: String });

const usageData = ref([
  {
    label: 'Cahiers Registres',
    type: 'fixe',
    planned: [200, 150, 200, 300, 200, 300, 300, 300, 0, 500],
    actual: [180, 160, 210, 280, 200, 350, 0, 0, 0, 0]
  },
  {
    label: 'Dépliants Marketing',
    type: 'variable',
    planned: [500, 500, 1000, 0, 0, 0, 0, 0, 0, 0],
    actual: [550, 480, 0, 0, 0, 0, 0, 0, 0, 0]
  }
]);

// --- CALCULS ---
const sumArray = (arr) => arr.reduce((a, b) => a + (b || 0), 0);

const globalGap = computed(() => {
  let totalPlanned = 0;
  let totalActual = 0;
  usageData.value.forEach(res => {
    totalPlanned += sumArray(res.planned);
    totalActual += sumArray(res.actual);
  });
  return totalPlanned - totalActual;
});

const getGapColor = (planned, actual) => {
  const p = planned || 0;
  const a = actual || 0;
  if (a === 0) return 'text-slate-300';
  return (p - a) >= 0 ? 'text-emerald-500' : 'text-rose-500';
};

const formatNumber = (num) => {
  return new Intl.NumberFormat('fr-FR').format(num || 0);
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
</style>