<template>
  <div class="h-screen w-full font-inter bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex overflow-hidden transition-colors duration-300">

    <!-- Left Sidebar: Shipments List -->
    <aside class="w-[400px] border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col no-print shadow-2xl z-20 transition-all duration-500">
      <div class="p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50">
          <div class="flex items-center gap-3">
              <div class="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow group">
                  <Truck class="w-5 h-5 group-hover:scale-110 transition-transform" />
              </div>
              <div>
                  <h2 class="text-sm font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none">Expéditions</h2>
                  <p class="text-[8px] text-slate-400 font-black uppercase tracking-widest mt-1 font-poppins">Validation Flux Sortants</p>
              </div>
          </div>
      </div>

      <div class="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
          <div v-for="facture in facturesSource" :key="facture.id" @click="chargerFacture(facture)"
            :class="factureSelectionnee?.id === facture.id 
                ? 'bg-emerald-500/5 border-emerald-500 shadow scale-[1.02]' 
                : 'bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700 hover:border-emerald-500/30 hover:scale-[1.01]'"
            class="p-4 rounded-2xl border-2 cursor-pointer transition-all duration-500 group relative overflow-hidden">
            
            <div class="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.02] to-transparent pointer-events-none"></div>
            
            <div class="flex justify-between items-start mb-2 relative z-10">
                <span class="text-[9px] font-black text-emerald-600 dark:text-emerald-400 font-poppins">{{ facture.numero }}</span>
                <span :class="getStatusClass(facture.statut)" class="text-[7px] px-2 py-0.5 rounded-lg font-black uppercase tracking-widest border border-emerald-500/10">
                    {{ facture.statut }}
                </span>
            </div>
            <div class="text-[11px] font-black uppercase text-slate-800 dark:text-white font-poppins line-clamp-1 group-hover:text-emerald-600 transition-colors leading-none tracking-tighter">{{ facture.client }}</div>
            <div class="flex items-center gap-2 mt-2 text-[8px] text-slate-400 font-black uppercase tracking-widest font-poppins">
                <MapPin class="w-3 h-3 text-rose-500 opacity-60" />
                <span>{{ facture.immobilierCible }}</span>
            </div>
          </div>
      </div>
    </aside>

    <!-- Main Content: Shipment Detail -->
    <main class="flex-1 overflow-y-auto p-4 bg-slate-50 dark:bg-slate-950 custom-scrollbar relative">
      <div v-if="factureSelectionnee" class="max-w-6xl mx-auto space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300 ease-out">

        <!-- Top Header Card -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
            <div class="lg:col-span-8 space-y-2">
                <div class="flex items-center gap-2">
                    <span class="px-3 py-1 bg-emerald-500 text-white text-[7px] font-black rounded-lg uppercase tracking-widest shadow font-poppins animate-pulse">Flux Actif</span>
                    <span class="text-slate-400 font-black text-[8px] uppercase tracking-[0.3em] font-poppins">{{ factureSelectionnee.id_pa }}</span>
                </div>
                <h1 class="text-2xl lg:text-3xl font-black tracking-tighter text-slate-900 dark:text-white font-poppins leading-none">{{ factureSelectionnee.numero }}</h1>
                <p class="text-slate-500 font-black text-[8px] uppercase tracking-widest font-poppins">Destinataire : <span class="text-amani-primary">{{ factureSelectionnee.client }}</span></p>
            </div>

            <div class="lg:col-span-4 h-32 bg-white dark:bg-slate-900 rounded-2xl border border-white dark:border-slate-800 overflow-hidden no-print relative shadow group">
                <div id="map" class="h-full w-full z-0 group-hover:scale-110 transition-transform duration-1000"></div>
                <div class="absolute inset-0 bg-gradient-to-t from-slate-900/40 pointer-events-none"></div>
                <div class="absolute bottom-4 left-4 z-10 flex items-center gap-2 px-4 py-2 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md rounded-xl border border-white/20 shadow-xl">
                    <MapPin class="w-4 h-4 text-rose-500" />
                    <span class="text-[10px] font-black uppercase text-slate-800 dark:text-white font-poppins">{{ factureSelectionnee.immobilierCible }}</span>
                </div>
            </div>
        </div>

        <!-- Section Tabs -->
        <div class="flex gap-2 p-1.5 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-white dark:border-slate-800 shadow no-print">
          <button v-for="(tab, key) in sectionTabs" :key="key" @click="currentSection = key"
            :class="currentSection === key ? 'bg-amani-primary text-white shadow-lg shadow-amani-primary/20' : 'text-slate-500 hover:text-amani-primary hover:bg-amani-primary/5'"
            class="flex-1 flex items-center justify-center gap-3 px-6 py-3 text-[10px] font-black uppercase tracking-widest transition-all duration-500 rounded-xl font-poppins">
            <component :is="tab.icon" class="w-4 h-4" />
            {{ tab.label }}
          </button>
        </div>

        <!-- Plan de Livraison -->
        <div v-if="currentSection === 'plan'" class="space-y-6 animate-in fade-in duration-300">

          <!-- Proforma Invoice Selector -->
          <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-white dark:border-slate-800 shadow overflow-hidden">
            <div class="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3 bg-slate-50/50 dark:bg-slate-950/50">
              <div class="w-8 h-8 bg-amani-primary text-white rounded-lg flex items-center justify-center shadow">
                <FileText class="w-4 h-4" />
              </div>
              <h4 class="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 font-poppins">Facture Proforma &amp; Plan de Livraison</h4>
            </div>
            <div class="p-6 space-y-6">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="space-y-2">
                  <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-1">Facture Proforma</label>
                  <select v-model="plan.proformaRef"
                    class="w-full bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-xl px-5 py-4 text-xs font-black uppercase tracking-widest outline-none transition-all shadow-inner dark:text-white appearance-none cursor-pointer">
                    <option disabled value="">Sélectionner une proforma...</option>
                    <option v-for="pf in proformasList" :key="pf.ref" :value="pf.ref">{{ pf.ref }} — {{ pf.client }}</option>
                  </select>
                </div>
                <div class="space-y-2">
                  <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-1">Itinéraire</label>
                  <select v-model="plan.itineraryRef"
                    class="w-full bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-xl px-5 py-4 text-xs font-black uppercase tracking-widest outline-none transition-all shadow-inner dark:text-white appearance-none cursor-pointer">
                    <option disabled value="">Sélectionner un itinéraire...</option>
                    <option v-for="it in itinerariesList" :key="it.ref" :value="it.ref">{{ it.label }} ({{ it.distance }})</option>
                  </select>
                </div>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div class="space-y-2">
                  <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-1">Projet</label>
                  <select v-model="plan.projectRef"
                    class="w-full bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-xl px-5 py-4 text-xs font-black uppercase tracking-widest outline-none transition-all shadow-inner dark:text-white appearance-none cursor-pointer">
                    <option disabled value="">Sélectionner un projet...</option>
                    <option v-for="pj in projectsList" :key="pj.ref" :value="pj.ref">{{ pj.name }}</option>
                  </select>
                </div>
                <div class="space-y-2">
                  <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-1">Date de livraison</label>
                  <input type="date" v-model="plan.deliveryDate"
                    class="w-full bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-xl px-5 py-4 text-xs font-black uppercase tracking-widest outline-none transition-all shadow-inner dark:text-white" />
                </div>
                <div class="space-y-2">
                  <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-1">Dépôt de livraison</label>
                  <select v-model="plan.depotRef"
                    class="w-full bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-xl px-5 py-4 text-xs font-black uppercase tracking-widest outline-none transition-all shadow-inner dark:text-white appearance-none cursor-pointer">
                    <option disabled value="">Sélectionner un dépôt...</option>
                    <option v-for="dp in depotsList" :key="dp.ref" :value="dp.ref">{{ dp.name }}</option>
                  </select>
                </div>
              </div>
              <div v-if="selectedProforma" class="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-700/50 flex items-center gap-6">
                <div class="flex items-center gap-3 text-[9px] font-black uppercase tracking-widest text-slate-500 font-poppins">
                  <span>Incoterm : <span class="text-amani-primary">{{ selectedProforma.incoterm }}</span></span>
                  <span class="w-1 h-1 bg-slate-300 rounded-full"></span>
                  <span>Lieu : <span class="text-amani-primary">{{ selectedProforma.place }}</span></span>
                  <span class="w-1 h-1 bg-slate-300 rounded-full"></span>
                  <span>Montant : <span class="text-amani-primary">{{ selectedProforma.amount.toLocaleString() }} $</span></span>
                </div>
              </div>
            </div>
          </div>

          <!-- Batch Articles Table -->
          <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-white dark:border-slate-800 shadow overflow-hidden">
            <div class="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3 bg-slate-50/50 dark:bg-slate-950/50">
              <div class="w-8 h-8 bg-emerald-600 text-white rounded-lg flex items-center justify-center shadow">
                <PackageCheck class="w-4 h-4" />
              </div>
              <h4 class="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 font-poppins">Sélection des articles — lot à livrer</h4>
              <span class="ml-auto text-[8px] font-black text-slate-400 font-poppins bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-lg">{{ plan.batch.length }} article(s)</span>
            </div>
            <div class="overflow-x-auto custom-scrollbar">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="text-slate-400 text-[8px] font-black uppercase tracking-widest bg-slate-50/20 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-800 font-poppins">
                    <th class="p-3 w-12"><input type="checkbox" :checked="allBatchSelected" @change="toggleAllBatch" class="rounded" /></th>
                    <th class="p-3">Article</th>
                    <th class="p-3 text-right">Qté dispo</th>
                    <th class="p-3 text-right">Qté à livrer</th>
                    <th class="p-3 text-right">Prix unitaire</th>
                    <th class="p-3 text-right">Total lot</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
                  <tr v-for="item in planArticles" :key="item.id" class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all">
                    <td class="p-3 text-center">
                      <input type="checkbox" v-model="item.selected" class="rounded" />
                    </td>
                    <td class="p-3">
                      <p class="text-xs font-black text-slate-800 dark:text-white font-poppins">{{ item.name }}</p>
                      <p class="text-[7px] font-black text-slate-400 font-poppins">{{ item.ref }}</p>
                    </td>
                    <td class="p-3 text-right text-xs font-black font-poppins text-slate-400">{{ item.available }}</td>
                    <td class="p-3 text-right">
                      <input type="number" v-model.number="item.qtyToDeliver" :max="item.available" min="0"
                        class="w-24 text-center bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-xl px-3 py-2 text-xs font-black outline-none transition-all shadow-inner dark:text-white" />
                    </td>
                    <td class="p-3 text-right text-xs font-black font-poppins text-slate-900 dark:text-white">{{ item.unitPrice.toLocaleString() }} $</td>
                    <td class="p-3 text-right text-xs font-black font-poppins text-emerald-600">{{ (item.qtyToDeliver * item.unitPrice).toLocaleString() }} $</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Transfer to Depot -->
          <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-white dark:border-slate-800 shadow overflow-hidden">
            <div class="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3 bg-slate-50/50 dark:bg-slate-950/50">
              <div class="w-8 h-8 bg-violet-600 text-white rounded-lg flex items-center justify-center shadow">
                <ArrowRight class="w-4 h-4" />
              </div>
              <h4 class="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 font-poppins">Transfert en dépôt — prix final de livraison</h4>
            </div>
            <div class="p-6 space-y-6">
              <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div class="p-5 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-700/50">
                  <p class="text-[8px] font-black uppercase tracking-widest text-slate-400 font-poppins mb-2">Valeur marchandise</p>
                  <p class="text-2xl font-black font-poppins text-slate-900 dark:text-white">{{ planTotalValue.toLocaleString() }} $</p>
                </div>
                <div class="p-5 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-700/50">
                  <p class="text-[8px] font-black uppercase tracking-widest text-slate-400 font-poppins mb-2">Frais d'approche estimés</p>
                  <p class="text-2xl font-black font-poppins text-amber-600">{{ estimatedFees.toLocaleString() }} $</p>
                </div>
                <div class="p-5 bg-emerald-500/5 rounded-xl border border-emerald-500/20">
                  <p class="text-[8px] font-black uppercase tracking-widest text-emerald-600 font-poppins mb-2">Prix final livraison</p>
                  <p class="text-3xl font-black font-poppins text-emerald-600">{{ finalDeliveryPrice.toLocaleString() }} $</p>
                </div>
              </div>
              <button @click="transferToDepot"
                class="w-full py-5 bg-amani-primary text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-amani-primary/20 hover:scale-[1.01] active:scale-95 transition-all font-poppins flex items-center justify-center gap-4">
                <ArrowRight class="w-5 h-5" /> Transférer en dépôt livraison
              </button>
            </div>
          </div>
        </div>

        <!-- Clients -->
        <div v-if="currentSection === 'clients'" class="space-y-6 animate-in fade-in duration-300">
          <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-white dark:border-slate-800 shadow overflow-hidden">
            <div class="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3 bg-slate-50/50 dark:bg-slate-950/50">
              <div class="w-8 h-8 bg-rose-600 text-white rounded-lg flex items-center justify-center shadow">
                <Truck class="w-4 h-4" />
              </div>
              <h4 class="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 font-poppins">Clients à livrer &amp; lieux de livraison</h4>
            </div>
            <div class="overflow-x-auto custom-scrollbar">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="text-slate-400 text-[8px] font-black uppercase tracking-widest bg-slate-50/20 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-800 font-poppins">
                    <th class="p-3">Client</th>
                    <th class="p-3">Zone géographique</th>
                    <th class="p-3">Lieu de livraison</th>
                    <th class="p-3 text-right">Factures actives</th>
                    <th class="p-3 text-right">Incoterm</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
                  <tr v-for="cl in clientsByZone" :key="cl.id" class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all">
                    <td class="p-3">
                      <p class="text-xs font-black text-slate-900 dark:text-white font-poppins">{{ cl.name }}</p>
                    </td>
                    <td class="p-3">
                      <span class="text-[8px] font-black text-slate-400 font-poppins bg-slate-50 dark:bg-slate-800 px-2 py-0.5 rounded-lg">{{ cl.zone }}</span>
                    </td>
                    <td class="p-3">
                      <p class="text-xs font-black text-slate-800 dark:text-white font-poppins">{{ cl.deliveryPlace }}</p>
                    </td>
                    <td class="p-3 text-right text-xs font-black font-poppins text-slate-900 dark:text-white">{{ cl.activeInvoices }}</td>
                    <td class="p-3 text-right">
                      <span class="text-[8px] font-black text-amani-primary font-poppins bg-amani-primary/5 px-2 py-0.5 rounded-lg border border-amani-primary/10">{{ cl.incoterm }}</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Proforma Invoices List -->
          <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-white dark:border-slate-800 shadow overflow-hidden">
            <div class="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3 bg-slate-50/50 dark:bg-slate-950/50">
              <div class="w-8 h-8 bg-indigo-600 text-white rounded-lg flex items-center justify-center shadow">
                <ClipboardList class="w-4 h-4" />
              </div>
              <h4 class="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 font-poppins">Factures Proforma</h4>
            </div>
            <div class="overflow-x-auto custom-scrollbar">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="text-slate-400 text-[8px] font-black uppercase tracking-widest bg-slate-50/20 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-800 font-poppins">
                    <th class="p-3">Réf.</th>
                    <th class="p-3">Client</th>
                    <th class="p-3">Incoterm</th>
                    <th class="p-3">Lieu livraison</th>
                    <th class="p-3 text-right">Montant</th>
                    <th class="p-3 text-right">Besoins liés</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
                  <tr v-for="pf in proformasList" :key="pf.ref" class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all">
                    <td class="p-3">
                      <span class="text-xs font-black text-slate-900 dark:text-white font-poppins">{{ pf.ref }}</span>
                    </td>
                    <td class="p-3">
                      <p class="text-xs font-black text-slate-800 dark:text-white font-poppins">{{ pf.client }}</p>
                    </td>
                    <td class="p-3">
                      <span class="text-[8px] font-black text-amani-primary font-poppins bg-amani-primary/5 px-2 py-0.5 rounded-lg border border-amani-primary/10">{{ pf.incoterm }}</span>
                    </td>
                    <td class="p-3">
                      <p class="text-xs font-black text-slate-800 dark:text-white font-poppins">{{ pf.place }}</p>
                    </td>
                    <td class="p-3 text-right text-xs font-black font-poppins text-slate-900 dark:text-white">{{ pf.amount.toLocaleString() }} $</td>
                    <td class="p-3 text-right">
                      <span class="text-[8px] font-black text-slate-400 font-poppins">{{ pf.needs }}</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- Documents Transport & Livraison -->
        <div v-if="currentSection === 'documents'" class="space-y-6 animate-in fade-in duration-300">
          <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-white dark:border-slate-800 shadow overflow-hidden">
            <div class="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3 bg-slate-50/50 dark:bg-slate-950/50">
              <div class="w-8 h-8 bg-amani-primary text-white rounded-lg flex items-center justify-center shadow">
                <FileText class="w-4 h-4" />
              </div>
              <h4 class="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 font-poppins">Génération de documents — Transport &amp; Livraison</h4>
            </div>
            <div class="overflow-x-auto custom-scrollbar">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="text-slate-400 text-[8px] font-black uppercase tracking-widest bg-slate-50/20 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-800 font-poppins">
                    <th class="p-3">Document</th>
                    <th class="p-3">Abrév.</th>
                    <th class="p-3">Catégorie</th>
                    <th class="p-3">Description</th>
                    <th class="p-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
                  <tr v-for="doc in transportDocTypes" :key="doc.id" @click="generateTransportDoc(doc.id)"
                    class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all cursor-pointer">
                    <td class="p-3">
                      <div class="flex items-center gap-3">
                        <div class="w-8 h-8 rounded-lg flex items-center justify-center text-white shadow" :class="doc.color">
                          <component :is="doc.icon" class="w-4 h-4" />
                        </div>
                        <p class="text-xs font-black text-slate-900 dark:text-white font-poppins">{{ doc.label }}</p>
                      </div>
                    </td>
                    <td class="p-3">
                      <span class="text-[8px] font-black text-slate-400 font-poppins">{{ doc.abbr }}</span>
                    </td>
                    <td class="p-3">
                      <span class="text-[8px] font-black uppercase tracking-widest font-poppins px-2 py-0.5 rounded-lg border text-slate-500 bg-slate-500/10 border-slate-500/20">{{ doc.category }}</span>
                    </td>
                    <td class="p-3">
                      <p class="text-[8px] text-slate-400 font-medium leading-relaxed">{{ doc.desc }}</p>
                    </td>
                    <td class="p-3 text-right">
                      <span class="px-3 py-1.5 bg-amani-primary/10 text-amani-primary rounded-lg text-[7px] font-black uppercase tracking-widest group-hover:bg-amani-primary group-hover:text-white transition-all border border-amani-primary/20 font-poppins">
                        Générer
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Documents déjà générés -->
          <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-white dark:border-slate-800 shadow overflow-hidden">
            <div class="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3 bg-slate-50/50 dark:bg-slate-950/50">
              <div class="w-8 h-8 bg-emerald-600 text-white rounded-lg flex items-center justify-center shadow">
                <ClipboardList class="w-4 h-4" />
              </div>
              <h4 class="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 font-poppins">Documents générés pour cette expédition</h4>
              <span class="ml-auto text-[8px] font-black text-slate-400 font-poppins bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-lg">{{ linkedDocs.length }} document(s)</span>
            </div>
            <div class="overflow-x-auto custom-scrollbar" v-if="linkedDocs.length > 0">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="text-slate-400 text-[8px] font-black uppercase tracking-widest bg-slate-50/20 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-800 font-poppins">
                    <th class="p-3">Document</th>
                    <th class="p-3">Réf.</th>
                    <th class="p-3">Catégorie</th>
                    <th class="p-3">Date</th>
                    <th class="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
                  <tr v-for="doc in linkedDocs" :key="doc.id" class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all">
                    <td class="p-3">
                      <p class="text-xs font-black text-slate-900 dark:text-white font-poppins">{{ doc.type }}</p>
                    </td>
                    <td class="p-3">
                      <span class="text-[8px] font-black text-slate-400 font-poppins">{{ doc.reference }}</span>
                    </td>
                    <td class="p-3">
                      <span class="text-[8px] font-black uppercase tracking-widest font-poppins px-2 py-0.5 rounded-lg border" :class="doc.category === 'sortie' ? 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20' : 'text-amber-500 bg-amber-500/10 border-amber-500/20'">{{ doc.category }}</span>
                    </td>
                    <td class="p-3 text-[8px] font-black text-slate-400 font-poppins">{{ doc.date }}</td>
                    <td class="p-3 text-right">
                      <button @click="openDocPreviewFromShipment(doc)" class="px-3 py-1.5 bg-amani-primary/10 text-amani-primary rounded-lg text-[7px] font-black uppercase tracking-widest hover:bg-amani-primary hover:text-white transition-all border border-amani-primary/20 font-poppins">
                        <Eye class="w-3 h-3 inline mr-1" /> Voir
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div v-else class="p-10 text-center">
              <p class="text-[8px] text-slate-300 font-black uppercase tracking-widest font-poppins">Aucun document généré — cliquez sur un type ci-dessus pour créer le premier document</p>
            </div>
          </div>
        </div>

        <!-- Exécution (existing content) -->
        <div v-if="currentSection === 'execution'" class="space-y-8">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 no-print">
          <!-- Commercial Dossier -->
          <div class="lg:col-span-6 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-4 rounded-2xl border border-white dark:border-slate-800 shadow space-y-4 group">
            <div class="flex items-center justify-between">
                <h3 class="text-sm font-black uppercase text-slate-800 dark:text-white font-poppins tracking-tighter flex items-center gap-2 leading-none">
                    <div class="w-1 h-4 bg-emerald-500 rounded-full"></div> Dossier d'Expédition
                </h3>
                <button @click="generatePackingList"
                  class="px-4 py-2 bg-emerald-500 text-white rounded-xl text-[7px] font-black uppercase tracking-widest shadow hover:scale-105 active:scale-95 transition-all flex items-center gap-2 font-poppins">
                  <PlusCircle class="w-3 h-3" /> Packing List
                </button>
            </div>

            <div class="space-y-2">
                <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-1">Incoterm de la Vente</label>
                <div class="relative">
                    <select v-model="selectedIncoterm" @change="handleIncotermChange"
                      class="w-full bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-emerald-500 rounded-xl px-4 py-3 text-[9px] font-black uppercase tracking-widest outline-none transition-all shadow-inner dark:text-white appearance-none cursor-pointer">
                      <option v-for="inc in incotermsList" :key="inc" :value="inc">{{ inc }}</option>
                    </select>
                    <p class="mt-2 px-3 py-1.5 bg-emerald-500/10 text-emerald-600 rounded-lg text-[8px] font-black uppercase tracking-widest font-poppins leading-relaxed">{{ getIncotermHelp(selectedIncoterm) }}</p>
                </div>
            </div>

            <div class="space-y-3 pt-4 border-t border-slate-50 dark:border-slate-800/50">
                <p class="text-[8px] font-black uppercase text-slate-400 tracking-widest font-poppins">Documents liés au flux</p>
                <div class="grid grid-cols-1 gap-2">
                    <div v-for="doc in linkedDocs" :key="doc.id"
                      class="flex items-center justify-between bg-slate-50 dark:bg-slate-800 p-3 rounded-xl border border-slate-100 dark:border-slate-700/50 group/doc hover:border-emerald-500/30 transition-all">
                      <div class="flex items-center gap-3">
                        <div class="w-8 h-8 bg-white dark:bg-slate-900 rounded-lg flex items-center justify-center text-emerald-500 shadow-sm">
                            <FileCheck class="w-4 h-4" />
                        </div>
                        <div>
                            <p class="text-[9px] font-black uppercase text-slate-800 dark:text-white font-poppins leading-none">{{ doc.reference }}</p>
                            <p class="text-[7px] text-slate-400 font-black uppercase mt-0.5">{{ doc.date }}</p>
                        </div>
                      </div>
                      <button @click="openDocPreviewFromShipment(doc)" class="w-8 h-8 bg-white dark:bg-slate-900 rounded-lg flex items-center justify-center text-slate-400 hover:text-emerald-500 shadow-sm transition-all">
                        <Eye class="w-4 h-4" />
                      </button>
                    </div>
                    <div v-if="linkedDocs.length === 0"
                      class="text-center p-6 border-2 border-dotted border-slate-100 dark:border-slate-800 rounded-xl text-[8px] font-black uppercase tracking-widest text-slate-300 font-poppins">
                      Aucun document certifié
                    </div>
                </div>
            </div>
          </div>

          <!-- Approach Costs -->
          <div class="lg:col-span-6 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-4 rounded-2xl border border-white dark:border-slate-800 shadow space-y-4">
            <h3 class="text-sm font-black uppercase text-slate-800 dark:text-white font-poppins tracking-tighter flex items-center gap-2 leading-none">
                <div class="w-1 h-4 bg-amani-primary rounded-full"></div> Frais d'approche ({{ selectedIncoterm }})
            </h3>

            <div class="space-y-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
              <div v-for="(charge, idx) in deliveryCharges" :key="idx" class="flex gap-2 items-center group/charge animate-in slide-in-from-right-4 duration-300">
                <div class="flex-1 space-y-1">
                    <input v-model="charge.name" placeholder="Désignation du frais"
                      class="w-full bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-xl px-3 py-2 text-[9px] font-black uppercase tracking-widest outline-none transition-all shadow-inner dark:text-white">
                </div>
                <div class="relative w-28">
                    <input v-model.number="charge.amount" type="number"
                      class="w-full bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-xl pl-3 pr-8 py-2 text-xs font-black font-poppins outline-none transition-all shadow-inner dark:text-white">
                    <span class="absolute right-3 top-1/2 -translate-y-1/2 text-[9px] font-black text-amani-primary">$</span>
                </div>
                <button @click="removeCharge(idx)"
                  class="w-8 h-8 flex items-center justify-center bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white rounded-lg transition-all opacity-0 group-hover/charge:opacity-100 shadow">
                  <X class="w-4 h-4" />
                </button>
              </div>

              <button @click="addCharge"
                class="w-full py-3 border-2 border-dotted border-slate-100 dark:border-slate-800 rounded-xl text-[8px] font-black uppercase tracking-widest text-slate-400 hover:border-amani-primary/30 hover:text-amani-primary transition-all font-poppins">
                + Injecter un nouveau coût
              </button>
            </div>

            <div class="pt-4 border-t border-slate-50 dark:border-slate-800/50 flex justify-between items-center">
              <span class="text-[9px] font-black uppercase text-slate-400 tracking-widest font-poppins">Total Valorisation Flux</span>
              <span class="text-2xl font-black font-poppins text-amani-primary tracking-tighter">{{ totalCharges.toLocaleString() }} <span class="text-sm opacity-30">$</span></span>
            </div>
          </div>
        </div>

        <!-- Products Table Card -->
        <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-white dark:border-slate-800 shadow overflow-hidden relative">
            <div class="p-4 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-950/50 relative z-10">
                <div class="flex items-center gap-3">
                    <div class="w-8 h-8 bg-slate-900 text-white rounded-lg flex items-center justify-center shadow">
                        <ShoppingCart class="w-4 h-4" />
                    </div>
                    <div>
                        <h2 class="text-sm font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins leading-none">Articles à Charger</h2>
                        <p class="text-[7px] text-slate-400 font-black uppercase tracking-widest mt-0.5 font-poppins">Certification de la conformité colis</p>
                    </div>
                </div>
            </div>

            <div class="overflow-x-auto custom-scrollbar relative z-10">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="text-slate-400 text-[8px] font-black uppercase tracking-widest bg-slate-50/20 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-800 font-poppins">
                            <th class="p-3">Désignation & Réf</th>
                            <th class="p-3 text-center">Facturé</th>
                            <th class="p-3 text-center">Chargé</th>
                            <th class="p-3 text-center">Conformité</th>
                            <th class="p-3 text-right">Valorisation HT</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
                        <tr v-for="item in factureSelectionnee.items" :key="item.id"
                            class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all duration-300">
                            <td class="p-3">
                                <div class="flex items-center gap-3">
                                    <div class="w-8 h-8 bg-white dark:bg-slate-800 rounded-lg flex items-center justify-center shadow border border-slate-100 dark:border-slate-700 group-hover:scale-110 transition-transform">
                                        <PackageSearch class="w-4 h-4 text-amani-primary group-hover:text-amani-accent transition-colors" />
                                    </div>
                                    <div>
                                        <p class="text-xs font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none group-hover:text-amani-primary transition-colors">{{ item.nom }}</p>
                                        <p class="text-[7px] text-slate-400 font-black uppercase tracking-widest mt-0.5">{{ item.design }}</p>
                                    </div>
                                </div>
                            </td>
                            <td class="p-3 text-center font-black font-poppins text-slate-300 text-sm">{{ item.qtyFacturee }}</td>
                            <td class="p-3 text-center">
                                <div class="relative w-20 mx-auto">
                                    <input v-model.number="item.qtyRecue" type="number"
                                      :class="item.qtyRecue < item.qtyFacturee ? 'text-rose-500 bg-rose-500/5 border-rose-500/20' : 'text-emerald-500 bg-emerald-500/5 border-emerald-500/20'"
                                      class="w-full border-2 rounded-xl p-2 text-center text-sm font-black font-poppins outline-none transition-all shadow-sm focus:scale-105">
                                </div>
                            </td>
                            <td class="p-3 text-center">
                                <select v-model="item.conformite"
                                  :class="item.conformite === 'conforme' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-amber-500/10 text-amber-500 border-amber-500/20'"
                                  class="border-2 rounded-lg px-3 py-1.5 text-[8px] font-black uppercase tracking-widest outline-none cursor-pointer font-poppins transition-all hover:scale-105">
                                  <option value="conforme">Conforme</option>
                                  <option value="partiel">Partielle</option>
                                  <option value="litige">Litige</option>
                                </select>
                            </td>
                            <td class="p-3 text-right font-black font-poppins text-slate-900 dark:text-white text-sm tracking-tighter">
                                {{ (item.qtyRecue * item.pu).toLocaleString() }} <span class="text-[8px] opacity-30">$</span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- Action Footer -->
        <div class="flex flex-col md:flex-row justify-between items-center gap-4 no-print bg-slate-900/5 dark:bg-slate-100/5 p-4 rounded-2xl border border-white dark:border-slate-800">
          <div class="flex items-center gap-4">
            <div class="w-10 h-10 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center shadow">
                <DollarSign class="w-5 h-5 text-emerald-500" />
            </div>
            <div>
                <p class="text-[8px] font-black uppercase text-slate-400 tracking-widest mb-1 font-poppins">Total Frais Inclus</p>
                <div class="text-3xl font-black font-poppins text-emerald-500 tracking-tighter leading-none">+ {{ totalCharges.toLocaleString() }} <span class="text-sm opacity-40">$</span></div>
            </div>
          </div>

          <div class="flex gap-3">
            <button @click="ouvrirApercu('Bon de Livraison')"
              class="px-4 py-2.5 bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-[8px] font-black uppercase tracking-widest shadow hover:bg-slate-50 transition-all flex items-center gap-2 font-poppins">
              <Eye class="w-3 h-3" /> Prévisualisation
            </button>
            <button @click="validerFluxComplet"
              class="px-6 py-2.5 bg-emerald-500 text-white rounded-xl text-[8px] font-black uppercase tracking-widest shadow hover:scale-105 active:scale-95 transition-all flex items-center gap-2 font-poppins">
              <Rocket class="w-4 h-4" /> Certifier Chargement
            </button>
          </div>
        </div>
      </div> <!-- fin execution -->
      </div> <!-- fin max-w-6xl -->

      <!-- Empty State -->
      <div v-else class="h-full flex flex-col items-center justify-center py-20">
        <div class="relative mb-6">
            <div class="absolute inset-0 bg-amani-primary/20 rounded-full blur-[60px] animate-pulse"></div>
            <Truck class="w-20 h-20 text-slate-200 dark:text-slate-800 relative z-10 animate-bounce duration-[3000ms]" />
        </div>
        <h2 class="text-lg font-black uppercase tracking-[0.3em] text-slate-300 dark:text-slate-700 font-poppins">Flux en attente</h2>
        <p class="text-[8px] font-black text-slate-400 uppercase tracking-widest mt-2">Sélectionnez une expédition dans le panel latéral</p>
      </div>
    </main>

    <!-- Document Modal / Preview -->
    <div v-if="showApercu" class="fixed inset-0 z-[99999] bg-slate-950/80 backdrop-blur-xl flex items-center justify-center p-4 no-print animate-in duration-500">
      <div class="bg-white dark:bg-slate-900 w-full max-w-5xl h-[90vh] flex flex-col rounded-2xl shadow overflow-hidden border border-white/20 relative">
        
        <!-- Modal Header -->
        <header class="p-4 bg-slate-950 text-white flex justify-between items-center shrink-0">
            <div class="flex items-center gap-4">
                <div class="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow">
                    <LayoutTemplate class="w-5 h-5" />
                </div>
                <div>
                    <h3 class="text-sm font-black uppercase tracking-tighter font-poppins leading-none text-white">Console <span class="text-emerald-500">Documentaire</span></h3>
                    <p class="text-[8px] text-white/40 font-black uppercase tracking-widest mt-1 font-poppins">Certification du dossier {{ factureSelectionnee.numero }}</p>
                </div>
                
                <div class="h-8 w-px bg-white/10 mx-2"></div>

                <div class="flex gap-2">
                    <button v-for="std in ['Bon de Livraison', 'Bon de Chargement', 'Packing List']"
                      :key="std" @click="currentPreviewMode = 'standard'; docType = std"
                      :class="(currentPreviewMode === 'standard' && docType === std) ? 'bg-white text-slate-950 shadow' : 'bg-white/5 text-white/40 hover:bg-white/10 border border-white/5'"
                      class="px-3 py-2 rounded-lg text-[7px] font-black uppercase tracking-widest transition-all font-poppins">
                      {{ std }}
                    </button>
                </div>
            </div>
            <button @click="showApercu = false" class="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-white/40 hover:text-rose-500 hover:bg-rose-500/10 transition-all">
                <X class="w-5 h-5" />
            </button>
        </header>

        <!-- Modal Body: Document Preview -->
        <div class="flex-1 overflow-y-auto p-6 bg-slate-100 dark:bg-slate-950 flex justify-center custom-scrollbar">
            <div id="print-area" class="w-[210mm] min-h-[297mm] bg-white text-black p-[15mm] shadow relative animate-in zoom-in-95 duration-700 font-inter">
                <!-- A4 Header -->
                <div class="flex justify-between items-start border-b-[6px] border-black pb-6 mb-8">
                  <div>
                    <h1 class="text-3xl font-black uppercase tracking-tighter leading-none mb-2 font-poppins">{{ docType }}</h1>
                    <div class="flex items-center gap-2">
                        <div class="px-3 py-1 bg-emerald-500 text-white text-[8px] font-black uppercase tracking-widest font-poppins">Official Document</div>
                        <p class="text-[9px] font-black tracking-widest text-slate-400 font-mono">REF: {{ factureSelectionnee.numero }}</p>
                    </div>
                  </div>
                  <div class="text-right space-y-1">
                    <p class="text-[8px] font-black uppercase tracking-widest text-slate-300">Date d'édition</p>
                    <p class="text-[11px] font-black font-poppins">{{ receptionInfo.date }}</p>
                    <p class="text-[8px] font-black uppercase tracking-widest text-slate-300 mt-2">Périmètre</p>
                    <p class="text-[11px] font-black font-poppins">{{ factureSelectionnee.immobilierCible }}</p>
                  </div>
                </div>

                <!-- Addresses -->
                <div class="grid grid-cols-2 gap-6 mb-10 font-inter">
                  <div class="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <p class="text-[8px] font-black uppercase text-slate-300 tracking-widest mb-3">Expéditeur / Source</p>
                    <p class="text-sm font-black uppercase tracking-tighter mb-1">Amani Vision Logistics</p>
                    <p class="text-[10px] text-slate-500 leading-relaxed font-medium">Headquarters Complex, East Hub<br>Goma, North Kivu, DR Congo</p>
                  </div>
                  <div class="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-right">
                    <p class="text-[8px] font-black uppercase text-slate-300 tracking-widest mb-3">Destinataire / Cible</p>
                    <p class="text-sm font-black uppercase tracking-tighter mb-1 text-emerald-600">{{ factureSelectionnee.client }}</p>
                    <p class="text-[10px] text-slate-500 leading-relaxed font-medium ">Spécifications de livraison selon dossier {{ factureSelectionnee.id_pa }}</p>
                  </div>
                </div>

                <!-- Main Table -->
                <table class="w-full border-collapse mb-10">
                  <thead>
                    <tr class="bg-slate-900 text-white text-[8px] font-black uppercase tracking-widest font-poppins">
                      <th class="p-3 text-left">Article / Spécification</th>
                      <th class="p-3 text-center">Prévu</th>
                      <th class="p-3 text-center">Chargé</th>
                      <th class="p-3 text-right">Observations</th>
                    </tr>
                  </thead>
                  <tbody class="text-[10px] font-inter border-b-2 border-black">
                    <tr v-for="i in factureSelectionnee.items" :key="i.id" class="border-b border-slate-100">
                      <td class="p-3">
                        <p class="font-black uppercase text-[11px] mb-0.5">{{ i.nom }}</p>
                        <p class="text-[8px] font-medium text-slate-400 lowercase">{{ i.design }}</p>
                      </td>
                      <td class="p-3 text-center font-black text-slate-300">{{ i.qtyFacturee }}</td>
                      <td class="p-3 text-center">
                        <span class="text-lg font-black font-poppins" :class="i.qtyRecue < i.qtyFacturee ? 'text-rose-500 underline decoration-double' : 'text-emerald-500'">{{ i.qtyRecue }}</span>
                      </td>
                      <td class="p-3 text-right">
                        <span class="text-[8px] font-black uppercase px-2 py-1 bg-slate-50 rounded-lg border border-slate-100" :class="i.conformite === 'conforme' ? 'text-emerald-500' : 'text-amber-500'">{{ i.conformite }}</span>
                      </td>
                    </tr>
                  </tbody>
                </table>

                <!-- Footer Signatures -->
                <div class="mt-auto grid grid-cols-2 gap-10 pt-10 border-t border-slate-100">
                    <div class="space-y-6">
                        <p class="text-[8px] font-black uppercase tracking-widest text-slate-300">Visa Logistique Expéditeur</p>
                        <div class="h-20 border-2 border-dotted border-slate-50 flex items-center justify-center">
                            <p class="text-[8px] font-black uppercase text-slate-200 tracking-widest">Cachet Humide Requis</p>
                        </div>
                    </div>
                    <div class="space-y-6 text-right">
                        <p class="text-[8px] font-black uppercase tracking-widest text-slate-300">Réceptionnaire & Visa Transport</p>
                        <div class="h-20 border-2 border-dotted border-slate-50 flex items-center justify-center">
                            <p class="text-[8px] font-black uppercase text-slate-200 tracking-widest">Signature & Date</p>
                        </div>
                    </div>
                </div>

                <div class="mt-10 flex justify-between items-end opacity-10 select-none">
                  <p class="text-4xl font-black tracking-tighter">AMANI VISION</p>
                  <p class="text-[9px] font-black uppercase font-mono">Original Copy 2026</p>
                </div>
            </div>
        </div>

        <!-- Modal Footer Actions -->
        <footer class="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center shrink-0">
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center text-slate-400">
                    <Printer class="w-5 h-5" />
                </div>
                <div>
                    <p class="text-[10px] font-black uppercase text-slate-900 dark:text-white tracking-tighter font-poppins leading-none">Format A4 Standard</p>
                    <p class="text-[7px] text-slate-400 font-black uppercase tracking-widest mt-1 font-poppins">Prêt pour impression</p>
                </div>
            </div>
            <div class="flex gap-3">
                <button @click="showApercu = false" class="px-4 py-2.5 bg-white dark:bg-slate-800 text-slate-400 rounded-xl text-[8px] font-black uppercase tracking-widest hover:text-rose-500 transition-all font-poppins">Annuler</button>
                <button @click="imprimerDirect" class="px-6 py-2.5 bg-emerald-500 text-white rounded-xl text-[8px] font-black uppercase tracking-widest shadow hover:scale-105 active:scale-95 transition-all font-poppins flex items-center gap-2">
                    <Printer class="w-4 h-4" /> Lancer l'Impression
                </button>
            </div>
        </footer>
      </div>
    </div>
  </div>

  <!-- External Modals -->
  <DynamicDocModal v-model:isOpen="isDocModalOpen" :templateId="docTemplateId" :existingData="docData" @submit="handleDocSubmit" />
  <DynamicDocPreview v-model:isOpen="isPreviewOpen" :templateId="docToPreview?.type" :documentData="docToPreview" />
