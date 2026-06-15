<template>
    <AdminLayout>
        <div class="p-6 bg-slate-50/50 dark:bg-gray-950/50 min-h-screen backdrop-blur-sm pb-20">

            <!-- Header Section -->
            <div class="mb-10 flex flex-col md:flex-row justify-between items-end gap-8 animate-fade-in">
                <div class="relative">
                    <div
                        class="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-amani-primary to-amani-accent rounded-full hidden md:block">
                    </div>
                    <h1 class="text-3xl font-black text-slate-800 dark:text-white uppercase tracking-tighter ">
                        Journaux <span class="text-amani-primary">Comptables</span>
                    </h1>
                    <p
                        class="text-[11px] text-slate-500 font-black uppercase tracking-[0.2em] mt-1 ml-1 flex items-center gap-2">
                        <FolderOpenIcon class="w-3 h-3 text-amani-primary" />
                        Archivage & Saisie des écritures périodiques
                    </p>
                </div>

                <div class="flex gap-4 animate-fade-in-right">
                    <button v-if="selectedJournal.type === 'cash'" @click="showClotureModal = true"
                        class="group px-6 py-4 bg-amber-500 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-amber-500/20 hover:bg-slate-900 transition-all duration-300 active:scale-95 flex items-center gap-3 ">
                        <LockIcon class="w-4 h-4 transition-transform group-hover:rotate-12" />
                        <span>Clôturer la Caisse</span>
                    </button>
                    <button @click="openSaisieModal"
                        class="group px-8 py-4 bg-amani-primary text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-amani-primary/20 hover:bg-slate-900 transition-all duration-300 active:scale-95 flex items-center gap-3 ">
                        <PlusIcon class="w-4 h-4 transition-transform group-hover:rotate-90" />
                        <span>Nouvelle Écriture</span>
                    </button>
                </div>
            </div>

            <div class="flex flex-col lg:flex-row gap-10 animate-fade-in">
                <!-- Sidebar: Mes Journaux -->
                <div class="w-full lg:w-80 flex-shrink-0">
                    <div
                        class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-[2.5rem] border border-white/20 dark:border-gray-800 shadow-2xl p-8 sticky top-6">
                        <h3
                            class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-8  flex items-center gap-3">
                            <div class="w-2 h-2 rounded-full bg-amani-primary"></div>
                            Registres Disponibles
                        </h3>
                        <div class="space-y-3">
                            <button v-for="j in availableJournals" :key="j.code" @click="selectedJournal = j" :class="[
                                selectedJournal.code === j.code
                                    ? 'bg-slate-900 text-white shadow-2xl shadow-slate-900/20 scale-105'
                                    : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-gray-800'
                            ]"
                                class="w-full flex items-center justify-between p-5 rounded-2xl text-[11px] font-black uppercase tracking-tight transition-all duration-500 group ">
                                <div class="flex items-center gap-4">
                                    <div :class="selectedJournal.code === j.code ? 'text-amani-primary' : 'text-slate-400 group-hover:text-amani-primary'"
                                        class="transition-colors">
                                        <BookIcon class="w-4 h-4" />
                                    </div>
                                    <span>{{ j.name }}</span>
                                </div>
                                <span
                                    :class="selectedJournal.code === j.code ? 'bg-white/10 text-white' : 'bg-slate-100 dark:bg-gray-800 text-slate-400'"
                                    class="px-2 py-1 rounded-lg text-[9px] font-black">{{ j.code }}</span>
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Main Content: Entry Table -->
                <div class="flex-1 space-y-8">
                    <div
                        class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-[2.5rem] border border-white/20 dark:border-gray-800/50 shadow-2xl overflow-hidden relative group">
                        <!-- Dual Table Header -->
                        <div
                            class="px-10 py-6 border-b border-slate-100 dark:border-gray-800 flex justify-between items-center relative overflow-hidden">
                            <div class="absolute left-0 top-0 bottom-0 w-2 bg-amani-primary"></div>
                            <div>
                                <h2
                                    class="text-xl font-black text-slate-800 dark:text-white uppercase  tracking-tighter">
                                    {{ selectedJournal.name }}</h2>
                                <p
                                    class="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1 flex items-center gap-2 ">
                                    <CalendarIcon class="w-3 h-3" />
                                    Période Active : {{ currentMonth }}
                                </p>
                            </div>
                            <div class="flex gap-4">
                                <div class="p-3 bg-slate-50 dark:bg-gray-800 rounded-2xl flex items-center gap-3">
                                    <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest ">Total
                                        Débit</p>
                                    <p class="text-sm font-black text-emerald-500 tabular-nums">6,200.00 $</p>
                                </div>
                                <div class="p-3 bg-slate-50 dark:bg-gray-800 rounded-2xl flex items-center gap-3">
                                    <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest ">Total
                                        Crédit</p>
                                    <p class="text-sm font-black text-rose-500 tabular-nums">3,350.00 $</p>
                                </div>
                            </div>
                        </div>

                        <!-- CASH BOOK TABLE (Special Layout) -->
                        <div v-if="selectedJournal.type === 'cash'" class="overflow-x-auto">
                            <table class="w-full text-left border-collapse">
                                <thead>
                                    <tr
                                        class="bg-slate-50/50 dark:bg-gray-800/50 text-slate-400 font-black uppercase text-[9px] tracking-widest  border-b border-slate-100 dark:border-gray-800">
                                        <th rowspan="2"
                                            class="px-8 py-4 border-r border-slate-100 dark:border-gray-800">Date /
                                            Pièce</th>
                                        <th rowspan="2"
                                            class="px-8 py-4 border-r border-slate-100 dark:border-gray-800">Libellé /
                                            Contrepartie</th>
                                        <th colspan="3"
                                            class="px-4 py-4 border-b border-r border-slate-100 dark:border-gray-800 text-center text-emerald-500">
                                            Flux DÉBIT (Recettes)</th>
                                        <th colspan="3" class="px-4 py-4 border-b text-center text-rose-500">Flux CRÉDIT
                                            (Paiements)</th>
                                    </tr>
                                    <tr
                                        class="bg-white/30 dark:bg-gray-900/30 text-slate-400 font-black uppercase text-[8px] tracking-widest  border-b border-slate-100 dark:border-gray-800">
                                        <th
                                            class="px-4 py-3 border-r border-slate-100 dark:border-gray-800 text-center">
                                            Cash</th>
                                        <th
                                            class="px-4 py-3 border-r border-slate-100 dark:border-gray-800 text-center">
                                            Bank</th>
                                        <th
                                            class="px-4 py-3 border-r border-slate-100 dark:border-gray-800 text-center opacity-50 ">
                                            Disc.</th>
                                        <th
                                            class="px-4 py-3 border-r border-slate-100 dark:border-gray-800 text-center">
                                            Cash</th>
                                        <th
                                            class="px-4 py-3 border-r border-slate-100 dark:border-gray-800 text-center">
                                            Bank</th>
                                        <th class="px-4 py-3 text-center opacity-50 ">Disc.</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-slate-50 dark:divide-gray-800/50">
                                    <tr v-for="row in journalData" :key="row.id"
                                        class="group/row hover:bg-amani-primary/[0.02] transition-colors">
                                        <td class="px-8 py-4 border-r border-slate-50 dark:border-gray-800">
                                            <div class="text-[11px] font-black text-slate-800 dark:text-white">{{
                                                row.date }}</div>
                                            <div
                                                class="text-[9px] text-amani-primary font-black uppercase mt-0.5 tracking-tighter ">
                                                #{{ row.ref }}</div>
                                        </td>
                                        <td class="px-8 py-4 border-r border-slate-50 dark:border-gray-800">
                                            <div
                                                class="text-xs font-black uppercase  tracking-tight text-slate-700 dark:text-slate-200 group-hover/row:text-amani-primary transition-colors">
                                                {{ row.label }}</div>
                                            <div class="text-[9px] text-slate-400 font-black uppercase mt-1">{{
                                                row.account }} - Contrepartie</div>
                                        </td>
                                        <td
                                            class="px-4 py-4 border-r border-slate-50 dark:border-gray-800 text-right bg-emerald-500/[0.02] font-black text-slate-800 dark:text-white tabular-nums text-[11px]">
                                            {{ format(row.debit_cash) }}</td>
                                        <td
                                            class="px-4 py-4 border-r border-slate-50 dark:border-gray-800 text-right bg-emerald-500/[0.02] font-black text-slate-800 dark:text-white tabular-nums text-[11px]">
                                            {{ format(row.debit_bank) }}</td>
                                        <td
                                            class="px-4 py-4 border-r border-slate-50 dark:border-gray-800 text-right bg-emerald-500/[0.01] font-black text-slate-400  tabular-nums text-[10px]">
                                            {{ format(row.debit_disc) }}</td>
                                        <td
                                            class="px-4 py-4 border-r border-slate-50 dark:border-gray-800 text-right bg-rose-500/[0.02] font-black text-slate-800 dark:text-white tabular-nums text-[11px]">
                                            {{ format(row.credit_cash) }}</td>
                                        <td
                                            class="px-4 py-4 border-r border-slate-50 dark:border-gray-800 text-right bg-rose-500/[0.02] font-black text-slate-800 dark:text-white tabular-nums text-[11px]">
                                            {{ format(row.credit_bank) }}</td>
                                        <td
                                            class="px-4 py-4 text-right bg-rose-500/[0.01] font-black text-slate-400  tabular-nums text-[10px]">
                                            {{ format(row.credit_disc) }}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <!-- STANDARD JOURNAL TABLE -->
                        <div v-else class="overflow-x-auto">
                            <table class="w-full text-left border-collapse">
                                <thead>
                                    <tr
                                        class="bg-slate-50/50 dark:bg-gray-800/50 text-slate-400 font-black uppercase text-[10px] tracking-widest  border-b border-slate-100 dark:border-gray-800">
                                        <th class="px-10 py-6">Date Opération</th>
                                        <th class="px-10 py-6">Référence Pièce</th>
                                        <th class="px-10 py-6">Compte Tiers (Ref)</th>
                                        <th class="px-10 py-6">Libellé Écriture</th>
                                        <th class="px-10 py-6 text-right">Montant HT</th>
                                        <th class="px-10 py-6 text-right">TVA</th>
                                        <th class="px-10 py-6 text-right">Total TTC</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-slate-50 dark:divide-gray-800/50">
                                    <tr v-for="i in 5" :key="i"
                                        class="group hover:bg-amani-primary/[0.02] transition-all duration-300">
                                        <td class="px-10 py-6">
                                            <span class="text-xs font-black text-slate-400 ">2026-02-{{ i }}</span>
                                        </td>
                                        <td class="px-10 py-6">
                                            <span
                                                class="font-mono font-black text-amani-primary text-xs tracking-tighter">INV-2600{{
                                                i }}</span>
                                        </td>
                                        <td class="px-10 py-6">
                                            <div
                                                class="text-[11px] font-black text-slate-800 dark:text-white uppercase  tracking-tight">
                                                Client Partenaire #{{ i }}</div>
                                            <div
                                                class="text-[9px] text-slate-400 font-black uppercase mt-0.5 tracking-widest">
                                                Compte: 411100</div>
                                        </td>
                                        <td class="px-10 py-6">
                                            <span
                                                class="text-xs font-black text-slate-600 dark:text-slate-300 uppercase  tracking-tight">Vente
                                                de produits finis (Régul.)</span>
                                        </td>
                                        <td
                                            class="px-10 py-6 text-right font-black text-slate-800 dark:text-white tabular-nums text-xs">
                                            1,000.00</td>
                                        <td
                                            class="px-10 py-6 text-right font-black text-slate-400 tabular-nums text-xs">
                                            160.00</td>
                                        <td
                                            class="px-10 py-6 text-right font-black text-amani-primary  tabular-nums text-sm tracking-tighter">
                                            1,160.00 $</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            <!-- MODAL: SAISIE D'ÉCRITURE -->
            <Transition name="fade">
                <div v-if="showSaisieModal"
                    class="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-md">
                    <div
                        class="relative w-full max-w-4xl bg-white dark:bg-gray-900 rounded-[2.5rem] shadow-2xl border border-white/20 dark:border-gray-800 overflow-hidden animate-fade-in-bottom">
                        <div class="p-8 bg-slate-900 flex justify-between items-center relative overflow-hidden">
                            <div class="absolute left-0 top-0 bottom-0 w-2 bg-amani-primary"></div>
                            <div>
                                <h3 class="text-2xl font-black text-white uppercase  tracking-tighter">Nouvelle <span
                                        class="text-amani-primary">Écriture</span></h3>
                                <p
                                    class="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1 flex items-center gap-3">
                                    {{ selectedJournal.name }}
                                <div class="w-1.5 h-1.5 rounded-full bg-amani-primary"></div>
                                Ref: <span class="text-amani-primary font-mono">{{ newEntry.ref }}</span>
                                </p>
                            </div>
                            <button @click="showSaisieModal = false"
                                class="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 text-white transition-colors">
                                <XIcon class="w-5 h-5" />
                            </button>
                        </div>

                        <form @submit.prevent="submitEntry" class="p-10 space-y-10">
                            <div class="grid grid-cols-2 gap-10">
                                <div class="space-y-2">
                                    <label
                                        class="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4 block ">Date
                                        d'opération</label>
                                    <div class="relative group">
                                        <CalendarIcon
                                            class="w-4 h-4 absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-amani-primary transition-colors" />
                                        <input v-model="newEntry.date" type="date" required
                                            class="w-full pl-14 pr-6 py-4 rounded-2xl bg-slate-50 dark:bg-gray-800 border-none font-black text-xs uppercase tracking-widest focus:ring-4 focus:ring-amani-primary/10 transition-all outline-none" />
                                    </div>
                                </div>
                                <div class="space-y-2">
                                    <label
                                        class="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4 block ">Libellé
                                        de l'écriture</label>
                                    <div class="relative group">
                                        <FileTextIcon
                                            class="w-4 h-4 absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-amani-primary transition-colors" />
                                        <input v-model="newEntry.label" type="text"
                                            placeholder="Ex: Versement loyer oct." required
                                            class="w-full pl-14 pr-6 py-4 rounded-2xl bg-slate-50 dark:bg-gray-800 border-none font-black text-xs uppercase  focus:ring-4 focus:ring-amani-primary/10 transition-all outline-none" />
                                    </div>
                                </div>
                            </div>

                            <div class="grid grid-cols-2 gap-10">
                                <div class="space-y-2">
                                    <label
                                        class="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4 block ">Compte
                                        Contrepartie (CDC)</label>
                                    <div class="relative group">
                                        <HashIcon
                                            class="w-4 h-4 absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-amani-primary transition-colors" />
                                        <input v-model="newEntry.account" type="text" placeholder="Ex: 701100" required
                                            class="w-full pl-14 pr-6 py-4 rounded-2xl bg-slate-50 dark:bg-gray-800 border-none font-mono font-black text-amani-primary focus:ring-4 focus:ring-amani-primary/10 transition-all outline-none" />
                                    </div>
                                </div>
                                <div v-if="selectedJournal.type === 'cash'" class="space-y-2">
                                    <label
                                        class="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4 block ">Mode
                                        de Trésorerie</label>
                                    <div class="flex p-1.5 bg-slate-50 dark:bg-gray-800 rounded-2xl shadow-inner">
                                        <button type="button" @click="newEntry.target = 'cash'"
                                            :class="newEntry.target === 'cash' ? 'bg-white dark:bg-gray-900 shadow-xl text-amani-primary' : 'text-slate-400'"
                                            class="flex-1 py-3 text-[10px] font-black rounded-xl transition-all uppercase tracking-widest ">CASH</button>
                                        <button type="button" @click="newEntry.target = 'bank'"
                                            :class="newEntry.target === 'bank' ? 'bg-white dark:bg-gray-900 shadow-xl text-amani-primary' : 'text-slate-400'"
                                            class="flex-1 py-3 text-[10px] font-black rounded-xl transition-all uppercase tracking-widest ">BANQUE</button>
                                    </div>
                                </div>
                            </div>

                            <div class="grid grid-cols-3 gap-10">
                                <div class="space-y-2">
                                    <label
                                        class="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4 block ">Montant
                                        Principal</label>
                                    <div class="relative group">
                                        <DollarSignIcon
                                            class="w-4 h-4 absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-amani-primary transition-colors" />
                                        <input v-model.number="newEntry.amount" type="number" step="0.01" required
                                            class="w-full pl-14 pr-6 py-5 rounded-2xl bg-slate-50 dark:bg-gray-800 border-none font-black text-2xl text-amani-primary  tracking-tighter tabular-nums focus:ring-4 focus:ring-amani-primary/10 transition-all outline-none shadow-inner" />
                                    </div>
                                </div>
                                <div v-if="selectedJournal.type === 'cash'" class="space-y-2">
                                    <label
                                        class="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4 block ">Escompte
                                        (Disc.)</label>
                                    <input v-model.number="newEntry.discount" type="number" step="0.01"
                                        class="w-full px-6 py-5 rounded-2xl bg-slate-50 dark:bg-gray-800 border-none font-black text-sm text-slate-400  tabular-nums focus:ring-4 focus:ring-slate-100 dark:focus:ring-gray-700 transition-all outline-none" />
                                </div>
                                <div v-if="selectedJournal.type === 'standard'" class="space-y-2">
                                    <label
                                        class="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4 block ">TVA
                                        (%)</label>
                                    <input v-model.number="newEntry.tax" type="number"
                                        class="w-full px-6 py-5 rounded-2xl bg-slate-50 dark:bg-gray-800 border-none font-black text-sm text-amani-primary  tabular-nums focus:ring-4 focus:ring-amani-primary/10 transition-all outline-none" />
                                </div>
                            </div>

                            <div class="flex gap-6 pt-6">
                                <button type="button" @click="showSaisieModal = false"
                                    class="flex-1 py-5 text-[11px] font-black uppercase tracking-widest text-slate-500 hover:bg-slate-50 dark:hover:bg-gray-800 rounded-[1.5rem] transition-all ">Annuler</button>
                                <button type="submit"
                                    class="flex-[2] py-5 text-[11px] font-black uppercase tracking-[0.2em] text-white bg-amani-primary hover:bg-slate-900 rounded-[1.5rem] shadow-2xl shadow-amani-primary/20 transition-all active:scale-95 ">Valider
                                    l'écriture</button>
                            </div>
                        </form>
                    </div>
                </div>
            </Transition>

            <!-- MODAL: CLÔTURE DE CAISSE -->
            <Transition name="fade">
                <div v-if="showClotureModal"
                    class="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-md">
                    <div
                        class="relative w-full max-w-md bg-white dark:bg-gray-900 rounded-[2.5rem] shadow-2xl border border-white/20 dark:border-gray-800 overflow-hidden animate-fade-in-bottom">
                        <div
                            class="p-8 text-center border-b border-slate-100 dark:border-gray-800 relative overflow-hidden">
                            <div class="absolute -left-10 -top-10 opacity-5">
                                <LockIcon class="w-32 h-32 text-amber-500" />
                            </div>
                            <div
                                class="w-20 h-20 bg-amber-500 rounded-[2rem] flex items-center justify-center text-white text-3xl mx-auto mb-6 shadow-xl shadow-amber-500/20 animate-bounce-slow relative z-10">
                                <ShieldAlertIcon class="w-10 h-10" />
                            </div>
                            <h3
                                class="text-2xl font-black text-slate-800 dark:text-white uppercase  tracking-tighter relative z-10">
                                Inspection de <span class="text-amber-500">Caisse</span></h3>
                            <p
                                class="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1 relative z-10">
                                Comparaison Solde Théorique vs Physique</p>
                        </div>

                        <div class="p-10 space-y-8">
                            <div
                                class="p-6 bg-slate-50 dark:bg-gray-800/50 rounded-2xl border border-slate-100 dark:border-gray-800 shadow-inner">
                                <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 ">Solde
                                    Théorique (Système)</p>
                                <p
                                    class="text-3xl font-black text-slate-800 dark:text-white  tracking-tighter tabular-nums">
                                    {{ format(soldeTheorique) }} $</p>
                            </div>

                            <div class="space-y-3">
                                <label
                                    class="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4 block  text-center">Montant
                                    Physique Compté</label>
                                <input v-model.number="montantPhysique" type="number"
                                    class="w-full px-6 py-6 rounded-3xl bg-white dark:bg-gray-800 border-4 border-amber-100 dark:border-amber-900/30 dark:text-white text-4xl font-black text-center focus:border-amber-500 outline-none transition-all tabular-nums  text-amber-600 shadow-2xl" />
                            </div>

                            <div v-if="montantPhysique > 0" class="p-6 rounded-2xl text-center border animate-fade-in"
                                :class="ecartCaisse === 0 ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' : 'bg-rose-500/10 text-rose-600 border-rose-500/20'">
                                <p class="text-[9px] uppercase font-black tracking-widest  mb-1">Écart de caisse
                                    constaté</p>
                                <p class="text-2xl font-black  tracking-tighter tabular-nums">{{ format(ecartCaisse) }}
                                    $</p>
                                <p v-if="ecartCaisse < 0" class="text-[9px] mt-2 font-bold  opacity-60">Une pénalité de
                                    régularisation sera appliquée.</p>
                            </div>
                        </div>

                        <div class="p-10 bg-slate-50 dark:bg-gray-800/50 flex gap-4">
                            <button @click="showClotureModal = false"
                                class="flex-1 py-5 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:bg-slate-200 rounded-2xl transition-all ">Annuler</button>
                            <button @click="validerCloture"
                                class="flex-[2] py-5 text-[10px] font-black uppercase tracking-[0.2em] text-white bg-amber-500 hover:bg-slate-900 rounded-2xl shadow-2xl shadow-amber-500/20 transition-all active:scale-95 ">Valider
                                la Clôture</button>
                        </div>
                    </div>
                </div>
            </Transition>

        </div>
    </AdminLayout>
