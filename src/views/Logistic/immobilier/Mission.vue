<template>
    <div class="space-y-10 animate-in fade-in duration-700 font-inter text-slate-800 dark:text-slate-100 pb-20">

        <!-- HEADER -->
        <div
            class="flex flex-col md:flex-row justify-between items-center gap-6 bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl p-6 rounded-xl border border-white dark:border-slate-800 shadow-2xl relative overflow-hidden">
            <div
                class="absolute top-0 right-0 w-64 h-64 bg-amani-primary/5 rounded-bl-[200px] -mr-32 -mt-32 transition-transform group-hover:scale-110">
            </div>

            <div class="relative z-10">
                <h1 class="text-3xl font-black font-poppins text-amani-primary dark:text-white uppercase tracking-tighter  leading-none">
                    Mission <span class="text-amani-accent">&</span> Routing
                </h1>
                <p
                    class="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-3  flex items-center gap-2">
                    Planification • Tracking GPS • Bilan Opérationnel
                </p>
            </div>

            <div
                class="relative z-10 flex bg-slate-100/50 dark:bg-slate-800/50 p-1.5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-inner">
                <button @click="step = 1"
                    :class="step === 1 ? 'bg-amani-primary text-white shadow-lg scale-105' : 'text-slate-500 hover:text-amani-primary'"
                    class="px-6 py-3 rounded-xl font-black text-[10px] transition-all tracking-widest uppercase  border border-transparent">
                    1. Plan
                </button>
                <button @click="step = 2"
                    :class="step === 2 ? 'bg-amani-accent text-white shadow-lg scale-105' : 'text-slate-500 hover:text-amani-accent'"
                    class="px-6 py-3 rounded-xl font-black text-[10px] transition-all tracking-widest uppercase  border border-transparent">
                    2. Live
                </button>
                <button @click="step = 3"
                    :class="step === 3 ? 'bg-emerald-600 text-white shadow-lg scale-105' : 'text-slate-500 hover:text-emerald-600'"
                    class="px-6 py-3 rounded-xl font-black text-[10px] transition-all tracking-widest uppercase  border border-transparent">
                    3. Bilan
                </button>
                <button @click="step = 4"
                    :class="step === 4 ? 'bg-slate-800 text-white shadow-lg scale-105' : 'text-slate-500 hover:text-slate-800'"
                    class="px-6 py-3 rounded-xl font-black text-[10px] transition-all tracking-widest uppercase  border border-transparent">
                    4. Archives
                </button>
            </div>
        </div>

        <!-- STEP 1: PLANIFICATION -->
        <div v-if="step === 1"
            class="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in slide-in-from-bottom-4 duration-700">
            <div class="lg:col-span-2 space-y-8">
                <!-- IMMOBILIER & ITINERAIRE -->
                <section
                    class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-6 rounded-xl border border-white dark:border-slate-800 shadow-2xl">
                    <h2
                        class="text-[11px] font-black font-poppins text-amani-primary dark:text-blue-400 uppercase mb-8 tracking-[0.4em] flex items-center gap-3 ">
                        <div class="w-8 h-1 bg-amani-accent rounded-xl"></div>
                        Architecture du Trajet
                    </h2>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                        <div class="space-y-6">
                            <div class="space-y-2">
                                <label
                                    class="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2 ">Actif
                                    Immobilier Cible</label>
                                <input list="immos" v-model="activeMission.immobilier"
                                    class="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl px-5 py-4 text-xs font-black uppercase outline-none focus:border-amani-primary transition-all shadow-inner"
                                    placeholder="Ex: CAMION VOLVO FH16..." />
                            </div>
                            <div class="space-y-2">
                                <label
                                    class="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2 ">Détails
                                    de la Cargaison</label>
                                <textarea v-model="activeMission.cargaison" rows="3"
                                    class="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl px-6 py-5 text-sm font-bold  outline-none focus:border-amani-primary transition-all shadow-inner"
                                    placeholder="Inventaire des produits portés..."></textarea>
                            </div>
                        </div>
                        <div id="mapPlan"
                            class="h-60 rounded-xl border-4 border-slate-50 dark:border-slate-800 shadow-inner overflow-hidden relative group">
                            <div
                                class="absolute inset-0 bg-amani-primary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                            </div>
                        </div>
                    </div>

                    <div
                        class="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-slate-50 dark:bg-slate-800/50 rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700 relative">
                        <div class="space-y-4">
                            <div class="flex items-center gap-3">
                                <div class="w-2 h-2 bg-emerald-500 rounded-full"></div>
                                <label
                                    class="text-[10px] font-black text-amani-primary dark:text-emerald-400 uppercase tracking-widest  leading-none">Point
                                    de Départ</label>
                            </div>
                            <input v-model="activeMission.startPlace"
                                class="w-full bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-700 rounded-xl p-4 text-[11px] uppercase font-black  shadow-sm focus:border-amani-primary outline-none"
                                placeholder="Lieu de chargement..." />
                            <input type="datetime-local" v-model="activeMission.startDate"
                                class="w-full bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-700 rounded-xl p-4 text-[11px] font-black shadow-sm" />
                        </div>
                        <div class="space-y-4">
                            <div class="flex items-center gap-3">
                                <div class="w-2 h-2 bg-[#f67043] rounded-full"></div>
                                <label
                                    class="text-[10px] font-black text-amani-primary dark:text-amani-accent uppercase tracking-widest  leading-none">Destination
                                    Finale</label>
                            </div>
                            <input v-model="activeMission.endPlace"
                                class="w-full bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-700 rounded-xl p-4 text-[11px] uppercase font-black  shadow-sm focus:border-amani-primary outline-none"
                                placeholder="Lieu de livraison..." />
                            <input type="datetime-local" v-model="activeMission.endDate"
                                class="w-full bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-700 rounded-xl p-4 text-[11px] font-black shadow-sm" />
                        </div>
                    </div>
                </section>

                <!-- CLAUSES & DELAIS -->
                <section
                    class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-6 rounded-xl border border-white dark:border-slate-800 shadow-2xl">
                    <h2
                        class="text-[11px] font-black font-poppins text-amani-primary dark:text-blue-400 uppercase mb-8 tracking-[0.4em] flex items-center gap-3 ">
                        <div class="w-8 h-1 bg-amani-accent rounded-xl"></div>
                        Clauses & Délais Logistiques
                    </h2>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div class="space-y-6">
                            <div class="space-y-2">
                                <label class="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2 ">
                                    Durée Estimée de la Mission
                                </label>
                                <div class="relative">
                                    <Clock class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                    <input v-model="activeMission.dureeEstimee"
                                        class="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl pl-12 pr-5 py-4 text-xs font-black uppercase outline-none focus:border-amani-primary transition-all shadow-inner"
                                        placeholder="Ex: 48 Heures..." />
                                </div>
                            </div>
                            <div class="space-y-2">
                                <label class="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2 ">
                                    Avis d'Échéance (Date Limite)
                                </label>
                                <div class="relative">
                                    <Calendar class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                    <input type="datetime-local" v-model="activeMission.avisEcheance"
                                        class="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl pl-12 pr-5 py-4 text-xs font-black uppercase outline-none focus:border-amani-primary transition-all shadow-inner" />
                                </div>
                            </div>
                        </div>

                        <div class="space-y-6">
                            <div class="space-y-2">
                                <label class="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2 ">
                                    Indemnités de Dépassement ($)
                                </label>
                                <div class="relative">
                                    <DollarSign class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />
                                    <input type="number" v-model.number="activeMission.indemniteRetard"
                                        class="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl pl-12 pr-5 py-4 text-xs font-black uppercase outline-none focus:border-amani-primary transition-all shadow-inner"
                                        placeholder="0.00" />
                                </div>
                            </div>
                            <div class="space-y-2">
                                <label class="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] ml-2 ">
                                    Pénalités Forfaitaires ($)
                                </label>
                                <div class="relative">
                                    <AlertTriangle class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-500" />
                                    <input type="number" v-model.number="activeMission.penalites"
                                        class="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl pl-12 pr-5 py-4 text-xs font-black uppercase outline-none focus:border-amani-primary transition-all shadow-inner"
                                        placeholder="0.00" />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- CHARGES PREVUES -->
                <section
                    class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-6 rounded-xl border border-white dark:border-slate-800 shadow-2xl">
                    <div class="flex justify-between items-center mb-8">
                        <h2
                            class="text-[11px] font-black font-poppins text-amani-primary dark:text-blue-400 uppercase tracking-[0.4em]  flex items-center gap-3">
                            <div class="w-8 h-1 bg-amani-accent rounded-xl"></div>
                            Audit Financier
                        </h2>
                        <button @click="openChargeModal"
                            class="px-5 py-2.5 bg-slate-100 dark:bg-slate-800 text-[9px] font-black text-slate-500 hover:text-amani-primary dark:hover:text-white rounded-xl border border-slate-200 dark:border-slate-700 transition-all uppercase tracking-widest  group">
                            <Plus class="inline-block w-3 h-3 mr-2 group-hover:rotate-90 transition-transform" />
                            Ajouter manuellement
                        </button>
                    </div>

                    <div v-if="activeMission.services.length === 0"
                        class="py-20 border-4 border-dashed border-slate-50 dark:border-slate-800/50 rounded-xl text-center  text-slate-200 dark:text-slate-800 text-xs font-black uppercase tracking-[0.5em]">
                        <Search class="w-16 h-16 mx-auto mb-4 opacity-10" />
                        Aucun Intrant Budgétisé
                    </div>
                    <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div v-for="(s, i) in activeMission.services" :key="i"
                            class="p-6 bg-white dark:bg-slate-800/50 rounded-xl border-2 border-slate-50 dark:border-slate-800 flex justify-between items-center group hover:border-amani-primary/30 transition-all shadow-sm">
                            <div>
                                <p
                                    class="text-[11px] font-black text-amani-primary dark:text-white uppercase  group-hover:text-amani-accent transition-colors">
                                    {{ s.nom }}</p>
                                <p
                                    class="text-[9px] text-slate-400 dark:text-slate-500 font-black uppercase mt-1 tracking-tighter">
                                    {{ s.qte }} unités • {{ s.pu }} $/unité</p>
                            </div>
                            <div class="text-lg font-black text-amani-primary dark:text-blue-400 tabular-nums">{{ s.qte *
                                s.pu }}$</div>
                        </div>
                    </div>
                </section>
            </div>

            <!-- SIDEBAR SUMMARY -->
            <div class="space-y-8">
                <div
                    class="bg-amani-primary text-white p-6 rounded-xl shadow-[0_40px_100px_-20px_rgba(23,34,82,0.4)] sticky top-6 relative overflow-hidden group">
                    <div
                        class="absolute -right-10 -bottom-10 w-40 h-40 bg-white/5 rounded-full group-hover:scale-150 transition-transform duration-1000">
                    </div>
                    <p class="text-[10px] font-black uppercase opacity-40 tracking-[0.4em] mb-10 text-center ">
                        Estimation Budgetaire</p>

                    <div class="relative z-10 flex flex-col items-center mb-16">
                        <span class="text-7xl font-black  tracking-tighter tabular-nums drop-shadow-2xl">{{
                            totalCharges }}</span>
                        <span
                            class="text-xl font-black text-amani-accent uppercase tracking-[0.3em] mt-2  shadow-sm">Dollars
                            USD</span>
                    </div>

                    <button @click="startMission"
                        class="w-full bg-amani-accent hover:bg-amani-accent/90 py-6 rounded-xl font-black uppercase tracking-[0.4em] text-xs shadow-2xl shadow-amani-accent/30 transition-all active:scale-95 group/btn overflow-hidden relative">
                        <div
                            class="absolute inset-0 bg-white/10 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 -z-10">
                        </div>
                        Démarrer le Dispatch
                    </button>
                    <div class="mt-8 flex items-center justify-center gap-2">
                        <div class="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></div>
                        <span class="text-[8px] font-black uppercase text-white/30 tracking-[0.3em]">Protocol de
                            transport actif</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- STEP 2: TRACKING LIVE -->
        <div v-if="step === 2"
            class="grid grid-cols-1 lg:grid-cols-4 gap-6 animate-in slide-in-from-bottom-4 duration-700">
            <div
                class="lg:col-span-3 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-3 rounded-xl shadow-2xl border border-white dark:border-slate-800 relative overflow-hidden h-[700px]">
                <div id="mapLive" class="w-full h-full rounded-xl shadow-inner"></div>

                <!-- LIVE OVERLAY -->
                <div
                    class="absolute top-6 left-10 z-[1000] p-6 bg-amani-primary shadow-[0_30px_60px_-15px_rgba(23,34,82,0.5)] rounded-xl border border-white/10 flex items-center gap-6 group hover:scale-[1.02] transition-transform">
                    <div
                        class="w-14 h-14 bg-amani-accent text-white rounded-xl flex items-center justify-center shadow-lg relative overflow-hidden">
                        <Satellite class="w-7 h-7 relative z-10 animate-pulse" />
                        <div class="absolute inset-0 bg-white/20 animate-ping"></div>
                    </div>
                    <div>
                        <h4 class="text-[11px] font-black text-white uppercase tracking-[0.2em] mb-1 ">Tracking
                            GPS Flux Continu</h4>
                        <p class="text-[9px] font-black text-amani-accent uppercase tracking-[0.4em] animate-pulse">
                            Position Séquentielle Active...</p>
                    </div>
                </div>
            </div>

            <div class="space-y-8">
                <div
                    class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-6 rounded-xl shadow-2xl border border-white dark:border-slate-800">
                    <h3
                        class="text-[11px] font-black font-poppins text-amani-primary dark:text-blue-400 uppercase tracking-[0.3em] mb-8 ">
                        Audit Temps Réel</h3>
                    <div class="space-y-6">
                        <div
                            class="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-xl border-2 border-white dark:border-slate-800 shadow-sm">
                            <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 ">Unité
                                Opérationnelle</p>
                            <p class="text-[11px] font-black text-amani-primary dark:text-white uppercase  truncate">
                                {{ activeMission.immobilier }}</p>
                        </div>
                        <div
                            class="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-xl border-2 border-white dark:border-slate-800 shadow-sm">
                            <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 ">Flux
                                de Vitesse</p>
                            <p class="text-3xl font-black text-amani-primary dark:text-white  tabular-nums">54 <span
                                    class="text-[10px] uppercase text-slate-400 tracking-widest">km/h</span></p>
                        </div>
                        <div
                            class="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-xl border-2 border-white dark:border-slate-800 shadow-sm">
                            <div class="flex justify-between items-center mb-4">
                                <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest ">
                                    Progression</p>
                                <span class="text-[10px] font-black text-amani-accent ">67%</span>
                            </div>
                            <div
                                class="w-full bg-slate-200 dark:bg-slate-700 h-3 rounded-full overflow-hidden shadow-inner">
                                <div
                                    class="bg-gradient-to-r from-amani-primary to-amani-accent h-full w-2/3 transition-all duration-1000">
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <button @click="finalizeMission"
                    class="w-full py-7 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-black uppercase tracking-[0.4em] text-xs shadow-xl shadow-emerald-500/20 transition-all hover:-translate-y-2 active:scale-95">
                    Clôturer le Trajet
                </button>
            </div>
        </div>

        <!-- STEP 3: BILAN MISSION -->
        <div v-if="step === 3" class="max-w-4xl mx-auto animate-in slide-in-from-bottom-8 duration-1000">
            <section
                class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-6 rounded-xl shadow-[0_50px_100px_-20px_rgba(23,34,82,0.2)] border border-white dark:border-slate-800 text-center relative overflow-hidden">
                <div class="absolute -top-6 -left-20 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl"></div>

                <div
                    class="w-24 h-24 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 rounded-xl flex items-center justify-center mx-auto mb-10 shadow-xl border-4 border-white dark:border-slate-800 rotate-12">
                    <CheckCircle class="w-12 h-12" />
                </div>

                <h2
                    class="text-4xl font-black font-poppins text-amani-primary dark:text-white uppercase tracking-tighter  leading-none mb-4">
                    Audit de <span class="text-emerald-600">Fin de Mission</span></h2>
                <p class="text-[11px] text-slate-400 font-black uppercase tracking-[0.5em] mb-16 ">Validation
                    Budgétaire & Intégrité Logistique</p>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 text-left mb-16">
                    <div class="space-y-8">
                        <div
                            class="p-6 bg-slate-50/50 dark:bg-slate-800/30 rounded-xl border-2 border-white dark:border-slate-800 shadow-inner">
                            <label
                                class="block text-[10px] font-black text-slate-400 uppercase mb-5 tracking-widest  ml-2">Verdict
                                Stratégique</label>
                            <select v-model="bilan.resultat"
                                class="w-full bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-700 p-5 rounded-xl text-xs font-black uppercase  shadow-sm focus:border-amani-primary outline-none">
                                <option>Succès Total</option>
                                <option>Succès Partiel (Ajustements)</option>
                                <option>Échec (Sinistre majeur)</option>
                            </select>
                        </div>
                        <div v-if="bilan.resultat !== 'Succès Total'"
                            class="p-6 bg-red-50/50 dark:bg-red-950/20 rounded-xl border-2 border-red-100 dark:border-red-900 shadow-inner animate-in fade-in duration-500">
                            <label
                                class="block text-[10px] font-black text-red-600 uppercase mb-5 tracking-widest  ml-2">Audit
                                des Pertes / Avis</label>
                            <textarea v-model="bilan.raison"
                                class="w-full h-32 bg-white dark:bg-slate-900 border-2 border-red-100 dark:border-red-800 p-6 rounded-xl text-sm font-bold "
                                placeholder="Quelles sont les anomalies détectées ?"></textarea>
                        </div>
                    </div>

                    <div
                        class="p-6 bg-amani-primary text-white rounded-xl shadow-3xl flex flex-col justify-between relative overflow-hidden group">
                        <div
                            class="absolute -right-10 -top-6 w-32 h-32 bg-white/5 rounded-full group-hover:scale-150 transition-transform duration-1000">
                        </div>
                        <div>
                            <h4 class="text-[11px] font-black text-white/40 uppercase mb-10 tracking-[0.3em] ">
                                Statistiques du Budget</h4>
                            <div class="space-y-8">
                                <div class="flex justify-between items-center border-b border-white/10 pb-6">
                                    <span
                                        class="text-[10px] font-black text-white/50 uppercase tracking-widest ">Capital
                                        Prévu</span>
                                    <span class="text-2xl font-black  tabular-nums">{{ totalCharges }}$</span>
                                </div>
                                <div class="flex justify-between items-center pt-2">
                                    <span class="text-[10px] font-black text-amani-accent uppercase tracking-widest ">Réel
                                        Décaissé</span>
                                    <span class="text-3xl font-black text-white tabular-nums drop-shadow-xl">{{
                                        totalCharges }}$</span>
                                </div>
                            </div>
                        </div>
                        <button
                            class="w-full mt-16 py-6 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl text-[10px] font-black uppercase tracking-[0.4em] transition-all flex items-center justify-center gap-4">
                            <Download class="w-4 h-4" /> Certificat PDF
                        </button>
                    </div>
                </div>

                <button @click="resetMission"
                    class="px-12 py-5 bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-amani-primary dark:hover:text-white rounded-xl text-[10px] font-black uppercase tracking-[0.3em] transition-all hover:scale-105 mt-10">
                    Réinitialiser les Protocoles
                </button>
            </section>
        </div>

        <!-- STEP 4: ARCHIVES / HISTORIQUE -->
        <div v-if="step === 4" class="space-y-10 animate-in slide-in-from-bottom-8 duration-1000">
            <section
                class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-8 rounded-xl shadow-2xl border border-white dark:border-slate-800">
                <div class="flex justify-between items-center mb-12">
                    <div>
                        <h2
                            class="text-2xl font-black font-poppins text-amani-primary dark:text-white uppercase tracking-tighter  leading-none flex items-center gap-4">
                            <History class="w-8 h-8 text-amani-accent" />
                            Archives des <span class="text-amani-accent">Missions</span>
                        </h2>
                        <p class="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-3 ">
                            Registre centralisé des opérations logistiques validées
                        </p>
                    </div>
                    <div class="bg-slate-50 dark:bg-slate-800 px-6 py-3 rounded-xl border border-slate-200 dark:border-slate-700">
                        <span class="text-[10px] font-black text-slate-500 uppercase tracking-widest">{{ missionsHistory.length }} Missions Archivées</span>
                    </div>
                </div>

                <div v-if="missionsHistory.length === 0"
                    class="py-40 border-4 border-dashed border-slate-50 dark:border-slate-800/50 rounded-xl text-center text-slate-200 dark:text-slate-800 text-sm font-black uppercase tracking-[0.5em]">
                    <Search class="w-20 h-20 mx-auto mb-6 opacity-10" />
                    Aucune Mission en Archive
                </div>

                <div v-else class="overflow-x-auto rounded-xl border border-slate-100 dark:border-slate-800">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr class="bg-slate-50/50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-700">
                                <th class="p-5 text-[9px] font-black text-slate-400 uppercase tracking-widest">Actif / Trajet</th>
                                <th class="p-5 text-[9px] font-black text-slate-400 uppercase tracking-widest">Délais & Clauses</th>
                                <th class="p-5 text-[9px] font-black text-slate-400 uppercase tracking-widest">Budget</th>
                                <th class="p-5 text-[9px] font-black text-slate-400 uppercase tracking-widest">Statut</th>
                                <th class="p-5 text-[9px] font-black text-slate-400 uppercase tracking-widest text-right">Date</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-50 dark:divide-slate-800">
                            <tr v-for="m in missionsHistory" :key="m.id" class="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                <td class="p-5">
                                    <div class="font-black text-[11px] text-amani-primary dark:text-white uppercase mb-1">{{ m.immobilier }}</div>
                                    <div class="text-[9px] text-slate-400 uppercase flex items-center gap-2">
                                        <MapPin class="w-2.5 h-2.5" /> {{ m.startPlace }} → {{ m.endPlace }}
                                    </div>
                                </td>
                                <td class="p-5">
                                    <div class="flex flex-col gap-1">
                                        <span class="text-[9px] font-black text-slate-500 uppercase flex items-center gap-1.5">
                                            <Clock class="w-3 h-3" /> {{ m.dureeEstimee || 'N/A' }}
                                        </span>
                                        <span v-if="m.penalites > 0" class="text-[9px] font-black text-amber-600 uppercase flex items-center gap-1.5">
                                            <AlertTriangle class="w-3 h-3" /> Penalité: {{ m.penalites }}$
                                        </span>
                                    </div>
                                </td>
                                <td class="p-5">
                                    <div class="text-sm font-black text-amani-primary dark:text-blue-400 tabular-nums">{{ m.totalCharges }}$</div>
                                </td>
                                <td class="p-5">
                                    <span :class="{
                                        'bg-emerald-100 text-emerald-700 border-emerald-200': m.status === 'Succès Total',
                                        'bg-amber-100 text-amber-700 border-amber-200': m.status.includes('Partiel'),
                                        'bg-red-100 text-red-700 border-red-200': m.status.includes('Échec')
                                    }" class="px-3 py-1 rounded-full text-[8px] font-black uppercase border tracking-widest">
                                        {{ m.status }}
                                    </span>
                                </td>
                                <td class="p-5 text-right text-[9px] font-black text-slate-400 uppercase tabular-nums">
                                    {{ m.dateValidation }}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>
        </div>

        <!-- CHARGE MODAL -->
        <Modal v-if="showChargeModal" @close="showChargeModal = false">
            <template #body>
                <div
                    class="relative w-full max-w-[500px] bg-white dark:bg-slate-900 rounded-xl shadow-3xl p-6 overflow-y-auto border border-white/20 text-left">
                    <div class="absolute -top-6 -left-10 w-32 h-32 bg-amani-primary/5 rounded-full"></div>
                    <h2
                        class="text-2xl font-black font-poppins text-amani-primary dark:text-white uppercase tracking-tighter  mb-10 leading-none relative z-10">
                        Ajouter une <span class="text-amani-accent">Charge</span>
                    </h2>

                    <div class="space-y-8 mb-10 relative z-10 font-black ">
                        <div class="space-y-2">
                            <label class="text-[10px] uppercase text-slate-400 tracking-[0.2em] ml-2">Nature de
                                l'Intrant</label>
                            <input list="servs" v-model="serviceIn.nom"
                                class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl outline-none focus:border-amani-primary text-xs uppercase  transition-all shadow-inner"
                                placeholder="Péage, Carburant, etc..." />
                        </div>
                        <div class="grid grid-cols-2 gap-6">
                            <div class="space-y-2">
                                <label class="text-[10px] uppercase text-slate-400 tracking-[0.2em] ml-2">Volume /
                                    Qté</label>
                                <input type="number" v-model.number="serviceIn.qte"
                                    class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl text-sm font-black tabular-nums focus:border-red-500" />
                            </div>
                            <div class="space-y-2">
                                <label class="text-[10px] uppercase text-slate-400 tracking-[0.2em] ml-2">P.U
                                    ($)</label>
                                <input type="number" v-model.number="serviceIn.pu"
                                    class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl text-sm font-black text-amani-accent tabular-nums" />
                            </div>
                        </div>
                    </div>

                    <div
                        class="flex justify-end gap-5 pt-8 border-t border-slate-50 dark:border-slate-800 relative z-10 font-black ">
                        <button @click="showChargeModal = false"
                            class="text-[11px] uppercase tracking-[0.2em] text-slate-400 hover:text-slate-600 transition-colors">Annuler</button>
                        <button @click="addService"
                            class="px-8 py-4 bg-amani-primary text-white rounded-xl text-[10px] uppercase tracking-[0.3em] shadow-xl hover:-translate-y-1 transition-all active:scale-95 group/save relative overflow-hidden">
                            <div
                                class="absolute inset-0 bg-amani-accent translate-y-full group-hover/save:translate-y-0 transition-transform duration-300 -z-10">
                            </div>
                            Enregistrer
                        </button>
                    </div>
                </div>
            </template>
        </Modal>

        <datalist id="immos">
            <option value="GRUE LIEBHERR LTM 11200" />
            <option value="CAMION VOLVO FH16 - LOG-01" />
            <option value="CAMION VOLVO FH16 - LOG-02" />
            <option value="CHARGEUSE CAT 980" />
            <option value="EXCAVATRICE KOMATSU PC200" />
            <option value="BULLDOZER D8T" />
            <option value="PORTE-CHAR SURBAISSÉ 60T" />
        </datalist>
        <datalist id="servs">
            <option value="CARBURANT DIESEL (Plein)" />
            <option value="INDEMNITE CHAUFFEUR" />
            <option value="PEAGE ROUTE N1" />
            <option value="GARDIENNAGE ETAPE" />
            <option value="ASSURANCE TRANSIT" />
            <option value="ESCORTÉ SÉCURISÉE" />
            <option value="MANUTENTION PORTUAIRE" />
        </datalist>

    </div>
