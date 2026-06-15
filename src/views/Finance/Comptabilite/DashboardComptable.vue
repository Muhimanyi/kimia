<script setup lang="ts">
import AdminLayout from '@/components/layout/AdminLayout.vue';
import {
    ClockIcon, WalletIcon,
    ArrowUpRightIcon, TrendingUpIcon, FileTextIcon,
    ChevronRightIcon, LayoutDashboardIcon
} from 'lucide-vue-next';

const transactions = [
    { date: '19/02/2026', journal: 'VTE', label: 'Facture Client #F2026-001', amount: '1,200.00', type: 'positive' },
    { date: '18/02/2026', journal: 'ACH', label: 'Achat Fournitures Bureau', amount: '350.00', type: 'negative' },
    { date: '17/02/2026', journal: 'CSH', label: 'Règlement Fournisseur X', amount: '890.00', type: 'negative' },
];
</script>

<template>
    <AdminLayout>
        <div class="p-6 bg-slate-50/50 dark:bg-gray-950/50 min-h-screen backdrop-blur-sm pb-20">

            <!-- Header Section -->
            <div class="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6 animate-fade-in">
                <div class="relative">
                    <div
                        class="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-amani-primary to-amani-accent rounded-full hidden md:block">
                    </div>
                    <h1 class="text-3xl font-black text-slate-800 dark:text-white uppercase tracking-tighter ">Tableau
                        de <span class="text-amani-primary">Bord Comptable</span></h1>
                    <p
                        class="text-[11px] text-slate-500 font-black uppercase tracking-[0.2em] mt-1 ml-1 flex items-center gap-2">
                        <LayoutDashboardIcon class="w-3 h-3 text-amani-primary" />
                        Aperçu analytique de la santé financière
                    </p>
                </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10 animate-fade-in">
                <!-- Trésorerie -->
                <div
                    class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/20 dark:border-gray-800 shadow-2xl group hover:-translate-y-2 transition-all duration-500 relative overflow-hidden">
                    <div
                        class="absolute -right-4 -top-4 opacity-5 group-hover:scale-110 transition-transform duration-700">
                        <WalletIcon class="w-24 h-24 text-amani-primary" />
                    </div>
                    <div class="flex items-center gap-4 mb-6">
                        <div class="p-3 bg-amani-primary/10 rounded-2xl group-hover:bg-amani-primary transition-colors">
                            <WalletIcon class="w-5 h-5 text-amani-primary group-hover:text-white transition-colors" />
                        </div>
                        <h3 class="text-[10px] font-black text-slate-400 uppercase tracking-widest ">Trésorerie Actuelle
                        </h3>
                    </div>
                    <p class="text-3xl font-black text-slate-800 dark:text-white  tracking-tighter tabular-nums">
                        124,500.00 <span class="text-amani-primary">$</span></p>
                    <div class="mt-4 flex items-center gap-2">
                        <span
                            class="flex items-center text-[10px] font-black text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-lg uppercase tracking-widest  border border-emerald-500/20 shadow-sm">
                            <ArrowUpRightIcon class="w-3 h-3 mr-1" /> +12.5%
                        </span>
                        <span class="text-[9px] font-black text-slate-400 uppercase tracking-tighter ">vs mois
                            dernier</span>
                    </div>
                </div>

                <!-- Factures à Payer -->
                <div
                    class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/20 dark:border-gray-800 shadow-2xl group hover:-translate-y-2 transition-all duration-500 relative overflow-hidden">
                    <div
                        class="absolute -right-4 -top-4 opacity-5 group-hover:scale-110 transition-transform duration-700">
                        <ClockIcon class="w-24 h-24 text-rose-500" />
                    </div>
                    <div class="flex items-center gap-4 mb-6">
                        <div class="p-3 bg-rose-500/10 rounded-2xl group-hover:bg-rose-500 transition-colors">
                            <ClockIcon class="w-5 h-5 text-rose-500 group-hover:text-white transition-colors" />
                        </div>
                        <h3 class="text-[10px] font-black text-slate-400 uppercase tracking-widest ">Factures à Payer
                        </h3>
                    </div>
                    <p class="text-3xl font-black text-slate-800 dark:text-white  tracking-tighter tabular-nums">
                        45,200.00 <span class="text-rose-500">$</span></p>
                    <div class="mt-4 flex items-center gap-2">
                        <span
                            class="flex items-center text-[10px] font-black text-rose-500 bg-rose-500/10 px-2 py-1 rounded-lg uppercase tracking-widest  border border-rose-500/20 shadow-sm">
                            <ClockIcon class="w-3 h-3 mr-1" /> 3 en retard
                        </span>
                        <span class="text-[9px] font-black text-slate-400 uppercase tracking-tighter ">Action
                            requise</span>
                    </div>
                </div>

                <!-- Résultat Net -->
                <div
                    class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/20 dark:border-gray-800 shadow-2xl group hover:-translate-y-2 transition-all duration-500 relative overflow-hidden">
                    <div
                        class="absolute -right-4 -top-4 opacity-5 group-hover:scale-110 transition-transform duration-700">
                        <TrendingUpIcon class="w-24 h-24 text-emerald-500" />
                    </div>
                    <div class="flex items-center gap-4 mb-6">
                        <div class="p-3 bg-emerald-500/10 rounded-2xl group-hover:bg-emerald-500 transition-colors">
                            <TrendingUpIcon class="w-5 h-5 text-emerald-500 group-hover:text-white transition-colors" />
                        </div>
                        <h3 class="text-[10px] font-black text-slate-400 uppercase tracking-widest ">Résultat Net (YTD)
                        </h3>
                    </div>
                    <p class="text-3xl font-black text-slate-800 dark:text-white  tracking-tighter tabular-nums">
                        89,340.00 <span class="text-emerald-500">$</span></p>
                    <div class="mt-4 flex items-center gap-2">
                        <span
                            class="flex items-center text-[10px] font-black text-amani-primary bg-amani-primary/10 px-2 py-1 rounded-lg uppercase tracking-widest  border border-amani-primary/20 shadow-sm">
                            Marge: 18.2%
                        </span>
                        <span class="text-[9px] font-black text-slate-400 uppercase tracking-tighter ">Performance
                            annuelle</span>
                    </div>
                </div>
            </div>

            <!-- Dernières Écritures -->
            <div class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-[2.5rem] border border-white/20 dark:border-gray-800/50 shadow-2xl overflow-hidden animate-fade-in"
                style="animation-delay: 0.1s">
                <div class="px-10 py-6 bg-slate-900 flex justify-between items-center relative overflow-hidden">
                    <div class="absolute right-0 top-0 bottom-0 w-64 bg-gradient-to-l from-white/5 to-transparent">
                    </div>
                    <div class="flex items-center gap-4 relative z-10">
                        <div class="p-2.5 bg-amani-primary rounded-xl">
                            <FileTextIcon class="w-5 h-5 text-white" />
                        </div>
                        <h2 class="text-xl font-black text-white uppercase  tracking-tighter">Dernières Écritures <span
                                class="text-amani-primary">Comptables</span></h2>
                    </div>
                    <button
                        class="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-white transition-colors flex items-center gap-2  relative z-10">
                        Tout voir
                        <ChevronRightIcon class="w-3 h-3" />
                    </button>
                </div>

                <div class="overflow-x-auto">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr
                                class="bg-slate-50/50 dark:bg-gray-800/50 text-slate-400 font-black uppercase text-[10px] tracking-widest  border-b border-slate-100 dark:border-gray-800">
                                <th class="px-10 py-6">Date d'opération</th>
                                <th class="px-10 py-6">Journal</th>
                                <th class="px-10 py-6">Libellé / Description</th>
                                <th class="px-10 py-6 text-right">Montant Transaction</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-50 dark:divide-gray-800/50">
                            <tr v-for="(tx, i) in transactions" :key="i"
                                class="group hover:bg-amani-primary/[0.02] transition-all duration-300">
                                <td class="px-10 py-6">
                                    <span class="text-xs font-bold text-slate-400 ">{{ tx.date }}</span>
                                </td>
                                <td class="px-10 py-6">
                                    <span
                                        :class="tx.journal === 'VTE' ? 'bg-blue-500/10 text-blue-600 border-blue-500/20' : tx.journal === 'ACH' ? 'bg-rose-500/10 text-rose-600 border-rose-500/20' : 'bg-slate-500/10 text-slate-600 border-slate-500/20'"
                                        class="px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border ">
                                        {{ tx.journal }}
                                    </span>
                                </td>
                                <td class="px-10 py-6">
                                    <span
                                        class="text-sm font-black uppercase  tracking-tight text-slate-800 dark:text-white group-hover:text-amani-primary transition-colors">{{
                                        tx.label }}</span>
                                </td>
                                <td class="px-10 py-6 text-right">
                                    <span :class="tx.type === 'positive' ? 'text-emerald-500' : 'text-rose-500'"
                                        class="text-lg font-black  tracking-tighter tabular-nums">
                                        {{ tx.type === 'positive' ? '+' : '-' }} {{ tx.amount }} $
                                    </span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </AdminLayout>
</template>
