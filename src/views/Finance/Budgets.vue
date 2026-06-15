<template>
    <AdminLayout>
        <div class="p-6 bg-slate-50/50 dark:bg-gray-950/50 min-h-screen backdrop-blur-sm pb-20">
            
            <!-- Header Section -->
            <div class="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6 animate-fade-in">
                <div class="relative">
                    <div class="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-amani-primary to-amani-accent rounded-full hidden md:block"></div>
                    <h1 class="text-3xl font-black text-slate-800 dark:text-white uppercase tracking-tighter">Analyse & <span class="text-amani-primary">Performance</span></h1>
                    <p class="text-[11px] text-slate-500 font-black uppercase tracking-[0.2em] mt-1 ml-1 flex items-center gap-2">
                        <LineChartIcon class="w-3 h-3 text-amani-primary" />
                        Suivi budgétaire, rentabilité & indicateurs stratégiques
                    </p>
                </div>
            </div>

            <!-- Tabs Navigation -->
            <div class="mb-10 flex p-1.5 bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl rounded-[2rem] border border-white/20 dark:border-gray-800 shadow-xl w-fit animate-fade-in overflow-x-auto custom-scrollbar" style="animation-delay: 0.1s">
                <div class="flex gap-2">
                    <button 
                        v-for="tab in tabs" 
                        :key="tab.id"
                        @click="activeTab = tab.id"
                        :class="[
                            activeTab === tab.id 
                                ? 'bg-amani-primary text-white shadow-lg shadow-amani-primary/20 scale-105' 
                                : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
                        ]"
                        class="px-6 py-2.5 rounded-[1.5rem] text-[10px] font-black uppercase tracking-widest transition-all duration-300 active:scale-95 whitespace-nowrap"
                    >
                        {{ tab.label }}
                    </button>
                </div>
            </div>

            <!-- Dynamic Tab Content -->
            <div class="animate-fade-in" style="animation-delay: 0.2s">
                <transition name="fade-slide" mode="out-in">
                    <component :is="activeTabComponent" :key="activeTab" />
                </transition>
            </div>
        </div>
    </AdminLayout>
</template>

<script setup>
import { ref, computed, defineAsyncComponent } from 'vue';
import AdminLayout from '@/components/layout/AdminLayout.vue';
import { LineChartIcon } from 'lucide-vue-next';

const activeTab = ref('dashboard');

const tabs = [
    { id: 'dashboard', label: 'Tableau de Bord' },
    { id: 'rentabilite', label: 'Rentabilité (ROI/ROE)' },
    { id: 'liquidite', label: 'Liquidité & Solvabilité' },
    { id: 'bfr', label: 'Gestion du BFR' },
    { id: 'sectorielle', label: 'Analyse Sectorielle' },
    { id: 'ecarts', label: 'Écarts & Variances' },
];

const activeTabComponent = computed(() => {
    switch (activeTab.value) {
        case 'dashboard':
            return defineAsyncComponent(() => import('./budgets/DashboardAnalyse.vue'));
        case 'rentabilite':
            return defineAsyncComponent(() => import('./budgets/Rentabilite.vue'));
        case 'liquidite':
            return defineAsyncComponent(() => import('./budgets/LiquiditeSolvabilite.vue'));
        case 'bfr':
            return defineAsyncComponent(() => import('./budgets/BFR.vue'));
        case 'sectorielle':
            return defineAsyncComponent(() => import('./budgets/AnalyseSectorielle.vue'));
        case 'ecarts':
            return defineAsyncComponent(() => import('./budgets/Ecarts.vue'));
        default:
            return defineAsyncComponent(() => import('./budgets/DashboardAnalyse.vue'));
    }
});
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  height: 4px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(63, 94, 181, 0.2);
  border-radius: 10px;
}

.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.3s ease;
}

.fade-slide-enter-from {
  opacity: 0;
  transform: translateX(20px);
}

.fade-slide-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}
</style>