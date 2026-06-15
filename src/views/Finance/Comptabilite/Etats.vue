<template>
    <AdminLayout>
        <div class="p-6 bg-slate-50/50 dark:bg-gray-950/50 min-h-screen backdrop-blur-sm pb-20">

            <!-- Header Section -->
            <div class="mb-10 flex flex-col md:flex-row justify-between items-end gap-4 animate-fade-in">
                <div class="relative">
                    <div
                        class="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-amani-primary to-amani-accent rounded-full hidden md:block">
                    </div>
                    <h1 class="text-3xl font-black text-slate-800 dark:text-white uppercase tracking-tighter ">
                        Financial <span class="text-amani-primary">Statements</span>
                    </h1>

                    <!-- Tabs Modernization -->
                    <div
                        class="flex gap-2 mt-6 bg-white/70 dark:bg-gray-900/70 backdrop-blur-md p-1.5 rounded-lg border border-white/20 dark:border-gray-800 shadow-xl w-fit">
                        <button @click="activeTab = 'bilan'" :class="tabClass(activeTab === 'bilan')">
                            Bilan (Balance Sheet)
                        </button>
                        <button @click="activeTab = 'exploitation'" :class="tabClass(activeTab === 'exploitation')">
                            Trading & Operating Account
                        </button>
                    </div>
                </div>

                <div class="flex gap-3 no-print">
                    <button @click="window.print()"
                        class="group px-8 py-4 bg-amani-primary text-white rounded-xl font-black text-[11px] uppercase tracking-[0.2em] shadow-xl shadow-amani-primary/20 hover:bg-amani-primary-hover transition-all duration-300 active:scale-95 flex items-center gap-3">
                        <PrinterIcon class="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
                        <span>Imprimer Rapport Annuel</span>
                    </button>
                </div>
            </div>

            <!-- BILAN (Balance Sheet) VIEW -->
            <div v-if="activeTab === 'bilan'" class="grid grid-cols-1 lg:grid-cols-2 gap-4 animate-fade-in">

                <!-- ACTIF SIDE -->
                <div class="space-y-4">
                    <div class="relative">
                        <div class="absolute inset-0 bg-emerald-500/20 blur-3xl rounded-full opacity-30 -z-10"></div>
                        <h2
                            class="text-center bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 py-4 font-black uppercase tracking-[0.3em] text-xs rounded-xl backdrop-blur-md ">
                            Actif / Assets
                        </h2>
                    </div>

                    <div
                        class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800/50 p-8 shadow-2xl relative group overflow-hidden">
                        <div
                            class="absolute top-0 right-0 p-6 opacity-5 group-hover:scale-110 transition-transform duration-700">
                            <TrendingUpIcon class="w-24 h-24 text-amani-primary" />
                        </div>
                        <h3
                            class="font-black text-amani-primary uppercase text-[10px] tracking-widest mb-6 flex items-center gap-2">
                            <div class="w-2 h-2 rounded-full bg-amani-primary"></div>
                            Actif Immobilisé (Fixed Assets)
                        </h3>
                        <div class="space-y-1">
                            <div v-for="item in ['Immobilier incorporel', 'Immobilier corporel', 'Immobilier financier']"
                                :key="item"
                                class="flex justify-between items-center group/row hover:bg-slate-50 dark:hover:bg-gray-800/50 p-3 rounded-xl transition-all border-b border-slate-50 dark:border-gray-800 last:border-0">
                                <span class="text-sm font-bold text-slate-600 dark:text-slate-300">{{ item }}</span>
                                <span class="font-black text-slate-800 dark:text-white tabular-nums">{{
                                    format(Math.random() * 100000) }} $</span>
                            </div>
                        </div>
                    </div>

                    <div
                        class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800/50 p-8 shadow-2xl relative group overflow-hidden">
                        <h3
                            class="font-black text-emerald-500 uppercase text-[10px] tracking-widest mb-6 flex items-center gap-2">
                            <div class="w-2 h-2 rounded-full bg-emerald-500"></div>
                            Actif Circulant (Current Assets)
                        </h3>

                        <div class="mb-6">
                            <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3 ml-2 ">
                                Gestion des Stocks</p>
                            <div class="space-y-1 pl-4 border-l-2 border-emerald-500/20">
                                <div v-for="s in ['Marchandises/Produit fini', 'Matière première', 'Produit en cours']"
                                    :key="s" class="flex justify-between items-center py-2 text-sm">
                                    <span class="text-slate-500 font-medium">{{ s }}</span>
                                    <span class="font-black text-slate-700 dark:text-slate-300 tabular-nums">{{
                                        format(Math.random() * 50000) }} $</span>
                                </div>
                            </div>
                        </div>

                        <div class="space-y-1 mt-6">
                            <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3 ml-2 ">
                                Trésorerie & Créances</p>
                            <div v-for="c in ['Créances clients', 'TVA à récupérer', 'Banque', 'Caisse', 'Mobile Money']"
                                :key="c"
                                class="flex justify-between items-center p-3 rounded-xl hover:bg-emerald-500/[0.03] transition-all border-b border-slate-50 dark:border-gray-800 last:border-0">
                                <span class="text-sm font-bold text-slate-600 dark:text-slate-300">{{ c }}</span>
                                <span class="font-black text-slate-800 dark:text-white tabular-nums">{{
                                    format(Math.random() * 20000) }} $</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- PASSIF SIDE -->
                <div class="space-y-4">
                    <div class="relative">
                        <div class="absolute inset-0 bg-rose-500/20 blur-3xl rounded-full opacity-30 -z-10"></div>
                        <h2
                            class="text-center bg-rose-500/10 text-rose-600 border border-rose-500/20 py-4 font-black uppercase tracking-[0.3em] text-xs rounded-xl backdrop-blur-md ">
                            Passif / Liabilities
                        </h2>
                    </div>

                    <div
                        class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800/50 p-8 shadow-2xl relative group overflow-hidden">
                        <h3
                            class="font-black text-amani-accent uppercase text-[10px] tracking-widest mb-6 flex items-center gap-2">
                            <div class="w-2 h-2 rounded-full bg-amani-accent"></div>
                            Capitaux Propres (Equity)
                        </h3>
                        <div class="space-y-1">
                            <div v-for="item in ['Capital social', 'Reserves', 'Résultat de l\'exercice']" :key="item"
                                class="flex justify-between items-center p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-gray-800/50 transition-all border-b border-slate-50 dark:border-gray-800 last:border-0">
                                <span class="text-sm font-bold text-slate-600 dark:text-slate-300">{{ item }}</span>
                                <span class="font-black text-slate-800 dark:text-white tabular-nums">{{
                                    format(Math.random() * 80000) }} $</span>
                            </div>
                        </div>
                    </div>

                    <div
                        class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800/50 p-8 shadow-2xl relative group overflow-hidden">
                        <h3
                            class="font-black text-rose-500 uppercase text-[10px] tracking-widest mb-6 flex items-center gap-2">
                            <div class="w-2 h-2 rounded-full bg-rose-500"></div>
                            Dettes (Liabilities)
                        </h3>
                        <div class="space-y-8">
                            <div>
                                <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3 ml-2 ">
                                    Dettes Financières</p>
                                <div
                                    class="flex justify-between items-center p-3 bg-rose-500/[0.03] rounded-xl border border-rose-500/10">
                                    <span class="text-sm font-bold text-slate-600 dark:text-slate-300">Emprunts
                                        Bancaires (LT)</span>
                                    <span class="font-black text-rose-600 tabular-nums">{{ format(45000) }} $</span>
                                </div>
                            </div>
                            <div>
                                <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3 ml-2 ">
                                    Dettes d'Exploitation (CT)</p>
                                <div class="space-y-1">
                                    <div v-for="d in ['Dette fournisseur', 'Dettes fiscales et sociales', 'Avances reçues']"
                                        :key="d"
                                        class="flex justify-between items-center p-3 rounded-xl hover:bg-rose-500/[0.03] transition-all border-b border-slate-50 dark:border-gray-800 last:border-0">
                                        <span class="text-sm font-bold text-slate-600 dark:text-slate-300">{{ d
                                        }}</span>
                                        <span class="font-black text-slate-800 dark:text-white tabular-nums">{{
                                            format(12000) }} $</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- TRADING & OPERATING VIEW -->
            <div v-else class="space-y-12 animate-fade-in">

                <!-- 1. TRADING ACCOUNT -->
                <section
                    class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800/50 overflow-hidden shadow-2xl relative">
                    <div
                        class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amani-primary via-amani-accent to-amani-primary opacity-30">
                    </div>
                    <div class="px-10 py-6 bg-slate-900 flex justify-between items-center">
                        <div class="flex items-center gap-4">
                            <div class="p-2.5 bg-amani-primary rounded-xl shadow-lg shadow-amani-primary/20">
                                <ShoppingCartIcon class="w-5 h-5 text-white" />
                            </div>
                            <h2 class="text-xl font-black text-white uppercase  tracking-tighter">1. Trading
                                Account (Compte de Commerce)</h2>
                        </div>
                        <span
                            class="px-3 py-1 bg-amani-primary/20 text-amani-primary-hover border border-amani-primary/30 text-[10px] font-black rounded-lg uppercase tracking-widest">Gross
                            Profit Analysis</span>
                    </div>
                    <div class="overflow-x-auto">
                        <table class="w-full text-xs">
                            <thead
                                class="bg-slate-50/50 dark:bg-gray-800 text-slate-400 font-black uppercase text-[10px] tracking-widest">
                                <tr>
                                    <th rowspan="2"
                                        class="p-6 text-left border-r border-slate-100 dark:border-gray-800">Particulars
                                        (Dr / Cr)</th>
                                    <th colspan="3"
                                        class="p-3 border-b border-r border-slate-100 dark:border-gray-800 text-center bg-amani-primary/[0.02]">
                                        Année 1 (USD)</th>
                                    <th colspan="3" class="p-3 border-b text-center bg-amani-accent/[0.02]">Année 2
                                        (USD)</th>
                                </tr>
                                <tr class="bg-slate-100/50 dark:bg-gray-800/50">
                                    <th class="p-3 border-r border-slate-100 dark:border-gray-800">Prévision</th>
                                    <th class="p-3 border-r border-slate-100 dark:border-gray-800">Exercice</th>
                                    <th
                                        class="p-3 border-r border-slate-100 dark:border-gray-800 text-amani-primary font-black">
                                        Écart</th>
                                    <th class="p-3 border-r border-slate-100 dark:border-gray-800">Prévision</th>
                                    <th class="p-3 border-r border-slate-100 dark:border-gray-800">Exercice</th>
                                    <th class="p-3 text-amani-accent font-black">Écart</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-slate-100 dark:divide-gray-800/50">
                                <tr v-for="row in tradingRows" :key="row.label"
                                    :class="row.isTotal ? 'bg-amani-primary/[0.03] dark:bg-amani-primary/[0.05] font-black text-sm' : 'hover:bg-slate-50 transition-colors'">
                                    <td
                                        class="p-6 border-r border-slate-100 dark:border-gray-800 font-bold uppercase  tracking-tight">
                                        {{ row.label }}</td>
                                    <td
                                        class="p-6 text-right border-r border-slate-100 dark:border-gray-800 tabular-nums">
                                        {{ format(row.y1p) }}</td>
                                    <td
                                        class="p-6 text-right border-r border-slate-100 dark:border-gray-800 tabular-nums font-black">
                                        {{ format(row.y1e) }}</td>
                                    <td class="p-6 text-right border-r border-slate-100 dark:border-gray-800 font-black tabular-nums"
                                        :class="row.y1e - row.y1p >= 0 ? 'text-emerald-500' : 'text-rose-500'">
                                        {{ format(row.y1e - row.y1p) }}
                                    </td>
                                    <td
                                        class="p-6 text-right border-r border-slate-100 dark:border-gray-800 tabular-nums">
                                        {{ format(row.y2p) }}</td>
                                    <td
                                        class="p-6 text-right border-r border-slate-100 dark:border-gray-800 tabular-nums font-black">
                                        {{ format(row.y2e) }}</td>
                                    <td class="p-6 text-right font-black tabular-nums"
                                        :class="row.y2e - row.y2p >= 0 ? 'text-emerald-500' : 'text-rose-500'">
                                        {{ format(row.y2e - row.y2p) }}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                <!-- 2. OPERATING ACCOUNT -->
                <section
                    class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800/50 overflow-hidden shadow-2xl">
                    <div class="px-10 py-6 bg-amani-primary text-white flex items-center gap-4">
                        <div class="p-2.5 bg-white/20 rounded-xl">
                            <ActivityIcon class="w-5 h-5 text-white" />
                        </div>
                        <h2 class="text-xl font-black uppercase  tracking-tighter">2. Compte d'Exploitation
                            (Operating Account)</h2>
                    </div>
                    <div class="overflow-x-auto">
                        <table class="w-full text-xs">
                            <tbody class="divide-y divide-slate-100 dark:divide-gray-800/50">
                                <tr v-for="row in exploitationRows" :key="row.label"
                                    :class="row.isResult ? 'bg-amani-primary/[0.05] dark:bg-amani-primary/[0.1] font-black text-sm text-amani-primary' : 'hover:bg-slate-50 transition-colors'">
                                    <td class="p-6 w-1/4 font-black uppercase tracking-tight">{{ row.label }}</td>
                                    <td
                                        class="p-6 text-right border-x border-slate-100 dark:border-gray-800  text-slate-400 tabular-nums font-bold">
                                        Y1: {{ format(row.y1) }}</td>
                                    <td
                                        class="p-6 text-right border-r border-slate-100 dark:border-gray-800 font-black tabular-nums">
                                        Y2 Exercice: {{ format(row.y2) }}</td>
                                    <td class="p-6 text-right bg-slate-50/50 dark:bg-gray-800/50 w-64">
                                        <div class="flex items-center justify-end gap-3">
                                            <div class="text-right">
                                                <p
                                                    class="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-0.5">
                                                    Progression</p>
                                                <div class="flex items-center gap-2 justify-end">
                                                    <TrendingUpIcon v-if="row.y2 > row.y1"
                                                        class="w-4 h-4 text-emerald-500" />
                                                    <TrendingDownIcon v-else class="w-4 h-4 text-rose-500" />
                                                    <span
                                                        :class="row.y2 > row.y1 ? 'text-emerald-500' : 'text-rose-500'"
                                                        class="font-black text-lg">
                                                        {{ (((row.y2 - row.y1) / row.y1) * 100).toFixed(1) }}%
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                <!-- 3. RESULTAT FINANCIER -->
                <section
                    class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800/50 overflow-hidden shadow-2xl group">
                    <div class="px-10 py-6 bg-amani-accent text-white flex justify-between items-center">
                        <div class="flex items-center gap-4">
                            <div class="p-2.5 bg-white/20 rounded-xl">
                                <DollarSignIcon class="w-5 h-5 text-white" />
                            </div>
                            <h2 class="text-xl font-black uppercase  tracking-tighter">3. Résultat Financier</h2>
                        </div>
                        <span class="text-[10px] font-black uppercase tracking-widest opacity-80">Analyse des Intérêts
                            et Placements</span>
                    </div>
                    <div
                        class="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-100 dark:divide-gray-800">
                        <div class="p-10 relative overflow-hidden">
                            <div class="absolute -bottom-10 -left-10 w-32 h-32 bg-rose-500/5 rounded-full blur-3xl">
                            </div>
                            <h4
                                class="text-[10px] font-black text-rose-500 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                                <div class="w-2 h-2 rounded-full bg-rose-500"></div>
                                Débit (Dr) - Charges Financières
                            </h4>
                            <div
                                class="flex justify-between items-center group/row p-4 rounded-xl hover:bg-rose-500/[0.03] transition-all border border-transparent hover:border-rose-500/10">
                                <span class="font-bold text-slate-600 dark:text-slate-300">Intérêts bancaires / Frais de
                                    tenue</span>
                                <span class="text-xl font-black text-rose-600 tabular-nums">{{ format(4500) }} $</span>
                            </div>
                        </div>
                        <div class="p-10 relative overflow-hidden">
                            <div class="absolute -bottom-10 -right-10 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl">
                            </div>
                            <h4
                                class="text-[10px] font-black text-emerald-500 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                                <div class="w-2 h-2 rounded-full bg-emerald-500"></div>
                                Crédit (Cr) - Produits Financiers
                            </h4>
                            <div
                                class="flex justify-between items-center group/row p-4 rounded-xl hover:bg-emerald-500/[0.03] transition-all border border-transparent hover:border-emerald-500/10">
                                <span class="font-bold text-slate-600 dark:text-slate-300">Revenus de placement /
                                    Escomptes reçus</span>
                                <span class="text-xl font-black text-emerald-600 tabular-nums">{{ format(1200) }}
                                    $</span>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- 4. ETAT DES SALAIRES -->
                <section
                    class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800/50 overflow-hidden shadow-2xl relative">
                    <div class="px-10 py-6 bg-blue-600 text-white flex items-center gap-4">
                        <div class="p-2.5 bg-white/20 rounded-xl">
                            <UsersIcon class="w-5 h-5 text-white" />
                        </div>
                        <h2 class="text-xl font-black uppercase  tracking-tighter">4. État des Salaires & Charges
                        </h2>
                    </div>
                    <div class="overflow-x-auto">
                        <table class="w-full text-xs">
                            <thead
                                class="bg-slate-50/50 dark:bg-gray-800 text-slate-400 font-black uppercase text-[10px] tracking-widest border-b border-slate-100 dark:border-gray-800">
                                <tr>
                                    <th class="px-8 py-6 text-left">Nom de l'Agent / Matricule</th>
                                    <th class="px-8 py-6 text-right">Salaire Mensuel</th>
                                    <th class="px-8 py-6 text-right">Masse Salariale Annuelle</th>
                                    <th class="px-8 py-6 text-right text-emerald-500">Liquidations (Total Payé)</th>
                                    <th class="px-8 py-6 text-right text-rose-500">Reliquat (Reste à Payer)</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-slate-100 dark:divide-gray-800/50">
                                <tr v-for="agent in payrollData" :key="agent.name"
                                    class="hover:bg-blue-500/[0.02] transition-colors group cursor-default">
                                    <td class="px-8 py-5">
                                        <div
                                            class="font-black text-slate-800 dark:text-white uppercase tracking-tight group-hover:text-blue-600 transition-colors ">
                                            {{ agent.name }}</div>
                                        <div
                                            class="text-[9px] text-slate-400 font-black uppercase tracking-widest mt-1">
                                            Personnel Permanent</div>
                                    </td>
                                    <td class="px-8 py-5 text-right font-bold tabular-nums text-slate-500">{{
                                        format(agent.monthly) }} $</td>
                                    <td
                                        class="px-8 py-5 text-right font-black tabular-nums text-slate-800 dark:text-slate-200">
                                        {{ format(agent.totalDue) }} $</td>
                                    <td
                                        class="px-8 py-5 text-right font-black tabular-nums text-emerald-500 bg-emerald-500/[0.02]">
                                        {{ format(agent.totalPaid) }} $</td>
                                    <td
                                        class="px-8 py-5 text-right font-black tabular-nums text-rose-500 bg-rose-500/[0.02] text-sm">
                                        {{ format(agent.totalDue - agent.totalPaid) }} $
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                <!-- 5. IMMOBILISATIONS -->
                <section
                    class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800/50 overflow-hidden shadow-2xl relative">
                    <div class="px-10 py-6 bg-slate-800 text-white flex items-center gap-4">
                        <div class="p-2.5 bg-white/20 rounded-xl">
                            <LayersIcon class="w-5 h-5 text-white" />
                        </div>
                        <h2 class="text-xl font-black uppercase  tracking-tighter">5. Immobilisations &
                            Amortissements</h2>
                    </div>
                    <div class="overflow-x-auto">
                        <table class="w-full text-xs">
                            <thead
                                class="bg-slate-50/50 dark:bg-gray-800 text-slate-400 font-black uppercase text-[10px] tracking-widest border-b border-slate-100 dark:border-gray-800">
                                <tr>
                                    <th class="px-8 py-6 text-left">Immobilier (Item)</th>
                                    <th class="px-8 py-6 text-right">Valeur d'Acquisition</th>
                                    <th class="px-8 py-6 text-right">Investissement (Nouveau)</th>
                                    <th class="px-8 py-6 text-right">Amort. Cumulés</th>
                                    <th class="px-8 py-6 text-right bg-amani-primary/5 text-amani-primary">Valeur Nette
                                        (VNC)</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-slate-100 dark:divide-gray-800/50">
                                <tr v-for="immo in assetsData" :key="immo.name"
                                    class="hover:bg-slate-50 transition-colors group cursor-default">
                                    <td
                                        class="px-8 py-5 font-black text-slate-800 dark:text-white uppercase tracking-tight ">
                                        {{ immo.name }}</td>
                                    <td class="px-8 py-5 text-right font-bold tabular-nums text-slate-500">{{
                                        format(immo.initial) }} $</td>
                                    <td class="px-8 py-5 text-right font-black tabular-nums text-emerald-500">+ {{
                                        format(immo.newInvest) }} $</td>
                                    <td class="px-8 py-5 text-right font-black tabular-nums text-rose-500">- {{
                                        format(immo.amort) }} $</td>
                                    <td
                                        class="px-8 py-5 text-right font-black tabular-nums bg-amani-primary/[0.02] text-sm text-amani-primary">
                                        {{ format(immo.initial + immo.newInvest - immo.amort) }} $
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                <!-- 6. TAXES -->
                <section
                    class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800/50 overflow-hidden shadow-2xl relative">
                    <div class="px-10 py-6 bg-rose-700 text-white flex items-center gap-4">
                        <div class="p-2.5 bg-white/20 rounded-xl">
                            <ShieldAlertIcon class="w-5 h-5 text-white" />
                        </div>
                        <h2 class="text-xl font-black uppercase  tracking-tighter">6. Taxes et Impôts Fiscaux</h2>
                    </div>
                    <div class="overflow-x-auto">
                        <table class="w-full text-xs">
                            <thead
                                class="bg-slate-50/50 dark:bg-gray-800 text-slate-400 font-black uppercase text-[10px] tracking-widest border-b border-slate-100 dark:border-gray-800">
                                <tr>
                                    <th class="px-8 py-6 text-left">Nature de l'Impôt</th>
                                    <th class="px-8 py-6 text-left">Période d'Assujettissement</th>
                                    <th class="px-8 py-6 text-right">Montant d'Assiette</th>
                                    <th class="px-8 py-6 text-right text-rose-500">Taxe à Payer (Tax Due)</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr class="hover:bg-rose-500/[0.02] transition-colors group cursor-default">
                                    <td class="px-8 py-6">
                                        <div
                                            class="font-black text-slate-800 dark:text-white uppercase tracking-tight ">
                                            Impôt sur le Revenu Professionnel (IBP)</div>
                                        <div
                                            class="text-[9px] text-slate-400 font-black uppercase tracking-widest mt-1">
                                            Direction Générale des Impôts (DGI)</div>
                                    </td>
                                    <td class="px-8 py-6  text-slate-500 font-bold">Année Fiscale Clôturée 2024
                                    </td>
                                    <td class="px-8 py-6 text-right font-black tabular-nums text-slate-400">{{
                                        format(82500) }} $</td>
                                    <td
                                        class="px-8 py-6 text-right font-black tabular-nums text-rose-600 bg-rose-500/[0.02] text-xl">
                                        {{ format(28875) }} $
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>
            </div>
        </div>
    </AdminLayout>
