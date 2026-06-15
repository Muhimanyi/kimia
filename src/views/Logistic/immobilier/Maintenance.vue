<template>
    <div class="space-y-5 animate-in fade-in duration-700 font-inter text-slate-800 dark:text-slate-100">

        <!-- HEADER -->
        <div
            class="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl p-4 rounded-xl border border-white dark:border-slate-800 shadow-xl">
            <div class="flex items-center gap-5">
                <div
                    class="w-16 h-16 bg-amani-primary text-white rounded-xl flex items-center justify-center shadow-2xl overflow-hidden group">
                    <Settings class="w-8 h-8 group-hover:rotate-90 transition-transform duration-700" />
                </div>
                <div class="text-left">
                    <h1
                        class="text-3xl font-black font-poppins uppercase tracking-tighter  leading-none text-amani-primary dark:text-white">
                        Maintenance <span class="text-amani-accent">&</span> Parc Machine
                    </h1>
                    <p
                        class="text-[10px] font-black uppercase text-slate-400 tracking-[0.3em] mt-2  flex items-center gap-2">
                        <span class="w-2 h-2 bg-amani-accent rounded-xl animate-pulse"></span>
                        Gestion des Actifs Stratégiques
                    </p>
                </div>
            </div>

            <div class="flex flex-wrap gap-3">
                <button @click="openAssetModal()"
                    class="px-6 py-4 bg-amani-primary hover:bg-amani-primary/90 text-white rounded-xl font-black text-[10px] uppercase tracking-widest transition-all shadow-xl hover:-translate-y-1 active:scale-95 flex items-center gap-3 group relative overflow-hidden">
                    <div
                        class="absolute inset-0 bg-amani-accent translate-y-full group-hover:translate-y-0 transition-transform duration-300 -z-10">
                    </div>
                    <Plus class="w-4 h-4" /> Nouvel Immobilier
                </button>
                <button @click="openMaintenanceRequestModal"
                    class="px-6 py-4 bg-red-500 hover:bg-red-600 text-white rounded-xl font-black text-[10px] uppercase tracking-widest transition-all shadow-xl hover:-translate-y-1 active:scale-95 flex items-center gap-3">
                    <AlertCircle class="w-4 h-4 animate-bounce" /> Signaler une Panne
                </button>
            </div>
        </div>

        <!-- ASSETS TABLE SECTION -->
        <div
            class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border border-white dark:border-slate-800 rounded-xl shadow-2xl overflow-hidden group/table">
            <div class="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                <h2 class="text-xl font-black font-poppins text-amani-primary dark:text-white uppercase tracking-tighter ">
                    Parc Immobilier <span class="text-slate-300 dark:text-slate-600">(Actifs Fixes)</span>
                </h2>
                <div
                    class="px-4 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-xl text-[9px] font-black uppercase text-slate-500 tracking-widest border border-slate-200/50">
                    {{ assets.length }} Unités Opérationnelles
                </div>
            </div>

            <div class="overflow-x-auto scrollbar-hide">
                <table class="w-full text-left border-separate border-spacing-0">
                    <thead>
                        <tr class="bg-slate-50/50 dark:bg-slate-800/50">
                            <th class="px-8 py-6 text-[10px] font-black uppercase text-slate-400 tracking-widest ">
                                Nom & Type</th>
                            <th class="px-8 py-6 text-[10px] font-black uppercase text-slate-400 tracking-widest ">
                                Immatriculation</th>
                            <th class="px-8 py-6 text-[10px] font-black uppercase text-slate-400 tracking-widest ">
                                Valeur Actuelle</th>
                            <th
                                class="px-8 py-6 text-[10px] font-black uppercase text-slate-400 tracking-widest  text-center">
                                Statut Cycle</th>
                            <th
                                class="px-8 py-6 text-[10px] font-black uppercase text-slate-400 tracking-widest  text-center">
                                Plan Prévisionnel</th>
                            <th
                                class="px-8 py-6 text-[10px] font-black uppercase text-slate-400 tracking-widest  text-right">
                                Actions</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                        <tr v-for="asset in assets" :key="asset.id"
                            class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all duration-300">
                            <td class="px-8 py-6">
                                <div
                                    class="font-black text-slate-800 dark:text-white group-hover:text-amani-primary transition-colors uppercase ">
                                    {{ asset.name }}</div>
                                <div class="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">{{
                                    asset.type }}</div>
                            </td>
                            <td class="px-8 py-6">
                                <span
                                    class="font-mono text-[10px] font-black bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-200/50 text-amani-primary dark:text-blue-400 drop-shadow-sm">{{
                                        asset.plate }}</span>
                            </td>
                            <td class="px-8 py-6">
                                <span class="text-sm font-black text-amani-accent tabular-nums">{{
                                    asset.currentValue.toLocaleString() }} $</span>
                            </td>
                            <td class="px-8 py-6 text-center">
                                <span :class="getAssetStatusColor(asset.id)"
                                    class="px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border border-current shadow-sm">
                                    {{ getAssetStatusText(asset.id) }}
                                </span>
                            </td>
                            <td class="px-8 py-6 text-center">
                                <div v-if="asset.maintenancePlan"
                                    class="inline-flex flex-col items-center gap-1.5 border-b-2 border-amani-primary/10 pb-1">
                                    <span class="text-[10px] font-black font-poppins text-amani-primary dark:text-blue-400 uppercase ">
                                        {{ asset.maintenancePlan.label }}
                                    </span>
                                    <span class="text-[8px] font-black text-slate-400 uppercase tracking-widest">
                                        Frequence: {{ asset.maintenancePlan.periodValue }} {{
                                            asset.maintenancePlan.periodUnit }}
                                    </span>
                                </div>
                                <span v-else
                                    class="text-[9px] font-black text-slate-300 uppercase tracking-widest ">Aucun
                                    plan défini</span>
                            </td>
                            <td class="px-8 py-6 text-right">
                                <div
                                    class="flex justify-end gap-3 translate-x-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
                                    <button @click="openPlanningModal(asset)" title="Planifier"
                                        class="p-3 bg-white dark:bg-slate-800 shadow-lg border border-slate-100 dark:border-slate-700 rounded-xl text-blue-500 hover:bg-amani-primary hover:text-white transition-all transform hover:rotate-12">
                                        <Calendar class="w-4 h-4" />
                                    </button>
                                    <button @click="openAssetModal(asset)" title="Éditer"
                                        class="p-3 bg-white dark:bg-slate-800 shadow-lg border border-slate-100 dark:border-slate-700 rounded-xl text-amber-500 hover:bg-amber-500 hover:text-white transition-all transform hover:rotate-12">
                                        <Edit class="w-4 h-4" />
                                    </button>
                                    <button @click="deleteAsset(asset.id)" title="Supprimer"
                                        class="p-3 bg-white dark:bg-slate-800 shadow-lg border border-slate-100 dark:border-slate-700 rounded-xl text-red-500 hover:bg-red-500 hover:text-white transition-all transform hover:rotate-12">
                                        <Trash class="w-4 h-4" />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- MAINTENANCE REQUESTS SECTION -->
        <div
            class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border border-white dark:border-slate-800 rounded-xl shadow-2xl overflow-hidden">
            <div
                class="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/30 dark:bg-slate-800/30">
                <h2 class="text-xl font-black font-poppins text-slate-800 dark:text-white uppercase tracking-tighter ">
                    Suivi des Interventions <span class="text-amani-accent">(Terminal Technique)</span>
                </h2>
                <div class="flex gap-4">
                    <div class="flex items-center gap-2">
                        <span class="w-2 h-2 bg-orange-400 rounded-xl animate-pulse"></span>
                        <span class="text-[9px] font-black uppercase text-slate-400 tracking-widest">Temps Réel</span>
                    </div>
                </div>
            </div>

            <div class="overflow-x-auto custom-scrollbar">
                <table class="w-full text-left">
                    <thead>
                        <tr class="bg-slate-50/50 dark:bg-slate-800/50">
                            <th class="px-8 py-6 text-[10px] font-black uppercase text-slate-400 tracking-widest ">
                                # Ticket ID</th>
                            <th class="px-8 py-6 text-[10px] font-black uppercase text-slate-400 tracking-widest ">
                                Actif Cible</th>
                            <th
                                class="px-8 py-6 text-[10px] font-black uppercase text-slate-400 tracking-widest  w-1/3">
                                Détails de l'Incidence</th>
                            <th
                                class="px-8 py-6 text-[10px] font-black uppercase text-slate-400 tracking-widest  text-center">
                                Priorité</th>
                            <th
                                class="px-8 py-6 text-[10px] font-black uppercase text-slate-400 tracking-widest  text-center">
                                Statut Logique</th>
                            <th
                                class="px-8 py-6 text-[10px] font-black uppercase text-slate-400 tracking-widest  text-right">
                                Coût Opérationnel</th>
                            <th
                                class="px-8 py-6 text-[10px] font-black uppercase text-slate-400 tracking-widest  text-center">
                                Protocoles</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                        <tr v-for="req in maintenanceRequests" :key="req.id"
                            class="group border-b border-slate-50/50 dark:border-slate-800/50 hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors">
                            <td class="px-8 py-6 font-mono text-[10px] font-black text-slate-400 tracking-tighter">{{
                                req.id }}</td>
                            <td class="px-8 py-6">
                                <div class="font-black text-slate-800 dark:text-white uppercase  text-xs">
                                    {{assets.find(a => a.id === req.assetId)?.name || 'Inconnu'}}</div>
                                <div
                                    class="text-[8px] font-black text-amani-primary dark:text-blue-400 uppercase mt-1 tracking-widest ">
                                    Immob ID: {{assets.find(a => a.id === req.assetId)?.plate}}</div>
                            </td>
                            <td class="px-8 py-6">
                                <p class="text-xs font-bold text-slate-600 dark:text-slate-400  leading-relaxed">
                                    "{{ req.description }}"</p>
                            </td>
                            <td class="px-8 py-6 text-center">
                                <span
                                    class="text-[9px] font-black text-red-600 bg-red-50 dark:bg-red-950/30 px-3 py-1 rounded-xl border border-red-100 dark:border-red-900/50 uppercase tracking-widest">Haute</span>
                            </td>
                            <td class="px-8 py-6 text-center">
                                <span :class="getReqStatusClass(req.status)"
                                    class="text-[9px] font-black px-4 py-1.5 rounded-xl border shadow-sm uppercase tracking-widest">
                                    {{ req.status === 'Terminée' ? 'Clôturée' : req.status }}
                                </span>
                            </td>
                            <td
                                class="px-8 py-6 text-right font-black text-sm tabular-nums text-slate-700 dark:text-slate-200">
                                {{ req.budget > 0 ? req.budget.toFixed(2) + ' $' : '-' }}
                            </td>
                            <td class="px-8 py-6 text-center">
                                <button v-if="req.status !== 'Terminée'" @click="openRepairModal(req)"
                                    class="px-5 py-2.5 rounded-xl bg-amani-primary text-white hover:bg-amani-accent shadow-lg transition-all text-[9px] font-black uppercase tracking-widest flex items-center gap-2 mx-auto active:scale-95 group/btn relative overflow-hidden">
                                    <div
                                        class="absolute inset-0 bg-amani-accent translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 -z-10">
                                    </div>
                                    <PenTool class="w-3.5 h-3.5 shadow-sm" />
                                    {{ req.status === 'En attente' ? 'Traiter' : 'Clôturer' }}
                                </button>
                                <div v-else
                                    class="text-emerald-500 flex items-center justify-center gap-2 bg-emerald-50 dark:bg-emerald-950/20 px-4 py-2 rounded-xl border border-emerald-100 dark:border-emerald-900/50 w-fit mx-auto">
                                    <Check class="w-4 h-4 shadow-sm" />
                                    <span class="text-[9px] font-black uppercase tracking-widest">Scellé</span>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div v-if="maintenanceRequests.length === 0" class="py-24 text-center group">
                <AlertCircle
                    class="w-16 h-16 text-slate-100 dark:text-slate-800 mx-auto mb-4 group-hover:scale-110 transition-transform duration-700" />
                <p class="text-[10px] font-black text-slate-300 uppercase tracking-[0.5em]">Aucune transaction de
                    maintenance en cours</p>
            </div>
        </div>

        <!-- MODAL: ASSET CREATION/EDIT -->
        <Modal v-if="showAssetModal" @close="closeModal">
            <template #body>
                <div
                    class="no-scrollbar relative w-full max-w-[600px] overflow-y-auto rounded-xl bg-white dark:bg-slate-900 p-6 lg:p-6 border border-slate-100 dark:border-slate-800 shadow-3xl text-left">
                    <div class="absolute top-0 right-0 w-32 h-32 bg-amani-primary/5 rounded-bl-[100px] -mr-10 -mt-10"></div>

                    <header class="mb-12 relative z-10">
                        <div class="w-12 h-1 bg-amani-accent mb-6 rounded-xl"></div>
                        <h2
                            class="text-4xl font-black font-poppins text-amani-primary dark:text-white tracking-tighter uppercase   leading-none">
                            {{ assetForm.id ? 'Éditer' : 'Nouvel' }} <span class="text-amani-accent">Actif</span>
                        </h2>
                        <p
                            class="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-3  flex items-center gap-2">
                            Protocoles de Référencement Immobilier
                        </p>
                    </header>

                    <form @submit.prevent="saveAsset" class="space-y-8 relative z-10 font-black ">
                        <div class="space-y-2">
                            <label class="text-[10px] uppercase text-slate-400 tracking-[0.2em] ml-2">Type d'Immobilier
                                stratégique</label>
                            <select v-model="assetForm.type"
                                class="w-full p-5 bg-slate-50 dark:bg-slate-800 rounded-xl border-2 border-slate-50 dark:border-slate-700 focus:border-amani-primary outline-none transition-all text-xs uppercase"
                                required>
                                <option value="" disabled>-- Sélectionner le type --</option>
                                <option v-for="t in assetTypes" :key="t">{{ t }}</option>
                            </select>
                        </div>

                        <div class="space-y-2">
                            <label class="text-[10px] uppercase text-slate-400 tracking-[0.2em] ml-2">Nom de
                                l'immobilier</label>
                            <input v-model="assetForm.name" placeholder="Ex: Ligne d'Emballage Rapide"
                                class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl focus:border-amani-primary outline-none transition-all text-sm uppercase placeholder:opacity-40"
                                required />
                        </div>

                        <div class="space-y-2">
                            <label class="text-[10px] uppercase text-slate-400 tracking-[0.2em] ml-2">Immatriculation /
                                N° Série</label>
                            <input v-model="assetForm.plate" placeholder="Ex: SN-837482"
                                class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl focus:border-amani-primary outline-none transition-all text-sm uppercase placeholder:opacity-40"
                                required />
                        </div>

                        <div class="grid grid-cols-2 gap-6">
                            <div class="space-y-2">
                                <label class="text-[10px] uppercase text-slate-400 tracking-[0.2em] ml-2">Valeur Acq.
                                    ($)</label>
                                <input type="number" v-model.number="assetForm.acquisitionValue"
                                    class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl focus:border-amani-primary outline-none transition-all text-sm text-amani-accent"
                                    required />
                            </div>
                            <div class="space-y-2">
                                <label class="text-[10px] uppercase text-slate-400 tracking-[0.2em] ml-2">Valeur
                                    Actuelle ($)</label>
                                <input type="number" v-model.number="assetForm.currentValue"
                                    class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl focus:border-amani-primary outline-none transition-all text-sm text-amani-accent"
                                    required />
                            </div>
                        </div>

                        <button type="submit"
                            class="w-full bg-amani-primary hover:bg-amani-primary/90 text-white py-6 rounded-xl font-black text-xs uppercase tracking-[0.4em] shadow-3xl hover:-translate-y-1 transition-all active:scale-95 group/btn overflow-hidden relative">
                            <div
                                class="absolute inset-0 bg-amani-accent translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 -z-10">
                            </div>
                            <Save class="inline-block w-5 h-5 mr-3" />
                            {{ assetForm.id ? 'Mettre à jour' : 'Confirmer l\'enregistrement' }}
                        </button>
                    </form>
                </div>
            </template>
        </Modal>

        <!-- MODAL: PLANNING -->
        <Modal v-if="showPlanningModal" @close="closeModal">
            <template #body>
                <div
                    class="no-scrollbar relative w-full max-w-[550px] overflow-y-auto rounded-xl bg-white dark:bg-slate-900 p-6 lg:p-6 border border-slate-100 dark:border-slate-800 shadow-3xl text-left">
                    <header class="mb-10 text-left">
                        <div class="w-12 h-1 bg-amani-primary mb-6 rounded-xl"></div>
                        <h2
                            class="text-3xl font-black font-poppins text-slate-900 dark:text-white tracking-tighter uppercase  leading-tight">
                            Maintenance <span class="text-amani-accent">Préventive</span></h2>
                        <p class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-3">Targeting: {{
                            planningAsset.name }}</p>
                    </header>

                    <form @submit.prevent="saveMaintenancePlan" class="space-y-8 font-black ">
                        <div class="space-y-2">
                            <label class="text-[10px] uppercase text-slate-400 tracking-[0.2em] ml-2">Opération
                                Technique à effectuer</label>
                            <input v-model="planningForm.label"
                                class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl outline-none focus:border-amani-primary text-xs uppercase"
                                placeholder="Ex: Vidange Complète Hydraulique" required>
                        </div>
                        <div class="grid grid-cols-2 gap-6">
                            <div class="space-y-2">
                                <label class="text-[10px] uppercase text-slate-400 tracking-[0.2em] ml-2">Fréquence de
                                    Cycle</label>
                                <input type="number" v-model="planningForm.periodValue"
                                    class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl outline-none text-sm text-amani-accent"
                                    required>
                            </div>
                            <div class="space-y-2">
                                <label class="text-[10px] uppercase text-slate-400 tracking-[0.2em] ml-2">Unité de
                                    mesure</label>
                                <select v-model="planningForm.periodUnit"
                                    class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl outline-none text-xs uppercase">
                                    <option>Jours</option>
                                    <option>Mois</option>
                                    <option>Heures</option>
                                    <option>Km</option>
                                </select>
                            </div>
                        </div>
                        <button
                            class="w-full bg-amani-primary text-white py-6 rounded-xl font-black uppercase text-xs tracking-[0.3em] shadow-xl hover:-translate-y-1 transition-all active:scale-95">
                            Sceller le plan stratégique
                        </button>
                    </form>
                </div>
            </template>
        </Modal>

        <!-- MODAL: MAINTENANCE REQUEST (PANNE) -->
        <Modal v-if="showMaintenanceRequestModal" @close="closeModal">
            <template #body>
                <div
                    class="no-scrollbar relative w-full max-w-[550px] overflow-y-auto rounded-xl bg-white dark:bg-slate-900 p-6 lg:p-6 border-4 border-red-500/20 shadow-3xl text-left">
                    <header class="mb-10 text-left">
                        <div class="w-16 h-1 bg-red-600 mb-6 rounded-full"></div>
                        <h2 class="text-4xl font-black text-red-600 tracking-tighter uppercase  leading-none">
                            Signalement <span class="text-slate-900 dark:text-white">Urgent</span>
                        </h2>
                        <p class="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-3">Anomalie
                            Critique • Terminal Opérationnel</p>
                    </header>

                    <form @submit.prevent="submitMaintenanceRequest" class="space-y-8 font-black ">
                        <div class="space-y-2">
                            <label class="text-[10px] uppercase text-slate-400 tracking-[0.2em] ml-2">Appareil / Unité
                                en défaillance</label>
                            <select v-model="requestForm.assetId"
                                class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl outline-none focus:border-red-500 transition-all text-xs uppercase"
                                required>
                                <option value="" disabled>-- Choisir dans le parc --</option>
                                <option v-for="asset in assets" :key="asset.id" :value="asset.id">{{ asset.name }} • [{{
                                    asset.plate }}]</option>
                            </select>
                        </div>

                        <div class="space-y-2">
                            <label class="text-[10px] uppercase text-slate-400 tracking-[0.2em] ml-2">Descriptorium de
                                l'incidence</label>
                            <textarea v-model="requestForm.description"
                                class="w-full p-6 bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl outline-none focus:border-red-500 transition-all text-sm h-36  placeholder:opacity-30"
                                placeholder="Détailler l'origine, le symptôme ou le code d'erreur détecté..."
                                required></textarea>
                        </div>

                        <button type="submit"
                            class="w-full bg-red-600 hover:bg-red-700 text-white py-6 rounded-xl font-black text-xs uppercase tracking-[0.4em] shadow-xl shadow-red-500/20 hover:-translate-y-1 transition-all flex items-center justify-center gap-4">
                            <AlertCircle class="w-5 h-5" /> Soumettre l'alerte
                        </button>
                    </form>
                </div>
            </template>
        </Modal>

        <!-- MODAL: REPAIR (CLÔTURE) -->
        <Modal v-if="showRepairModal" @close="closeModal">
            <template #body>
                <div
                    class="no-scrollbar relative w-full max-w-2xl overflow-y-auto rounded-xl bg-white dark:bg-slate-900 p-5 lg:p-6 border border-slate-100 dark:border-slate-800 shadow-3xl text-left">
                    <header
                        class="mb-10 text-left border-b border-slate-50 dark:border-slate-800 pb-8 flex justify-between items-end">
                        <div>
                            <div class="w-12 h-1 bg-amani-primary mb-6 rounded-xl"></div>
                            <h2
                                class="text-3xl font-black font-poppins text-slate-900 dark:text-white uppercase tracking-tighter  leading-none">
                                Intervention <span class="text-amani-accent">Technique</span></h2>
                            <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-4">Protocol: {{
                                repairRequest.id }}</p>
                        </div>
                        <div class="text-right">
                            <p class="text-[10px] font-black uppercase text-slate-300  mb-1">Cible</p>
                            <p class="text-xl font-black font-poppins uppercase text-amani-primary dark:text-blue-400  leading-none">
                                {{assets.find(a => a.id ===
                                    repairRequest.assetId)?.name}}</p>
                        </div>
                    </header>

                    <form @submit.prevent="finalizeRepair" class="space-y-10 font-black ">

                        <div
                            class="bg-slate-50/50 dark:bg-slate-800/30 p-4 rounded-xl border-2 border-white dark:border-slate-800 shadow-inner">
                            <h3
                                class="text-[11px] font-black text-amani-primary dark:text-blue-300 uppercase tracking-widest mb-6  flex items-center gap-3">
                                <span class="w-1.5 h-1.5 bg-amani-accent rounded-full"></span>
                                1. Audit des Coûts
                            </h3>
                            <div class="grid grid-cols-2 gap-6">
                                <div class="space-y-2">
                                    <label
                                        class="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Main
                                        d'œuvre ($)</label>
                                    <input type="number" v-model.number="repairForm.laborCost"
                                        class="w-full p-4 bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl outline-none focus:border-amani-primary text-lg text-amani-primary tabular-nums shadow-sm"
                                        placeholder="0.00">
                                </div>
                                <div class="space-y-2">
                                    <label
                                        class="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Frais
                                        Accessoires ($)</label>
                                    <input type="number" v-model.number="repairForm.miscCost"
                                        class="w-full p-4 bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl outline-none focus:border-amani-primary text-lg tabular-nums shadow-sm"
                                        placeholder="0.00">
                                </div>
                            </div>
                        </div>

                        <div
                            class="bg-slate-50/50 dark:bg-slate-800/30 p-4 rounded-xl border-2 border-white dark:border-slate-800 shadow-inner">
                            <h3
                                class="text-[11px] font-black text-amani-primary dark:text-blue-300 uppercase tracking-widest mb-6  flex items-center gap-3">
                                <span class="w-1.5 h-1.5 bg-amani-accent rounded-full"></span>
                                2. Consommation Intrants & Pièces
                            </h3>
                            <div class="space-y-4">
                                <TransitionGroup name="list">
                                    <div v-for="(item, index) in repairForm.materialsUsed" :key="index"
                                        class="flex gap-3 animate-in slide-in-from-left-2 duration-300">
                                        <select v-model="item.name"
                                            class="flex-grow p-4 bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl outline-none text-xs uppercase  focus:ring-4 focus:ring-amani-primary/5">
                                            <option value="" disabled>Sélectionner composant</option>
                                            <option v-for="m in mockStockItems" :key="m">{{ m }}</option>
                                        </select>
                                        <input type="number" v-model.number="item.qty"
                                            class="w-20 p-4 bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-center font-black text-sm tabular-nums"
                                            placeholder="Qté">
                                        <button type="button" @click="removeMaterial(index)"
                                            class="p-4 bg-red-50 text-red-400 hover:bg-red-500 hover:text-white rounded-xl transition-all shadow-sm">
                                            <Trash class="w-4 h-4" />
                                        </button>
                                    </div>
                                </TransitionGroup>
                                <button type="button" @click="addMaterial"
                                    class="w-full py-4 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl text-[10px] font-black uppercase text-slate-400 hover:text-amani-primary hover:border-amani-primary/30 transition-all mt-4 flex items-center justify-center gap-2">
                                    <Plus class="w-4 h-4" /> Ajouter un intrant technique
                                </button>
                            </div>
                        </div>

                        <div
                            class="flex items-center gap-4 mt-6 p-4 bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-300 rounded-xl text-[10px] uppercase font-black tracking-widest border border-amber-100 dark:border-amber-900/50">
                            <div class="p-2 bg-white dark:bg-slate-800 rounded-xl shadow-sm">
                                <Info class="w-5 h-5 text-amani-accent" />
                            </div>
                            Protocol de clôture: Cette action libère l'unité et certifie la facturation de maintenance.
                        </div>

                        <button type="submit"
                            class="w-full bg-amani-primary hover:bg-amani-primary/90 text-white py-6 rounded-xl font-black text-xs uppercase tracking-[0.4em] shadow-xl shadow-amani-primary/20 hover:-translate-y-1 transition-all active:scale-95 flex items-center justify-center gap-4">
                            <Check class="w-6 h-6 shadow-sm" /> Certifier la Maintenance
                        </button>
                    </form>
                </div>
            </template>
        </Modal>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import Modal from '@/components/profile/Modal.vue'
