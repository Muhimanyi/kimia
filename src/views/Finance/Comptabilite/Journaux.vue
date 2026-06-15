<template>
    <AdminLayout>
        <div class="p-6 bg-slate-50/50 dark:bg-gray-950/50 min-h-screen backdrop-blur-sm">

            <div class="flex flex-col lg:flex-row gap-8 animate-fade-in">

                <!-- Sidebar: Journal Selection -->
                <div class="w-full lg:w-80 flex-shrink-0">
                    <div
                        class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-3xl border border-white/20 dark:border-gray-800/50 p-6 shadow-2xl sticky top-6 overflow-hidden group">
                        <div
                            class="absolute -top-10 -left-10 w-32 h-32 bg-amani-primary/5 rounded-full blur-3xl group-hover:bg-amani-primary/10 transition-colors">
                        </div>

                        <div class="flex items-center gap-3 mb-8 relative z-10">
                            <div class="p-2.5 bg-amani-primary/10 rounded-xl">
                                <BookOpenIcon class="w-5 h-5 text-amani-primary" />
                            </div>
                            <h3 class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Livres
                                Comptables</h3>
                        </div>

                        <div class="space-y-3 relative z-10">
                            <button v-for="j in availableJournals" :key="j.code" @click="selectedJournal = j" :class="[
                                selectedJournal.code === j.code
                                    ? 'bg-amani-primary text-white shadow-xl shadow-amani-primary/20 scale-[1.02]'
                                    : 'text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-gray-800/50 border-transparent'
                            ]"
                                class="w-full flex items-center justify-between p-4 rounded-2xl border transition-all duration-300 group/btn active:scale-95">
                                <div class="flex items-center gap-4">
                                    <component :is="j.icon"
                                        class="w-5 h-5 transition-transform group-hover/btn:scale-110"
                                        :class="selectedJournal.code === j.code ? 'text-white' : 'text-slate-400 group-hover/btn:text-amani-primary'" />
                                    <span class="font-black uppercase text-[11px] tracking-tight">{{ j.name }}</span>
                                </div>
                                <span class="text-[9px] px-2 py-1 rounded-lg font-black"
                                    :class="selectedJournal.code === j.code ? 'bg-white/20' : 'bg-slate-100 dark:bg-gray-800'">
                                    {{ j.code }}
                                </span>
                            </button>
                        </div>

                        <div class="mt-10 pt-8 border-t border-slate-100 dark:border-gray-800 space-y-4 relative z-10">
                            <div class="flex justify-between items-center group/stat">
                                <span
                                    class="text-[10px] font-black text-slate-400 uppercase tracking-widest group-hover/stat:text-amani-primary transition-colors">Solde
                                    Caisse</span>
                                <span
                                    class="text-sm font-black text-emerald-500 tabular-nums bg-emerald-500/10 px-3 py-1 rounded-lg">{{
                                    format(2450) }} $</span>
                            </div>
                            <div class="flex justify-between items-center group/stat">
                                <span
                                    class="text-[10px] font-black text-slate-400 uppercase tracking-widest group-hover/stat:text-amani-primary transition-colors">Solde
                                    Banque</span>
                                <span
                                    class="text-sm font-black text-amani-primary tabular-nums bg-amani-primary/10 px-3 py-1 rounded-lg">{{
                                    format(45800) }} $</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Main Content Area -->
                <div class="flex-1 space-y-8">

                    <!-- Header Section -->
                    <div
                        class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl p-8 rounded-3xl border border-white/20 dark:border-gray-800/50 flex flex-col md:flex-row justify-between items-center shadow-2xl gap-6 group">
                        <div class="flex items-center gap-6">
                            <div
                                class="p-4 bg-amani-primary/5 rounded-2xl group-hover:bg-amani-primary/10 transition-colors">
                                <component :is="selectedJournal.icon" class="w-8 h-8 text-amani-primary" />
                            </div>
                            <div>
                                <div class="flex items-center gap-4">
                                    <h2
                                        class="text-3xl font-black text-slate-800 dark:text-white uppercase tracking-tighter ">
                                        {{ selectedJournal.name }}
                                    </h2>
                                    <span
                                        class="px-3 py-1 bg-amani-accent/10 text-amani-accent text-[10px] font-black rounded-lg uppercase tracking-widest">
                                        {{ selectedJournal.type }}
                                    </span>
                                </div>
                                <p class="text-xs text-slate-500 font-medium mt-1 flex items-center gap-2">
                                    <CalendarIcon class="w-3.5 h-3.5 text-amani-primary" />
                                    Flux d'opérations : <span class="font-black text-slate-800 dark:text-white">{{
                                        currentMonth }}</span>
                                </p>
                            </div>
                        </div>
                        <div class="flex gap-4 w-full md:w-auto">
                            <button v-if="selectedJournal.type === 'cash'" @click="showClotureModal = true"
                                class="flex-1 md:flex-none px-6 py-3.5 flex items-center justify-center gap-3 text-[11px] bg-amber-500 text-white rounded-2xl font-black uppercase hover:bg-amber-600 transition-all shadow-xl shadow-amber-500/20 active:scale-95">
                                <LockIcon class="h-4 w-4" />
                                <span>Clôture & Écart</span>
                            </button>
                            <button @click="openSaisieModal"
                                class="flex-1 md:flex-none px-8 py-3.5 flex items-center justify-center gap-3 text-[11px] bg-amani-primary text-white rounded-2xl font-black uppercase hover:bg-amani-primary-hover transition-all shadow-xl shadow-amani-primary/20 active:scale-95">
                                <PlusIcon class="h-4 w-4" />
                                <span>Nouvelle Écriture</span>
                            </button>
                        </div>
                    </div>

                    <!-- Journal Table Card -->
                    <div
                        class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-3xl border border-white/20 dark:border-gray-800/50 overflow-hidden shadow-2xl relative">
                        <div
                            class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amani-primary via-amani-accent to-amani-primary opacity-30">
                        </div>

                        <div class="overflow-x-auto">
                            <!-- CASH BOOK (3 Col) -->
                            <table v-if="selectedJournal.type === 'cash'" class="w-full text-[11px] border-collapse">
                                <thead>
                                    <tr
                                        class="bg-slate-900/5 dark:bg-gray-800 text-slate-400 font-black uppercase border-b border-slate-100 dark:border-gray-800">
                                        <th rowspan="2"
                                            class="px-6 py-6 border-r border-slate-100 dark:border-gray-800 text-left">
                                            Date / Ref</th>
                                        <th rowspan="2"
                                            class="px-6 py-6 border-r border-slate-100 dark:border-gray-800 text-left">
                                            Description / Account</th>
                                        <th colspan="3"
                                            class="px-4 py-3 border-b border-r border-slate-100 dark:border-gray-800 text-center text-emerald-500 bg-emerald-500/5">
                                            RECEIPTS (Debit)</th>
                                        <th colspan="3"
                                            class="px-4 py-3 border-b border-slate-100 dark:border-gray-800 text-center text-rose-500 bg-rose-500/5">
                                            PAYMENTS (Credit)</th>
                                    </tr>
                                    <tr
                                        class="bg-slate-50/50 dark:bg-gray-800/80 text-[9px] text-slate-500 uppercase font-black border-b border-slate-100 dark:border-gray-800">
                                        <th
                                            class="px-3 py-3 border-r border-slate-100 dark:border-gray-800 text-center">
                                            Disc.</th>
                                        <th
                                            class="px-3 py-3 border-r border-slate-100 dark:border-gray-800 text-center">
                                            Cash</th>
                                        <th
                                            class="px-3 py-3 border-r border-slate-100 dark:border-gray-800 text-center">
                                            Bank</th>
                                        <th
                                            class="px-3 py-3 border-r border-slate-100 dark:border-gray-800 text-center">
                                            Disc.</th>
                                        <th
                                            class="px-3 py-3 border-r border-slate-100 dark:border-gray-800 text-center">
                                            Cash</th>
                                        <th class="px-3 py-3 text-center">Bank</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-slate-50 dark:divide-gray-800/50">
                                    <tr v-for="row in cashData" :key="row.id"
                                        class="hover:bg-amani-primary/5 transition-all duration-200 group cursor-default">
                                        <td
                                            class="px-6 py-4 border-r border-slate-50 dark:border-gray-800 font-medium text-slate-400">
                                            <div class="text-[10px] font-bold">{{ row.date }}</div>
                                            <div class="text-amani-primary font-black mt-0.5">#{{ row.ref }}</div>
                                        </td>
                                        <td class="px-6 py-4 border-r border-slate-50 dark:border-gray-800">
                                            <div
                                                class="font-black text-slate-800 dark:text-slate-200 group-hover:text-amani-primary transition-colors uppercase tracking-tight">
                                                {{ row.label }}</div>
                                            <div class="text-[9px] text-slate-400 uppercase tracking-widest mt-1 ">{{
                                                row.account }}</div>
                                        </td>
                                        <td
                                            class="px-3 py-4 border-r border-slate-50 dark:border-gray-800 text-right tabular-nums text-amber-600 font-bold ">
                                            {{ format(row.debit_disc) }}</td>
                                        <td
                                            class="px-3 py-4 border-r border-slate-50 dark:border-gray-800 text-right tabular-nums font-black text-emerald-500 bg-emerald-500/[0.02]">
                                            {{ format(row.debit_cash) }}</td>
                                        <td
                                            class="px-3 py-4 border-r border-slate-50 dark:border-gray-800 text-right tabular-nums font-black text-amani-primary bg-amani-primary/[0.02]">
                                            {{ format(row.debit_bank) }}</td>
                                        <td
                                            class="px-3 py-4 border-r border-slate-50 dark:border-gray-800 text-right tabular-nums text-amber-600 font-bold ">
                                            {{ format(row.credit_disc) }}</td>
                                        <td
                                            class="px-3 py-4 border-r border-slate-50 dark:border-gray-800 text-right tabular-nums font-black text-rose-500 bg-rose-500/[0.02]">
                                            {{ format(row.credit_cash) }}</td>
                                        <td
                                            class="px-3 py-4 text-right tabular-nums font-black text-amani-primary bg-amani-primary/[0.02]">
                                            {{ format(row.credit_bank) }}</td>
                                    </tr>
                                </tbody>
                                <tfoot class="bg-slate-900 text-white font-black text-right border-t border-slate-800">
                                    <tr>
                                        <td colspan="2"
                                            class="px-6 py-5 uppercase text-[10px] tracking-widest text-slate-400 text-left">
                                            Totaux Journaliers Reportés</td>
                                        <td class="px-3 py-5 border-r border-slate-800  text-amber-400">{{ format(50) }}
                                        </td>
                                        <td class="px-3 py-5 border-r border-slate-800 text-emerald-400 text-lg">{{
                                            format(1200) }}</td>
                                        <td
                                            class="px-3 py-5 border-r border-slate-800 text-amani-primary-hover text-lg">
                                            {{ format(5000) }}</td>
                                        <td class="px-3 py-5 border-r border-slate-800  text-amber-400">{{ format(0) }}
                                        </td>
                                        <td class="px-3 py-5 border-r border-slate-800 text-rose-400 text-lg">{{
                                            format(800) }}</td>
                                        <td class="px-3 py-5 text-amani-primary-hover text-lg">{{ format(2500) }}</td>
                                    </tr>
                                </tfoot>
                            </table>

                            <!-- SALES & PURCHASE BOOKS -->
                            <table v-else-if="['sales', 'purchase'].includes(selectedJournal.type)"
                                class="w-full text-[11px]">
                                <thead class="bg-slate-50/50 dark:bg-gray-800 text-slate-400 font-black uppercase">
                                    <tr class="border-b border-slate-100 dark:border-gray-800">
                                        <th class="px-8 py-6 text-left">Date d'Opération</th>
                                        <th class="px-8 py-6 text-left">Référence Facture</th>
                                        <th class="px-8 py-6 text-left">Tiers (Client/Fournisseur)</th>
                                        <th class="px-8 py-6 text-right">Net Amount</th>
                                        <th class="px-8 py-6 text-right">VAT (TVA 16%)</th>
                                        <th class="px-8 py-6 text-right bg-amani-primary/5 text-amani-primary">Gross
                                            Total</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-slate-50 dark:divide-gray-800/50">
                                    <tr v-for="i in 5" :key="i"
                                        class="hover:bg-amani-primary/5 transition-all duration-200 group cursor-default">
                                        <td class="px-8 py-5 text-slate-500 font-bold">2024-02-{{ i + 10 }}</td>
                                        <td class="px-8 py-5">
                                            <span
                                                class="px-3 py-1 bg-slate-100 dark:bg-gray-800 rounded-lg font-mono font-black text-amani-primary group-hover:bg-amani-primary group-hover:text-white transition-all cursor-pointer">
                                                INV-24-0{{ i }}
                                            </span>
                                        </td>
                                        <td
                                            class="px-8 py-5 font-black uppercase text-slate-700 dark:text-slate-200  tracking-tight">
                                            ETS AMANI GOMA Ltd.</td>
                                        <td class="px-8 py-5 text-right font-bold tabular-nums">{{ format(1000) }}</td>
                                        <td class="px-8 py-5 text-right text-slate-400 tabular-nums">{{ format(160) }}
                                        </td>
                                        <td
                                            class="px-8 py-5 text-right font-black text-slate-900 dark:text-white bg-amani-primary/[0.02] tabular-nums text-base">
                                            {{ format(1160) }}
                                        </td>
                                    </tr>
                                </tbody>
                            </table>

                            <!-- GENERAL JOURNAL (Journal Proper) -->
                            <table v-else class="w-full text-[11px]">
                                <thead class="bg-slate-50/50 dark:bg-gray-800 text-slate-400 font-black uppercase">
                                    <tr class="border-b border-slate-100 dark:border-gray-800">
                                        <th class="px-8 py-6 text-left">Date</th>
                                        <th class="px-8 py-6 text-left">Particulars / Narrations</th>
                                        <th class="px-8 py-6 text-center w-24">Folio (LF)</th>
                                        <th class="px-8 py-6 text-right text-emerald-500">Amount DR ($)</th>
                                        <th class="px-8 py-6 text-right text-rose-500">Amount CR ($)</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-slate-50 dark:divide-gray-800/50">
                                    <tr v-for="i in 3" :key="i"
                                        class="group hover:bg-amani-primary/5 transition-all duration-200">
                                        <td class="px-8 py-6 text-slate-500 font-bold">2024-02-15</td>
                                        <td class="px-8 py-6">
                                            <div class="font-black text-amani-primary uppercase tracking-tight">
                                                Depreciation Expense A/C</div>
                                            <div class="pl-10 mt-1.5 text-slate-400 font-bold flex items-center gap-2">
                                                <CornerDownRightIcon class="w-3.5 h-3.5" />
                                                To Accumulated Depreciation
                                            </div>
                                            <p
                                                class="text-[10px] mt-3 text-slate-300 font-medium  bg-slate-50 dark:bg-gray-800/50 px-3 py-1 rounded-lg inline-block">
                                                (Being depreciation charged on Furniture for the year)
                                            </p>
                                        </td>
                                        <td class="px-8 py-6 text-center">
                                            <span
                                                class="font-mono text-slate-400 bg-slate-50 dark:bg-gray-800 px-2 py-1 rounded text-[10px]">N-24</span>
                                        </td>
                                        <td
                                            class="px-8 py-6 text-right font-black text-slate-900 dark:text-white tabular-nums text-sm">
                                            {{ format(500) }}</td>
                                        <td class="px-8 py-6 text-right font-black text-slate-300 tabular-nums text-sm">
                                            {{ format(0) }}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Modal: Nouvelle Écriture -->
            <transition enter-active-class="transition duration-300 ease-out" enter-from-class="opacity-0 scale-95"
                enter-to-class="opacity-100 scale-100" leave-active-class="transition duration-200 ease-in"
                leave-from-class="opacity-100 scale-100" leave-to-class="opacity-0 scale-95">
                <div v-if="showSaisieModal"
                    class="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-xl">
                    <div
                        class="bg-white dark:bg-gray-900 rounded-[2.5rem] shadow-[0_0_100px_rgba(0,0,0,0.5)] w-full max-w-2xl border border-white/20 dark:border-gray-800 overflow-hidden relative">
                        <div
                            class="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-amani-primary via-amani-accent to-amani-primary">
                        </div>

                        <div
                            class="p-10 bg-slate-50/50 dark:bg-gray-800/50 flex justify-between items-center border-b border-slate-100 dark:border-gray-800">
                            <div>
                                <h3
                                    class="text-2xl font-black uppercase tracking-tighter text-slate-800 dark:text-white">
                                    Nouvelle Entrée <span class="text-amani-primary">Comptable</span>
                                </h3>
                                <p class="text-xs text-slate-500 font-medium mt-1">Livre : <span
                                        class="font-black text-amani-accent">{{ selectedJournal.name }}</span></p>
                            </div>
                            <button @click="showSaisieModal = false"
                                class="p-3 hover:bg-white dark:hover:bg-gray-700 rounded-2xl transition-all text-slate-400 hover:text-rose-500 active:scale-90">
                                <XIcon class="w-6 h-6" />
                            </button>
                        </div>

                        <form @submit.prevent="submitEntry" class="p-10 space-y-8">
                            <div class="grid grid-cols-2 gap-8">
                                <div class="space-y-2">
                                    <label
                                        class="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Date
                                        d'opération</label>
                                    <input v-model="newEntry.date" type="date"
                                        class="w-full rounded-2xl border-slate-200 bg-slate-50/50 dark:bg-gray-800 dark:border-gray-700 p-3.5 text-sm font-black focus:ring-2 focus:ring-amani-primary/30 transition-all">
                                </div>
                                <div class="space-y-2">
                                    <label
                                        class="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">N°
                                        Réf / Pièce</label>
                                    <input v-model="newEntry.ref" type="text" placeholder="REF-001"
                                        class="w-full rounded-2xl border-slate-200 bg-slate-50/50 dark:bg-gray-800 dark:border-gray-700 p-3.5 text-sm font-black focus:ring-2 focus:ring-amani-primary/30 transition-all uppercase placeholder:opacity-30">
                                </div>
                            </div>

                            <div class="space-y-2">
                                <label
                                    class="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Libellé
                                    / Particulars</label>
                                <input v-model="newEntry.label" type="text" placeholder="Ex: Paiement facture client..."
                                    class="w-full rounded-2xl border-slate-200 bg-slate-50/50 dark:bg-gray-800 dark:border-gray-700 p-3.5 text-sm focus:ring-2 focus:ring-amani-primary/30 transition-all placeholder:opacity-30">
                            </div>

                            <div
                                class="grid grid-cols-1 md:grid-cols-2 gap-6 p-8 bg-amani-primary/[0.03] dark:bg-gray-800/30 rounded-3xl border border-dashed border-amani-primary/20">
                                <div class="space-y-2">
                                    <label
                                        class="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Montant
                                        Net (USD)</label>
                                    <div class="relative">
                                        <input v-model.number="newEntry.amount" type="number" step="0.01"
                                            class="w-full bg-transparent border-0 border-b-4 border-amani-primary focus:ring-0 text-3xl font-black text-amani-primary tabular-nums py-2">
                                        <span
                                            class="absolute right-0 bottom-2 text-amani-primary/30 font-black text-xl">$</span>
                                    </div>
                                </div>

                                <div v-if="selectedJournal.type === 'cash'" class="space-y-2">
                                    <label
                                        class="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">Escompte
                                        / Discount</label>
                                    <div class="relative">
                                        <input v-model.number="newEntry.discount" type="number"
                                            class="w-full bg-transparent border-0 border-b-4 border-amber-400 focus:ring-0 text-3xl font-black text-amber-500 tabular-nums py-2">
                                        <span
                                            class="absolute right-0 bottom-2 text-amber-500/30 font-black text-xl">$</span>
                                    </div>
                                </div>

                                <div v-if="['sales', 'purchase'].includes(selectedJournal.type)"
                                    class="flex items-center gap-6">
                                    <div
                                        class="p-4 bg-white/50 dark:bg-gray-800 rounded-2xl border border-slate-100 dark:border-gray-700 flex-1">
                                        <label class="text-[9px] font-black uppercase text-slate-400 mb-1 block">TVA
                                            (16%)</label>
                                        <div class="text-xl font-black text-slate-600 dark:text-slate-300">{{
                                            format(newEntry.amount * 0.16) }} <span class="text-xs opacity-50">$</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <button type="submit"
                                class="w-full bg-amani-primary text-white py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-sm hover:bg-amani-primary-hover shadow-2xl shadow-amani-primary/30 transition-all active:scale-95 flex items-center justify-center gap-4">
                                <CheckCircleIcon class="w-6 h-6" />
                                <span>Valider l'écriture</span>
                            </button>
                        </form>
                    </div>
                </div>
            </transition>

        </div>
    </AdminLayout>
