<template>
  <AdminLayout>
    <div class="p-6 max-w-[1600px] mx-auto space-y-6 text-slate-900 dark:text-slate-100 transition-colors duration-300">

      <div
        class="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div>
          <h1 class="text-3xl font-black uppercase tracking-tighter  flex items-center gap-3">
            <span class="p-3 bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-200 dark:shadow-none">🚚</span>
            Département Logistique
          </h1>
          <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">Exploitation & Gestion
            Foncière</p>
        </div>

        <div class="flex gap-4">
          <div class="bg-slate-50 dark:bg-slate-800 px-6 py-4 rounded-xl border border-slate-100 dark:border-slate-700">
            <p class="text-[9px] font-black text-slate-400 uppercase text-right">Engagement Garantie</p>
            <p class="text-2xl font-mono font-black text-blue-600">{{ formatNumber(6000) }} $</p>
          </div>
          <div class="bg-slate-900 px-6 py-4 rounded-xl text-right">
            <p class="text-[9px] font-black text-blue-400 uppercase">Budget Loyer Total</p>
            <p class="text-2xl font-mono font-black text-white">{{ formatNumber(totalLoyer) }} $</p>
          </div>
        </div>
      </div>

      <div class="flex p-1.5 bg-slate-200/50 dark:bg-slate-800/50 rounded-xl w-fit backdrop-blur-md">
        <button @click="currentTab = 'needs'" :class="tabClass(currentTab === 'needs')">1. Expression des
          Besoins</button>
        <button @click="currentTab = 'budget'" :class="tabClass(currentTab === 'budget')">2. Budgétisation
          (Loyer/Garantie)</button>
      </div>

      <div v-if="currentTab === 'needs'" class="animate-in fade-in duration-500 space-y-6">
        <Demande department="Logistique"></Demande>
      </div>

      <div v-if="currentTab === 'budget'" class="animate-in slide-in-from-right duration-500 space-y-6">
        <div class="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div class="flex justify-between items-start mb-8">
            <div>
              <h2 class="text-xl font-black uppercase  dark:text-white">Budgétisation : {{ logNeeds[0].name }}</h2>
              <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Adresse : {{
                logNeeds[0].address }} | Garantie : {{ formatNumber(6000) }}$</p>
            </div>
            <span
              class="bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400 px-4 py-2 rounded-xl text-[10px] font-black uppercase">Charge
              Fixe</span>
          </div>

          <div class="overflow-x-auto">
            <div class="flex gap-2 min-w-full pb-4">
              <div v-for="n in 10" :key="n" class="flex-1 min-w-[120px] group">
                <div class="text-center p-3 bg-slate-900 text-white text-[10px] font-black rounded-t-2xl">
                  PÉRIODE {{ n }}
                </div>
                <div
                  class="bg-slate-50 dark:bg-slate-800 p-4 border-x border-b border-slate-100 dark:border-slate-700 space-y-4 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/10 transition-colors rounded-b-2xl">
                  <div>
                    <p class="text-[8px] font-black text-slate-400 uppercase mb-1">Loyer</p>
                    <input type="number" v-model.number="budgetPlan.loyer[n - 1]"
                      class="w-full bg-white dark:bg-slate-900 p-2 rounded-xl text-center font-mono font-black text-sm border-none shadow-sm dark:text-white">
                  </div>
                  <div>
                    <p class="text-[8px] font-black text-rose-400 uppercase mb-1">Garantie</p>
                    <input type="number" v-model.number="budgetPlan.garantie[n - 1]"
                      class="w-full bg-white dark:bg-slate-900 p-2 rounded-xl text-center font-mono font-black text-sm border-none shadow-sm text-rose-600 dark:text-rose-400">
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="p-6 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800">
              <p class="text-[10px] font-black uppercase text-blue-500 mb-1">Somme Loyers Budgetisés</p>
              <p class="text-2xl font-mono font-black text-blue-700 dark:text-blue-400">{{ formatNumber(totalLoyer) }} $
              </p>
            </div>
            <div class="p-6 bg-rose-50 dark:bg-rose-900/20 rounded-xl border border-rose-100 dark:border-rose-800">
              <p class="text-[10px] font-black uppercase text-rose-500 mb-1">Somme Garanties Budgetisées</p>
              <p class="text-2xl font-mono font-black text-rose-700 dark:text-rose-400">{{ formatNumber(totalGarantie)
                }} $</p>
            </div>
            <div class="p-6 bg-slate-900 rounded-xl flex flex-col justify-center items-center text-center">
              <p class="text-[10px] font-black uppercase text-slate-400 mb-1">Impact Trésorerie Total</p>
              <p class="text-2xl font-mono font-black text-white">{{ formatNumber(totalLoyer + totalGarantie) }} $</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, reactive, computed } from 'vue';
import AdminLayout from '@/components/layout/AdminLayout.vue';
import Demande from '../Besoin/Demande.vue';

const currentTab = ref('budget');

// --- 1. BESOINS (Managed via Demande component) ---
const logNeeds = ref([
  { name: 'Loyer Bureau', address: 'Birere, Goma', budget: 500, type: 'Fixe' }
]);

// --- 2. BUDGETISATION TEMPORELLE (10 PERIODES) ---
// On simule tes données : 500 au début, puis 1500 toutes les 3 périodes pour le loyer
const budgetPlan = reactive({
  loyer: [500, 0, 0, 1500, 0, 0, 1500, 0, 0, 1500],
  garantie: [6000, 0, 0, 6000, 0, 0, 0, 0, 0, 0]
});

const totalLoyer = computed(() => budgetPlan.loyer.reduce((sum, val) => sum + (val || 0), 0));
const totalGarantie = computed(() => budgetPlan.garantie.reduce((sum, val) => sum + (val || 0), 0));

// --- HELPERS ---
const formatNumber = (num) => new Intl.NumberFormat('fr-FR').format(num || 0);

const tabClass = (isActive) => {
  return [
    'px-8 py-3 rounded-xl text-[10px] font-black uppercase transition-all tracking-widest',
    isActive
      ? 'bg-white dark:bg-blue-600 text-blue-600 dark:text-white shadow-sm'
      : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'
  ];
};

const inputStyle = "w-full p-3 bg-slate-100 dark:bg-slate-800 border-none rounded-xl text-xs font-bold focus:ring-2 focus:ring-blue-500 dark:text-white transition-all";
</script>

<style scoped>
input::-webkit-inner-spin-button,
input::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
</style>
