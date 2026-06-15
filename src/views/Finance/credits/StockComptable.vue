<template>
    <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
        <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-6">Valorisation des Stocks (Inventaire)</h2>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div class="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                <p class="text-sm text-blue-600 dark:text-blue-400 font-bold">Valeur Totale Stock</p>
                <p class="text-2xl font-bold text-gray-900 dark:text-white">154,200 €</p>
            </div>
        </div>

        <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
            <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-200">
                <tr>
                    <th class="px-4 py-3">Article</th>
                    <th class="px-4 py-3 text-right">Quantité</th>
                    <th class="px-4 py-3 text-right">CUMP (Coût Unitaire)</th>
                    <th class="px-4 py-3 text-right">Valeur Totale</th>
                    <th class="px-4 py-3">Dernier Inventaire</th>
                </tr>
            </thead>
            <tbody>
                <tr class="border-b dark:border-gray-700">
                    <td class="px-4 py-3 font-medium">Produit Fini A</td>
                    <td class="px-4 py-3 text-right">500</td>
                    <td class="px-4 py-3 text-right">120.00 €</td>
                    <td class="px-4 py-3 text-right font-bold">60,000 €</td>
                    <td class="px-4 py-3">31/12/2025</td>
                </tr>
                <tr class="border-b dark:border-gray-700">
                    <td class="px-4 py-3 font-medium">Matière Première X</td>
                    <td class="px-4 py-3 text-right">2000</td>
                    <td class="px-4 py-3 text-right">15.50 €</td>
                    <td class="px-4 py-3 text-right font-bold">31,000 €</td>
                    <td class="px-4 py-3">31/12/2025</td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

