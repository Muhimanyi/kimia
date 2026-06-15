<template>
    <div
        class="min-h-screen bg-slate-50 dark:bg-slate-950 p-4 md:p-6 font-sans text-slate-900 dark:text-slate-100 transition-colors duration-300">

        <div
            class="max-w-[1600px] mx-auto mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
            <div>
                <div class="flex items-center gap-3 mb-2">
                    <div
                        class="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200 dark:shadow-none">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24"
                            stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                        </svg>
                    </div>
                    <h1 class="text-3xl font-black uppercase tracking-tighter ">Approvisionnement Hub</h1>
                </div>
                <p class="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em]">Gestion
                    des Besoins & Stocks</p>
            </div>

            <div class="flex gap-4">
                <button @click="toggleDarkMode"
                    class="p-4 bg-slate-100 dark:bg-slate-800 rounded-xl hover:scale-105 transition-transform">
                    {{ isDark ? '☀️' : '🌙' }}
                </button>
                <div class="bg-slate-900 dark:bg-indigo-600 px-6 py-4 rounded-xl text-right shadow-xl">
                    <p class="text-[9px] font-black text-slate-400 dark:text-indigo-200 uppercase text-nowrap">Budget
                        d'Appro</p>
                    <p class="text-2xl font-mono font-black text-white">{{ formatNumber(totalApproBudget) }} $</p>
                </div>
            </div>
        </div>

        <div
            class="max-w-[1600px] mx-auto mb-8 flex p-1.5 bg-slate-200/50 dark:bg-slate-900/50 rounded-xl w-fit backdrop-blur-md">
            <button @click="currentTab = 'needs'" :class="tabClass(currentTab === 'needs')">
                1. Expression des Besoins
            </button>
            <button @click="currentTab = 'reception'" :class="tabClass(currentTab === 'reception')">
                2. Demandes Externes
            </button>
            <button @click="currentTab = 'inventory'" :class="tabClass(currentTab === 'inventory')">
                3. État des Stocks
            </button>
        </div>

        <div class="max-w-[1600px] mx-auto space-y-8">

            <div v-if="currentTab === 'needs'" class="animate-in fade-in slide-in-from-top-4 duration-500 space-y-6">
                <section
                    class="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
                    <h2
                        class="text-xs font-black uppercase mb-6 text-indigo-600 dark:text-indigo-400 flex items-center gap-2">
                        <span class="w-2 h-4 bg-indigo-600 rounded-full"></span> Nouveau Besoin Approvisionnement
                    </h2>
                    <form @submit.prevent="addApproNeed" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                        <div class="space-y-1">
                            <label class="text-[10px] font-black uppercase text-slate-400">Article / Besoin</label>
                            <input v-model="newNeed.label" type="text" placeholder="Ex: Cartouches Tonner" class="w-full p-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-xs font-bold 
         focus:ring-2 focus:ring-indigo-500 dark:text-white transition-all placeholder:text-slate-400">
                        </div>
                        <div class="space-y-1">
                            <label class="text-[10px] font-black uppercase text-slate-400">Description</label>
                            <input v-model="newNeed.description" type="text" placeholder="Usage bureau central" class="w-full p-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-xs font-bold 
         focus:ring-2 focus:ring-indigo-500 dark:text-white transition-all placeholder:text-slate-400">
                        </div>
                        <div class="space-y-1">
                            <label class="text-[10px] font-black uppercase text-slate-400">Catégorie Compte</label>
                            <select v-model="newNeed.category"
                                class="w-full p-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-xs font-bold focus:ring-2 focus:ring-indigo-500 dark:text-white transition-all placeholder:text-slate-400">
                                <option>Consommable</option>
                                <option>Mobilier</option>
                                <option>Outillage</option>
                                <option>Service Technique</option>
                            </select>
                        </div>
                        <div class="grid grid-cols-2 gap-2">
                            <div class="space-y-1">
                                <label class="text-[10px] font-black uppercase text-slate-400">Budget ($)</label>
                                <input v-model.number="newNeed.budget" type="number"
                                    class="w-full p-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-xs font-bold focus:ring-2 focus:ring-indigo-500 dark:text-white transition-all placeholder:text-slate-400 font-mono">
                            </div>
                            <div class="space-y-1">
                                <label class="text-[10px] font-black uppercase text-slate-400">Régularité</label>
                                <select v-model="newNeed.regularity"
                                    class="w-full p-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-xs font-bold focus:ring-2 focus:ring-indigo-500 dark:text-white transition-all placeholder:text-slate-400">
                                    <option>Une fois</option>
                                    <option>Mensuel</option>
                                </select>
                            </div>
                        </div>
                        <button type="submit"
                            class="h-[42px] mt-auto bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 dark:shadow-none">
                            Ajouter au Plan
                        </button>
                    </form>
                </section>

                <div
                    class="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                    <table class="w-full text-left text-xs">
                        <thead class="bg-slate-50 dark:bg-slate-800/50 text-slate-400 font-black uppercase text-[9px]">
                            <tr>
                                <th class="p-5">Catégorie</th>
                                <th class="p-5">Besoin</th>
                                <th class="p-5">Description</th>
                                <th class="p-5">Budget Estimé</th>
                                <th class="p-5">Régularité</th>
                                <th class="p-5 text-center">Action</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
                            <tr v-for="(n, i) in approNeedsList" :key="i"
                                class="hover:bg-slate-50 dark:hover:bg-slate-800/30">
                                <td class="p-5 font-black text-indigo-500 uppercase text-[10px]">{{ n.category }}</td>
                                <td class="p-5 font-black  dark:text-white uppercase">{{ n.label }}</td>
                                <td class="p-5 text-slate-500">{{ n.description }}</td>
                                <td class="p-5 font-mono font-black text-indigo-600 dark:text-indigo-400">{{
                                    formatNumber(n.budget) }} $</td>
                                <td class="p-5 text-[10px] font-bold uppercase">{{ n.regularity }}</td>
                                <td class="p-5 text-center">
                                    <button @click="removeNeed(i)"
                                        class="text-rose-500 hover:scale-125 transition-transform font-black text-lg">×</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <div v-if="currentTab === 'reception'" class="animate-in fade-in slide-in-from-right-4 duration-500">
                <div
                    class="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
                    <div
                        class="p-6 border-b border-slate-100 dark:border-slate-800 bg-amber-50/50 dark:bg-amber-900/10">
                        <h3
                            class="font-black uppercase text-xs text-amber-700 dark:text-amber-500 flex items-center gap-2">
                            <span class="animate-ping w-2 h-2 bg-amber-500 rounded-full"></span>
                            Demandes en attente d'autres départements
                        </h3>
                    </div>
                    <table class="w-full text-left text-[11px]">
                        <thead class="bg-slate-50 dark:bg-slate-800 font-black text-slate-400 uppercase text-[9px]">
                            <tr>
                                <th class="p-5">Origine</th>
                                <th class="p-5">Besoin</th>
                                <th class="p-5">Quantité</th>
                                <th class="p-5">Action</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                            <tr v-for="(req, i) in incomingRequests" :key="i" class="dark:text-slate-300 ">
                                <td class="p-5"><span
                                        class="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-[9px] font-black uppercase">{{
                                            req.from }}</span></td>
                                <td class="p-5 font-black uppercase text-slate-800 dark:text-slate-200">{{ req.label }}
                                </td>
                                <td class="p-5 font-mono">{{ req.qty }}</td>
                                <td class="p-5">
                                    <button
                                        class="bg-slate-900 dark:bg-slate-700 text-white px-4 py-2 rounded-xl text-[9px] font-black uppercase">Traiter</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <div v-if="currentTab === 'inventory'" class="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div
                    class="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                    <div class="p-6 border-b border-slate-100 dark:border-slate-800">
                        <h3 class="text-xl font-black uppercase   dark:text-white">Inventaire Logistique
                        </h3>
                    </div>
                    <table class="w-full text-left text-xs">
                        <thead class="bg-slate-900 dark:bg-indigo-900 text-white font-black uppercase text-[9px]">
                            <tr>
                                <th class="p-6">Désignation</th>
                                <th class="p-6">Quantité</th>
                                <th class="p-6">Statut</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                            <tr v-for="item in stockItems" :key="item.id" class="dark:hover:bg-slate-800/50">
                                <td class="p-6 font-black uppercase dark:text-slate-200 ">{{ item.name }}</td>
                                <td class="p-6 font-mono font-bold text-lg dark:text-indigo-400">{{ item.qty }}</td>
                                <td class="p-6">
                                    <span
                                        class="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 px-3 py-1 rounded-full text-[9px] font-black uppercase">Disponible</span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue';