</template>

<script setup>
import { ref, computed, nextTick, watch, onMounted } from 'vue'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import Modal from '@/components/profile/Modal.vue'
import { Satellite, CheckCircle, Search, Plus, MapPin, Download, Clock, AlertTriangle, DollarSign, History, Calendar } from 'lucide-vue-next'

const step = ref(1)
const showChargeModal = ref(false)

const defaultMissions = [
    {
        id: 1,
        immobilier: 'CAMION VOLVO FH16 - TR-402',
        startPlace: 'Port de Matadi',
        endPlace: 'Entrepôt Kinshasa Gombe',
        dureeEstimee: '12 Heures',
        avisEcheance: '2026-05-10T18:00',
        indemniteRetard: 150,
        penalites: 500,
        totalCharges: 1250,
        status: 'Succès Total',
        dateValidation: '29/04/2026 14:20:00'
    },
    {
        id: 2,
        immobilier: 'GRUE LIEBHERR LTM 11200',
        startPlace: 'Chantier Pont Lubumbashi',
        endPlace: 'Base Technique Kolwezi',
        dureeEstimee: '48 Heures',
        avisEcheance: '2026-04-28T10:00',
        indemniteRetard: 300,
        penalites: 1200,
        totalCharges: 4500,
        status: 'Succès Partiel (Ajustements)',
        dateValidation: '28/04/2026 09:15:00'
    }
]

