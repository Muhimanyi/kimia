<template>
  <div class="space-y-12 animate-fade-in">
    <div v-for="ucr in data.UCR" :key="ucr.nominamtion"
      class="mb-12 rounded-xl border border-slate-100 dark:border-amani-dark-border bg-white dark:bg-amani-dark-surface shadow-2xl shadow-amani-primary/5 overflow-hidden">

      <!-- Header Dashboard -->
      <div
        class="p-6 border-b border-slate-100 dark:border-amani-dark-border flex flex-col md:flex-row justify-between items-center gap-6 bg-slate-50/50 dark:bg-amani-dark-bg/30">
        <div class="flex items-center gap-6">
          <div
            class="w-16 h-16 bg-amani-primary text-white rounded-xl flex items-center justify-center shadow-xl shadow-amani-primary/20">
            <Sword class="w-8 h-8" />
          </div>
          <div>
            <h2 class="text-2xl font-black uppercase  tracking-tighter text-amani-primary dark:text-white leading-none">
              {{ ucr.nominamtion }}
            </h2>
            <p class="text-[9px] font-bold text-slate-400 mt-2 uppercase tracking-[0.4em]  leading-none">Analyse
              Comparative & Veille Concurrentielle</p>
          </div>
        </div>

        <div
          class="flex items-center gap-4 bg-white/80 dark:bg-amani-dark-bg/40 px-6 py-3 rounded-xl border border-slate-100 dark:border-amani-dark-border backdrop-blur-sm shadow-sm">
          <BarChart3 class="w-4 h-4 text-amani-accent" />
          <span class="text-[10px] font-black uppercase  tracking-widest text-slate-500">{{ ucr.concurents.length
          }} Concurrents Identifiés</span>
        </div>
      </div>

      <div class="p-6 lg:p-6">
        <!-- Interactive Matrix -->
        <div
          class="overflow-x-auto mb-14 border border-slate-100 dark:border-amani-dark-border rounded-xl shadow-inner bg-slate-50/30 no-scrollbar">
          <table class="min-w-full border-collapse border-separate border-spacing-0">
            <thead>
              <tr class="bg-amani-primary text-white">
                <th
                  class="px-10 py-8 text-left text-[10px] font-black uppercase tracking-widest  border-r border-white/10 min-w-[240px]">
                  Espace Concurrentiel</th>
                <th v-for="(v, k) in ucr.concurents[0]?.variables" :key="k"
                  class="px-8 py-8 text-center border-r border-white/10 relative group">
                  <div class="flex flex-col items-center gap-2">
                    <span class="text-[9px] font-black uppercase  tracking-widest">{{ k }}</span>
                    <button @click="supprimerColonne(ucr, k)"
                      class="absolute -top-2 right-2 opacity-0 group-hover:opacity-100 p-1.5 bg-red-500 text-white rounded-full transition-all hover:scale-110 shadow-lg">
                      <X class="w-3 h-3" />
                    </button>
                  </div>
                </th>
                <th class="px-8 py-8 text-center bg-white/10 backdrop-blur-md">
                  <button @click="openModalCol(ucr)"
                    class="w-12 h-12 bg-white text-amani-primary rounded-xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-xl shadow-white/10 mx-auto">
                    <Plus class="w-6 h-6" />
                  </button>
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 dark:divide-amani-dark-border bg-white dark:bg-amani-dark-surface">
              <tr v-for="(conc, j) in ucr.concurents" :key="j" class="group/row hover:bg-slate-50/50 transition-colors">
                <td class="px-10 py-6 border-r border-slate-50 dark:border-amani-dark-border">
                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-4">
                      <div
                        class="w-2 h-10 bg-amani-primary/20 rounded-full group-hover/row:bg-amani-primary transition-colors">
                      </div>
                      <input v-model="conc.nomination"
                        class="bg-transparent text-xs font-black uppercase  text-amani-primary dark:text-white outline-none focus:ring-4 focus:ring-amani-primary/5 rounded-xl px-4 h-10 w-full" />
                    </div>
                    <button @click="supprimerLigne(ucr, j)"
                      class="opacity-0 group-hover/row:opacity-100 p-2 text-slate-200 hover:text-red-500 transition-all">
                      <Trash2 class="w-4 h-4" />
                    </button>
                  </div>
                </td>
                <td v-for="(val, key) in conc.variables" :key="key"
                  class="px-8 py-6 text-center border-r border-slate-50 dark:border-amani-dark-border">
                  <div class="space-y-2 group/input">
                    <input v-model.number="conc.variables[key]" type="number"
                      class="w-24 h-11 bg-slate-50 dark:bg-amani-dark-bg border border-slate-100 dark:border-amani-dark-border rounded-xl text-center text-xs font-black  text-amani-accent outline-none focus:ring-4 focus:ring-amani-accent/10 focus:border-amani-accent transition-all ring-inset" />
                    <input v-model="conc.legende[key]" placeholder="LÉGENDE..."
                      class="w-full text-[8px] font-bold text-center  text-slate-300 uppercase tracking-widest bg-transparent outline-none border-b border-transparent focus:border-slate-200" />
                  </div>
                </td>
                <td class="px-8 py-6 text-center bg-slate-50/20 dark:bg-amani-dark-bg/10">
                  <!-- Contextual Meta if needed -->
                </td>
              </tr>
            </tbody>
            <tfoot>
              <tr>
                <td colspan="100%" class="p-6">
                  <button @click="addLigne(ucr)"
                    class="w-full h-16 border-2 border-dashed border-slate-200 dark:border-amani-dark-border rounded-xl text-[10px] font-black uppercase  text-slate-400 hover:border-amani-primary hover:text-amani-primary hover:bg-amani-primary/5 transition-all flex items-center justify-center gap-3 group">
                    <Plus class="w-5 h-5 group-hover:rotate-90 transition-transform" /> Enrôler un Nouveau Concurrent
                    dans la Matrice
                  </button>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        <!-- Analytical Visualization Dashboard -->
        <div
          class="relative p-6 bg-white dark:bg-amani-dark-surface rounded-xl border border-slate-100 dark:border-amani-dark-border shadow-2xl overflow-hidden mt-12">
          <div class="absolute top-0 right-0 w-64 h-64 bg-amani-primary/5 rounded-bl-full"></div>
          <div class="flex items-center justify-between mb-12">
            <div class="flex items-center gap-4">
              <div
                class="w-12 h-12 bg-amani-accent text-white rounded-xl flex items-center justify-center shadow-lg shadow-amani-accent/20">
                <PieChart class="w-6 h-6" />
              </div>
              <div>
                <h3
                  class="text-sm font-black uppercase  tracking-widest text-amani-primary dark:text-white leading-none">
                  Diagnostic Visuel</h3>
                <p class="text-[8px] font-black uppercase tracking-[0.3em] text-slate-400 mt-2">Projection des variables
                  de performance</p>
              </div>
            </div>
            <div class="hidden md:flex gap-4">
              <div class="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-xl">
                <div class="w-2 h-2 rounded-full bg-amani-primary"></div>
                <span class="text-[8px] font-black uppercase text-slate-400">Scale : 0-10</span>
              </div>
            </div>
          </div>

          <VueApexCharts :options="getComparisonOptions(ucr)" :series="getComparisonSeries(ucr)" type="bar"
            height="420" />
        </div>
      </div>
    </div>

    <!-- Modal Nouvelle Variable -->
    <transition name="fade-scale">
      <div v-if="openModalVariable"
        class="fixed inset-0 backdrop-blur-xl bg-amani-primary/20 flex items-center justify-center z-[100]"
        @click.self="openModalVariable = false">
        <div
          class="bg-white/95 dark:bg-gray-900 rounded-xl p-6 w-full max-w-lg shadow-2xl border border-white dark:border-amani-dark-border relative overflow-hidden">
          <div class="absolute top-0 left-0 w-full h-1.5 bg-amani-accent"></div>
          <div class="flex items-center gap-4 mb-10">
            <div
              class="w-14 h-14 bg-amani-accent text-white rounded-xl flex items-center justify-center shadow-xl shadow-amani-accent/20">
              <Plus class="w-7 h-7" />
            </div>
            <div>
              <h3
                class="text-2xl font-black uppercase  tracking-tighter text-amani-primary dark:text-white leading-none">
                Nouvel Axe</h3>
              <p class="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-2 ">Ajouter une métrique
                de comparaison stratégique</p>
            </div>
          </div>

          <div class="space-y-6">
            <div class="space-y-2">
              <label class="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-4 ">Nom de la
                variable</label>
              <input v-model="nouvelleVariable" @keyup.enter="ajouterVariable" placeholder="NOTORIÉTÉ, PRIX, SAV..."
                class="h-16 w-full bg-slate-50 dark:bg-amani-dark-bg border border-slate-100 rounded-xl px-8 text-sm font-black  text-amani-primary outline-none focus:ring-4 focus:ring-amani-accent/5 focus:border-amani-accent transition-all ring-inset shadow-inner" />
            </div>

            <div class="flex gap-4 pt-6">
              <button @click="openModalVariable = false"
                class="flex-1 h-14 bg-slate-100 text-slate-500 rounded-xl font-black uppercase  text-[10px] tracking-widest">Annuler</button>
              <button @click="ajouterVariable"
                class="flex-1 h-14 bg-amani-primary text-white rounded-xl font-black uppercase  text-[10px] tracking-widest shadow-xl shadow-amani-primary/20">Valider
                l'Ajout</button>
            </div>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import VueApexCharts from 'vue3-apexcharts'
