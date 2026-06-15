<script setup lang="ts">
import { ChartArea, Coins, PercentCircle } from 'lucide-vue-next';

</script>

<template>
    <div class="space-y-6">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <!-- ROI -->
            <div
                class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 relative overflow-hidden">
                <div class="absolute top-0 right-0 p-4 opacity-10">
                    <ChartArea class="text-6xl text-blue-600" />
                </div>
                <h3 class="text-sm font-bold text-gray-500 uppercase">ROI (Retour sur Investissement)</h3>
                <p class="text-3xl font-black text-blue-600 dark:text-blue-400 mt-2">22.4%</p>
                <p class="text-xs text-gray-500 mt-1">Gain net / Coût investissement</p>
            </div>
            <!-- ROE -->
            <div
                class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 relative overflow-hidden">
                <div class="absolute top-0 right-0 p-4 opacity-10">
                    <PercentCircle class=" text-6xl text-purple-600" />
                </div>
                <h3 class="text-sm font-bold text-gray-500 uppercase">ROE (Rentabilité des Capitaux)</h3>
                <p class="text-3xl font-black text-purple-600 dark:text-purple-400 mt-2">15.8%</p>
                <p class="text-xs text-gray-500 mt-1">Résultat net / Capitaux propres</p>
            </div>
            <!-- Marge Brute -->
            <div
                class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 relative overflow-hidden">
                <div class="absolute top-0 right-0 p-4 opacity-10">
                    <Coins class="text-6xl text-amber-600" />
                </div>
                <h3 class="text-sm font-bold text-gray-500 uppercase">Marge Brute Globale</h3>
                <p class="text-3xl font-black text-amber-600 dark:text-amber-400 mt-2">42.5%</p>
                <p class="text-xs text-gray-500 mt-1">(CA - Coût des ventes) / CA</p>
            </div>
        </div>

        <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-4">Détail des Marges par Produit / Service
            </h3>
            <div class="overflow-x-auto">
                <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                    <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-200">
                        <tr>
                            <th class="px-4 py-3">Produit / Service</th>
                            <th class="px-4 py-3 text-right">Chiffre d'Affaires</th>
                            <th class="px-4 py-3 text-right">Coût Direct</th>
                            <th class="px-4 py-3 text-right">Marge Brute (€)</th>
                            <th class="px-4 py-3 text-right">Marge (%)</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="border-b dark:border-gray-700">
                            <td class="px-4 py-3 font-medium text-gray-900 dark:text-white">Consulting IT</td>
                            <td class="px-4 py-3 text-right">150,000 €</td>
                            <td class="px-4 py-3 text-right">60,000 €</td>
                            <td class="px-4 py-3 text-right font-bold text-green-600">90,000 €</td>
                            <td class="px-4 py-3 text-right font-bold">60%</td>
                        </tr>
                        <tr class="border-b dark:border-gray-700">
                            <td class="px-4 py-3 font-medium text-gray-900 dark:text-white">Vente Logiciels</td>
                            <td class="px-4 py-3 text-right">80,000 €</td>
                            <td class="px-4 py-3 text-right">20,000 €</td>
                            <td class="px-4 py-3 text-right font-bold text-green-600">60,000 €</td>
                            <td class="px-4 py-3 text-right font-bold">75%</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</template>