</template>

<script setup>
import { ref, computed } from 'vue';
import AdminLayout from '@/components/layout/AdminLayout.vue';
import {
    BookOpenIcon, WalletIcon, FileTextIcon, RefreshCwIcon,
    ClipboardListIcon, PlusIcon, XIcon, LockIcon, FolderIcon,
    CalendarIcon, CornerDownRightIcon, CheckCircleIcon
} from 'lucide-vue-next';

// CONFIGURATION DES JOURNAUX (CDC)
const availableJournals = [
    { code: 'CSH', name: 'Cash Book (3 Col)', type: 'cash', icon: WalletIcon },
    { code: 'SAL', name: 'Sales Book', type: 'sales', icon: FileTextIcon },
    { code: 'SRT', name: 'Sales Return', type: 'sales', icon: RefreshCwIcon },
    { code: 'PUR', name: 'Purchase Book', type: 'purchase', icon: ClipboardListIcon },
    { code: 'PRR', name: 'Purchase Return', type: 'purchase', icon: RefreshCwIcon },
    { code: 'JPR', name: 'Journal Proper', type: 'proper', icon: BookOpenIcon },
];

const selectedJournal = ref(availableJournals[0]);
const currentMonth = ref("Février 2024");
const showSaisieModal = ref(false);

const newEntry = ref({
    date: new Date().toISOString().substr(0, 10),
    ref: '',
    label: '',
    account: '',
    amount: 0,
    discount: 0
});

