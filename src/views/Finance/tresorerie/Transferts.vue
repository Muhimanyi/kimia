<template>
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="lg:col-span-1 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-4">Nouveau Transfert Inter-Comptes</h3>
            <form class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Compte Source</label>
                    <select class="w-full border rounded-xl px-3 py-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                        <option>Caisse Principale (8500.00 €)</option>
                        <option>Rawbank USD (120100.50 $)</option>
                    </select>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Compte Destination</label>
                    <select class="w-full border rounded-xl px-3 py-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                        <option>Caisse Agence Nord (4350.00 €)</option>
                        <option>M-Pesa USD (3230.75 $)</option>
                    </select>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Montant à Transférer</label>
                    <input type="number" class="w-full border rounded-xl px-3 py-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Frais de Transfert</label>
                    <input type="number" value="0" class="w-full border rounded-xl px-3 py-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                </div>
                <button type="submit" class="w-full py-2.5 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700">Valider le Transfert</button>
            </form>
        </div>
        <div class="lg:col-span-2 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-4">Historique des Transferts</h3>
            <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-200">
                    <tr>
                        <th class="px-4 py-3">Date</th>
                        <th class="px-4 py-3">De</th>
                        <th class="px-4 py-3">Vers</th>
                        <th class="px-4 py-3 text-right">Montant</th>
                        <th class="px-4 py-3 text-right">Frais</th>
                    </tr>
                </thead>
                <tbody>
                    <tr class="border-b dark:border-gray-700">
                        <td class="px-4 py-3">18/02/2026</td>
                        <td class="px-4 py-3">Rawbank USD</td>
                        <td class="px-4 py-3">Caisse Principale</td>
                        <td class="px-4 py-3 text-right">2,000.00 $</td>
                        <td class="px-4 py-3 text-right">5.00 $</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>
