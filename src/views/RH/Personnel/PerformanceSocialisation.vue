<template>
    <AdminLayout>
        <div class="space-y-10 animate-in fade-in duration-700 pb-20">

            <div class="flex flex-wrap gap-4 bg-white dark:bg-gray-950/50 p-2 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 w-fit">
                <button v-for="t in ['Planification', 'Activités', 'Performances']" :key="t" @click="activeTab = t"
                    :class="['px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all',
                        activeTab === t ? 'bg-slate-900 dark:bg-indigo-600 text-white shadow-lg' : 'text-slate-400 dark:text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800']">
                    {{ t }}
                </button>
            </div>

            <div v-if="activeTab === 'Planification'" class="bg-white dark:bg-gray-950/50 p-6 rounded-xl shadow-xl border border-slate-100 dark:border-slate-800">
                <h3 class="text-sm font-black uppercase  tracking-tighter mb-6 border-l-4 border-indigo-600 pl-4 dark:text-white">
                    Planification des Tâches & Variables
                </h3>
                <div class="overflow-x-auto">
                    <table class="w-full">
                        <thead>
                            <tr class="text-[9px] font-black uppercase text-slate-400 dark:text-slate-500 border-b border-slate-100 dark:border-slate-800">
                                <th class="pb-4 text-left">Tâches</th>
                                <th class="pb-4 text-left">Détails</th>
                                <th class="pb-4 text-left">Date d'Exécution</th>
                                <th class="pb-4 text-right">Variables de Performance</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-50 dark:divide-slate-800">
                            <tr v-for="t in planification" :key="t.id" class="group">
                                <td class="py-5 text-xs font-black uppercase dark:text-slate-200">{{ t.nom }}</td>
                                <td class="py-5 text-[10px] text-slate-500 dark:text-slate-400 font-bold">{{ t.details }}</td>
                                <td class="py-5 text-[10px] font-black text-indigo-600 dark:text-indigo-400">{{ t.date }}</td>
                                <td class="py-5 text-right">
                                    <div class="flex justify-end gap-2">
                                        <span v-for="v in t.variables" :key="v"
                                            class="px-2 py-1 bg-slate-900 text-white text-[7px] font-black uppercase rounded-xl ">
                                            {{ v }}
                                        </span>
                                        <button
                                            class="w-6 h-6 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-slate-400 dark:text-slate-500 text-[10px] hover:bg-indigo-50 dark:hover:bg-indigo-900/20 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">+</button>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <div v-if="activeTab === 'Activités'" class="bg-white dark:bg-gray-950/50 p-6 rounded-xl shadow-xl border border-slate-100 dark:border-slate-800">
                <h3 class="text-sm font-black uppercase  tracking-tighter mb-6 border-l-4 border-emerald-500 pl-4 dark:text-white">
                    Journal des Activités de Production
                </h3>
                <div class="overflow-x-auto">
                    <table class="w-full">
                        <thead>
                            <tr class="text-[9px] font-black uppercase text-slate-400 dark:text-slate-500 border-b border-slate-100 dark:border-slate-800">
                                <th class="pb-4 text-left">Liste des Actions</th>
                                <th class="pb-4 text-left">Date d'Exécution</th>
                                <th class="pb-4 text-left">Durée</th>
                                <th class="pb-4 text-right">Taux de Réalisation</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-50 dark:divide-slate-800">
                            <tr v-for="a in activites" :key="a.id">
                                <td class="py-5">
                                    <div class="flex items-center gap-3">
                                        <div class="w-2 h-2 rounded-full bg-emerald-500"></div>
                                        <span class="text-xs font-black uppercase dark:text-slate-200">{{ a.action }}</span>
                                    </div>
                                </td>
                                <td class="py-5 text-[10px] font-bold dark:text-slate-400">{{ a.date }}</td>
                                <td class="py-5 text-[10px] font-black dark:text-slate-300">{{ a.duree }}</td>
                                <td class="py-5">
                                    <div class="flex items-center justify-end gap-3">
                                        <div class="w-24 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                            <div class="h-full bg-emerald-500" :style="{ width: a.taux + '%' }"></div>
                                        </div>
                                        <span class="text-[10px] font-black text-emerald-600">{{ a.taux }}%</span>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <div v-if="activeTab === 'Performances'"
                class="bg-slate-900 p-6 rounded-xl shadow-2xl text-white border border-white/5">

                <div class="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
                    <div class="space-y-2">
                        <h3 class="text-2xl font-black uppercase  tracking-tighter text-rose-500">
                            Contrôle de Performance
                        </h3>
                        <p class="text-[9px] font-bold text-slate-400 uppercase tracking-[0.2em]">
                            Analyse granulaire des objectifs et réalisations
                        </p>
                    </div>

                    <div class="flex flex-wrap gap-4 bg-white/5 p-2 rounded-xl border border-white/10">
                        <div class="flex gap-1">
                            <button v-for="level in ['Entreprise', 'Unité', 'Agent']" :key="level"
                                @click="perfLevel = level"
                                :class="['px-4 py-2 rounded-xl text-[8px] font-black uppercase transition-all',
                                    perfLevel === level ? 'bg-rose-600 text-white' : 'text-slate-500 hover:bg-white/5']">
                                {{ level }}
                            </button>
                        </div>

                        <select v-model="selectedEntity"
                            class="bg-slate-800 border-none rounded-xl text-[9px] font-black uppercase px-4 py-2 outline-none focus:ring-2 ring-rose-500">
                            <option v-for="opt in entityOptions" :key="opt" :value="opt">{{ opt }}</option>
                        </select>
                    </div>
                </div>

                <div class="overflow-x-auto no-scrollbar">
                    <table class="w-full text-left">
                        <thead>
                            <tr class="text-[9px] font-black uppercase text-slate-500 border-b border-white/10">
                                <th class="pb-6 px-4">Objectif de Mission</th>
                                <th class="pb-6 px-4 text-indigo-400 ">Quota à Atteindre ({{ perfLevel }})</th>
                                <th class="pb-6 px-4 text-emerald-400">Réalisé</th>
                                <th class="pb-6 px-4 text-rose-500 text-right">Écart de Performance</th>
                                <th class="pb-6 px-4 text-right">Statut</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-white/5">
                            <tr v-for="p in filteredPerformances" :key="p.id"
                                class="group hover:bg-white/[0.02] transition-colors">
                                <td class="py-8 px-4">
                                    <p
                                        class="text-xs font-black uppercase leading-tight max-w-xs group-hover:text-rose-500 transition-colors">
                                        {{ p.mission }}</p>
                                    <p class="text-[8px] text-slate-500 mt-1 uppercase font-bold">{{ selectedEntity }}
                                    </p>
                                </td>

                                <td class="py-8 px-4 font-mono text-lg font-black text-indigo-300">
                                    {{ getCurrentQuota(p) }}
                                </td>

                                <td class="py-8 px-4">
                                    <div class="flex flex-col">
                                        <span class="font-mono text-lg font-black text-emerald-400">{{ p.real }}</span>
                                        <div class="w-20 h-1 bg-white/10 rounded-full mt-2 overflow-hidden">
                                            <div class="h-full bg-emerald-500"
                                                :style="{ width: (p.real / getCurrentQuota(p) * 100) + '%' }"></div>
                                        </div>
                                    </div>
                                </td>

                                <td class="py-8 px-4 text-right">
                                    <span class="font-mono text-lg font-black"
                                        :class="calculateGap(p) < 0 ? 'text-emerald-400' : 'text-rose-500'">
                                        {{ calculateGap(p) > 0 ? '-' : '+' }}{{ Math.abs(calculateGap(p)) }}
                                    </span>
                                    <p class="text-[8px] font-black uppercase opacity-50">Unités</p>
                                </td>
                                <td class="py-8 px-4 text-right">
                                    <span :class="[
                                        'px-3 py-1 rounded-full text-[8px] font-black uppercase ',
                                        calculateGap(p) <= 0 ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-500 border border-rose-500/20'
                                    ]">
                                        {{ calculateGap(p) <= 0 ? 'Objectif Atteint' : 'Sous-Performance' }} </span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div class="mt-10 pt-10 border-t border-white/5 flex justify-end gap-6">
                    <div class="text-right">
                        <p class="text-[8px] font-black text-slate-500 uppercase tracking-widest">Score Global
                            Réalisation</p>
                        <p class="text-2xl font-black  text-white">84.2%</p>
                    </div>
                    <div class="text-right">
                        <p class="text-[8px] font-black text-slate-500 uppercase tracking-widest">Alerte Écart Critique
                        </p>
                        <p class="text-2xl font-black  text-rose-500">02 Missions</p>
                    </div>
                </div>
            </div>

        </div>
    </AdminLayout>
