<template>
  <AdminLayout>
    <div class="px-6 py-10 space-y-4 bg-gray-50/50 dark:bg-gray-900/50 min-h-screen transition-colors duration-300">

      <!-- HEADER -->
      <header
        class="flex flex-col md:flex-row justify-between items-center gap-4 bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl p-6 rounded-xl border border-white/40 dark:border-white/10 shadow-xl shadow-gray-200/50 dark:shadow-none">
        <div class="flex items-center gap-4">
          <div class="w-12 h-12 bg-amani-primary/10 dark:bg-amani-primary/20 rounded-xl flex items-center justify-center">
            <BadgeDollarSign class="w-7 h-7 text-amani-primary" />
          </div>
          <div class="space-y-1">
            <h1 class="text-3xl font-black text-gray-900 dark:text-white tracking-tight uppercase font-poppins">Mon Portefeuille</h1>
            <p class="text-gray-500 dark:text-gray-400 font-medium text-[10px] uppercase tracking-widest">Période : Mai 2024 (En cours)</p>
          </div>
        </div>

        <div class="flex gap-4">
          <button
            class="px-5 py-2.5 bg-white dark:bg-gray-700 border border-gray-200 dark:border-white/10 rounded-xl font-black text-[10px] uppercase tracking-widest hover:border-amani-primary transition-all flex items-center gap-2 text-gray-700 dark:text-gray-200 shadow-sm">
            <Download class="w-4 h-4" /> Fiche .PDF
          </button>
          <button
            class="px-5 py-2.5 bg-amani-primary text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-amani-primary/20 flex items-center gap-2 hover:bg-amani-primary-hover transition-all">
            <Plus class="w-4 h-4" /> Demande avance
          </button>
        </div>
      </header>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">

        <div class="lg:col-span-4 space-y-4">
          <!-- SALARY CARD -->
          <div class="bg-gradient-to-br from-amani-primary to-[#2a3e7a] rounded-xl p-8 text-white shadow-2xl relative overflow-hidden group">
            <p class="text-[10px] font-black uppercase opacity-60 mb-2 tracking-[0.2em]">Net à payer estimé</p>
            <h2 class="text-5xl font-black tracking-tighter mb-8 ">{{ formatCurrency(1435) }}</h2>

            <div class="space-y-3 pt-6 border-t border-white/10">
              <div class="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                <span class="opacity-60 ">Date de virement :</span>
                <span>28 Mai 2024</span>
              </div>
              <div class="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                <span class="opacity-60 ">Banque :</span>
                <span>RAWBANK **** 4402</span>
              </div>
            </div>

            <div class="absolute -right-10 -top-6 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
          </div>

          <!-- BONUS TRACKER -->
          <div class="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-xl p-6 border border-white dark:border-white/10 shadow-xl shadow-gray-200/40 dark:shadow-none">
            <h3 class="text-[9px] font-black uppercase text-gray-400 dark:text-gray-500 mb-6 flex items-center gap-3 tracking-widest ">
              <TrendingUp class="w-4 h-4 text-amani-accent" /> Performance vs Bonus
            </h3>
            <div class="space-y-6">
              <div v-for="bonus in bonusTracker" :key="bonus.name" class="space-y-2">
                <div class="flex justify-between items-end text-[9px] font-black uppercase tracking-widest">
                  <span class="text-gray-500 dark:text-gray-400">{{ bonus.name }}</span>
                  <span class="text-amani-accent">+ {{ formatCurrency(bonus.value) }}</span>
                </div>
                <div class="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden shadow-inner">
                  <div class="h-full bg-gradient-to-r from-amani-primary to-amani-accent rounded-full transition-all duration-1000" :style="{ width: bonus.progress + '%' }"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="lg:col-span-8 space-y-4">
          <!-- TRANSACTIONS TABLE -->
          <div class="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-xl border border-white dark:border-white/10 shadow-xl shadow-gray-200/40 dark:shadow-none overflow-hidden">
            <div class="p-6 border-b border-gray-100 dark:border-white/5 flex justify-between items-center bg-white/50 dark:bg-gray-800/50">
              <h3 class="text-[10px] font-black uppercase text-gray-400 dark:text-gray-500 tracking-widest ">Détails des gains et retenues</h3>
              <div class="flex gap-2">
                <span class="px-3 py-1 bg-amani-accent/10 text-amani-accent text-[9px] font-black rounded-full uppercase border border-amani-accent/20">Gains: {{ formatCurrency(350) }}</span>
                <span class="px-3 py-1 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-[9px] font-black rounded-full uppercase border border-red-200 dark:border-red-900/30">Retenues: {{ formatCurrency(115) }}</span>
              </div>
            </div>

            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="bg-gray-50/50 dark:bg-gray-900/30">
                    <th class="px-8 py-4 text-[9px] font-black uppercase text-gray-400 dark:text-gray-500 tracking-widest ">Description</th>
                    <th class="px-8 py-4 text-[9px] font-black uppercase text-gray-400 dark:text-gray-500 tracking-widest ">Type</th>
                    <th class="px-8 py-4 text-[9px] font-black uppercase text-gray-400 dark:text-gray-500 tracking-widest  text-right">Montant</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-100 dark:divide-white/5">
                  <tr v-for="item in transactions" :key="item.id" class="hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors group">
                    <td class="px-8 py-5">
                      <p class="text-xs font-black text-gray-800 dark:text-gray-200 uppercase tracking-tight">{{ item.label }}</p>
                      <p class="text-[9px] font-bold text-gray-400 dark:text-gray-500 uppercase mt-0.5">{{ item.date }}</p>
                    </td>
                    <td class="px-8 py-5">
                      <span :class="item.amount > 0 ? 'text-amani-accent bg-amani-accent/10 border-amani-accent/20' : 'text-red-500 bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-900/30'"
                        class="px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest border">
                        {{ item.amount > 0 ? 'Gains' : 'Retenue' }}
                      </span>
                    </td>
                    <td class="px-8 py-5 text-right font-black tracking-tighter text-sm"
                      :class="item.amount > 0 ? 'text-amani-accent' : 'text-red-600 dark:text-red-400'">
                      {{ item.amount > 0 ? '+' : '' }} {{ formatCurrency(item.amount) }}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- SPECIAL NOTE -->
          <div class="bg-amani-accent/10 dark:bg-amani-accent/20 rounded-xl p-6 border border-amani-accent/20 flex items-start gap-4 shadow-lg shadow-amani-accent/5">
            <div class="p-3 bg-amani-accent rounded-xl shadow-lg shadow-amani-accent/30">
              <AlertTriangle class="w-6 h-6 text-white" />
            </div>
            <div>
              <h4 class="text-xs font-black text-gray-900 dark:text-white uppercase tracking-widest">Note sur les "Cas Spéciaux"</h4>
              <p class="text-[11px] text-gray-600 dark:text-gray-300 font-medium leading-relaxed mt-1">
                Les retenues affichées correspondent aux absences non justifiées du 12 Avril (Cas #CD-22).
                Les bonus de "Socialisation" seront validés après la formation de Lundi.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BadgeDollarSign, Download, Plus, TrendingUp, AlertTriangle } from 'lucide-vue-next';
import AdminLayout from '@/components/layout/AdminLayout.vue';

const bonusTracker = ref([
  { name: 'Prime de Volume (Quotas)', value: 200, progress: 85 },
  { name: 'Bonus Assiduité', value: 100, progress: 100 },
  { name: 'Prime Socialisation', value: 50, progress: 40 }
]);

const transactions = ref([
  { id: 1, label: 'Salaire de Base', date: '01 Mai 2024', amount: 1200 },
  { id: 2, label: 'Bonus Quotas Atteints', date: '15 Mai 2024', amount: 200 },
  { id: 3, label: 'Retenue Absence (Cas #CD-22)', date: '12 Avril 2024', amount: -75 },
  { id: 4, label: 'Prime Ponctualité', date: '20 Mai 2024', amount: 100 },
  { id: 5, label: 'Frais Divers / Retenue Matériel', date: '10 Mai 2024', amount: -40 },
  { id: 6, label: 'Prime Socialisation / Formation', date: '18 Mai 2024', amount: 50 },
]);

const formatCurrency = (n: number) => {
  return n.toLocaleString('fr-FR', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 });
};
</script>

<style scoped>
.font-poppins {
  font-family: 'Poppins', sans-serif;
}
</style>