import { AlertCircle, Calendar, Check, Edit, Info, PenTool, Plus, Save, Trash, Settings } from 'lucide-vue-next'

// --- DATA ---
const assetTypes = ["Machine de Production", "Véhicule de Transport", "Engin de Chantier", "Groupe Électrogène", "Infrastructure"]
const mockStockItems = ['Filtre à Huile H-200', 'Plaquettes de Frein', 'Courroie de Distribution', 'Bidon Huile 5L 10W40', 'Capteur de Pression']

const assets = ref([
    { id: 1, type: "Machine de Production", name: "Ligne d'Emballage Alpha", plate: "LE-100", acquisitionValue: 85000, currentValue: 60000, maintenancePlan: { label: 'Graissage Mensuel', periodValue: 1, periodUnit: 'Mois' } },
    { id: 2, type: "Véhicule de Transport", name: "Camion Isuzu 5T", plate: "GOM-001", acquisitionValue: 40000, currentValue: 32000, maintenancePlan: null },
    { id: 3, type: "Engin de Chantier", name: "Chariot Élévateur #4", plate: "CE-004", acquisitionValue: 15000, currentValue: 10000, maintenancePlan: null },
])

const maintenanceRequests = ref([
    { id: 'TKT-001', assetId: 2, description: "Bruit de claquement moteur à l'accélération.", status: 'En cours', budget: 0 },
    { id: 'TKT-002', assetId: 1, description: "Capteur optique défaillant.", status: 'Terminée', budget: 150.50 }
])

