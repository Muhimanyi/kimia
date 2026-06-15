<template>
    <AdminLayout>
        <div class="p-6 space-y-8 font-sans text-slate-900 dark:text-slate-100 min-h-screen">

            <div
                class="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-slate-50/50 dark:bg-gray-950/50 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-xl">
                <div>
                    <div class="flex items-center gap-3 mb-2">
                        <div class="w-3 h-8 bg-amani-primary rounded-full"></div>
                        <h1 class="text-3xl font-black uppercase tracking-tighter text-amani-primary">Gestion du
                            <span class="text-amani-accent">Capital Humain</span>
                        </h1>
                    </div>
                    <p
                        class="text-[11px] font-black text-slate-500 uppercase tracking-[0.4em] mt-4 ml-1 flex items-center gap-2">
                        <span class="w-8 h-px bg-amani-primary"></span>
                        Registre des Agents, Affectations & Ingénierie Sociale
                    </p>
                </div>

                <nav class="flex p-1.5 rounded-xl shadow-inner">
                    <button v-for="tab in onglets" :key="tab.id" @click="ongletActif = tab.id"
                        :class="ongletActif === tab.id
                            ? 'bg-amani-primary text-white shadow-xl shadow-amani-primary/20 scale-105'
                            : 'text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-gray-800'"
                        class="px-4 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 active:scale-95 flex items-center gap-2">
                        {{ tab.label }}
                    </button>
                </nav>
            </div>

            <transition name="fade" mode="out-in">
                <div :key="ongletActif">
                    <RegistreAgents v-if="ongletActif === 'registre'" />
                    <AffectationsMouvements v-if="ongletActif === 'mouvements'" />
                    <PerformanceSocialisation v-if="ongletActif === 'performance'" />
                </div>
            </transition>

        </div>
    </AdminLayout>
</template>

<script setup>
import { ref } from 'vue';
import AdminLayout from '@/components/layout/AdminLayout.vue';

// Importation des sous-modules Capital Humain
import RegistreAgents from './Personnel/RegistreAgents.vue';
import AffectationsMouvements from './Personnel/AffectationsMouvements.vue';
import PerformanceSocialisation from './Personnel/PerformanceSocialisation.vue';

const ongletActif = ref('registre');

const onglets = [
    { id: 'registre', label: '1. Registre & Contrats' },
    { id: 'mouvements', label: '2. Affectations' },
    { id: 'performance', label: '3. Performance' },
];
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.2s ease, transform 0.2s ease;
}

.fade-enter-from {
    opacity: 0;
    transform: translateY(8px);
}

.fade-leave-to {
    opacity: 0;
    transform: translateY(-8px);
}
</style>