const missionsHistory = ref(JSON.parse(localStorage.getItem('amani_missions_history') || 'null') || defaultMissions)

watch(missionsHistory, (newH) => {
    localStorage.setItem('amani_missions_history', JSON.stringify(newH))
}, { deep: true })

// ÉTATS
const activeMission = ref({
    immobilier: '', cargaison: '',
    startPlace: '', endPlace: '',
    startDate: '', endDate: '',
    services: [], coords: [],
    dureeEstimee: '',
    avisEcheance: '',
    indemniteRetard: 0,
    penalites: 0
})
const serviceIn = ref({ nom: '', qte: 1, pu: 0 })
const bilan = ref({ resultat: 'Succès Total', raison: '' })

// CALCULS
const totalCharges = computed(() => {
    return activeMission.value.services.reduce((acc, s) => acc + (s.qte * s.pu), 0)
})

// ACTIONS
function openChargeModal() {
    showChargeModal.value = true
}

function addService() {
    if (serviceIn.value.nom && serviceIn.value.pu > 0) {
        activeMission.value.services.push({ ...serviceIn.value })
        serviceIn.value = { nom: '', qte: 1, pu: 0 }
        showChargeModal.value = false
    }
}

function startMission() {
    if (!activeMission.value.immobilier) return alert("Veuillez sélectionner un actif avant le dispatch")
    step.value = 2
}

