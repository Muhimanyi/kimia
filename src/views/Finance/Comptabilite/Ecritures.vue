<template>
    <AdminLayout>
        <div class="p-6 bg-slate-50/50 dark:bg-gray-950/50 min-h-screen backdrop-blur-sm pb-20">

            <!-- Header Section -->
            <div class="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6 animate-fade-in">
                <div class="relative">
                    <div
                        class="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-amani-primary to-amani-accent rounded-full hidden md:block">
                    </div>
                    <h1 class="text-3xl font-black text-slate-800 dark:text-white uppercase tracking-tighter ">Saisie
                        des <span class="text-amani-primary">Écritures</span></h1>
                    <p
                        class="text-[11px] text-slate-500 font-black uppercase tracking-[0.2em] mt-1 ml-1 flex items-center gap-2">
                        <EditIcon class="w-3 h-3 text-amani-primary" />
                        Journalisation manuelle des opérations
                    </p>
                </div>
            </div>

            <div class="space-y-8 animate-fade-in">
                <!-- Entry Info Card -->
                <div
                    class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/20 dark:border-gray-800/50 relative overflow-hidden group">
                    <div
                        class="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform duration-700">
                        <EditIcon class="w-32 h-32 text-amani-primary" />
                    </div>

                    <div
                        class="flex items-center gap-4 mb-8 border-b border-slate-100 dark:border-gray-800 pb-6 relative z-10">
                        <div
                            class="p-3 bg-amani-primary/10 text-amani-primary rounded-2xl shadow-lg shadow-amani-primary/5">
                            <EditIcon class="w-6 h-6" />
                        </div>
                        <div>
                            <h2 class="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tighter">
                                Nouvelle Écriture Comptable</h2>
                            <p class="text-xs text-slate-500 font-medium  flex items-center gap-2 mt-1">
                            <div class="w-1.5 h-1.5 rounded-full bg-amani-accent animate-pulse"></div>
                            Saisie manuelle multi-lignes (Double entrée)
                            </p>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
                        <div class="space-y-2">
                            <label
                                class="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Journal
                                de destination</label>
                            <select v-model="currentEntry.journalType"
                                class="w-full bg-slate-50/50 dark:bg-gray-800/50 border-slate-200 dark:border-gray-700 rounded-2xl text-sm focus:ring-2 focus:ring-amani-primary/30 transition-all p-3 dark:text-white">
                                <option value="OD">📒 Opérations Diverses (OD)</option>
                                <option value="ACH">🛒 Journal des Achats</option>
                                <option value="VTE">💰 Journal des Ventes</option>
                                <option value="BQ">🏦 Journal de Banque</option>
                                <option value="CA">💵 Journal de Caisse</option>
                            </select>
                        </div>
                        <div class="space-y-2">
                            <label
                                class="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Date
                                comptable</label>
                            <input type="date" v-model="currentEntry.date"
                                class="w-full bg-slate-50/50 dark:bg-gray-800/50 border-slate-200 dark:border-gray-700 rounded-2xl text-sm p-3 focus:ring-2 focus:ring-amani-primary/30 transition-all dark:text-white font-bold">
                        </div>
                        <div class="space-y-2">
                            <label
                                class="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Référence
                                Pièce (Folio)</label>
                            <input type="text" v-model="currentEntry.reference" placeholder="Ex: PIECE-001"
                                class="w-full bg-slate-50/50 dark:bg-gray-800/50 border-slate-200 dark:border-gray-700 rounded-2xl text-sm p-3 focus:ring-2 focus:ring-amani-primary/30 transition-all dark:text-white font-mono font-black uppercase placeholder:text-slate-300">
                        </div>
                        <div class="space-y-2">
                            <label
                                class="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Libellé
                                de l'opération</label>
                            <input type="text" v-model="currentEntry.description"
                                placeholder="Ex: Règlement facture fournisseur..."
                                class="w-full bg-slate-50/50 dark:bg-gray-800/50 border-slate-200 dark:border-gray-700 rounded-2xl text-sm p-3 focus:ring-2 focus:ring-amani-primary/30 transition-all dark:text-white placeholder:text-slate-300">
                        </div>
                    </div>
                </div>

                <!-- Entry Lines Table Card -->
                <div
                    class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/20 dark:border-gray-800/50 relative">
                    <div class="overflow-x-auto">
                        <table class="min-w-full divide-y divide-slate-100 dark:divide-gray-800">
                            <thead class="bg-slate-50/50 dark:bg-gray-800/50">
                                <tr>
                                    <th
                                        class="px-6 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                        Compte (N°)</th>
                                    <th
                                        class="px-6 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                        Libellé de ligne</th>
                                    <th
                                        class="px-6 py-5 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest w-44">
                                        Débit</th>
                                    <th
                                        class="px-6 py-5 text-right text-[10px] font-black text-slate-400 uppercase tracking-widest w-44">
                                        Crédit</th>
                                    <th
                                        class="px-6 py-5 text-center text-[10px] font-black text-slate-400 uppercase w-20">
                                    </th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-slate-50 dark:divide-gray-800/50">
                                <tr v-for="(line, index) in currentEntry.lines" :key="index"
                                    class="group hover:bg-amani-primary/5 dark:hover:bg-amani-primary/10 transition-all duration-200">
                                    <td class="px-6 py-4">
                                        <input type="text" v-model="line.account" placeholder="Ex: 411000"
                                            class="w-full bg-transparent border-none focus:ring-0 text-xs font-mono font-bold text-amani-primary dark:text-amani-primary placeholder:opacity-30"
                                            @input="updateLabel(index)">
                                    </td>
                                    <td class="px-6 py-4">
                                        <input type="text" v-model="line.label"
                                            class="w-full bg-transparent border-none focus:ring-0 text-xs font-bold text-slate-600 dark:text-slate-300 placeholder:opacity-30"
                                            placeholder="Libellé de la ligne...">
                                    </td>
                                    <td class="px-6 py-4 border-l border-slate-50 dark:border-gray-800">
                                        <input type="number" v-model.number="line.debit"
                                            @focus="autoFill(index, 'debit')" @input="line.credit = 0"
                                            class="w-full bg-transparent border-none focus:ring-0 text-right text-sm font-black text-emerald-600 tabular-nums">
                                    </td>
                                    <td class="px-6 py-4 border-l border-slate-50 dark:border-gray-800">
                                        <input type="number" v-model.number="line.credit"
                                            @focus="autoFill(index, 'credit')" @input="line.debit = 0"
                                            class="w-full bg-transparent border-none focus:ring-0 text-right text-sm font-black text-rose-600 tabular-nums">
                                    </td>
                                    <td class="px-6 py-4 text-center">
                                        <button @click="removeLine(index)"
                                            class="opacity-0 group-hover:opacity-100 p-2 bg-rose-500/10 text-rose-500 rounded-lg hover:bg-rose-500 hover:text-white transition-all transform hover:scale-110 active:scale-95">
                                            <Trash2Icon class="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <!-- Footer / Totals Section -->
                    <div
                        class="p-8 bg-slate-50/30 dark:bg-gray-800/30 border-t border-slate-100 dark:border-gray-800 flex flex-col md:flex-row justify-between items-center gap-8">
                        <button @click="addLine"
                            class="group flex items-center gap-3 px-6 py-3 text-[11px] font-black text-amani-primary bg-amani-primary/10 rounded-2xl hover:bg-amani-primary hover:text-white transition-all shadow-sm active:scale-95">
                            <PlusIcon class="w-4 h-4 transition-transform group-hover:rotate-90" />
                            <span>AJOUTER UNE LIGNE</span>
                        </button>

                        <div class="flex items-center gap-10">
                            <div class="text-right">
                                <p class="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-1">Total
                                    Débit</p>
                                <p class="text-xl font-black text-slate-800 dark:text-white tabular-nums">{{
                                    format(totalDebit) }}</p>
                            </div>
                            <div class="text-right">
                                <p class="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-1">Total
                                    Crédit</p>
                                <p class="text-xl font-black text-slate-800 dark:text-white tabular-nums">{{
                                    format(totalCredit) }}</p>
                            </div>
                            <div class="h-12 w-px bg-slate-200 dark:bg-gray-700 hidden md:block"></div>
                            <div class="flex flex-col items-center">
                                <p class="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-1">
                                    Équilibre</p>
                                <div :class="balance === 0 ? 'text-emerald-500 bg-emerald-500/10' : 'text-rose-500 bg-rose-500/10 animate-pulse'"
                                    class="flex items-center gap-2 px-4 py-2 rounded-xl font-black text-sm transition-all duration-300">
                                    <CheckCircleIcon v-if="balance === 0" class="w-4 h-4" />
                                    <AlertTriangleIcon v-else class="w-4 h-4" />
                                    {{ format(balance) }}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Action Buttons -->
                <div class="flex justify-end items-center gap-4">
                    <button @click="resetForm"
                        class="px-8 py-3.5 text-xs font-black text-slate-500 uppercase tracking-widest hover:bg-slate-100 dark:hover:bg-gray-800 rounded-2xl transition-all active:scale-95">
                        Réinitialiser le formulaire
                    </button>
                    <button @click="validateEntry" :disabled="balance !== 0 || totalDebit === 0"
                        class="px-10 py-4 bg-amani-primary text-white text-xs font-black rounded-2xl shadow-xl shadow-amani-primary/20 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-amani-primary-hover transition-all active:scale-95 uppercase tracking-widest flex items-center gap-3">
                        <CheckIcon class="w-5 h-5" />
                        <span>Enregistrer l'écriture</span>
                    </button>
                </div>
            </div>
        </div>
    </AdminLayout>
