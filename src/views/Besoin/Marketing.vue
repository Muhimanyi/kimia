<template>
  <AdminLayout>
    <div class="p-6 space-y-8 animate-in fade-in duration-700 font-inter text-amani-neutral dark:text-slate-100">
      <div class="relative group">
        <div
          class="absolute -inset-1 bg-gradient-to-r from-amani-primary to-amani-accent rounded-xl blur opacity-10 group-hover:opacity-20 transition duration-1000">
        </div>
        <div
          class="relative bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl p-6 rounded-xl border border-white dark:border-slate-800 shadow-2xl space-y-6 overflow-hidden">
          <div class="absolute top-0 right-0 w-64 h-64 bg-amani-primary/5 rounded-xl -mr-32 -mt-32 transition-transform group-hover:scale-110 duration-1000"></div>

          <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 relative z-10">
            <div class="flex items-center gap-6">
              <div
                class="p-5 bg-amani-primary text-white rounded-xl shadow-2xl rotate-3 group-hover:rotate-0 transition-transform duration-500 flex items-center justify-center">
                <Megaphone class="w-8 h-8 drop-shadow-lg" />
              </div>
              <div class="text-left">
                <h1
                  class="text-4xl font-black uppercase tracking-tighter text-amani-primary dark:text-white leading-none font-poppins">
                  Département <span class="text-amani-accent">Marketing</span>
                </h1>
                <p class="text-[11px] font-black text-slate-400 uppercase tracking-[0.4em] mt-4 flex items-center gap-2">
                  <span class="w-2 h-2 bg-emerald-500 rounded-xl animate-pulse"></span>
                  Besoins & Opérations Budgétaires
                </p>
              </div>
            </div>

            <div
              class="bg-amani-primary px-6 py-5 rounded-xl text-right shadow-2xl shadow-amani-primary/30 group/budget hover:-translate-y-1 transition-all relative overflow-hidden">
              <div
                class="absolute -right-4 -top-4 w-16 h-16 bg-white/5 rounded-xl group-hover/budget:scale-150 transition-transform duration-1000">
              </div>
              <p class="text-[9px] font-black text-blue-300/50 uppercase tracking-widest mb-1 relative z-10">
                Total Budget d'Activité</p>
              <p
                class="text-3xl font-black text-white tabular-nums tracking-tighter relative z-10 drop-shadow-xl font-poppins">
                {{ formatNumber(totalActivityBudget) }} <span class="text-sm text-amani-accent ml-1">$</span></p>
            </div>
          </div>

          <div
            class="flex flex-wrap p-2 bg-slate-100/50 dark:bg-slate-800/50 backdrop-blur-md rounded-xl w-fit shadow-inner border border-slate-200/50 dark:border-slate-700/50 relative z-10">
            <button @click="currentView = 'needs'"
              :class="['px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center gap-3', currentView === 'needs' ? 'bg-white dark:bg-slate-900 text-amani-primary dark:text-blue-400 shadow-xl scale-105 border border-slate-100 dark:border-slate-800' : 'text-slate-500 hover:text-amani-primary dark:hover:text-white']">
              <ClipboardList class="w-4 h-4" /> 1. Besoins
            </button>
            <button @click="currentView = 'activity'"
              :class="['px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center gap-3', currentView === 'activity' ? 'bg-white dark:bg-slate-900 text-amani-accent shadow-xl scale-105 border border-slate-100 dark:border-slate-800' : 'text-slate-500 hover:text-amani-accent']">
              <PieChart class="w-4 h-4" /> 2. Budgétisation
            </button>
            <button @click="currentView = 'plan'"
              :class="['px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center gap-3', currentView === 'plan' ? 'bg-white dark:bg-slate-900 text-emerald-600 shadow-xl scale-105 border border-slate-100 dark:border-slate-800' : 'text-slate-500 hover:text-emerald-600']">
              <CalendarRange class="w-4 h-4" /> 3. Utilisation
            </button>
          </div>
        </div>
      </div>

      <div v-if="currentView === 'needs'" class="animate-in slide-in-from-bottom-8 duration-1000">
        <Demande department="Marketing" />
      </div>

      <div v-if="currentView === 'activity'" class="animate-in slide-in-from-right-8 duration-1000">
        <BudgetDemand :items="activityBudget" />
      </div>

      <div v-if="currentView === 'plan'" class="animate-in slide-in-from-left-8 duration-1000">
        <Utilisation />
      </div>

    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, reactive, computed } from 'vue';
import AdminLayout from '@/components/layout/AdminLayout.vue';
import { Megaphone, ClipboardList, PieChart, CalendarRange } from 'lucide-vue-next';
import Demande from './Demande.vue';
import BudgetDemand from './BudgetDemand.vue';
import Utilisation from './Utilisation.vue';

// NAVIGATION
const currentView = ref('needs');

// --- 1. BESOINS ---
const needs = ref([]);

// --- 2. BUDGET ACTIVITÉ ---
const activityBudget = ref([
  { label: 'Dépliant', qty: 2000, unit: 'Pièce', duration: '3 mois', pu: 0.1, dept: 'Approvisionnement' },
  { label: 'Radio', qty: 50, unit: 'Diffusion', duration: '3 mois', pu: 3, dept: 'Approvisionnement' },
  { label: 'Stylo', qty: 3000, unit: 'Pièce', duration: '2 mois', pu: 1, dept: 'Approvisionnement' },
  { label: 'Agent de sensibilisation', qty: 4, unit: 'Agent', duration: '2 mois', pu: 100, dept: 'RH' },
  { label: 'Transport', qty: 4, unit: 'Agent', duration: '2 mois', pu: 10, dept: 'RH' },
  { label: 'Certificat', qty: 1, unit: 'Document', duration: '-', pu: 100, dept: 'Comptabilité' },
]);

const totalActivityBudget = computed(() => {
  return activityBudget.value.reduce((sum, item) => sum + (item.qty * item.pu), 0);
});

// --- 3. PLAN D'UTILISATION ---
const usagePlan = ref([200, 150, 200, 300, 200, 300, 300, 300, 0, 500]);
const usageTotalQty = computed(() => usagePlan.value.reduce((sum, q) => sum + q, 0));

// HELPERS
const formatNumber = (num) => new Intl.NumberFormat('fr-FR').format(num || 0);
const getDeptClass = (dept) => {
  if (dept === 'Approvisionnement') return 'bg-blue-50 text-blue-600 border-blue-200';
  if (dept === 'RH') return 'bg-purple-50 text-purple-600 border-purple-200';
  if (dept === 'Comptabilité') return 'bg-emerald-50 text-emerald-600 border-emerald-200';
  return 'bg-slate-50 text-slate-500';
}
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
