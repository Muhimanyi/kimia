<template>
  <div class="h-screen w-full font-inter bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex overflow-hidden transition-colors duration-500">

    <!-- SIDEBAR: PLAN SELECTION -->
    <div :class="[
      sidebarOuverte ? 'translate-x-0 w-96' : '-translate-x-full w-0',
      'fixed lg:relative z-[60] bg-slate-900 text-white flex flex-col border-r border-white/5 transition-all duration-500 ease-in-out h-full print:hidden'
    ]">
      <div v-if="sidebarOuverte" class="flex flex-col h-full overflow-hidden w-full">
        <div class="p-8 border-b border-white/5 bg-gradient-to-br from-slate-900 to-black relative overflow-hidden group">
          <div class="absolute inset-0 bg-gradient-to-r from-amani-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div class="relative z-10">
            <div class="flex justify-between items-center mb-4">
              <h2 class="text-3xl font-black font-poppins uppercase tracking-tighter text-amani-primary">Procure<span class="text-white">Net</span></h2>
              <button @click="sidebarOuverte = false" class="lg:hidden text-white/40 hover:text-white">
                <X class="w-6 h-6" />
              </button>
            </div>
            <p class="text-[9px] text-white/40 uppercase tracking-[0.4em] font-black">Management des Acquisitions</p>
          </div>
        </div>

        <div class="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
          <div v-for="plan in bibliothequePlans" :key="plan.id"
            @click="planSelectionne = plan; if (window.innerWidth < 1024) sidebarOuverte = false"
            :class="planSelectionne.id === plan.id ? 'bg-amani-primary ring-4 ring-amani-primary/20 translate-x-2' : 'bg-white/5 hover:bg-white/10 opacity-70'"
            class="p-6 rounded-xl cursor-pointer transition-all border border-white/5 group relative overflow-hidden">
            
            <div v-if="planSelectionne.id === plan.id" class="absolute top-0 right-0 p-4">
              <div class="w-2 h-2 bg-amani-accent rounded-full animate-pulse shadow-[0_0_8px_#f67043]"></div>
            </div>
            
            <p class="text-[8px] font-black text-white/40 uppercase tracking-widest mb-2 font-poppins">REF: {{ plan.id }}</p>
            <h3 class="text-sm font-black uppercase tracking-tight mb-6 line-clamp-1 font-poppins leading-none">{{ plan.nom }}</h3>
            
            <div class="flex justify-between items-center bg-black/20 p-4 rounded-xl">
              <span class="flex items-center gap-2 text-[9px] font-black uppercase text-white/60">
                <Users class="w-3 h-3 text-amani-accent" /> {{ plan.fournisseurs.length }} Fourn.
              </span>
              <span class="text-xs font-black font-poppins text-white">{{ calculerTotalGlobal(plan.fournisseurs).toLocaleString() }} $</span>
            </div>
          </div>
        </div>

        <div class="p-8 bg-black/40 border-t border-white/5">
          <button class="w-full py-5 bg-amani-accent text-white rounded-xl text-[10px] uppercase font-black tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-3xl shadow-amani-accent/20 font-poppins flex items-center justify-center gap-3">
            <Plus class="w-5 h-5" />
            Nouveau Dossier
          </button>
        </div>
      </div>
    </div>

    <!-- BACKDROP FOR MOBILE SIDEBAR -->
    <div v-if="sidebarOuverte" @click="sidebarOuverte = false"
      class="fixed inset-0 bg-black/60 backdrop-blur-sm z-[50] lg:hidden transition-opacity"></div>

    <!-- Main Content Area -->
    <div class="flex-1 flex flex-col overflow-hidden relative">
      <div class="absolute inset-0 bg-gradient-to-br from-amani-primary/[0.02] to-transparent pointer-events-none"></div>

      <header class="h-24 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-b border-white dark:border-slate-800 flex items-center justify-between px-8 shadow-xl z-40 print:hidden sticky top-0 transition-colors">
        <div class="flex items-center gap-6 min-w-0">
          <button @click="sidebarOuverte = !sidebarOuverte"
            class="w-12 h-12 bg-slate-50 dark:bg-slate-800 hover:bg-amani-primary text-slate-400 hover:text-white rounded-xl transition-all shadow-inner flex items-center justify-center group">
            <Layout v-if="!sidebarOuverte" class="w-6 h-6 group-hover:scale-110 transition-transform" />
            <FolderOpen v-else class="w-6 h-6 group-hover:scale-110 transition-transform" />
          </button>

          <div class="min-w-0">
            <h1 class="text-3xl font-black uppercase tracking-tighter font-poppins truncate leading-none">
              Plan <span class="text-amani-primary">{{ planSelectionne.id }}</span>
              <span class="text-slate-300 dark:text-slate-700 mx-3">/</span>
              <span class="text-slate-900 dark:text-white">{{ planSelectionne.nom }}</span>
            </h1>
            <p class="text-[10px] text-slate-400 uppercase tracking-[0.3em] font-black mt-2">Régulation des charges & Négociations</p>
          </div>
        </div>

        <div class="flex gap-8 items-center">
          <div class="text-right border-r border-slate-100 dark:border-slate-800 pr-8 hidden md:block">
            <p class="text-[9px] text-slate-400 uppercase font-black tracking-widest mb-1">Budget Total Planifié</p>
            <p class="text-2xl font-black font-poppins text-emerald-500 leading-none">
              {{ calculerTotalGlobal(planSelectionne.fournisseurs).toLocaleString() }} <span class="text-xs ml-1">$</span>
            </p>
          </div>
          <button class="bg-amani-primary text-white px-8 py-4 rounded-xl text-[10px] uppercase font-black tracking-widest hover:scale-105 active:scale-95 transition-all shadow-3xl shadow-amani-primary/20 font-poppins flex items-center gap-3">
            <Save class="w-5 h-5" />
            Enregistrer
          </button>
        </div>
      </header>

      <main class="flex-1 overflow-y-auto p-8 space-y-10 bg-transparent print:hidden custom-scrollbar">

        <!-- ANALYTICS SUMMARY -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 animate-in fade-in slide-in-from-top-4 duration-1000">
          
          <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-8 rounded-xl border border-white dark:border-slate-800 shadow-2xl relative overflow-hidden group hover:scale-[1.02] transition-all duration-500">
            <div class="absolute top-0 right-0 p-8 opacity-5 group-hover:rotate-12 transition-transform">
               <Handshake class="w-20 h-20 text-amani-primary" />
            </div>
            <p class="text-[10px] uppercase font-black text-amani-primary tracking-widest font-poppins mb-6">Avancement Négociations</p>
            <div class="flex items-end gap-4">
              <span class="text-5xl font-black font-poppins tracking-tighter">{{ calculerAvancementNegoc(planSelectionne) }}%</span>
              <div class="flex-1 h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mb-2 shadow-inner">
                <div :style="{ width: calculerAvancementNegoc(planSelectionne) + '%' }"
                  class="h-full bg-amani-primary transition-all duration-1000 shadow-[0_0_10px_#3F5EB5]"></div>
              </div>
            </div>
            <p class="text-[9px] text-slate-400 mt-6 uppercase font-black tracking-widest">
              {{ totalChargesNegociees(planSelectionne) }} charges validées sur {{ totalChargesTotal(planSelectionne) }}
            </p>
          </div>

          <div class="bg-slate-900 text-white p-8 rounded-xl shadow-2xl relative overflow-hidden group hover:scale-[1.02] transition-all duration-500">
            <div class="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
               <TrendingDown class="w-20 h-20 text-amani-accent" />
            </div>
            <p class="text-[10px] uppercase font-black text-white/40 tracking-widest font-poppins mb-6">Gain Négociation (Savings)</p>
            <div class="flex items-baseline gap-2">
              <span class="text-5xl font-black font-poppins tracking-tighter text-amani-accent">
                {{ (calculerTotalGlobalPlanifie(planSelectionne.fournisseurs) - calculerTotalGlobal(planSelectionne.fournisseurs)).toLocaleString() }}
              </span>
              <span class="text-xl font-black text-amani-accent">$</span>
            </div>
            <p class="text-[9px] text-white/30 mt-6 uppercase font-black tracking-widest">
              Budget initial : {{ calculerTotalGlobalPlanifie(planSelectionne.fournisseurs).toLocaleString() }} $
            </p>
          </div>

          <div class="bg-amani-primary text-white p-8 rounded-xl shadow-2xl relative overflow-hidden group hover:scale-[1.02] transition-all duration-500">
            <div class="absolute top-0 right-0 p-8 opacity-10">
               <ClipboardCheck class="w-20 h-20" />
            </div>
            <p class="text-[10px] uppercase font-black text-white/40 tracking-widest font-poppins mb-6">Pilotage Dossier</p>
            <div class="flex items-center gap-6">
              <span class="text-6xl font-black font-poppins tracking-tighter">{{ planSelectionne.fournisseurs.length }}</span>
              <span class="text-[10px] uppercase font-black leading-relaxed opacity-80 tracking-widest">Fournisseurs<br />Sélectionnés</span>
            </div>
            <div class="mt-8 flex gap-4">
              <button @click="previsualiserRapportGlobal()"
                class="flex-1 py-4 bg-white text-amani-primary rounded-xl text-[9px] uppercase font-black tracking-widest transition-all hover:bg-slate-100 shadow-xl font-poppins flex items-center justify-center gap-2">
                <FileText class="w-4 h-4" /> Rapport Global
              </button>
              <button class="w-14 h-14 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center transition-all border border-white/10">
                <Archive class="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <!-- Supplier Sections -->
        <div v-for="f in planSelectionne.fournisseurs" :key="f.id"
          class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl shadow-3xl border border-white dark:border-slate-800 overflow-hidden animate-in fade-in slide-in-from-left-4 duration-700 group/vendor">

          <div class="p-10 bg-slate-900 text-white flex flex-col xl:flex-row justify-between items-start xl:items-center gap-10 relative overflow-hidden">
            <div class="absolute inset-0 bg-gradient-to-r from-amani-primary/20 to-transparent"></div>
            <div class="flex items-center gap-8 w-full xl:w-auto relative z-10">
              <div class="w-20 h-20 bg-amani-primary/80 backdrop-blur-md flex items-center justify-center rounded-xl text-3xl font-black font-poppins shadow-3xl border border-white/20">
                {{ f.id.charAt(0) }}
              </div>
              <div class="min-w-0 flex-1">
                <h2 class="text-3xl font-black uppercase tracking-tighter font-poppins truncate leading-none mb-3">{{ f.nom }}</h2>
                <div class="flex flex-wrap items-center gap-6">
                  <div class="flex items-center gap-2 text-[9px] text-white/40 uppercase font-black tracking-widest">
                     <MapPin class="w-3.5 h-3.5 text-amani-accent" /> {{ f.adresse }}
                  </div>
                  <div class="h-3 w-px bg-white/10 hidden sm:block"></div>
                  <div class="flex items-center gap-3 bg-white/5 rounded-xl px-4 py-2 border border-white/10 group-hover/vendor:border-amani-primary/30 transition-all">
                    <span class="text-[9px] text-amani-primary font-black uppercase tracking-widest">Pro-forma :</span>
                    <select v-model="f.refProforma" class="bg-transparent text-[10px] text-emerald-400 outline-none font-poppins font-black appearance-none cursor-pointer pr-6 relative">
                      <option value="">-- SAISIR --</option>
                      <option v-for="pf in getProformasForSupplier(f.id)" :key="pf" :value="pf">{{ pf }}</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="flex flex-wrap items-center gap-6 w-full xl:w-auto relative z-10">
              <button @click="previsualiserBC(f)"
                class="flex-1 xl:flex-none bg-white text-slate-900 px-8 py-4 rounded-xl text-[10px] uppercase font-black tracking-widest hover:bg-amani-primary hover:text-white transition-all shadow-2xl font-poppins flex items-center justify-center gap-3">
                <Eye class="w-5 h-5" /> Aperçu BC Plan
              </button>
              
              <div v-if="getDocumentsByDelivery('BC-PLAN-' + f.id).value.length > 0" class="flex gap-3">
                <button v-for="doc in getDocumentsByDelivery('BC-PLAN-' + f.id).value" :key="doc.id"
                  @click="ouvrirArchiveSpecifique(f, doc, 'bon_commande')"
                  class="px-5 py-3 bg-emerald-500/10 text-emerald-400 rounded-xl text-[9px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-emerald-500 hover:text-white transition-all border border-emerald-500/20 font-poppins">
                  <Archive class="w-4 h-4" /> {{ doc.number }}
                </button>
              </div>
            </div>
          </div>

          <div class="p-10 space-y-10">
            <div v-for="prod in f.produits" :key="prod.code"
              class="bg-slate-50/50 dark:bg-slate-800/30 p-8 rounded-xl border border-slate-100 dark:border-slate-700/50 relative overflow-hidden group/item">
              
              <div class="flex flex-col md:flex-row items-start md:items-center justify-between mb-10 border-b border-slate-200 dark:border-slate-700 pb-8 gap-8">
                <div class="flex items-center gap-6">
                  <div class="bg-slate-900 text-white px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] font-poppins shadow-xl">{{ prod.code }}</div>
                  <h4 class="text-xl font-black text-slate-800 dark:text-white font-poppins tracking-tighter uppercase">{{ prod.label }}</h4>
                </div>
                
                <div class="flex items-center gap-8 bg-white dark:bg-slate-900 p-4 rounded-xl shadow-xl border border-white dark:border-slate-800">
                  <div class="text-right">
                    <p class="text-[9px] text-slate-400 uppercase font-black tracking-widest mb-1">Prix Négocié / Unit</p>
                    <div class="flex items-center gap-3">
                      <span class="text-[10px] text-slate-300 line-through font-poppins">{{ prod.prixPlanifie }}$</span>
                      <div class="flex items-center gap-2 bg-amani-primary/5 px-4 py-2 rounded-xl border border-amani-primary/10">
                         <input v-model.number="prod.prixBase" type="number"
                           class="w-20 font-black text-amani-primary bg-transparent text-xl text-center outline-none font-poppins" />
                         <span class="text-sm font-black text-amani-primary">$</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="grid grid-cols-1 lg:grid-cols-2 gap-10">
                <!-- Destinations -->
                <div class="space-y-6">
                  <h5 class="text-[10px] font-black uppercase text-amani-primary tracking-[0.3em] font-poppins flex items-center gap-3 mb-6">
                    <div class="w-2 h-2 bg-amani-primary rounded-full animate-pulse"></div>
                    Allocation Destination
                  </h5>
                  <div class="grid grid-cols-1 gap-4">
                    <div v-for="(dest, dIdx) in prod.destinations" :key="dIdx"
                      class="bg-white/50 dark:bg-slate-900/50 p-6 rounded-xl border border-white dark:border-slate-800 flex justify-between items-center shadow-xl group/dest hover:scale-[1.02] transition-all">
                      <div class="flex items-center gap-4">
                         <div class="w-10 h-10 bg-slate-50 dark:bg-slate-800 rounded-lg flex items-center justify-center">
                            <MapPin class="w-5 h-5 text-amani-primary" />
                         </div>
                         <div>
                           <p class="text-[9px] font-black uppercase text-slate-400 tracking-widest mb-1">Dépôt Cible</p>
                           <p class="text-sm font-black uppercase font-poppins text-slate-800 dark:text-white">{{ dest.depot }}</p>
                         </div>
                      </div>
                      <div class="flex items-center gap-10">
                        <div class="text-center">
                          <p class="text-[9px] font-black uppercase text-slate-400 tracking-widest mb-2">Quantité</p>
                          <input v-model.number="dest.qty" type="number"
                            class="w-24 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary/20 rounded-xl py-3 font-black text-center text-amani-primary font-poppins outline-none transition-all shadow-inner" />
                        </div>
                        <div class="text-right min-w-[120px]">
                          <p class="text-[9px] font-black uppercase text-emerald-500 tracking-widest mb-1">Ligne Total</p>
                          <p class="text-lg font-black font-poppins text-slate-900 dark:text-white">{{ (dest.qty * prod.prixBase).toLocaleString() }} <span class="text-[10px] ml-1">$</span></p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Charges -->
                <div class="space-y-6">
                  <h5 class="text-[10px] font-black uppercase text-amani-accent tracking-[0.3em] font-poppins flex items-center gap-3 mb-6">
                    <div class="w-2 h-2 bg-amani-accent rounded-full animate-pulse"></div>
                    Régulation des Charges
                  </h5>
                  <div class="bg-white/50 dark:bg-slate-900/50 p-8 rounded-xl border border-white dark:border-slate-800 shadow-2xl">
                    <div class="space-y-4">
                      <div v-for="(c, cIdx) in prod.chargesGlobales" :key="cIdx"
                        class="flex flex-col xl:flex-row items-stretch xl:items-center gap-6 bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-50 dark:border-slate-700 shadow-lg group/charge hover:border-amani-accent/20 transition-all">
                        
                        <div class="flex-1 min-w-0">
                          <input v-model="c.label" class="text-xs font-black uppercase tracking-widest bg-transparent outline-none w-full text-slate-800 dark:text-white mb-3" />
                          <div class="flex items-center gap-3">
                            <select v-model="c.prestataireId" class="flex-1 bg-slate-50 dark:bg-slate-900 text-[10px] font-black p-3 rounded-xl border-none outline-none text-amani-primary appearance-none cursor-pointer">
                              <option :value="null">👤 JOURNALIERS / INDÉP.</option>
                              <option v-for="st in listeSousTraitants" :key="st.id" :value="st.id">{{ st.nom }}</option>
                            </select>
                            <input v-model="c.refProforma" v-if="c.prestataireId" placeholder="Ref. P.F." class="w-24 bg-amani-accent/5 border border-amani-accent/10 rounded-xl px-4 py-3 text-[10px] text-amani-accent font-black outline-none placeholder:opacity-30" />
                          </div>
                        </div>

                        <div class="flex items-center justify-between xl:justify-end gap-6 border-t xl:border-t-0 border-slate-100 dark:border-slate-700 pt-6 xl:pt-0">
                          <div class="text-right">
                            <p class="text-[9px] text-slate-300 line-through font-poppins mb-1">{{ c.montantPlanifie }}$</p>
                            <div class="flex items-center gap-2 bg-emerald-500/5 px-4 py-2 rounded-xl border border-emerald-500/10">
                               <input v-model.number="c.montant" class="w-16 font-black text-xl text-emerald-500 bg-transparent text-right outline-none font-poppins" />
                               <span class="text-sm font-black text-emerald-500">$</span>
                            </div>
                          </div>

                          <div class="flex flex-col gap-2">
                            <button @click="c.statut = c.statut === 'NEGOCIÉ' ? 'ATTENTE' : 'NEGOCIÉ'"
                              :class="c.statut === 'NEGOCIÉ' ? 'bg-emerald-500 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-400'"
                              class="px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all shadow-md font-poppins">
                              {{ c.statut }}
                            </button>
                            <button v-if="c.prestataireId" @click="previsualiserContrat(c)" class="bg-slate-900 text-white px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-amani-primary transition-all font-poppins">
                              CONTRAT
                            </button>
                          </div>
                        </div>
                      </div>
                      
                      <button @click="ajouterChargeGlobale(prod)" class="w-full py-6 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 hover:bg-amani-accent/5 hover:border-amani-accent/30 hover:text-amani-accent transition-all group">
                         <Plus class="w-6 h-6 mx-auto mb-2 opacity-30 group-hover:opacity-100 group-hover:scale-125 transition-all" />
                         Nouveau frais logistique
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Product Total Banner -->
              <div class="mt-12 bg-amani-primary text-white p-8 rounded-xl flex flex-col md:flex-row justify-between items-center gap-8 shadow-3xl shadow-amani-primary/20 relative overflow-hidden group/total">
                <div class="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover/total:opacity-100 transition-opacity"></div>
                <div class="relative z-10">
                  <p class="text-[10px] uppercase font-black tracking-[0.3em] opacity-60 mb-2 font-poppins">Total Acquisition Produit</p>
                  <div class="flex items-end gap-3">
                    <span class="text-5xl font-black font-poppins tracking-tighter">{{ calculerTotalProduit(prod).toLocaleString() }}</span>
                    <span class="text-xl font-black opacity-60 mb-2">$</span>
                  </div>
                </div>
                <div class="relative z-10 w-full md:w-auto">
                  <button @click="previsualiserBC(f, prod)"
                    class="w-full md:w-auto bg-white text-amani-primary px-10 py-5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-2xl hover:scale-105 active:scale-95 transition-all font-poppins flex items-center justify-center gap-4">
                    <PackageCheck class="w-6 h-6" />
                    Générer Bon de Commande
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <!-- MODALS & PREVIEWS -->
      <Modal v-if="showApercu" @close="showApercu = false">
        <template #body>
          <div class="bg-white text-slate-900 w-full max-w-[1100px] h-[90vh] flex flex-col rounded-xl shadow-3xl overflow-hidden print:rounded-none relative animate-in zoom-in-95 duration-300 font-inter">
            <header class="p-8 bg-slate-900 text-white flex justify-between items-center shrink-0 print:hidden">
               <div class="flex items-center gap-6">
                 <div class="w-14 h-14 bg-amani-primary rounded-xl flex items-center justify-center shadow-2xl">
                    <FileText class="w-8 h-8" />
                 </div>
                 <div>
                   <h2 class="text-2xl font-black font-poppins uppercase tracking-tighter leading-none">Visionneuse <span class="text-amani-accent">Documents</span></h2>
                   <p class="text-[9px] text-white/40 font-black uppercase tracking-widest mt-2">Dossier : {{ docToPreview?.number || 'Draft' }}</p>
                 </div>
               </div>
               
               <div class="flex gap-4">
                 <button @click="window.print()" class="px-8 py-4 bg-brand-500 hover:bg-brand-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-3 shadow-xl shadow-brand-500/20">
                   <Printer class="w-5 h-5" /> Imprimer le Document
                 </button>
                 <button @click="showApercu = false" class="p-4 hover:bg-white/10 rounded-xl transition-all">
                   <X class="w-8 h-8" />
                 </button>
               </div>
            </header>

            <div class="flex-1 overflow-y-auto p-12 bg-slate-100 custom-scrollbar print:bg-white print:p-0">
              <div class="max-w-[800px] mx-auto bg-white shadow-3xl p-12 rounded-xl print:shadow-none print:rounded-none">
                 <div v-if="currentPreviewMode === 'standard'" id="print-area">
                    <div v-if="currentDocType === 'rapport_global'" class="printable-document bg-white min-h-[29.7cm] flex flex-col p-[10mm] relative">
                      <!-- HEADER -->
                      <div class="w-full flex items-center justify-between border-b-2 border-amani-primary pb-6 mb-8">
                        <div class="flex gap-2 items-center">
                          <img src="/top-elements.png" alt="" class="bg-red-500 w- h-6" />
                          <div class="flex gap-2 items-center">
                            <div class="w-12 h-12 bg-amani-primary rounded-full flex items-center justify-center">
                              <h1 class="text-3xl font-black tracking-tighter uppercase text-white">AV</h1>
                            </div>
                            <div class="flex flex-col">
                              <h1 class="text-2xl font-black tracking-tighter uppercase text-amani-primary">AMANI VISION</h1>
                              <p class="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-1">Enterprise Resource Planning • Logistics</p>
                            </div>
                          </div>
                        </div>
                        <div class="text-[10px] text-gray-600 space-y-0.5 text-right font-black uppercase tracking-wider pr-4">
                          <p>Tel: +243 000 000 000</p>
                          <p>contact@amanivision.com</p>
                          <p>RCCM: CD/KIN/RCCM/12-B-0000</p>
                        </div>
                      </div>

                      <!-- CONTENT -->
                      <div class="flex-1" v-html="docToPreview?.html"></div>

                      <!-- FOOTER -->
                      <div class="mt-auto pt-10 relative">
                        <img src="/Bottom-Elements.png" class="w-full h-8 object-cover rounded-lg" alt="" />
                        <div class="mt-4 text-center text-[8px] font-black uppercase text-slate-300 tracking-[1em]">Amani Vision Operational Document • Plan v4</div>
                      </div>
                    </div>
                    <DynamicDocPreview v-else :isOpen="showApercu" :templateId="currentDocType" :documentData="mappedDocData" />
                 </div>
                 <div v-else class="space-y-12">
                   <div v-for="doc in linkedDocs" :key="doc.id">
                      <DynamicDocPreview :isOpen="showApercu" :templateId="doc.type" :documentData="doc" />
                   </div>
                 </div>
              </div>
            </div>

            <footer class="p-8 bg-slate-50 border-t flex justify-end gap-6 print:hidden">
               <button @click="archiveDocument" class="px-10 py-5 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-2xl hover:bg-amani-primary transition-all font-poppins">
                  📁 Certifier & Archiver
               </button>
               <button @click="showApercu = false" class="px-8 py-5 text-[11px] font-black uppercase text-slate-400 font-poppins">Fermer</button>
            </footer>
          </div>
        </template>
      </Modal>

    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useDocumentsStore } from '@/composables/useDocumentsStore';
