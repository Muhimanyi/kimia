<template>
   <div class="p-6 lg:p-6 bg-[#f8fafc] dark:bg-amani-dark-bg min-h-screen space-y-12 transition-colors duration-500">

      <!-- Premium Header -->
      <div
         class="flex flex-col md:flex-row justify-between items-center gap-6 bg-white dark:bg-amani-dark-surface p-6 rounded-xl border border-slate-100 dark:border-amani-dark-border shadow-xl shadow-amani-primary/5">
         <div class="flex items-center gap-6">
            <div
               class="w-16 h-16 bg-amani-primary text-white rounded-xl flex items-center justify-center shadow-2xl shadow-amani-primary/20">
               <Globe2 class="w-8 h-8" />
            </div>
            <div>
               <h1
                  class="text-2xl font-black uppercase  tracking-tighter text-amani-primary dark:text-white leading-none">
                  Prévisions Marché Global</h1>
               <p class="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] mt-2">Projection dynamique du
                  potentiel sectoriel</p>
            </div>
         </div>
      </div>

      <!-- Forecast Entry Form -->
      <div
         class="bg-white dark:bg-amani-dark-surface p-6 rounded-xl border border-slate-100 dark:border-amani-dark-border shadow-2xl relative overflow-hidden">
         <div class="absolute top-0 right-0 w-48 h-48 bg-amani-primary/5 rounded-bl-full"></div>
         <h3
            class="text-xs font-black uppercase  tracking-widest text-amani-primary dark:text-white mb-8 border-l-4 border-amani-accent pl-4">
            Nouveau Jalon de Prévision</h3>

         <div class="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-7 gap-6">
            <div class="space-y-2 lg:col-span-1">
               <label class="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-2">Date Cible</label>
               <input type="date" v-model="newForecast.date"
                  class="w-full h-12 bg-slate-50 dark:bg-amani-dark-bg border border-slate-100 dark:border-amani-dark-border rounded-xl px-4 text-xs font-bold  outline-none focus:ring-4 focus:ring-amani-primary/5" />
            </div>
            <div class="space-y-2">
               <label class="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-2">Marché Min.</label>
               <input v-model.number="newForecast.minimal" type="number" placeholder="0"
                  class="w-full h-12 bg-slate-50 dark:bg-amani-dark-bg border border-slate-100 dark:border-amani-dark-border rounded-xl px-4 text-xs font-bold  outline-none focus:ring-4 focus:ring-amani-primary/5" />
            </div>
            <div class="space-y-2">
               <label class="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-2">Marché Pot.</label>
               <input v-model.number="newForecast.potentiel" type="number" placeholder="0"
                  class="w-full h-12 bg-slate-50 dark:bg-amani-dark-bg border border-slate-100 dark:border-amani-dark-border rounded-xl px-4 text-xs font-bold  outline-none focus:ring-4 focus:ring-amani-primary/5" />
            </div>
            <div class="space-y-2">
               <label class="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-2">Marché Dispo.</label>
               <input v-model.number="newForecast.disponible" type="number" placeholder="0"
                  class="w-full h-12 bg-slate-50 dark:bg-amani-dark-bg border border-slate-100 dark:border-amani-dark-border rounded-xl px-4 text-xs font-bold  outline-none focus:ring-4 focus:ring-amani-primary/5" />
            </div>
            <div class="space-y-2">
               <label class="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-2">Cible Visée</label>
               <input v-model.number="newForecast.vise" type="number" placeholder="0"
                  class="w-full h-12 bg-slate-50 dark:bg-amani-dark-bg border border-slate-100 dark:border-amani-dark-border rounded-xl px-4 text-xs font-bold  outline-none focus:ring-4 focus:ring-amani-primary/5" />
            </div>
            <div class="space-y-2">
               <label class="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-2">Touché (Réel)</label>
               <input v-model.number="newForecast.touche" type="number" placeholder="0"
                  class="w-full h-12 bg-slate-50 dark:bg-amani-dark-bg border border-slate-100 dark:border-amani-dark-border rounded-xl px-4 text-xs font-bold  outline-none focus:ring-4 focus:ring-amani-accent/5" />
            </div>
            <div class="flex items-end">
               <button @click="addForecast"
                  class="w-full h-12 bg-amani-primary text-white rounded-xl font-black uppercase  text-[10px] tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-amani-primary/20 flex items-center justify-center gap-2">
                  <Plus class="w-4 h-4" /> Ajouter
               </button>
            </div>
         </div>
      </div>

      <!-- Market Evolution Visualization -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">

         <!-- Forecast DataTable -->
         <div
            class="lg:col-span-1 bg-white dark:bg-amani-dark-surface rounded-xl border border-slate-100 dark:border-amani-dark-border shadow-xl overflow-hidden">
            <div
               class="p-6 bg-slate-50/50 dark:bg-amani-dark-bg/30 border-b border-slate-100 dark:border-amani-dark-border">
               <h3 class="text-xs font-black uppercase  tracking-widest text-amani-primary dark:text-white">
                  Récapitulatif des Jalons</h3>
            </div>
            <div
               class="divide-y divide-slate-100 dark:divide-amani-dark-border max-h-[500px] overflow-y-auto no-scrollbar">
               <div v-for="(f, idx) in forecasts" :key="idx" class="p-6 hover:bg-slate-50 transition-colors group">
                  <div class="flex justify-between items-center mb-4">
                     <span
                        class="text-[10px] font-black text-amani-primary bg-amani-primary/5 px-3 py-1 rounded-full uppercase  tracking-widest">{{
                        f.date }}</span>
                     <button @click="removeForecast(idx)"
                        class="p-2 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all">
                        <Trash2 class="w-4 h-4" />
                     </button>
                  </div>
                  <div class="grid grid-cols-2 gap-4">
                     <div>
                        <p class="text-[8px] font-black uppercase text-slate-400 mb-1">Cible Visée</p>
                        <p class="text-xs font-black  text-slate-600 dark:text-slate-300">{{ f.vise }} units</p>
                     </div>
                     <div class="text-right">
                        <p class="text-[8px] font-black uppercase text-slate-400 mb-1">Taux Capture</p>
                        <p class="text-xs font-black  text-amani-accent">{{ ((f.touche * 100) / f.vise).toFixed(1) }}%</p>
                     </div>
                  </div>
               </div>
            </div>
         </div>

         <!-- Analytics Chart -->
         <div
            class="lg:col-span-2 bg-white dark:bg-amani-dark-surface p-6 rounded-xl border border-slate-100 dark:border-amani-dark-border shadow-2xl relative overflow-hidden">
            <div class="flex items-center justify-between mb-10">
               <div class="flex items-center gap-3">
                  <TrendingUp class="w-5 h-5 text-amani-accent" />
                  <h3 class="text-xs font-black uppercase  tracking-widest text-amani-primary dark:text-white">Courbe
                     d'Expansion du Marché</h3>
               </div>
               <div class="flex gap-4">
                  <div class="flex items-center gap-2">
                     <div class="w-3 h-3 rounded-full bg-amani-primary"></div>
                     <span class="text-[8px] font-black uppercase text-slate-400 ">Cible</span>
                  </div>
                  <div class="flex items-center gap-2">
                     <div class="w-3 h-3 rounded-full bg-amani-accent"></div>
                     <span class="text-[8px] font-black uppercase text-slate-400 ">Prevision</span>
                  </div>
               </div>
            </div>

            <VueApexCharts :options="chartOptions" :series="chartSeries" type="line" height="400" />
         </div>
      </div>
   </div>
