<template>
    <div class="space-y-6 animate-fade-in">
        <div class="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
            <div class="flex justify-between items-center mb-6">
                <h3 class="text-lg font-bold text-gray-900 dark:text-white">Inventaire Physique des Immobilisations</h3>
                <div class="text-sm text-gray-500">Date: {{ new Date().toLocaleDateString() }}</div>
            </div>

            <div class="overflow-x-auto">
                <table class="min-w-full text-sm text-left">
                    <thead class="bg-gray-50 dark:bg-gray-700/50 text-xs uppercase font-bold text-gray-500">
                        <tr>
                            <th class="px-6 py-4">Code / Bien</th>
                            <th class="px-6 py-4">Localisation Théorique</th>
                            <th class="px-6 py-4 text-center">État Physique</th>
                            <th class="px-6 py-4">Observation / Écart</th>
                            <th class="px-6 py-4 text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100 dark:divide-gray-700">
                        <tr v-for="item in inventoryList" :key="item.id" class="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                            <td class="px-6 py-4">
                                <div class="font-bold dark:text-white">{{ item.name }}</div>
                                <div class="text-xs text-gray-400">{{ item.code }}</div>
                            </td>
                            <td class="px-6 py-4 text-gray-600 dark:text-gray-300">{{ item.location }}</td>
                            <td class="px-6 py-4 text-center">
                                <select v-model="item.status" class="p-1 rounded border text-xs font-bold" 
                                    :class="{
                                        'bg-green-100 text-green-700 border-green-200': item.status === 'Conforme',
                                        'bg-red-100 text-red-700 border-red-200': item.status === 'Manquant',
                                        'bg-amber-100 text-amber-700 border-amber-200': item.status === 'Endommagé'
                                    }">
                                    <option value="Conforme">Conforme</option>
                                    <option value="Manquant">Manquant</option>
                                    <option value="Endommagé">Endommagé</option>
                                </select>
                            </td>
                            <td class="px-6 py-4">
                                <input type="text" v-model="item.observation" placeholder="R.A.S" class="w-full bg-transparent border-b border-gray-200 dark:border-gray-700 focus:border-indigo-500 text-xs py-1">
                            </td>
                            <td class="px-6 py-4 text-center">
                                <button v-if="item.status !== 'Conforme'" @click="regularize(item)" class="text-xs bg-gray-900 dark:bg-indigo-600 text-white px-3 py-1 rounded hover:opacity-90">
                                    Régulariser
                                </button>
                                <span v-else class="text-green-500">
                                    <Check/>
                                </span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import {Check} from 'lucide-vue-next'
const inventoryList = ref([
    { id: 1, code: 'IMM-001', name: 'Machine Industrielle X500', location: 'Usine A - Zone 2', status: 'Conforme', observation: '' },
    { id: 2, code: 'IMM-002', name: 'Ordinateur Portable Dell', location: 'Bureau Compta', status: 'Conforme', observation: '' },
    { id: 3, code: 'IMM-003', name: 'Groupe Électrogène', location: 'Extérieur Nord', status: 'Endommagé', observation: 'Fuite huile constatée' },
]);

function regularize(item) {
    if (confirm(`Lancer la procédure de régularisation pour ${item.name} (${item.status}) ?\nCela générera une écriture de perte ou de dépréciation.`)) {
        alert('Procédure lancée. Voir module Comptabilité pour validation.');
    }
}
</script>