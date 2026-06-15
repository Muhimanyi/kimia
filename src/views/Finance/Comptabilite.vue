<template>
    <AdminLayout>
        <div class="p-6 bg-slate-50/50 dark:bg-gray-950/50 min-h-screen backdrop-blur-sm pb-20">
            
            <!-- Header Section -->
            <div class="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6 animate-fade-in">
                <div class="relative">
                    <div class="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-amani-primary to-amani-accent rounded-full hidden md:block"></div>
                    <h1 class="text-3xl font-black text-slate-800 dark:text-white uppercase tracking-tighter">
                        Comptabilité <span class="text-amani-primary">Générale</span>
                    </h1>
                    <p class="text-[11px] text-slate-500 font-black uppercase tracking-[0.2em] mt-1 ml-1 flex items-center gap-2">
                        <BookOpenIcon class="w-3 h-3 text-amani-primary" />
                        Gestion du cycle comptable & conformité OHADA/SYSCOHADA
                    </p>
                </div>

                <div class="flex gap-4 animate-fade-in-right">
                    <button class="group px-8 py-4 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl text-slate-700 dark:text-white rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] shadow-xl border border-white/20 dark:border-gray-800 hover:bg-slate-900 hover:text-white transition-all duration-300 active:scale-95 flex items-center gap-3">
                        <FileTextIcon class="w-4 h-4" />
                        <span>Exporter Rapports</span>
                    </button>
                </div>
            </div>

            <!-- Tabs Navigation (Glassmorphism Pill) -->
            <div class="mb-10 p-2 bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl rounded-[2rem] border border-white/20 dark:border-gray-800 shadow-xl inline-flex flex-wrap gap-2 animate-fade-in" style="animation-delay: 0.1s">
                <button v-for="tab in tabs" :key="tab.id" @click="activeTab = tab.id"
                    :class="[
                        activeTab === tab.id
                            ? 'bg-amani-primary text-white shadow-lg shadow-amani-primary/20 scale-105'
                            : 'text-slate-500 hover:bg-white dark:hover:bg-gray-800 hover:text-slate-800 dark:hover:text-white'
                    ]"
                    class="px-6 py-3 rounded-[1.5rem] text-[10px] font-black uppercase tracking-widest transition-all duration-300 active:scale-95">
                    {{ tab.label }}
                </button>
            </div>

            <!-- Dynamic Tab Content -->
            <div class="animate-fade-in" style="animation-delay: 0.2s">
                <component :is="activeTabComponent" />
            </div>

        </div>
    </AdminLayout>
</template>

<script setup>
import { ref, computed, defineAsyncComponent } from 'vue';
import AdminLayout from "@/components/layout/AdminLayout.vue";
import { BookOpenIcon, FileTextIcon } from 'lucide-vue-next';

const activeTab = ref('dashboard');

const tabs = [
    { id: 'dashboard', label: 'Tableau de Bord' },
    { id: 'plan_comptable', label: 'Plan Comptable' },
    { id: 'journaux', label: 'Journaux' },
    { id: 'ledger', label: 'Grand Livre' },
    { id: 'balance', label: 'Balance' },
    { id: 'etats_financiers', label: 'États Financiers' },
    { id: 'amortissements', label: 'Amortissements' },
    { id: 'documents', label: 'Documents' },
    { id: 'comptes', label: 'Comptes' }
];

const activeTabComponent = computed(() => {
    switch (activeTab.value) {
        case 'dashboard':
            return defineAsyncComponent(() => import('./Comptabilite/DashboardComptable.vue'));
        case 'comptes':
            return defineAsyncComponent(() => import('./Comptabilite/Comptes.vue'));
        case 'plan_comptable':
            return defineAsyncComponent(() => import('./Comptabilite/PlanComptable.vue'));
        case 'journaux':
            return defineAsyncComponent(() => import('./Comptabilite/Journaux.vue'));
        case 'ledger':
            return defineAsyncComponent(() => import('./Comptabilite/GrandLivre.vue'));
        case 'balance':
            return defineAsyncComponent(() => import('./Comptabilite/Balance.vue'));
        case 'etats_financiers':
            return defineAsyncComponent(() => import('./Comptabilite/EtatsFinanciers.vue'));
        case 'amortissements':
            return defineAsyncComponent(() => import('./Comptabilite/Amortissements.vue'));
        case 'documents':
            return defineAsyncComponent(() => import('./Comptabilite/DocumentsAnnexes.vue'));
        default:
            return defineAsyncComponent(() => import('./Comptabilite/DashboardComptable.vue'));
    }
});
</script>