</template>

<script setup>
import { ref } from 'vue';
import AdminLayout from '@/components/layout/AdminLayout.vue';
import {
    PrinterIcon, TrendingUpIcon, TrendingDownIcon,
    ShoppingCartIcon, ActivityIcon, DollarSignIcon,
    UsersIcon, LayersIcon, ShieldAlertIcon
} from 'lucide-vue-next';

const activeTab = ref('bilan');

const format = (v) => v ? v.toLocaleString('fr-FR', { minimumFractionDigits: 2 }) : '0,00';

const tabClass = (isActive) => [
    'px-8 py-3 rounded-xl text-[11px] font-black uppercase tracking-[0.2em] transition-all duration-500 ',
    isActive
        ? 'bg-slate-900 text-white shadow-2xl shadow-slate-900/20 scale-105 relative z-10'
        : 'text-slate-400 hover:text-amani-primary hover:bg-slate-50 dark:hover:bg-gray-800'
];

// DONNÉES TRADING ACCOUNT
const tradingRows = ref([
    { label: 'Stock Initial (Dr)', y1p: 10000, y1e: 12000, y2p: 12000, y2e: 11500 },
    { label: 'Achats / Purchases (Dr)', y1p: 50000, y1e: 48000, y2p: 55000, y2e: 60000 },
    { label: 'Ventes / Sales (Cr)', y1p: 120000, y1e: 125000, y2p: 140000, y2e: 138000 },
    { label: 'Stock Final (Cr)', y1p: 12000, y1e: 11500, y2p: 15000, y2e: 16000 },
    { label: 'RÉSULTAT BRUT (Gross Profit)', y1p: 72000, y1e: 76500, y2p: 88000, y2e: 82500, isTotal: true },
]);

