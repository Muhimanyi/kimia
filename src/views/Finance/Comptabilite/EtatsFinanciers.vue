<template>
    <AdminLayout>
        <div class="p-6 bg-slate-50/50 dark:bg-gray-950/50 min-h-screen backdrop-blur-sm pb-20">

            <!-- Header Section -->
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 animate-fade-in">
                <div class="relative">
                    <div
                        class="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-amani-primary to-amani-accent rounded-full hidden md:block">
                    </div>
                    <h1 class="text-3xl font-black text-slate-800 dark:text-white uppercase tracking-tighter ">
                        Bilan <span class="text-amani-primary">/ État Financier</span></h1>
                    <p
                        class="text-[11px] text-slate-500 font-black uppercase tracking-[0.2em] mt-1 ml-1 flex items-center gap-2">
                        <ScaleIcon class="w-3 h-3 text-amani-primary" />
                        Situation patrimoniale de l'entreprise au {{ new Date().toLocaleDateString() }}
                    </p>
                </div>

                <div class="flex items-center gap-4">
                    <div class="relative group">
                        <CalendarIcon
                            class="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-amani-primary transition-colors" />
                        <input type="date"
                            class="pl-12 pr-6 py-3 bg-white/70 dark:bg-gray-900/70 backdrop-blur-md border-slate-200 dark:border-gray-800 rounded-xl text-xs font-bold focus:ring-2 focus:ring-amani-primary/30 transition-all shadow-sm group-hover:border-amani-primary/50" />
                    </div>
                    <button
                        class="px-8 py-3 bg-emerald-600 text-white rounded-xl font-black text-[11px] uppercase tracking-[0.2em] shadow-xl shadow-emerald-600/20 hover:bg-emerald-700 transition-all duration-300 active:scale-95 flex items-center gap-3 group">
                        <FileTextIcon class="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
                        Exporter PDF
                    </button>
                </div>
            </div>

            <!-- Summary KPI Cards -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 animate-fade-in">
                <div
                    class="bg-gradient-to-br from-amani-primary to-indigo-700 p-8 rounded-xl text-white shadow-2xl shadow-amani-primary/20 relative overflow-hidden group">
                    <div
                        class="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform duration-700">
                        <ArrowUpRightIcon class="w-32 h-32" />
                    </div>
                    <p class="text-[10px] opacity-70 uppercase font-black tracking-widest mb-2 ">Total Actif
                        (Emplois)</p>
                    <p class="text-3xl font-black tabular-nums">{{ formatMoney(totalActif) }}</p>
                </div>

                <div
                    class="bg-gradient-to-br from-indigo-700 to-indigo-900 p-8 rounded-xl text-white shadow-2xl shadow-indigo-900/20 relative overflow-hidden group">
                    <div
                        class="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform duration-700">
                        <ArrowDownLeftIcon class="w-32 h-32" />
                    </div>
                    <p class="text-[10px] opacity-70 uppercase font-black tracking-widest mb-2 ">Total Passif
                        (Ressources)</p>
                    <p class="text-3xl font-black tabular-nums">{{ formatMoney(totalPassif) }}</p>
                </div>

                <div :class="totalActif === totalPassif ? 'bg-gradient-to-br from-emerald-500 to-teal-600 shadow-emerald-500/20' : 'bg-gradient-to-br from-rose-500 to-red-600 shadow-rose-500/20'"
                    class="p-8 rounded-xl text-white shadow-2xl relative overflow-hidden group flex items-center justify-between">
                    <div class="relative z-10">
                        <p class="text-[10px] opacity-70 uppercase font-black tracking-widest mb-2 ">Équilibre
                            (Écart de Bilan)</p>
                        <p class="text-3xl font-black tabular-nums">{{ formatMoney(totalActif - totalPassif) }}</p>
                    </div>
                    <div class="p-4 bg-white/20 rounded-xl backdrop-blur-md">
                        <CheckCircleIcon v-if="totalActif === totalPassif" class="w-10 h-10 text-white animate-pulse" />
                        <AlertTriangleIcon v-else class="w-10 h-10 text-white animate-bounce" />
                    </div>
                </div>
            </div>

            <!-- Bilan Detailed View -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-10">

                <!-- ACTIF COLUMN -->
                <div class="space-y-10 animate-fade-in-left">
                    <div class="flex items-center gap-4 mb-2">
                        <div class="w-8 h-8 bg-amani-primary/10 rounded-lg flex items-center justify-center">
                            <span class="text-amani-primary font-black ">I</span>
                        </div>
                        <h2 class="text-xl font-black text-slate-800 dark:text-white uppercase tracking-tighter ">
                            Actif (Emplois)</h2>
                    </div>

                    <!-- Non-Courant -->
                    <div
                        class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800/50 shadow-2xl overflow-hidden group">
                        <div
                            class="px-8 py-5 bg-amani-primary/5 border-b border-amani-primary/10 flex justify-between items-center">
                            <span class="font-black text-amani-primary uppercase text-[10px] tracking-widest ">Actif
                                Immobilisé (Long Terme)</span>
                            <LayersIcon class="w-4 h-4 text-amani-primary/30" />
                        </div>
                        <div class="p-4">
                            <div v-for="(val, label) in actifData.nonCourant" :key="label"
                                class="flex justify-between items-center px-6 py-4 rounded-xl hover:bg-amani-primary/[0.03] transition-all border-b border-slate-50 dark:border-gray-800 last:border-0 group/row">
                                <span
                                    class="text-sm font-bold text-slate-600 dark:text-slate-300 uppercase  tracking-tight">{{
                                        label }}</span>
                                <span
                                    class="text-sm font-black text-slate-900 dark:text-white tabular-nums group-hover/row:scale-105 transition-transform">{{
                                        formatMoney(val) }}</span>
                            </div>
                        </div>
                    </div>

                    <!-- Courant -->
                    <div
                        class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800/50 shadow-2xl overflow-hidden group">
                        <div
                            class="px-8 py-5 bg-emerald-500/5 border-b border-emerald-500/10 flex justify-between items-center">
                            <span class="font-black text-emerald-600 uppercase text-[10px] tracking-widest ">Actif
                                Circulant (Court Terme)</span>
                            <TrendingUpIcon class="w-4 h-4 text-emerald-500/30" />
                        </div>

                        <div class="p-6 space-y-8">
                            <!-- Stocks -->
                            <div>
                                <p
                                    class="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-4 ml-4  flex items-center gap-2">
                                <div class="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                                Stocks & En-cours
                                </p>
                                <div class="space-y-1 pl-4 border-l-2 border-emerald-500/20">
                                    <div v-for="(val, label) in actifData.courant.stocks" :key="label"
                                        class="flex justify-between items-center px-4 py-2 hover:bg-emerald-500/[0.02] rounded-xl transition-all">
                                        <span class="text-xs font-bold text-slate-500 dark:text-slate-400">{{ label
                                            }}</span>
                                        <span
                                            class="text-xs font-black text-slate-700 dark:text-slate-200 tabular-nums">{{
                                                formatMoney(val) }}</span>
                                    </div>
                                </div>
                            </div>

                            <!-- Créances -->
                            <div>
                                <p
                                    class="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-4 ml-4  flex items-center gap-2">
                                <div class="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                                Droits & Créances
                                </p>
                                <div class="space-y-1 pl-4 border-l-2 border-blue-500/20">
                                    <div v-for="(val, label) in actifData.courant.creances" :key="label"
                                        class="flex justify-between items-center px-4 py-2 hover:bg-blue-500/[0.02] rounded-xl transition-all">
                                        <span class="text-xs font-bold text-slate-500 dark:text-slate-400">{{ label
                                            }}</span>
                                        <span
                                            class="text-xs font-black text-slate-700 dark:text-slate-200 tabular-nums">{{
                                                formatMoney(val) }}</span>
                                    </div>
                                </div>
                            </div>

                            <!-- Trésorerie -->
                            <div
                                class="bg-gradient-to-br from-emerald-500/10 to-teal-500/5 p-6 rounded-xl border border-emerald-500/20 shadow-inner">
                                <p
                                    class="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-4  text-center">
                                    Trésorerie & Disponibilités</p>
                                <div class="space-y-3">
                                    <div v-for="(val, label) in actifData.courant.tresorerie" :key="label"
                                        class="flex justify-between items-center font-black text-emerald-700 dark:text-emerald-400 text-sm">
                                        <span class="">{{ label }}</span>
                                        <span
                                            class="tabular-nums text-lg underline decoration-emerald-500/20 underline-offset-8">{{
                                                formatMoney(val) }}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- PASSIF COLUMN -->
                <div class="space-y-10 animate-fade-in-right">
                    <div class="flex items-center gap-4 mb-2">
                        <div class="w-8 h-8 bg-amani-accent/10 rounded-lg flex items-center justify-center">
                            <span class="text-amani-accent font-black ">II</span>
                        </div>
                        <h2 class="text-xl font-black text-slate-800 dark:text-white uppercase tracking-tighter ">
                            Passif (Ressources)</h2>
                    </div>

                    <!-- Capitaux -->
                    <div
                        class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800/50 shadow-2xl overflow-hidden group">
                        <div
                            class="px-8 py-5 bg-amani-accent/5 border-b border-amani-accent/10 flex justify-between items-center">
                            <span class="font-black text-amani-accent uppercase text-[10px] tracking-widest ">Capitaux
                                Propres (Equity)</span>
                            <ShieldCheckIcon class="w-4 h-4 text-amani-accent/30" />
                        </div>
                        <div class="p-4">
                            <div v-for="(val, label) in passifData.capitaux" :key="label"
                                class="flex justify-between items-center px-6 py-4 rounded-xl hover:bg-amani-accent/[0.03] transition-all border-b border-slate-50 dark:border-gray-800 last:border-0 group/row">
                                <span
                                    class="text-sm font-bold text-slate-600 dark:text-slate-300 uppercase  tracking-tight">{{
                                        label }}</span>
                                <span
                                    class="text-sm font-black text-slate-900 dark:text-white tabular-nums group-hover/row:scale-105 transition-transform">{{
                                        formatMoney(val) }}</span>
                            </div>
                        </div>
                    </div>

                    <!-- Dettes -->
                    <div
                        class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800/50 shadow-2xl overflow-hidden group">
                        <div
                            class="px-8 py-5 bg-rose-500/5 border-b border-rose-500/10 flex justify-between items-center">
                            <span class="font-black text-rose-600 uppercase text-[10px] tracking-widest ">Engagements
                                & Dettes</span>
                            <ArrowDownLeftIcon class="w-4 h-4 text-rose-500/30" />
                        </div>

                        <div class="p-8 space-y-8">
                            <!-- Financières -->
                            <div>
                                <p
                                    class="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-4 ml-4  flex items-center gap-2">
                                <div class="w-1.5 h-1.5 rounded-full bg-rose-500"></div>
                                Dettes Financières (LT/MT)
                                </p>
                                <div class="space-y-1 pl-4 border-l-2 border-rose-500/20">
                                    <div v-for="(val, label) in passifData.dettes.financieres" :key="label"
                                        class="flex justify-between items-center px-4 py-2 hover:bg-rose-500/[0.02] rounded-xl transition-all">
                                        <span class="text-xs font-bold text-slate-500 dark:text-slate-400">{{ label
                                            }}</span>
                                        <span
                                            class="text-xs font-black text-slate-700 dark:text-slate-200 tabular-nums">{{
                                                formatMoney(val) }}</span>
                                    </div>
                                </div>
                            </div>

                            <!-- Exploitation -->
                            <div>
                                <p
                                    class="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-4 ml-4  flex items-center gap-2">
                                <div class="w-1.5 h-1.5 rounded-full bg-orange-500"></div>
                                Dettes d'Exploitation (CT)
                                </p>
                                <div class="space-y-1 pl-4 border-l-2 border-orange-500/20">
                                    <div v-for="(val, label) in passifData.dettes.exploitation" :key="label"
                                        class="flex justify-between items-center px-4 py-2 hover:bg-orange-500/[0.02] rounded-xl transition-all text-xs">
                                        <span class="text-slate-500 dark:text-slate-400 font-bold ">{{ label
                                            }}</span>
                                        <span class="font-black text-slate-700 dark:text-slate-200 tabular-nums">{{
                                            formatMoney(val) }}</span>
                                    </div>
                                </div>
                            </div>

                            <!-- Autres -->
                            <div
                                class="bg-slate-900 p-6 rounded-xl shadow-xl border border-white/5 group-hover:border-white/10 transition-colors">
                                <div v-for="(val, label) in passifData.dettes.autres" :key="label"
                                    class="flex justify-between items-center py-2 text-xs  text-slate-400 font-bold border-b border-white/5 last:border-0">
                                    <span>{{ label }}</span>
                                    <span class="text-white tabular-nums">{{ formatMoney(val) }}</span>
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
import { computed } from 'vue';
import AdminLayout from '@/components/layout/AdminLayout.vue';
import {
    ScaleIcon, CalendarIcon, FileTextIcon,
    ArrowUpRightIcon, ArrowDownLeftIcon, CheckCircleIcon,
    AlertTriangleIcon, LayersIcon, TrendingUpIcon,
    ShieldCheckIcon
} from 'lucide-vue-next';

