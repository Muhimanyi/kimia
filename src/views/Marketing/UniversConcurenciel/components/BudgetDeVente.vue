<template>
  <div class="p-4 bg-[#f8fafc] dark:bg-amani-dark-bg min-h-screen space-y-6 transition-colors duration-500">

    <!-- Premium Header -->
    <div
      class="flex flex-col md:flex-row justify-between items-center gap-6 bg-white dark:bg-amani-dark-surface p-4 rounded-xl border border-slate-100 dark:border-amani-dark-border shadow-xl shadow-amani-primary/5">
      <div class="flex items-center gap-6">
        <div
          class="w-16 h-16 bg-amani-primary text-white rounded-xl flex items-center justify-center shadow-2xl shadow-amani-primary/20">
          <Calculator class="w-8 h-8" />
        </div>
        <div>
          <h1 class="text-2xl font-black uppercase  tracking-tighter text-amani-primary dark:text-white leading-none">
            Prévisions & Budget de Vente</h1>
          <p class="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] mt-2">Projection mensuelle du
            Chiffre d'Affaires</p>
        </div>
      </div>

      <div
        class="flex items-center gap-4 bg-slate-50 dark:bg-amani-dark-bg px-6 py-3 rounded-xl border border-slate-100 dark:border-amani-dark-border">
        <span class="text-[10px] font-black uppercase text-slate-400 tracking-widest ">Année Fiscale
          2024-2025</span>
      </div>
    </div>

    <!-- The Budget Matrix -->
    <div
      class="bg-white dark:bg-amani-dark-surface rounded-xl border border-slate-100 dark:border-amani-dark-border shadow-2xl overflow-hidden">
      <div class="overflow-x-auto no-scrollbar">
        <table class="w-full border-collapse border-separate border-spacing-0">
          <thead>
            <tr class="bg-amani-primary text-white">
              <th
                class="sticky left-0 z-30 bg-amani-primary px-8 py-6 text-left text-[9px] font-black uppercase tracking-widest  border-r border-white/10 min-w-[200px]">
                Article / Flux</th>
              <th
                class="px-6 py-6 text-left text-[9px] font-black uppercase tracking-widest  border-r border-white/10 min-w-[120px]">
                Indicateur</th>
              <th v-for="month in months" :key="month"
                class="px-6 py-6 text-center text-[9px] font-black uppercase tracking-widest  border-r border-white/10 min-w-[100px]">
                {{ month }}
              </th>
              <th class="px-8 py-6 text-center text-[9px] font-black uppercase tracking-widest  bg-amani-accent">
                CA Annuel</th>
            </tr>
          </thead>

          <tbody class="divide-y divide-slate-100 dark:divide-amani-dark-border">
            <template v-for="(p, pIdx) in productsBudget" :key="pIdx">
              <!-- QUANTITY ROW -->
              <tr class="group/row hover:bg-slate-50/30 transition-colors">
                <td
                  class="sticky left-0 z-20 bg-white dark:bg-amani-dark-surface px-8 py-6 border-r border-slate-100 dark:border-amani-dark-border"
                  rowspan="3">
                  <div class="flex items-center gap-3">
                    <div
                      class="w-8 h-8 rounded-xl bg-amani-primary/5 flex items-center justify-center text-amani-primary">
                      <Package class="w-4 h-4" />
                    </div>
                    <span class="text-xs font-black uppercase  text-amani-primary dark:text-white">{{ p.nom
                      }}</span>
                  </div>
                </td>
                <td
                  class="px-6 py-6 bg-slate-50/50 dark:bg-amani-dark-bg/20 border-r border-slate-100 dark:border-amani-dark-border">
                  <span class="text-[9px] font-black uppercase  text-slate-400">Quantité</span>
                </td>
                <td v-for="month in months" :key="'q' + month"
                  class="px-4 py-4 border-r border-slate-100 dark:border-amani-dark-border">
                  <div @mouseenter="hoverCell.p = pIdx; hoverCell.m = month"
                    @mouseleave="hoverCell.p = null; hoverCell.m = null" class="space-y-2">
                    <div class="flex flex-wrap gap-1">
                      <div v-for="(val, idx) in p.quantities[month]" :key="idx"
                        :class="idx === 0 ? 'bg-amani-primary text-white' : 'bg-slate-100 text-slate-500'"
                        class="px-1.5 py-0.5 rounded-xl text-[8px] font-black  shadow-sm">
                        {{ val >= 0 ? '+' + val : val }}
                      </div>
                    </div>

                    <!-- Inline Add -->
                    <transition name="fade">
                      <div v-if="hoverCell.p === pIdx && hoverCell.m === month" class="relative group/input">
                        <input v-model.number="tempValue" @keyup.enter="addQuantity(p, month)"
                          @blur="addQuantity(p, month)" type="number" placeholder="+"
                          class="w-full h-8 bg-slate-50 border border-amani-accent/30 rounded-xl px-2 text-[9px] font-black  outline-none focus:ring-2 focus:ring-amani-accent/20" />
                        <div class="absolute right-2 top-1/2 -translate-y-1/2 text-amani-accent animate-pulse">
                          <Plus class="w-3 h-3" />
                        </div>
                      </div>
                    </transition>

                    <div class="pt-2 border-t border-slate-50 text-[10px] font-black text-center  transition-colors"
                      :class="totalClass(p, month)">
                      {{ totalQuantity(p, month) }} units
                    </div>
                  </div>
                </td>
                <td rowspan="3"
                  class="px-8 py-6 text-center border-l-4 border-amani-accent/20 bg-slate-50 dark:bg-amani-dark-bg/30">
                  <div class="text-[10px] font-bold text-slate-400 uppercase  mb-1">C.A Prévu Annuel</div>
                  <div class="text-sm font-black text-amani-primary dark:text-white  tracking-tighter">{{
                    formatCurrency(totalAnnual(p)) }}</div>
                </td>
              </tr>

              <!-- PRICE ROW -->
              <tr class="group/row hover:bg-slate-50/30 transition-colors">
                <td
                  class="px-6 py-6 bg-slate-50/50 dark:bg-amani-dark-bg/20 border-r border-slate-100 dark:border-amani-dark-border">
                  <span class="text-[9px] font-black uppercase  text-slate-400">Prix Unit. ($)</span>
                </td>
                <td v-for="month in months" :key="'p' + month"
                  class="px-4 py-4 border-r border-slate-100 dark:border-amani-dark-border">
                  <input type="number" v-model.number="p.prices[month]"
                    class="w-full h-10 bg-white dark:bg-amani-dark-surface border border-slate-100 dark:border-amani-dark-border rounded-xl px-3 text-right text-xs font-black  text-amani-accent outline-none focus:ring-4 focus:ring-amani-accent/5 ring-inset" />
                </td>
              </tr>

              <!-- CA ROW -->
              <tr class="bg-amani-primary/5 hover:bg-amani-primary/10 transition-colors">
                <td class="px-6 py-4 border-r border-slate-100 dark:border-amani-dark-border">
                  <span class="text-[9px] font-black uppercase  text-amani-primary">Chiffre Affaires</span>
                </td>
                <td v-for="month in months" :key="'ca' + month"
                  class="px-4 py-4 border-r border-slate-100 dark:border-amani-dark-border text-center">
                  <span class="text-xs font-black text-amani-primary ">{{ formatCurrency(ca(p, month)) }}</span>
                </td>
              </tr>
            </template>
          </tbody>

          <!-- TOTAL FOOTER -->
          <tfoot class="z-30">
            <tr class="bg-amani-primary text-white shadow-2xl">
              <td colspan="2" class="px-8 py-8">
                <div class="flex items-center gap-4">
                  <div class="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                    <BarChart3 class="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 class="text-xs font-black uppercase  tracking-widest leading-none">Somme Consolidée</h4>
                    <p class="text-[7px] font-medium uppercase tracking-[0.4em] opacity-60 mt-1">Projection Globale de
                      l'Analyse
                    </p>
                  </div>
                </div>
              </td>
              <td v-for="month in months" :key="'total-' + month"
                class="px-6 py-8 text-center border-r border-white/10">
                <div class="text-[9px] font-bold opacity-50 uppercase  mb-1">{{ month }}</div>
                <div class="text-xs font-black ">{{ formatCurrency(totalCA(month)) }}</div>
              </td>
              <td class="px-8 py-8 text-center bg-amani-accent">
                <div class="text-[10px] font-black uppercase  tracking-widest mb-1 shadow-sm">Total Annuel</div>
                <div class="text-xl font-black  tracking-tighter">{{ formatCurrency(totalCAAnnual) }}</div>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, computed } from 'vue'
