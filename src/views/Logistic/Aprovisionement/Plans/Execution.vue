<template>
  <div class="h-screen w-full font-inter bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex overflow-hidden transition-colors duration-500">

    <!-- Sidebar: Dossiers -->
    <div :class="sidebarOuverte ? 'w-96' : 'w-0'"
      class="fixed lg:relative z-[60] bg-slate-900 text-white flex flex-col border-r border-white/5 transition-all duration-500 ease-in-out h-full print:hidden overflow-hidden">
      <div class="min-w-[24rem] h-full flex flex-col">
        <div class="p-8 border-b border-white/5 bg-gradient-to-br from-slate-900 to-black relative overflow-hidden group">
           <div class="absolute inset-0 bg-gradient-to-r from-amani-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
           <div class="relative z-10">
              <h2 class="text-3xl font-black font-poppins uppercase tracking-tighter text-amani-primary leading-none">Execution<span class="text-white">Hub</span></h2>
              <p class="text-[9px] text-white/40 uppercase tracking-[0.4em] font-black mt-3">Suivi Administratif & Flux</p>
           </div>
        </div>
        
        <div class="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
          <div v-for="folder in folders" :key="folder.id" @click="selectedFolder = folder"
            :class="selectedFolder.id === folder.id ? 'bg-amani-primary ring-4 ring-amani-primary/20 translate-x-2' : 'bg-white/5 hover:bg-white/10'"
            class="p-6 rounded-xl cursor-pointer transition-all border border-white/5 relative group overflow-hidden">
            <div class="relative z-10">
              <p class="text-[8px] font-black uppercase text-white/40 tracking-widest mb-2 font-poppins">DOSSIER REF: {{ folder.id }}</p>
              <h3 class="text-sm font-black uppercase tracking-tight font-poppins group-hover:text-white transition-colors">{{ folder.name }}</h3>
            </div>
          </div>
        </div>

        <div class="p-8 bg-black/40 border-t border-white/5">
           <div class="bg-white/5 p-6 rounded-xl border border-white/5">
              <p class="text-[9px] font-black uppercase text-white/40 tracking-widest mb-2">Statut Global</p>
              <div class="h-2 bg-white/10 rounded-full overflow-hidden">
                 <div class="h-full bg-amani-primary w-[65%] shadow-[0_0_8px_#3F5EB5]"></div>
              </div>
           </div>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="flex-1 flex flex-col overflow-hidden relative">
      <div class="absolute inset-0 bg-gradient-to-br from-amani-primary/[0.02] to-transparent pointer-events-none"></div>

      <header class="h-24 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-b border-white dark:border-slate-800 flex items-center justify-between px-8 shadow-xl z-40 shrink-0 transition-colors">
        <div class="flex items-center gap-8 min-w-0">
          <button @click="sidebarOuverte = !sidebarOuverte"
            class="w-12 h-12 bg-slate-50 dark:bg-slate-800 hover:bg-amani-primary text-slate-400 hover:text-white rounded-xl transition-all shadow-inner flex items-center justify-center group">
            <FolderOpen v-if="sidebarOuverte" class="w-6 h-6 group-hover:scale-110 transition-transform" />
            <Folder v-else class="w-6 h-6 group-hover:scale-110 transition-transform" />
          </button>
          
          <div class="min-w-0">
            <h1 class="text-3xl font-black uppercase tracking-tighter font-poppins truncate leading-none">
              {{ selectedFolder.name }} <span class="text-amani-primary">{{ selectedFolder.id }}</span>
            </h1>
            <nav class="flex gap-8 mt-4">
              <button v-for="step in steps" :key="step.id" @click="currentStep = step.id"
                :class="currentStep === step.id ? 'text-amani-primary' : 'text-slate-400'"
                class="text-[10px] uppercase font-black tracking-widest pb-1 transition-all relative group/nav">
                {{ step.label }}
                <div v-if="currentStep === step.id" class="absolute -bottom-1 left-0 w-full h-1 bg-amani-primary rounded-full animate-in slide-in-from-left duration-300"></div>
                <div v-else class="absolute -bottom-1 left-0 w-0 h-1 bg-amani-primary/20 rounded-full group-hover/nav:w-full transition-all duration-300"></div>
              </button>
            </nav>
          </div>
        </div>

        <div class="flex gap-4">
           <div class="w-12 h-12 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center text-slate-400 hover:text-amani-primary transition-all cursor-pointer">
              <Bell class="w-6 h-6" />
           </div>
        </div>
      </header>

      <main class="flex-1 overflow-y-auto p-8 bg-transparent custom-scrollbar">

        <!-- STEP 1: DEMANDE DE PRIX -->
        <section v-if="currentStep === 'price_request'" class="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div class="grid grid-cols-1 xl:grid-cols-3 gap-10">
            <!-- Sidebar Selection -->
            <div class="xl:col-span-1 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl p-8 shadow-2xl border border-white dark:border-slate-800 space-y-8 h-fit sticky top-0">
              <div class="flex items-center gap-4 border-b border-slate-100 dark:border-slate-800 pb-6">
                 <div class="w-12 h-12 bg-amani-primary/10 rounded-xl flex items-center justify-center">
                    <Send class="w-6 h-6 text-amani-primary" />
                 </div>
                 <h2 class="text-xl font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins">Initialiser Demande</h2>
              </div>

              <div class="space-y-6">
                <div class="space-y-3">
                  <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-4 font-poppins">1. Choisir Fournisseur</label>
                  <div class="relative group">
                    <Building2 class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-amani-primary opacity-50" />
                    <select v-model="selection.supplierId"
                      class="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-[11px] font-black uppercase tracking-widest focus:ring-4 focus:ring-amani-primary/10 transition-all cursor-pointer dark:text-white appearance-none">
                      <option value="" disabled>Sélectionner partenaire...</option>
                      <option v-for="s in mockSuppliers" :key="s.id" :value="s.id">{{ s.nom }}</option>
                    </select>
                  </div>
                </div>

                <div class="space-y-3">
                  <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-4 font-poppins">2. Sélectionner Besoins</label>
                  <div class="space-y-3 max-h-80 overflow-y-auto pr-3 custom-scrollbar">
                    <div v-for="need in approvedNeeds" :key="need.id" @click="toggleNeedSelection(need)"
                      :class="selection.selectedNeedIds.includes(need.id) ? 'border-amani-primary bg-amani-primary/5 ring-4 ring-amani-primary/5' : 'bg-slate-50 dark:bg-slate-800 border-transparent'"
                      class="p-5 rounded-xl cursor-pointer transition-all border-2 group shadow-sm hover:shadow-md">
                      <div class="flex justify-between items-start">
                         <p class="text-[11px] font-black uppercase tracking-tighter group-hover:text-amani-primary transition-colors">{{ need.title }}</p>
                         <CheckCircle v-if="selection.selectedNeedIds.includes(need.id)" class="w-4 h-4 text-amani-primary animate-in zoom-in" />
                      </div>
                      <div class="flex items-center gap-4 mt-3">
                         <div class="flex items-center gap-1.5 px-2 py-1 bg-white dark:bg-slate-900 rounded-lg text-[9px] font-black uppercase text-slate-400">
                            <Hash class="w-3 h-3" /> {{ need.qty }}
                         </div>
                         <div class="flex items-center gap-1.5 px-2 py-1 bg-white dark:bg-slate-900 rounded-lg text-[9px] font-black uppercase text-slate-400">
                            <MapPin class="w-3 h-3" /> {{ need.sourceDept }}
                         </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="space-y-3">
                  <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-4 font-poppins">3. Libellé Destination</label>
                  <div class="relative group">
                    <Globe class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-amani-primary opacity-50" />
                    <input v-model="selection.label" type="text" placeholder="Ex: Entrepôt Principal..."
                      class="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-[11px] font-black uppercase tracking-widest focus:ring-4 focus:ring-amani-primary/10 transition-all dark:text-white outline-none" />
                  </div>
                </div>

                <button @click="generatePriceRequest"
                  :disabled="!selection.supplierId || selection.selectedNeedIds.length === 0 || !selection.label"
                  class="w-full py-5 bg-amani-primary text-white rounded-xl text-[10px] uppercase font-black tracking-widest shadow-3xl shadow-amani-primary/20 disabled:opacity-20 transition-all hover:scale-[1.02] active:scale-95 font-poppins flex items-center justify-center gap-3 mt-6">
                  <ArrowRightCircle class="w-5 h-5" />
                  Transmettre Demande
                </button>
              </div>
            </div>

            <!-- List Active Requests -->
            <div class="xl:col-span-2 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl p-10 shadow-2xl border border-white dark:border-slate-800">
              <h2 class="text-2xl font-black uppercase tracking-tighter mb-10 font-poppins text-slate-800 dark:text-white">Demandes en cours de cotation</h2>
              <div class="space-y-6">
                <div v-for="req in priceRequests" :key="req.id"
                  class="bg-slate-50/50 dark:bg-slate-800/50 p-8 rounded-xl flex flex-col md:flex-row justify-between items-center group hover:bg-white dark:hover:bg-slate-800 transition-all border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-xl hover:scale-[1.01]">
                  <div class="flex items-center gap-8 w-full md:w-auto">
                    <div class="w-20 h-20 bg-white dark:bg-slate-900 rounded-xl flex items-center justify-center shadow-xl border border-slate-100 dark:border-slate-800 group-hover:bg-amani-primary group-hover:text-white transition-all">
                       <FileText class="w-10 h-10" />
                    </div>
                    <div>
                      <p class="text-[10px] text-amani-primary font-black uppercase tracking-widest font-poppins mb-2">{{ req.id }} • {{ getSupplierName(req.supplierId) }}</p>
                      <h3 class="text-xl font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins leading-none">{{ req.label }}</h3>
                      <p class="text-[9px] text-slate-400 mt-3 font-black uppercase tracking-widest flex items-center gap-2">
                         <Package class="w-3.5 h-3.5" /> {{ req.items.length }} Articles en cours de cotation
                      </p>
                    </div>
                  </div>
                  <div class="flex items-center gap-6 mt-6 md:mt-0 w-full md:w-auto">
                    <div :class="req.status === 'responded' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-amani-accent/10 text-amani-accent border-amani-accent/20'"
                      class="px-5 py-2 rounded-xl text-[10px] uppercase font-black tracking-widest border font-poppins">
                      {{ req.status === 'responded' ? 'Réponse reçue' : 'En attente' }}
                    </div>
                    <button v-if="req.status === 'sent'" @click="prepareManualPF(req)"
                      class="px-8 py-4 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-amani-primary transition-all shadow-xl active:scale-95 font-poppins flex items-center gap-3">
                      Enregistrer Réponse <ArrowRight class="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                <div v-if="priceRequests.length === 0" class="py-24 text-center border-4 border-dashed border-slate-100 dark:border-slate-800 rounded-xl">
                   <PackageOpen class="w-20 h-20 mx-auto text-slate-200 mb-6" />
                   <p class="text-[11px] font-black uppercase tracking-[0.4em] text-slate-300">Aucune demande active</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- STEP 2: PRO-FORMA / CONTRAT -->
        <section v-if="currentStep === 'proforma'" class="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl p-10 shadow-2xl border border-white dark:border-slate-800 relative overflow-hidden">
            <div class="flex justify-between items-center mb-16 relative z-10">
              <div>
                 <h2 class="text-4xl font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none">Réponses <span class="text-amani-primary">& Cotations</span></h2>
                 <p class="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-4">Enregistrement des factures pro-forma & contrats</p>
              </div>
              <button v-if="!pfForm.dpId && !showPendingSelector" @click="showPendingSelector = true"
                class="px-8 py-5 bg-amani-primary text-white rounded-xl text-[11px] font-black uppercase tracking-widest shadow-3xl shadow-amani-primary/30 hover:scale-105 transition-all active:scale-95 flex items-center gap-4 font-poppins">
                <PlusCircle class="w-6 h-6" />
                Nouveau Document Reçu
              </button>
            </div>

            <!-- DP PENDING SELECTOR -->
            <div v-if="showPendingSelector" class="space-y-6 animate-in slide-in-from-top-4 duration-500 mb-16">
              <div class="flex justify-between items-center bg-amani-primary/5 p-6 rounded-xl border border-amani-primary/10">
                <p class="text-[11px] font-black uppercase tracking-widest text-amani-primary font-poppins">Sélectionner la Demande de Prix correspondante</p>
                <button @click="showPendingSelector = false" class="p-2 hover:bg-rose-500/10 rounded-xl text-rose-500 transition-all"><X class="w-6 h-6" /></button>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div v-for="req in priceRequests.filter(r => r.status === 'sent')" :key="req.id"
                  @click="selectDPForResponse(req)"
                  class="bg-white dark:bg-slate-800 p-8 rounded-xl border-2 border-transparent hover:border-amani-primary cursor-pointer transition-all shadow-xl group flex flex-col justify-between h-48 relative overflow-hidden">
                  <div class="absolute -right-4 -bottom-4 opacity-5 group-hover:scale-125 transition-transform"><FileText class="w-32 h-32" /></div>
                  <div class="relative z-10">
                    <p class="text-[10px] font-black uppercase text-amani-primary tracking-widest font-poppins mb-3">{{ req.id }}</p>
                    <h4 class="text-xl font-black uppercase tracking-tighter font-poppins text-slate-800 dark:text-white group-hover:text-amani-primary transition-colors leading-none">{{ req.label }}</h4>
                  </div>
                  <div class="flex justify-between items-center relative z-10">
                     <span class="text-[9px] font-black uppercase tracking-widest text-slate-400">{{ getSupplierName(req.supplierId) }}</span>
                     <ArrowRight class="w-6 h-6 text-amani-primary translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all" />
                  </div>
                </div>
              </div>
            </div>

            <!-- List Documents -->
            <div v-if="!pfForm.dpId && !showPendingSelector" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              <div v-for="pf in proformas" :key="pf.id"
                class="bg-slate-50/50 dark:bg-slate-800/50 rounded-xl overflow-hidden group transition-all hover:shadow-3xl border border-transparent hover:border-amani-primary/20 flex flex-col justify-between shadow-lg relative h-[400px]">
                
                <div class="p-8">
                  <div class="flex justify-between items-start mb-8">
                    <div>
                      <span class="px-4 py-1.5 bg-white dark:bg-slate-900 text-[9px] font-black uppercase tracking-widest rounded-xl shadow-inner border border-slate-100 dark:border-slate-700 text-amani-primary">
                        {{ pf.number.includes('PF') ? 'Facture Pro-forma' : 'Contrat' }}
                      </span>
                      <h3 class="text-2xl font-black font-poppins uppercase tracking-tighter mt-4 text-slate-800 dark:text-white leading-none">{{ pf.number }}</h3>
                      <p class="text-[9px] text-slate-400 mt-3 font-black uppercase tracking-widest">{{ getSupplierName(pf.supplierId) }}</p>
                    </div>
                    <div class="text-right">
                      <p class="text-3xl font-black font-poppins text-amani-primary tracking-tighter leading-none">{{ pf.total.toLocaleString() }}<span class="text-xs ml-1">$</span></p>
                    </div>
                  </div>

                  <div class="space-y-3 pt-6 border-t border-slate-200 dark:border-slate-700">
                    <div v-for="item in pf.items" :key="item.id"
                      class="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-slate-500 opacity-80">
                      <span class="truncate pr-4">{{ item.name }}</span>
                      <span class="text-amani-primary whitespace-nowrap">x{{ item.qty }}</span>
                    </div>
                  </div>
                </div>

                <div class="p-8 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
                  <button v-if="pf.status !== 'converted'" @click="convertToBC(pf)"
                    class="w-full py-5 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-2xl hover:bg-amani-primary transition-all flex items-center justify-center gap-4 group/btn font-poppins">
                    <span>Générer Bon Commande</span>
                    <ArrowRight class="w-5 h-5 group-hover/btn:translate-x-2 transition-transform" />
                  </button>
                  <div v-else
                    class="flex items-center justify-center gap-3 p-5 bg-emerald-500/10 text-emerald-500 rounded-xl font-black text-[10px] uppercase tracking-widest border border-emerald-500/20 font-poppins">
                    <CheckCircle class="w-5 h-5" /> BC GÉNÉRÉ
                  </div>
                </div>
              </div>
            </div>

            <!-- RECORDING FORM -->
            <div v-else class="max-w-5xl mx-auto space-y-12 animate-in slide-in-from-bottom-10 duration-1000 pb-20">
              <div class="flex flex-col md:flex-row justify-between items-end border-b-4 border-slate-900 dark:border-slate-700 pb-12 gap-10">
                <div class="flex-1 grid grid-cols-1 md:grid-cols-2 gap-10 items-end w-full">
                  <div class="space-y-4">
                    <label class="text-[11px] font-black uppercase text-slate-400 tracking-[0.3em] font-poppins ml-4">Libellé Dossier</label>
                    <input v-model="pfForm.label" type="text"
                      class="w-full bg-white dark:bg-slate-800 border-2 border-slate-900 dark:border-slate-700 rounded-xl p-6 text-3xl font-black uppercase font-poppins outline-none focus:border-amani-primary transition-all shadow-3xl text-slate-900 dark:text-white" />
                  </div>
                  <div class="space-y-4">
                    <label class="text-[11px] font-black uppercase text-slate-400 tracking-[0.3em] font-poppins ml-4">Partenaire Stratégique</label>
                    <div class="relative group">
                       <select v-model="pfForm.supplierId"
                         class="w-full bg-white dark:bg-slate-800 border-2 border-slate-900 dark:border-slate-700 rounded-xl p-6 text-lg font-black uppercase font-poppins outline-none focus:border-amani-primary transition-all shadow-3xl appearance-none text-slate-900 dark:text-white">
                         <option v-for="s in mockSuppliers" :key="s.id" :value="s.id">{{ s.nom }}</option>
                       </select>
                       <Building2 class="absolute right-6 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-400 pointer-events-none group-focus-within:text-amani-primary transition-colors" />
                    </div>
                  </div>
                </div>
                <div class="text-right w-full md:w-80 space-y-4">
                  <label class="text-[11px] font-black uppercase text-slate-400 tracking-[0.3em] font-poppins">Référence Document</label>
                  <input v-model="pfForm.docNumber" type="text" placeholder="PF-202X..."
                    class="w-full bg-white dark:bg-slate-800 border-2 border-slate-900 dark:border-slate-700 rounded-xl p-6 text-lg font-black uppercase font-poppins outline-none focus:border-amani-accent transition-all shadow-3xl text-amani-accent placeholder:opacity-20" />
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div v-for="(field, fIdx) in [
                  { label: 'Date Document', value: 'date', type: 'date', icon: Calendar },
                  { label: 'Validité Offre', value: 'validity', type: 'text', icon: ShieldCheck, placeholder: 'Ex: 30 Jours' },
                  { label: 'Conditions Paiement', value: 'paymentTerms', type: 'text', icon: CreditCard, placeholder: 'Ex: Virement' }
                ]" :key="fIdx" class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-8 rounded-xl border border-white dark:border-slate-800 shadow-2xl flex items-center gap-6">
                  <div class="w-12 h-12 bg-amani-primary/10 rounded-xl flex items-center justify-center">
                    <component :is="field.icon" class="w-6 h-6 text-amani-primary" />
                  </div>
                  <div class="flex-1">
                    <label class="text-[9px] font-black uppercase text-slate-400 tracking-widest font-poppins mb-2 block">{{ field.label }}</label>
                    <input v-model="pfForm[field.value]" :type="field.type" :placeholder="field.placeholder"
                      class="w-full bg-transparent border-none p-0 text-xs font-black uppercase font-poppins outline-none focus:ring-0 text-slate-800 dark:text-white" />
                  </div>
                </div>
              </div>

              <div class="bg-white dark:bg-slate-900 rounded-xl shadow-3xl overflow-hidden border border-slate-100 dark:border-slate-800">
                <table class="w-full text-left border-collapse">
                  <thead>
                    <tr class="bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest font-poppins">
                      <th class="p-8">Désignation & Détails</th>
                      <th class="p-8 text-center w-40">Quantité</th>
                      <th class="p-8 text-right w-60">Prix Unit. ($)</th>
                      <th class="p-8 text-right w-60">Ligne Total</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                    <tr v-for="(item, idx) in pfForm.items" :key="idx" class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                      <td class="p-8">
                        <input v-model="item.name" type="text"
                          class="w-full bg-slate-50 dark:bg-slate-900 border-2 border-transparent focus:border-amani-primary/20 rounded-xl p-4 text-sm font-black uppercase font-poppins outline-none transition-all shadow-inner text-slate-800 dark:text-white mb-3" />
                        <div class="flex items-center gap-3">
                           <span class="text-[9px] font-black uppercase text-slate-400 tracking-widest font-poppins">Unité :</span>
                           <input v-model="item.unit" type="text" class="bg-slate-50 dark:bg-slate-900 border-none rounded-lg px-3 py-1.5 text-[10px] font-black uppercase font-poppins text-amani-primary outline-none" />
                        </div>
                      </td>
                      <td class="p-8 text-center">
                        <input v-model.number="item.qty" type="number"
                          class="w-24 bg-slate-50 dark:bg-slate-900 border-none rounded-xl p-4 text-center text-xs font-black font-poppins outline-none focus:ring-4 focus:ring-amani-primary/5 shadow-inner text-slate-800 dark:text-white" />
                      </td>
                      <td class="p-8 text-right">
                        <div class="relative">
                          <input v-model.number="item.price" type="number" step="0.01"
                            class="w-48 bg-amani-primary/5 border-2 border-amani-primary/10 rounded-xl p-4 text-right text-sm font-black font-poppins outline-none focus:border-amani-primary transition-all shadow-inner text-amani-primary" />
                          <span class="absolute left-4 top-1/2 -translate-y-1/2 text-xs font-black text-amani-primary opacity-30">$</span>
                        </div>
                      </td>
                      <td class="p-8 text-right relative group/row">
                        <p class="text-xl font-black font-poppins text-slate-900 dark:text-white tracking-tighter">{{ (item.price * item.qty).toLocaleString() }}<span class="text-xs ml-1">$</span></p>
                        <button @click="removeItemFromPF(idx)"
                          class="absolute -right-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white text-rose-500 rounded-full shadow-2xl border border-rose-50 flex items-center justify-center opacity-0 group-hover/row:opacity-100 group-hover/row:right-4 transition-all hover:bg-rose-500 hover:text-white">
                          <X class="w-6 h-6" />
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td colspan="4" class="p-8 bg-slate-50/30 dark:bg-slate-950/30">
                        <button @click="addItemToPF"
                          class="w-full py-8 border-4 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl text-[11px] font-black uppercase tracking-[0.5em] text-slate-400 hover:border-amani-primary hover:text-amani-primary hover:bg-amani-primary/5 transition-all group/add">
                          <Plus class="w-8 h-8 mx-auto mb-4 opacity-30 group-hover/add:scale-125 transition-transform" />
                          Ajouter une ligne d'article supplémentaire
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>

                <div class="p-10 bg-slate-950 flex flex-col md:flex-row justify-between items-center text-white relative overflow-hidden">
                  <div class="absolute inset-0 bg-gradient-to-r from-amani-primary/20 to-transparent"></div>
                  <div class="flex gap-6 relative z-10 w-full md:w-auto">
                    <button @click="pfForm.dpId = ''"
                      class="flex-1 md:flex-none px-12 py-5 bg-white/5 hover:bg-white/10 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all font-poppins border border-white/10">Annuler</button>
                    <button @click="submitManualProforma" :disabled="!pfForm.docNumber || pfFormTotal <= 0"
                      class="flex-1 md:flex-none px-12 py-5 bg-amani-primary hover:bg-amani-primary/90 rounded-xl text-[11px] font-black uppercase tracking-widest shadow-3xl shadow-amani-primary/40 transition-all active:scale-95 disabled:opacity-20 font-poppins flex items-center justify-center gap-4">
                      <Save class="w-5 h-5" /> Certifier Document
                    </button>
                  </div>
                  <div class="text-right mt-8 md:mt-0 relative z-10 w-full md:w-auto">
                    <p class="text-[10px] uppercase font-black text-white/40 mb-2 tracking-[0.3em]">Total Général Net HT</p>
                    <div class="flex items-end justify-end gap-3">
                      <span class="text-6xl font-black font-poppins tracking-tighter text-amani-primary">{{ pfFormTotal.toLocaleString() }}</span>
                      <span class="text-2xl font-black text-amani-primary mb-2">$</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- STEP 3: BON DE COMMANDE -->
        <section v-if="currentStep === 'po'" class="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl p-10 shadow-2xl border border-white dark:border-slate-800">
            <h2 class="text-3xl font-black uppercase tracking-tighter mb-12 font-poppins text-slate-900 dark:text-white leading-none">Bons de Commande <span class="text-amani-primary">Consolidés</span></h2>
            
            <div class="grid grid-cols-1 gap-8">
              <div v-for="po in purchaseOrders" :key="po.id"
                class="bg-white dark:bg-slate-800 p-10 rounded-xl group hover:shadow-3xl transition-all border border-slate-100 dark:border-slate-700 shadow-xl flex flex-col xl:flex-row justify-between items-center gap-10 hover:scale-[1.01]">
                <div class="flex items-center gap-10 w-full xl:w-auto">
                  <div class="w-24 h-24 bg-amani-primary text-white rounded-2xl flex items-center justify-center text-3xl font-black shadow-3xl border border-white/20 font-poppins group-hover:scale-110 transition-transform">
                    BC
                  </div>
                  <div class="min-w-0">
                    <div class="flex flex-wrap items-center gap-4 mb-3">
                      <h2 class="text-3xl font-black uppercase tracking-tighter font-poppins text-slate-800 dark:text-white leading-none">{{ po.number }}</h2>
                      <div class="px-5 py-1.5 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 rounded-full text-[10px] font-black uppercase tracking-widest font-poppins">
                         {{ po.status }}
                      </div>
                    </div>
                    <div class="flex flex-wrap items-center gap-6">
                       <p class="text-[10px] text-slate-400 font-black uppercase tracking-widest flex items-center gap-2">
                         <Hash class="w-4 h-4 text-amani-primary" /> Pro-forma : {{ po.proformaId }}
                       </p>
                       <div class="w-1.5 h-1.5 bg-slate-200 rounded-full hidden sm:block"></div>
                       <p class="text-[10px] text-slate-400 font-black uppercase tracking-widest flex items-center gap-2">
                         <Calendar class="w-4 h-4 text-amani-primary" /> {{ po.date }}
                       </p>
                    </div>

                    <!-- Archived Badges -->
                    <div v-if="getDocumentsByDelivery(po.id).value.length > 0" class="flex flex-wrap gap-3 mt-8">
                      <button v-for="doc in getDocumentsByDelivery(po.id).value" :key="doc.id"
                        @click="ouvrirArchiveDirecte(po, doc)"
                        class="px-5 py-2.5 bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 rounded-xl text-[9px] font-black uppercase tracking-widest flex items-center gap-3 hover:bg-amani-primary hover:text-white transition-all shadow-inner border border-slate-100 dark:border-slate-700">
                        <Archive class="w-4 h-4" /> {{ doc.type === 'bon_commande' ? 'BC ARCHIVÉ' : 'DOCUMENT LIÉ' }}
                      </button>
                    </div>

                    <div class="flex gap-8 mt-10">
                      <button @click="openBCViewer(po)" class="text-[11px] font-black uppercase tracking-widest text-amani-primary hover:text-amani-accent transition-colors flex items-center gap-2 font-poppins">
                        <FileText class="w-4 h-4" /> Aperçu BC
                      </button>
                      <button @click="previsualiserBR(po)" class="text-[11px] font-black uppercase tracking-widest text-amani-primary hover:text-amani-accent transition-colors flex items-center gap-2 font-poppins">
                        <Box class="w-4 h-4" /> Préparer Réception (BR)
                      </button>
                    </div>
                  </div>
                </div>
                
                <div class="text-right w-full xl:w-auto p-10 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
                   <p class="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-2 font-poppins">Valeur de Commande</p>
                   <div class="flex items-end justify-end gap-3">
                      <span class="text-5xl font-black font-poppins tracking-tighter text-slate-900 dark:text-white">{{ po.total.toLocaleString() }}</span>
                      <span class="text-xl font-black text-amani-primary mb-2">$</span>
                   </div>
                </div>
              </div>
              
              <div v-if="purchaseOrders.length === 0" class="py-32 text-center border-4 border-dashed border-slate-100 dark:border-slate-800 rounded-xl">
                 <PackageCheck class="w-24 h-24 mx-auto text-slate-100 mb-8" />
                 <p class="text-xs font-black uppercase tracking-[0.5em] text-slate-300">Aucun bon de commande émis</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <!-- DOCUMENT PREVIEW SYSTEM -->
      <Modal v-if="showApercu" @close="showApercu = false">
        <template #body>
          <div class="bg-white text-slate-900 w-full max-w-[1100px] h-[90vh] flex flex-col rounded-xl shadow-3xl overflow-hidden print:rounded-none relative animate-in zoom-in-95 duration-300 font-inter">
            <header class="p-8 bg-slate-900 text-white flex justify-between items-center shrink-0">
               <div class="flex items-center gap-6">
                 <div class="w-14 h-14 bg-amani-primary rounded-xl flex items-center justify-center shadow-2xl">
                    <FileText class="w-8 h-8" />
                 </div>
                 <div>
                   <h2 class="text-2xl font-black font-poppins uppercase tracking-tighter leading-none">Visionneuse <span class="text-amani-primary">Logistique</span></h2>
                   <p class="text-[9px] text-white/40 font-black uppercase tracking-widest mt-2">Dossier : {{ docToPreview?.number || 'Draft' }}</p>
                 </div>
               </div>
               
               <div class="flex gap-4">
                 <button @click="window.print()" class="px-8 py-4 bg-white/10 hover:bg-white/20 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-3 border border-white/10">
                   <Printer class="w-5 h-5" /> Imprimer
                 </button>
                 <button @click="showApercu = false" class="p-4 hover:bg-rose-500/20 rounded-xl transition-all">
                   <X class="w-8 h-8" />
                 </button>
               </div>
            </header>

            <div class="flex-1 overflow-y-auto p-12 bg-slate-100 custom-scrollbar print:bg-white print:p-0">
              <div class="max-w-[800px] mx-auto bg-white shadow-3xl p-12 rounded-xl print:shadow-none print:rounded-none">
                 <div id="print-area">
                    <DynamicDocPreview :templateId="currentDocType" :documentData="mappedDocData" />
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

      <!-- MODALS -->
      <DynamicDocModal v-model:isOpen="isDocModalOpen" :templateId="docTemplateId" :existingData="docData" @submit="handleDocSubmit" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, reactive } from 'vue';
