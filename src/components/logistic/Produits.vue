<template>
    <ComponentCard title="Produits">
        <div class="max-w-full overflow-x-auto custom-scrollbar">
            <table class="min-w-full">
                <thead>
                    <tr class="border-b border-gray-200 dark:border-gray-700">
                        <th class="px-5 py-3 text-left w-3/11 sm:px-6">
                            <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Nom du
                                Produits</p>
                        </th>
                        <th class="px-5 py-3 text-left w-2/11 sm:px-6">
                            <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Code Produit
                            </p>
                        </th>
                        <th class="px-5 py-3 text-left w-2/11 sm:px-6">
                            <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Quantite Stock
                            </p>
                        </th>
                        <th class="px-5 py-3 text-left w-2/11 sm:px-6">
                            <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Marge</p>
                        </th>
                        <th class="px-5 py-3 text-left w-2/11 sm:px-6">
                            <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">fournisseurs
                            </p>
                        </th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
                    <tr v-for="(user, index) in usersproduits" :key="index"
                        class="border-t border-gray-100 dark:border-gray-800">
                        <td class="px-5 py-4 sm:px-6">
                            <div class="flex items-center gap-3">
                                <div class="w-10 h-10 overflow-hidden rounded-full">
                                    <img :src="user.avatar" :alt="user.nomProduit" />
                                </div>
                                <div>
                                    <span class="block font-medium text-gray-800 text-theme-sm dark:text-white/90">
                                        {{ user.nomProduit }}
                                    </span>
                                    <span class="block text-gray-500 text-theme-xs dark:text-gray-400">
                                        {{ user.type }}
                                    </span>
                                </div>
                            </div>
                        </td>
                        <td class="px-5 py-4 sm:px-6">
                            <p class="text-gray-500 text-theme-sm dark:text-gray-400">{{ user.code }}</p>
                        </td>
                        <td class="px-5 py-4 sm:px-6">
                            <p class="text-gray-500 text-theme-sm dark:text-gray-400">{{ user.QnteStock }}</p>
                        </td>
                        <td class="px-5 py-4 sm:px-6">
                            <span :class="[
                                'rounded-full px-2 py-0.5 text-theme-xs font-medium',
                                {
                                    'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500':
                                        user.QnteStock >= user.marge,
                                    'bg-warning-50 text-warning-600 dark:bg-warning-500/15 dark:text-warning-400':
                                        user.QnteStock >= user.marge && user.QnteStock <= user.marge + 500,
                                    'bg-error-50 text-error-700 dark:bg-error-500/15 dark:text-error-500':
                                        user.QnteStock <= user.marge,
                                },
                            ]">
                                {{ user.marge }}
                            </span>
                        </td>
                        <td class="px-5 py-4 sm:px-6">
                            <p class="text-gray-500 text-theme-sm dark:text-gray-400">{{ user.fournisseurs }}
                            </p>
                        </td>
                        <td class="px-5 py-4 sm:px-6">
                            <p class="text-gray-500 text-theme-sm dark:text-gray-400">
                                <router-link to="/Aprovisionement/Itineraire" class="p-2 bg-blue-400 rounded text-slate-800">itineraires</router-link>
                            </p>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </ComponentCard>
</template>

<script setup>
import { ref } from "vue";
import ComponentCard from '@/components/common/ComponentCard.vue'

const usersproduits = ref([
    {
        nomProduit: 'Biscuit Cremica',
        type: 'Tertiaire',
        avatar: '/images/user/user-17.jpg',
        code: '90KI8-T',
        QnteStock: 2435,
        marge: 1000,
        fournisseurs: 3,
    },
    {
        nomProduit: 'Biscuit Parle G',
        type: 'Tertiaire',
        avatar: '/images/user/user-18.jpg',
        code: 'GH78-y7B',
        QnteStock: 1500,
        marge: 1000,
        fournisseurs: 4,
    },
    {
        nomProduit: 'Farine Faribio',
        type: 'Primaire',
        avatar: '/images/user/user-19.jpg',
        code: 'F56-9KO',
        QnteStock: 100,
        marge: 1500,
        fournisseurs: 2,
    },
]);

</script>
