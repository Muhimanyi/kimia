<template>
    <AdminLayout>
        <div class="p-6 bg-slate-50/50 dark:bg-gray-950/50 min-h-screen backdrop-blur-sm pb-20">

            <!-- Header Section -->
            <div class="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6 animate-fade-in">
                <div class="relative">
                    <div
                        class="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-amani-primary to-amani-accent rounded-full hidden md:block">
                    </div>
                    <h1 class="text-3xl font-black text-slate-800 dark:text-white uppercase tracking-tighter ">General
                        Ledger <span class="text-amani-primary">/ Grand Livre</span></h1>
                    <p
                        class="text-[11px] text-slate-500 font-black uppercase tracking-[0.2em] mt-1 ml-1 flex items-center gap-2">
                        <BookOpenIcon class="w-3 h-3 text-amani-primary" />
                        Postage des écritures par compte nominal
                    </p>
                </div>

                <div class="flex items-center gap-4">
                    <div class="relative group">
                        <SearchIcon
                            class="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-amani-primary transition-colors" />
                        <input v-model="searchQuery" type="text" placeholder="Rechercher un compte (Nom ou N°)..."
                            class="pl-12 pr-6 py-3.5 bg-white/70 dark:bg-gray-900/70 backdrop-blur-md border-slate-200 dark:border-gray-800 rounded-xl text-xs font-bold focus:ring-2 focus:ring-amani-primary/30 transition-all w-72 shadow-sm group-hover:border-amani-primary/50" />
                    </div>
                    <button @click="printLedger"
                        class="p-3.5 bg-white/70 dark:bg-gray-900/70 backdrop-blur-md border border-slate-200 dark:border-gray-800 rounded-xl hover:bg-amani-primary hover:text-white transition-all duration-300 shadow-sm active:scale-95 group">
                        <PrinterIcon class="w-5 h-5 text-slate-600 group-hover:text-white transition-colors" />
                    </button>
                </div>
            </div>

            <!-- Ledger Accounts List -->
            <div class="space-y-16">
                <div v-for="account in filteredAccounts" :key="account.code"
                    class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800/50 shadow-2xl overflow-hidden animate-fade-in relative group transition-all duration-500 hover:shadow-amani-primary/5">

                    <!-- Account Header (Glass Overlay) -->
                    <div class="px-8 py-6 bg-slate-900 relative overflow-hidden">
                        <div
                            class="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-125 transition-transform duration-1000">
                            <LayersIcon class="w-32 h-32 text-white" />
                        </div>
                        <div class="relative z-10 flex justify-between items-center">
                            <div class="flex items-center gap-5">
                                <div
                                    class="w-12 h-12 bg-amani-primary rounded-xl flex items-center justify-center text-white font-black text-sm shadow-lg shadow-amani-primary/20">
                                    {{ account.code }}
                                </div>
                                <div>
                                    <h2 class="text-xl font-black text-white uppercase tracking-tighter ">{{
                                        account.name }}</h2>
                                    <p class="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">
                                        Livre des comptes de base</p>
                                </div>
                            </div>
                            <div class="text-right">
                                <p class="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Solde de
                                    Clôture</p>
                                <div class="px-4 py-2 rounded-xl inline-block"
                                    :class="calculateBalance(account) >= 0 ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'">
                                    <span class="text-lg font-black tabular-nums">{{
                                        format(Math.abs(calculateBalance(account))) }} $</span>
                                    <span class="text-[10px] font-black uppercase ml-2 opacity-60">{{
                                        calculateBalance(account) >= 0 ? 'Dr' : 'Cr' }}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- T-Account Layout (Grid) -->
                    <div
                        class="grid grid-cols-1 xl:grid-cols-2 divide-y xl:divide-y-0 xl:divide-x divide-slate-100 dark:divide-gray-800">

                        <!-- DEBIT SIDE -->
                        <div class="p-0 flex flex-col h-full">
                            <div
                                class="px-8 py-4 bg-emerald-500/[0.03] border-b border-slate-50 dark:border-gray-800 flex justify-between items-center">
                                <div class="flex items-center gap-3">
                                    <div class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                                    <span
                                        class="text-[10px] font-black text-emerald-600 uppercase tracking-[0.2em]">Debit
                                        Side (Dr)</span>
                                </div>
                                <ArrowUpRightIcon class="w-4 h-4 text-emerald-500/30" />
                            </div>
                            <div class="overflow-x-auto flex-grow">
                                <table class="w-full text-[11px] border-collapse">
                                    <thead
                                        class="bg-slate-50/50 dark:bg-gray-800/30 text-slate-400 font-black uppercase text-[9px] tracking-widest border-b border-slate-50 dark:border-gray-800">
                                        <tr>
                                            <th class="px-8 py-4 text-left w-28">Date d'Op.</th>
                                            <th class="px-8 py-4 text-left">Particulars / Narrations</th>
                                            <th class="px-4 py-4 text-center w-16">JF</th>
                                            <th class="px-8 py-4 text-right">Amount ($)</th>
                                        </tr>
                                    </thead>
                                    <tbody class="divide-y divide-slate-50 dark:divide-gray-800/50">
                                        <tr v-for="(entry, i) in account.debitEntries" :key="i"
                                            class="hover:bg-emerald-500/[0.02] transition-colors group/row">
                                            <td class="px-8 py-4 text-slate-400 font-bold tabular-nums">{{ entry.date }}
                                            </td>
                                            <td
                                                class="px-8 py-4 font-black text-slate-700 dark:text-slate-200 uppercase tracking-tight ">
                                                {{ entry.particulars }}</td>
                                            <td class="px-4 py-4 text-center">
                                                <span
                                                    class="px-2 py-0.5 bg-slate-100 dark:bg-gray-800 rounded text-[9px] font-black text-amani-primary">{{
                                                        entry.jf }}</span>
                                            </td>
                                            <td
                                                class="px-8 py-4 text-right font-black text-slate-900 dark:text-white tabular-nums text-sm group-hover/row:text-emerald-500 transition-colors">
                                                {{ format(entry.amount) }}</td>
                                        </tr>
                                        <tr v-if="account.debitEntries.length === 0">
                                            <td colspan="4" class="px-8 py-16 text-center">
                                                <div
                                                    class="flex flex-col items-center gap-2 opacity-20 group-hover:opacity-40 transition-opacity">
                                                    <BanIcon class="w-10 h-10" />
                                                    <p class="text-[10px] font-black uppercase tracking-widest">Aucune
                                                        écriture au débit</p>
                                                </div>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <!-- CREDIT SIDE -->
                        <div class="p-0 flex flex-col h-full">
                            <div
                                class="px-8 py-4 bg-rose-500/[0.03] border-b border-slate-50 dark:border-gray-800 flex justify-between items-center">
                                <ArrowDownLeftIcon class="w-4 h-4 text-rose-500/30" />
                                <div class="flex items-center gap-3">
                                    <span class="text-[10px] font-black text-rose-600 uppercase tracking-[0.2em]">Credit
                                        Side (Cr)</span>
                                    <div class="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></div>
                                </div>
                            </div>
                            <div class="overflow-x-auto flex-grow">
                                <table class="w-full text-[11px] border-collapse">
                                    <thead
                                        class="bg-slate-50/50 dark:bg-gray-800/30 text-slate-400 font-black uppercase text-[9px] tracking-widest border-b border-slate-50 dark:border-gray-800">
                                        <tr>
                                            <th class="px-8 py-4 text-left w-28">Date d'Op.</th>
                                            <th class="px-8 py-4 text-left">Particulars / Narrations</th>
                                            <th class="px-4 py-4 text-center w-16">JF</th>
                                            <th class="px-8 py-4 text-right">Amount ($)</th>
                                        </tr>
                                    </thead>
                                    <tbody class="divide-y divide-slate-50 dark:divide-gray-800/50">
                                        <tr v-for="(entry, i) in account.creditEntries" :key="i"
                                            class="hover:bg-rose-500/[0.02] transition-colors group/row">
                                            <td class="px-8 py-4 text-slate-400 font-bold tabular-nums">{{ entry.date }}
                                            </td>
                                            <td
                                                class="px-8 py-4 font-black text-slate-700 dark:text-slate-200 uppercase tracking-tight ">
                                                {{ entry.particulars }}</td>
                                            <td class="px-4 py-4 text-center">
                                                <span
                                                    class="px-2 py-0.5 bg-slate-100 dark:bg-gray-800 rounded text-[9px] font-black text-amani-accent">{{
                                                        entry.jf }}</span>
                                            </td>
                                            <td
                                                class="px-8 py-4 text-right font-black text-rose-500 tabular-nums text-sm">
                                                {{ format(entry.amount) }}</td>
                                        </tr>
                                        <tr v-if="account.creditEntries.length === 0">
                                            <td colspan="4" class="px-8 py-16 text-center">
                                                <div
                                                    class="flex flex-col items-center gap-2 opacity-20 group-hover:opacity-40 transition-opacity">
                                                    <BanIcon class="w-10 h-10" />
                                                    <p class="text-[10px] font-black uppercase tracking-widest">Aucune
                                                        écriture au crédit</p>
                                                </div>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    <!-- Footers (Totals) -->
                    <div class="grid grid-cols-1 xl:grid-cols-2 bg-slate-900">
                        <div class="px-8 py-5 border-r border-white/10 flex justify-between items-center">
                            <span class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Total Dr
                                Posting</span>
                            <span
                                class="text-lg font-black text-emerald-400 tabular-nums underline decoration-emerald-400/30 underline-offset-8">{{
                                    format(sum(account.debitEntries)) }}</span>
                        </div>
                        <div class="px-8 py-5 flex justify-between items-center text-right">
                            <span class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Total Cr
                                Posting</span>
                            <span
                                class="text-lg font-black text-rose-400 tabular-nums underline decoration-rose-400/30 underline-offset-8">{{
                                    format(sum(account.creditEntries)) }}</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Empty State for Search -->
            <div v-if="filteredAccounts.length === 0" class="py-40 text-center animate-fade-in">
                <div
                    class="w-24 h-24 bg-slate-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
                    <SearchIcon class="w-12 h-12" />
                </div>
                <h3 class="text-xl font-black text-slate-400 uppercase tracking-tighter">Aucun compte trouvé</h3>
                <p class="text-slate-500 mt-2 font-medium">Réessayez avec un autre code ou intitulé.</p>
            </div>
        </div>
    </AdminLayout>