import { useProcurementStore } from '@/composables/useProcurementStore';
import { useNeedStore } from '@/composables/useNeedStore';
import { useStockStore } from '@/composables/useStockStore';
import { useDocumentsStore } from '@/composables/useDocumentsStore';
import DynamicDocModal from '@/components/logistics/DynamicDocModal.vue';
import DynamicDocPreview from '@/components/logistics/DynamicDocPreview.vue';
import Modal from '@/components/profile/Modal.vue';
import { 
  FileCheck, Printer, X, Layout, FileText, ClipboardList, PackageCheck, List, Truck, Coins, FolderOpen, Folder, 
  Bell, Send, Building2, CheckCircle, Hash, MapPin, Globe, ArrowRightCircle, Package, ArrowRight, PackageOpen, 
  PlusCircle, Check, Save, Plus, Calendar, ShieldCheck, CreditCard, Box, Archive, Package2
} from 'lucide-vue-next';

const store = useProcurementStore();
const { needs: allNeeds } = useNeedStore();
const { addStock } = useStockStore();
const {
  priceRequests, proformas, purchaseOrders, invoices, deliveryNotes, payments,
  addPriceRequest, addProforma, createPOFromProforma, recordInvoice, recordDelivery, addPayment
} = store;

const docStore = useDocumentsStore();
const { getDocumentsByDelivery, saveDocument } = docStore;