</template>

<script setup>
import { ref, computed, onMounted, nextTick, markRaw } from 'vue';
import { useDocumentsStore } from '@/composables/useDocumentsStore';
import DynamicDocModal from '@/components/logistics/DynamicDocModal.vue';
import DynamicDocPreview from '@/components/logistics/DynamicDocPreview.vue';
import { 
    Truck, ClipboardList, FileText, Eye, FileCheck, 
    DollarSign, LayoutTemplate, X, Printer, MapPin, 
    PlusCircle, ShoppingCart, PackageSearch, Rocket, 
    Layout, ArrowRight, Save, PackageCheck,
} from 'lucide-vue-next';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// --- STORES & STATE ---
const docStore = useDocumentsStore();
const { getDocumentsByDelivery, saveDocument } = docStore;

const showApercu = ref(false);
const docType = ref('Bon de Livraison');
const factureSelectionnee = ref(null);
const currentPreviewMode = ref('standard');
const selectedArchivedDoc = ref(null);
let map = null;

const receptionInfo = ref({
  responsable: "RESP. LOGISTIQUE",
  date: new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' })
});

// --- SECTION TABS ---
const currentSection = ref('execution')
const sectionTabs = {
  plan: { label: 'Plan de Livraison', icon: FileText },
  execution: { label: 'Exécution', icon: Truck },
  clients: { label: 'Clients & Proformas', icon: ClipboardList },
  documents: { label: 'Documents', icon: FileCheck },
}

