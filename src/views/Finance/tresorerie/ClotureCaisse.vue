<template>
    <div class="space-y-6 animate-fade-in">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div
                class="md:col-span-2 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
                <div class="flex justify-between items-center mb-6">
                    <h3 class="text-sm font-black uppercase tracking-wider flex items-center gap-2 dark:text-white">
                        <component :is="isCaisseOpen ? Sun : Moon"
                            :class="isCaisseOpen ? 'text-amber-500' : 'text-indigo-500'" :size="20" />
                        Session de Caisse : {{ isCaisseOpen ? 'Ouverte' : 'Clôturée' }}
                    </h3>
                    <span v-if="isCaisseOpen"
                        class="text-[10px] bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full font-bold">EN
                        COURS</span>
                </div>

                <div v-if="isCaisseOpen" class="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div class="p-3 bg-gray-50 dark:bg-gray-900 rounded-xl">
                        <p class="text-[10px] text-gray-400 font-bold uppercase">Ouverture</p>
                        <p class="font-mono font-bold dark:text-white">{{ format(soldeOuverture) }}</p>
                    </div>
                    <div class="p-3 bg-gray-50 dark:bg-gray-900 rounded-xl">
                        <p class="text-[10px] text-emerald-500 font-bold uppercase">Entrées (+)</p>
                        <p class="font-mono font-bold text-emerald-600">+ {{ format(totalEntrees) }}</p>
                    </div>
                    <div class="p-3 bg-gray-50 dark:bg-gray-900 rounded-xl">
                        <p class="text-[10px] text-rose-500 font-bold uppercase">Sorties (-)</p>
                        <p class="font-mono font-bold text-rose-600">- {{ format(totalSorties) }}</p>
                    </div>
                    <div
                        class="p-3 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl border border-indigo-100 dark:border-indigo-800">
                        <p class="text-[10px] text-indigo-600 dark:text-indigo-400 font-bold uppercase">Solde Théorique
                        </p>
                        <p class="font-mono font-black text-indigo-700 dark:text-indigo-300">{{ format(soldeTheorique)
                            }}</p>
                    </div>
                </div>

                <div v-else class="py-8 text-center">
                    <div
                        class="bg-indigo-50 dark:bg-indigo-900/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Lock :size="24" class="text-indigo-600" />
                    </div>
                    <h4 class="font-bold text-gray-800 dark:text-white">La caisse est actuellement fermée</h4>
                    <p class="text-xs text-gray-500 mb-6">Veuillez déclarer le fond de caisse pour commencer la journée.
                    </p>
                    <button @click="ouvrirCaisse"
                        class="px-6 py-2 bg-indigo-600 text-white rounded-xl font-bold text-sm hover:bg-indigo-700 transition">
                        Ouvrir la Caisse
                    </button>
                </div>
            </div>

            <div v-if="isCaisseOpen"
                class="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
                <h3 class="text-sm font-black uppercase mb-4 dark:text-white flex items-center gap-2">
                    <Scale :size="18" class="text-gray-400" /> Arrêté de Caisse
                </h3>
                <div class="space-y-4">
                    <div>
                        <label class="block text-[10px] font-bold text-gray-400 uppercase mb-1">Montant Réel Constaté
                            ($)</label>
                        <input type="number" v-model.number="soldePhysique" placeholder="Comptez votre cash..."
                            class="w-full bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 rounded-xl p-3 font-black text-lg dark:text-white focus:ring-2 focus:ring-indigo-500">
                    </div>

                    <div v-if="soldePhysique !== null" class="p-4 rounded-xl"
                        :class="ecart === 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'">
                        <div class="flex justify-between items-center">
                            <span class="text-xs font-bold uppercase">Écart de caisse :</span>
                            <span class="font-mono font-black">{{ format(ecart) }}</span>
                        </div>
                        <p v-if="ecart !== 0" class="text-[10px] mt-1 font-medium">
                            <AlertCircle :size="10" class="inline mr-1" /> Attention, un écart nécessite une
                            justification.
                        </p>
                    </div>

                    <button @click="cloturerCaisse" :disabled="soldePhysique === null"
                        class="w-full bg-gray-900 dark:bg-indigo-600 text-white font-bold py-3 rounded-xl hover:opacity-90 transition disabled:opacity-50">
                        Valider la Clôture
                    </button>
                </div>
            </div>
        </div>

        <div
            class="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
            <div class="p-4 border-b border-gray-100 dark:border-gray-700">
                <h3 class="text-xs font-black uppercase text-gray-400">Derniers Arrêtés de Caisse</h3>
            </div>
            <table class="min-w-full text-xs">
                <thead class="bg-gray-50 dark:bg-gray-700/50 text-gray-500 font-bold uppercase">
                    <tr>
                        <th class="px-6 py-3 text-left">Date de Clôture</th>
                        <th class="px-6 py-3 text-right">Théorique</th>
                        <th class="px-6 py-3 text-right">Réel</th>
                        <th class="px-6 py-3 text-right text-rose-500">Écart</th>
                        <th class="px-6 py-3 text-center">Responsable</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-gray-100 dark:divide-gray-700">
                    <tr v-for="log in logs" :key="log.id" class="dark:text-gray-400">
                        <td class="px-6 py-3 font-medium">{{ log.date }}</td>
                        <td class="px-6 py-3 text-right font-mono">{{ format(log.theorique) }}</td>
                        <td class="px-6 py-3 text-right font-mono">{{ format(log.reel) }}</td>
                        <td class="px-6 py-3 text-right font-mono font-bold"
                            :class="log.ecart < 0 ? 'text-rose-500' : 'text-emerald-500'">
                            {{ format(log.ecart) }}
                        </td>
                        <td class="px-6 py-3 text-center uppercase text-[10px] font-bold">{{ log.user }}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { Sun, Moon, Lock, Scale, AlertCircle, CheckCircle2 } from 'lucide-vue-next';

const format = (v) => v.toLocaleString('fr-FR', { style: 'currency', currency: 'USD' });

// État de la caisse
const isCaisseOpen = ref(true);
const soldeOuverture = ref(1200);
const totalEntrees = ref(450.50);
const totalSorties = ref(120.25);
const soldePhysique = ref(null);

// Historique
const logs = ref([
    { id: 1, date: '16/02/2026 17:30', theorique: 1530.25, reel: 1530.25, ecart: 0, user: 'Admin' },
    { id: 2, date: '15/02/2026 17:15', theorique: 1420.00, reel: 1415.00, ecart: -5, user: 'Caissier_A' },
]);

// Calculs
const soldeTheorique = computed(() => soldeOuverture.value + totalEntrees.value - totalSorties.value);
const ecart = computed(() => soldePhysique.value !== null ? soldePhysique.value - soldeTheorique.value : 0);

function ouvrirCaisse() {
    const fond = prompt("Entrez le fond de caisse d'ouverture ($) :", "0");
    if (fond !== null) {
        soldeOuverture.value = parseFloat(fond);
        isCaisseOpen.value = true;
    }
}

function cloturerCaisse() {
    if (confirm(`Confirmer la clôture avec un écart de ${format(ecart.value)} ?`)) {
        // Enregistrement dans l'historique
        logs.value.unshift({
            id: Date.now(),
            date: new Date().toLocaleString(),
            theorique: soldeTheorique.value,
            reel: soldePhysique.value,
            ecart: ecart.value,
            user: 'Admin'
        });
        isCaisseOpen.value = false;
        soldePhysique.value = null;
    }
}
</script>
