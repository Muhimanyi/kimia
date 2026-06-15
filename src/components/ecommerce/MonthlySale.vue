<template>
  <div
    class="overflow-hidden rounded-xl border border-gray-200 bg-white px-5 pt-5 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6 sm:pt-6"
  >
    <div class="flex items-center justify-between">
      <div class="flex gap-2 items-center">
        <h3 class="text-lg font-semibold text-gray-800 dark:text-white/90">Monthly Sales:</h3>
        <p class="p-2 font-semibold text-zinc-800 dark:text-white">Entreprise Mulose</p>
      </div>

      <div class="relative h-fit">
        <DropdownMenu :menu-items="menuItems">
          <template #icon>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M10.2441 6C10.2441 5.0335 11.0276 4.25 11.9941 4.25H12.0041C12.9706 4.25 13.7541 5.0335 13.7541 6C13.7541 6.9665 12.9706 7.75 12.0041 7.75H11.9941C11.0276 7.75 10.2441 6.9665 10.2441 6ZM10.2441 18C10.2441 17.0335 11.0276 16.25 11.9941 16.25H12.0041C12.9706 16.25 13.7541 17.0335 13.7541 18C13.7541 18.9665 12.9706 19.75 12.0041 19.75H11.9941C11.0276 19.75 10.2441 18.9665 10.2441 18ZM11.9941 10.25C11.0276 10.25 10.2441 11.0335 10.2441 12C10.2441 12.9665 11.0276 13.75 11.9941 13.75H12.0041C12.9706 13.75 13.7541 12.9665 13.7541 12C13.7541 11.0335 12.9706 10.25 12.0041 10.25H11.9941Z"
                fill="currentColor"
              />
            </svg>
          </template>
        </DropdownMenu>
      </div>
    </div>

    <div class="max-w-full overflow-x-auto custom-scrollbar">
      <div id="chartOne" class="-ml-5 min-w-[650px] xl:min-w-full pl-2">
        <div style="height: 180px;">
          <Bar :data="chartData" :options="chartOptions" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, type Ref } from 'vue'
import DropdownMenu from '../common/DropdownMenu.vue'

// 1. Imports nécessaires de vue-chartjs et Chart.js
import { Bar } from 'vue-chartjs'
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
} from 'chart.js'
import type { ChartOptions } from 'chart.js'

// 2. Enregistrement des composants requis pour le graphique à barres
ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale)

// --- CONFIGURATION ---
const menuItems = [
  { label: 'View More', onClick: () => console.log('View More clicked') },
  { label: 'Delete', onClick: () => console.log('Delete clicked') },
]

// --- COULEURS ET STRUCTURE ---
const primaryColor = '#465fff' // Couleur de la barre

// --- DONNÉES DU GRAPHIQUE ---
const chartData = ref({
  labels: [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ],
  datasets: [
    {
      label: 'Sales',
      data: [168, 385, 201, 298, 187, 195, 291, 110, 215, 390, 280, 112],
      backgroundColor: primaryColor,
      borderRadius: 5, // Simule borderRadius: 5
      barPercentage: 0.39, // Simule columnWidth: '39%'
      categoryPercentage: 0.8, // Laisse de l'espace entre les barres
    },
  ],
})

// --- OPTIONS DU GRAPHIQUE ---
const chartOptions = ref({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: true, // legend.show: true
      position: 'top' as const,
      align: 'start' as const, // Simule horizontalAlign: 'left'
      labels: {
        font: {
          family: 'Outfit',
        },
        usePointStyle: true,
        boxWidth: 8,
        boxHeight: 8,
      },
    },
    tooltip: {
      enabled: true,
      mode: 'index' as const, // Correction du typage strict
      intersect: false,
    },
  },
  scales: {
    x: {
      // Simule xaxis.axisBorder: show: false & axisTicks: show: false
      grid: {
        display: false,
      },
      ticks: {
          display: true,
      }
    },
    y: {
      // Simule yaxis.title: false et grid.yaxis.lines: show: true
      title: {
        display: false,
      },
      grid: {
        display: true,
      },
      ticks: {
          display: true,
      }
    },
  },
}) as Ref<ChartOptions<'bar'>>

onMounted(() => {
  // Aucune manipulation DOM spécifique ici n'est nécessaire pour Chart.js
})
</script>
