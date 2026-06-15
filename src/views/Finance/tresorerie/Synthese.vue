<template>
    <div class="space-y-6 animate-fade-in">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="bg-gradient-to-br from-indigo-600 to-indigo-700 p-5 rounded-xl shadow-lg text-white">
                <div class="flex justify-between items-start mb-4">
                    <div class="p-2 bg-white/20 rounded-xl"><University :size="20" /></div>
                    <span class="text-[10px] font-bold bg-white/20 px-2 py-1 rounded uppercase">Banques</span>
                </div>
                <p class="text-2xl font-black">{{ format(totalBanque) }}</p>
                <div class="flex justify-between items-center mt-2 opacity-80 text-[10px]">
                    <span>{{ comptes.banque.length }} comptes actifs</span>
                    <span class="flex items-center gap-1"><CheckCircle2 :size="12" /> Pointé</span>
                </div>
            </div>

            <div class="bg-gradient-to-br from-orange-500 to-amber-600 p-5 rounded-xl shadow-lg text-white">
                <div class="flex justify-between items-start mb-4">
                    <div class="p-2 bg-white/20 rounded-xl"><Smartphone :size="20" /></div>
                    <span class="text-[10px] font-bold bg-white/20 px-2 py-1 rounded uppercase">Mobile Money</span>
                </div>
                <p class="text-2xl font-black">{{ format(totalMomo) }}</p>
                <div class="flex justify-between items-center mt-2 opacity-80 text-[10px]">
                    <span>Orange / Airtel / MTN</span>
                    <span class="bg-white/20 px-1 rounded">Flash Cash</span>
                </div>
            </div>

            <div class="bg-gradient-to-br from-emerald-500 to-teal-600 p-5 rounded-xl shadow-lg text-white">
                <div class="flex justify-between items-start mb-4">
                    <div class="p-2 bg-white/20 rounded-xl"><Wallet :size="20" /></div>
                    <span class="text-[10px] font-bold bg-white/20 px-2 py-1 rounded uppercase">Caisses</span>
                </div>
                <p class="text-2xl font-black">{{ format(totalCaisse) }}</p>
                <div class="flex justify-between items-center mt-2 opacity-80 text-[10px]">
                    <span>{{ comptes.caisse.length }} caisses physiques</span>
                    <span class="animate-pulse text-amber-200 flex items-center gap-1">
                        <div class="w-1.5 h-1.5 bg-amber-400 rounded-full"></div> Ouverte
                    </span>
                </div>
            </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
            <div class="p-6 border-b border-gray-100 dark:border-gray-700 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h3 class="text-lg font-bold text-gray-800 dark:text-white">Disponibilités par Compte</h3>
                
                <div class="flex items-center gap-2">
                    <div class="relative">
                        <Search class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" :size="14" />
                        <input type="text" placeholder="Rechercher..." class="pl-9 pr-4 py-2 bg-gray-50 dark:bg-gray-900 border-none rounded-xl text-xs w-64 focus:ring-1 focus:ring-indigo-500">
                    </div>
                    <button class="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 flex items-center gap-2 transition">
                        <Plus :size="14" /> Créer un compte
                    </button>
                </div>
            </div>

            <div class="overflow-x-auto">
                <table class="min-w-full">
                    <thead class="bg-gray-50 dark:bg-gray-700/50">
                        <tr class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                            <th class="px-6 py-4 text-left">Désignation</th>
                            <th class="px-6 py-4 text-left">Catégorie</th>
                            <th class="px-6 py-4 text-center">État</th>
                            <th class="px-6 py-4 text-right">Solde Actuel</th>
                            <th class="px-6 py-4 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100 dark:divide-gray-700">
                        <tr v-for="compte in allAccounts" :key="compte.id" class="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                            <td class="px-6 py-4">
                                <div class="flex items-center gap-3">
                                    <div :class="getIconColor(compte.type)" class="p-2 rounded-xl">
                                        <component :is="getIcon(compte.type)" :size="16" />
                                    </div>
                                    <span class="font-bold text-gray-700 dark:text-gray-200">{{ compte.name }}</span>
                                </div>
                            </td>
                            <td class="px-6 py-4">
                                <span class="text-[10px] px-2 py-1 rounded bg-gray-100 dark:bg-gray-800 text-gray-500 font-bold uppercase tracking-tight">
                                    {{ compte.type }}
                                </span>
                            </td>
                            <td class="px-6 py-4 text-center">
                                <CheckCircle2 v-if="compte.isReconciled" class="mx-auto text-emerald-500" :size="16" />
                                <Clock v-else class="mx-auto text-amber-500" :size="16" />
                            </td>
                            <td class="px-6 py-4 text-right font-black font-mono text-gray-900 dark:text-white">
                                {{ format(compte.balance) }}
                            </td>
                            <td class="px-6 py-4 text-right">
                                <button class="text-gray-400 hover:text-indigo-600 p-2">
                                    <History :size="16" />
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { 
    University, 
    Smartphone, 
    Wallet, 
    Search, 
    Plus, 
    CheckCircle2, 
    Clock, 
    History 
} from 'lucide-vue-next';

const format = (v) => v.toLocaleString('fr-FR', { style: 'currency', currency: 'USD' });

const comptes = ref({
    banque: [{ id: 'B1', name: 'Equity Bank USD', balance: 32500, type: 'Banque', isReconciled: true }],
    momo: [{ id: 'M1', name: 'M-Pesa 081...', balance: 850, type: 'Mobile Money', isReconciled: true }],
    caisse: [{ id: 'C1', name: 'Caisse Centrale', balance: 1230.75, type: 'Caisse', isReconciled: false }]
});

const allAccounts = computed(() => [...comptes.value.banque, ...comptes.value.momo, ...comptes.value.caisse]);

// Logique pour les icônes dynamiques
const getIcon = (type) => {
    switch (type) {
        case 'Banque': return University;
        case 'Mobile Money': return Smartphone;
        default: return Wallet;
    }
};

const getIconColor = (type) => {
    switch (type) {
        case 'Banque': return 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400';
        case 'Mobile Money': return 'bg-orange-50 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400';
        default: return 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400';
    }
};

const totalBanque = computed(() => comptes.value.banque.reduce((s, a) => s + a.balance, 0));
const totalMomo = computed(() => comptes.value.momo.reduce((s, a) => s + a.balance, 0));
const totalCaisse = computed(() => comptes.value.caisse.reduce((s, a) => s + a.balance, 0));
</script>
