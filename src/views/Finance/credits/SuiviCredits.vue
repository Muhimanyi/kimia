<template>
    <div class="space-y-6">
        <!-- Filters -->
        <div class="flex flex-col sm:flex-row gap-4 justify-between items-center bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            <div class="flex space-x-2">
                <button @click="filter = 'all'" :class="filter === 'all' ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-200' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'" class="px-3 py-1.5 rounded-xl text-sm font-medium transition-colors">Tous</button>
                <button @click="filter = 'emprunt'" :class="filter === 'emprunt' ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-200' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'" class="px-3 py-1.5 rounded-xl text-sm font-medium transition-colors">Emprunts</button>
                <button @click="filter = 'pret'" :class="filter === 'pret' ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-200' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'" class="px-3 py-1.5 rounded-xl text-sm font-medium transition-colors">Prêts</button>
            </div>
            <div class="w-full sm:w-auto relative">
                <input type="text" placeholder="Rechercher un dossier..." class="w-full sm:w-64 rounded-xl border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500 text-sm py-2 pl-3 pr-10">
                <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <svg class="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>
            </div>
        </div>

        <!-- Table -->
        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
            <div class="overflow-x-auto">
                <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                    <thead class="bg-gray-50 dark:bg-gray-700/50">
                        <tr>
                            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Référence</th>
                            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Tiers</th>
                            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Type</th>
                            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Montant Initial</th>
                            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Restant Dû</th>
                            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Prochaine Échéance</th>
                            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Statut</th>
                            <th scope="col" class="relative px-6 py-3"><span class="sr-only">Actions</span></th>
                        </tr>
                    </thead>
                    <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                        <tr v-for="credit in filteredCredits" :key="credit.id" class="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{{ credit.ref }}</td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{{ credit.tiers }}</td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                <span :class="credit.type === 'emprunt' ? 'text-red-700 bg-red-100 dark:bg-red-900/30 dark:text-red-300' : 'text-green-700 bg-green-100 dark:bg-green-900/30 dark:text-green-300'" class="px-2.5 py-0.5 inline-flex text-xs leading-5 font-semibold rounded-full">
                                    {{ credit.type === 'emprunt' ? 'Emprunt' : 'Prêt' }}
                                </span>
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{{ credit.amount }} €</td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{{ credit.remaining }} €</td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                <div class="flex items-center">
                                    <svg class="mr-1.5 h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                    {{ credit.nextPaymentDate }}
                                </div>
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm">
                                <span class="px-2.5 py-0.5 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                                    {{ credit.status }}
                                </span>
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                <button @click="openSchedule(credit)" class="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300 font-semibold">Voir Échéancier</button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <!-- Pagination simple -->
            <div class="bg-gray-50 dark:bg-gray-700/50 px-6 py-3 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
                <span class="text-sm text-gray-500 dark:text-gray-400">Affichage de 1 à 3 sur 3 résultats</span>
                <div class="flex space-x-2">
                    <button class="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-xl text-sm text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-600 disabled:opacity-50" disabled>Précédent</button>
                    <button class="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-xl text-sm text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-600 disabled:opacity-50" disabled>Suivant</button>
                </div>
            </div>
        </div>

        <!-- Modal Échéancier -->
        <Modal v-if="showModal" @close="closeModal" :title="`Échéancier - ${selectedCredit?.ref}`">
            <template #body>
                <div class="bg-white dark:bg-gray-800 p-6 rounded-xl">
                    <div class="flex justify-between items-center mb-4">
                        <div>
                            <p class="text-sm text-gray-500 dark:text-gray-400">Tiers: <span class="font-medium text-gray-900 dark:text-white">{{ selectedCredit?.tiers }}</span></p>
                            <p class="text-sm text-gray-500 dark:text-gray-400">Montant Total: <span class="font-medium text-gray-900 dark:text-white">{{ selectedCredit?.amount }} €</span></p>
                        </div>
                        <div class="text-right">
                            <p class="text-sm text-gray-500 dark:text-gray-400">Restant Dû</p>
                            <p class="text-xl font-bold text-indigo-600 dark:text-indigo-400">{{ selectedCredit?.remaining }} €</p>
                        </div>
                    </div>

                    <div class="overflow-x-auto max-h-96">
                        <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700 text-sm">
                            <thead class="bg-gray-50 dark:bg-gray-700/50 sticky top-0">
                                <tr>
                                    <th class="px-4 py-2 text-left">Échéance</th>
                                    <th class="px-4 py-2 text-right">Montant</th>
                                    <th class="px-4 py-2 text-center">Statut</th>
                                    <th class="px-4 py-2 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
                                <tr v-for="(item, idx) in schedule" :key="idx">
                                    <td class="px-4 py-3">{{ item.date }}</td>
                                    <td class="px-4 py-3 text-right font-medium">{{ item.amount }} €</td>
                                    <td class="px-4 py-3 text-center">
                                        <span :class="getStatusClass(item.status)" class="px-2 py-1 rounded-full text-xs font-semibold">
                                            {{ item.status }}
                                        </span>
                                    </td>
                                    <td class="px-4 py-3 text-right">
                                        <button v-if="item.status !== 'Payé'" @click="markAsPaid(idx)" class="text-xs bg-green-600 hover:bg-green-700 text-white px-2 py-1 rounded transition-colors">
                                            Payer
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </template>
        </Modal>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import Modal from '@/components/profile/Modal.vue';

const filter = ref('all');

const credits = ref([
    { id: 1, ref: 'EMP-623-001', tiers: 'BNP Paribas', type: 'emprunt', amount: '50,000', remaining: '35,000', nextPaymentDate: '15/11/2023', status: 'Actif' },
    { id: 2, ref: 'PRT-2023-042', tiers: 'Partenaire A', type: 'pret', amount: '10,000', remaining: '8,500', nextPaymentDate: '01/12/2023', status: 'Actif' },
    { id: 3, ref: 'EMP-622-115', tiers: 'Crédit Agricole', type: 'emprunt', amount: '75,000', remaining: '12,000', nextPaymentDate: '20/11/2023', status: 'Actif' },
]);

const filteredCredits = computed(() => {
    if (filter.value === 'all') return credits.value;
    return credits.value.filter(c => c.type === filter.value);
});

// --- Logique Modale & Échéancier ---
const showModal = ref(false);
const selectedCredit = ref(null);
const schedule = ref([]);

const openSchedule = (credit) => {
    selectedCredit.value = credit;
    // Simulation de données d'échéancier basées sur le crédit sélectionné
    schedule.value = [
        { date: '15/10/2023', amount: '4,166.66', status: 'Payé' },
        { date: '15/11/2023', amount: '4,166.66', status: 'En attente' },
        { date: '15/12/2023', amount: '4,166.66', status: 'À venir' },
        { date: '15/01/2024', amount: '4,166.66', status: 'À venir' },
        { date: '15/02/2024', amount: '4,166.66', status: 'À venir' },
    ];
    showModal.value = true;
};

const closeModal = () => {
    showModal.value = false;
    selectedCredit.value = null;
};

const markAsPaid = (index) => {
    if (confirm('Confirmer le paiement de cette échéance ?')) {
        schedule.value[index].status = 'Payé';
        // Ici, appel API pour mettre à jour le statut
    }
};

const getStatusClass = (status) => {
    switch(status) {
        case 'Payé': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
        case 'En attente': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
        case 'Retard': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
        default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
};
</script>