import DynamicDocModal from '@/components/logistics/DynamicDocModal.vue';
import DynamicDocPreview from '@/components/logistics/DynamicDocPreview.vue';
import Modal from '@/components/profile/Modal.vue';
import { 
  FileCheck, Printer, X, Layout, FileText, ClipboardList, PackageCheck, List, Truck, Coins, Plus, 
  FolderOpen, Save, Handshake, TrendingDown, ClipboardCheck, Archive, MapPin, Eye, Building2, Package as PackageIcon,
  Warehouse, Ship, Clock, Check, Users
} from 'lucide-vue-next';

const docStore = useDocumentsStore();
const { getDocumentsByDelivery, saveDocument } = docStore;

const sidebarOuverte = ref(true);
const showApercu = ref(false);
const docToPreview = ref(null);
const currentPreviewMode = ref('standard');
const currentDocType = ref('bon_commande');

const listeSousTraitants = ref([
  { id: 'BOL', nom: 'Bolloré Logistics', type: 'Transport', adresse: 'Quai du Port, Mombasa' },
  { id: 'SGS', nom: 'SGS Inspection', type: 'Qualité/Contrôle', adresse: 'Avenue de la Paix, Goma' },
  { id: 'ZTF', nom: 'Zami Trans-Frontier', type: 'Douane', adresse: 'Kasindi Border, RDC' },
  { id: 'TR-EST', nom: 'Trans-Est SARL', type: 'Manutention', adresse: 'Beni, RDC' }
]);

