<template>
    <div class="space-y-6">
        <!-- KPI Cards -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div v-for="(stat, index) in stats" :key="index" class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 transition-all hover:shadow-md">
                <div class="flex items-center justify-between">
                    <div>
                        <p class="text-sm font-medium text-gray-500 dark:text-gray-400">{{ stat.title }}</p>
                        <p class="text-2xl font-bold text-gray-900 dark:text-white mt-1">{{ stat.value }}</p>
                    </div>
                    <div :class="`p-3 rounded-full ${stat.iconBg} ${stat.iconColor}`">
                        <component :is="stat.icon" class="w-6 h-6" />
                    </div>
                </div>
                <div class="mt-4 flex items-center text-sm">
                    <span :class="stat.trendUp ? 'text-green-500' : 'text-red-500'" class="font-medium flex items-center">
                        {{ stat.trend }}
                    </span>
                    <span class="text-gray-500 dark:text-gray-400 ml-2">vs mois dernier</span>
                </div>
            </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <!-- Alertes et Rappels -->
            <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                <div class="flex items-center justify-between mb-4">
                    <h3 class="text-lg font-bold text-gray-900 dark:text-white">Alertes & Rappels</h3>
                    <span class="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded dark:bg-red-900 dark:text-red-300">2 urgents</span>
                </div>
                <div class="space-y-4">
                    <div v-for="alert in alerts" :key="alert.id" class="flex items-start p-4 bg-red-50 dark:bg-red-900/20 rounded-xl border-l-4 border-red-500">
                        <div class="ml-3 w-full">
                            <div class="flex justify-between">
                                <h4 class="text-sm font-semibold text-red-800 dark:text-red-300">{{ alert.title }}</h4>
                                <span class="text-xs text-red-600 dark:text-red-400">{{ alert.date }}</span>
                            </div>
                            <p class="text-sm text-red-700 dark:text-red-400 mt-1">{{ alert.message }}</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Répartition par Catégorie -->
            <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-6">Crédits par Catégorie</h3>
                <div class="space-y-5">
                    <div v-for="cat in categories" :key="cat.name">
                        <div class="flex justify-between text-sm font-medium text-gray-900 dark:text-white mb-2">
                            <span>{{ cat.name }}</span>
                            <span class="text-gray-500 dark:text-gray-400">{{ cat.amount }} ({{ cat.percentage }}%)</span>
                        </div>
                        <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                            <div class="bg-indigo-600 h-2.5 rounded-full transition-all duration-500" :style="{ width: cat.percentage + '%' }"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, markRaw } from 'vue';

// Icônes simulées (vous pouvez utiliser lucide-vue-next ou heroicons)
const CreditCardIcon = { template: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>' };
const TrendingUpIcon = { template: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>' };

const stats = ref([
    { title: 'Total Emprunts', value: '125,000 €', trend: '+12%', trendUp: true, iconBg: 'bg-blue-100 dark:bg-blue-900/30', iconColor: 'text-blue-600 dark:text-blue-400', icon: markRaw(CreditCardIcon) },
    { title: 'Total Prêts', value: '45,000 €', trend: '+5%', trendUp: true, iconBg: 'bg-green-100 dark:bg-green-900/30', iconColor: 'text-green-600 dark:text-green-400', icon: markRaw(TrendingUpIcon) },
    { title: 'Échéances ce mois', value: '3,200 €', trend: '-2%', trendUp: false, iconBg: 'bg-yellow-100 dark:bg-yellow-900/30', iconColor: 'text-yellow-600 dark:text-yellow-400', icon: markRaw(CreditCardIcon) },
    { title: 'Restant Dû', value: '80,000 €', trend: '-5%', trendUp: true, iconBg: 'bg-purple-100 dark:bg-purple-900/30', iconColor: 'text-purple-600 dark:text-purple-400', icon: markRaw(CreditCardIcon) },
]);

const alerts = ref([
    { id: 1, title: 'Échéance proche', message: 'Le remboursement du prêt "Banque Populaire" arrive à échéance dans 3 jours.', date: 'Aujourd\'hui' },
    { id: 2, title: 'Validation requise', message: 'Nouvelle demande de crédit fournisseur en attente de validation.', date: 'Hier' },
]);

const categories = ref([
    { name: 'Bancaire', percentage: 60, amount: '75,000 €' },
    { name: 'Commercial', percentage: 25, amount: '31,250 €' },
    { name: 'Associé', percentage: 10, amount: '12,500 €' },
    { name: 'Autre', percentage: 5, amount: '6,250 €' },
]);
</script>
