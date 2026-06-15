<template>
  <AdminLayout>
    <div class="p-6 bg-slate-50/50 dark:bg-gray-950/50 min-h-screen backdrop-blur-sm pb-20">

      <!-- Header Section -->
      <div class="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6 animate-fade-in">
        <div class="relative">
          <div
            class="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-amani-primary to-amani-accent rounded-full hidden md:block">
          </div>
          <h1
            class="text-3xl font-black text-slate-800 dark:text-white uppercase tracking-tighter  flex items-center gap-4">
            <div class="p-3 bg-amani-primary rounded-2xl shadow-xl shadow-amani-primary/20 group">
              <ScaleIcon class="w-6 h-6 text-white group-hover:rotate-12 transition-transform duration-500" />
            </div>
            Finance & <span class="text-amani-primary">Comptabilité</span>
          </h1>
          <p
            class="text-[11px] text-slate-500 font-black uppercase tracking-[0.2em] mt-1 ml-1 flex items-center gap-2 ">
            Gestion de la Conformité & Flux Institutionnels
          </p>
        </div>

        <div class="flex gap-6 animate-fade-in-right">
          <div
            class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl px-8 py-5 rounded-xl border border-white/20 dark:border-gray-800 shadow-xl group hover:-translate-y-1 transition-all duration-500">
            <p class="text-[9px] font-black text-emerald-500 uppercase tracking-widest  mb-1">Provision Taxes</p>
            <p class="text-2xl font-mono font-black text-slate-800 dark:text-white  tracking-tighter tabular-nums">{{
              formatNumber(provisionTaxes) }} <span class="text-emerald-500 text-sm">$</span></p>
          </div>
          <div
            class="bg-slate-900 px-8 py-5 rounded-xl shadow-2xl group hover:-translate-y-1 transition-all duration-500 relative overflow-hidden">
            <div class="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-white/5 to-transparent"></div>
            <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest  mb-1">Budget Fonctionnement</p>
            <p class="text-2xl font-mono font-black text-white  tracking-tighter tabular-nums">{{
              formatNumber(totalFinanceBudget) }} <span class="text-amani-primary text-sm">$</span></p>
          </div>
        </div>
      </div>

      <!-- Navigation Tabs -->
      <div
        class="mb-10 flex p-1.5 bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800 shadow-xl w-fit animate-fade-in"
        style="animation-delay: 0.1s">
        <button v-for="tab in tabs" :key="tab.id" @click="currentTab = tab.id" :class="[
          currentTab === tab.id ? 'bg-amani-primary text-white shadow-lg shadow-amani-primary/20 scale-105' : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
        ]"
          class="px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 active:scale-95  whitespace-nowrap">
          {{ tab.label }}
        </button>
      </div>

      <!-- Tab Content Area -->
      <div class="animate-fade-in" style="animation-delay: 0.2s">

        <!-- Tab: Needs -->
        <div v-if="currentTab === 'needs'" class="animate-in fade-in duration-700">
          <Demande department="Finance" />
        </div>

        <!-- Tab: Tax Plan -->
        <div v-if="currentTab === 'tax_plan'" class="space-y-10">
          <div
            class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800 shadow-2xl overflow-hidden p-10">
            <div class="flex justify-between items-center mb-12">
              <div>
                <h2 class="text-2xl font-black uppercase dark:text-white tracking-tighter   flex items-center gap-3">
                  Calendrier Fiscal <span class="text-amani-primary">& Audit</span>
                </h2>
                <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2  ml-1">Étalement des
                  décaissements institutionnels</p>
              </div>
              <div
                class="px-5 py-2 bg-rose-500/10 border border-rose-500/20 text-rose-500 rounded-2xl text-[10px] font-black uppercase tracking-widest ">
                Charge institutionnelle
              </div>
            </div>

            <div class="overflow-x-auto pb-10 custom-scrollbar">
              <div class="flex gap-4 min-w-full">
                <div v-for="p in 10" :key="p"
                  class="flex-1 min-w-[150px] group transition-all duration-500 hover:-translate-y-2">
                  <div
                    class="text-center py-4 bg-slate-900 text-white text-[10px] font-black rounded-t-xl  tracking-widest uppercase relative overflow-hidden shadow-xl">
                    <div class="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent opacity-50"></div>
                    Mois {{ p }}
                  </div>
                  <div
                    class="bg-slate-50/50 dark:bg-gray-800/30 p-6 border-x border-b border-slate-100 dark:border-gray-700/50 space-y-8 rounded-b-xl group-hover:bg-white dark:group-hover:bg-gray-800 group-hover:shadow-2xl transition-all duration-500 backdrop-blur-sm">
                    <div class="space-y-2">
                      <label class="text-[8px] font-black text-slate-400 uppercase tracking-widest  ml-1">Taxes /
                        IPR</label>
                      <input type="number" v-model.number="taxPlan.taxes[p - 1]"
                        class="w-full bg-white dark:bg-gray-900 p-3 rounded-xl text-center font-mono font-black text-xs text-emerald-500 border-none shadow-inner focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all">
                    </div>
                    <div class="space-y-2">
                      <label class="text-[8px] font-black text-slate-400 uppercase tracking-widest  ml-1">Audit /
                        Cert.</label>
                      <input type="number" v-model.number="taxPlan.audit[p - 1]"
                        class="w-full bg-white dark:bg-gray-900 p-3 rounded-xl text-center font-mono font-black text-xs text-amani-primary border-none shadow-inner focus:ring-2 focus:ring-amani-primary/20 outline-none transition-all">
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-10 mt-6">
              <div
                class="bg-emerald-500 p-10 rounded-xl text-white shadow-2xl shadow-emerald-500/20 relative overflow-hidden group">
                <div
                  class="absolute -right-6 -top-6 opacity-10 group-hover:scale-110 transition-transform duration-700">
                  <TrendingUpIcon class="w-32 h-32 text-white" />
                </div>
                <div class="flex justify-between items-center mb-6">
                  <p class="text-[11px] font-black uppercase tracking-widest opacity-80 ">Total Taxes Budgetisées</p>
                  <div class="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                    <PieChartIcon class="w-4 h-4 text-white" />
                  </div>
                </div>
                <p class="text-4xl font-mono font-black  tracking-tighter tabular-nums">{{ formatNumber(provisionTaxes)
                  }} <span class="text-sm opacity-60">$</span></p>
              </div>

              <div class="bg-slate-900 p-10 rounded-xl text-white shadow-2xl relative overflow-hidden group">
                <div
                  class="absolute -right-6 -top-6 opacity-10 group-hover:scale-110 transition-transform duration-700">
                  <ShieldCheckIcon class="w-32 h-32 text-white" />
                </div>
                <div class="flex justify-between items-center mb-6 relative z-10">
                  <p class="text-[11px] font-black uppercase tracking-widest opacity-60 ">Total Audit & Conformité</p>
                  <div class="p-2 bg-white/10 rounded-lg backdrop-blur-sm relative z-10">
                    <FileCheckIcon class="w-4 h-4 text-amani-primary" />
                  </div>
                </div>
                <p class="text-4xl font-mono font-black text-white  tracking-tighter tabular-nums relative z-10">{{
                  formatNumber(provisionAudit) }} <span class="text-sm opacity-60">$</span></p>
              </div>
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
import {
  ScaleIcon, TrendingUpIcon, ShieldCheckIcon,
  FileCheckIcon, PieChartIcon
} from 'lucide-vue-next';

const currentTab = ref('needs');
const tabs = [
  { id: 'needs', label: '1. Besoins Structurels' },
  { id: 'tax_plan', label: '2. Plan de Taxe & Audit' }
];

// --- 1. BESOINS (Managed via Demande component) ---
const totalFinanceBudget = ref(1200);

// --- 2. PLAN TAXE (10 PERIODES) ---
const taxPlan = reactive({
  taxes: [200, 200, 1000, 200, 200, 200, 1000, 200, 200, 200],
  audit: [0, 0, 0, 0, 0, 2500, 0, 0, 0, 0]
});

const provisionTaxes = computed(() => taxPlan.taxes.reduce((sum, v) => sum + (v || 0), 0));
const provisionAudit = computed(() => taxPlan.audit.reduce((sum, v) => sum + (v || 0), 0));

// --- HELPERS ---
const formatNumber = (num) => new Intl.NumberFormat('fr-FR').format(num || 0);
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  height: 8px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.05);
  border-radius: 10px;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #3F5EB5;
  border-radius: 10px;
}

input::-webkit-inner-spin-button,
input::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
</style>