</template>

<script setup>
import { ref, computed } from 'vue';
import AdminLayout from '@/components/layout/AdminLayout.vue';
import {
    FolderOpenIcon, BookIcon, CalendarIcon,
    LockIcon, PlusIcon, FileTextIcon,
    XIcon, HashIcon, DollarSignIcon,
    ShieldAlertIcon, ChevronRightIcon
} from 'lucide-vue-next';

// Configuration des journaux selon le CDC
const availableJournals = [
    { code: 'CSH', name: 'Cash Book', type: 'cash' },
    { code: 'SAL', name: 'Sales Book', type: 'standard' },
    { code: 'PUR', name: 'Purchase Book', type: 'standard' },
    { code: 'SRT', name: 'Sales Return', type: 'standard' },
    { code: 'JPR', name: 'Journal Proper', type: 'standard' },
];

const selectedJournal = ref(availableJournals[0]);
const currentMonth = ref("Octobre 2026");

// Data fictive pour le Cash Book
const journalData = ref([
    {
        id: 1, date: '2026-10-01', ref: 'PC001', label: 'Vente Cash (Services)', account: '701100',
        debit_cash: 500, debit_bank: 0, debit_disc: 0,
        credit_cash: 0, credit_bank: 0, credit_disc: 0
    },
    {
        id: 2, date: '2026-10-02', ref: 'BQ122', label: 'Virement Client Beta', account: '411100',
        debit_cash: 0, debit_bank: 1200, debit_disc: 50,
        credit_cash: 0, credit_bank: 0, credit_disc: 0
    },
    {
        id: 3, date: '2026-10-05', ref: 'CSH02', label: 'Achat Fournitures Bureau', account: '601100',
        debit_cash: 0, debit_bank: 0, debit_disc: 0,
        credit_cash: 250, credit_bank: 0, credit_disc: 0
    },
]);