// --- STATE FORMULAIRES ---
const showAssetModal = ref(false)
const showPlanningModal = ref(false)
const showMaintenanceRequestModal = ref(false)
const showRepairModal = ref(false)

const assetForm = ref({ id: null, type: "", name: "", plate: "", acquisitionValue: 0, currentValue: 0 })
const planningAsset = ref({})
const planningForm = ref({ label: '', periodValue: 1, periodUnit: 'Mois' })
const requestForm = ref({ assetId: "", description: "" })

// Repair Form avec structure plus réaliste (Main d'oeuvre + Pièces)
const repairRequest = ref({})
const repairForm = ref({
    laborCost: 0,
    miscCost: 0,
    materialsUsed: [{ name: '', qty: 1 }]
})

// --- LOGIQUE METIER ---

// 1. Gestion des Immobiliers
function openAssetModal(asset = null) {
    if (asset) {
        assetForm.value = JSON.parse(JSON.stringify(asset)) // Copie pour édition
    } else {
        assetForm.value = { id: null, type: "", name: "", plate: "", acquisitionValue: 0, currentValue: 0 } // Reset
    }
    showAssetModal.value = true
}

function saveAsset() {
    if (assetForm.value.id) {
        const idx = assets.value.findIndex(a => a.id === assetForm.value.id)
        if (idx !== -1) assets.value[idx] = { ...assets.value[idx], ...assetForm.value }
    } else {
        const newAsset = { ...assetForm.value, id: Date.now(), maintenancePlan: null }
        assets.value.push(newAsset)
    }
    closeModal()
}