const sidebarOuverte = ref(true);
const currentStep = ref('price_request');
const showApercu = ref(false);
const showPendingSelector = ref(false);
const docToPreview = ref(null);
const currentPreviewMode = ref('standard');
const currentDocType = ref('bon_commande');

const isDocModalOpen = ref(false);
const docTemplateId = ref('');
const docData = ref(null);

const folders = ref([
  { id: 'XR12', name: 'Consolidation Goma' },
  { id: 'XR13', name: 'Réappro Matériaux' }
]);
const selectedFolder = ref(folders.value[0]);

const steps = [
  { id: 'price_request', label: '1. Demande de Prix' },
  { id: 'proforma', label: '2. Cotation Reçue' },
  { id: 'po', label: '3. Bon de Commande' }
];

const selection = reactive({ supplierId: '', selectedNeedIds: [], label: '' });
const pfForm = reactive({
  dpId: '', docType: 'Facture Pro-forma', docNumber: '', date: new Date().toISOString().split('T')[0],
  validity: '30 jours', paymentTerms: 'Immédiat', notes: '', label: '', supplierId: '', items: []
});

const mockSuppliers = [
  { id: 'SUP-01', nom: 'Mombasa Logistics Group' },
  { id: 'SUP-02', nom: 'Kivu Building Materials' },
  { id: 'SUP-03', nom: 'Rwanda Steel Ind.' }
];

