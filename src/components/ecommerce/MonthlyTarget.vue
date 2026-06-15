<template>
  <div class="rounded-xl border border-gray-200 bg-gray-100 dark:border-gray-800 dark:bg-white/[0.03]">
    <div class="px-5 pt-5 bg-white shadow-default rounded-xl pb-11 dark:bg-gray-900 sm:px-6 sm:pt-6">
      <div class="flex justify-between">
        <div>
          <h3 class="text-lg font-semibold text-gray-800 dark:text-white/90">Monthly Target</h3>
          <p class="mt-1 text-gray-500 text-theme-sm dark:text-gray-400">
            Target you’ve set for each month
          </p>
        </div>
        <div>
          <DropdownMenu :menu-items="menuItems">
            <template #icon>
              </template>
          </DropdownMenu>
        </div>
      </div>
      
      <div class="relative max-h-[195px] flex justify-center items-center mt-6">
        <div id="chartTwo" class="h-full w-full max-w-[330px]">
          <Doughnut :data="chartData" :options="chartOptions" />
        </div>
        
        <div 
          class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center"
          style="pointer-events: none;"
        >
          <p class="text-[36px] font-semibold text-gray-900 dark:text-white leading-none">
            {{ props.value.toFixed(2) }}%
          </p>
        </div>

        <span
          class="absolute left-1/2 top-[85%] -translate-x-1/2 -translate-y-[85%] rounded-full bg-success-50 px-3 py-1 text-xs font-medium text-success-600 dark:bg-success-500/15 dark:text-success-500">+10%</span>
      </div>
      
      <p class="mx-auto mt-1.5 w-full max-w-[380px] text-center text-sm text-gray-500 sm:text-base">
        You earn $3287 today, it's higher than last month. Keep up your good work!
      </p>
    </div>

    </div>
</template>

<script setup lang="ts">
import { ref, computed, type Ref } from 'vue' // Ajout de type Ref pour la complétude
import DropdownMenu from '../common/DropdownMenu.vue'

// 1. Imports pour Chart.js (Doughnut)
import { Doughnut } from 'vue-chartjs'
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  ArcElement, // NÉCESSAIRE pour les graphiques Pie/Doughnut
} from 'chart.js'
import type { ChartOptions } from 'chart.js' // Pour le typage strict

// 2. Enregistrement des composants requis
ChartJS.register(Title, Tooltip, Legend, ArcElement)

// --- PROPS & MENU ---
const menuItems = [
  { label: 'View More', onClick: () => console.log('View More clicked') },
  { label: 'Delete', onClick: () => console.log('Delete clicked') },
]

const props = defineProps({
  value: {
    type: Number,
    default: 50.55, // Valeur de backend
  },
})

// --- COULEURS ET STRUCTURE ---
const primaryColor = '#465FFF' // Couleur de progression
const trackColor = '#E4E7EC' // Couleur de la piste (track)

// --- DONNÉES DU GRAPHIQUE (Doughnut) ---
// Doughnut Chart nécessite deux valeurs : la progression (props.value) et le reste (100 - progression)
const chartData = computed(() => ({
  labels: ['Progress', 'Remaining'],
  datasets: [
    {
      // [Progression, Reste]
      data: [props.value, 100 - props.value],
      backgroundColor: [primaryColor, trackColor],
      borderColor: ['transparent', 'transparent'],
      borderWidth: 0,
      circumference: 180, // Fait l'effet semi-circulaire (Radial Bar)
      rotation: -90,      // Commence par le haut
    },
  ],
}))

// --- OPTIONS DU GRAPHIQUE ---
const chartOptions = ref({
  responsive: true,
  maintainAspectRatio: false,
  cutout: '80%', // Simule hollow: size: '80%'
  plugins: {
    legend: {
      display: false, // Pas de légende
    },
    tooltip: {
      enabled: false, // Pas de tooltip (comme dans votre configuration Apex)
    },
  },
  // La simulation de lineCap: 'round' est gérée par la propriété borderCapStyle dans Chart.js,
  // mais elle est plus complexe à implémenter pour un Doughnut simple.
  // Pour une implémentation simple, on se concentre sur la forme.
}) as Ref<ChartOptions<'doughnut'>> // Typage strict pour Doughnut
</script>

<style scoped>
/* Conserver les styles existants */
</style>