</template>

<script setup>
import { reactive, computed } from 'vue'
import VueApexCharts from 'vue3-apexcharts'
import { Globe2, Plus, Trash2, TrendingUp } from 'lucide-vue-next'

const forecasts = reactive([
   { date: '2025-11-01', minimal: 4000, potentiel: 5000, prevision: 4500, disponible: 4800, vise: 4600, touche: 4500 },
   { date: '2025-12-01', minimal: 4200, potentiel: 5200, prevision: 5000, disponible: 5500, vise: 5300, touche: 5200 },
])

const newForecast = reactive({ date: '', minimal: null, potentiel: null, prevision: null, disponible: null, vise: null, touche: null })

const addForecast = () => {
   if (!newForecast.date || !newForecast.vise) return
   forecasts.push({ ...newForecast })
   Object.keys(newForecast).forEach(k => newForecast[k] = null)
   forecasts.sort((a, b) => new Date(a.date) - new Date(b.date))
}

const removeForecast = (idx) => {
   forecasts.splice(idx, 1)
}

const chartSeries = computed(() => [
   { name: 'Potentiel', data: forecasts.map((f) => f.potentiel) },
   { name: 'Prévision', data: forecasts.map((f) => f.prevision) },
   { name: 'Cible Visée', data: forecasts.map((f) => f.vise) },
   { name: 'Touché Réel', data: forecasts.map((f) => f.touche) },
])

const chartOptions = computed(() => ({
   chart: { type: 'line', toolbar: { show: false }, animations: { enabled: true, easing: 'easeinout' } },
   stroke: { curve: 'smooth', width: [2, 4, 2, 4], dashArray: [0, 0, 5, 0] },
   markers: { size: 6, strokeColors: '#fff', strokeWidth: 3, hover: { size: 8 } },
   xaxis: {
      categories: forecasts.map((f) => f.date),
      labels: { style: { colors: '#94a3b8', fontSize: '10px', fontWeight: 900 } }
   },
   yaxis: { labels: { style: { colors: '#94a3b8', fontSize: '10px', fontWeight: 700 } } },
   colors: ['#3F5EB5', '#f67043', '#10b981', '#3b82f6'],
   legend: { show: false },
   grid: { borderColor: '#f1f5f9', strokeDashArray: 4 },
   tooltip: { shared: true, theme: 'dark' }
}))
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
   display: none;
}
</style>