import { X, Plus, Trash2, BarChart3, Sword, PieChart } from 'lucide-vue-next'

const props = defineProps({
  data: {
    type: Object,
    required: true
  }
})

const openModalVariable = ref(false)
const nouvelleVariable = ref('')
const currentUCR = ref(null)

const getComparisonSeries = (ucr) => {
  if (!ucr.concurents.length) return []
  const vars = Object.keys(ucr.concurents[0].variables)
  return vars.map((v) => ({
    name: v.toUpperCase(),
    data: ucr.concurents.map((c) => (typeof c.variables[v] === 'number' ? c.variables[v] : 0)),
  }))
}

const getComparisonOptions = (ucr) => ({
  chart: { type: 'bar', stacked: false, toolbar: { show: false }, animations: { enabled: true, easing: 'easeinout' } },
  plotOptions: { bar: { horizontal: false, columnWidth: '32%', borderRadius: 10, dataLabels: { position: 'top' } } },
  dataLabels: { enabled: false },
  stroke: { show: true, width: 2, colors: ['transparent'] },
  xaxis: {
    categories: ucr.concurents.map((c) => c.nomination),
    labels: { style: { colors: '#94a3b8', fontSize: '10px', fontWeight: 900 } }
  },
  yaxis: { labels: { style: { colors: '#94a3b8', fontSize: '10px', fontWeight: 700 } } },
  colors: ['#3F5EB5', '#f67043', '#10b981', '#3b82f6', '#8b5cf6'],
  legend: { position: 'top', horizontalAlign: 'right', fontFamily: 'Inter', fontWeight: 900, fontSize: '10px', labels: { colors: '#64748b' } },
  grid: { borderColor: '#f1f5f9', strokeDashArray: 4 },
  tooltip: { theme: 'dark', shared: true }
})