const format = (v) => v !== 0 ? v.toLocaleString('en-US', { minimumFractionDigits: 2 }) : '-';

const showSaisieModal = ref(false);
const newEntry = ref({
    date: new Date().toISOString().substr(0, 10),
    ref: '',
    label: '',
    account: '',
    amount: 0,
    target: 'cash',
    discount: 0,
    tax: 0
});

const openSaisieModal = () => {
    newEntry.value.ref = `${selectedJournal.value.code}-${Date.now().toString().slice(-4)}`;
    showSaisieModal.value = true;
};

const submitEntry = () => {
    const entry = {
        id: Date.now(),
        date: newEntry.value.date,
        ref: newEntry.value.ref,
        label: newEntry.value.label,
        account: newEntry.value.account,
        debit_cash: selectedJournal.value.type === 'cash' && newEntry.value.target === 'cash' ? newEntry.value.amount : 0,
        debit_bank: selectedJournal.value.type === 'cash' && newEntry.value.target === 'bank' ? newEntry.value.amount : 0,
        debit_disc: newEntry.value.discount,
        credit_cash: 0, credit_bank: 0, credit_disc: 0
    };

    journalData.value.unshift(entry);
    showSaisieModal.value = false;
};

const showClotureModal = ref(false);
const montantPhysique = ref(0);

const soldeTheorique = computed(() => {
    return journalData.value.reduce((acc, row) => {
        return acc + (row.debit_cash - row.credit_cash);
    }, 0);
});

const ecartCaisse = computed(() => (montantPhysique.value || 0) - soldeTheorique.value);

const validerCloture = () => {
    if (ecartCaisse.value !== 0) {
        alert(`Attention : Écart de ${ecartCaisse.value} détecté. Une écriture de régularisation sera générée.`);
    }
    showClotureModal.value = false;
};
</script>

<style scoped>
@keyframes bounce-slow {

    0%,
    100% {
        transform: translateY(0);
    }

    50% {
        transform: translateY(-10px);
    }
}

.animate-bounce-slow {
    animation: bounce-slow 3s infinite ease-in-out;
}
</style>
