<template>
    <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
        <h2 class="text-lg font-bold text-gray-900 dark:text-white mb-4">Historique Complet des Mouvements</h2>
        
        <div class="grid grid-cols-4 gap-4 mb-6">
            <input type="date" class="border rounded-xl px-3 py-2 dark:bg-gray-700 dark:border-gray-600 text-sm"/>
            <select class="border rounded-xl px-3 py-2 dark:bg-gray-700 dark:border-gray-600 text-sm">
                <option>Tous les comptes</option>
            </select>
            <select class="border rounded-xl px-3 py-2 dark:bg-gray-700 dark:border-gray-600 text-sm">
                <option>Tous les types</option>
                <option>Entrée</option>
                <option>Sortie</option>
                <option>Transfert</option>
            </select>
            <input type="text" placeholder="Rechercher par libellé, agent..." class="border rounded-xl px-3 py-2 dark:bg-gray-700 dark:border-gray-600 text-sm"/>
        </div>

        <div class="overflow-x-auto">
            <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-200">
                    <tr>
                        <th class="px-4 py-3">Date & Heure</th>
                        <th class="px-4 py-3">Compte Affecté</th>
                        <th class="px-4 py-3">Type</th>
                        <th class="px-4 py-3">Libellé</th>
                        <th class="px-4 py-3">Agent</th>
                        <th class="px-4 py-3 text-right">Montant</th>
                    </tr>
                </thead>
                <tbody>
                    <tr class="border-b dark:border-gray-700">
                        <td class="px-4 py-3">19/02/2026 10:30</td>
                        <td class="px-4 py-3">Caisse Principale</td>
                        <td class="px-4 py-3"><span class="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded">SORTIE</span></td>
                        <td class="px-4 py-3">Paiement Fournisseur XYZ</td>
                        <td class="px-4 py-3">John Doe</td>
                        <td class="px-4 py-3 text-right font-medium text-red-600">- 500.00 €</td>
                    </tr>
                     <tr class="border-b dark:border-gray-700">
                        <td class="px-4 py-3">18/02/2026 15:00</td>
                        <td class="px-4 py-3">Caisse Principale</td>
                        <td class="px-4 py-3"><span class="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">TRANSFERT</span></td>
                        <td class="px-4 py-3">Alimentation depuis Rawbank USD</td>
                        <td class="px-4 py-3">Admin</td>
                        <td class="px-4 py-3 text-right font-medium text-green-600">+ 2,000.00 €</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>

<script setup>
</script>
