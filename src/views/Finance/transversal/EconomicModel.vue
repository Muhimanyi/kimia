<template>
    <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-6">Définition du Modèle Économique</h3>
        
        <div class="mb-6">
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Sélectionner un Projet</label>
            <select v-model="selectedProject" class="w-full md:w-1/2 rounded-xl border-gray-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2 px-3">
                <option value="">-- Choisir --</option>
                <option value="1">Refonte Site Web</option>
                <option value="2">App Mobile Logistique</option>
            </select>
        </div>

        <div v-if="selectedProject" class="space-y-4 border-t border-gray-200 dark:border-gray-700 pt-6">
            <h4 class="font-medium text-gray-900 dark:text-white">Type de Facturation</h4>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <label class="flex items-center p-4 border rounded-xl cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700" :class="model === 'fixed' ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20' : 'border-gray-200 dark:border-gray-600'">
                    <input type="radio" v-model="model" value="fixed" class="text-indigo-600 focus:ring-indigo-500">
                    <span class="ml-3 text-sm font-medium text-gray-900 dark:text-white">Forfaitaire (Fixed Price)</span>
                </label>
                <label class="flex items-center p-4 border rounded-xl cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700" :class="model === 'time' ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20' : 'border-gray-200 dark:border-gray-600'">
                    <input type="radio" v-model="model" value="time" class="text-indigo-600 focus:ring-indigo-500">
                    <span class="ml-3 text-sm font-medium text-gray-900 dark:text-white">Régie (Time & Material)</span>
                </label>
                <label class="flex items-center p-4 border rounded-xl cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700" :class="model === 'subscription' ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20' : 'border-gray-200 dark:border-gray-600'">
                    <input type="radio" v-model="model" value="subscription" class="text-indigo-600 focus:ring-indigo-500">
                    <span class="ml-3 text-sm font-medium text-gray-900 dark:text-white">Abonnement (SaaS)</span>
                </label>
            </div>

            <div class="mt-4">
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Taux / Montant</label>
                <input type="number" class="w-full md:w-1/3 rounded-xl border-gray-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500 py-2 px-3" placeholder="0.00">
            </div>

            <div class="flex justify-end mt-6">
                <button class="px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700">Appliquer le modèle</button>
            </div>
        </div>
    </div>
</template>
<script setup>
import { ref } from 'vue';
const selectedProject = ref('');
const model = ref('fixed');
</script>