// --- PLAN DE LIVRAISON STATE ---
const plan = ref({
  proformaRef: '',
  itineraryRef: '',
  projectRef: '',
  deliveryDate: new Date().toISOString().split('T')[0],
  depotRef: '',
  batch: [],
})

const proformasList = ref([
  { ref: 'PRO-2026-001', client: 'RECONSTRUCTION RDC', incoterm: 'DAP', place: 'Goma Hub', amount: 15360, needs: 'Béton, Acier' },
  { ref: 'PRO-2026-002', client: 'HUMANITARIAN LOGS', incoterm: 'CIF', place: 'Sake Center', amount: 11500, needs: 'Carburant' },
  { ref: 'PRO-2026-003', client: 'MINIÈRE DU KIVU', incoterm: 'FOB', place: 'Bukavu Port', amount: 89200, needs: 'Équipements lourds' },
  { ref: 'PRO-2026-004', client: 'HABITAT URBAN', incoterm: 'EXW', place: 'Goma Entrepôt', amount: 4200, needs: 'Matériaux construction' },
])

const selectedProforma = computed(() => proformasList.value.find(p => p.ref === plan.value.proformaRef) || null)

const itinerariesList = ref([
  { ref: 'ITN-GOM-SAK', label: 'Goma → Sake (Route N2)', distance: '35 km' },
  { ref: 'ITN-GOM-BUK', label: 'Goma → Bukavu (Lac/N2)', distance: '210 km' },
  { ref: 'ITN-GOM-RUT', label: 'Goma → Rutshuru', distance: '75 km' },
  { ref: 'ITN-GOM-BEN', label: 'Goma → Beni (Route N4)', distance: '250 km' },
])

