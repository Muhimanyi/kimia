<template>
    <ComponentCard title="Fournisseurs">
        <div class="max-w-full overflow-x-auto custom-scrollbar">
            <table class="min-w-full">
                <thead>
                    <tr class="border-b border-gray-200 dark:border-gray-700">
                        <th class="px-5 py-3 text-left w-3/11 sm:px-6">
                            <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Nom du
                                fournisseur</p>
                        </th>
                        <th class="px-5 py-3 text-left w-2/11 sm:px-6">
                            <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Adresses
                            </p>
                        </th>
                        <th class="px-5 py-3 text-left w-2/11 sm:px-6">
                            <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Contacts
                            </p>
                        </th>
                        <th class="px-5 py-3 text-left w-2/11 sm:px-6">
                            <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Itineraires
                            </p>
                        </th>

                    </tr>
                </thead>
                <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
                    <tr v-for="(f, index) in fournisseurs" :key="index"
                        class="border-t border-gray-100 dark:border-gray-800">
                        <td class="px-5 py-4 sm:px-6">
                            <div class="flex items-center gap-3">
                                <div class="w-10 h-10 overflow-hidden rounded-full">
                                    <img :src="f.avatar" :alt="f.nom" />
                                </div>
                                <div>
                                    <span class="block font-medium text-gray-800 text-theme-sm dark:text-white/90">
                                        {{ f.nom }}
                                    </span>
                                    <span class="block text-gray-500 text-theme-xs dark:text-gray-400">
                                        {{ f.type }}
                                    </span>
                                </div>
                            </div>
                        </td>
                        <td class="px-5 py-4 sm:px-6">
                            <p class="text-gray-500 text-theme-sm dark:text-gray-400">{{ f.adresse }}</p>
                        </td>
                        <td class="px-5 py-4 sm:px-6">
                            <p class="text-gray-500 text-theme-sm dark:text-gray-400" v-for="c in f.contacts">{{
                                c }}</p>
                        </td>
                        <td class="px-5 py-4 sm:px-6">
                            <p class="text-gray-500 text-theme-sm dark:text-gray-400 flex items-center gap-2">
                                {{ f.itineraires }}
                                <button class="p-1 bg-blue-400 rounded text-slate-200 hover:bg-blue-300 hover:text-black transition duration-300 ease-in">
                                    Voir 
                                </button>
                            </p>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </ComponentCard>
</template>

<script setup>
import { ref } from 'vue';
const fournisseurs = ref([
    {
        nom: 'PrimaCard',
        type: 'Entreprise',
        avatar: '/images/user/user-17.jpg',
        adresse: 'Kinshasa Malibu 98',
        contacts: ['+24390844336', 'primacard@gmail.com'],
        itineraires: 3,
    },
    {
        nom: 'Nabiru Don',
        type: 'Particulier',
        avatar: '/images/user/user-17.jpg',
        adresse: 'Goma Centre 13',
        contacts: ['+24390844336', 'don@gmail.com'],
        itineraires: 3,
    },
])

</script>