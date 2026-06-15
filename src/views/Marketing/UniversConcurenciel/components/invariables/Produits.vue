<template>
   <div class="p-4 space-y-12">

      <!-- Header with Breadcrumbs/State -->
      <div class="flex flex-wrap justify-between items-center gap-6">
         <div class="flex items-center gap-3">
            <PackageSearch class="w-6 h-6 text-amani-primary" />
            <h2 class="text-sm font-black uppercase  tracking-widest text-amani-primary dark:text-white">Évolution
               Stratégique : {{ productName }}</h2>
         </div>

         <div class="flex items-center gap-4">
            <button @click="addDate"
               class="h-14 px-8 bg-amani-primary text-white rounded-xl text-[10px] font-black uppercase  tracking-widest shadow-xl shadow-amani-primary/20 flex items-center gap-2 hover:scale-105 active:scale-95 transition-all">
               <Plus class="w-4 h-4" /> Nouvelle Archive Produit
            </button>
         </div>
      </div>

      <!-- Product Archive Table -->
      <div
         class="bg-white dark:bg-amani-dark-surface rounded-xl border border-slate-100 dark:border-amani-dark-border shadow-2xl overflow-hidden">
         <div class="overflow-x-auto no-scrollbar max-h-[700px]">
            <table class="w-full border-collapse border-separate border-spacing-0">
               <thead>
                  <tr class="bg-slate-50 dark:bg-amani-dark-bg/50">
                     <th
                        class="sticky left-0 z-40 bg-slate-50 px-8 py-6 text-left text-[9px] font-black uppercase tracking-widest  text-slate-400 border-b border-white min-w-[160px]">
                        Calendrier</th>
                     <th v-for="variable in variables" :key="variable"
                        class="px-6 py-6 text-left text-[9px] font-black uppercase tracking-widest  text-amani-primary border-b border-white min-w-[140px]">
                        {{ variable }}</th>
                     <th
                        class="px-6 py-6 text-center text-[9px] font-black uppercase tracking-widest  text-slate-400 border-b border-white">
                        Part Marché</th>
                     <th
                        class="px-6 py-6 text-center text-[9px] font-black uppercase tracking-widest  text-slate-400 border-b border-white">
                        Similarités</th>
                     <th
                        class="px-8 py-6 text-center text-[9px] font-black uppercase tracking-widest  text-amani-accent border-b border-white bg-amani-accent/5">
                        Différenciations</th>
                  </tr>
               </thead>
               <tbody class="divide-y divide-slate-100">
                  <tr v-for="(row, rIndex) in tableData" :key="rIndex"
                     class="group/row hover:bg-slate-50/30 transition-colors">
                     <!-- Date Column -->
                     <td
                        class="sticky left-0 z-30 bg-white dark:bg-amani-dark-surface px-8 py-8 border-r border-slate-100">
                        <div class="flex items-center gap-3">
                           <div class="w-1 h-8 bg-amani-primary/20 rounded-full"></div>
                           <input type="date" v-model="row.date" @change="sortTableByDate"
                              class="bg-transparent text-[11px] font-black  text-amani-primary outline-none" />
                        </div>
                     </td>

                     <!-- Variables Columns -->
                     <td v-for="variable in variables" :key="variable" class="px-6 py-8 border-r border-slate-50">
                        <div class="relative group/field">
                           <input type="number" v-model.number="row.values[variable]"
                              class="w-full h-10 bg-slate-50 dark:bg-amani-dark-bg border border-slate-100 rounded-xl px-4 text-xs font-bold text-center outline-none focus:ring-4 focus:ring-amani-primary/5 transition-all" />
                           <div
                              class="absolute -top-3 left-1/2 -translate-x-1/2 opacity-0 group-hover/field:opacity-100 transition-opacity text-[7px] font-black uppercase text-slate-300 pointer-events-none">
                              {{ variable }}</div>
                        </div>
                     </td>

                     <!-- Calculated Market Share -->
                     <td class="px-6 py-8 text-center border-r border-slate-50">
                        <div class="inline-flex items-center gap-2 px-4 py-2 bg-amani-primary/5 rounded-full">
                           <span class="text-xs font-black text-amani-primary ">{{ calculateMarketShare(row)
                              }}%</span>
                           <div class="w-1.5 h-1.5 bg-amani-primary rounded-full animate-pulse"></div>
                        </div>
                     </td>

                     <!-- Similarities Management -->
                     <td class="px-6 py-8 align-top min-w-[200px] border-r border-slate-50">
                        <div class="space-y-2">
                           <div v-for="(sim, sIndex) in row.similarities" :key="sIndex"
                              class="group/token relative flex">
                              <input v-model="row.similarities[sIndex]"
                                 class="w-full h-8 bg-white border border-slate-100 rounded-xl px-3 text-[9px] font-bold  outline-none focus:border-amani-primary" />
                              <button @click="row.similarities.splice(sIndex, 1)"
                                 class="absolute -right-2 -top-2 opacity-0 group-hover/token:opacity-100 transition-opacity bg-white shadow-md rounded-full p-1 text-red-500 hover:scale-110">
                                 <X class="w-2.5 h-2.5" />
                              </button>
                           </div>
                           <button @click="addSimPerDate(rIndex)"
                              class="w-full h-8 border border-dashed border-slate-200 rounded-xl flex items-center justify-center text-[8px] font-black uppercase text-slate-300 hover:text-amani-primary hover:border-amani-primary transition-all">+
                              SIMILITUDE</button>
                        </div>
                     </td>

                     <!-- Differentiations Management -->
                     <td class="px-8 py-8 align-top min-w-[220px] bg-amani-accent/5">
                        <div class="space-y-2">
                           <div v-for="(diff, dIndex) in row.differentiations" :key="dIndex"
                              class="group/token relative flex shadow-sm">
                              <input v-model="row.differentiations[dIndex]"
                                 class="w-full h-10 bg-white border border-amani-accent/10 rounded-xl px-4 text-[10px] font-black text-amani-accent  outline-none focus:ring-4 focus:ring-amani-accent/10" />
                              <button @click="row.differentiations.splice(dIndex, 1)"
                                 class="absolute -right-2 -top-2 opacity-0 group-hover/token:opacity-100 transition-opacity bg-white shadow-md rounded-full p-1 text-red-500 hover:scale-110">
                                 <X class="w-3 h-3" />
                              </button>
                           </div>
                           <button @click="addDiffPerDate(rIndex)"
                              class="w-full h-10 border-2 border-dashed border-amani-accent/20 rounded-xl flex items-center justify-center text-[9px] font-black uppercase  text-amani-accent hover:bg-white transition-all">+
                              DIFFÉRENCIATION</button>
                        </div>
                     </td>
                  </tr>
               </tbody>
            </table>
         </div>
      </div>

      <!-- Analytics Dashboard -->
      <div
         class="bg-white dark:bg-amani-dark-surface p-6 rounded-xl border border-slate-100 dark:border-amani-dark-border shadow-2xl relative overflow-hidden">
         <div class="absolute top-0 right-0 w-64 h-64 bg-amani-primary/5 rounded-bl-full"></div>
         <div class="flex items-center gap-4 mb-12">
            <TrendingUp class="w-6 h-6 text-amani-primary" />
            <h3 class="text-xs font-black uppercase  tracking-[0.2em] text-amani-primary">Trajectoire de
               Croissance & KPIs</h3>
         </div>
         <apexchart type="line" height="400" :options="chartOptions" :series="chartSeries" />
      </div>
   </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { PackageSearch, Plus, X, TrendingUp } from 'lucide-vue-next'