const projectsList = ref([
  { ref: 'PROJ-RDC-01', name: 'Reconstruction Goma Est' },
  { ref: 'PROJ-RDC-02', name: 'Logistique Humanitaire Sake' },
  { ref: 'PROJ-RDC-03', name: 'Exploitation Minière Sud-Kivu' },
  { ref: 'PROJ-RDC-04', name: 'Urbanisation Habitat' },
])

const depotsList = ref([
  { ref: 'DEP-GOM-01', name: 'Entrepôt Principal Goma' },
  { ref: 'DEP-GOM-02', name: 'Dépôt Transit Goma Ouest' },
  { ref: 'DEP-SAK-01', name: 'Dépôt Avancé Sake' },
  { ref: 'DEP-BUK-01', name: 'Dépôt Sud Bukavu' },
])

const planArticles = ref([
  { id: 1, name: 'Ciment Portland CEM II', ref: 'MAT-CIM-001', available: 5000, qtyToDeliver: 1200, unitPrice: 12.80, selected: true },
  { id: 2, name: 'Acier HA 14mm', ref: 'MAT-ACI-002', available: 2000, qtyToDeliver: 350, unitPrice: 55.40, selected: true },
  { id: 3, name: 'Diesel Gas-oil', ref: 'MAT-DIE-003', available: 50000, qtyToDeliver: 10000, unitPrice: 1.15, selected: false },
  { id: 4, name: 'Panneaux Solaires 300W', ref: 'MAT-PAN-004', available: 200, qtyToDeliver: 50, unitPrice: 250.00, selected: false },
])

