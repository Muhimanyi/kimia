<template>
    <div class="max-w-2xl mx-auto">
        <div class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
            <div class="text-center mb-6">
                <div
                    class="w-16 h-16 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calculator />
                </div>
                <h2 class="text-2xl font-bold text-gray-900 dark:text-white">Ouverture / Clôture de Caisse</h2>
                <p class="text-sm text-gray-500">Par Agent Temporel</p>
            </div>

            <div class="space-y-6">
                <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Sélectionner la
                        Caisse</label>
                    <select
                        class="w-full border rounded-xl px-3 py-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                        <option>Caisse Principale Siège</option>
                        <option>Caisse Agence Nord</option>
                    </select>
                </div>

                <div class="flex justify-between p-4 bg-gray-100 dark:bg-gray-900 rounded-xl">
                    <span class="text-gray-600 dark:text-gray-400 font-medium">Solde Théorique (Précédent) :</span>
                    <span class="font-bold text-lg text-gray-900 dark:text-white">8,500.00 €</span>
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Montant Physique
                        Compté</label>
                    <input v-model.number="montantPhysique" type="number" placeholder="0.00"
                        class="w-full px-4 py-3 rounded-xl border-2 border-indigo-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white text-2xl font-black text-center focus:border-indigo-500 outline-none transition" />
                </div>

                <div v-if="ecart !== null" class="p-4 rounded-xl text-center transition-all"
                    :class="ecart === 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'">
                    <p class="text-sm uppercase font-bold tracking-widest">Écart de caisse</p>
                    <p class="text-2xl font-black">{{ ecart.toFixed(2) }} €</p>
                    <p v-if="ecart < 0" class="text-xs mt-1">Une pénalité ou avance sur salaire peut être
                        appliquée.</p>
                    <p v-if="ecart > 0" class="text-xs mt-1">Un excédent a été constaté.</p>
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Mot de passe
                        Agent</label>
                    <input type="password"
                        class="w-full border rounded-xl px-3 py-2 dark:bg-gray-700 dark:border-gray-600" />
                </div>

                <div class="flex gap-4 pt-4">
                    <button @click="calculerEcart"
                        class="flex-1 py-3 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-lg transition">Ouvrir
                        la Caisse</button>
                    <button @click="calculerEcart"
                        class="flex-1 py-3 text-sm font-bold text-white bg-amber-600 hover:bg-amber-700 rounded-xl shadow-lg transition">Clôturer
                        la Caisse</button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { Calculator } from 'lucide-vue-next';
import { ref, computed } from 'vue';

const soldeTheorique = ref(8500.00);
const montantPhysique = ref(null);

const ecart = computed(() => {
    if (montantPhysique.value === null) return null;
    return montantPhysique.value - soldeTheorique.value;
});

function calculerEcart() {
    if (montantPhysique.value === null) {
        alert("Veuillez saisir le montant physique compté.");
    }
    // La computed property 'ecart' se met à jour automatiquement.
    // Ici, on pourrait ajouter la logique de sauvegarde.
}
</script>
