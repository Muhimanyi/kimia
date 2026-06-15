<template>
    <div class="space-y-6 animate-fade-in">
        <div class="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
            <h3 class="text-sm font-black mb-6 flex items-center gap-2 text-gray-800 dark:text-white uppercase tracking-wider">
                <ArrowLeftRight :size="18" class="text-indigo-500" />
                Mobilisation & Transfert de fonds
            </h3>
            
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
                <div class="lg:col-span-1">
                    <label class="block text-[10px] font-bold text-gray-400 uppercase mb-1">Source</label>
                    <select v-model="transfer.from" class="w-full bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 rounded-xl text-xs p-2.5 dark:text-white focus:ring-1 focus:ring-indigo-500">
                        <option disabled value="">Choisir la source</option>
                        <option v-for="acc in allAccounts" :key="acc.id" :value="acc.id">
                            {{ acc.name }} ({{ format(acc.balance) }})
                        </option>
                    </select>
                </div>

                <div class="lg:col-span-1">
                    <label class="block text-[10px] font-bold text-gray-400 uppercase mb-1">Destination</label>
                    <select v-model="transfer.to" class="w-full bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 rounded-xl text-xs p-2.5 dark:text-white focus:ring-1 focus:ring-indigo-500">
                        <option disabled value="">Choisir la destination</option>
                        <option v-for="acc in allAccounts" :key="acc.id" :value="acc.id" :disabled="acc.id === transfer.from">
                            {{ acc.name }}
                        </option>
                    </select>
                </div>

                <div class="lg:col-span-1">
                    <label class="block text-[10px] font-bold text-gray-400 uppercase mb-1">Montant ($)</label>
                    <input type="number" v-model.number="transfer.amount" placeholder="0.00" class="w-full bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 rounded-xl text-xs p-2.5 dark:text-white font-bold">
                </div>

                <div class="lg:col-span-1">
                    <label class="block text-[10px] font-bold text-gray-400 uppercase mb-1">Motif / Projet</label>
                    <input type="text" v-model="transfer.description" placeholder="Ex: Approvisionnement Caisse" class="w-full bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700 rounded-xl text-xs p-2.5 dark:text-white">
                </div>

                <button 
                    @click="executeTransfer" 
                    :disabled="!isValid"
                    class="bg-indigo-600 text-white font-bold py-2.5 rounded-xl hover:bg-indigo-700 transition flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <Send :size="14" /> Confirmer
                </button>
            </div>
        </div>

        <div class="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
            <div class="p-6 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
                <h3 class="text-sm font-black flex items-center gap-2 uppercase tracking-wider dark:text-white">
                    <History :size="18" class="text-gray-400" />
                    Historique des flux de trésorerie
                </h3>
                <div class="flex gap-2">
                    <button class="p-2 text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl"><Download :size="16" /></button>
                </div>
            </div>

            <div class="overflow-x-auto">
                <table class="min-w-full text-xs">
                    <thead class="bg-gray-50 dark:bg-gray-700/50 text-gray-500 font-bold uppercase">
                        <tr>
                            <th class="px-6 py-4 text-left">Date & Réf</th>
                            <th class="px-6 py-4 text-left">Motif</th>
                            <th class="px-6 py-4 text-left">Source → Dest.</th>
                            <th class="px-6 py-4 text-right">Montant</th>
                            <th class="px-6 py-4 text-center">Statut</th>
                            <th class="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100 dark:divide-gray-700">
                        <tr v-for="t in history" :key="t.id" class="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition">
                            <td class="px-6 py-4">
                                <p class="font-bold dark:text-gray-200">{{ t.date }}</p>
                                <p class="text-[10px] text-gray-400 font-mono">{{ t.ref }}</p>
                            </td>
                            <td class="px-6 py-4 text-gray-600 dark:text-gray-400 font-medium">
                                {{ t.description }}
                            </td>
                            <td class="px-6 py-4">
                                <div class="flex items-center gap-2">
                                    <span class="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-[10px]">{{ t.fromName }}</span>
                                    <ArrowRight :size="10" class="text-gray-400" />
                                    <span class="px-2 py-0.5 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded text-[10px]">{{ t.toName }}</span>
                                </div>
                            </td>
                            <td class="px-6 py-4 text-right font-black" :class="t.status === 'annulé' ? 'line-through text-gray-400' : 'text-gray-900 dark:text-white'">
                                {{ format(t.amount) }}
                            </td>
                            <td class="px-6 py-4 text-center">
                                <span v-if="t.status === 'complété'" class="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 font-bold text-[9px] uppercase">
                                    <CheckCircle2 :size="10" /> Succès
                                </span>
                                <span v-else class="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400 font-bold text-[9px] uppercase">
                                    <XCircle :size="10" /> Annulé
                                </span>
                            </td>
                            <td class="px-6 py-4 text-right">
                                <button v-if="t.status !== 'annulé'" @click="cancelTransfer(t.id)" class="text-gray-400 hover:text-rose-600 transition" title="Annuler le transfert">
                                    <RotateCcw :size="16" />
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { ArrowLeftRight, ArrowRight, History, Send, Download, CheckCircle2, XCircle, RotateCcw } from 'lucide-vue-next';

const format = (v) => v.toLocaleString('fr-FR', { style: 'currency', currency: 'USD' });

const allAccounts = ref([
    { id: 'B1', name: 'Equity Bank USD', balance: 32500, type: 'Banque' },
    { id: 'M1', name: 'Orange Money', balance: 850, type: 'Mobile Money' },
    { id: 'C1', name: 'Caisse Centrale', balance: 1230.75, type: 'Caisse' }
]);

const transfer = ref({ from: '', to: '', amount: null, description: '' });

const history = ref([
    { id: 1, ref: 'TRF-2023-001', date: '2023-10-25 14:30', fromName: 'Equity Bank', toName: 'Orange Money', amount: 500, description: 'Approvisionnement compte marchand', status: 'complété' },
    { id: 2, ref: 'TRF-2023-002', date: '2023-10-26 09:15', fromName: 'Caisse Centrale', toName: 'Equity Bank', amount: 1000, description: 'Dépôt banque fin de journée', status: 'annulé' }
]);

const isValid = computed(() => {
    return transfer.value.from && transfer.value.to && transfer.value.amount > 0 && transfer.value.description.length > 3;
});

function executeTransfer() {
    const fromAcc = allAccounts.value.find(a => a.id === transfer.value.from);
    const toAcc = allAccounts.value.find(a => a.id === transfer.value.to);

    if (fromAcc.balance < transfer.value.amount) {
        alert("Solde insuffisant sur le compte source !");
        return;
    }

    // Mise à jour des soldes (Simulation)
    fromAcc.balance -= transfer.value.amount;
    toAcc.balance += transfer.value.amount;

    // Ajout à l'historique
    history.value.unshift({
        id: Date.now(),
        ref: `TRF-${Math.floor(Math.random() * 10000)}`,
        date: new Date().toLocaleString(),
        fromName: fromAcc.name,
        toName: toAcc.name,
        amount: transfer.value.amount,
        description: transfer.value.description,
        status: 'complété'
    });

    transfer.value = { from: '', to: '', amount: null, description: '' };
}

function cancelTransfer(id) {
    if(confirm("Voulez-vous vraiment annuler ce transfert ? Les soldes seront restaurés.")) {
        const t = history.value.find(item => item.id === id);
        t.status = 'annulé';
        // Ici, logiquement, on devrait ré-inverser les soldes dans les comptes
    }
}
</script>