const getSupplierName = (id) => mockSuppliers.find(s => s.id === id)?.nom || 'Partenaire Inconnu';
const approvedNeeds = computed(() => allNeeds.value.filter(n => n.targetDept === 'Logistique' && n.status === 'renvoyé'));

const toggleNeedSelection = (need) => {
  const index = selection.selectedNeedIds.indexOf(need.id);
  if (index > -1) selection.selectedNeedIds.splice(index, 1);
  else selection.selectedNeedIds.push(need.id);
};

const pfFormTotal = computed(() => pfForm.items.reduce((sum, item) => sum + (item.price * item.qty), 0));

const totalChargesTotal = (plan) => 10; // Simulation
const totalChargesNegociees = (plan) => 7; // Simulation
const calculerAvancementNegoc = (plan) => 70; // Simulation

const openBCViewer = (po) => {
  docToPreview.value = po;
  currentDocType.value = 'bon_commande';
  showApercu.value = true;
};

const previsualiserBR = (po) => {
  docToPreview.value = po;
  currentDocType.value = 'bon_reception';
  showApercu.value = true;
};

const ouvrirArchiveDirecte = (po, doc) => {
  docToPreview.value = po;
  currentDocType.value = doc.type;
  showApercu.value = true;
};

const mappedDocData = computed(() => {
  if (!docToPreview.value) return null;
  return {
    fournisseur: getSupplierName(docToPreview.value.supplierId),
    date_commande: docToPreview.value.date || new Date().toLocaleDateString(),
    montant_total: docToPreview.value.total,
    articles: (docToPreview.value.items || []).map(i => ({
      reference: i.id, description: i.name, quantite: i.qty, unite: i.unit || 'Unit'
    }))
  };
});