const addLigne = (ucr) => {
  if (!ucr.concurents.length) return
  const newConc = { nomination: 'CONCURRENT GAMMA', variables: {}, legende: {} }
  Object.keys(ucr.concurents[0].variables).forEach((k) => {
    newConc.variables[k] = null
    newConc.legende[k] = ''
  })
  ucr.concurents.push(newConc)
}

const supprimerLigne = (ucr, idx) => ucr.concurents.splice(idx, 1)

const openModalCol = (ucr) => {
  currentUCR.value = ucr
  nouvelleVariable.value = ''
  openModalVariable.value = true
}

const ajouterVariable = () => {
  if (!currentUCR.value || !nouvelleVariable.value.trim()) return
  const varName = nouvelleVariable.value.trim()
  currentUCR.value.concurents.forEach((c) => {
    if (!c.variables) c.variables = {}
    if (!c.legende) c.legende = {}
    c.variables[varName] = null
    c.legende[varName] = ''
  })
  openModalVariable.value = false; nouvelleVariable.value = ''
}

const supprimerColonne = (ucr, key) => ucr.concurents.forEach((c) => delete c.variables[key])
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}

.fade-scale-enter-active,
.fade-scale-leave-active {
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.fade-scale-enter-from,
.fade-scale-leave-to {
  opacity: 0;
  transform: scale(0.95);
}
</style>
