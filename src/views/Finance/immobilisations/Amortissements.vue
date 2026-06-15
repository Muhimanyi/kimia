<template>
    <div class="space-y-6 animate-fade-in">
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <!-- Selection Panel -->
            <div class="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
                <h3 class="text-sm font-black uppercase mb-4 text-gray-500">Sélectionner un Bien</h3>
                <select v-model="selectedAssetId" class="w-full p-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl mb-4 dark:text-white">
                    <option v-for="asset in assets" :key="asset.id" :value="asset.id">{{ asset.name }}</option>
                </select>
                
                <div v-if="selectedAsset" class="space-y-3 text-sm">
                    <div class="flex justify-between">
                        <span class="text-gray-500">Valeur Origine:</span>
                        <span class="font-bold dark:text-white">{{ format(selectedAsset.originalValue) }}</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-gray-500">Valeur Résiduelle:</span>
                        <span class="font-bold dark:text-white">{{ format(selectedAsset.residualValue) }}</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-gray-500">Durée:</span>
                        <span class="font-bold dark:text-white">{{ selectedAsset.lifespan }} ans</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-gray-500">Méthode:</span>
                        <span class="font-bold text-indigo-600">{{ selectedAsset.method }}</span>
                    </div>
                </div>
            </div>

            <!-- Schedule Table -->
            <div class="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
                <div class="p-4 border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
                    <h3 class="text-sm font-black uppercase text-gray-600 dark:text-gray-300">Tableau d'Amortissement Prévisionnel</h3>
                </div>
                <table class="min-w-full text-xs text-right">
                    <thead class="bg-gray-100 dark:bg-gray-900 text-gray-500 font-bold uppercase">
                        <tr>
                            <th class="px-4 py-3 text-left">Année</th>
                            <th class="px-4 py-3">Base Amortissable</th>
                            <th class="px-4 py-3">Annuité</th>
                            <th class="px-4 py-3">Cumul</th>
                            <th class="px-4 py-3">VNC (Fin)</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100 dark:divide-gray-700">
                        <tr v-for="row in schedule" :key="row.year" class="dark:text-gray-300">
                            <td class="px-4 py-3 text-left font-bold">{{ row.year }}</td>
                            <td class="px-4 py-3">{{ format(row.base) }}</td>
                            <td class="px-4 py-3 font-bold text-rose-500">{{ format(row.annuity) }}</td>
                            <td class="px-4 py-3 text-gray-500">{{ format(row.cumul) }}</td>
                            <td class="px-4 py-3 font-black text-emerald-600">{{ format(row.vnc) }}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const format = (v) => v.toLocaleString('fr-FR', { style: 'currency', currency: 'USD' });

const assets = ref([
    { id: 1, name: 'Machine Industrielle X500', originalValue: 50000, residualValue: 5000, lifespan: 5, method: 'Linéaire', startYear: 2023 },
    { id: 2, name: 'Camion Livraison', originalValue: 35000, residualValue: 2000, lifespan: 4, method: 'Dégressif', startYear: 2022 },
]);

const selectedAssetId = ref(1);

const selectedAsset = computed(() => assets.value.find(a => a.id === selectedAssetId.value));

const schedule = computed(() => {
    if (!selectedAsset.value) return [];
    
    const asset = selectedAsset.value;
    const rows = [];
    let currentVNC = asset.originalValue;
    let cumul = 0;
    const baseAmortissable = asset.originalValue - asset.residualValue;

    for (let i = 0; i < asset.lifespan; i++) {
        let annuity = 0;
        
        if (asset.method === 'Linéaire') {
            annuity = baseAmortissable / asset.lifespan;
        } else if (asset.method === 'Dégressif') {
            // Simplification: Taux double du linéaire
            const rate = (1 / asset.lifespan) * 2; 
            annuity = currentVNC * rate;
            // Switch to linear if beneficial (simplified logic)
            if (annuity < (currentVNC - asset.residualValue) / (asset.lifespan - i)) {
                 annuity = (currentVNC - asset.residualValue) / (asset.lifespan - i);
            }
        }

        // Adjust last year to match residual value exactly
        if (i === asset.lifespan - 1) {
            annuity = currentVNC - asset.residualValue;
        }

        cumul += annuity;
        currentVNC -= annuity;

        rows.push({
            year: asset.startYear + i,
            base: asset.method === 'Linéaire' ? baseAmortissable : (currentVNC + annuity),
            annuity: annuity,
            cumul: cumul,
            vnc: currentVNC
        });
    }
    return rows;
});
</script>