function deleteAsset(id) {
    if (confirm("Supprimer cet immobilier ?")) {
        assets.value = assets.value.filter(a => a.id !== id)
    }
}

// 2. Logique de Statut (Vraie Vie)
function getAssetStatusText(assetId) {
    // Si une demande est en cours ou en attente pour cet asset, il est "En Panne"
    const activeReq = maintenanceRequests.value.find(r => r.assetId === assetId && r.status !== 'Terminée')
    return activeReq ? 'En Maintenance' : 'Opérationnel'
}

function getAssetStatusColor(assetId) {
    const status = getAssetStatusText(assetId)
    return status === 'Opérationnel'
        ? 'bg-emerald-50 text-emerald-600 border-emerald-100'
        : 'bg-red-50 text-red-600 border-red-100 animate-pulse'
}

// 3. Demandes & Réparations
function openMaintenanceRequestModal() {
    requestForm.value = { assetId: "", description: "" }
    showMaintenanceRequestModal.value = true
}

function submitMaintenanceRequest() {
    const newId = 'TKT-' + String(maintenanceRequests.value.length + 1).padStart(3, '0')
    maintenanceRequests.value.unshift({ // Ajoute au début
        id: newId,
        assetId: requestForm.value.assetId,
        description: requestForm.value.description,
        status: 'En attente',
        budget: 0
    })
    closeModal()
}

