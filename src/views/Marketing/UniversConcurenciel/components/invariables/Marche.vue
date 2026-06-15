<template>
   <div class="p-4 space-y-6">

      <div class="flex flex-wrap justify-between items-center gap-6">
         <div class="flex items-center gap-3">
            <Layers class="w-6 h-6 text-amani-primary" />
            <h2 class="text-sm font-black uppercase  tracking-widest text-amani-primary dark:text-white">Variables
               du Marché Global</h2>
         </div>

         <div class="flex items-center gap-4">
            <div
               class="bg-white dark:bg-amani-dark-surface p-2 rounded-xl border border-slate-100 flex gap-2 shadow-sm">
               <input v-model="newVariable" placeholder="VARIABLE..."
                  class="h-10 px-4 bg-slate-50 dark:bg-amani-dark-bg border border-slate-100 rounded-xl text-[9px] font-black  outline-none focus:ring-2 focus:ring-amani-primary/20 w-32" />
               <button @click="addVariableForm"
                  class="h-10 px-4 bg-amani-primary text-white rounded-xl text-[9px] font-black uppercase  tracking-widest flex items-center gap-2">
                  <Plus class="w-4 h-4" /> Ajouter
               </button>
            </div>
            <button @click="addDate"
               class="h-14 px-8 bg-amani-accent text-white rounded-xl text-[10px] font-black uppercase  tracking-widest shadow-xl shadow-amani-accent/20 flex items-center gap-2">
               <Calendar class="w-4 h-4" /> Nouveau Jalon
            </button>
         </div>
      </div>

      <div
         class="bg-white dark:bg-amani-dark-surface rounded-xl border border-slate-100 dark:border-amani-dark-border shadow-2xl overflow-hidden">
         <div class="overflow-x-auto no-scrollbar">
            <table class="w-full border-collapse border-separate border-spacing-0">
               <thead>
                  <tr class="bg-slate-50 dark:bg-amani-dark-bg/50">
                     <th
                        class="sticky left-0 z-30 bg-slate-50 px-8 py-6 text-left text-[9px] font-black uppercase tracking-widest  text-slate-400 border-b border-white min-w-[150px]">
                        Période</th>
                     <th v-for="(variable, vIndex) in variables" :key="vIndex"
                        class="px-6 py-6 text-left border-b border-white min-w-[180px]">
                        <div
                           class="flex justify-between items-center bg-white dark:bg-amani-dark-surface p-3 rounded-xl border border-slate-100">
                           <span class="text-[9px] font-black uppercase  text-amani-primary">{{ variable }}</span>
                           <button @click="removeVariable(vIndex)"
                              class="text-slate-200 hover:text-red-500 transition-colors">
                              <X class="w-3 h-3" />
                           </button>
                        </div>
                     </th>
                  </tr>
               </thead>
               <tbody class="divide-y divide-slate-100">
                  <tr v-for="(row, rIndex) in tableData" :key="rIndex"
                     class="group/row hover:bg-slate-50/30 transition-colors">
                     <td
                        class="sticky left-0 z-20 bg-white dark:bg-amani-dark-surface px-8 py-6 border-r border-slate-100">
                        <input type="date" v-model="row.date" @change="sortTableByDate"
                           class="bg-amani-primary/5 px-4 py-2 rounded-xl text-[10px] font-black  text-amani-primary outline-none focus:ring-2 focus:ring-amani-primary/20" />
                     </td>
                     <td v-for="(variable, vIndex) in variables" :key="vIndex"
                        class="px-6 py-6 border-r border-slate-100">
                        <div class="space-y-2">
                           <template v-if="variable !== 'Part du marché'">
                              <div class="flex gap-2">
                                 <input type="number" v-model.number="row.values[variable].quantite" placeholder="Qte"
                                    class="w-1/2 h-8 bg-slate-50 dark:bg-amani-dark-bg rounded-xl px-2 text-[10px] font-bold text-center outline-none" />
                                 <input type="number" v-model.number="row.values[variable].prix" placeholder="Prix"
                                    class="w-1/2 h-8 bg-slate-50 dark:bg-amani-dark-bg rounded-xl px-2 text-[10px] font-bold text-center outline-none" />
                              </div>
                              <div
                                 class="h-8 flex items-center justify-between px-3 rounded-xl text-[10px] font-black  shadow-inner"
                                 :class="isIncrease(rIndex, variable) ? 'bg-emerald-50 text-emerald-600' : isDecrease(rIndex, variable) ? 'bg-rose-50 text-rose-600' : 'bg-slate-50 text-slate-400'">
                                 <span>{{ formatCurrency(row.values[variable].quantite * row.values[variable].prix)
                                    }}</span>
                                 <TrendingUp v-if="isIncrease(rIndex, variable)" class="w-3 h-3" />
                                 <TrendingDown v-if="isDecrease(rIndex, variable)" class="w-3 h-3" />
                              </div>
                           </template>
                           <div v-else
                              class="h-16 flex flex-col items-center justify-center bg-amani-accent/5 rounded-xl border border-amani-accent/10">
                              <span class="text-xs font-black text-amani-accent ">{{ calculateMarketShare(row)
                                 }}%</span>
                              <span
                                 class="text-[7px] font-bold text-slate-400 uppercase tracking-widest mt-1">Share</span>
                           </div>
                        </div>
                     </td>
                  </tr>
               </tbody>
               <!-- Total Row -->
               <tfoot class="z-30">
                  <tr class="bg-amani-primary text-white">
                     <td class="px-8 py-6 text-[10px] font-black uppercase  tracking-widest">Valeur Consolidée
                     </td>
                     <td v-for="v in variables" :key="v" class="px-6 py-6 text-right">
                        <span v-if="v !== 'Part du marché'" class="text-xs font-black ">{{
                           formatCurrency(columnTotal(v))
                           }}</span>
                        <span v-else class="text-[8px] opacity-50">—</span>
                     </td>
                  </tr>
               </tfoot>
            </table>
         </div>
      </div>

      <div
         class="bg-white dark:bg-amani-dark-surface p-6 rounded-xl border border-slate-100 dark:border-amani-dark-border shadow-2xl">
         <div class="flex items-center gap-3 mb-10">
            <AreaChart class="w-5 h-5 text-amani-accent" />
            <h3 class="text-xs font-black uppercase  tracking-widest text-amani-primary dark:text-white">Analyse
               des
               Tendances Temporelles</h3>
         </div>
         <apexchart type="line" height="400" :options="chartOptions" :series="chartSeries" />
      </div>
   </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Layers, Plus, Calendar, X, TrendingUp, TrendingDown, AreaChart } from 'lucide-vue-next'