const registreProformas = {
  'SIKA': ['PR-SIKA-2026-01', 'PR-SIKA-2026-02'],
  'BOL': ['BC-BOL-99'],
  'RW-STL': ['PF-RW-001'],
  'ET-DXB': ['INV-ET-449', 'QT-ET-882'],
  'CSS-CN': ['PRO-CSS-2026-V1']
};

const getProformasForSupplier = (sId) => registreProformas[sId] || [];

const bibliothequePlans = ref([
  {
    id: 'PLAN-2026-MULTI', nom: 'Commandes Groupées - Split Fournisseurs', date: '20/04/2026',
    fournisseurs: [
      {
        id: 'SUP-01', nom: 'Global Logistics Kenya', adresse: 'Mombasa Port', contact: '+254 111 222', refProforma: 'QT-GLK-99',
        produits: [
          {
            code: 'PROD-A', label: 'Ciment Portland Premium',
            prixPlanifie: 10, prixBase: 9.5,
            destinations: [{ depot: 'BENI', qty: 1000 }],
            chargesGlobales: [{ label: 'Transit Portuaire', montantPlanifie: 200, montant: 180, statut: 'NEGOCIÉ', prestataireId: 'BOL' }]
          },
          {
            code: 'PROD-B', label: 'Fer à Béton D12',
            prixPlanifie: 50, prixBase: 48,
            destinations: [{ depot: 'BENI', qty: 500 }],
            chargesGlobales: []
          }
        ]
      },
      {
        id: 'SUP-02', nom: 'Dar Es Salaam Trading', adresse: 'Tanzania Hub', contact: '+255 444 555', refProforma: 'PF-DAR-2026',
        produits: [
          {
            code: 'PROD-A', label: 'Ciment Portland Premium',
            prixPlanifie: 10, prixBase: 9.8,
            destinations: [{ depot: 'GOMA', qty: 2000 }],
            chargesGlobales: [{ label: 'Douane Transit', montantPlanifie: 500, montant: 500, statut: 'ATTENTE', prestataireId: 'ZTF' }]
          },
          {
            code: 'PROD-B', label: 'Fer à Béton D12',
            prixPlanifie: 50, prixBase: 49.5,
            destinations: [{ depot: 'GOMA', qty: 1000 }],
            chargesGlobales: []
          }
        ]
      }
    ]
  },
  {
    id: 'PLAN-2026-ELEC', nom: 'Infrastructure Énergétique - Goma Nord', date: '28/04/2026',
    fournisseurs: [
      {
        id: 'ET-DXB', nom: 'Electro-Tech Dubai', adresse: 'Jebel Ali Free Zone', contact: '+971 444 888', refProforma: 'INV-ET-449',
        produits: [
          {
            code: 'GEN-250', label: 'Générateur Diesel 250KVA',
            prixPlanifie: 25000, prixBase: 24200,
            destinations: [{ depot: 'GOMA', qty: 2 }],
            chargesGlobales: [
              { label: 'Fret Aérien (Emirates)', montantPlanifie: 4500, montant: 4200, statut: 'NEGOCIÉ', prestataireId: 'BOL' },
              { label: 'Assurance Transit', montantPlanifie: 500, montant: 450, statut: 'NEGOCIÉ', prestataireId: null }
            ]
          },
          {
            code: 'SOL-450', label: 'Panneaux Solaires Monocristallins 450W',
            prixPlanifie: 180, prixBase: 165,
            destinations: [{ depot: 'GOMA', qty: 200 }],
            chargesGlobales: []
          }
        ]
      },
      {
        id: 'CSS-CN', nom: 'China Steel & Structure', adresse: 'Guangzhou Industrial Park', contact: '+86 20 888', refProforma: 'PRO-CSS-2026-V1',
        produits: [
          {
            code: 'H-BEAM', label: 'Poutrelles Acier H-Beam 12m',
            prixPlanifie: 450, prixBase: 410,
            destinations: [{ depot: 'BENI', qty: 50 }, { depot: 'GOMA', qty: 50 }],
            chargesGlobales: [
              { label: 'Transport Maritime (Maersk)', montantPlanifie: 8000, montant: 7500, statut: 'ATTENTE', prestataireId: 'BOL' }
            ]
          }
        ]
      }
    ]
  }
]);