function finalizeMission() {
    saveMissionToHistory()
    step.value = 3
}

function saveMissionToHistory() {
    const missionToSave = {
        ...JSON.parse(JSON.stringify(activeMission.value)),
        id: Date.now(),
        dateValidation: new Date().toLocaleString(),
        status: bilan.value.resultat,
        totalCharges: totalCharges.value
    }
    missionsHistory.value.unshift(missionToSave)
}

function resetMission() {
    activeMission.value = {
        immobilier: '', cargaison: '',
        startPlace: '', endPlace: '',
        startDate: '', endDate: '',
        services: [], coords: [],
        dureeEstimee: '',
        avisEcheance: '',
        indemniteRetard: 0,
        penalites: 0
    }
    bilan.value = { resultat: 'Succès Total', raison: '' }
    step.value = 1
}

// CARTOGRAPHIE
let pMap, lMap, lMarker
// pMarker deleted as it seemed unused or for older implementation

function initMapPlan() {
    nextTick(() => {
        if (pMap) pMap.remove()
        pMap = L.map('mapPlan', { zoomControl: false }).setView([-4.32, 15.31], 12)
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(pMap)

        pMap.on('click', e => {
            activeMission.value.coords.push({ lat: e.latlng.lat, lng: e.latlng.lng })
            drawItinerary(pMap, activeMission.value.coords)
        })
    })
}