const allBatchSelected = computed(() => planArticles.value.every(a => a.selected))
const toggleAllBatch = () => { const val = !allBatchSelected.value; planArticles.value.forEach(a => { a.selected = val }) }

const planTotalValue = computed(() => planArticles.value.filter(a => a.selected).reduce((s, a) => s + (a.qtyToDeliver * a.unitPrice), 0))
const estimatedFees = computed(() => Math.round(planTotalValue.value * 0.12))
const finalDeliveryPrice = computed(() => planTotalValue.value + estimatedFees.value)

const transferToDepot = () => {
  const selected = planArticles.value.filter(a => a.selected && a.qtyToDeliver > 0)
  if (selected.length === 0) return alert('Sélectionnez au moins un article à livrer.')
  alert(`Lot transféré au dépôt ${plan.value.depotRef || 'par défaut'}.\nTotal : ${finalDeliveryPrice.value.toLocaleString()} $\n${selected.length} article(s) planifié(s) pour le ${plan.value.deliveryDate}`)
}

// --- TRANSPORT DOCUMENTS ---
const transportDocTypes = [
  { id: 'packing_list', label: 'Liste de Colisage', abbr: 'Packing List', icon: markRaw(PackageCheck), color: 'bg-amber-600', category: 'Emballage', desc: 'Détail des colis, poids, dimensions et marquage pour le transport' },
  { id: 'bon_livraison', label: 'Bon de Livraison', abbr: 'BL', icon: markRaw(FileText), color: 'bg-emerald-600', category: 'Livraison', desc: 'Document officiel de remise des marchandises au transporteur/destinataire' },
  { id: 'cmr', label: 'Lettre de Voiture', abbr: 'CMR', icon: markRaw(Truck), color: 'bg-blue-600', category: 'Transport', desc: 'Convention de transport routier international (marchandises par route)' },
  { id: 'bordereau_expedition', label: 'Bordereau d\'Expédition', abbr: 'BE', icon: markRaw(Save), color: 'bg-violet-600', category: 'Expédition', desc: 'Récapitulatif des articles expédiés avec suivi logistique' },
  { id: 'bill_of_lading', label: 'Connaissement', abbr: 'B/L', icon: markRaw(ShoppingCart), color: 'bg-sky-600', category: 'Maritime', desc: 'Titre de transport maritime ou lacustre — contrat de fret' },
  { id: 'certificat_origine', label: 'Certificat d\'Origine', abbr: 'CO', icon: markRaw(FileCheck), color: 'bg-rose-600', category: 'Douane', desc: 'Attestation de l\'origine des marchandises pour le dédouanement' },
  { id: 'autorisation_dedouanement', label: 'Autorisation de DéDouanement', abbr: 'AD', icon: markRaw(ClipboardList), color: 'bg-indigo-600', category: 'Douane', desc: 'Procuration et mandat pour les formalités douanières' },
  { id: 'bon_sortie', label: 'Bon de Sortie', abbr: 'BS', icon: markRaw(ArrowRight), color: 'bg-slate-700', category: 'Magasin', desc: 'Sortie de stock interne — transfert du dépôt vers le quai de chargement' },
]