// DATA FICTIVE POUR LE CASH BOOK
const cashData = ref([
    {
        id: 1, date: '2024-02-01', ref: 'PC001', label: 'Vente Comptoir', account: 'SALES (Nominal)',
        debit_cash: 500, debit_bank: 0, debit_disc: 0,
        credit_cash: 0, credit_bank: 0, credit_disc: 0
    },
    {
        id: 2, date: '2024-02-02', ref: 'BQ122', label: 'Recouvrement Client', account: 'AMANI (Natural)',
        debit_cash: 0, debit_bank: 1200, debit_disc: 50,
        credit_cash: 0, credit_bank: 0, credit_disc: 0
    },
    {
        id: 3, date: '2024-02-05', ref: 'CSH02', label: 'Achat Carburant', account: 'FUEL (Expense)',
        debit_cash: 0, debit_bank: 0, debit_disc: 0,
        credit_cash: 250, credit_bank: 0, credit_disc: 0
    },
]);

const format = (v) => v > 0 ? v.toLocaleString('en-US', { minimumFractionDigits: 2 }) : '-';

const openSaisieModal = () => {
    newEntry.value.ref = `${selectedJournal.value.code}-${Math.floor(Math.random() * 9000 + 1000)}`;
    showSaisieModal.value = true;
};

const submitEntry = () => {
    // Logique d'ajout...
    showSaisieModal.value = false;
};
</script>
