<template>
    <AdminLayout>
        <div class="p-6 space-y-8 font-sans text-slate-900 dark:text-slate-100 min-h-screen">

            <div
                class="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white/80 dark:bg-gray-950/80 backdrop-blur-xl p-6 rounded-2xl border border-white/20 dark:border-slate-800/50 shadow-2xl overflow-hidden relative group">
                <!-- Décoration en arrière-plan -->
                <div
                    class="absolute -right-10 -top-10 w-40 h-40 bg-amani-accent/10 rounded-full blur-3xl group-hover:bg-amani-accent/20 transition-all duration-700">
                </div>

                <div class="relative z-10">
                    <div class="flex items-center gap-4 mb-3">
                        <div
                            class="w-1.5 h-10 bg-gradient-to-b from-amani-primary to-amani-accent rounded-full shadow-lg shadow-amani-primary/20">
                        </div>
                        <div>
                            <h1 class="text-3xl font-black uppercase tracking-tighter flex items-center gap-3">
                                <span class="text-amani-primary dark:text-white">Moteur de</span>
                                <span
                                    class="bg-gradient-to-r from-amani-accent to-orange-400 bg-clip-text text-transparent">Paie
                                    Actuariel</span>
                            </h1>
                            <p
                                class="text-[10px] text-slate-500 dark:text-slate-400 font-black uppercase tracking-[0.4em] mt-1 flex items-center gap-2">
                                <span class="w-8 h-px bg-amani-primary/30"></span>
                                Fiscalité, Masse Salariale & Décomptes
                            </p>
                        </div>
                    </div>
                </div>
                <nav
                    class="flex p-1.5 bg-slate-100/50 dark:bg-gray-900/50 backdrop-blur-md rounded-2xl border border-white/10 dark:border-slate-800 shadow-inner relative z-10">
                    <button v-for="tab in onglets" :key="tab.id" @click="ongletActif = tab.id" :class="[
                        'px-5 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 flex items-center gap-2 group/btn',
                        ongletActif === tab.id
                            ? 'bg-amani-primary text-white shadow-xl shadow-amani-primary/20 scale-105'
                            : 'text-slate-500 hover:text-amani-primary dark:text-slate-400 dark:hover:text-white'
                    ]">
                        <component :is="tab.icon"
                            :class="['w-3.5 h-3.5 transition-transform group-hover/btn:rotate-12', ongletActif === tab.id ? 'text-amani-accent' : 'text-slate-400']" />
                        {{ tab.label }}
                    </button>
                </nav>
            </div>

            <transition name="fade" mode="out-in">
                <div :key="ongletActif" class="relative z-0">
                    <ConfigurationBaremes v-if="ongletActif === 'config'" />
                    <CalculPaie v-if="ongletActif === 'calcul'" />
                    <EtatsSortie v-if="ongletActif === 'etats'" />
                </div>
            </transition>

        </div>
    </AdminLayout>

</template>
<script setup>
import { ref } from 'vue';
import AdminLayout from '@/components/layout/AdminLayout.vue';
import { Settings, Calculator, FileText } from 'lucide-vue-next';

// Importation des 3 sous-vues
import ConfigurationBaremes from './Payrool/ConfigurationBaremes.vue';
import CalculPaie from './Payrool/CalculPaie.vue';
import EtatsSortie from './Payrool/EtatsSortie.vue';

const ongletActif = ref('config');

const onglets = [
    { id: 'config', label: '1. Paramètres & Fiscalité', icon: Settings },
    { id: 'calcul', label: '2. Calcul du Livre de Paie', icon: Calculator },
    { id: 'etats', label: '3. Bulletins & Décomptes', icon: FileText },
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
