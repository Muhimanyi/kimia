<script setup lang="ts">
import { GlassWater, Shield } from 'lucide-vue-next';

</script>

<template>
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Ratios de Liquidité -->
        <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <GlassWater /> Analyse de Liquidité
            </h3>

            <div class="space-y-6">
                <div>
                    <div class="flex justify-between mb-1">
                        <span class="text-sm font-medium text-gray-700 dark:text-gray-300">Liquidité Générale (Current
                            Ratio)</span>
                        <span class="text-sm font-bold text-blue-600">1.8</span>
                    </div>
                    <div class="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
                        <div class="bg-blue-600 h-2.5 rounded-full" style="width: 70%"></div>
                    </div>
                    <p class="text-xs text-gray-500 mt-1">Actif Court Terme / Passif Court Terme (Cible > 1.5)</p>
                </div>

                <div>
                    <div class="flex justify-between mb-1">
                        <span class="text-sm font-medium text-gray-700 dark:text-gray-300">Liquidité Réduite (Quick
                            Ratio)</span>
                        <span class="text-sm font-bold text-indigo-600">1.2</span>
                    </div>
                    <div class="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
                        <div class="bg-indigo-600 h-2.5 rounded-full" style="width: 60%"></div>
                    </div>
                    <p class="text-xs text-gray-500 mt-1">(Actif CT - Stocks) / Passif CT (Cible > 1.0)</p>
                </div>
            </div>
        </div>

        <!-- Ratios de Solvabilité -->
        <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <Shield class="text-green-500" />

                Analyse de Solvabilité
            </h3>

            <div class="space-y-6">
                <div class="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 rounded-xl">
                    <div>
                        <p class="text-sm font-medium text-gray-500">Ratio d'Endettement (Gearing)</p>
                        <p class="text-2xl font-bold text-gray-900 dark:text-white">0.45</p>
                    </div>
                    <div class="text-right">
                        <span class="px-2 py-1 text-xs font-bold text-green-700 bg-green-100 rounded">Sain</span>
                    </div>
                </div>

                <div class="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900 rounded-xl">
                    <div>
                        <p class="text-sm font-medium text-gray-500">Couverture des Intérêts</p>
                        <p class="text-2xl font-bold text-gray-900 dark:text-white">8.5x</p>
                    </div>
                    <div class="text-right">
                        <span class="px-2 py-1 text-xs font-bold text-green-700 bg-green-100 rounded">Excellent</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