function openRepairModal(req) {
    // Si c'est en attente, on passe en "En cours" directement ? Pour l'instant on ouvre juste le modal
    if (req.status === 'En attente') {
        const idx = maintenanceRequests.value.findIndex(r => r.id === req.id)
        if (idx !== -1) maintenanceRequests.value[idx].status = 'En cours' // Passe en cours dès qu'on ouvre
    }

    repairRequest.value = req
    repairForm.value = { laborCost: 0, miscCost: 0, materialsUsed: [{ name: '', qty: 1 }] }
    showRepairModal.value = true
}

function finalizeRepair() {
    const reqIndex = maintenanceRequests.value.findIndex(r => r.id === repairRequest.value.id)
    if (reqIndex !== -1) {
        // Calcul coût total (très simplifié ici)
        const total = repairForm.value.laborCost + repairForm.value.miscCost
        // Ici on pourrait ajouter le prix des pièces si on avait une DB de prix

        maintenanceRequests.value[reqIndex].status = 'Terminée'
        maintenanceRequests.value[reqIndex].budget = total

        // Logique Stock (Console)
        console.log("Sortie de stock :", repairForm.value.materialsUsed)
    }
    closeModal()
}

// 4. Planning
function openPlanningModal(asset) {
    planningAsset.value = asset
    planningForm.value = asset.maintenancePlan
        ? { ...asset.maintenancePlan }
        : { label: '', periodValue: 1, periodUnit: 'Mois' }
    showPlanningModal.value = true
}