// DONNÉES COMPTE D'EXPLOITATION
const exploitationRows = ref([
    { label: 'Résultat Brut', y1: 76500, y2: 82500, isResult: true },
    { label: 'Charges Externes', y1: 15000, y2: 18000 },
    { label: 'VALEUR AJOUTÉE', y1: 61500, y2: 64500, isResult: true },
    { label: 'Salaire & Charges Patronales', y1: 25000, y2: 27000 },
    { label: 'EXCÉDENT BRUT (EBE)', y1: 36500, y2: 37500, isResult: true },
    { label: 'Amortissement & Prévisions', y1: 5000, y2: 5500 },
    { label: 'RÉSULTAT D\'EXPLOITATION', y1: 31500, y2: 32000, isResult: true },
    { label: 'Taxe & Impôt (IBC)', y1: 10000, y2: 11000 },
    { label: 'RÉSULTAT NET', y1: 21500, y2: 21000, isResult: true },
]);

// DONNÉES PAYROLL (EXEMPLE)
const payrollData = ref([
    { name: 'Don Droma', monthly: 1500, totalDue: 18000, totalPaid: 16500 },
    { name: 'Sarah Amani', monthly: 1200, totalDue: 14400, totalPaid: 14400 },
    { name: 'Jean-Paul Musau', monthly: 800, totalDue: 9600, totalPaid: 8000 },
]);

// DONNÉES ASSETS (EXEMPLE)
const assetsData = ref([
    { name: 'Véhicules de Livraison', initial: 45000, newInvest: 0, amort: 12000 },
    { name: 'Matériel Informatique', initial: 12000, newInvest: 3500, amort: 6000 },
    { name: 'Bâtiments Administratifs', initial: 120000, newInvest: 15000, amort: 25000 },
]);
</script>