const generateTransportDoc = (templateId) => {
  if (!factureSelectionnee.value) return
  const baseData = {
    destinataire: factureSelectionnee.value.client,
    numero_ref: factureSelectionnee.value.numero,
    dossier: factureSelectionnee.value.id_pa,
    incoterm: selectedIncoterm.value,
    origine: 'Entrepôt Amani Vision — Goma',
    destination: factureSelectionnee.value.immobilierCible,
    articles: factureSelectionnee.value.items.map((item, idx) => ({
      ligne: idx + 1, designation: item.nom, reference: item.design, qty: item.qtyRecue, unite: 'Pce', pu: item.pu
    })),
    date_expedition: new Date().toISOString().split('T')[0],
    transporteur: '',
    vehicule: '',
    observations: '',
  }
  docData.value = { id: null, rawData: baseData }
  docTemplateId.value = templateId
  isDocModalOpen.value = true
}

const clientsByZone = ref([
  { id: 1, name: 'RECONSTRUCTION RDC', zone: 'Nord-Kivu Est', deliveryPlace: 'Goma Hub, Av. de la Paix', activeInvoices: 3, incoterm: 'DAP' },
  { id: 2, name: 'HUMANITARIAN LOGS', zone: 'Nord-Kivu Centre', deliveryPlace: 'Sake Center, Route N2', activeInvoices: 2, incoterm: 'CIF' },
  { id: 3, name: 'MINIÈRE DU KIVU', zone: 'Sud-Kivu', deliveryPlace: 'Bukavu Port, Quai Principal', activeInvoices: 5, incoterm: 'FOB' },
  { id: 4, name: 'HABITAT URBAN', zone: 'Nord-Kivu Est', deliveryPlace: 'Goma Entrepôt, Zone Industrielle', activeInvoices: 1, incoterm: 'EXW' },
  { id: 5, name: 'AGRI-CONGO SARL', zone: 'Nord-Kivu Nord', deliveryPlace: 'Rutshuru Centre', activeInvoices: 2, incoterm: 'DDP' },
])