function saveMaintenancePlan() {
    const idx = assets.value.findIndex(a => a.id === planningAsset.value.id)
    if (idx !== -1) {
        assets.value[idx].maintenancePlan = { ...planningForm.value }
    }
    closeModal()
}

// Utils
function addMaterial() { repairForm.value.materialsUsed.push({ name: '', qty: 1 }) }
function removeMaterial(i) { repairForm.value.materialsUsed.splice(i, 1) }

function getReqStatusClass(status) {
    if (status === 'En attente') return 'bg-orange-50 text-orange-600 border-orange-100'
    if (status === 'En cours') return 'bg-blue-50 text-blue-600 border-blue-100'
    return 'bg-emerald-50 text-emerald-600 border-emerald-100'
}

function closeModal() {
    showAssetModal.value = false
    showPlanningModal.value = false
    showMaintenanceRequestModal.value = false
    showRepairModal.value = false
}
</script>

<style scoped>
.scrollbar-hide::-webkit-scrollbar {
    display: none;
}

.scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
}

.custom-scrollbar::-webkit-scrollbar {
    height: 8px;
    width: 8px;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
    background: rgba(63, 94, 181, 0.1);
    border-radius: 10px;
}

.custom-scrollbar::-webkit-scrollbar-thumb:hover {
    background: rgba(63, 94, 181, 0.2);
}

.list-enter-active,
.list-leave-active {
    transition: all 0.5s ease;
}

.list-enter-from,
.list-leave-to {
    opacity: 0;
    transform: translateX(-20px);
}

.shadow-3xl {
    box-shadow: 0 35px 80px -15px rgba(23, 34, 82, 0.15);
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
</style>
