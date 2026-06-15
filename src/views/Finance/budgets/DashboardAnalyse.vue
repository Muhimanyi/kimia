<template>
    <div class="space-y-6">
        <!-- KPIs Principaux -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                <h3 class="text-gray-500 text-xs font-bold uppercase tracking-wider">Chiffre d'Affaires (YTD)</h3>
                <div class="mt-2 flex items-baseline gap-2">
                    <span class="text-2xl font-black text-gray-900 dark:text-white">1,240,500 €</span>
                    <span class="text-xs font-bold text-green-500 bg-green-100 dark:bg-green-900/30 px-2 py-0.5 rounded-full">+12%</span>
                </div>
            </div>
            <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                <h3 class="text-gray-500 text-xs font-bold uppercase tracking-wider">Marge Nette</h3>
                <div class="mt-2 flex items-baseline gap-2">
                    <span class="text-2xl font-black text-indigo-600 dark:text-indigo-400">18.5%</span>
                    <span class="text-xs font-bold text-gray-400">vs 15% obj.</span>
                </div>
            </div>
            <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                <h3 class="text-gray-500 text-xs font-bold uppercase tracking-wider">EBITDA</h3>
                <div class="mt-2 flex items-baseline gap-2">
                    <span class="text-2xl font-black text-gray-900 dark:text-white">320,000 €</span>
                </div>
            </div>
            <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                <h3 class="text-gray-500 text-xs font-bold uppercase tracking-wider">Trésorerie Nette</h3>
                <div class="mt-2 flex items-baseline gap-2">
                    <span class="text-2xl font-black text-emerald-600 dark:text-emerald-400">85,400 €</span>
                </div>
            </div>
        </div>

        <!-- Graphiques et Analyses Rapides -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-4">Évolution Mensuelle (CA vs Charges)</h3>
                <div class="h-64 flex items-center justify-center bg-gray-50 dark:bg-gray-900 rounded-xl border border-dashed border-gray-300 dark:border-gray-700">
                    <p class="text-gray-400 text-sm">Graphique en barres (CA) et ligne (Charges) à intégrer ici</p>
                </div>
            </div>
            <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-4">Répartition des Coûts</h3>
                <div class="h-64 flex items-center justify-center bg-gray-50 dark:bg-gray-900 rounded-xl border border-dashed border-gray-300 dark:border-gray-700">
                    <p class="text-gray-400 text-sm">Graphique Donut (Salaires, Achats, Marketing, etc.)</p>
                </div>
            </div>
        </div>
    </div>
</template>

