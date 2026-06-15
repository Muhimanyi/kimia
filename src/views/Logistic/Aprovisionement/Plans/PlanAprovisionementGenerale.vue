<template>
  <div
    class="flex h-screen w-full bg-slate-50 dark:bg-slate-950 font-inter overflow-hidden transition-colors duration-500">

    <!-- Sidebar: Liste des PGA -->
    <aside
      class="w-80 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-r border-white dark:border-slate-800 flex flex-col shadow-2xl z-20">
      <div class="p-8 bg-amani-primary text-white relative overflow-hidden group">
        <div
          class="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
        </div>
        <div class="relative z-10 flex justify-between items-center">
          <div>
            <h2 class="text-xl font-black font-poppins uppercase tracking-tighter text-white">PGA Delta 2</h2>
            <p class="text-[9px] font-black uppercase tracking-[0.2em] text-white/60 mt-1">Précision Chirurgicale</p>
          </div>
          <button @click="ouvrirModal('creation')"
            class="bg-amani-accent hover:scale-110 active:scale-95 w-10 h-10 rounded-xl flex items-center justify-center shadow-2xl shadow-amani-accent/30 transition-all">
            <Plus class="w-6 h-6 text-white" />
          </button>
        </div>
      </div>

      <div class="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
        <div v-for="pga in listePGA" :key="pga.id" @click="pgaSelectionne = pga"
          :class="pgaSelectionne?.id === pga.id ? 'border-amani-primary bg-white dark:bg-slate-800 shadow-2xl ring-4 ring-amani-primary/5 translate-x-2' : 'border-slate-100 dark:border-slate-800 bg-white/50 dark:bg-slate-800/50 opacity-70 hover:opacity-100'"
          class="p-5 border-2 rounded-xl cursor-pointer transition-all group relative">
          <h3 class="font-black text-xs uppercase tracking-tight text-slate-800 dark:text-white font-poppins">{{
            pga.titre }}</h3>
          <div class="flex items-center gap-2 mt-3">
            <Clock class="w-3 h-3 text-amani-accent" />
            <span class="text-[8px] font-black text-slate-400 uppercase tracking-widest">LT Total : {{ pga.leadTime +
              pga.dureeProcessus }}j</span>
          </div>
        </div>

        <div v-if="listePGA.length === 0" class="py-20 text-center opacity-20">
          <Layers class="w-16 h-16 mx-auto mb-4" />
          <p class="text-[10px] font-black uppercase tracking-widest">Aucun plan configuré</p>
        </div>
      </div>
    </aside>

    <main class="flex-1 flex flex-col overflow-hidden relative">
      <div class="absolute inset-0 bg-gradient-to-br from-amani-primary/[0.02] to-transparent pointer-events-none">
      </div>

      <template v-if="pgaSelectionne">
        <!-- Dashboard Header -->
        <div
          class="p-8 pb-4 flex flex-col md:flex-row justify-between items-start bg-white/50 dark:bg-slate-900/50 backdrop-blur-md border-b border-white dark:border-slate-800 gap-6 relative z-10">
          <div>
            <h1
              class="text-4xl font-black uppercase tracking-tighter text-amani-primary dark:text-white font-poppins leading-none">
              {{ pgaSelectionne.titre }}</h1>
            <div class="flex items-center gap-3 mt-4">
              <span
                class="px-3 py-1 bg-amani-primary/10 text-amani-primary rounded-xl text-[9px] font-black uppercase tracking-widest border border-amani-primary/10">{{
                  pgaSelectionne.typeInput }}</span>
              <span class="w-2 h-2 bg-slate-200 rounded-full"></span>
              <span class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Cycle Mensuel : Jour {{
                pgaSelectionne.jourDebutMois }}</span>
            </div>
          </div>

          <div
            class="bg-white dark:bg-slate-800 p-6 rounded-xl border border-white dark:border-slate-700 shadow-3xl min-w-[300px] group overflow-hidden relative">
            <div
              class="absolute inset-0 bg-gradient-to-r from-rose-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
            </div>
            <div class="flex items-center gap-4 relative z-10">
              <div :class="alerteFlash === 'Stock Sécurisé' ? 'bg-emerald-500' : 'bg-rose-500 animate-pulse'"
                class="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg">
                <AlertTriangle class="w-6 h-6 text-white" />
              </div>
              <div>
                <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Prochaine Action MRP</p>
                <p class="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter font-poppins">{{
                  alerteFlash }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Metric Badges -->
        <div
          class="px-8 py-6 flex flex-wrap gap-8 bg-white/30 dark:bg-slate-900/30 border-b border-white dark:border-slate-800 relative z-10">
          <div
            class="flex items-center gap-4 bg-white dark:bg-slate-800 px-6 py-3 rounded-xl shadow-xl border border-white dark:border-slate-700 group hover:scale-105 transition-transform">
            <div class="w-10 h-10 bg-amani-primary/10 rounded-lg flex items-center justify-center">
              <TrendingUp class="w-5 h-5 text-amani-primary" />
            </div>
            <div>
              <span class="text-[8px] font-black text-slate-400 uppercase block tracking-widest">Lead Time</span>
              <span class="text-sm font-black text-slate-900 dark:text-white font-poppins">{{ pgaSelectionne.leadTime }}
                jours</span>
            </div>
          </div>
          <div
            class="flex items-center gap-4 bg-white dark:bg-slate-800 px-6 py-3 rounded-xl shadow-xl border border-white dark:border-slate-700 group hover:scale-105 transition-transform">
            <div class="w-10 h-10 bg-amani-accent/10 rounded-lg flex items-center justify-center">
              <RefreshCw class="w-5 h-5 text-amani-accent" />
            </div>
            <div>
              <span class="text-[8px] font-black text-slate-400 uppercase block tracking-widest">Rappel Process</span>
              <span class="text-sm font-black text-slate-900 dark:text-white font-poppins">{{
                pgaSelectionne.dureeProcessus }} jours</span>
            </div>
          </div>
          <div
            class="flex items-center gap-4 bg-white dark:bg-slate-800 px-6 py-3 rounded-xl shadow-xl border border-white dark:border-slate-700 group hover:scale-105 transition-transform">
            <div class="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center">
              <ShieldCheck class="w-5 h-5 text-emerald-500" />
            </div>
            <div>
              <span class="text-[8px] font-black text-slate-400 uppercase block tracking-widest">Sécurité</span>
              <span class="text-sm font-black text-slate-900 dark:text-white font-poppins">{{
                pgaSelectionne.stockSecurite.toLocaleString() }} units</span>
            </div>
          </div>
          <button @click="ouvrirModal('edition', pgaSelectionne)"
            class="ml-auto flex items-center gap-3 px-6 py-3 bg-slate-900 text-white rounded-xl text-[9px] font-black uppercase tracking-[0.2em] hover:bg-amani-primary transition-all shadow-xl font-poppins group">
            <Settings class="w-4 h-4 group-hover:rotate-90 transition-transform" />
            Configuration Plan
          </button>
        </div>

        <!-- MRP Matrix Table -->
        <div class="flex-1 overflow-auto p-8 relative z-10 custom-scrollbar">
          <div
            class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl shadow-3xl border border-white dark:border-slate-800 overflow-hidden min-w-max">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-slate-900 text-white font-poppins">
                  <th class="p-8 sticky left-0 bg-slate-900 z-30 w-72 border-r border-white/5 shadow-2xl">
                    <div class="flex items-center gap-3">
                      <MatrixIcon class="w-5 h-5 text-amani-accent" />
                      <span class="text-[10px] font-black uppercase tracking-[0.3em]">Matrice MRP 2026</span>
                    </div>
                  </th>
                  <th v-for="(res, i) in calculsMRP" :key="i"
                    class="p-8 text-center border-l border-white/5 min-w-[220px]">
                    <span class="text-[11px] font-black uppercase tracking-widest">{{ res.nomMois }}</span>
                  </th>
                </tr>
              </thead>
              <tbody class="font-black text-xs">

                <tr class="group hover:bg-amani-primary/[0.02] transition-colors">
                  <td
                    class="p-6 sticky left-0 bg-white/95 dark:bg-slate-900/95 z-20 border-b border-slate-50 dark:border-slate-800 shadow-xl border-r border-slate-100 dark:border-slate-700">
                    <div class="flex items-center gap-3 text-amani-primary">
                      <PackageSearch class="w-4 h-4" />
                      <span class="text-[9px] uppercase tracking-widest">Stock Disponible (M)</span>
                    </div>
                  </td>
                  <td v-for="(res, i) in calculsMRP" :key="i"
                    class="p-6 border-b border-slate-50 dark:border-slate-800 border-l border-slate-50 dark:border-slate-800 text-center text-slate-900 dark:text-white font-poppins text-lg">
                    {{ res.stockDisponibleInitial.toLocaleString() }}
                  </td>
                </tr>

                <tr class="bg-emerald-50/20 dark:bg-emerald-900/5 group hover:bg-emerald-50/40 transition-colors">
                  <td
                    class="p-6 sticky left-0 bg-white/95 dark:bg-slate-900/95 z-20 border-b border-slate-50 dark:border-slate-800 shadow-xl border-r border-slate-100 dark:border-slate-700">
                    <div class="flex items-center gap-3 text-emerald-600">
                      <Download class="w-4 h-4" />
                      <span class="text-[9px] uppercase tracking-widest">Entrées Réelles (+)</span>
                    </div>
                  </td>
                  <td v-for="(res, i) in calculsMRP" :key="i"
                    class="p-6 border-b border-slate-50 dark:border-slate-800 border-l border-slate-50 dark:border-slate-800 text-center">
                    <div class="relative group/input max-w-[140px] mx-auto">
                      <input type="number" v-model.number="pgaSelectionne.donneesPeriodiques[i].reception"
                        class="w-full text-center font-black text-emerald-600 bg-white dark:bg-slate-800 rounded-xl p-3 border-2 border-transparent focus:border-emerald-400 outline-none transition-all shadow-inner font-poppins" />
                    </div>
                  </td>
                </tr>

                <tr class="group hover:bg-rose-50/20 transition-colors">
                  <td
                    class="p-6 sticky left-0 bg-white/95 dark:bg-slate-900/95 z-20 border-b border-slate-50 dark:border-slate-800 shadow-xl border-r border-slate-100 dark:border-slate-700">
                    <div class="flex items-center gap-3 text-rose-500">
                      <Upload class="w-4 h-4" />
                      <span class="text-[9px] uppercase tracking-widest">Sorties Prévues (-)</span>
                    </div>
                  </td>
                  <td v-for="(res, i) in calculsMRP" :key="i"
                    class="p-6 border-b border-slate-50 dark:border-slate-800 border-l border-slate-50 dark:border-slate-800 text-center">
                    <div class="flex flex-col items-center gap-2">
                      <input type="number" v-model.number="pgaSelectionne.donneesPeriodiques[i].mvj"
                        class="w-24 text-center font-black text-rose-500 bg-slate-100/50 dark:bg-slate-800 rounded-xl p-3 border-2 border-transparent focus:border-rose-400 outline-none transition-all font-poppins" />
                      <span class="text-[8px] text-slate-400 uppercase tracking-tighter font-black">Besoin : {{
                        res.sortiesMois.toLocaleString() }}</span>
                    </div>
                  </td>
                </tr>

                <tr class="bg-slate-50 dark:bg-slate-800/30">
                  <td
                    class="p-6 sticky left-0 bg-slate-50 dark:bg-slate-900/95 z-20 border-b border-slate-100 dark:border-slate-800 shadow-xl border-r border-slate-100 dark:border-slate-700">
                    <div class="flex items-center gap-3 text-slate-400">
                      <CalculatorIcon class="w-4 h-4" />
                      <span class="text-[9px] uppercase tracking-widest">Stock Restant (Fin M)</span>
                    </div>
                  </td>
                  <td v-for="(res, i) in calculsMRP" :key="i"
                    class="p-6 border-b border-slate-100 dark:border-slate-800 border-l border-slate-100 dark:border-slate-800 text-center font-poppins text-lg"
                    :class="res.stockFinal < 0 ? 'text-rose-500 animate-pulse' : 'text-slate-900 dark:text-white'">
                    {{ res.stockFinal.toLocaleString() }}
                  </td>
                </tr>

                <tr class="bg-amber-50/20 dark:bg-amber-900/10 group">
                  <td
                    class="p-6 sticky left-0 bg-white/95 dark:bg-slate-900/95 z-20 border-b border-slate-50 dark:border-slate-800 shadow-xl border-r border-slate-100 dark:border-slate-700">
                    <div class="flex items-center gap-3 text-amber-600">
                      <ShieldCheck class="w-4 h-4" />
                      <span class="text-[9px] uppercase tracking-widest">Couverture Futurs</span>
                    </div>
                  </td>
                  <td v-for="(res, i) in calculsMRP" :key="i"
                    class="p-6 border-b border-slate-50 dark:border-slate-800 border-l border-slate-50 dark:border-slate-800 text-center">
                    <div v-if="i < 11" class="flex flex-col items-center">
                      <span class="text-base font-black font-poppins"
                        :class="res.joursCouvertureFutur < 30 ? 'text-amani-accent' : 'text-emerald-500'">
                        {{ res.joursCouvertureFutur }} jours
                      </span>
                      <span class="text-[8px] font-black uppercase opacity-40 mt-1 tracking-tighter">Stock pour {{
                        res.nomMoisSuivant }}</span>
                    </div>
                    <span v-else class="text-[9px] opacity-10">FIN CYCLE</span>
                  </td>
                </tr>

                <tr class="bg-amani-primary/[0.03] group">
                  <td
                    class="p-6 sticky left-0 bg-white/95 dark:bg-slate-900/95 z-20 border-b border-slate-50 dark:border-slate-800 shadow-xl border-r border-slate-100 dark:border-slate-700">
                    <div class="flex items-center gap-3 text-amani-primary">
                      <Zap class="w-4 h-4" />
                      <span class="text-[9px] uppercase tracking-widest">Simulation Commande</span>
                    </div>
                  </td>
                  <td v-for="(res, i) in calculsMRP" :key="i"
                    class="p-6 border-b border-slate-50 dark:border-slate-800 border-l border-slate-50 dark:border-slate-800 text-center">
                    <div class="flex flex-col gap-3 max-w-[160px] mx-auto">
                      <div
                        class="flex items-center gap-2 bg-white dark:bg-slate-800 p-2 rounded-xl border border-slate-100 dark:border-slate-700 shadow-inner group/val">
                        <span
                          class="text-[8px] font-black text-slate-400 group-hover/val:text-amani-primary transition-colors">JOUR</span>
                        <input type="number" v-model.number="pgaSelectionne.donneesPeriodiques[i].jourCommande" min="0"
                          max="31"
                          class="w-full text-center font-black bg-transparent outline-none text-[11px] font-poppins">
                      </div>
                      <div
                        class="flex items-center gap-2 bg-white dark:bg-slate-800 p-2 rounded-xl border border-slate-100 dark:border-slate-700 shadow-inner group/val">
                        <span
                          class="text-[8px] font-black text-slate-400 group-hover/val:text-amani-accent transition-colors">QTY</span>
                        <input type="number" v-model.number="pgaSelectionne.donneesPeriodiques[i].qteCommande"
                          class="w-full text-center font-black text-amani-accent bg-transparent outline-none text-[11px] font-poppins">
                      </div>
                    </div>
                  </td>
                </tr>

                <tr class="bg-white dark:bg-slate-950">
                  <td
                    class="p-6 border-b border-slate-50 dark:border-slate-800 sticky left-0 bg-white/95 dark:bg-slate-900/95 z-20 border-r border-slate-100 dark:border-slate-700 shadow-xl">
                    <div class="flex items-center gap-3 text-slate-400">
                      <MousePointerClick class="w-4 h-4" />
                      <span class="text-[9px] uppercase tracking-widest">Plan d'Action Optimal</span>
                    </div>
                  </td>
                  <td v-for="(res, i) in calculsMRP" :key="i"
                    class="p-6 border-b border-slate-50 dark:border-slate-800 border-l border-slate-50 dark:border-slate-800 text-center">

                    <div v-if="res.besoinLancement"
                      :class="i === 0 ? 'bg-rose-500 text-white shadow-[0_0_20px_rgba(244,63,94,0.3)] animate-pulse' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'"
                      class="p-4 rounded-xl border border-transparent transition-all group/action">
                      <p class="text-[8px] font-black uppercase tracking-[0.2em] opacity-60">Suggestion MRP</p>
                      <p class="text-[11px] font-black uppercase mt-1 font-poppins">Dès le : {{ res.dateAction }}</p>
                    </div>

                    <div v-if="res.receptionSimulee > 0"
                      class="mt-3 bg-emerald-500 text-white p-4 rounded-xl shadow-xl shadow-emerald-500/20 transform hover:scale-105 transition-all">
                      <p
                        class="text-[8px] font-black uppercase tracking-widest opacity-60 flex items-center justify-center gap-2">
                        <Truck class="w-3 h-3" /> Arrivée Prévue
                      </p>
                      <p class="text-xs font-black uppercase mt-1 font-poppins">+{{
                        res.receptionSimulee.toLocaleString() }}</p>
                    </div>

                    <div v-else-if="!res.besoinLancement"
                      class="text-[9px] font-black text-slate-200 dark:text-slate-800 uppercase  tracking-tighter">
                      No Action
                    </div>
                  </td>
                </tr>

                <!-- FINANCE TRACKER -->
                <tr class="bg-slate-50 dark:bg-slate-800/50">
                  <td colspan="100" class="p-6 text-center">
                    <div class="flex items-center justify-center gap-6">
                      <div class="h-px bg-slate-100 dark:bg-slate-700 flex-1"></div>
                      <span
                        class="text-[10px] font-black uppercase tracking-[0.6em] text-slate-400 font-poppins">Structure
                        des Coûts Prévisionnels</span>
                      <div class="h-px bg-slate-100 dark:bg-slate-700 flex-1"></div>
                    </div>
                  </td>
                </tr>

                <tr class="group hover:bg-emerald-50/10 transition-colors">
                  <td
                    class="p-6 sticky left-0 bg-white/95 dark:bg-slate-900/95 z-20 border-b border-slate-50 dark:border-slate-800 shadow-xl border-r border-slate-100 dark:border-slate-700">
                    <div class="flex items-center gap-3 text-emerald-600">
                      <DollarSign class="w-4 h-4" />
                      <span class="text-[9px] uppercase tracking-widest">Investissement Achat</span>
                    </div>
                  </td>
                  <td v-for="(res, i) in calculsMRP" :key="i"
                    class="p-6 border-b border-slate-50 dark:border-slate-800 border-l border-slate-50 dark:border-slate-800 text-center">
                    <div v-if="res.prixAchatBase > 0" class="flex flex-col">
                      <span class="text-sm font-black text-slate-900 dark:text-white font-poppins">{{
                        res.prixAchatBase.toLocaleString() }}$</span>
                      <span class="text-[8px] font-black opacity-40 uppercase mt-1">@ {{
                        pgaSelectionne.prixAchatUnitaire }}$/unit</span>
                    </div>
                    <span v-else class="opacity-10">-</span>
                  </td>
                </tr>

                <tr class="group hover:bg-amani-primary/5 transition-colors">
                  <td
                    class="p-6 sticky left-0 bg-white/95 dark:bg-slate-900/95 z-20 border-b border-slate-50 dark:border-slate-800 shadow-xl border-r border-slate-100 dark:border-slate-700">
                    <div class="flex items-center gap-3 text-amani-primary">
                      <Globe class="w-4 h-4" />
                      <span class="text-[9px] uppercase tracking-widest">Logistique & Volume</span>
                    </div>
                  </td>
                  <td v-for="(res, i) in calculsMRP" :key="i"
                    class="p-6 border-b border-slate-50 dark:border-slate-800 border-l border-slate-50 dark:border-slate-800 text-center">
                    <div v-if="res.chargesLog > 0" class="flex flex-col">
                      <span class="text-sm font-black text-amani-primary font-poppins">+ {{
                        res.chargesLog.toLocaleString() }}$</span>
                      <span class="text-[8px] font-black opacity-40 uppercase mt-1">Base Volumétrique</span>
                    </div>
                    <span v-else class="opacity-10">-</span>
                  </td>
                </tr>

                <!-- DYNAMIC EXTRA CHARGES -->
                <tr v-for="(chargeType, cIndex) in pgaSelectionne.autresCharges" :key="chargeType.id"
                  class="group hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                  <td
                    class="p-6 sticky left-0 bg-white/95 dark:bg-slate-900/95 z-20 border-b border-slate-50 dark:border-slate-800 shadow-xl border-r border-slate-100 dark:border-slate-700 ">
                    <div class="flex items-center gap-3 text-slate-500">
                      <div class="w-2 h-2 bg-amani-accent rounded-full"></div>
                      <span class="text-[9px] uppercase tracking-widest">{{ chargeType.nom || 'Frais Divers' }}</span>
                    </div>
                  </td>
                  <td v-for="(res, i) in calculsMRP" :key="i"
                    class="p-6 border-b border-slate-50 dark:border-slate-800 border-l border-slate-50 dark:border-slate-800 text-center">
                    <div v-if="res.detailAutresCharges && res.detailAutresCharges[cIndex]"
                      class="flex flex-col items-center gap-2">
                      <div
                        class="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-100 dark:border-slate-700 group/field">
                        <input type="number"
                          v-model.number="pgaSelectionne.donneesPeriodiques[i].chargesRates[chargeType.id]"
                          class="w-12 text-center text-[10px] font-black text-amani-primary bg-transparent outline-none font-poppins"
                          step="0.1">
                        <span class="text-[8px] font-black text-slate-300">/ unit</span>
                      </div>
                      <div v-if="res.detailAutresCharges[cIndex].valeur > 0" class="mt-1">
                        <span class="text-[11px] font-black text-slate-800 dark:text-white font-poppins">+ {{
                          res.detailAutresCharges[cIndex].valeur.toLocaleString() }}$</span>
                      </div>
                    </div>
                    <span v-else class="opacity-10">-</span>
                  </td>
                </tr>

                <tr class="bg-amani-primary text-white font-poppins">
                  <td
                    class="p-8 sticky left-0 bg-amani-primary z-20 border-b border-white/10 shadow-2xl border-r border-white/10">
                    <div class="flex items-center gap-3">
                      <Activity class="w-5 h-5 text-amani-accent" />
                      <span class="text-[10px] font-black uppercase tracking-[0.3em]">Coût de Revient Unitaire</span>
                    </div>
                  </td>
                  <td v-for="(res, i) in calculsMRP" :key="i"
                    class="p-8 border-b border-white/10 border-l border-white/10 text-center">
                    <div v-if="res.coutRevientUnitaire > 0" class="flex flex-col items-center gap-2">
                      <span class="text-2xl font-black">{{ res.coutRevientUnitaire.toFixed(2) }}$</span>
                      <span class="text-[9px] font-black uppercase bg-white/20 px-3 py-1 rounded-xl shadow-inner">Delta:
                        +{{ res.difference.toFixed(2) }}$</span>
                    </div>
                    <span v-else class="opacity-30">EN ATTENTE</span>
                  </td>
                </tr>

              </tbody>
            </table>
          </div>
        </div>
      </template>

      <!-- Empty State -->
      <div v-else class="flex-1 flex flex-col items-center justify-center opacity-30 group">
        <div class="relative">
          <LayoutDashboard class="w-40 h-40 group-hover:scale-110 transition-transform duration-1000" />
          <div class="absolute inset-0 bg-amani-primary blur-3xl opacity-10"></div>
        </div>
        <p class="text-xl font-black uppercase tracking-[1em] mt-10 font-poppins">Sélectionnez un Plan</p>
      </div>
    </main>

    <!-- Modal de Configuration -->
    <Transition name="fade">
      <div v-if="modal.ouvert"
        class="fixed inset-0 bg-slate-950/90 backdrop-blur-2xl z-[100] flex items-center justify-center p-6">
        <div
          class="bg-white dark:bg-slate-900 w-full max-w-5xl rounded-xl shadow-3xl overflow-hidden border border-white dark:border-slate-800 animate-in zoom-in-95 duration-300 font-inter">

          <header class="p-10 bg-slate-900 text-white flex justify-between items-center relative overflow-hidden">
            <div class="absolute inset-0 bg-gradient-to-r from-amani-primary/20 to-transparent"></div>
            <div class="relative z-10 flex items-center gap-6">
              <div
                class="w-14 h-14 bg-amani-primary rounded-xl flex items-center justify-center shadow-2xl shadow-amani-primary/20">
                <Settings class="w-8 h-8" />
              </div>
              <div>
                <h3 class="text-3xl font-black font-poppins uppercase tracking-tighter leading-none">Configuration <span
                    class="text-amani-accent">Delta 2</span></h3>
                <p class="text-[9px] font-black uppercase tracking-[0.3em] opacity-60 mt-2">Paramétrage MRP Stratégique
                </p>
              </div>
            </div>
            <button @click="modal.ouvert = false" class="p-4 hover:bg-white/10 rounded-xl transition-all relative z-10">
              <X class="w-8 h-8" />
            </button>
          </header>

          <div class="p-12 grid grid-cols-1 md:grid-cols-3 gap-12 max-h-[60vh] overflow-y-auto custom-scrollbar">

            <div class="space-y-8">
              <h4
                class="text-[10px] font-black text-amani-primary uppercase tracking-[0.3em] font-poppins border-b-2 border-amani-primary/10 pb-4">
                Identité Produit</h4>
              <div class="space-y-6">
                <div class="space-y-2">
                  <label class="text-[9px] font-black uppercase text-slate-400 ml-4 font-poppins">Nomination</label>
                  <input v-model="modal.data.titre" placeholder="Désignation..."
                    class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent rounded-xl font-black text-sm focus:border-amani-primary transition-all dark:text-white" />
                </div>
                <div class="space-y-2">
                  <label class="text-[9px] font-black uppercase text-slate-400 ml-4 font-poppins">Catégorie de
                    Flux</label>
                  <select v-model="modal.data.typeInput"
                    class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent rounded-xl font-black text-sm focus:border-amani-primary transition-all dark:text-white appearance-none cursor-pointer">
                    <option v-for="opt in optionsInput" :key="opt" :value="opt">{{ opt }}</option>
                  </select>
                </div>
              </div>
            </div>

            <div class="space-y-8 border-x-2 border-slate-50 dark:border-slate-800 px-8">
              <h4
                class="text-[10px] font-black text-amani-accent uppercase tracking-[0.3em] font-poppins border-b-2 border-amani-accent/10 pb-4">
                Logistique & Cycle</h4>
              <div class="grid grid-cols-2 gap-6">
                <div class="space-y-2">
                  <label class="text-[9px] font-black uppercase text-slate-400 ml-4">Lead Time (j)</label>
                  <input v-model.number="modal.data.leadTime" type="number"
                    class="w-full p-5 bg-orange-50 dark:bg-orange-950/20 text-amani-accent border-2 border-transparent rounded-xl font-black text-sm focus:border-amani-accent transition-all" />
                </div>
                <div class="space-y-2">
                  <label class="text-[9px] font-black uppercase text-slate-400 ml-4">Rappel (j)</label>
                  <input v-model.number="modal.data.dureeProcessus" type="number"
                    class="w-full p-5 bg-orange-50 dark:bg-orange-950/20 text-amani-accent border-2 border-transparent rounded-xl font-black text-sm focus:border-amani-accent transition-all" />
                </div>
              </div>
              <div class="space-y-2 pt-4">
                <label class="text-[9px] font-black uppercase text-slate-400 ml-4">Stock de Sécurité</label>
                <input v-model.number="modal.data.stockSecurite" type="number"
                  class="w-full p-5 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 border-2 border-transparent rounded-xl font-black text-sm focus:border-emerald-500 transition-all" />
              </div>
            </div>

            <div class="space-y-8">
              <h4
                class="text-[10px] font-black text-emerald-500 uppercase tracking-[0.3em] font-poppins border-b-2 border-emerald-500/10 pb-4">
                Paramètres de Coût</h4>
              <div class="grid grid-cols-2 gap-6">
                <div class="space-y-2">
                  <label class="text-[9px] font-black uppercase text-slate-400 ml-4">P.A. Unit ($)</label>
                  <input v-model.number="modal.data.prixAchatUnitaire" type="number"
                    class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent rounded-xl font-black text-sm focus:border-amani-primary transition-all dark:text-white" />
                </div>
                <div class="space-y-2">
                  <label class="text-[9px] font-black uppercase text-slate-400 ml-4">Volume (m³)</label>
                  <input v-model.number="modal.data.volumeProduit" type="number" step="0.01"
                    class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent rounded-xl font-black text-sm focus:border-amani-primary transition-all dark:text-white" />
                </div>
              </div>
              <div class="grid grid-cols-2 gap-6">
                <div class="space-y-2">
                  <label class="text-[9px] font-black uppercase text-slate-400 ml-4">Charge / Unit</label>
                  <input v-model.number="modal.data.chargeUnitaire" type="number"
                    class="w-full p-5 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 border-2 border-transparent rounded-xl font-black text-sm focus:border-emerald-500 transition-all" />
                </div>
                <div class="space-y-2">
                  <label class="text-[9px] font-black uppercase text-slate-400 ml-4">Charge / m³</label>
                  <input v-model.number="modal.data.chargeVolume" type="number"
                    class="w-full p-5 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 border-2 border-transparent rounded-xl font-black text-sm focus:border-emerald-500 transition-all" />
                </div>
              </div>
            </div>
          </div>

          <div
            class="px-12 py-10 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-6 relative">
            <button @click="modal.ouvert = false"
              class="px-8 py-5 text-[11px] font-black uppercase text-slate-400 hover:text-rose-500 transition-colors font-poppins">Annuler</button>
            <button @click="sauvegarderPGA"
              class="px-16 py-5 bg-amani-primary text-white rounded-xl font-black text-[11px] uppercase tracking-widest shadow-3xl shadow-amani-primary/40 hover:scale-105 active:scale-95 transition-all font-poppins flex items-center gap-4">
              <Check class="w-5 h-5" />
              Valider Delta 2
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue';
import {
  Plus,
  Clock,
  AlertTriangle,
  Settings,
  Zap,
  TrendingUp,
  RefreshCw,
  ShieldCheck,
  Download,
  Upload,
  DollarSign,
  Globe,
  Activity,
  X,
  Check,
  Layers,
  PackageSearch,
  LayoutDashboard,
  MousePointerClick,
  Calculator as CalculatorIcon,
  Grid as MatrixIcon
} from 'lucide-vue-next';

const optionsInput = ["Budget de vente", "Plan de production", "Maintenance"];
const listePGA = ref([]);
const pgaSelectionne = ref(null);
const modal = reactive({ ouvert: false, mode: 'creation', data: {} });

const calculsMRP = computed(() => {
  if (!pgaSelectionne.value) return [];
  const pga = pgaSelectionne.value;
  const results = [];
  const annee = 2026;
  const delaiTotal = pga.leadTime + pga.dureeProcessus;

  let stockReporte = 0;
  const moisInfos = [
    { nom: "Janvier", jours: 31 }, { nom: "Février", jours: 28 }, { nom: "Mars", jours: 31 },
    { nom: "Avril", jours: 30 }, { nom: "Mai", jours: 31 }, { nom: "Juin", jours: 30 },
    { nom: "Juillet", jours: 31 }, { nom: "Août", jours: 31 }, { nom: "Septembre", jours: 30 },
    { nom: "Octobre", jours: 31 }, { nom: "Novembre", jours: 30 }, { nom: "Décembre", jours: 31 }
  ];

  const analysePreliminaire = moisInfos.map((m, i) => {
    let simulatedReceptionThisMonth = 0;
    pga.donneesPeriodiques.forEach((prevDp, prevIdx) => {
      if (prevDp.jourCommande > 0 && prevDp.qteCommande > 0) {
        const launchDate = new Date(annee, prevIdx, prevDp.jourCommande);
        const arrivalDate = new Date(launchDate);
        arrivalDate.setDate(arrivalDate.getDate() + delaiTotal);
        if (arrivalDate.getFullYear() === annee && arrivalDate.getMonth() === i) {
          simulatedReceptionThisMonth += prevDp.qteCommande;
        }
      }
    });

    const init = stockReporte;
    const receptionTotale = (pga.donneesPeriodiques[i].reception || 0) + simulatedReceptionThisMonth;
    const sorties = (pga.donneesPeriodiques[i].mvj || 0) * m.jours;
    const final = (init + receptionTotale) - sorties;
    stockReporte = final;

    return {
      nomMois: m.nom,
      stockDisponibleInitial: init,
      stockFinal: final,
      sortiesMois: sorties,
      mvj: pga.donneesPeriodiques[i].mvj || 0,
      receptionSimulee: simulatedReceptionThisMonth
    };
  });

  analysePreliminaire.forEach((mois, i) => {
    let besoinLancement = false;
    let dateAction = "";
    let joursCouvertureFutur = 0;
    let nomMoisSuivant = "";

    if (i < 11) {
      const moisSuivant = analysePreliminaire[i + 1];
      nomMoisSuivant = moisSuivant.nomMois;
      if (mois.stockFinal > 0 && moisSuivant.mvj > 0) {
        joursCouvertureFutur = Math.floor(mois.stockFinal / moisSuivant.mvj);
      } else if (mois.stockFinal <= 0) {
        joursCouvertureFutur = 0;
      } else {
        joursCouvertureFutur = 99;
      }
      const dateRupture = new Date(annee, i + 1, 1);
      dateRupture.setDate(dateRupture.getDate() + joursCouvertureFutur);
      const dateCommandeAction = new Date(dateRupture);
      dateCommandeAction.setDate(dateCommandeAction.getDate() - delaiTotal);

      if (dateCommandeAction.getMonth() === i) {
        besoinLancement = true;
        dateAction = dateCommandeAction.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
      } else if (dateCommandeAction.getTime() < new Date(annee, i, 1).getTime() && joursCouvertureFutur < 30) {
        besoinLancement = true;
        dateAction = "URGENT";
      }
    }
    results.push({ ...mois, besoinLancement, dateAction, joursCouvertureFutur, nomMoisSuivant });
  });

  analysePreliminaire.forEach((mois, i) => {
    const qty = pga.donneesPeriodiques[i].reception || 0;
    const prixAchatBase = qty * (pga.prixAchatUnitaire || 0);
    const chargesLog = (qty * (pga.chargeUnitaire || 0)) + (qty * (pga.volumeProduit || 0) * (pga.chargeVolume || 0));
    const detailAutresCharges = (pga.autresCharges || []).map(c => {
      const monthlyRate = pga.donneesPeriodiques[i].chargesRates?.[c.id];
      const taux = (monthlyRate !== undefined && monthlyRate !== null) ? monthlyRate : (c.montantUnitaire || 0);
      return { id: c.id, nom: c.nom || 'Sans nom', valeur: qty * taux, taux: taux };
    });
    const totalAutres = detailAutresCharges.reduce((acc, curr) => acc + curr.valeur, 0);
    const coutTotalMois = prixAchatBase + chargesLog + totalAutres;
    const coutRevientUnitaire = qty > 0 ? coutTotalMois / qty : 0;
    const difference = coutRevientUnitaire > 0 ? coutRevientUnitaire - (pga.prixAchatUnitaire || 0) : 0;

    results[i] = { ...results[i], prixAchatBase, chargesLog, detailAutresCharges, totalAutres, coutTotalMois, coutRevientUnitaire, difference };
  });

  return results;
});

const alerteFlash = computed(() => {
  const imminente = calculsMRP.value.find(r => r.besoinLancement);
  return imminente ? `${imminente.dateAction} (${imminente.nomMois})` : "Stock Sécurisé";
});

const ouvrirModal = (mode, pga = null) => {
  modal.mode = mode;
  modal.data = pga ? JSON.parse(JSON.stringify(pga)) : {
    titre: '', typeInput: optionsInput[0], leadTime: 10, dureeProcessus: 3,
    stockSecurite: 0, jourDebutMois: 1, prixAchatUnitaire: 0, chargeUnitaire: 0,
    chargeVolume: 0, volumeProduit: 0.1, autresCharges: []
  };
  if (pga) {
    if (!modal.data.autresCharges) modal.data.autresCharges = [];
    modal.data.donneesPeriodiques.forEach(dp => { if (!dp.chargesRates) dp.chargesRates = {}; });
  }
  modal.ouvert = true;
};

const sauvegarderPGA = () => {
  if (modal.mode === 'creation') {
    const n = {
      ...modal.data, id: Date.now(),
      donneesPeriodiques: Array.from({ length: 12 }, () => ({
        mvj: 0, reception: 0, jourCommande: 0, qteCommande: 0, chargesRates: {}
      }))
    };
    listePGA.value.push(n); pgaSelectionne.value = n;
  } else {
    const idx = listePGA.value.findIndex(p => p.id === modal.data.id);
    listePGA.value[idx] = JSON.parse(JSON.stringify(modal.data));
    pgaSelectionne.value = listePGA.value[idx];
  }
  modal.ouvert = false;
};
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(63, 94, 181, 0.1);
  border-radius: 12px;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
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
</style>