// --- THEME ---
const isDark = ref(false);
const toggleDarkMode = () => {
    isDark.value = !isDark.value;
    document.documentElement.classList.toggle('dark');
};

// --- NAVIGATION ---
const currentTab = ref('needs');

// --- 1. BESOINS GÉNÉRÉS PAR L'APPRO ---
const approNeedsList = ref([
    { category: 'Consommable', label: 'Papier A4 Rame', description: 'Stock trimestriel bureau', budget: 450, regularity: 'Une fois' },
    { category: 'Outillage', label: 'Kit Maintenance IT', description: 'Pour équipe technique', budget: 1200, regularity: 'Une fois' }
]);

const newNeed = reactive({
    label: '',
    description: '',
    category: 'Consommable',
    budget: null,
    regularity: 'Une fois'
});

const addApproNeed = () => {
    if (newNeed.label && newNeed.budget) {
        approNeedsList.value.unshift({ ...newNeed });
        newNeed.label = '';
        newNeed.description = '';
        newNeed.budget = null;
    }
};

const removeNeed = (idx) => approNeedsList.value.splice(idx, 1);

const totalApproBudget = computed(() => {
    return approNeedsList.value.reduce((sum, item) => sum + (item.budget || 0), 0);
});

// --- 2. DEMANDES EXTERNES (SIMULATION) ---
const incomingRequests = ref([
    { from: 'Marketing', label: 'Stylos personnalisés', qty: 3000 },
    { from: 'Marketing', label: 'Dépliants Glossy', qty: 2000 }
]);

// --- 3. STOCKS ---
const stockItems = ref([
    { id: 'STK-1', name: 'Cahier Registre', qty: 1200 },
    { id: 'STK-2', name: 'Encre Imprimante', qty: 15 }
]);

// --- HELPERS ---
const formatNumber = (num) => new Intl.NumberFormat('fr-FR').format(num || 0);

const tabClass = (isActive) => {
    return [
        'px-8 py-4 rounded-xl text-[10px] font-black uppercase transition-all tracking-widest',
        isActive
            ? 'bg-white dark:bg-indigo-600 text-indigo-600 dark:text-white shadow-sm'
            : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
    ];
};
</script>

<style>
/* Utility Styles for Inputs */
.w-full p-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-xs font-bold focus:ring-2 focus:ring-indigo-500 dark:text-white transition-all placeholder:text-slate-400 {}

/* Animations Tailwind */
.animate-in {
    animation: animateIn 0.5s ease-out both;
}

@keyframes animateIn {
    from {
        opacity: 0;
        transform: translateY(10px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}
</style>