function initMapLive() {
    nextTick(() => {
        if (lMap) lMap.remove()
        lMap = L.map('mapLive', { zoomControl: false }).setView([-4.32, 15.31], 13)
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(lMap)

        // Simuler un trajet
        if (activeMission.value.coords.length > 1) {
            drawItinerary(lMap, activeMission.value.coords)
            const currentPos = activeMission.value.coords[0]
            lMarker = L.marker([currentPos.lat, currentPos.lng], {
                icon: L.divIcon({
                    className: 'live-marker',
                    html: '<div class="w-8 h-8 bg-amani-accent rounded-full border-4 border-white shadow-2xl animate-pulse flex items-center justify-center font-black text-white text-[8px]">GPS</div>',
                    iconSize: [32, 32]
                })
            }).addTo(lMap)
        }
    })
}

function drawItinerary(mapObj, coords) {
    // Clear previous
    mapObj.eachLayer(l => { if (l instanceof L.CircleMarker || l instanceof L.Polyline || l instanceof L.Marker) { if (!(l instanceof L.Marker && l === lMarker)) mapObj.removeLayer(l) } })

    if (coords.length > 0) {
        coords.forEach((c, idx) => {
            const isLast = idx === coords.length - 1
            L.circleMarker([c.lat, c.lng], {
                radius: 6,
                color: isLast ? '#f67043' : '#3F5EB5',
                fillColor: isLast ? '#f67043' : '#3F5EB5',
                fillOpacity: 1,
                weight: 4
            }).addTo(mapObj)
        })
        const latlngs = coords.map(c => [c.lat, c.lng])
        L.polyline(latlngs, { color: '#3F5EB5', weight: 5, opacity: 0.8, dashArray: '12, 12' }).addTo(mapObj)
    }
}

watch(step, (newStep) => {
    if (newStep === 1) initMapPlan()
    if (newStep === 2) initMapLive()
})

onMounted(() => initMapPlan())

</script>

<style scoped>
.live-marker {
    background: transparent !important;
    border: none !important;
}

:deep(.leaflet-control-attribution) {
    display: none !important;
}

.shadow-3xl {
    box-shadow: 0 35px 80px -15px rgba(23, 34, 82, 0.2);
}

.animate-in {
    animation: fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(20px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.scrollbar-hide::-webkit-scrollbar {
    display: none;
}

.scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
}
</style>