</template>

<script setup>
import { ref, computed, watch } from 'vue';

const activeTab = ref('Performances');
const perfLevel = ref('Agent'); // Entreprise, Unité, Agent
const selectedEntity = ref('Amani Jean');

// --- OPTIONS DE SÉLECTION DYNAMIQUES ---
const entityOptions = computed(() => {
    if (perfLevel.value === 'Entreprise') return ['Minoterie Centrale SARL', 'Logistique Nord'];
    if (perfLevel.value === 'Unité') return ['Unité de Production A', 'Unité Distribution KIN'];
    return ['Amani Jean', 'Ndaye Eric', 'Kabange Sarah'];
});

// Reset la sélection quand le niveau change
watch(perfLevel, () => {
    selectedEntity.value = entityOptions.value[0];
});

// --- LOGIQUE DE CALCUL DES QUOTAS ---
const getCurrentQuota = (perf) => {
    if (perfLevel.value === 'Entreprise') return perf.qEnt;
    if (perfLevel.value === 'Unité') return perf.qUnit;
    return perf.qAgent;
};

const calculateGap = (perf) => {
    const quota = getCurrentQuota(perf);
    return quota - perf.real;
};

// --- DATA SECTION 1 : PLANIFICATION ---
const planification = ref([
    { id: 1, nom: 'Commande Farine', details: 'Vérification stock & bons de commande', date: '2026-03-17', variables: ['Efficacité', 'Rapidité'] },
    { id: 2, nom: 'Envoi Camion', details: 'Logistique zone Nord', date: '2026-03-18', variables: ['Efficience', 'Ponctualité'] },
    { id: 3, nom: 'Envoi Lettre', details: 'Notification Direction Générale', date: '2026-03-19', variables: ['Précision'] },
]);

// --- DATA SECTION 2 : ACTIVITÉS ---
const activites = ref([
    { id: 1, action: 'Réception Matières Premières', date: '16/03/2026', duree: '02h 30m', taux: 100 },
    { id: 2, action: 'Chargement Camion 04', date: '17/03/2026', duree: '01h 15m', taux: 65 },
    { id: 3, action: 'Audit Inventaire Hebdo', date: '17/03/2026', duree: '04h 00m', taux: 20 },
]);

// --- DATA SECTION 3 : PERFORMANCES ---
const performances = ref([
    {
        id: 1,
        mission: 'Traitement Commandes Farine',
        qEnt: 1000,
        qUnit: 250,
        qAgent: 50,
        real: 42
    },
    {
        id: 2,
        mission: 'Livraisons Hub Kinshasa',
        qEnt: 500,
        qUnit: 100,
        qAgent: 20,
        real: 22
    },
    {
        id: 3,
        mission: 'Gestion Documents Administratifs',
        qEnt: 200,
        qUnit: 50,
        qAgent: 15,
        real: 10
    }
]);

const filteredPerformances = computed(() => performances.value);
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
    display: none;
}

.no-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
}
</style>
