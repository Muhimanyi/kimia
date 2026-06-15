<template>
    <AdminLayout>
        <div
            class="min-h-screen bg-slate-50/50 dark:bg-gray-950/50 backdrop-blur-sm p-4 lg:p-10 font-sans transition-all duration-500">

            <header class="mb-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                <div class="animate-in fade-in slide-in-from-left-4 duration-700">
                    <h1 class="text-6xl font-black uppercase tracking-tighter leading-none text-amani-primary">
                        Design <span class="text-amani-accent">Organisationnel</span>
                    </h1>
                    <p
                        class="text-[11px] font-black text-slate-500 uppercase tracking-[0.4em] mt-4 ml-1 flex items-center gap-2">
                        <span class="w-8 h-px bg-amani-primary"></span>
                        Ingénierie des Structures & Flux
                    </p>
                </div>

                <div
                    class="flex p-2 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-[2rem] border border-white/20 dark:border-gray-800 shadow-2xl animate-in fade-in slide-in-from-right-4 duration-700">
                    <button v-for="onglet in onglets" :key="onglet.id" @click="ongletActif = onglet.id"
                        :class="ongletActif === onglet.id
                            ? 'bg-amani-primary text-white shadow-xl shadow-amani-primary/20 scale-105'
                            : 'text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-gray-800'"
                        class="px-4 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 active:scale-95 flex items-center gap-2">
                        {{ onglet.label }}
                    </button>
                </div>
            </header>

            <div class="relative min-h-[600px]">
                <transition name="fade" mode="out-in">
                    <div :key="ongletActif">
                        <GestionTaches v-if="ongletActif === 'tache'" />
                        <GestionPostes v-if="ongletActif === 'postes'" />
                        <RegroupementUnites v-if="ongletActif === 'unites'" />
                        <FluxAutorite v-if="ongletActif === 'autorite'" />
                        <Formalisation v-if="ongletActif === 'formalisation'" />
                    </div>
                </transition>
            </div>

        </div>
    </AdminLayout>
</template>

<script setup>
import { ref } from 'vue';
import AdminLayout from '@/components/layout/AdminLayout.vue';

// Importation des sous-vues depuis le nouveau dossier Structure
import GestionPostes from './Structure/GestionPostes.vue';
import RegroupementUnites from './Structure/RegroupementUnites.vue';
import FluxAutorite from './Structure/FluxAutorite.vue';
import GestionTaches from './Structure/GestionTaches.vue';
import Formalisation from './Structure/Formalisation.vue';

const ongletActif = ref('postes');

const onglets = [
    { id: 'tache', label: '0. Tâches' },
    { id: 'postes', label: '1. Ingénierie' },
    { id: 'unites', label: '2. Unités' },
    { id: 'autorite', label: '3. Autorité' },
    { id: 'formalisation', label: '4. Formalisation' },
];
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.fade-enter-from {
    opacity: 0;
    transform: translateY(20px);
}

.fade-leave-to {
    opacity: 0;
    transform: translateY(-20px);
}

::-webkit-scrollbar {
    width: 6px;
}

::-webkit-scrollbar-track {
    background: transparent;
}

::-webkit-scrollbar-thumb {
    background: rgba(23, 34, 82, 0.1);
    border-radius: 10px;
}

::-webkit-scrollbar-thumb:hover {
    background: rgba(23, 34, 82, 0.2);
}
</style>