const incotermsList = ['EXW', 'FCA', 'CPT', 'CIP', 'DAP', 'DDP', 'FOB', 'CFR', 'CIF'];
const selectedIncoterm = ref('EXW');
const deliveryCharges = ref([
  { name: 'Transport Hub', amount: 850 },
  { name: 'Frais Manutention', amount: 120 }
]);

const getIncotermHelp = (inc) => {
  const help = {
    'EXW': 'Départ entrepôt (Amani Vision). L\'acheteur assume tous les frais et risques dès la sortie.',
    'DDP': 'Rendu Droits Acquittés. Amani Vision gère toute la logistique jusqu\'au client final.',
    'CIF': 'Coût, Assurance et Fret inclus. Risque transféré lors du chargement.',
    'FOB': 'Rendu à bord. Le risque est transféré dès le passage du bastingage.',
    'DAP': 'Rendu au point de destination. Le déchargement est à la charge de l\'acheteur.'
  };
  return help[inc] || 'Gestion standard des flux selon les conditions négociées.';
};

const handleIncotermChange = () => {
  deliveryCharges.value = [];
  if (['CIF', 'CFR', 'CIP', 'CPT', 'DAP', 'DDP'].includes(selectedIncoterm.value)) deliveryCharges.value.push({ name: 'Fret International / Local', amount: 0 });
  if (['CIF', 'CIP'].includes(selectedIncoterm.value)) deliveryCharges.value.push({ name: 'Assurance Transport', amount: 0 });
  if (selectedIncoterm.value === 'DDP') deliveryCharges.value.push({ name: 'Droits de Douane / Taxes', amount: 0 });
};

