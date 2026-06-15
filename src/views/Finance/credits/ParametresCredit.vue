<template>
    <div class="space-y-6">
        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-4">Gestion BFR & Limites de Crédits</h3>
            <p class="text-sm text-gray-500 mb-6">Définissez les montants limites pour sécuriser la liquidité de l'entreprise.</p>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="space-y-4">
                    <h4 class="font-medium text-indigo-600 dark:text-indigo-400">Plafonds Créances Clients</h4>
                    <div>
                        <label class="block text-sm text-gray-700 dark:text-gray-300 mb-1">Limite globale Client (€)</label>
                        <input type="number" v-model="settings.limitClient" class="w-full rounded-xl border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white px-3 py-2">
                    </div>
                    <div>
                        <label class="block text-sm text-gray-700 dark:text-gray-300 mb-1">Délai de paiement par défaut (jours)</label>
                        <input type="number" v-model="settings.defaultCommercialTerms" class="w-full rounded-xl border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white px-3 py-2" placeholder="Ex: 30, 45, 60...">
                    </div>
                </div>

                <div class="space-y-4">
                    <h4 class="font-medium text-red-600 dark:text-red-400">Plafonds Dettes Fournisseurs</h4>
                    <div>
                        <label class="block text-sm text-gray-700 dark:text-gray-300 mb-1">Limite globale Fournisseur (€)</label>
                        <input type="number" v-model="settings.limitSupplier" class="w-full rounded-xl border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white px-3 py-2">
                    </div>
                    <div>
                        <label class="block text-sm text-gray-700 dark:text-gray-300 mb-1">Période d'alerte avant échéance (jours)</label>
                        <input type="number" v-model="settings.alertDaysBefore" class="w-full rounded-xl border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white px-3 py-2" placeholder="Ex: 5">
                    </div>
                </div>
            </div>

            <div class="mt-6 flex justify-end">
                <button @click="saveSettings" class="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition-colors">
                    Enregistrer les paramètres
                </button>
            </div>
        </div>
    </div>
</template>

<script setup>
import { reactive } from 'vue';

const settings = reactive({
    limitClient: 50000,
    defaultCommercialTerms: 30,
    limitSupplier: 100000,
    alertDaysBefore: 5
});

const saveSettings = () => {
    alert("Paramètres de sécurité mis à jour !");
    // Enregistrement API...
};
</script>
