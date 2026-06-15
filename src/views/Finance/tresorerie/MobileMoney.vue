<template>
    <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
        <div class="flex justify-between items-center mb-4">
            <h2 class="text-lg font-bold text-gray-900 dark:text-white">Comptes Mobile Money</h2>
            <button class="px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm hover:bg-indigo-700">
                + Nouveau Compte Mobile
            </button>
        </div>
        <div class="overflow-x-auto">
            <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-200">
                    <tr>
                        <th class="px-4 py-3">Opérateur</th>
                        <th class="px-4 py-3">Numéro de Téléphone</th>
                        <th class="px-4 py-3">Devise</th>
                        <th class="px-4 py-3 text-right">Solde</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="compte in comptes" :key="compte.id" class="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700">
                        <td class="px-4 py-3 font-medium text-gray-900 dark:text-white">{{ compte.operateur }}</td>
                        <td class="px-4 py-3 font-mono">{{ compte.numero }}</td>
                        <td class="px-4 py-3">{{ compte.devise }}</td>
                        <td class="px-4 py-3 text-right font-bold text-lg">{{ compte.solde.toFixed(2) }}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const comptes = ref([
    { id: 1, operateur: 'M-Pesa (Vodacom)', numero: '081 XXX XXXX', devise: 'USD', solde: 3230.75 },
    { id: 2, operateur: 'Orange Money', numero: '085 XXX XXXX', devise: 'USD', solde: 2000.00 },
]);
</script>
