<template>
    <table class="w-full mb-8">
        <caption class="text-base font-semibold text-gray-800 dark:text-white/90 px-6 py-5 text-left border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-white/[0.03] rounded-t-xl">
            Stock Physique
        </caption>
        <thead>
            <tr class="border-b border-gray-200 dark:border-gray-700">
                <th class="px-5 py-3 text-left sm:px-6 font-medium text-gray-500 text-theme-xs dark:text-gray-400">Nom du Produit</th>
                <th class="px-5 py-3 text-left sm:px-6 font-medium text-gray-500 text-theme-xs dark:text-gray-400">Code Produit</th>
                <th class="px-5 py-3 text-left sm:px-6 font-medium text-gray-500 text-theme-xs dark:text-gray-400">Quantité</th>
                <th class="px-5 py-3 text-left sm:px-6 font-medium text-gray-500 text-theme-xs dark:text-gray-400">Fournisseurs</th>
                <th class="px-5 py-3 text-left sm:px-6 font-medium text-gray-500 text-theme-xs dark:text-gray-400">Actions</th>
            </tr>
        </thead>
        <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
            <tr v-for="(p, i) in produits" :key="'physique-'+i" class="border-t border-gray-100 dark:border-gray-800">
                <td class="px-5 py-4 sm:px-6 font-medium text-gray-800 text-theme-sm dark:text-white/90">{{ p.nomProduit }}</td>
                <td class="px-5 py-4 sm:px-6 text-gray-500 text-theme-sm dark:text-gray-400">{{ p.code }}</td>
                <td class="px-5 py-4 sm:px-6 text-gray-500 text-theme-sm dark:text-gray-400">{{ p.QnteStock }}</td>
                <td class="px-5 py-4 sm:px-6 text-gray-500 text-theme-sm dark:text-gray-400">{{ p.fournisseurs }}</td>
                <td class="px-5 py-4 sm:px-6">
                    <router-link to="/Aprovisionement/Itineraire" class="px-3 py-1 text-xs font-medium bg-blue-400 rounded text-slate-800">itinéraires</router-link>
                </td>
            </tr>
        </tbody>
    </table>

    <table class="w-full mb-8">
        <caption class="text-base font-semibold text-gray-800 dark:text-white/90 px-6 py-5 text-left border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-white/[0.03] rounded-t-xl">
            Stock en Transit
        </caption>
        <thead>
            <tr class="border-b border-gray-200 dark:border-gray-700">
                <th class="px-5 py-3 text-left sm:px-6 font-medium text-gray-500 text-theme-xs dark:text-gray-400">Nom du Produit</th>
                <th class="px-5 py-3 text-left sm:px-6 font-medium text-gray-500 text-theme-xs dark:text-gray-400">Code Produit</th>
                <th class="px-5 py-3 text-left sm:px-6 font-medium text-gray-500 text-theme-xs dark:text-gray-400">Quantité</th>
                <th class="px-5 py-3 text-left sm:px-6 font-medium text-gray-500 text-theme-xs dark:text-gray-400">Départ</th>
                <th class="px-5 py-3 text-left sm:px-6 font-medium text-gray-500 text-theme-xs dark:text-gray-400">Arrivée</th>
            </tr>
        </thead>
        <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
            <tr v-for="(p, i) in enTransit" :key="'transit-'+i" class="border-t border-gray-100 dark:border-gray-800">
                <td class="px-5 py-4 sm:px-6 font-medium text-gray-800 text-theme-sm dark:text-white/90">{{ p.nomProduit }}</td>
                <td class="px-5 py-4 sm:px-6 text-gray-500 text-theme-sm dark:text-gray-400">{{ p.code }}</td>
                <td class="px-5 py-4 sm:px-6 text-gray-500 text-theme-sm dark:text-gray-400">{{ p.QnteTransit }}</td>
                <td class="px-5 py-4 sm:px-6 text-gray-500 text-theme-sm dark:text-gray-400">{{ p.depart }}</td>
                <td class="px-5 py-4 sm:px-6 text-gray-500 text-theme-sm dark:text-gray-400">{{ p.arrivee }}</td>
            </tr>
        </tbody>
    </table>

    <table class="w-full mb-8">
        <caption class="text-base font-semibold text-gray-800 dark:text-white/90 px-6 py-5 text-left border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-white/[0.03] rounded-t-xl">
            Stock en Livraison
        </caption>
        <thead>
            <tr class="border-b border-gray-200 dark:border-gray-700">
                <th class="px-5 py-3 text-left sm:px-6 font-medium text-gray-500 text-theme-xs dark:text-gray-400">Nom du Produit</th>
                <th class="px-5 py-3 text-left sm:px-6 font-medium text-gray-500 text-theme-xs dark:text-gray-400">Code Produit</th>
                <th class="px-5 py-3 text-left sm:px-6 font-medium text-gray-500 text-theme-xs dark:text-gray-400">Quantité</th>
                <th class="px-5 py-3 text-left sm:px-6 font-medium text-gray-500 text-theme-xs dark:text-gray-400">Client</th>
                <th class="px-5 py-3 text-left sm:px-6 font-medium text-gray-500 text-theme-xs dark:text-gray-400">Livré le</th>
            </tr>
        </thead>
        <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
            <tr v-for="(p, i) in enLivraison" :key="'livraison-'+i" class="border-t border-gray-100 dark:border-gray-800">
                <td class="px-5 py-4 sm:px-6 font-medium text-gray-800 text-theme-sm dark:text-white/90">{{ p.nomProduit }}</td>
                <td class="px-5 py-4 sm:px-6 text-gray-500 text-theme-sm dark:text-gray-400">{{ p.code }}</td>
                <td class="px-5 py-4 sm:px-6 text-gray-500 text-theme-sm dark:text-gray-400">{{ p.QnteLivraison }}</td>
                <td class="px-5 py-4 sm:px-6 text-gray-500 text-theme-sm dark:text-gray-400">{{ p.client }}</td>
                <td class="px-5 py-4 sm:px-6 text-gray-500 text-theme-sm dark:text-gray-400">{{ p.livreLe }}</td>
            </tr>
        </tbody>
    </table>

    <table class="w-full">
        <caption class="text-base font-semibold text-gray-800 dark:text-white/90 px-6 py-5 text-left border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-white/[0.03] rounded-t-xl">
            Stock en Production
        </caption>
        <thead>
            <tr class="border-b border-gray-200 dark:border-gray-700">
                <th class="px-5 py-3 text-left sm:px-6 font-medium text-gray-500 text-theme-xs dark:text-gray-400">Nom du Produit</th>
                <th class="px-5 py-3 text-left sm:px-6 font-medium text-gray-500 text-theme-xs dark:text-gray-400">Code Produit</th>
                <th class="px-5 py-3 text-left sm:px-6 font-medium text-gray-500 text-theme-xs dark:text-gray-400">Quantité</th>
                <th class="px-5 py-3 text-left sm:px-6 font-medium text-gray-500 text-theme-xs dark:text-gray-400">Statut</th>
                <th class="px-5 py-3 text-left sm:px-6 font-medium text-gray-500 text-theme-xs dark:text-gray-400">Date fin</th>
            </tr>
        </thead>
        <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
            <tr v-for="(p, i) in enProduction" :key="'prod-'+i" class="border-t border-gray-100 dark:border-gray-800">
                <td class="px-5 py-4 sm:px-6 font-medium text-gray-800 text-theme-sm dark:text-white/90">{{ p.nomProduit }}</td>
                <td class="px-5 py-4 sm:px-6 text-gray-500 text-theme-sm dark:text-gray-400">{{ p.code }}</td>
                <td class="px-5 py-4 sm:px-6 text-gray-500 text-theme-sm dark:text-gray-400">{{ p.QnteProduction }}</td>
                <td class="px-5 py-4 sm:px-6">
                    <span :class="[
                        'inline-block rounded-full px-2 py-0.5 text-theme-xs font-medium',
                        p.statut === 'Terminé' ? 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500' :
                        p.statut === 'En cours' ? 'bg-warning-50 text-warning-600 dark:bg-warning-500/15 dark:text-warning-400' :
                        'bg-error-50 text-error-700 dark:bg-error-500/15 dark:text-error-500'
                    ]">{{ p.statut }}</span>
                </td>
                <td class="px-5 py-4 sm:px-6 text-gray-500 text-theme-sm dark:text-gray-400">{{ p.dateFin }}</td>
            </tr>
        </tbody>
    </table>
