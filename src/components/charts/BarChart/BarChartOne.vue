<template>
  <div class="max-w-full overflow-x-auto custom-scrollbar">
    <div id="chartOne" class="-ml-5 min-w-[650px] xl:min-w-full pl-2">
      <Bar
        :data="chartData"
        :options="chartOptions"
        :height="180" 
      />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
// Importations de Chart.js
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

// Enregistrement des éléments nécessaires pour les graphiques à barres
ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale)

// --- 1. DONNÉES DU GRAPHIQUE (Series) ---
// Structure Chart.js : L'objet de données est séparé : labels pour X, datasets pour les séries
const chartData = ref({
  labels: [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ],
  datasets: [
    {
      label: 'Sales', // Équivalent à 'name' dans ApexCharts
      data: [168, 385, 201, 298, 187, 195, 291, 110, 215, 390, 280, 112], // Les données de la série
      backgroundColor: '#465fff', // Couleur de la barre
      borderRadius: 5, // Arrondi des barres
      borderSkipped: false, // Assure que toutes les barres sont dessinées avec un arrondi
    },
  ],
})

// --- 2. OPTIONS DU GRAPHIQUE ---
// Traduction des options ApexCharts vers Chart.js
const chartOptions = ref({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: true, // Équivalent à show: true
      position: 'top',
      align: 'start', // Équivalent à horizontalAlign: 'left'
      labels: {
        font: {
          family: 'Outfit',
        },
        usePointStyle: true, // Pour utiliser un style de marqueur personnalisé
        boxWidth: 8, // Taille du marqueur
        boxHeight: 8, // Taille du marqueur
      },
    },
    tooltip: {
        enabled: true,
        // La fonction formatter est gérée différemment, mais peut être personnalisée.
        // Ici, nous laissons le format par défaut de Chart.js
    }
  },
  scales: {
    x: {
      grid: {
        display: false, // Enlève les lignes de la grille sur l'axe X
      },
      ticks: {
        // Pour enlever axisBorder / axisTicks show: false
        display: true, 
      }
    },
    y: {
      beginAtZero: true,
      // yaxis.title: false et grid.yaxis.lines: show: true
      title: {
        display: false,
      },
      grid: {
        display: true, // Affiche les lignes horizontales
      },
      // Cache les ticks de l'axe Y si vous voulez une approche similaire à Apex
      ticks: {
        display: false // Supprime les étiquettes de valeur sur l'axe Y
      }
    },
  },
})
</script>

<style scoped>
.custom-scrollbar {
  /* Assurez-vous que le style Tailwind ou CSS pour votre scrollbar personnalisée est défini */
}
</style>