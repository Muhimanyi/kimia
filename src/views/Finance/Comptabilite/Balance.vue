<template>
    <AdminLayout>
        <div class="p-6 bg-slate-50/50 dark:bg-gray-950/50 min-h-screen backdrop-blur-sm">

            <!-- Header Section -->
            <div class="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div class="relative">
                    <div
                        class="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-amani-primary to-amani-accent rounded-full hidden md:block">
                    </div>
                    <h1
                        class="text-3xl font-black text-slate-800 dark:text-white uppercase tracking-tighter flex items-center gap-3 ">
                        Trial Balance <span class="text-amani-primary">/ Balance de Vérification</span>
                    </h1>
                    <p
                        class="text-[11px] text-slate-500 font-black uppercase tracking-[0.2em] mt-1 ml-1 flex items-center gap-2">
                        <CalendarIcon class="w-3 h-3" />
                        Période au {{ currentDate }}
                    </p>
                </div>

                <div class="flex items-center gap-3">
                    <button @click="exportPDF"
                        class="group px-6 py-3 bg-white/70 dark:bg-gray-900/70 backdrop-blur-md border border-slate-200 dark:border-gray-800 rounded-2xl text-[11px] font-black uppercase hover:bg-amani-primary hover:text-white hover:border-amani-primary transition-all duration-300 shadow-sm flex items-center gap-2 active:scale-95">
                        <DownloadIcon class="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
                        <span>Exporter PDF</span>
                    </button>
                    <button
                        class="px-6 py-3 bg-amani-accent text-white rounded-2xl text-[11px] font-black uppercase hover:bg-amani-accent-hover transition-all duration-300 shadow-xl shadow-amani-accent/20 active:scale-95">
                        Générer Écritures d'Ajustement
                    </button>
                </div>
            </div>

            <!-- Main Table Card -->
            <div
                class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-3xl border border-white/20 dark:border-gray-800/50 shadow-2xl overflow-hidden animate-fade-in relative group">
                <div
                    class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amani-primary via-amani-accent to-amani-primary opacity-50">
                </div>

                <div class="overflow-x-auto">
                    <table class="w-full text-sm border-collapse">
                        <thead>
                            <tr
                                class="bg-slate-900/5 dark:bg-gray-800/50 text-slate-500 dark:text-slate-400 font-black uppercase text-[10px] tracking-widest">
                                <th class="px-8 py-6 text-left border-b border-slate-100 dark:border-gray-800">Account
                                    Name (Intitulé du compte)</th>
                                <th class="px-6 py-6 text-center border-b border-slate-100 dark:border-gray-800 w-32">
                                    A/C No.</th>
                                <th
                                    class="px-8 py-6 text-right border-b border-slate-100 dark:border-gray-800 text-emerald-500">
                                    Debit ($)</th>
                                <th
                                    class="px-8 py-6 text-right border-b border-slate-100 dark:border-gray-800 text-rose-500">
                                    Credit ($)</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-50 dark:divide-gray-800/50">
                            <tr v-for="account in trialBalanceData" :key="account.no"
                                class="hover:bg-amani-primary/5 dark:hover:bg-amani-primary/10 transition-all duration-200 group cursor-default">
                                <td
                                    class="px-8 py-5 font-bold text-slate-700 dark:text-slate-200 group-hover:text-amani-primary transition-colors uppercase  text-xs">
                                    {{ account.name }}
                                </td>
                                <td class="px-6 py-5 text-center">
                                    <span
                                        class="px-3 py-1 bg-slate-100 dark:bg-gray-800 rounded-lg font-mono text-[10px] text-slate-500 font-black group-hover:bg-amani-primary group-hover:text-white transition-all">
                                        {{ account.no }}
                                    </span>
                                </td>
                                <td class="px-8 py-5 text-right font-black text-slate-900 dark:text-white tabular-nums">
                                    {{ account.debit > 0 ? format(account.debit) : '-' }}
                                </td>
                                <td class="px-8 py-5 text-right font-black text-slate-900 dark:text-white tabular-nums">
                                    {{ account.credit > 0 ? format(account.credit) : '-' }}
                                </td>
                            </tr>

                            <!-- Placeholder Rows for Aesthetic Balance -->
                            <tr v-for="i in 2" :key="'empty' + i" class="opacity-5">
                                <td class="px-8 py-5">&nbsp;</td>
                                <td class="px-6 py-5">&nbsp;</td>
                                <td class="px-8 py-5">&nbsp;</td>
                                <td class="px-8 py-5">&nbsp;</td>
                            </tr>
                        </tbody>

                        <tfoot>
                            <tr
                                class="bg-amani-primary/[0.03] dark:bg-amani-primary/[0.05] border-t-2 border-amani-primary/20">
                                <td colspan="2"
                                    class="px-8 py-8 text-right font-black uppercase tracking-tighter text-lg text-slate-400">
                                    Grand Total :
                                </td>
                                <td class="px-8 py-8 text-right text-2xl font-black text-emerald-500 tabular-nums">
                                    <div class="flex flex-col items-end">
                                        {{ format(totalDebit) }}
                                        <div class="w-full h-1 bg-emerald-500/20 rounded-full mt-1"></div>
                                    </div>
                                </td>
                                <td class="px-8 py-8 text-right text-2xl font-black text-rose-500 tabular-nums">
                                    <div class="flex flex-col items-end">
                                        {{ format(totalCredit) }}
                                        <div class="w-full h-1 bg-rose-500/20 rounded-full mt-1"></div>
                                    </div>
                                </td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            </div>

            <!-- Status Indicators Section -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                <div v-if="totalDebit !== totalCredit"
                    class="p-6 bg-rose-500/10 border border-rose-500/20 rounded-3xl flex items-center gap-6 text-rose-600 animate-pulse-slow backdrop-blur-md shadow-lg shadow-rose-500/5">
                    <div class="p-4 bg-rose-500 text-white rounded-2xl shadow-lg shadow-rose-500/20">
                        <AlertTriangleIcon class="w-8 h-8" />
                    </div>
                    <div>
                        <p class="font-black uppercase text-sm tracking-widest">Erreur de Balance détectée !</p>
                        <p class="text-xs font-bold opacity-80 mt-1 ">
                            L'écart est de <span class="underline decoration-2 underline-offset-4">{{
                                format(Math.abs(totalDebit - totalCredit)) }} $</span>.
                            Vérifiez les écritures au Grand Livre.
                        </p>
                    </div>
                </div>

                <div v-else
                    class="p-6 bg-emerald-500/10 border border-emerald-500/20 rounded-3xl flex items-center gap-6 text-emerald-600 backdrop-blur-md shadow-lg shadow-emerald-500/5">
                    <div class="p-4 bg-emerald-500 text-white rounded-2xl shadow-lg shadow-emerald-500/20">
                        <CheckCircleIcon class="w-8 h-8" />
                    </div>
                    <div>
                        <p class="font-black uppercase text-sm tracking-widest">Balance parfaitement équilibrée</p>
                        <p class="text-xs font-bold opacity-80 mt-1 ">Prêt pour la génération des rapports financiers
                            annuels.</p>
                    </div>
                </div>

                <div
                    class="p-6 bg-white/40 dark:bg-gray-900/40 border border-white/20 dark:border-gray-800/50 rounded-3xl backdrop-blur-md flex items-center justify-between group">
                    <div class="flex items-center gap-4">
                        <div
                            class="p-3 bg-slate-100 dark:bg-gray-800 rounded-xl group-hover:bg-amani-primary/10 group-hover:text-amani-primary transition-all">
                            <LayersIcon class="w-6 h-6" />
                        </div>
                        <div>
                            <p class="text-[10px] font-black uppercase text-slate-400">Nombre de Comptes</p>
                            <p class="text-xl font-black text-slate-700 dark:text-white">{{ trialBalanceData.length }}
                                Actifs</p>
                        </div>
                    </div>
                    <div class="text-right">
                        <p class="text-[10px] font-black uppercase text-slate-400 ">Dernière Mise à jour</p>
                        <p class="text-xs font-bold text-slate-500">Il y a quelques instants</p>
                    </div>
                </div>
            </div>
        </div>
    </AdminLayout>
