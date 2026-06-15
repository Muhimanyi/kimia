<template>
  <div class="h-screen w-full font-inter bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex overflow-hidden transition-colors duration-300">

    <!-- Left Sidebar: Shipments List -->
    <aside class="w-[400px] border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col no-print shadow-2xl z-20 transition-all duration-500">
      <div class="p-8 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50">
          <div class="flex items-center gap-5">
              <div class="w-14 h-14 bg-emerald-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-emerald-600/20 group">
                  <Truck class="w-7 h-7 group-hover:scale-110 transition-transform" />
              </div>
              <div>
                  <h2 class="text-xl font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none">Expéditions</h2>
                  <p class="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-2 font-poppins">Validation Flux Sortants</p>
              </div>
          </div>
      </div>

      <div class="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
          <div v-for="facture in facturesSource" :key="facture.id" @click="chargerFacture(facture)"
            :class="factureSelectionnee?.id === facture.id 
                ? 'bg-emerald-500/5 border-emerald-500 shadow-xl shadow-emerald-500/10 scale-[1.02]' 
                : 'bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700 hover:border-emerald-500/30 hover:scale-[1.01]'"
            class="p-6 rounded-3xl border-2 cursor-pointer transition-all duration-500 group relative overflow-hidden">
            
            <div class="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.02] to-transparent pointer-events-none"></div>
            
            <div class="flex justify-between items-start mb-4 relative z-10">
                <span class="text-xs font-black text-emerald-600 dark:text-emerald-400 font-poppins">{{ facture.numero }}</span>
                <span :class="getStatusClass(facture.statut)" class="text-[8px] px-3 py-1 rounded-xl font-black uppercase tracking-widest shadow-sm border border-emerald-500/10">
                    {{ facture.statut }}
                </span>
            </div>
            <div class="text-[13px] font-black uppercase text-slate-800 dark:text-white font-poppins line-clamp-1 group-hover:text-emerald-600 transition-colors leading-none tracking-tighter">{{ facture.client }}</div>
            <div class="flex items-center gap-3 mt-4 text-[9px] text-slate-400 font-black uppercase tracking-widest font-poppins">
                <MapPin class="w-3.5 h-3.5 text-rose-500 opacity-60" />
                <span>{{ facture.immobilierCible }}</span>
            </div>
          </div>
      </div>
    </aside>

    <!-- Main Content: Shipment Detail -->
    <main class="flex-1 overflow-y-auto p-10 bg-slate-50 dark:bg-slate-950 custom-scrollbar relative">
      <div v-if="factureSelectionnee" class="max-w-6xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-300 ease-out">

        <!-- Top Header Card -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div class="lg:col-span-8 space-y-6">
                <div class="flex items-center gap-4">
                    <span class="px-5 py-2 bg-emerald-500 text-white text-[9px] font-black rounded-xl uppercase tracking-widest shadow-lg shadow-emerald-500/20 font-poppins animate-pulse">Flux Actif</span>
                    <span class="text-slate-400 font-black text-[10px] uppercase tracking-[0.3em] font-poppins">{{ factureSelectionnee.id_pa }}</span>
                </div>
                <h1 class="text-5xl lg:text-7xl font-black tracking-tighter text-slate-900 dark:text-white font-poppins leading-none">{{ factureSelectionnee.numero }}</h1>
                <p class="text-slate-500 font-black text-xs lg:text-sm uppercase tracking-widest font-poppins">Destinataire : <span class="text-amani-primary">{{ factureSelectionnee.client }}</span></p>
            </div>

            <div class="lg:col-span-4 h-48 bg-white dark:bg-slate-900 rounded-3xl border border-white dark:border-slate-800 overflow-hidden no-print relative shadow-3xl group">
                <div id="map" class="h-full w-full z-0 group-hover:scale-110 transition-transform duration-1000"></div>
                <div class="absolute inset-0 bg-gradient-to-t from-slate-900/40 pointer-events-none"></div>
                <div class="absolute bottom-4 left-4 z-10 flex items-center gap-2 px-4 py-2 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md rounded-xl border border-white/20 shadow-xl">
                    <MapPin class="w-4 h-4 text-rose-500" />
                    <span class="text-[10px] font-black uppercase text-slate-800 dark:text-white font-poppins">{{ factureSelectionnee.immobilierCible }}</span>
                </div>
            </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 no-print">
          <!-- Commercial Dossier -->
          <div class="lg:col-span-6 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-10 rounded-3xl border border-white dark:border-slate-800 shadow-3xl space-y-10 group">
            <div class="flex items-center justify-between">
                <h3 class="text-lg font-black uppercase text-slate-800 dark:text-white font-poppins tracking-tighter flex items-center gap-4 leading-none">
                    <div class="w-1.5 h-6 bg-emerald-500 rounded-full"></div> Dossier d'Expédition
                </h3>
                <button @click="generatePackingList"
                  class="px-6 py-3 bg-emerald-500 text-white rounded-2xl text-[9px] font-black uppercase tracking-widest shadow-xl shadow-emerald-500/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-3 font-poppins">
                  <PlusCircle class="w-4 h-4" /> Packing List
                </button>
            </div>

            <div class="space-y-4">
                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Incoterm de la Vente</label>
                <div class="relative">
                    <select v-model="selectedIncoterm" @change="handleIncotermChange"
                      class="w-full bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-emerald-500 rounded-2xl px-8 py-5 text-xs font-black uppercase tracking-widest outline-none transition-all shadow-inner dark:text-white appearance-none cursor-pointer">
                      <option v-for="inc in incotermsList" :key="inc" :value="inc">{{ inc }}</option>
                    </select>
                    <p class="mt-4 px-6 py-2 bg-emerald-500/10 text-emerald-600 rounded-xl text-[9px] font-black uppercase tracking-widest font-poppins leading-relaxed">{{ getIncotermHelp(selectedIncoterm) }}</p>
                </div>
            </div>

            <div class="space-y-6 pt-10 border-t border-slate-50 dark:border-slate-800/50">
                <p class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins">Documents liés au flux</p>
                <div class="grid grid-cols-1 gap-4">
                    <div v-for="doc in linkedDocs" :key="doc.id"
                      class="flex items-center justify-between bg-slate-50 dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700/50 group/doc hover:border-emerald-500/30 transition-all">
                      <div class="flex items-center gap-4">
                        <div class="w-10 h-10 bg-white dark:bg-slate-900 rounded-xl flex items-center justify-center text-emerald-500 shadow-sm">
                            <FileCheck class="w-5 h-5" />
                        </div>
                        <div>
                            <p class="text-xs font-black uppercase text-slate-800 dark:text-white font-poppins leading-none">{{ doc.reference }}</p>
                            <p class="text-[9px] text-slate-400 font-black uppercase mt-1">{{ doc.date }}</p>
                        </div>
                      </div>
                      <button @click="openDocPreviewFromShipment(doc)" class="w-10 h-10 bg-white dark:bg-slate-900 rounded-xl flex items-center justify-center text-slate-400 hover:text-emerald-500 shadow-sm transition-all">
                        <Eye class="w-5 h-5" />
                      </button>
                    </div>
                    <div v-if="linkedDocs.length === 0"
                      class="text-center p-10 border-4 border-dotted border-slate-100 dark:border-slate-800 rounded-3xl text-[10px] font-black uppercase tracking-widest text-slate-300 font-poppins">
                      Aucun document certifié
                    </div>
                </div>
            </div>
          </div>

          <!-- Approach Costs -->
          <div class="lg:col-span-6 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-10 rounded-3xl border border-white dark:border-slate-800 shadow-3xl space-y-10">
            <h3 class="text-lg font-black uppercase text-slate-800 dark:text-white font-poppins tracking-tighter flex items-center gap-4 leading-none">
                <div class="w-1.5 h-6 bg-amani-primary rounded-full"></div> Frais d'approche ({{ selectedIncoterm }})
            </h3>

            <div class="space-y-6 max-h-[400px] overflow-y-auto pr-4 custom-scrollbar">
              <div v-for="(charge, idx) in deliveryCharges" :key="idx" class="flex gap-4 items-center group/charge animate-in slide-in-from-right-4 duration-300">
                <div class="flex-1 space-y-2">
                    <input v-model="charge.name" placeholder="Désignation du frais"
                      class="w-full bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl px-6 py-4 text-[11px] font-black uppercase tracking-widest outline-none transition-all shadow-inner dark:text-white">
                </div>
                <div class="relative w-36">
                    <input v-model.number="charge.amount" type="number"
                      class="w-full bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl pl-6 pr-12 py-4 text-base font-black font-poppins outline-none transition-all shadow-inner dark:text-white">
                    <span class="absolute right-6 top-1/2 -translate-y-1/2 text-xs font-black text-amani-primary">$</span>
                </div>
                <button @click="removeCharge(idx)"
                  class="w-12 h-12 flex items-center justify-center bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white rounded-xl transition-all opacity-0 group-hover/charge:opacity-100 shadow-lg shadow-rose-500/20">
                  <X class="w-5 h-5" />
                </button>
              </div>

              <button @click="addCharge"
                class="w-full py-5 border-4 border-dotted border-slate-100 dark:border-slate-800 rounded-3xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:border-amani-primary/30 hover:text-amani-primary transition-all font-poppins">
                + Injecter un nouveau coût
              </button>
            </div>

            <div class="pt-10 border-t border-slate-50 dark:border-slate-800/50 flex justify-between items-center">
              <span class="text-[11px] font-black uppercase text-slate-400 tracking-widest font-poppins">Total Valorisation Flux</span>
              <span class="text-4xl font-black font-poppins text-amani-primary tracking-tighter">{{ totalCharges.toLocaleString() }} <span class="text-lg opacity-30">$</span></span>
            </div>
          </div>
        </div>

        <!-- Products Table Card -->
        <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-3xl border border-white dark:border-slate-800 shadow-3xl overflow-hidden relative">
            <div class="absolute inset-0 bg-gradient-to-br from-amani-primary/[0.01] to-transparent pointer-events-none"></div>
            <div class="p-8 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-950/50 relative z-10">
                <div class="flex items-center gap-4">
                    <div class="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center shadow-lg shadow-slate-900/20">
                        <ShoppingCart class="w-6 h-6" />
                    </div>
                    <div>
                        <h2 class="text-xl font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins leading-none">Articles à Charger</h2>
                        <p class="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-2 font-poppins">Certification de la conformité colis</p>
                    </div>
                </div>
            </div>

            <div class="overflow-x-auto custom-scrollbar relative z-10">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="text-slate-400 text-[10px] font-black uppercase tracking-widest bg-slate-50/20 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-800 font-poppins">
                            <th class="p-8">Désignation & Réf</th>
                            <th class="p-8 text-center">Facturé</th>
                            <th class="p-8 text-center">Chargé</th>
                            <th class="p-8 text-center">Conformité</th>
                            <th class="p-8 text-right">Valorisation HT</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
                        <tr v-for="item in factureSelectionnee.items" :key="item.id"
                            class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all duration-300">
                            <td class="p-8">
                                <div class="flex items-center gap-6">
                                    <div class="w-14 h-14 bg-white dark:bg-slate-800 rounded-2xl flex items-center justify-center shadow-xl border border-slate-100 dark:border-slate-700 group-hover:scale-110 transition-transform">
                                        <PackageSearch class="w-7 h-7 text-amani-primary group-hover:text-amani-accent transition-colors" />
                                    </div>
                                    <div>
                                        <p class="text-lg font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none group-hover:text-amani-primary transition-colors">{{ item.nom }}</p>
                                        <p class="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-2">{{ item.design }}</p>
                                    </div>
                                </div>
                            </td>
                            <td class="p-8 text-center font-black font-poppins text-slate-300 text-xl">{{ item.qtyFacturee }}</td>
                            <td class="p-8 text-center">
                                <div class="relative w-32 mx-auto">
                                    <input v-model.number="item.qtyRecue" type="number"
                                      :class="item.qtyRecue < item.qtyFacturee ? 'text-rose-500 bg-rose-500/5 border-rose-500/20' : 'text-emerald-500 bg-emerald-500/5 border-emerald-500/20'"
                                      class="w-full border-2 rounded-2xl p-4 text-center text-xl font-black font-poppins outline-none transition-all shadow-sm focus:scale-105">
                                </div>
                            </td>
                            <td class="p-8 text-center">
                                <select v-model="item.conformite"
                                  :class="item.conformite === 'conforme' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-amber-500/10 text-amber-500 border-amber-500/20'"
                                  class="border-2 rounded-xl px-6 py-2.5 text-[10px] font-black uppercase tracking-widest outline-none cursor-pointer font-poppins transition-all hover:scale-105">
                                  <option value="conforme">Certifié Conforme</option>
                                  <option value="partiel">Expédition Partielle</option>
                                  <option value="litige">Litige Qualité</option>
                                </select>
                            </td>
                            <td class="p-8 text-right font-black font-poppins text-slate-900 dark:text-white text-xl tracking-tighter">
                                {{ (item.qtyRecue * item.pu).toLocaleString() }} <span class="text-xs opacity-30">$</span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- Action Footer -->
        <div class="flex flex-col md:flex-row justify-between items-center gap-10 py-16 no-print bg-slate-900/5 dark:bg-slate-100/5 p-12 rounded-[40px] border border-white dark:border-slate-800">
          <div class="flex items-center gap-8">
            <div class="w-16 h-16 bg-white dark:bg-slate-800 rounded-3xl flex items-center justify-center shadow-xl">
                <DollarSign class="w-8 h-8 text-emerald-500" />
            </div>
            <div>
                <p class="text-[11px] font-black uppercase text-slate-400 tracking-[0.4em] mb-2 font-poppins">Total Frais Inclus</p>
                <div class="text-5xl font-black font-poppins text-emerald-500 tracking-tighter leading-none">+ {{ totalCharges.toLocaleString() }} <span class="text-xl opacity-40">$</span></div>
            </div>
          </div>

          <div class="flex gap-6">
            <button @click="ouvrirApercu('Bon de Livraison')"
              class="px-10 py-5 bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl hover:bg-slate-50 transition-all flex items-center gap-4 font-poppins">
              <Eye class="w-5 h-5" /> Prévisualisation
            </button>
            <button @click="validerFluxComplet"
              class="px-14 py-5 bg-emerald-500 text-white rounded-2xl text-[11px] font-black uppercase tracking-[0.4em] shadow-3xl shadow-emerald-500/30 hover:scale-105 active:scale-95 transition-all flex items-center gap-4 font-poppins">
              <Rocket class="w-6 h-6" /> Certifier Chargement
            </button>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else class="h-full flex flex-col items-center justify-center py-40">
        <div class="relative mb-12">
            <div class="absolute inset-0 bg-amani-primary/20 rounded-full blur-[100px] animate-pulse"></div>
            <Truck class="w-40 h-40 text-slate-200 dark:text-slate-800 relative z-10 animate-bounce duration-[3000ms]" />
        </div>
        <h2 class="text-3xl font-black uppercase tracking-[0.5em] text-slate-300 dark:text-slate-700 font-poppins">Flux en attente</h2>
        <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-4">Sélectionnez une expédition dans le panel latéral</p>
      </div>
    </main>

    <!-- Document Modal / Preview -->
    <div v-if="showApercu" class="fixed inset-0 z-[99999] bg-slate-950/80 backdrop-blur-xl flex items-center justify-center p-8 no-print animate-in duration-500">
      <div class="bg-white dark:bg-slate-900 w-full max-w-7xl h-[94vh] flex flex-col rounded-[40px] shadow-4xl overflow-hidden border border-white/20 relative">
        
        <!-- Modal Header -->
        <header class="p-8 bg-slate-950 text-white flex justify-between items-center shrink-0">
            <div class="flex items-center gap-8">
                <div class="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center shadow-3xl shadow-emerald-500/30">
                    <LayoutTemplate class="w-8 h-8" />
                </div>
                <div>
                    <h3 class="text-2xl font-black uppercase tracking-tighter font-poppins leading-none text-white">Console <span class="text-emerald-500">Documentaire</span></h3>
                    <p class="text-[10px] text-white/40 font-black uppercase tracking-widest mt-2 font-poppins">Certification du dossier {{ factureSelectionnee.numero }}</p>
                </div>
                
                <div class="h-12 w-px bg-white/10 mx-4"></div>

                <div class="flex gap-4">
                    <button v-for="std in ['Bon de Livraison', 'Bon de Chargement', 'Packing List']"
                      :key="std" @click="currentPreviewMode = 'standard'; docType = std"
                      :class="(currentPreviewMode === 'standard' && docType === std) ? 'bg-white text-slate-950 shadow-xl' : 'bg-white/5 text-white/40 hover:bg-white/10 border border-white/5'"
                      class="px-6 py-3 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all font-poppins">
                      {{ std }}
                    </button>
                </div>
            </div>
            <button @click="showApercu = false" class="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-white/40 hover:text-rose-500 hover:bg-rose-500/10 transition-all">
                <X class="w-7 h-7" />
            </button>
        </header>

        <!-- Modal Body: Document Preview -->
        <div class="flex-1 overflow-y-auto p-12 bg-slate-100 dark:bg-slate-950 flex justify-center custom-scrollbar">
            <div id="print-area" class="w-[210mm] min-h-[297mm] bg-white text-black p-[25mm] shadow-4xl relative animate-in zoom-in-95 duration-700 font-inter">
                <!-- A4 Header -->
                <div class="flex justify-between items-start border-b-[12px] border-black pb-12 mb-16">
                  <div>
                    <h1 class="text-6xl font-black uppercase tracking-tighter leading-none mb-4 font-poppins">{{ docType }}</h1>
                    <div class="flex items-center gap-4">
                        <div class="px-5 py-2 bg-emerald-500 text-white text-[10px] font-black uppercase tracking-[0.2em] font-poppins">Official Document</div>
                        <p class="text-xs font-black tracking-widest text-slate-400 font-mono">REF: {{ factureSelectionnee.numero }}</p>
                    </div>
                  </div>
                  <div class="text-right space-y-2">
                    <p class="text-[10px] font-black uppercase tracking-widest text-slate-300">Date d'édition</p>
                    <p class="text-sm font-black font-poppins">{{ receptionInfo.date }}</p>
                    <p class="text-[10px] font-black uppercase tracking-widest text-slate-300 mt-4">Périmètre</p>
                    <p class="text-sm font-black font-poppins">{{ factureSelectionnee.immobilierCible }}</p>
                  </div>
                </div>

                <!-- Addresses -->
                <div class="grid grid-cols-2 gap-12 mb-20 font-inter">
                  <div class="p-8 bg-slate-50 rounded-3xl border border-slate-100">
                    <p class="text-[9px] font-black uppercase text-slate-300 tracking-widest mb-6">Expéditeur / Source</p>
                    <p class="text-lg font-black uppercase tracking-tighter mb-2">Amani Vision Logistics</p>
                    <p class="text-xs text-slate-500 leading-relaxed font-medium">Headquarters Complex, East Hub<br>Goma, North Kivu, DR Congo</p>
                  </div>
                  <div class="p-8 bg-slate-50 rounded-3xl border border-slate-100 text-right">
                    <p class="text-[9px] font-black uppercase text-slate-300 tracking-widest mb-6">Destinataire / Cible</p>
                    <p class="text-lg font-black uppercase tracking-tighter mb-2 text-emerald-600">{{ factureSelectionnee.client }}</p>
                    <p class="text-xs text-slate-500 leading-relaxed font-medium ">Spécifications de livraison selon dossier {{ factureSelectionnee.id_pa }}</p>
                  </div>
                </div>

                <!-- Main Table -->
                <table class="w-full border-collapse mb-20">
                  <thead>
                    <tr class="bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest font-poppins">
                      <th class="p-6 text-left">Article / Spécification</th>
                      <th class="p-6 text-center">Prévu</th>
                      <th class="p-6 text-center">Chargé</th>
                      <th class="p-6 text-right">Observations</th>
                    </tr>
                  </thead>
                  <tbody class="text-xs font-inter border-b-4 border-black">
                    <tr v-for="i in factureSelectionnee.items" :key="i.id" class="border-b border-slate-100">
                      <td class="p-6">
                        <p class="font-black uppercase text-sm mb-1">{{ i.nom }}</p>
                        <p class="text-[9px] font-medium text-slate-400 lowercase">{{ i.design }}</p>
                      </td>
                      <td class="p-6 text-center font-black text-slate-300 text-base">{{ i.qtyFacturee }}</td>
                      <td class="p-6 text-center">
                        <span class="text-2xl font-black font-poppins" :class="i.qtyRecue < i.qtyFacturee ? 'text-rose-500 underline decoration-double' : 'text-emerald-500'">{{ i.qtyRecue }}</span>
                      </td>
                      <td class="p-6 text-right">
                        <span class="text-[9px] font-black uppercase px-4 py-1.5 bg-slate-50 rounded-xl border border-slate-100" :class="i.conformite === 'conforme' ? 'text-emerald-500' : 'text-amber-500'">{{ i.conformite }}</span>
                      </td>
                    </tr>
                  </tbody>
                </table>

                <!-- Footer Signatures -->
                <div class="mt-auto grid grid-cols-2 gap-20 pt-20 border-t border-slate-100">
                    <div class="space-y-12">
                        <p class="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300">Visa Logistique Expéditeur</p>
                        <div class="h-32 border-4 border-dotted border-slate-50 flex items-center justify-center">
                            <p class="text-[9px] font-black uppercase text-slate-200 tracking-widest">Cachet Humide Requis</p>
                        </div>
                    </div>
                    <div class="space-y-12 text-right">
                        <p class="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300">Réceptionnaire & Visa Transport</p>
                        <div class="h-32 border-4 border-dotted border-slate-50 flex items-center justify-center">
                            <p class="text-[9px] font-black uppercase text-slate-200 tracking-widest">Signature & Date</p>
                        </div>
                    </div>
                </div>

                <div class="mt-20 flex justify-between items-end opacity-10 select-none">
                  <p class="text-8xl font-black tracking-tighter">AMANI VISION</p>
                  <p class="text-xs font-black uppercase font-mono">Original Copy 2026</p>
                </div>
            </div>
        </div>

        <!-- Modal Footer Actions -->
        <footer class="p-8 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center shrink-0">
            <div class="flex items-center gap-6">
                <div class="w-14 h-14 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-slate-400">
                    <Printer class="w-7 h-7" />
                </div>
                <div>
                    <p class="text-sm font-black uppercase text-slate-900 dark:text-white tracking-tighter font-poppins leading-none">Format A4 Standard</p>
                    <p class="text-[9px] text-slate-400 font-black uppercase tracking-widest mt-2 font-poppins">Prêt pour impression jet d'encre/laser</p>
                </div>
            </div>
            <div class="flex gap-6">
                <button @click="showApercu = false" class="px-10 py-5 bg-white dark:bg-slate-800 text-slate-400 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:text-rose-500 transition-all font-poppins">Annuler</button>
                <button @click="imprimerDirect" class="px-16 py-5 bg-emerald-500 text-white rounded-2xl text-[11px] font-black uppercase tracking-[0.4em] shadow-3xl shadow-emerald-500/30 hover:scale-105 active:scale-95 transition-all font-poppins flex items-center gap-4">
                    <Printer class="w-6 h-6" /> Lancer l'Impression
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
import { ref, computed, onMounted, nextTick } from 'vue';
import { useDocumentsStore } from '@/composables/useDocumentsStore';
import DynamicDocModal from '@/components/logistics/DynamicDocModal.vue';
import DynamicDocPreview from '@/components/logistics/DynamicDocPreview.vue';
import { 
    Truck, ClipboardList, FileText, Eye, FileCheck, 
    DollarSign, LayoutTemplate, X, Printer, MapPin, 
    PlusCircle, ShoppingCart, PackageSearch, Rocket, 
    Layout, ArrowRight, Save 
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

.shadow-3xl { shadow: 0 35px 60px -15px rgba(0, 0, 0, 0.3); }
.shadow-4xl { shadow: 0 50px 100px -20px rgba(0, 0, 0, 0.4); }

.animate-in { animation: slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
@keyframes slideUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

:deep(.leaflet-container) { background: transparent !important; }
:deep(.custom-div-icon) { background: transparent !important; border: none !important; }
</style>