const variables = ref(['Marché potentiel', 'Marché minimal', 'Marché touché', 'Part du marché', 'Prévision du marché'])
const newVariable = ref('')

const tableData = ref([
   { date: '2025-10-01', values: { 'Marché potentiel': { quantite: 1000, prix: 10 }, 'Marché minimal': { quantite: 800, prix: 12 }, 'Marché touché': { quantite: 300, prix: 15 }, 'Part du marché': { quantite: 0, prix: 1 }, 'Prévision du marché': { quantite: 1200, prix: 10 } } },
   { date: '2025-11-01', values: { 'Marché potentiel': { quantite: 1200, prix: 10 }, 'Marché minimal': { quantite: 850, prix: 12 }, 'Marché touché': { quantite: 400, prix: 15 }, 'Part du marché': { quantite: 0, prix: 1 }, 'Prévision du marché': { quantite: 1300, prix: 10 } } },
   { date: '2025-12-01', values: { 'Marché potentiel': { quantite: 1100, prix: 10 }, 'Marché minimal': { quantite: 900, prix: 12 }, 'Marché touché': { quantite: 450, prix: 15 }, 'Part du marché': { quantite: 0, prix: 1 }, 'Prévision du marché': { quantite: 1350, prix: 10 } } }
])

const calculateMarketShare = (row) => {
   const pot = row.values['Marché potentiel']?.quantite || 1;
   const touche = row.values['Marché touché']?.quantite || 0;
   return ((touche / pot) * 100).toFixed(1);
}

const addDate = () => {
   const lastRow = tableData.value[tableData.value.length - 1];
   const newRow = { date: '', values: {} };
   variables.value.forEach(v => newRow.values[v] = { ...lastRow.values[v] });
   tableData.value.push(newRow);
}

const addVariableForm = () => {
   if (!newVariable.value.trim()) return;
   const v = newVariable.value.trim();
   if (!variables.value.includes(v)) {
      variables.value.push(v);
      tableData.value.forEach(row => row.values[v] = { quantite: 0, prix: 0 });
      newVariable.value = '';
   }
}

const removeVariable = (idx) => {
   const name = variables.value[idx];
   variables.value.splice(idx, 1);
   tableData.value.forEach(row => delete row.values[name]);
}

const isIncrease = (ri, v) => {
   if (ri === 0) return false;
   const prev = tableData.value[ri - 1].values[v];
   const curr = tableData.value[ri].values[v];
   return (curr.quantite * curr.prix) > (prev.quantite * prev.prix);
}
const isDecrease = (ri, v) => {
   if (ri === 0) return false;
   const prev = tableData.value[ri - 1].values[v];
   const curr = tableData.value[ri].values[v];
   return (curr.quantite * curr.prix) < (prev.quantite * prev.prix);
}

const columnTotal = (v) => tableData.value.reduce((s, r) => s + (r.values[v]?.quantite || 0) * (r.values[v]?.prix || 0), 0)

const sortTableByDate = () => tableData.value.sort((a, b) => new Date(a.date) - new Date(b.date))

const formatCurrency = (val) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val)

const chartSeries = computed(() => variables.value.map(v => ({
   name: v,
   data: tableData.value.map(r => v === 'Part du marché' ? parseFloat(calculateMarketShare(r)) : r.values[v].quantite * r.values[v].prix)
})))

const chartOptions = computed(() => ({
   chart: { type: 'line', toolbar: { show: false }, animations: { enabled: true } },
   stroke: { curve: 'smooth', width: 3 },
   xaxis: { categories: tableData.value.map(r => r.date), labels: { style: { colors: '#94a3b8', fontSize: '10px', fontWeight: 900 } } },
   colors: ['#3F5EB5', '#f67043', '#10b981', '#3b82f6', '#8b5cf6'],
   legend: { position: 'bottom', fontSize: '10px', fontWeight: 900, labels: { colors: '#64748b' } },
   grid: { borderColor: '#f1f5f9' },
   tooltip: { theme: 'dark' }
}))
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
   display: none;
}
</style>
