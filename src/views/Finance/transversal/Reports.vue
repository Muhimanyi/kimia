<template>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Rapports Financiers</h3>
            <ul class="space-y-4">
                <li class="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
                    <span class="text-sm font-medium text-gray-700 dark:text-gray-200">Bilan Mensuel</span>
                    <button class="text-sm text-indigo-600 hover:text-indigo-800 dark:text-indigo-400">Télécharger PDF</button>
                </li>
                <li class="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
                    <span class="text-sm font-medium text-gray-700 dark:text-gray-200">État des Crédits</span>
                    <button class="text-sm text-indigo-600 hover:text-indigo-800 dark:text-indigo-400">Télécharger CSV</button>
                </li>
            </ul>
        </div>
        <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Rapports Opérationnels</h3>
            <div class="flex flex-col items-center justify-center h-32 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl">
                <p class="text-gray-500 dark:text-gray-400 text-sm mb-2">Générer un rapport personnalisé</p>
                <button class="px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm hover:bg-indigo-700">Configurer</button>
            </div>
        </div>
    </div>
</template>