const planSelectionne = ref(bibliothequePlans.value[0]);

const calculerTotalProduit = (prod) => {
  const baseValue = prod.destinations.reduce((acc, d) => acc + (d.qty * (prod.prixBase || 0)), 0);
  const totalCharges = prod.chargesGlobales.reduce((acc, c) => acc + (c.montant || 0), 0);
  return baseValue + totalCharges;
};

const calculerTotalGlobal = (fournisseurs) => {
  return fournisseurs.reduce((acc, f) => acc + f.produits.reduce((pAcc, p) => pAcc + calculerTotalProduit(p), 0), 0);
};

const calculerTotalGlobalPlanifie = (fournisseurs) => {
  return fournisseurs.reduce((acc, f) => acc + f.produits.reduce((pAcc, p) => {
    const baseValue = p.destinations.reduce((dAcc, d) => dAcc + (d.qty * p.prixPlanifie), 0);
    const totalCharges = p.chargesGlobales.reduce((cAcc, c) => cAcc + (c.montantPlanifie || 0), 0);
    return pAcc + baseValue + totalCharges;
  }, 0), 0);
};

const totalChargesTotal = (plan) => {
  return plan.fournisseurs.reduce((acc, f) => acc + f.produits.reduce((pAcc, p) => pAcc + p.chargesGlobales.length, 0), 0);
};

