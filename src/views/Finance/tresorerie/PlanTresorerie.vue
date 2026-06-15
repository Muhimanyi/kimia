<template>
    <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
        <h2 class="text-lg font-bold text-gray-900 dark:text-white mb-4">Plan de Trésorerie Prévisionnel</h2>
        <p class="text-sm text-gray-500 mb-6">Planification des encaissements et décaissements pour anticiper les besoins.</p>
        
        <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
            <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-200">
                <tr>
                    <th class="px-4 py-3">Catégorie</th>
                    <th class="px-4 py-3">Date Prévue</th>
                    <th class="px-4 py-3">Tiers</th>
                    <th class="px-4 py-3 text-right">Montant Prévu</th>
                </tr>
            </thead>
            <tbody>
                <tr class="border-b dark:border-gray-700">
                    <td class="px-4 py-3 text-green-600 font-medium">Encaissement Client</td>
                    <td class="px-4 py-3">28/02/2026</td>
                    <td class="px-4 py-3">Client Alpha</td>
                    <td class="px-4 py-3 text-right">+ 15,000.00 €</td>
                </tr>
                <tr class="border-b dark:border-gray-700">
                    <td class="px-4 py-3 text-red-600 font-medium">Paiement Fournisseur</td>
                    <td class="px-4 py-3">25/02/2026</td>
                    <td class="px-4 py-3">Fournisseur Delta</td>
                    <td class="px-4 py-3 text-right">- 5,600.00 €</td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<script setup>
</script>