<template>
    <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
        <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-6">Performance par Secteur / Projet</h2>
        
        <div class="overflow-x-auto">
            <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-200">
                    <tr>
                        <th class="px-4 py-3">Secteur / Projet</th>
                        <th class="px-4 py-3 text-right">Revenus</th>
                        <th class="px-4 py-3 text-right">Dépenses</th>
                        <th class="px-4 py-3 text-right">Résultat Net</th>
                        <th class="px-4 py-3 text-right">Rentabilité (%)</th>
                    </tr>
                </thead>
                <tbody>
                    <tr class="border-b dark:border-gray-700">
                        <td class="px-4 py-3 font-medium text-gray-900 dark:text-white">Projet Alpha (Construction)</td>
                        <td class="px-4 py-3 text-right">500,000 €</td>
                        <td class="px-4 py-3 text-right">420,000 €</td>
                        <td class="px-4 py-3 text-right font-bold text-green-600">+ 80,000 €</td>
                        <td class="px-4 py-3 text-right">16%</td>
                    </tr>
                    <tr class="border-b dark:border-gray-700">
                        <td class="px-4 py-3 font-medium text-gray-900 dark:text-white">Projet Beta (R&D)</td>
                        <td class="px-4 py-3 text-right">0 €</td>
                        <td class="px-4 py-3 text-right">50,000 €</td>
                        <td class="px-4 py-3 text-right font-bold text-red-600">- 50,000 €</td>
                        <td class="px-4 py-3 text-right">N/A</td>
                    </tr>
                    <tr class="border-b dark:border-gray-700">
                        <td class="px-4 py-3 font-medium text-gray-900 dark:text-white">Service Maintenance</td>
                        <td class="px-4 py-3 text-right">120,000 €</td>
                        <td class="px-4 py-3 text-right">40,000 €</td>
                        <td class="px-4 py-3 text-right font-bold text-green-600">+ 80,000 €</td>
                        <td class="px-4 py-3 text-right">66%</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>