// DONNÉES STRUCTURÉES SELON TON TABLEAU
const actifData = {
    nonCourant: {
        "Immobilier Incorporel": 50000,
        "Immobilier Corporel": 120000,
        "Immobilier Financier": 15000
    },
    courant: {
        stocks: {
            "Marchandises / Produit fini": 25000,
            "Marchandises en transit": 10000,
            "Matière première": 8000,
            "Produits en cours": 5000
        },
        creances: {
            "Créances Clients": 35000,
            "TVA à récupérer": 4500,
            "Avances au personnel": 1200,
            "Créances sur l'État": 2300,
            "Charges constatées d'avance": 1500
        },
        tresorerie: {
            "Banque": 45000,
            "Caisse": 5000,
            "Mobile Money": 12500
        }
    }
};

const passifData = {
    capitaux: {
        "Capital Social": 200000,
        "Réserves": 35000,
        "Résultat de l'exercice": 15000,
        "Subventions": 5000
    },
    dettes: {
        financieres: {
            "Emprunts bancaires": 45000,
            "Emprunts obligations": 0,
            "Autre emprunts": 5000
        },
        exploitation: {
            "Fournisseurs": 22000,
            "Dettes fiscales et sociales": 8500,
            "Avances reçues": 2500,
            "Dettes sur immobilisations": 1500
        },
        autres: {
            "Comptes courants créditeurs": 2000,
            "Provisions pour risques": 3000
        }
    }
};

// CALCULS DES TOTAUX
const totalActif = computed(() => {
    const nc = Object.values(actifData.nonCourant).reduce((a, b) => a + b, 0);
    const s = Object.values(actifData.courant.stocks).reduce((a, b) => a + b, 0);
    const c = Object.values(actifData.courant.creances).reduce((a, b) => a + b, 0);
    const t = Object.values(actifData.courant.tresorerie).reduce((a, b) => a + b, 0);
    return nc + s + c + t;
});

const totalPassif = computed(() => {
    const cap = Object.values(passifData.capitaux).reduce((a, b) => a + b, 0);
    const df = Object.values(passifData.dettes.financieres).reduce((a, b) => a + b, 0);
    const de = Object.values(passifData.dettes.exploitation).reduce((a, b) => a + b, 0);
    const da = Object.values(passifData.dettes.autres).reduce((a, b) => a + b, 0);
    return cap + df + de + da;
});

const formatMoney = (val) => {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'USD' }).format(val);
};
</script>
