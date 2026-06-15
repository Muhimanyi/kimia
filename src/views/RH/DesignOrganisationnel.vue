<template>
    <AdminLayout>
        <div class="p-6 space-y-8 font-sans text-slate-900 bg-slate-50 min-h-screen">

            <div
                class="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-6 rounded-xl border border-slate-200 shadow-xl">
                <div>
                    <div class="flex items-center gap-3 mb-2">
                        <div class="w-3 h-8 bg-indigo-600 rounded-full"></div>
                        <h1 class="text-3xl font-black uppercase tracking-tighter ">Studio de Design
                            Organisationnel</h1>
                    </div>
                    <p class="text-[11px] text-slate-500 font-bold uppercase tracking-[0.2em] ml-5">
                        Architecture de Mintzberg : Conception des Flux et de la Structure
                    </p>
                </div>

                <nav class="flex p-1.5 bg-slate-100 rounded-xl shadow-inner">
                    <button v-for="tab in onglets" :key="tab.id" @click="ongletActif = tab.id" :class="[
                        'px-6 py-3 text-[10px] font-black uppercase tracking-widest transition-all rounded-xl',
                        ongletActif === tab.id ? 'bg-white text-indigo-600 shadow-sm scale-105' : 'text-slate-500 hover:text-slate-800'
                    ]">
                        {{ tab.label }}
                    </button>
                </nav>
            </div>

            <transition name="fade" mode="out-in">
                <div :key="ongletActif">
                    <GestionPostes v-if="ongletActif === 'postes'" />
                    <RegroupementUnites v-if="ongletActif === 'unites'" />
                    <FluxAutorite v-if="ongletActif === 'autorite'" />
                </div>
            </transition>

        </div>
    </AdminLayout>
</template>

<script setup>
import { ref } from 'vue';
import AdminLayout from '@/components/layout/AdminLayout.vue';

// Importation des sous-vues
import GestionPostes from './GestionPostes.vue';
import RegroupementUnites from './RegroupementUnites.vue';
// import FluxAutorite from './FluxAutorite.vue';

const ongletActif = ref('postes');

const onglets = [
    { id: 'postes', label: '1. Ingénierie des Postes' },
    { id: 'unites', label: '2. Regroupement en Unités' },
    { id: 'autorite', label: '3. Flux d\'Autorité' },
];
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-enter-from {
    opacity: 0;
    transform: translateY(10px);
}

.fade-leave-to {
    opacity: 0;
    transform: translateY(-10px);
}
</style>