import { Calculator, Package, BarChart3, Plus, ArrowRight } from 'lucide-vue-next'

const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc']

const productsBudget = reactive([
  {
    nom: 'Panneau Solaire Mono 400W',
    quantities: Object.fromEntries(months.map(m => [m, [250, -20, 45]])),
    prices: Object.fromEntries(months.map(m => [m, 85]))
  },
  {
    nom: 'Onduleur Hybride 5kVA',
    quantities: Object.fromEntries(months.map(m => [m, [80, 15]])),
    prices: Object.fromEntries(months.map(m => [m, 1200]))
  }
])

const tempValue = ref(null)
const hoverCell = reactive({ p: null, m: null })

const addQuantity = (product, month) => {
  if (tempValue.value !== null && !isNaN(tempValue.value)) {
    product.quantities[month].push(tempValue.value)
    tempValue.value = null
    hoverCell.p = null
    hoverCell.m = null
  }
}

const totalQuantity = (product, month) => {
  const base = product.quantities[month][0] || 0
  const extra = product.quantities[month].slice(1).reduce((s, v) => s + v, 0)
  return base + extra
}

const totalClass = (product, month) => {
  const total = totalQuantity(product, month)
  const base = product.quantities[month][0] || 0
  if (total > base) return 'text-emerald-500'
  if (total < base) return 'text-red-500'
  return 'text-slate-400'
}

const ca = (product, month) => totalQuantity(product, month) * (Number(product.prices[month]) || 0)

const totalAnnual = (product) => months.reduce((sum, m) => sum + ca(product, m), 0)
const totalCA = (month) => productsBudget.reduce((sum, p) => sum + ca(p, month), 0)
const totalCAAnnual = computed(() => productsBudget.reduce((sum, p) => sum + totalAnnual(p), 0))

const formatCurrency = (val) => {
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(val)
}
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