const totalChargesNegociees = (plan) => {
  return plan.fournisseurs.reduce((acc, f) => acc + f.produits.reduce((pAcc, p) => pAcc + p.chargesGlobales.filter(c => c.statut === 'NEGOCIÉ').length, 0), 0);
};

const calculerAvancementNegoc = (plan) => {
  const total = totalChargesTotal(plan);
  if (total === 0) return 0;
  return Math.round((totalChargesNegociees(plan) / total) * 100);
};

const ajouterChargeGlobale = (prod) => {
  prod.chargesGlobales.push({ label: 'Nouveau Frais', montantPlanifie: 0, montant: 0, statut: 'ATTENTE', prestataireId: null });
};

const previsualiserBC = (f, specificProd = null) => {
  docToPreview.value = null;
  const prods = (specificProd ? [specificProd] : f.produits).filter(p => p.destinations.some(d => d.qty > 0));
  const totalF = specificProd ? calculerTotalProduit(specificProd) : prods.reduce((acc, p) => acc + calculerTotalProduit(p), 0);
  currentDocType.value = 'bon_commande';
  currentPreviewMode.value = 'standard';
  docToPreview.value = { id: `BC-PLAN-${f.id}`, number: `BC-PLAN-${f.id}`, nom: f.nom, total: totalF, items: prods };
  showApercu.value = true;
};

