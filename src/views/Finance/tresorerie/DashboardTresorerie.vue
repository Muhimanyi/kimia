<script setup lang="ts">
import { Save, UniversityIcon } from 'lucide-vue-next';

</script>

<template>
    <div class="space-y-6">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                <div class="flex items-center gap-4">
                    <div class="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full text-blue-600 dark:text-blue-400">
                        <UniversityIcon />
                    </div>
                    <div>
                        <h3 class="text-gray-500 text-sm font-medium">Total Comptes Bancaires</h3>
                        <p class="text-2xl font-bold text-gray-900 dark:text-white mt-1">150,340.50 €</p>
                    </div>
                </div>
            </div>
            <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                <div class="flex items-center gap-4">
                    <div class="p-3 bg-green-100 dark:bg-green-900/30 rounded-full text-green-600 dark:text-green-400">
                        <Save />
                    </div>
                    <div>
                        <h3 class="text-gray-500 text-sm font-medium">Total Caisses Physiques</h3>
                        <p class="text-2xl font-bold text-gray-900 dark:text-white mt-1">12,850.00 €</p>
                    </div>
                </div>
            </div>
            <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                <div class="flex items-center gap-4">
                    <div
                        class="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-full text-orange-600 dark:text-orange-400">
                        <i class="fas fa-mobile-alt text-xl"></i></div>
                    <div>
                        <h3 class="text-gray-500 text-sm font-medium">Total Mobile Money</h3>
                        <p class="text-2xl font-bold text-gray-900 dark:text-white mt-1">5,230.75 €</p>
                    </div>
                </div>
            </div>
        </div>

        <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-4">Derniers Mouvements de Trésorerie</h3>
            <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-200">
                    <tr>
                        <th class="px-4 py-3">Date</th>
                        <th class="px-4 py-3">Compte</th>
                        <th class="px-4 py-3">Type</th>
                        <th class="px-4 py-3">Libellé</th>
                        <th class="px-4 py-3 text-right">Montant</th>
                    </tr>
                </thead>
                <tbody>
                    <tr class="border-b dark:border-gray-700">
                        <td class="px-4 py-3">19/02/2026</td>
                        <td class="px-4 py-3">Caisse Principale</td>
                        <td class="px-4 py-3"><span
                                class="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded">SORTIE</span>
                        </td>
                        <td class="px-4 py-3">Paiement Fournisseur XYZ</td>
                        <td class="px-4 py-3 text-right font-medium text-red-600">- 500.00 €</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>