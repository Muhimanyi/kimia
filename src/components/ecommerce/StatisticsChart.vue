<template>
  <div
    class="rounded-xl border border-gray-200 bg-white px-5 pb-5 pt-5 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6 sm:pt-6"
  >
    <div class="flex flex-col gap-5 mb-6 sm:flex-row sm:justify-between">
      <div class="w-full">
        <h3 class="text-lg font-semibold text-gray-800 dark:text-white/90">Statistics</h3>
        <p class="mt-1 text-gray-500 text-theme-sm dark:text-gray-400">
          Target you’ve set for each month
        </p>
      </div>

      <div class="relative">
        <div class="inline-flex items-center gap-0.5 rounded-xl bg-gray-100 p-0.5 dark:bg-gray-900">
          <button
            v-for="option in options"
            :key="option.value"
            @click="selected = option.value"
            :class="[
              selected === option.value
                ? 'shadow-theme-xs text-gray-900 dark:text-white bg-white dark:bg-gray-800'
                : 'text-gray-500 dark:text-gray-400',
              'px-3 py-2 font-medium rounded-xl text-theme-sm hover:text-gray-900 hover:shadow-theme-xs dark:hover:bg-gray-800 dark:hover:text-white',
            ]"
          >
            {{ option.label }}
          </button>
        </div>
      </div>
    </div>
    
    <div class="max-w-full overflow-x-auto custom-scrollbar">
      <div id="chartThree" class="-ml-4 min-w-[1000px] xl:min-w-full pl-2">
        <div style="height: 310px;">
          <Line :data="chartData" :options="chartOptions" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, type Ref} from 'vue'

// 1. Imports nécessaires de vue-chartjs et Chart.js
import { Line } from 'vue-chartjs'
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  Filler,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
} from 'chart.js'
import type { ChartOptions } from 'chart.js' // Pour un typage strict complet si désiré

// 2. Enregistrement des composants requis
ChartJS.register(
  Title,
  Tooltip,
  Legend,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Filler
)

// --- SÉLECTEUR D'OPTIONS ---
const options = [
  { value: 'optionOne', label: 'Monthly' },
  { value: 'optionTwo', label: 'Quarterly' },
  { value: 'optionThree', label: 'Annually' },
]

const selected = ref('optionOne')

// --- COULEURS ET STRUCTURE ---
const primaryColor = '#465FFF'
const secondaryColor = '#9CB9FF'

// --- DONNÉES DU GRAPHIQUE ---
const chartData = ref({
  labels: [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ],
  datasets: [
    {
      label: 'Sales',
      data: [180, 190, 170, 160, 175, 165, 170, 205, 230, 210, 240, 235],
      borderColor: primaryColor,
      backgroundColor: primaryColor,
      pointRadius: 0,
      tension: 0.25,
      fill: { target: 'origin', above: 'rgba(70, 95, 255, 0.2)' },
    },
    {
      label: 'Revenue',
      data: [40, 30, 50, 40, 55, 40, 70, 100, 110, 120, 150, 140],
      borderColor: secondaryColor,
      backgroundColor: secondaryColor,
      pointRadius: 0,
      tension: 0.25,
      fill: { target: 'origin', above: 'rgba(156, 185, 255, 0.2)' },
    },
  ],
})

// --- OPTIONS DU GRAPHIQUE ---
// Utilisation de l'assertion de type 'as const' pour garantir la compatibilité des chaînes littérales
const chartOptions = ref({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      mode: 'index' as const, // 🚨 CORRECTION : Utilisation de 'as const' pour le typage littéral
      intersect: false,
    },
  },
  scales: {
    x: {
      grid: {
        display: false,
      },
      ticks: {
          display: true,
      }
    },
    y: {
      grid: {
        display: true,
        drawBorder: false,
      },
      ticks: {
        display: false,
      },
      beginAtZero: true,
    },
  },
}) as Ref<ChartOptions<'line'>> // Utilisation de Ref et ChartOptions pour un typage complet si nécessaire
</script>

<style scoped>
.custom-scrollbar {
  /* ... */
}
</style>
