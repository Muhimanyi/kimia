<template>
    <AdminLayout>
        <div class="p-6 bg-slate-50/50 dark:bg-gray-950/50 min-h-screen backdrop-blur-sm pb-20">
            
            <!-- Header Section -->
            <div class="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6 animate-fade-in">
                <div class="relative">
                    <div class="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-amani-primary to-amani-accent rounded-full hidden md:block"></div>
                    <h1 class="text-3xl font-black text-slate-800 dark:text-white uppercase tracking-tighter">Tableau de <span class="text-amani-primary">Bord Financier</span></h1>
                    <p class="text-[11px] text-slate-500 font-black uppercase tracking-[0.2em] mt-1 ml-1 flex items-center gap-2">
                        <ChartLineIcon class="w-3 h-3 text-amani-primary" />
                        Surveillance analytique & KPIs stratégiques
                    </p>
                </div>
                
                <div class="flex gap-4 animate-fade-in-right">
                    <div class="px-6 py-3 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-2xl border border-white/20 dark:border-gray-800 shadow-lg flex items-center gap-3">
                        <CalendarIcon class="w-4 h-4 text-amani-primary" />
                        <span class="text-[10px] font-black uppercase text-slate-500">Période: Février 2026</span>
                    </div>
                </div>
            </div>

            <!-- KPI Cards Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 mb-10 animate-fade-in" style="animation-delay: 0.1s">
                <!-- Trésorerie -->
                <div class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/20 dark:border-gray-800 shadow-2xl group hover:-translate-y-2 transition-all duration-500 relative overflow-hidden">
                    <div class="absolute -right-4 -top-4 opacity-5 group-hover:scale-110 transition-transform duration-700">
                        <WalletIcon class="w-24 h-24 text-amani-primary" />
                    </div>
                    <div class="flex items-center gap-4 mb-6">
                        <div class="p-3 bg-amani-primary/10 rounded-2xl group-hover:bg-amani-primary transition-colors">
                            <WalletIcon class="w-5 h-5 text-amani-primary group-hover:text-white transition-colors" />
                        </div>
                        <h3 class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Trésorerie Nette</h3>
                    </div>
                    <p class="text-3xl font-black text-slate-800 dark:text-white tracking-tighter tabular-nums">93,280.00 <span class="text-amani-primary">$</span></p>
                    <div class="mt-4 flex items-center gap-2">
                        <span class="flex items-center text-[10px] font-black text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-lg uppercase tracking-widest border border-emerald-500/20 shadow-sm">
                            <TrendingUpIcon class="w-3 h-3 mr-1" /> +1.5%
                        </span>
                    </div>
                </div>

                <!-- BFR -->
                <div class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/20 dark:border-gray-800 shadow-2xl group hover:-translate-y-2 transition-all duration-500 relative overflow-hidden">
                    <div class="absolute -right-4 -top-4 opacity-5 group-hover:scale-110 transition-transform duration-700">
                        <RecycleIcon class="w-24 h-24 text-orange-500" />
                    </div>
                    <div class="flex items-center gap-4 mb-6">
                        <div class="p-3 bg-orange-500/10 rounded-2xl group-hover:bg-orange-500 transition-colors">
                            <RecycleIcon class="w-5 h-5 text-orange-500 group-hover:text-white transition-colors" />
                        </div>
                        <h3 class="text-[10px] font-black text-slate-400 uppercase tracking-widest">BFR Global</h3>
                    </div>
                    <p class="text-3xl font-black text-slate-800 dark:text-white tracking-tighter tabular-nums">45,500.00 <span class="text-orange-500">$</span></p>
                    <div class="mt-4 flex items-center gap-2">
                        <span class="flex items-center text-[10px] font-black text-rose-500 bg-rose-500/10 px-2 py-1 rounded-lg uppercase tracking-widest border border-rose-500/20 shadow-sm">
                            <TrendingUpIcon class="w-3 h-3 mr-1" /> +3.2%
                        </span>
                    </div>
                </div>

                <!-- Marge Brute -->
                <div class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/20 dark:border-gray-800 shadow-2xl group hover:-translate-y-2 transition-all duration-500 relative overflow-hidden">
                    <div class="absolute -right-4 -top-4 opacity-5 group-hover:scale-110 transition-transform duration-700">
                        <PercentIcon class="w-24 h-24 text-emerald-500" />
                    </div>
                    <div class="flex items-center gap-4 mb-6">
                        <div class="p-3 bg-emerald-500/10 rounded-2xl group-hover:bg-emerald-500 transition-colors">
                            <PercentIcon class="w-5 h-5 text-emerald-500 group-hover:text-white transition-colors" />
                        </div>
                        <h3 class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Marge Brute</h3>
                    </div>
                    <p class="text-3xl font-black text-slate-800 dark:text-white tracking-tighter tabular-nums">42.5 <span class="text-emerald-500">%</span></p>
                    <div class="mt-4 flex items-center gap-2">
                        <span class="flex items-center text-[10px] font-black text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-lg uppercase tracking-widest border border-emerald-500/20 shadow-sm">
                            +1.2 pts
                        </span>
                    </div>
                </div>

                <!-- Résultat d'Exploitation -->
                <div class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/20 dark:border-gray-800 shadow-2xl group hover:-translate-y-2 transition-all duration-500 relative overflow-hidden">
                    <div class="absolute -right-4 -top-4 opacity-5 group-hover:scale-110 transition-transform duration-700">
                        <ActivityIcon class="w-24 h-24 text-purple-500" />
                    </div>
                    <div class="flex items-center gap-4 mb-6">
                        <div class="p-3 bg-purple-500/10 rounded-2xl group-hover:bg-purple-500 transition-colors">
                            <ActivityIcon class="w-5 h-5 text-purple-500 group-hover:text-white transition-colors" />
                        </div>
                        <h3 class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Résultat Exploit.</h3>
                    </div>
                    <p class="text-3xl font-black text-slate-800 dark:text-white tracking-tighter tabular-nums">21,340.00 <span class="text-purple-500">$</span></p>
                    <div class="mt-4 flex items-center gap-2">
                        <span class="flex items-center text-[10px] font-black text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-lg uppercase tracking-widest border border-emerald-500/20 shadow-sm">
                            <TrendingUpIcon class="w-3 h-3 mr-1" /> +18%
                        </span>
                    </div>
                </div>
            </div>

            <div class="grid grid-cols-12 gap-8 animate-fade-in" style="animation-delay: 0.2s">
                <!-- Flux de Trésorerie Graph -->
                <div class="col-span-12 xl:col-span-8">
                    <div class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-[2.5rem] border border-white/20 dark:border-gray-800/50 shadow-2xl p-8">
                        <div class="flex items-center justify-between mb-8 border-b border-slate-100 dark:border-gray-800 pb-6">
                            <h2 class="text-xl font-black text-slate-800 dark:text-white uppercase tracking-tighter flex items-center gap-3">
                                <div class="p-2 bg-amani-primary rounded-xl">
                                    <BarChart3Icon class="w-5 h-5 text-white" />
                                </div>
                                Flux de <span class="text-amani-primary">Trésorerie</span>
                            </h2>
                            <div class="flex items-center gap-4">
                                <div class="flex items-center gap-2">
                                    <div class="w-3 h-3 rounded-full bg-amani-primary"></div>
                                    <span class="text-[9px] font-black text-slate-400 uppercase">Entrées</span>
                                </div>
                                <div class="flex items-center gap-2">
                                    <div class="w-3 h-3 rounded-full bg-rose-500"></div>
                                    <span class="text-[9px] font-black text-slate-400 uppercase">Sorties</span>
                                </div>
                            </div>
                        </div>
                        <div class="h-[400px] flex items-center justify-center">
                            <BarChartOne />
                        </div>
                    </div>
                </div>

                <!-- Analyse des Écarts -->
                <div class="col-span-12 xl:col-span-4">
                    <div class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-[2.5rem] border border-white/20 dark:border-gray-800/50 shadow-2xl p-8 h-full">
                        <div class="flex items-center gap-3 mb-8 border-b border-slate-100 dark:border-gray-800 pb-6">
                            <div class="p-2 bg-orange-500 rounded-xl">
                                <TargetIcon class="w-5 h-5 text-white" />
                            </div>
                            <h2 class="text-xl font-black text-slate-800 dark:text-white uppercase tracking-tighter">Écarts <span class="text-orange-500">Budgétaires</span></h2>
                        </div>
                        <div class="space-y-6">
                            <div v-for="i in 4" :key="i" class="p-4 bg-slate-50/50 dark:bg-gray-800/30 rounded-2xl border border-slate-100 dark:border-gray-700">
                                <div class="flex justify-between items-center mb-3">
                                    <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Catégorie {{ i }}</span>
                                    <span class="text-xs font-black text-slate-800 dark:text-white tabular-nums">75%</span>
                                </div>
                                <div class="h-2 bg-slate-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                    <div class="h-full bg-gradient-to-r from-amani-primary to-amani-accent rounded-full" style="width: 75%"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Suivi Opérationnel & Alertes -->
                <div class="col-span-12">
                    <div class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-[2.5rem] border border-white/20 dark:border-gray-800/50 shadow-2xl overflow-hidden">
                        <div class="p-8 bg-slate-900 flex justify-between items-center relative overflow-hidden">
                            <div class="absolute right-0 top-0 bottom-0 w-64 bg-gradient-to-l from-white/5 to-transparent"></div>
                            <div class="flex items-center gap-4 relative z-10">
                                <div class="p-2.5 bg-rose-500 rounded-xl">
                                    <AlertTriangleIcon class="w-5 h-5 text-white" />
                                </div>
                                <h2 class="text-xl font-black text-white uppercase tracking-tighter">Suivi Opérationnel <span class="text-rose-500">& Alertes</span></h2>
                            </div>
                        </div>

                        <div class="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                            <!-- Créances -->
                            <div>
                                <h3 class="text-[10px] font-black text-rose-500 uppercase tracking-widest mb-6 flex items-center gap-2">
                                    <div class="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse"></div>
                                    Créances en Souffrance
                                </h3>
                                <div class="overflow-x-auto">
                                    <table class="w-full text-left">
                                        <thead>
                                            <tr class="bg-slate-50/50 dark:bg-gray-800/50 text-slate-400 font-black uppercase text-[9px] tracking-widest border-b border-slate-100 dark:border-gray-800">
                                                <th class="px-4 py-4">Client</th>
                                                <th class="px-4 py-4">Montant</th>
                                                <th class="px-4 py-4 text-right">Retard (J)</th>
                                            </tr>
                                        </thead>
                                        <tbody class="divide-y divide-slate-50 dark:divide-gray-800/50">
                                            <tr v-for="i in 2" :key="i" class="group hover:bg-rose-500/[0.02] transition-colors">
                                                <td class="px-4 py-4">
                                                    <span class="text-xs font-black uppercase text-slate-800 dark:text-white">Client Alpha {{ i }}</span>
                                                </td>
                                                <td class="px-4 py-4">
                                                    <span class="text-xs font-bold text-slate-500">12,500.00 $</span>
                                                </td>
                                                <td class="px-4 py-4 text-right">
                                                    <span class="px-2 py-1 bg-rose-500/10 text-rose-500 rounded-lg text-[10px] font-black border border-rose-500/20">35 Jours</span>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            <!-- Dettes -->
                            <div>
                                <h3 class="text-[10px] font-black text-orange-500 uppercase tracking-widest mb-6 flex items-center gap-2">
                                    <div class="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse"></div>
                                    Dettes Fournisseurs à Échéance
                                </h3>
                                <div class="overflow-x-auto">
                                    <table class="w-full text-left">
                                        <thead>
                                            <tr class="bg-slate-50/50 dark:bg-gray-800/50 text-slate-400 font-black uppercase text-[9px] tracking-widest border-b border-slate-100 dark:border-gray-800">
                                                <th class="px-4 py-4">Fournisseur</th>
                                                <th class="px-4 py-4">Montant</th>
                                                <th class="px-4 py-4 text-right">Échéance</th>
                                            </tr>
                                        </thead>
                                        <tbody class="divide-y divide-slate-50 dark:divide-gray-800/50">
                                            <tr v-for="i in 2" :key="i" class="group hover:bg-orange-500/[0.02] transition-colors">
                                                <td class="px-4 py-4">
                                                    <span class="text-xs font-black uppercase text-slate-800 dark:text-white">Fournisseur Delta {{ i }}</span>
                                                </td>
                                                <td class="px-4 py-4">
                                                    <span class="text-xs font-bold text-slate-500">5,600.00 $</span>
                                                </td>
                                                <td class="px-4 py-4 text-right">
                                                    <span class="px-2 py-1 bg-orange-500/10 text-orange-500 rounded-lg text-[10px] font-black border border-orange-500/20">25/02</span>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </AdminLayout>
</template>

<script setup>
import AdminLayout from "@/components/layout/AdminLayout.vue";
import BarChartOne from '@/components/charts/BarChart/BarChartOne.vue';
import { 
    AlertTriangleIcon, CalendarIcon, WalletIcon, 
    RecycleIcon, PercentIcon, ActivityIcon,
    ChartLineIcon, TrendingUpIcon, BarChart3Icon,
    TargetIcon
} from "lucide-vue-next";
</script>


