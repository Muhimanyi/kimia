<template>
    <div class="space-y-8 animate-in fade-in duration-700">
        <!-- HEADER STATS -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div v-for="caisse in caisses" :key="caisse.id"
                class="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden relative group transition-all hover:shadow-xl">
                <div class="flex justify-between items-start mb-4">
                    <div
                        class="w-10 h-10 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center text-indigo-600">
                        💰
                    </div>
                    <span
                        class="text-[8px] font-black uppercase tracking-widest text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded-xl">Actif</span>
                </div>
                <h4 class="text-[10px] font-black text-slate-400 uppercase tracking-widest">{{ caisse.nom }}</h4>
                <p class="text-2xl font-mono font-black text-slate-900 dark:text-white mt-1">{{
                    caisse.solde.toLocaleString() }} $</p>
                <div
                    class="absolute -right-4 -bottom-4 opacity-5 text-6xl transform rotate-12 group-hover:scale-110 transition-transform">
                    💵</div>
            </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <!-- LISTE DES CAISSES (Col 7) -->
            <div
                class="lg:col-span-7 bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
                <div class="flex justify-between items-center mb-6">
                    <h2 class="text-xl font-black text-slate-800 dark:text-white uppercase  tracking-tighter">Gestion
                        des Caisses</h2>
                    <button
                        class="px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 dark:shadow-none">
                        + Nouvelle Caisse
                    </button>
                </div>
                <div class="overflow-x-auto">
                    <table class="w-full text-left text-xs border-separate border-spacing-y-2">
                        <thead>
                            <tr class="text-slate-400 font-black uppercase text-[9px] tracking-widest ">
                                <th class="px-4 py-3">Caisse / Responsable</th>
                                <th class="px-4 py-3 text-right">Solde Actuel</th>
                                <th class="px-4 py-3 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="caisse in caisses" :key="caisse.id" @click="selectedCaisse = caisse"
                                :class="selectedCaisse?.id === caisse.id ? 'bg-indigo-50 dark:bg-indigo-900/40 border-indigo-200' : 'bg-slate-50 dark:bg-slate-800 border-transparent'"
                                class="group border-2 rounded-xl transition-all cursor-pointer hover:border-indigo-200">
                                <td class="px-4 py-4 rounded-l-2xl">
                                    <p class="font-black text-slate-800 dark:text-white uppercase">{{ caisse.nom }}</p>
                                    <p class="text-[9px] text-slate-400 font-bold ">{{ caisse.responsable }}</p>
                                </td>
                                <td
                                    class="px-4 py-4 text-right font-mono font-black text-base text-indigo-600 dark:text-indigo-400">
                                    {{ caisse.solde.toFixed(2) }} $
                                </td>
                                <td class="px-4 py-4 text-center space-x-2 rounded-r-2xl">
                                    <button
                                        class="p-2 hover:bg-emerald-100 dark:hover:bg-emerald-900/30 text-emerald-600 rounded-xl transition-colors"
                                        title="Entrée">➕</button>
                                    <button
                                        class="p-2 hover:bg-rose-100 dark:hover:bg-rose-900/30 text-rose-600 rounded-xl transition-colors"
                                        title="Sortie">➖</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- BLOC CLÔTURE (Col 5) -->
            <div
                class="lg:col-span-5 bg-white dark:bg-slate-900 p-6 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col justify-between">
                <div>
                    <h3 class="text-xl font-black text-slate-800 dark:text-white uppercase  tracking-tighter mb-2">
                        Clôture de Caisse</h3>
                    <p class="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-6 ">Arrêté journalier &
                        Vérification</p>

                    <div v-if="selectedCaisse" class="space-y-6 animate-in slide-in-from-right duration-500">
                        <div
                            class="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl border border-indigo-100 dark:border-indigo-800">
                            <p class="text-[9px] font-black text-indigo-500 uppercase mb-1">Caisse Sélectionnée</p>
                            <p class="text-sm font-black text-slate-700 dark:text-white uppercase">{{ selectedCaisse.nom
                                }}</p>
                        </div>

                        <div class="grid grid-cols-2 gap-4">
                            <div class="space-y-1">
                                <label
                                    class="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-2">Montant
                                    Attendu</label>
                                <input v-model.number="cloture.attendu" type="number"
                                    class="w-full p-4 bg-slate-50 dark:bg-slate-800 dark:text-white border-none rounded-xl text-xs font-black focus:ring-2 focus:ring-indigo-500 font-mono">
                            </div>
                            <div class="space-y-1">
                                <label
                                    class="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-2">Montant
                                    Reçu (Cash)</label>
                                <input v-model.number="cloture.recu" type="number"
                                    class="w-full p-4 bg-slate-100 dark:bg-slate-700 dark:text-white border-none rounded-xl text-xs font-black focus:ring-2 focus:ring-emerald-500 font-mono">
                            </div>
                        </div>

                        <div
                            class="p-6 rounded-xl flex justify-between items-center bg-slate-900 text-white overflow-hidden relative">
                            <div class="relative z-10">
                                <p class="text-[10px] font-black uppercase opacity-60">Écart Constaté</p>
                                <p :class="ecart !== 0 ? 'text-rose-400' : 'text-emerald-400'"
                                    class="text-3xl font-mono font-black tracking-tighter">
                                    {{ ecart >= 0 ? '+' : '' }}{{ ecart.toFixed(2) }} $
                                </p>
                            </div>
                            <div class="text-4xl relative z-10">
                                {{ ecart === 0 ? '✅' : '⚠️' }}
                            </div>
                            <div
                                class="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-white/5 to-transparent pointer-events-none">
                            </div>
                        </div>

                        <div v-if="ecart !== 0" class="space-y-1 animate-in zoom-in duration-300">
                            <label
                                class="text-[9px] font-black text-rose-500 uppercase tracking-widest ml-2">Justification
                                Obligatoire</label>
                            <textarea v-model="cloture.justification" rows="2" placeholder="Expliquez l'écart..."
                                class="w-full p-4 bg-rose-50 dark:bg-rose-900/10 dark:text-white border-none rounded-xl text-[10px] font-bold  placeholder:text-rose-300"></textarea>
                        </div>
                    </div>

                    <div v-else
                        class="h-64 flex flex-col items-center justify-center text-center p-6 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-dashed border-slate-200 dark:border-slate-700">
                        <p class="text-4xl mb-4">🖐️</p>
                        <p class="text-xs font-black text-slate-400 uppercase tracking-widest">Sélectionnez une
                            caisse<br>pour faire la clôture</p>
                    </div>
                </div>

                <button @click="validateCloture"
                    :disabled="!selectedCaisse || cloture.recu === null || (ecart !== 0 && !cloture.justification)"
                    class="mt-8 w-full py-5 bg-indigo-600 dark:bg-indigo-500 text-white rounded-xl font-black uppercase tracking-[0.2em] text-xs shadow-xl shadow-indigo-200 dark:shadow-none hover:bg-indigo-700 transition-all active:scale-95 disabled:opacity-30 disabled:grayscale">
                    Valider la Clôture & Signer
                </button>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';

const caisses = ref([
    { id: 1, nom: 'Caisse Principale Siège', responsable: 'John Doe', solde: 8500.00 },
    { id: 2, nom: 'Caisse Agence Nord', responsable: 'Jane Smith', solde: 4350.00 },
]);

const selectedCaisse = ref(null);
const cloture = ref({
    attendu: 0,
    recu: null,
    justification: ''
});

const ecart = computed(() => {
    if (cloture.value.recu === null) return 0;
    return cloture.value.recu - cloture.value.attendu;
});

watch(selectedCaisse, (newVal) => {
    if (newVal) {
        cloture.value.attendu = newVal.solde;
        cloture.value.recu = null;
        cloture.value.justification = '';
    }
});

function validateCloture() {
    if (!selectedCaisse.value) return;

    alert(`Clôture validée pour ${selectedCaisse.value.nom}.\nÉcart: ${ecart.value.toFixed(2)} $\nSignature: Admin`);

    // Logic to update balance or move to history can be added here
    selectedCaisse.value.solde = cloture.value.recu;
    selectedCaisse.value = null;
}
</script>
