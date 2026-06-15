<template>
  <div class="space-y-6 animate-in fade-in duration-700 font-inter text-amani-neutral dark:text-slate-100 pb-20">

    <!-- HEADER CARD -->
    <div class="relative group">
      <div
        class="absolute -inset-1 bg-gradient-to-r from-amani-primary to-amani-accent rounded-xl blur opacity-10 group-hover:opacity-20 transition duration-1000">
      </div>
      <div
        class="relative bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl p-6 rounded-xl border border-white dark:border-slate-800 shadow-2xl space-y-6 overflow-hidden">
        <div class="absolute top-0 right-0 w-64 h-64 bg-amani-primary/5 rounded-xl -mr-32 -mt-32"></div>

        <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 relative z-10">
          <div class="flex items-center gap-6">
            <div
              class="p-5 bg-amani-primary text-white rounded-xl shadow-2xl rotate-3 group-hover:rotate-0 transition-transform duration-500 flex items-center justify-center">
              <span class="text-4xl  font-black drop-shadow-lg">{{ deptIcon }}</span>
            </div>
            <div class="text-left">
              <h1
                class="text-4xl font-black uppercase  tracking-tighter text-amani-primary dark:text-white leading-none font-poppins">
                {{ deptName.split(' / ')[0] }} <span class="text-amani-accent">{{ deptName.split(' / ')[1] }}</span>
              </h1>
              <p class="text-[11px] font-black text-slate-400 uppercase tracking-[0.4em] mt-4  flex items-center gap-2">
                <span class="w-2 h-2 bg-emerald-500 rounded-xl animate-pulse"></span>
                Terminal de Flux & Besoins Logistiques
              </p>
            </div>
          </div>

          <div class="flex flex-wrap gap-6">
            <div
              class="bg-white/80 dark:bg-slate-800/80 px-6 py-5 rounded-xl border border-slate-100 dark:border-slate-700 shadow-xl group/stat hover:-translate-y-1 transition-all">
              <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1 ">Statut Opérationnel
              </p>
              <div class="flex items-center gap-3">
                <div class="w-2 h-2 bg-emerald-500 rounded-xl shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                <p class="text-xl font-black text-amani-primary dark:text-white  tracking-tighter font-poppins">OPTIMISÉ
                </p>
              </div>
            </div>
            <div
              class="bg-amani-primary px-6 py-5 rounded-xl text-right shadow-2xl shadow-amani-primary/30 group/budget hover:-translate-y-1 transition-all relative overflow-hidden">
              <div
                class="absolute -right-4 -top-4 w-16 h-16 bg-white/5 rounded-xl group-hover/budget:scale-150 transition-transform">
              </div>
              <p class="text-[9px] font-black text-blue-300/50 uppercase tracking-widest mb-1  relative z-10">
                Budget d'Exploitation</p>
              <p
                class="text-3xl font-black text-white  tabular-nums tracking-tighter relative z-10 drop-shadow-xl font-poppins">
                {{ formatNumber(totalActivityBudget) }} <span class="text-sm text-amani-accent ml-1">$</span></p>
            </div>
          </div>
        </div>

        <!-- NAVIGATION TABS -->
        <div
          class="flex flex-wrap p-2 bg-slate-100/50 dark:bg-slate-800/50 backdrop-blur-md rounded-xl w-fit shadow-inner border border-slate-200/50 dark:border-slate-700/50 relative z-10">
          <button @click="currentView = 'needs'"
            :class="['px-6 py-4 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all  flex items-center gap-3', currentView === 'needs' ? 'bg-white dark:bg-slate-900 text-amani-primary dark:text-blue-400 shadow-xl scale-105 border border-slate-100 dark:border-slate-800' : 'text-slate-500 hover:text-amani-primary dark:hover:text-white']">
            <ClipboardList class="w-4 h-4" /> 1. État de Besoins
          </button>
          <button @click="currentView = 'activity'"
            :class="['px-6 py-4 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all  flex items-center gap-3', currentView === 'activity' ? 'bg-white dark:bg-slate-900 text-amani-accent shadow-xl scale-105 border border-slate-100 dark:border-slate-800' : 'text-slate-500 hover:text-amani-accent']">
            <PieChart class="w-4 h-4" /> 2. Budgétisation
          </button>
          <button @click="currentView = 'plan'"
            :class="['px-6 py-4 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all  flex items-center gap-3', currentView === 'plan' ? 'bg-white dark:bg-slate-900 text-emerald-600 shadow-xl scale-105 border border-slate-100 dark:border-slate-800' : 'text-slate-500 hover:text-emerald-600']">
            <CalendarRange class="w-4 h-4" /> 3. Plan d'Utilisation
          </button>
        </div>
      </div>
    </div>

    <!-- MAIN VIEW TRANSITIONS -->
    <div v-if="currentView === 'needs'" class="animate-in slide-in-from-bottom-8 duration-1000">
      <Demande :department="deptName" />
    </div>

    <div v-if="currentView === 'activity'" class="animate-in slide-in-from-right-8 duration-1000">
      <BudgetDemand :items="activityBudget" />
    </div>

    <div v-if="currentView === 'plan'" class="animate-in slide-in-from-left-8 duration-1000">
      <Utilisation :resourceName="mainResource" />
    </div>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { ClipboardList, PieChart, CalendarRange } from 'lucide-vue-next';
import Demande from './Demande.vue';
import BudgetDemand from './BudgetDemand.vue';
import Utilisation from './Utilisation.vue';

// --- CONFIGURATION DU DÉPARTEMENT ---
const deptName = ref('Logistique / Stockage');
const deptIcon = ref('📦');
const mainResource = ref('Capacité Rayonnage');

const currentView = ref('needs');

// --- DONNÉES BUDGÉTAIRES ---
const activityBudget = ref([
  { label: 'Palettes Europe', qty: 100, unit: 'Pcs', duration: 'Annuel', pu: 15, dept: 'Approvisionnement' },
  { label: 'Maintenance Elévateur', qty: 1, unit: 'Service', duration: '6 mois', pu: 500, dept: 'Logistique' },
  { label: 'Rayonnages Métalliques', qty: 10, unit: 'Section', duration: 'Unique', pu: 1200, dept: 'Approvisionnement' },
  { label: 'Gardiennage Dépôt', qty: 3, unit: 'Agents', duration: '12 mois', pu: 150, dept: 'RH' },
]);

const totalActivityBudget = computed(() => {
  return activityBudget.value.reduce((sum, item) => sum + (item.qty * item.pu), 0);
});

// HELPERS
const formatNumber = (num) => new Intl.NumberFormat('fr-FR').format(num || 0);
</script>

<style scoped>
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
</style>