const generatePriceRequest = () => {
  if (!selection.supplierId || selection.selectedNeedIds.length === 0) return;
  const itemsToBuy = approvedNeeds.value.filter(n => selection.selectedNeedIds.includes(n.id)).map(n => ({ id: n.id.toString(), name: n.title, qty: n.qty, unit: 'Unité' }));
  addPriceRequest({ id: `DP-${Math.floor(Math.random() * 9000).toString().padStart(4, '0')}`, date: new Date().toISOString().split('T')[0], supplierId: selection.supplierId, items: itemsToBuy, status: 'sent', label: selection.label });
  selection.selectedNeedIds = []; selection.supplierId = '';
};

const selectDPForResponse = (req) => { showPendingSelector.value = false; prepareManualPF(req); };
const addItemToPF = () => { pfForm.items.push({ id: `NEW-${Date.now()}`, name: '', qty: 1, unit: 'Unité', price: 0 }); };
const removeItemFromPF = (idx) => { if (pfForm.items.length > 1) pfForm.items.splice(idx, 1); };

const prepareManualPF = (req) => {
  pfForm.dpId = req.id; pfForm.label = req.label; pfForm.supplierId = req.supplierId;
  pfForm.items = req.items.map(i => ({ ...i, price: 0 }));
  currentStep.value = 'proforma';
};

const submitManualProforma = () => {
  const dp = priceRequests.value.find(r => r.id === pfForm.dpId);
  if (!dp) return;
  addProforma({ id: dp.id, number: pfForm.docNumber, date: pfForm.date, supplierId: pfForm.supplierId, items: pfForm.items.map(i => ({ ...i, total: i.price * i.qty })), total: pfFormTotal.value, status: 'pending', label: pfForm.label });
  pfForm.dpId = ''; currentStep.value = 'proforma';
};

const convertToBC = (pf) => { createPOFromProforma(pf); currentStep.value = 'po'; };

const archiveDocument = () => {
  saveDocument({ id: `ARCH-${Date.now()}`, deliveryId: docToPreview.value.id, type: currentDocType.value, data: mappedDocData.value, timestamp: new Date().toISOString() });
  alert("Document certifié et archivé.");
};

onMounted(() => {
  if (priceRequests.value.length === 0) {
    // Initial Mock Data
  }
});
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 6px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(63, 94, 181, 0.1); border-radius: 12px; }
</style>