const productName = 'Panneau Solaire Gen-X'
const variables = ref(['Quantité', 'Prix', 'Marché touché', 'Prévision', 'Disponibilité'])

const tableData = ref([
   { date: '2025-10-01', values: { 'Quantité': 100, 'Prix': 850, 'Marché touché': 80, 'Prévision': 120, 'Disponibilité': 90 }, totalMarket: 200, differentiations: ['Efficacité > 23%', 'Garantie 25 ans'], similarities: ['Standard Européen'] },
   { date: '2025-11-01', values: { 'Quantité': 150, 'Prix': 820, 'Marché touché': 95, 'Prévision': 160, 'Disponibilité': 140 }, totalMarket: 250, differentiations: ['Nouveau Revêtement'], similarities: ['Standard Européen'] },
   { date: '2025-12-01', values: { 'Quantité': 220, 'Prix': 800, 'Marché touché': 120, 'Prévision': 250, 'Disponibilité': 200 }, totalMarket: 300, differentiations: ['Optimisation IO'], similarities: ['Standard Européen', 'ISO 9001'] }
])

const calculateMarketShare = (row) => row.totalMarket ? ((row.values['Quantité'] / row.totalMarket) * 100).toFixed(1) : 0

const addDate = () => {
   const last = tableData.value[tableData.value.length - 1]
   const newRow = { date: '', values: { ...last.values }, totalMarket: last.totalMarket, differentiations: [...last.differentiations], similarities: [...last.similarities] }
   tableData.value.push(newRow)
}

const addDiffPerDate = (ri) => tableData.value[ri].differentiations.push('')
const addSimPerDate = (ri) => tableData.value[ri].similarities.push('')
const sortTableByDate = () => tableData.value.sort((a, b) => new Date(a.date) - new Date(b.date))

const chartSeries = computed(() => variables.value.map(v => ({ name: v, data: tableData.value.map(r => r.values[v]) })))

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
