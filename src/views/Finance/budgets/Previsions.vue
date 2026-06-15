<template>
    <div class="space-y-6 animate-fade-in">
        <div
            class="flex justify-between items-center bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
            <div>
                <h2 class="text-lg font-bold text-gray-900 dark:text-white">Compte d'Exploitation Prévisionnel</h2>
                <p class="text-xs text-gray-500">Suivi des écarts entre le budget planifié et le réalisé.</p>
            </div>
            <div class="flex gap-3">
                <select v-model="selectedYear"
                    class="p-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-sm dark:text-white">
                    <option :value="2024">Exercice 2024</option>
                    <option :value="2025">Exercice 2025</option>
                </select>
                <button
                    class="px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition">
                    <Save /> Enregistrer Budget
                </button>
            </div>
        </div>

        <div
            class="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
            <table class="min-w-full text-sm">
                <thead class="bg-gray-50 dark:bg-gray-700/50 text-xs uppercase font-bold text-gray-500">
                    <tr>
                        <th class="px-6 py-4 text-left">Poste (Rubrique)</th>
                        <th
                            class="px-6 py-4 text-right bg-blue-50/30 dark:bg-blue-900/10 text-blue-600 dark:text-blue-400">
                            Prévision (Budget)</th>
                        <th
                            class="px-6 py-4 text-right bg-emerald-50/30 dark:bg-emerald-900/10 text-emerald-600 dark:text-emerald-400">
                            Réalisé (Exercice)</th>
                        <th class="px-6 py-4 text-right">Écart ($)</th>
                        <th class="px-6 py-4 text-right">Écart (%)</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-gray-100 dark:divide-gray-700">
                    <tr v-for="row in budgetLines" :key="row.id" :class="getRowClass(row.type)">
                        <td class="px-6 py-3 font-medium"
                            :class="{ 'pl-10': row.level === 2, 'font-black uppercase': row.level === 0 }">
                            {{ row.label }}
                        </td>
                        <td class="px-6 py-3 text-right font-mono bg-blue-50/10">
                            <input v-if="row.editable" v-model.number="row.forecast" type="number"
                                class="w-24 text-right bg-transparent border-b border-dashed border-gray-300 focus:border-indigo-500 outline-none">
                            <span v-else>{{ format(row.forecast) }}</span>
                        </td>
                        <td class="px-6 py-3 text-right font-mono bg-emerald-50/10 font-bold">
                            {{ format(row.actual) }}
                        </td>
                        <td class="px-6 py-3 text-right font-mono"
                            :class="getVarianceColor(row.forecast, row.actual, row.type)">
                            {{ format(row.actual - row.forecast) }}
                        </td>
                        <td class="px-6 py-3 text-right font-bold text-xs"
                            :class="getVarianceColor(row.forecast, row.actual, row.type)">
                            {{ calculatePercent(row.forecast, row.actual) }}%
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>

<script setup>
import { Save } from 'lucide-vue-next';
import { ref } from 'vue';

const selectedYear = ref(2024);
const format = (v) => v ? v.toLocaleString('fr-FR', { style: 'currency', currency: 'USD' }) : '-';

const budgetLines = ref([
    { id: 1, label: 'Chiffre d\'Affaires (Ventes)', type: 'income', level: 0, forecast: 150000, actual: 142000, editable: false },
    { id: 2, label: 'Coût Direct (Achats)', type: 'expense', level: 1, forecast: 60000, actual: 58000, editable: true },
    { id: 3, label: 'Marge Brute', type: 'result', level: 0, forecast: 90000, actual: 84000, editable: false },

    { id: 4, label: 'Charges Externes (Loyer, Élec)', type: 'expense', level: 1, forecast: 12000, actual: 12500, editable: true },
    { id: 5, label: 'Salaires & Charges', type: 'expense', level: 1, forecast: 45000, actual: 45000, editable: true },
    { id: 6, label: 'Marketing & Pub', type: 'expense', level: 1, forecast: 5000, actual: 8000, editable: true },

    { id: 7, label: 'EBITDA (Excédent Brut)', type: 'result', level: 0, forecast: 28000, actual: 18500, editable: false },

    { id: 8, label: 'Amortissements', type: 'expense', level: 1, forecast: 5000, actual: 5000, editable: false },
    { id: 9, label: 'Résultat Net', type: 'result', level: 0, forecast: 23000, actual: 13500, editable: false },
]);

function calculatePercent(forecast, actual) {
    if (!forecast) return 0;
    return (((actual - forecast) / forecast) * 100).toFixed(1);
}

function getVarianceColor(forecast, actual, type) {
    const diff = actual - forecast;
    if (diff === 0) return 'text-gray-400';

    if (type === 'income' || type === 'result') {
        return diff > 0 ? 'text-emerald-600' : 'text-rose-600';
    } else { // expense
        return diff < 0 ? 'text-emerald-600' : 'text-rose-600';
    }
}

function getRowClass(type) {
    if (type === 'result') return 'bg-gray-100 dark:bg-gray-900 font-bold';
    return 'hover:bg-gray-50 dark:hover:bg-gray-800/50';
}
</script>