const addCharge = () => deliveryCharges.value.push({ name: '', amount: 0 });
const removeCharge = (idx) => deliveryCharges.value.splice(idx, 1);
const totalCharges = computed(() => deliveryCharges.value.reduce((a, b) => a + (b.amount || 0), 0));

const linkedDocs = computed(() => factureSelectionnee.value ? getDocumentsByDelivery(factureSelectionnee.value.id).value : []);

const isDocModalOpen = ref(false);
const docTemplateId = ref('');
const docData = ref(null);

const generatePackingList = () => {
  if (!factureSelectionnee.value) return;
  const packingListData = {
    destinataire: factureSelectionnee.value.client,
    numero_ref: factureSelectionnee.value.numero,
    dossier: `Expédition ${factureSelectionnee.value.numero}`,
    colis: factureSelectionnee.value.items.map((item, idx) => ({ num_colis: idx + 1, contenu: item.nom, dimensions: '', poids_net: 0, poids_brut: 0 }))
  };
  docData.value = { id: null, rawData: packingListData };
  docTemplateId.value = 'packing_list';
  isDocModalOpen.value = true;
};

const handleDocSubmit = (payload) => {
  payload.deliveryId = factureSelectionnee.value.id;
  payload.category = 'sortie';
  saveDocument(payload);
};

const isPreviewOpen = ref(false);
const docToPreview = ref(null);
const openDocPreviewFromShipment = (doc) => { docToPreview.value = doc; isPreviewOpen.value = true; };

const facturesSource = ref([
  { id: 1, id_pa: "PA-GOM-2026-01", numero: "FAC-8872-26", client: "RECONSTRUCTION RDC", immobilierCible: "Goma Hub", statut: "en attente", coords: [-1.67, 29.22], items: [{ id: 101, nom: "Ciment Portland CEM II", design: "Sacs 50kg, Norme EN-197", qtyFacturee: 1200, qtyRecue: 1200, conformite: 'conforme', observations: '', pu: 12.80 }, { id: 102, nom: "Acier HA 14mm", design: "Barres de 12m, nuance FE500", qtyFacturee: 350, qtyRecue: 345, conformite: 'partiel', observations: '5 barres manquantes', pu: 55.40 }] },
  { id: 2, id_pa: "PA-SAKE-2026-04", numero: "FAC-9012-26", client: "HUMANITARIAN LOGS", immobilierCible: "Sake Center", statut: "partiel", coords: [-1.62, 29.08], items: [{ id: 201, nom: "Diesel (Gas-oil)", design: "Livraison Vrac Citerne", qtyFacturee: 10000, qtyRecue: 9980, conformite: 'conforme', observations: 'Température 24°C', pu: 1.15 }] }
]);

const initMap = () => {
  if (map) map.remove();
  const container = document.getElementById('map');
  if (!container) return;
  map = L.map('map', { zoomControl: false, attributionControl: false }).setView([-1.67, 29.22], 12);
  L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png').addTo(map);
  if (factureSelectionnee.value) {
    const icon = L.divIcon({ className: 'custom-div-icon', html: "<div class='w-4 h-4 bg-emerald-500 rounded-full border-4 border-white shadow-xl animate-pulse'></div>" });
    L.marker(factureSelectionnee.value.coords, { icon }).addTo(map);
    map.panTo(factureSelectionnee.value.coords);
  }
};

const chargerFacture = async (f) => {
  factureSelectionnee.value = f;
  await nextTick();
  initMap();
};

const getStatusClass = (status) => {
  const base = "font-black uppercase text-[8px] ";
  if (status === 'en attente') return base + "text-amber-500";
  return base + "text-emerald-500";
};

const ouvrirApercu = (type) => {
  currentPreviewMode.value = 'standard';
  docType.value = type;
  showApercu.value = true;
};

const imprimerDirect = () => window.print();

const validerFluxComplet = () => {
  factureSelectionnee.value.statut = "terminé";
  alert("FLUX CERTIFIÉ :\n- Chargement validé\n- Stock déduit de l'inventaire\n- Dossier d'expédition archivé.");
};

onMounted(() => {
  chargerFacture(facturesSource.value[0]);
});
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 4px; height: 4px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: #10b981; border-radius: 10px; }

@media print {
  .no-print { display: none !important; }
  body { background: white !important; }
  #print-area { visibility: visible !important; position: fixed !important; left: 0 !important; top: 0 !important; width: 210mm !important; margin: 0 !important; box-shadow: none !important; z-index: 999999 !important; }
  #print-area * { visibility: visible !important; }
}



.animate-in { animation: slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
@keyframes slideUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

:deep(.leaflet-container) { background: transparent !important; }
:deep(.custom-div-icon) { background: transparent !important; border: none !important; }
</style>
