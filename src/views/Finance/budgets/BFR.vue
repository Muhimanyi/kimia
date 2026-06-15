<template>
    <div class="space-y-6">
        <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-6">Besoin en Fonds de Roulement (BFR)</h2>
            
            <div class="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
                <!-- Formule Visuelle -->
                <div class="flex items-center gap-4 text-center">
                    <div class="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800">
                        <p class="text-xs text-gray-500 uppercase font-bold">Stocks</p>
                        <p class="text-xl font-bold text-blue-600">45,000 €</p>
                    </div>
                    <span class="text-2xl font-bold text-gray-400">+</span>
                    <div class="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl border border-indigo-100 dark:border-indigo-800">
                        <p class="text-xs text-gray-500 uppercase font-bold">Créances Clients</p>
                        <p class="text-xl font-bold text-indigo-600">32,500 €</p>
                    </div>
                    <span class="text-2xl font-bold text-gray-400">-</span>
                    <div class="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-xl border border-orange-100 dark:border-orange-800">
                        <p class="text-xs text-gray-500 uppercase font-bold">Dettes Fourn.</p>
                        <p class="text-xl font-bold text-orange-600">28,000 €</p>
                    </div>
                    <span class="text-2xl font-bold text-gray-400">=</span>
                    <div class="p-4 bg-gray-100 dark:bg-gray-700 rounded-xl border border-gray-300 dark:border-gray-600 shadow-md">
                        <p class="text-xs text-gray-500 uppercase font-bold">BFR Net</p>
                        <p class="text-2xl font-black text-gray-900 dark:text-white">49,500 €</p>
                    </div>
                </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div class="p-4 border rounded-xl dark:border-gray-700">
                    <h4 class="font-bold text-gray-700 dark:text-gray-300 mb-2">DSO (Délai Clients)</h4>
                    <p class="text-3xl font-bold text-indigo-600">45 Jours</p>
                    <p class="text-xs text-gray-500">Moyenne secteur: 60j</p>
                </div>
                <div class="p-4 border rounded-xl dark:border-gray-700">
                    <h4 class="font-bold text-gray-700 dark:text-gray-300 mb-2">DPO (Délai Fournisseurs)</h4>
                    <p class="text-3xl font-bold text-orange-600">30 Jours</p>
                    <p class="text-xs text-gray-500">Objectif: 45j</p>
                </div>
                <div class="p-4 border rounded-xl dark:border-gray-700">
                    <h4 class="font-bold text-gray-700 dark:text-gray-300 mb-2">DIO (Rotation Stocks)</h4>
                    <p class="text-3xl font-bold text-blue-600">25 Jours</p>
                    <p class="text-xs text-gray-500">Rotation rapide</p>
                </div>
            </div>
        </div>
    </div>
</template>