</template>

<script setup>
import { Trash2Icon, EditIcon, PlusIcon, CheckCircleIcon, AlertTriangleIcon, CheckIcon } from 'lucide-vue-next';
import { ref, computed } from 'vue';
import AdminLayout from '@/components/layout/AdminLayout.vue';

const currentEntry = ref({
    journalType: 'OD',
    date: new Date().toISOString().split('T')[0],
    reference: '',
    description: '',
    lines: [
        { account: '', label: '', debit: 0, credit: 0 },
        { account: '', label: '', debit: 0, credit: 0 }
    ]
});

const format = (v) => v.toLocaleString('fr-FR', { minimumFractionDigits: 2 });

const totalDebit = computed(() => currentEntry.value.lines.reduce((s, l) => s + (l.debit || 0), 0));
const totalCredit = computed(() => currentEntry.value.lines.reduce((s, l) => s + (l.credit || 0), 0));
const balance = computed(() => Number((totalDebit.value - totalCredit.value).toFixed(2)));

// Fonction "Vraie Vie" : Aide à la saisie
const autoFill = (index, type) => {
    // Si la ligne est vide et qu'il y a un déséquilibre, on propose de combler l'écart
    if (type === 'debit' && currentEntry.value.lines[index].debit === 0 && balance.value < 0) {
        currentEntry.value.lines[index].debit = Math.abs(balance.value);
    }
    if (type === 'credit' && currentEntry.value.lines[index].credit === 0 && balance.value > 0) {
        currentEntry.value.lines[index].credit = balance.value;
    }

    // Recopie automatique du libellé général si la ligne n'en a pas
    if (!currentEntry.value.lines[index].label) {
        currentEntry.value.lines[index].label = currentEntry.value.description;
    }
};

const updateLabel = (index) => {
    // Ici on pourrait chercher le nom du compte dans le Plan Comptable
    // Pour l'instant, on s'assure juste que le libellé suit
    if (!currentEntry.value.lines[index].label) {
        currentEntry.value.lines[index].label = currentEntry.value.description;
    }
};

const addLine = () => currentEntry.value.lines.push({ account: '', label: currentEntry.value.description, debit: 0, credit: 0 });

const removeLine = (index) => {
    if (currentEntry.value.lines.length > 2) currentEntry.value.lines.splice(index, 1);
};

const validateEntry = () => {
    console.log('Pushing to Ledger...', currentEntry.value);
    alert('Écriture validée et reportée au Grand Livre.');
    // Reset logique...
};

const resetForm = () => {
    currentEntry.value = {
        journalType: 'OD',
        date: new Date().toISOString().split('T')[0],
        reference: '',
        description: '',
        lines: [
            { account: '', label: '', debit: 0, credit: 0 },
            { account: '', label: '', debit: 0, credit: 0 }
        ]
    };
};
</script>