</template>

<script setup>
import { ref, computed } from 'vue';
import AdminLayout from '@/components/layout/AdminLayout.vue';
import { DownloadIcon, AlertTriangleIcon, CheckCircleIcon, CalendarIcon, LayersIcon } from 'lucide-vue-next';

const currentDate = ref("28 Février 2024");

// DONNÉES DE LA TRIAL BALANCE (Soldes finaux extraits du Grand Livre)
const trialBalanceData = ref([
    { name: 'Cash Account', no: '1000', debit: 40500, credit: 0 },
    { name: 'Furniture Account', no: '2000', debit: 8000, credit: 0 },
    { name: 'Capital Account', no: '3000', debit: 0, credit: 50000 },
    { name: 'Purchases Account', no: '5000', debit: 7500, credit: 0 },
    { name: 'Sales Account', no: '7000', debit: 0, credit: 3700 },
    { name: 'Y Account (Creditor)', no: '4000-Y', debit: 0, credit: 4500 },
    { name: 'S Account (Debtor)', no: '4000-S', debit: 2200, credit: 0 },
    { name: 'Discount Allowed', no: '6500', debit: 50, credit: 0 },
    { name: 'Discount Received', no: '6501', debit: 0, credit: 50 },
]);

// CALCULS DES TOTAUX
const totalDebit = computed(() => {
    return trialBalanceData.value.reduce((acc, curr) => acc + curr.debit, 0);
});

const totalCredit = computed(() => {
    return trialBalanceData.value.reduce((acc, curr) => acc + curr.credit, 0);
});

const format = (v) => v.toLocaleString('en-US', { minimumFractionDigits: 2 });

const exportPDF = () => {
    window.print();
};
</script>

<style scoped>
@media print {
    button {
        display: none;
    }
}
</style>