</template>

<script setup>
import { ref } from "vue";

const produits = ref([
    {
        nomProduit: 'Biscuit Cremica',
        code: '90KI8-T',
        QnteStock: 2435,
        fournisseurs: 3,
    },
    {
        nomProduit: 'Biscuit Parle G',
        code: 'GH78-y7B',
        QnteStock: 1500,
        fournisseurs: 4,
    },
    {
        nomProduit: 'Farine Faribio',
        code: 'F56-9KO',
        QnteStock: 100,
        fournisseurs: 2,
    },
]);

const enTransit = ref([
    {
        nomProduit: 'Biscuit Cremica',
        code: '90KI8-T',
        QnteTransit: 500,
        depart: 'Dakar',
        arrivee: 'Thiès',
    },
    {
        nomProduit: 'Biscuit Parle G',
        code: 'GH78-y7B',
        QnteTransit: 300,
        depart: 'Saint-Louis',
        arrivee: 'Dakar',
    },
]);

const enLivraison = ref([
    {
        nomProduit: 'Farine Faribio',
        code: 'F56-9KO',
        QnteLivraison: 50,
        client: 'Boulangerie Moderne',
        livreLe: '16/06/2026',
    },
]);

const enProduction = ref([
    {
        nomProduit: 'Biscuit Cremica',
        code: '90KI8-T',
        QnteProduction: 1000,
        statut: 'En cours',
        dateFin: '20/06/2026',
    },
    {
        nomProduit: 'Farine Faribio',
        code: 'F56-9KO',
        QnteProduction: 200,
        statut: 'Terminé',
        dateFin: '15/06/2026',
    },
]);
</script>
