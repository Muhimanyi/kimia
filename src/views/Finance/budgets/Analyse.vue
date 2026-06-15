<template>
    <div class="space-y-6 animate-fade-in">
        <!-- Ratios de Rentabilité -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
                <div class="flex justify-between items-start mb-2">
                    <h3 class="text-sm font-bold text-gray-500 uppercase">ROI (Retour sur Invest.)</h3>
                    <span class="bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-1 rounded">+2.4%</span>
                </div>
                <p class="text-3xl font-black text-gray-900 dark:text-white">18.5%</p>
                <p class="text-xs text-gray-400 mt-1">Cible: > 15%</p>
            </div>
            <div class="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
                <div class="flex justify-between items-start mb-2">
                    <h3 class="text-sm font-bold text-gray-500 uppercase">ROE (Retour sur Capitaux)</h3>
                    <span class="bg-rose-100 text-rose-700 text-xs font-bold px-2 py-1 rounded">-1.2%</span>
                </div>
                <p class="text-3xl font-black text-gray-900 dark:text-white">12.1%</p>
                <p class="text-xs text-gray-400 mt-1">Cible: > 14%</p>
            </div>
            <div class="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
                <div class="flex justify-between items-start mb-2">
                    <h3 class="text-sm font-bold text-gray-500 uppercase">Marge Nette</h3>
                    <span class="bg-gray-100 text-gray-600 text-xs font-bold px-2 py-1 rounded">Stable</span>
                </div>
                <p class="text-3xl font-black text-gray-900 dark:text-white">9.5%</p>
                <p class="text-xs text-gray-400 mt-1">Moyenne secteur: 8-10%</p>
            </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <!-- Analyse BFR -->
            <div class="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
                <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                    <GitGraph />
                    Gestion du BFR & Efficacité
                </h3>
                <div class="space-y-4">
                    <div class="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-900 rounded-xl">
                        <span class="text-sm font-medium text-gray-600 dark:text-gray-300">Délai Clients (DSO)</span>
                        <div class="text-right">
                            <span class="block font-bold text-gray-900 dark:text-white">45 Jours</span>
                            <span class="text-xs text-rose-500">Cible: 30j</span>
                        </div>
                    </div>
                    <div class="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-900 rounded-xl">
                        <span class="text-sm font-medium text-gray-600 dark:text-gray-300">Délai Fournisseurs
                            (DPO)</span>
                        <div class="text-right">
                            <span class="block font-bold text-gray-900 dark:text-white">60 Jours</span>
                            <span class="text-xs text-emerald-500">Excellent</span>
                        </div>
                    </div>
                    <div class="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-900 rounded-xl">
                        <span class="text-sm font-medium text-gray-600 dark:text-gray-300">Rotation Stocks (DIO)</span>
                        <div class="text-right">
                            <span class="block font-bold text-gray-900 dark:text-white">25 Jours</span>
                            <span class="text-xs text-emerald-500">Rapide</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Solvabilité & Liquidité -->
            <div class="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
                <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                    <Shield /> Solvabilité & Liquidité
                </h3>
                <div class="space-y-6">
                    <div>
                        <div class="flex justify-between text-sm mb-1">
                            <span class="text-gray-600 dark:text-gray-400">Liquidité Générale</span>
                            <span class="font-bold text-gray-900 dark:text-white">1.8</span>
                        </div>
                        <div class="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                            <div class="bg-emerald-500 h-2 rounded-full" style="width: 75%"></div>
                        </div>
                        <p class="text-xs text-gray-400 mt-1">Capacité à payer les dettes court terme.</p>
                    </div>

                    <div>
                        <div class="flex justify-between text-sm mb-1">
                            <span class="text-gray-600 dark:text-gray-400">Autonomie Financière</span>
                            <span class="font-bold text-gray-900 dark:text-white">45%</span>
                        </div>
                        <div class="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                            <div class="bg-indigo-500 h-2 rounded-full" style="width: 45%"></div>
                        </div>
                        <p class="text-xs text-gray-400 mt-1">Ratio Capitaux Propres / Total Bilan.</p>
                    </div>

                    <div>
                        <div class="flex justify-between text-sm mb-1">
                            <span class="text-gray-600 dark:text-gray-400">Couverture des Intérêts</span>
                            <span class="font-bold text-gray-900 dark:text-white">5.2x</span>
                        </div>
                        <div class="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                            <div class="bg-blue-500 h-2 rounded-full" style="width: 85%"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
// Import des icônes Lucide
import { GitGraph, Shield } from 'lucide-vue-next';



</script>
