<template>
    <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
        <div class="flex justify-between items-center mb-6">
            <h2 class="text-xl font-bold text-gray-900 dark:text-white">Analyse des Écarts (Budget vs Réel)</h2>
            <select class="border rounded-xl px-3 py-2 dark:bg-gray-700 dark:border-gray-600 text-sm">
                <option>Exercice 2026</option>
                <option>Q1 2026</option>
            </select>
        </div>
        
        <div class="overflow-x-auto">
            <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-200">
                    <tr>
                        <th class="px-4 py-3">Poste Budgétaire</th>
                        <th class="px-4 py-3 text-right">Prévisions (Budget)</th>
                        <th class="px-4 py-3 text-right">Réalisations (Réel)</th>
                        <th class="px-4 py-3 text-right">Écart (Valeur)</th>
                        <th class="px-4 py-3 text-right">Écart (%)</th>
                        <th class="px-4 py-3 text-center">Statut</th>
                    </tr>
                </thead>
                <tbody>
                    <tr class="border-b dark:border-gray-700">
                        <td class="px-4 py-3 font-medium text-gray-900 dark:text-white">Ventes de Marchandises</td>
                        <td class="px-4 py-3 text-right">100,000 €</td>
                        <td class="px-4 py-3 text-right">115,000 €</td>
                        <td class="px-4 py-3 text-right font-bold text-green-600">+ 15,000 €</td>
                        <td class="px-4 py-3 text-right text-green-600">+ 15%</td>
                        <td class="px-4 py-3 text-center"><span class="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">Favorable</span></td>
                    </tr>
                    <tr class="border-b dark:border-gray-700">
                        <td class="px-4 py-3 font-medium text-gray-900 dark:text-white">Charges de Personnel</td>
                        <td class="px-4 py-3 text-right">50,000 €</td>
                        <td class="px-4 py-3 text-right">55,000 €</td>
                        <td class="px-4 py-3 text-right font-bold text-red-600">- 5,000 €</td>
                        <td class="px-4 py-3 text-right text-red-600">+ 10%</td>
                        <td class="px-4 py-3 text-center"><span class="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded">Défavorable</span></td>
                    </tr>
                    <tr class="border-b dark:border-gray-700">
                        <td class="px-4 py-3 font-medium text-gray-900 dark:text-white">Frais Généraux</td>
                        <td class="px-4 py-3 text-right">10,000 €</td>
                        <td class="px-4 py-3 text-right">9,800 €</td>
                        <td class="px-4 py-3 text-right font-bold text-green-600">+ 200 €</td>
                        <td class="px-4 py-3 text-right text-green-600">- 2%</td>
                        <td class="px-4 py-3 text-center"><span class="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">Favorable</span></td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>

