<template>
    <div class="space-y-6 animate-fade-in">
        <!-- Header & Actions -->
        <div class="flex justify-between items-center bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
            <h2 class="text-lg font-bold text-gray-900 dark:text-white">Registre des Immobilisations</h2>
            <button @click="showModal = true" class="flex items-center gap-2 x-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition">
                <Plus/> Nouveau Bien
            </button>
        </div>

        <!-- Asset List -->
        <div class="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
            <table class="min-w-full text-sm text-left">
                <thead class="bg-gray-50 dark:bg-gray-700/50 text-xs uppercase font-bold text-gray-500">
                    <tr>
                        <th class="px-6 py-4">Désignation</th>
                        <th class="px-6 py-4">Catégorie</th>
                        <th class="px-6 py-4 text-right">Valeur d'Origine</th>
                        <th class="px-6 py-4 text-center">Date Acq.</th>
                        <th class="px-6 py-4 text-center">Méthode</th>
                        <th class="px-6 py-4 text-right">VNC Actuelle</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-gray-100 dark:divide-gray-700">
                    <tr v-for="asset in assets" :key="asset.id" class="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                        <td class="px-6 py-4 font-medium text-gray-900 dark:text-white">{{ asset.name }}</td>
                        <td class="px-6 py-4 text-gray-500">{{ asset.category }}</td>
                        <td class="px-6 py-4 text-right font-mono">{{ format(asset.originalValue) }}</td>
                        <td class="px-6 py-4 text-center">{{ asset.acquisitionDate }}</td>
                        <td class="px-6 py-4 text-center">
                            <span class="px-2 py-1 bg-indigo-50 text-indigo-600 rounded text-xs font-bold">{{ asset.method }}</span>
                        </td>
                        <td class="px-6 py-4 text-right font-bold text-emerald-600">{{ format(asset.currentValue) }}</td>
                    </tr>
                </tbody>
            </table>
        </div>

        <!-- Modal Ajout -->
        <div v-if="showModal" class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div class="bg-white dark:bg-gray-800 rounded-xl shadow-2xl w-full max-w-2xl p-6">
                <h3 class="text-xl font-bold mb-4 dark:text-white">Enregistrer une Immobilisation</h3>
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-xs font-bold text-gray-500 uppercase mb-1">Nom du bien</label>
                        <input v-model="newAsset.name" type="text" class="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                    </div>
                    <div>
                        <label class="block text-xs font-bold text-gray-500 uppercase mb-1">Catégorie</label>
                        <select v-model="newAsset.category" class="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                            <option>Corporel (Machine, Véhicule)</option>
                            <option>Incorporel (Logiciel, Brevet)</option>
                            <option>Financier</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-xs font-bold text-gray-500 uppercase mb-1">Valeur d'Origine</label>
                        <input v-model.number="newAsset.originalValue" type="number" class="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                    </div>
                    <div>
                        <label class="block text-xs font-bold text-gray-500 uppercase mb-1">Valeur Résiduelle</label>
                        <input v-model.number="newAsset.residualValue" type="number" class="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                    </div>
                    <div>
                        <label class="block text-xs font-bold text-gray-500 uppercase mb-1">Durée de vie (Ans)</label>
                        <input v-model.number="newAsset.lifespan" type="number" class="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                    </div>
                    <div>
                        <label class="block text-xs font-bold text-gray-500 uppercase mb-1">Méthode d'Amortissement</label>
                        <select v-model="newAsset.method" class="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                            <option value="Linéaire">Linéaire</option>
                            <option value="Dégressif">Dégressif</option>
                            <option value="Variable">Variable (Unités d'œuvre)</option>
                        </select>
                    </div>
                </div>
                <div class="flex justify-end gap-3 mt-6">
                    <button @click="showModal = false" class="px-4 py-2 text-gray-500 hover:bg-gray-100 rounded">Annuler</button>
                    <button @click="addAsset" class="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">Enregistrer</button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import {Plus} from 'lucide-vue-next';
const format = (v) => v.toLocaleString('fr-FR', { style: 'currency', currency: 'USD' });
const showModal = ref(false);

const assets = ref([
    { id: 1, name: 'Machine Industrielle X500', category: 'Corporel', originalValue: 50000, residualValue: 5000, acquisitionDate: '2023-01-15', lifespan: 5, method: 'Linéaire', currentValue: 41000 },
    { id: 2, name: 'Camion Livraison', category: 'Corporel', originalValue: 35000, residualValue: 2000, acquisitionDate: '2022-06-10', lifespan: 4, method: 'Dégressif', currentValue: 22500 },
]);

const newAsset = ref({ name: '', category: 'Corporel', originalValue: 0, residualValue: 0, lifespan: 5, method: 'Linéaire' });

function addAsset() {
    assets.value.push({
        id: Date.now(),
        ...newAsset.value,
        acquisitionDate: new Date().toISOString().split('T')[0],
        currentValue: newAsset.value.originalValue // Initial value
    });
    showModal.value = false;
}
</script>