const previsualiserRapportGlobal = () => {
  docToPreview.value = null;
  const p = planSelectionne.value;
  currentDocType.value = 'rapport_global';
  currentPreviewMode.value = 'standard';
  docToPreview.value = { 
    id: p.id, number: `RAPPORT-${p.id}`,
    html: `<div style="padding:40px;"><h1>RAPPORT GLOBAL : ${p.nom}</h1><p>Analyse des coûts consolidés.</p></div>` 
  };
  showApercu.value = true;
};

const previsualiserContrat = (charge) => {
  docToPreview.value = null;
  const st = listeSousTraitants.value.find(s => s.id === charge.prestataireId);
  currentDocType.value = 'contrat_prestation';
  currentPreviewMode.value = 'standard';
  docToPreview.value = {
    id: `CONTRAT-${charge.prestataireId}-${Date.now()}`,
    number: `CTR-${charge.prestataireId}`,
    nom: st?.nom || 'Indépendant',
    adresse: st?.adresse || 'N/A',
    objet: charge.label,
    total: charge.montant
  };
  showApercu.value = true;
};

const mappedDocData = computed(() => {
  if (!docToPreview.value) return null;
  
  if (currentDocType.value === 'contrat_prestation') {
    return {
      reference: docToPreview.value.number,
      date: new Date().toLocaleDateString('fr-FR'),
      prestataire: docToPreview.value.nom,
      prestataire_adresse: docToPreview.value.adresse,
      date_contrat: new Date().toLocaleDateString(),
      objet: docToPreview.value.objet,
      description_service: "Prestation de service logistique dans le cadre du dossier d'approvisionnement.",
      montant_total: docToPreview.value.total,
      modalites_paiement: "Paiement à 30 jours après réception de facture.",
      duree: "Ponctuelle"
    };
  }

  return {
    reference: docToPreview.value.number,
    date: new Date().toLocaleDateString('fr-FR'),
    fournisseur: docToPreview.value.nom,
    date_commande: new Date().toLocaleDateString(),
    montant_total: docToPreview.value.total,
    articles: (docToPreview.value.items || []).map(i => ({
      reference: i.code, description: i.label, quantite: i.destinations.reduce((acc, d) => acc + d.qty, 0), unite: 'Unit'
    }))
  };
});

const linkedDocs = computed(() => docToPreview.value ? getDocumentsByDelivery(docToPreview.value.id).value : []);

function ouvrirArchiveSpecifique(target, doc, type) {
    docToPreview.value = target || { id: doc.deliveryId, number: doc.number };
    currentDocType.value = type;
    currentPreviewMode.value = 'archived';
    showApercu.value = true;
}

function archiveDocument() {
  saveDocument({
    id: `ARCH-${Date.now()}`, deliveryId: docToPreview.value.id, templateId: currentDocType.value,
    number: `ARCH-${docToPreview.value.id}-${new Date().getTime()}`, reference: docToPreview.value.number,
    data: mappedDocData.value
  });
  alert('Document archivé avec succès.');
}
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 6px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(63, 94, 181, 0.1); border-radius: 12px; }
.fade-enter-active, .fade-leave-active { transition: opacity 0.4s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
