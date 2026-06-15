<template>
    <AdminLayout>
        <div class="p-6 bg-slate-50/50 dark:bg-gray-950/50 min-h-screen backdrop-blur-sm pb-20">

            <!-- Header Section -->
            <div class="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6 animate-fade-in">
                <div class="relative">
                    <div
                        class="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-amani-primary to-amani-accent rounded-full hidden md:block">
                    </div>
                    <h1 class="text-3xl font-black text-slate-800 dark:text-white uppercase tracking-tighter ">Fixed
                        Assets <span class="text-amani-primary">/ Amortissements</span></h1>
                    <p
                        class="text-[11px] text-slate-500 font-black uppercase tracking-[0.2em] mt-1 ml-1 flex items-center gap-2">
                        <HistoryIcon class="w-3 h-3 text-amani-primary" />
                        Gestion des dépréciations & inventaire physique
                    </p>
                </div>
            </div>

            <!-- Configurateur d'Amortissement -->
            <div
                class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-[2.5rem] border border-white/20 dark:border-gray-800/50 shadow-2xl overflow-hidden mb-12 animate-fade-in">
                <div class="px-10 py-6 bg-slate-900 flex items-center gap-4">
                    <div class="p-2.5 bg-amani-primary rounded-xl">
                        <Settings2Icon class="w-5 h-5 text-white" />
                    </div>
                    <h2 class="text-xl font-black text-white uppercase  tracking-tighter">Configurateur d'Amortissement
                    </h2>
                </div>

                <div class="p-10 grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div class="space-y-8">
                        <div class="group">
                            <label
                                class="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1 mb-2 block">Sélectionner
                                Immobilier</label>
                            <div class="relative">
                                <BoxIcon class="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                                <select
                                    class="w-full pl-12 pr-6 py-4 bg-slate-100/50 dark:bg-gray-800/50 border border-transparent focus:border-amani-primary focus:bg-white dark:focus:bg-gray-900 rounded-2xl font-bold transition-all outline-none appearance-none cursor-pointer">
                                    <option>Immobilier 1 - Bureau Central</option>
                                    <option>Immobilier 2 - Véhicule Logistique</option>
                                </select>
                                <ChevronDownIcon
                                    class="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                            </div>
                        </div>

                        <div>
                            <label
                                class="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1 mb-4 block">Modèle
                                d'amortissement</label>
                            <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                <button
                                    v-for="m in ['Linéaire', 'Dégressif', 'U. Production', 'Progressif', 'Composite']"
                                    class="px-4 py-3 bg-white/50 dark:bg-gray-800/50 border border-slate-200 dark:border-gray-700 rounded-xl text-[10px] font-black uppercase tracking-tight hover:bg-amani-primary hover:text-white hover:border-amani-primary transition-all duration-300 shadow-sm active:scale-95 ">
                                    {{ m }}
                                </button>
                            </div>
                        </div>
                    </div>

                    <div
                        class="bg-slate-50/50 dark:bg-gray-800/50 p-8 rounded-[2rem] border-2 border-dashed border-slate-200 dark:border-gray-700 relative group overflow-hidden">
                        <div
                            class="absolute -right-4 -bottom-4 opacity-5 group-hover:scale-110 transition-transform duration-700">
                            <CalculatorIcon class="w-32 h-32 text-amani-primary" />
                        </div>
                        <h3
                            class="text-xs font-black uppercase mb-6 text-amani-primary tracking-widest flex items-center gap-2 ">
                            <div class="w-1.5 h-1.5 rounded-full bg-amani-primary animate-pulse"></div>
                            Paramètres du modèle
                        </h3>
                        <div class="grid grid-cols-2 gap-6 relative z-10">
                            <div v-for="label in ['Valeur d\'origine', 'Valeur résiduelle', 'Durée (ans)', 'Coefficient / Unité']"
                                :key="label">
                                <label
                                    class="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1 mb-2 block">{{
                                    label }}</label>
                                <input type="number"
                                    class="w-full p-3 bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-xl font-black text-sm outline-none focus:ring-2 focus:ring-amani-primary/20 transition-all text-slate-700 dark:text-slate-200">
                            </div>
                        </div>

                        <div
                            class="mt-10 p-6 bg-slate-900 rounded-2xl flex justify-between items-center shadow-2xl relative z-10">
                            <div class="flex items-center gap-3">
                                <div class="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                                    <PercentIcon class="w-5 h-5 text-white" />
                                </div>
                                <span class="text-[10px] font-black uppercase text-slate-400 tracking-widest">Taux
                                    calculé :</span>
                            </div>
                            <span class="text-3xl font-black text-amani-primary  tracking-tighter">20.00%</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Inventaire & Régularisation -->
            <div class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-[2.5rem] border border-white/20 dark:border-gray-800/50 shadow-2xl overflow-hidden animate-fade-in"
                style="animation-delay: 0.1s">
                <div
                    class="px-10 py-6 border-b border-slate-100 dark:border-gray-800 flex justify-between items-center">
                    <div class="flex items-center gap-4">
                        <div class="p-2.5 bg-rose-500 rounded-xl">
                            <ClipboardCheckIcon class="w-5 h-5 text-white" />
                        </div>
                        <h2 class="text-xl font-black uppercase  tracking-tighter text-slate-800 dark:text-white">
                            Inventaire & Régularisation</h2>
                    </div>
                    <span
                        class="px-5 py-1.5 bg-rose-500/10 text-rose-500 rounded-xl text-[10px] font-black uppercase tracking-widest animate-pulse border border-rose-500/20">Session
                        d'inventaire ouverte</span>
                </div>

                <div class="p-10">
                    <div class="grid grid-cols-1 lg:grid-cols-3 gap-10">

                        <!-- Saisie Physique -->
                        <div class="space-y-6">
                            <h3
                                class="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-4 flex items-center gap-2 ">
                                <div class="w-1.5 h-1.5 rounded-full bg-rose-500"></div>
                                Saisie de l'existant Physique
                            </h3>
                            <div class="space-y-4">
                                <select
                                    class="w-full p-4 bg-slate-100/50 dark:bg-gray-800/50 rounded-2xl font-black text-xs border border-transparent outline-none focus:bg-white dark:focus:bg-gray-900 transition-all cursor-pointer">
                                    <option>Sélectionner la fiche (Stock, Caisse, etc.)</option>
                                </select>
                                <input type="number" placeholder="Quantité/Montant constaté"
                                    class="w-full p-4 bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800 rounded-2xl font-black text-lg text-amani-primary outline-none focus:ring-4 focus:ring-amani-primary/10 transition-all">
                                <textarea placeholder="Motif de l'écart constaté..."
                                    class="w-full p-4 bg-slate-50 dark:bg-gray-800/30 border border-slate-200 dark:border-gray-800 rounded-2xl text-xs font-bold min-h-[120px] outline-none focus:bg-white transition-all"></textarea>
                                <button
                                    class="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-[11px] uppercase tracking-widest hover:bg-black transition-all shadow-xl active:scale-95">
                                    Enregistrer Écart
                                </button>
                            </div>
                        </div>

                        <!-- Tableau des Écarts -->
                        <div class="lg:col-span-2">
                            <h3
                                class="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-6 flex items-center gap-2 ">
                                <div class="w-1.5 h-1.5 rounded-full bg-amani-primary"></div>
                                Écarts détectés (Physique vs Documentaire)
                            </h3>
                            <div class="overflow-x-auto">
                                <table class="w-full text-xs">
                                    <thead>
                                        <tr
                                            class="text-left text-slate-400 uppercase font-black tracking-widest border-b border-slate-50 dark:border-gray-800 text-[10px]">
                                            <th class="px-6 pb-4">Référence Item</th>
                                            <th class="px-6 pb-4 text-right">Solde Doc.</th>
                                            <th class="px-6 pb-4 text-right">Solde Phys.</th>
                                            <th class="px-6 pb-4 text-right">Écart Net</th>
                                            <th class="px-6 pb-4 text-center">Régularisation</th>
                                        </tr>
                                    </thead>
                                    <tbody class="divide-y divide-slate-50 dark:divide-gray-800/50">
                                        <tr class="group hover:bg-rose-500/[0.02] transition-colors">
                                            <td class="px-6 py-5">
                                                <div
                                                    class="font-black text-slate-800 dark:text-white uppercase tracking-tight ">
                                                    Stock - Article X</div>
                                                <div class="text-[9px] text-slate-400 font-black uppercase mt-1">Ref:
                                                    STK-00129</div>
                                            </td>
                                            <td class="px-6 py-5 text-right font-bold text-slate-400 tabular-nums">
                                                150.00</td>
                                            <td
                                                class="px-6 py-5 text-right font-black text-slate-900 dark:text-white tabular-nums">
                                                142.00</td>
                                            <td class="px-6 py-5 text-right">
                                                <span
                                                    class="px-3 py-1 bg-rose-500/10 text-rose-500 rounded-lg font-black tabular-nums">-
                                                    8.00</span>
                                            </td>
                                            <td class="px-6 py-5 text-center">
                                                <select
                                                    class="text-[10px] font-black bg-slate-900 text-white rounded-xl px-4 py-2.5 outline-none appearance-none cursor-pointer uppercase tracking-tighter">
                                                    <option>Sélectionner...</option>
                                                    <option>Bon de sortie (Vol)</option>
                                                    <option>Bon de sortie (Incendie)</option>
                                                    <option>Vente de régularisation</option>
                                                    <option>Crédit Ajustement</option>
                                                </select>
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
    </AdminLayout>
</template>

<script setup>
import { ref } from 'vue';
import AdminLayout from '@/components/layout/AdminLayout.vue';
import {
    HistoryIcon, Settings2Icon, BoxIcon, ChevronDownIcon,
    CalculatorIcon, PercentIcon, ClipboardCheckIcon
} from 'lucide-vue-next';

</script>