</template>

<script setup>
import { ref, computed } from 'vue';
import AdminLayout from '@/components/layout/AdminLayout.vue';
import {
    SearchIcon, PrinterIcon, BookOpenIcon, LayersIcon,
    ArrowUpRightIcon, ArrowDownLeftIcon, BanIcon
} from 'lucide-vue-next';

const searchQuery = ref('');

// DATA DES COMPTES (Exemples basés sur ta demande)
const accounts = ref([
    {
        name: 'Cash Account',
        code: '1000',
        debitEntries: [
            { date: '2024-02-01', particulars: 'Capital Account', jf: 'CB1', amount: 50000 },
            { date: '2024-02-10', particulars: 'Sales Account', jf: 'CB4', amount: 1500 }
        ],
        creditEntries: [
            { date: '2024-02-05', particulars: 'Furniture Account', jf: 'CB2', amount: 8000 },
            { date: '2024-02-12', particulars: 'Purchases Account', jf: 'CB5', amount: 3000 }
        ]
    },
    {
        name: 'Furniture Account',
        code: '2000',
        debitEntries: [
            { date: '2024-02-05', particulars: 'Cash Account', jf: 'CB2', amount: 8000 }
        ],
        creditEntries: []
    },
    {
        name: 'Capital Account',
        code: '3000',
        debitEntries: [],
        creditEntries: [
            { date: '2024-02-01', particulars: 'Cash Account', jf: 'CB1', amount: 50000 }
        ]
    },
    {
        name: 'Purchases Account',
        code: '5000',
        debitEntries: [
            { date: '2024-02-12', particulars: 'Cash Account', jf: 'CB5', amount: 3000 },
            { date: '2024-02-15', particulars: 'Y Account (Credit)', jf: 'PB1', amount: 4500 }
        ],
        creditEntries: []
    },
    {
        name: 'Sales Account',
        code: '7000',
        debitEntries: [],
        creditEntries: [
            { date: '2024-02-10', particulars: 'Cash Account', jf: 'CB4', amount: 1500 },
            { date: '2024-02-18', particulars: 'S Account (Credit)', jf: 'SB1', amount: 2200 }
        ]
    },
    {
        name: 'Y Account (Creditor)',
        code: '4000-Y',
        debitEntries: [],
        creditEntries: [
            { date: '2024-02-15', particulars: 'Purchases Account', jf: 'PB1', amount: 4500 }
        ]
    },
    {
        name: 'S Account (Debtor)',
        code: '4000-S',
        debitEntries: [
            { date: '2024-02-18', particulars: 'Sales Account', jf: 'SB1', amount: 2200 }
        ],
        creditEntries: []
    },
    {
        name: 'Discount Account',
        code: '6500',
        debitEntries: [
            { date: '2024-02-20', particulars: 'Cash Account (Allowed)', jf: 'CB8', amount: 50 }
        ],
        creditEntries: [
            { date: '2024-02-22', particulars: 'Y Account (Received)', jf: 'CB10', amount: 100 }
        ]
    }
]);

// LOGIQUE
const format = (v) => v.toLocaleString('en-US', { minimumFractionDigits: 2 });

const sum = (entries) => entries.reduce((acc, curr) => acc + curr.amount, 0);

const calculateBalance = (account) => {
    return sum(account.debitEntries) - sum(account.creditEntries);
};

const filteredAccounts = computed(() => {
    return accounts.value.filter(a =>
        a.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
        a.code.includes(searchQuery.value)
    );
});

const printLedger = () => {
    window.print();
};
</script>

<style scoped>
@media print {
    .no-print {
        display: none;
    }

    .bg-slate-50 {
        background-color: white !important;
    }

    .animate-fade-in {
        opacity: 1 !important;
        transform: none !important;
    }
}
</style>
