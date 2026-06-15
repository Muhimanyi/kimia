<template>
    <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div class="border-b border-gray-200 dark:border-gray-700 pb-4 mb-6">
            <h2 class="text-xl font-bold text-gray-900 dark:text-white">Nouveau Produit Financier</h2>
        </div>
        
        <form @submit.prevent="submitForm" class="space-y-6">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Direction du flux</label>
                    <select v-model="form.direction" class="w-full rounded-xl border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2 px-3">
                        <option value="contracter">Contracter un crédit (Dette)</option>
                        <option value="octroyer">Octroyer un crédit (Créance)</option>
                    </select>
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Produit Financier</label>
                    <select v-model="form.category" class="w-full rounded-xl border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2 px-3">
                        <option value="bancaire">Crédit Bancaire</option>
                        <option value="commercial">Crédit Commercial</option>
                        <option value="subvention">Subvention</option>
                    </select>
                </div>

                <div v-if="form.category === 'bancaire'">
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Mode de crédit</label>
                    <div class="flex space-x-4 mt-2">
                        <label class="flex items-center space-x-2">
                            <input type="radio" v-model="form.mode" value="amortissable" class="text-indigo-600">
                            <span class="text-gray-900 dark:text-white text-sm">Amortissable</span>
                        </label>
                        <label class="flex items-center space-x-2">
                            <input type="radio" v-model="form.mode" value="decouvert" class="text-indigo-600">
                            <span class="text-gray-900 dark:text-white text-sm">Découvert</span>
                        </label>
                    </div>
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Tiers (Partenaire financier/Client)</label>
                    <input type="text" v-model="form.tiers" class="w-full rounded-xl border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-indigo-500 py-2 px-3">
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Montant Initiale / Limite (€)</label>
                    <input type="number" v-model="form.amount" class="w-full rounded-xl border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-indigo-500 py-2 px-3">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Taux d'intérêt (%)</label>
                    <input type="number" step="0.01" v-model="form.rate" class="w-full rounded-xl border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-indigo-500 py-2 px-3">
                </div>

                <div class="md:col-span-2 grid grid-cols-2 gap-4 border p-4 rounded bg-gray-50 dark:bg-gray-800 dark:border-gray-700">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Type de pénalité de retard</label>
                        <select v-model="form.penaltyType" class="w-full rounded-xl border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm py-2 px-3">
                            <option value="none">Aucune</option>
                            <option value="forfaitaire">Forfaitaire</option>
                            <option value="pourcentage">Pourcentage (%)</option>
                        </select>
                    </div>
                    <div v-if="form.penaltyType !== 'none'">
                        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Valeur de pénalité</label>
                        <input type="number" step="0.01" v-model="form.penaltyValue" class="w-full rounded-xl border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm py-2 px-3">
                    </div>
                </div>
            </div>

            <div class="flex justify-end space-x-3 pt-6 border-t border-gray-200 dark:border-gray-700">
                <button type="submit" class="px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-xl shadow-sm hover:bg-indigo-700">
                    Valider et Enregistrer
                </button>
            </div>
        </form>
    </div>
</template>

<script setup>
import { reactive } from 'vue';

const form = reactive({
    direction: 'contracter',
    category: 'bancaire',
    mode: 'amortissable',
    tiers: '',
    amount: null,
    rate: null,
    penaltyType: 'none',
    penaltyValue: null
});

const submitForm = () => {
    console.log('Dossier soumis:', form);
    // Logique d'envoi API
};
</script>
