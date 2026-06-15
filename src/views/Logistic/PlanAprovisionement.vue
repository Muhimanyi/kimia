<template>
  <div
    class="h-screen w-full font-sans bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex overflow-hidden  font-bold">

    <!-- Sidebar: Plans d'Approvisionnement (Responsive) -->
    <div :class="[
      sidebarOpen ? 'w-80 translate-x-0' : 'w-0 -translate-x-full lg:w-0',
      'bg-slate-900 text-white flex flex-col border-r border-white/10 transition-all duration-500 ease-in-out print:hidden overflow-hidden shrink-0 fixed lg:relative z-50 h-full'
    ]">
      <div class="min-w-[20rem] flex flex-col h-full">
        <div class="p-6 border-b border-white/5 bg-black/20">
          <div class="flex justify-between items-center">
            <h2 class="text-xl font-black uppercase tracking-tighter  text-indigo-400">LogisHub</h2>
            <button @click="sidebarOpen = false" class="lg:hidden text-white/40">✕</button>
          </div>
          <p class="text-[9px] text-white/40 uppercase tracking-widest font-black mt-1">Acquisitions & Stocks</p>
        </div>

        <div class="p-4 space-y-4 flex-1 overflow-y-auto custom-scrollbar">
          <div v-for="(plan, idx) in plans" :key="plan._id" @click="selectedPlanIdx = idx"
            :class="selectedPlanIdx === idx ? 'bg-indigo-600 shadow-lg scale-105' : 'bg-white/5 hover:bg-white/10 opacity-70'"
            class="p-4 lg:p-5 rounded-xl cursor-pointer transition-all border border-white/5 relative overflow-hidden group">
            <div class="relative z-10">
              <p class="text-[9px] uppercase opacity-50">{{ plan.archive ? 'Archive' : 'Plan Actif' }}</p>
              <h3 class="text-sm font-black uppercase  tracking-tight">{{ plan.nomination }}</h3>
              <p class="text-[8px] opacity-40 mt-1 uppercase">{{ plan.produit }}</p>
            </div>
          </div>

          <button @click="openAddPlan"
            class="w-full p-4 bg-white/5 border border-dashed border-white/20 rounded-xl text-[9px] font-black uppercase  text-white/40 hover:text-white transition-all flex items-center justify-center gap-2 group">
            <Plus class="w-4 h-4 group-hover:rotate-90 transition-transform" /> Nouveau Plan
          </button>
        </div>

        <div class="p-4 border-t border-white/5 bg-black/40">
          <button @click="isPlan = !isPlan"
            class="w-full py-4 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 rounded-xl text-[9px] font-black uppercase  transition-all border border-indigo-500/30">
            {{ isPlan ? '➔ Gérer le Stock Global' : '➔ Retour aux Plans' }}
          </button>
        </div>
      </div>
    </div>

    <!-- Backdrop for mobile sidebar -->
    <div v-if="sidebarOpen" @click="sidebarOpen = false"
      class="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"></div>

    <!-- Main Content Area -->
    <div class="flex-1 flex flex-col overflow-hidden relative">

      <!-- Header (Ergonomic) -->
      <header
        class="h-16 lg:h-20 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 lg:px-6 z-10 shrink-0 sticky top-0">
        <div class="flex items-center gap-4">
          <button @click="sidebarOpen = !sidebarOpen"
            class="bg-slate-100 dark:bg-slate-800 hover:bg-indigo-600 hover:text-white p-2.5 rounded-xl transition-all shadow-inner group">
            <Layout class="w-5 h-5 group-hover:scale-110 transition-transform" />
          </button>
          <div v-if="selectedPlan" class="min-w-0">
            <h1 class="text-lg lg:text-2xl font-black uppercase tracking-tighter  truncate">
              {{ selectedPlan.nomination }} <span class="text-indigo-600 hidden sm:inline">#{{
                selectedPlan._id.toString().slice(-4) }}</span>
            </h1>
            <p class="text-[8px] lg:text-[10px] text-slate-400 uppercase font-black  tracking-widest truncate">
              Catégorie: {{ selectedPlan.produit }} | <span class="text-emerald-500">Flux Qualifié</span>
            </p>
          </div>
        </div>

        <div class="flex gap-2 lg:gap-4 items-center">
          <div class="bg-slate-100 dark:bg-slate-800 p-1 rounded-xl flex gap-1">
            <button @click="currentView = 'dashboard'"
              :class="currentView === 'dashboard' ? 'bg-white dark:bg-slate-700 shadow-sm text-indigo-600' : 'text-slate-400'"
              class="px-3 lg:px-4 py-2 rounded-xl text-[9px] font-black uppercase transition-all whitespace-nowrap">Dashboard</button>
            <button @click="currentView = 'stock'"
              :class="currentView === 'stock' ? 'bg-white dark:bg-slate-700 shadow-sm text-indigo-600' : 'text-slate-400'"
              class="px-3 lg:px-4 py-2 rounded-xl text-[9px] font-black uppercase transition-all whitespace-nowrap text-xs">📦</button>
          </div>
        </div>
      </header>

      <!-- Main Dashboard Content -->
      <main v-if="selectedPlan"
        class="flex-1 overflow-y-auto p-4 lg:p-6 bg-slate-50 dark:bg-slate-950 custom-scrollbar">

        <div v-if="currentView === 'dashboard'" class="space-y-6 lg:space-y-8 animate-in fade-in duration-500">

          <!-- FINANCIALS SECTION (Responsive Grid) -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            <div
              class="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 relative overflow-hidden group hover:scale-[1.01] transition-transform">
              <div
                class="absolute -right-4 -top-4 w-24 h-24 bg-emerald-50 dark:bg-emerald-500/5 rounded-full blur-2xl opacity-40">
              </div>
              <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest  mb-2">Valeur Acquisitions</p>
              <h4 class="text-2xl font-black  text-slate-900 dark:text-white tracking-tighter">
                {{ getPlanFinancials(selectedPlan).prixAchatTotal.toLocaleString() }}$
              </h4>
              <p class="text-[8px] text-emerald-500 mt-2 font-black uppercase tracking-tight ">Budget F.O.B Estimé</p>
            </div>

            <div
              class="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 relative overflow-hidden group hover:scale-[1.01] transition-transform">
              <div
                class="absolute -right-4 -top-4 w-24 h-24 bg-indigo-50 dark:bg-indigo-500/5 rounded-full blur-2xl opacity-40">
              </div>
              <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest  mb-2">Coût de Revient Est.</p>
              <h4 class="text-2xl font-black  text-indigo-600 tracking-tighter">
                {{ getPlanFinancials(selectedPlan).coutRevientUnitaire.toFixed(2) }}$
              </h4>
              <p class="text-[8px] text-indigo-400 mt-2 font-black uppercase tracking-tight ">Prix de Sortie de Transit
              </p>
            </div>

            <div
              class="bg-indigo-600 p-6 rounded-xl shadow-lg relative overflow-hidden group hover:scale-[1.01] transition-transform md:col-span-2">
              <div class="absolute -right-4 -top-4 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
              <div class="flex justify-between items-center relative z-10">
                <div>
                  <p class="text-[10px] font-black text-white/60 uppercase tracking-widest  mb-2">Statut de
                    Disponibilité</p>
                  <h4 class="text-2xl lg:text-3xl font-black  text-white tracking-tighter uppercase">Opérationnel</h4>
                </div>
                <div class="text-right">
                  <p class="text-[9px] font-black text-white/40 uppercase  mb-1">Impact Logistique</p>
                  <span class="bg-white/20 text-white px-4 py-1.5 rounded-full text-xs font-black ">
                    +{{ ((getPlanFinancials(selectedPlan).difference / (selectedPlan.prix_achat_unitaire || 1)) *
                    100).toFixed(0) }}%
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- DOCUMENT HUB (EXECUTION STYLE) -->
          <div
            class="bg-white dark:bg-slate-900 rounded-xl p-6 lg:p-6 shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden relative">
            <div class="flex flex-col xl:flex-row justify-between xl:items-center gap-6 mb-8">
              <div class="flex-1">
                <h2 class="text-xl font-black uppercase  tracking-tighter mb-6">Document Management System</h2>
                <div class="flex flex-wrap gap-2.5">
                  <button v-for="type in [
                    { id: 'bon_commande', label: 'BC', icon: FileText, color: 'text-indigo-500' },
                    { id: 'bon_reception', label: 'BR', icon: PackageCheck, color: 'text-emerald-500' },
                    { id: 'packing_list', label: 'Packing', icon: List, color: 'text-amber-500' },
                    { id: 'cmr', label: 'CMR/Transit', icon: Truck, color: 'text-blue-500' },
                    { id: 'fiche_frais', label: 'Charges', icon: Coins, color: 'text-rose-500' }
                  ]" :key="type.id" @click="initDocGeneration(type.id)"
                    class="px-4 py-3 bg-slate-50 dark:bg-slate-800 text-slate-500 hover:bg-indigo-600 hover:text-white rounded-xl text-[9px] font-black uppercase transition-all shadow-sm border border-transparent whitespace-nowrap flex items-center gap-2 group/btn">
                    <component :is="type.icon" class="w-4 h-4 group-hover/btn:scale-110 transition-transform"
                      :class="type.color" /> {{ type.label }}
                  </button>
                </div>
              </div>

              <div class="xl:w-80">
                <div
                  class="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                  <p class="text-[9px] font-black uppercase text-slate-400  mb-3 tracking-widest">Archives Dossier</p>
                  <div class="space-y-2 max-h-52 overflow-y-auto pr-2 custom-scrollbar">
                    <div v-for="doc in getDocumentsByDelivery(selectedPlan._id).value" :key="doc.id"
                      @click="openPreview(doc)"
                      class="p-3 bg-white dark:bg-slate-800 rounded-xl flex justify-between items-center cursor-pointer group shadow-sm hover:border-indigo-400 transition-all border border-transparent">
                      <div class="flex items-center gap-2">
                        <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                        <span class="text-[10px] uppercase font-black ">{{ doc.reference }}</span>
                      </div>
                      <p
                        class="text-[8px] opacity-40 uppercase group-hover:text-indigo-400 font-black  tracking-tighter">
                        Visualiser</p>
                    </div>
                    <div v-if="getDocumentsByDelivery(selectedPlan._id).value.length === 0"
                      class="text-center py-6 bg-white/50 dark:bg-black/20 rounded-xl text-[8px] uppercase text-slate-300 font-black ">
                      Aucune archive disponible
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- TIMELINE / STEPS -->
            <div class="pt-8 border-t border-slate-100 dark:border-slate-800">
              <div class="flex justify-between items-center mb-6">
                <h2 class="text-lg font-black uppercase  tracking-tighter text-indigo-600">Flux & Partenaires
                  Logistiques</h2>
                <button @click="addPoint(selectedPlanIdx)"
                  class="px-4 py-2 bg-slate-900 text-white rounded-xl text-[9px] font-black uppercase  shadow-lg hover:bg-indigo-600 transition-all active:scale-95">⊕
                  Ajouter Étape</button>
              </div>

              <div class="flex items-start gap-4 overflow-x-auto pb-6 custom-scrollbar-thin">
                <draggable v-model="selectedPlan.points" item-key="_id" class="flex items-center space-x-6 shrink-0"
                  :animation="200" handle=".handle">
                  <template #item="{ element: pt, index: idx }">
                    <div class="flex items-center group/pt">
                      <div
                        class="bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 rounded-xl min-w-[280px] p-6 transition-all hover:bg-white dark:hover:bg-slate-800 shadow shadow-slate-200/40 relative">
                        <div class="flex justify-between items-start mb-6">
                          <div class="flex items-center gap-4">
                            <div
                              class="handle bg-white dark:bg-slate-900 p-2 rounded-xl shadow-sm cursor-grab active:cursor-grabbing border dark:border-slate-700">
                              <Layout class="w-3.5 h-3.5 text-slate-400" />
                            </div>
                            <div>
                              <input v-model="pt.point"
                                class="text-sm font-black uppercase  bg-transparent border-none outline-none focus:ring-0 w-full" />
                              <input v-model="pt.distance"
                                class="text-[8px] text-slate-400 uppercase font-black  bg-transparent border-none outline-none w-full mt-0.5" />
                            </div>
                          </div>
                          <button @click="removePoint(selectedPlanIdx, idx)"
                            class="w-8 h-8 flex items-center justify-center text-slate-300 hover:text-rose-500 transition-colors">
                            <Trash class="w-4 h-4" />
                          </button>
                        </div>

                        <div class="space-y-4">
                          <div
                            class="flex justify-between items-center bg-slate-100 dark:bg-slate-700/50 p-3 rounded-xl">
                            <span class="text-[8px] font-black uppercase text-slate-400  ml-2 tracking-widest">Services
                              Associés</span>
                            <button @click="addService(selectedPlanIdx, idx)"
                              class="w-6 h-6 flex items-center justify-center bg-indigo-600 text-white rounded-xl shadow-lg hover:rotate-90 transition-transform">
                              <Plus class="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div v-for="(srv, sIdx) in pt.services" :key="srv._id"
                            class="p-5 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 relative group/srv shadow-sm shadow-slate-200/20">
                            <input v-model="srv.service"
                              class="text-[10px] font-black uppercase  border-none bg-transparent outline-none w-full text-indigo-500" />
                            <div class="mt-4 space-y-3">
                              <div v-for="(fr, fIdx) in srv.fournisseurs" :key="fr._id"
                                class="flex justify-between items-center text-[9px] font-black uppercase  opacity-60 bg-slate-50 dark:bg-slate-800 px-3 py-2 rounded-xl">
                                <span class="truncate max-w-[120px]">{{ fr.fournisseur }}</span>
                                <span class="text-indigo-600 font-mono">{{ fr.prix_unitaire }}$ / {{
                                  fr.mode_charge.charAt(0) }}</span>
                              </div>
                              <button @click="addFournisseur(selectedPlanIdx, idx, sIdx)"
                                class="text-[8px] font-black uppercase text-indigo-400 hover:text-indigo-600  tracking-widest">⊕
                                Configurer Prestataires</button>
                            </div>
                            <button @click="removeService(selectedPlanIdx, idx, sIdx)"
                              class="absolute -top-2 -right-2 w-7 h-7 bg-white dark:bg-slate-800 shadow-xl shadow-rose-200 dark:shadow-rose-900/20 text-rose-500 rounded-full flex items-center justify-center opacity-0 group-hover/srv:opacity-100 transition-opacity border border-rose-100 dark:border-rose-900/30">
                              <Trash class="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>

                      <!-- Spacer/Arrow -->
                      <div v-if="idx < selectedPlan.points.length - 1" class="mx-[-12px] z-10">
                        <div
                          class="bg-indigo-600 rounded-full p-2.5 text-white shadow-2xl scale-110 ring-4 ring-white dark:ring-slate-900">
                          <TrendingUp class="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </template>
                </draggable>
              </div>
            </div>
          </div>
        </div>

        <div v-else class="space-y-8 animate-in fade-in duration-500">
          <!-- INVENTORY SECTION -->
          <div
            class="bg-white dark:bg-slate-900 rounded-xl p-6 lg:p-6 shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div class="flex flex-col lg:flex-row justify-between lg:items-center gap-6 mb-8">
              <h2 class="text-xl font-black uppercase  tracking-tighter">État des Stocks & Articles</h2>
              <div class="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                <input v-model="search" placeholder="Référence ou Désignation..."
                  class="px-4 py-3 bg-slate-100 dark:bg-slate-800 border-none rounded-xl text-[10px] font-black uppercase  outline-none focus:ring-2 focus:ring-indigo-600 transition-all flex-1 lg:min-w-[280px]" />
                <button @click="openAddProduct"
                  class="px-6 py-3 bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase  shadow-lg active:scale-95 transition-all">⊕
                  Initialiser SKU</button>
              </div>
            </div>

            <div class="overflow-x-auto rounded-xl border border-slate-100 dark:border-slate-800">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="bg-slate-900 text-white text-[9px] font-black uppercase  tracking-widest">
                    <th class="p-6">Article</th>
                    <th class="p-6">Référence</th>
                    <th class="p-6 text-center">Type</th>
                    <th class="p-6 text-center">Unité</th>
                    <th class="p-6 text-right">Sécurité</th>
                    <th class="p-6 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                  <tr v-for="(p, index) in filteredProducts" :key="p.reference"
                    class="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td class="p-6 text-sm font-black uppercase  text-slate-700 dark:text-slate-200">{{ p.nom }}</td>
                    <td class="p-6 text-[10px] font-bold text-slate-400 font-mono">{{ p.reference }}</td>
                    <td class="p-6 text-center">
                      <span :class="getTypeBadge(p.type)" class="text-[8px] font-black uppercase ">{{ p.type }}</span>
                    </td>
                    <td class="p-6 text-center text-[10px] font-black uppercase">{{ p.unite_mesure }}</td>
                    <td class="p-6 text-right text-sm font-black text-rose-500 font-mono">{{ p.stock_securite }}</td>
                    <td class="p-6 flex justify-center gap-3">
                      <button @click="editProduct(index)"
                        class="p-3 bg-slate-100 dark:bg-slate-800 rounded-xl hover:bg-indigo-600 hover:text-white transition-all">
                        <Settings class="w-3.5 h-3.5" />
                      </button>
                      <button @click="deleteProduct(index)"
                        class="p-3 bg-slate-100 dark:bg-slate-800 rounded-xl hover:bg-rose-500 hover:text-white transition-all">
                        <Trash class="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </main>

      <!-- EMPTY STATE -->
      <main v-else class="flex-1 flex flex-col items-center justify-center p-6 bg-slate-50 dark:bg-slate-950">
        <div
          class="bg-white dark:bg-slate-900 p-6 lg:p-6 rounded-xl text-center shadow-lg border border-slate-100 dark:border-slate-800 max-w-lg">
          <Layout class="w-16 h-16 text-indigo-500 mx-auto mb-8 opacity-20" />
          <h2 class="text-2xl font-black uppercase tracking-tighter  mb-4">Initialisez vos Flux</h2>
          <p class="text-slate-400 font-black uppercase  text-xs mb-8 tracking-widest line-clamp-3 leading-relaxed">Prêt
            à
            piloter votre chaîne d'approvisionnement ? Sélectionnez un plan existant dans la bibliothèque ou créez votre
            premier dossier logistique pour commencer l'administration.</p>
          <button @click="openAddPlan"
            class="w-full py-4 bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase  shadow-lg hover:bg-indigo-700 transition-all active:scale-95">
            Démarrer une Nouvelle Planification
          </button>
        </div>
      </main>

      <!-- MODALS (Using project Modal.vue) -->

      <!-- Modal: Document Generation -->
      <Modal v-if="isDocModalOpen" @close="isDocModalOpen = false">
        <template #body>
          <DynamicDocModal v-model:isOpen="isDocModalOpen" :templateId="docTemplateId" :existingData="docData"
            @submit="handleDocSubmit" class="z-[10001]" />
        </template>
      </Modal>

      <!-- Modal: Document Preview (Ergonomic Overlay) -->
      <Modal v-if="isPreviewOpen" @close="isPreviewOpen = false">
        <template #body>
          <div
            class="bg-white dark:bg-slate-900 w-full max-w-5xl h-[90vh] flex flex-col rounded-xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 relative border border-white/5 mx-4">
            <div
              class="p-4 border-b dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-900/50">
              <div class="flex items-center gap-3">
                <FileCheck class="text-emerald-500 w-5 h-5" />
                <h3 class="text-lg font-black uppercase  tracking-tighter">Visionneuse de Documents</h3>
              </div>
              <button @click="isPreviewOpen = false"
                class="p-2.5 bg-white dark:bg-slate-900 rounded-xl hover:bg-rose-500 hover:text-white transition-all shadow-sm">
                <X class="w-5 h-5" />
              </button>
            </div>
            <div class="flex-1 overflow-y-auto p-4 lg:p-6 bg-slate-100 dark:bg-slate-950/20 custom-scrollbar">
              <div class="max-w-4xl mx-auto shadow-xl">
                <DynamicDocPreview :templateId="docToPreview?.type" :documentData="docToPreview" />
              </div>
            </div>
            <div
              class="p-4 lg:p-6 bg-white dark:bg-slate-900 border-t dark:border-slate-800 flex justify-between items-center">
              <p class="text-[9px] font-black uppercase text-slate-400 ">Document ID: {{ docToPreview?.reference }}</p>
              <button @click="handlePrint"
                class="px-8 py-3 bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase  shadow-lg">Imprimer
                (PDF)</button>
            </div>
          </div>
        </template>
      </Modal>

      <!-- Modal: Add/Edit Plan -->
      <Modal v-if="modal.open" @close="modal.open = false">
        <template #body>
          <div
            class="bg-white dark:bg-slate-900 shadow-2xl p-6 lg:p-6 rounded-xl w-full max-w-2xl space-y-8 animate-in slide-in-from-bottom-8 duration-500 border border-white/5 mx-4">
            <div class="flex justify-between items-start border-b border-slate-100 dark:border-slate-800 pb-6">
              <div>
                <h2 class="text-xl font-black uppercase  tracking-tighter">{{ modal.editing ? 'Réviser le Dossier' :
                  'Nouveau Dossier d\'Appro' }}</h2>
                <p class="text-[10px] text-slate-400 font-black uppercase  mt-1 tracking-widest">Initialisation des
                  paramètres matriciels</p>
              </div>
              <button @click="modal.open = false"
                class="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl hover:bg-rose-50 hover:text-rose-500 transition-all">✕</button>
            </div>

            <div class="space-y-6">
              <div class="relative group">
                <label class="text-[10px] font-black uppercase text-slate-400 ml-4  mb-1 block">1. Désignation du Projet
                  Logistique</label>
                <input v-model="modal.data.nomination"
                  class="w-full p-4 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-sm font-black  uppercase placeholder:opacity-30 outline-none focus:ring-4 focus:ring-indigo-600/20 transition-all text-indigo-600"
                  placeholder="Ex: Plan Campagne Nord 2026" />
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="relative">
                  <label class="text-[10px] font-black uppercase text-slate-400 ml-4  mb-1 block">Produit /
                    Ressource</label>
                  <ProductSelector 
                    v-model="modal.data.produit"
                    :products="productsNormalized"
                    @created="handleProductCreated"
                  />
                </div>
                <div class="relative">
                  <label class="text-[10px] font-black uppercase text-slate-400 ml-4  mb-1 block">Quantité de Base
                    Est.</label>
                  <input v-model.number="modal.data.quantite_prevue" type="number"
                    class="w-full p-4 bg-slate-50 dark:bg-slate-800 border-none rounded-xl font-black  outline-none focus:ring-4 focus:ring-indigo-600/20" />
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="relative">
                  <label class="text-[10px] font-black uppercase text-slate-400 ml-4  mb-1 block">Prix FOB Unit.
                    ($)</label>
                  <input v-model.number="modal.data.prix_achat_unitaire" type="number"
                    class="w-full p-4 bg-slate-50 dark:bg-slate-800 border-none rounded-xl font-black  outline-none focus:ring-4 focus:ring-indigo-600/20" />
                </div>
                <div class="relative">
                  <label class="text-[10px] font-black uppercase text-slate-400 ml-4  mb-1 block">Vol. Unit.
                    (m³)</label>
                  <input v-model.number="modal.data.volume_unitaire" type="number" step="0.01"
                    class="w-full p-4 bg-slate-50 dark:bg-slate-800 border-none rounded-xl font-black  outline-none focus:ring-4 focus:ring-indigo-600/20" />
                </div>
              </div>
            </div>

            <div class="flex justify-end pt-6">
              <button @click="savePlan"
                class="w-full lg:w-auto px-10 py-4 bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase shadow-lg hover:bg-slate-900 transition-all active:scale-95  tracking-widest">
                {{ modal.editing ? 'Sauvegarder les Modifications' : 'Générer la Structure de Plan' }}
              </button>
            </div>
          </div>
        </template>
      </Modal>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import draggable from 'vuedraggable';
import Modal from '@/components/profile/Modal.vue';
import ProductSelector from '@/components/common/ProductSelector.vue';
import DynamicDocModal from '@/components/logistics/DynamicDocModal.vue';
import DynamicDocPreview from '@/components/logistics/DynamicDocPreview.vue';
import { useDocumentsStore } from '@/composables/useDocumentsStore';
import {
  Trash, TrendingUp,
  FileText, Plus, Settings, FileCheck, Layout, List, Truck, PackageCheck, Coins, X
} from 'lucide-vue-next';

// --- 1. ÉTATS ET LAYOUT ---
const sidebarOpen = ref(true);
const isPlan = ref(true);
const currentView = ref<'dashboard' | 'stock'>('dashboard');
const selectedPlanIdx = ref<number | null>(0);

const handlePrint = () => {
  window.print();
};

const selectedPlan = computed(() => {
  if (selectedPlanIdx.value === null) return null;
  return plans.value[selectedPlanIdx.value];
});

// --- 2. GESTION DES PLANS (AVEC EXEMPLES RICHES COMME DEMANDÉ) ---
const plans = ref<any[]>([
  {
    _id: 1001,
    nomination: "Importation Maïs Jaune 2026",
    produit: "Maïs Jaune (Vrac)",
    prix_achat_unitaire: 14.2,
    quantite_prevue: 2500,
    volume_unitaire: 0.08,
    archive: false,
    points: [
      {
        _id: 'pt-source',
        point: 'Mombasa Logistics Hub',
        distance: 'Port d\'Afrique de l\'Est',
        services: [
          {
            _id: 's-achat',
            service: 'Acquisition Source',
            fournisseurs: [
              { _id: 'f-agro', fournisseur: 'AgroCorp Kenya Ltd', prix_unitaire: 14.2, mode_charge: 'Unité' }
            ]
          }
        ]
      },
      {
        _id: 'pt-transit',
        point: 'Dépôt Transit Goma',
        distance: 'Passage Frontière',
        services: [
          {
            _id: 's-trans',
            service: 'Transport Route & Douane',
            fournisseurs: [
              { _id: 'f-log', fournisseur: 'Mombasa Logistics Group', prix_unitaire: 2.5, mode_charge: 'Volume' }
            ]
          }
        ]
      }
    ]
  },
  {
    _id: 1002,
    nomination: "Structure Acier Phase 2",
    produit: "IPN / Charpente",
    prix_achat_unitaire: 110,
    quantite_prevue: 150,
    volume_unitaire: 0.5,
    archive: true,
    points: []
  }
]);

const modal = ref({
  open: false,
  editing: false,
  index: null as number | null,
  data: { nomination: '', produit: '', prix_achat_unitaire: 0, quantite_prevue: 0, volume_unitaire: 0 }
});

// --- 3. DOCUMENTS ET EXEMPLES (AS REQUESTED) ---
const docStore = useDocumentsStore();
const { getDocumentsByDelivery, saveDocument } = docStore;

const isDocModalOpen = ref(false);
const isPreviewOpen = ref(false);
const docTemplateId = ref('bon_commande');
const docData = ref(null);
const docToPreview = ref(null);

onMounted(() => {
  // AJOUT D'EXEMPLES DE DÉMO DANS LE STORE SI VIDE
  if (getDocumentsByDelivery('1001').value.length === 0) {
    saveDocument({
      templateId: 'bon_commande',
      deliveryId: '1001',
      category: 'entree',
      reference: 'BC-2026-X1',
      data: {
        fournisseur: "AgroCorp Kenya Ltd",
        date_commande: "15/04/2026",
        montant_total: 35500,
        articles: [
          { reference: 'MAIZ-J', description: 'Maïs Jaune (Vrac/Tonne)', quantite: 2500, unite: 'Unités', poids_brut: 2500 }
        ]
      }
    });
    saveDocument({
      templateId: 'bon_reception',
      deliveryId: '1001',
      category: 'entree',
      reference: 'BR-2026-R2',
      data: {
        provenance: "Kenya Hub",
        date_reception: "17/04/2026",
        pieces_jointes: ["CMR-44", "P-LIST-S9"],
        articles: [
          { reference: 'MAIZ-J', description: 'Maïs Jaune', quantite: 2450, unite: 'Unités' } // On simule un delta de reception
        ]
      }
    });
  }
});

const openPreview = (doc: any) => {
  docToPreview.value = doc;
  isPreviewOpen.value = true;
};

const initDocGeneration = (typeId: string) => {
  if (!selectedPlan.value) return;
  docTemplateId.value = typeId;

  // Mapping intelligent pour l'ergonomie
  if (typeId === 'bon_commande') {
    docData.value = {
      fournisseur: (selectedPlan.value.points[0]?.services[0]?.fournisseurs[0]?.fournisseur) || "Saisie Manuelle",
      date_commande: new Date().toLocaleDateString('fr-FR'),
      montant_total: getPlanFinancials(selectedPlan.value).coutTotal,
      articles: [
        {
          reference: selectedPlan.value.produit.substring(0, 4).toUpperCase(),
          description: selectedPlan.value.nomination,
          quantite: selectedPlan.value.quantite_prevue,
          unite: "Unité",
          poids_brut: selectedPlan.value.quantite_prevue * 50
        }
      ]
    };
  } else {
    docData.value = { dossier: selectedPlan.value.nomination };
  }

  isDocModalOpen.value = true;
};

const handleDocSubmit = (payload: any) => {
  const finalDoc = {
    ...payload,
    deliveryId: selectedPlan.value._id,
    category: 'entree'
  };
  saveDocument(finalDoc);
  isDocModalOpen.value = false;
};

function openAddPlan() {
  modal.value = {
    open: true, editing: false, index: null,
    data: { nomination: '', produit: '', prix_achat_unitaire: 0, quantite_prevue: 100, volume_unitaire: 0.1 }
  };
}

function savePlan() {
  if (modal.value.editing && modal.value.index !== null) {
    plans.value[modal.value.index] = { ...plans.value[modal.value.index], ...modal.value.data };
  } else {
    const newPlan = {
      _id: Date.now(),
      ...modal.value.data,
      archive: false,
      points: []
    };
    plans.value.push(newPlan);
    selectedPlanIdx.value = plans.value.length - 1;
  }
  modal.value.open = false;
}

function getPlanFinancials(plan: any) {
  let totalCharges = 0;
  const qty = plan.quantite_prevue || 0;
  const volTotal = (plan.volume_unitaire || 0) * qty;

  plan.points?.forEach((pt: any) => {
    pt.services?.forEach((srv: any) => {
      srv.fournisseurs?.forEach((fr: any) => {
        if (fr.mode_charge === 'Unité') totalCharges += (fr.prix_unitaire || 0) * qty;
        else if (fr.mode_charge === 'Volume') totalCharges += (fr.prix_unitaire || 0) * volTotal;
        else totalCharges += (fr.prix_unitaire || 0);
      });
    });
  });

  const prixAchatTotal = (plan.prix_achat_unitaire || 0) * qty;
  const coutTotal = prixAchatTotal + totalCharges;
  const coutRevientUnitaire = qty > 0 ? coutTotal / qty : 0;

  return { totalCharges, prixAchatTotal, coutTotal, coutRevientUnitaire, difference: coutRevientUnitaire - (plan.prix_achat_unitaire || 0) };
}

// Étapes & Services
function addPoint(pIdx: number) {
  plans.value[pIdx].points.push({ _id: 'pt-' + Date.now(), point: 'Nouvelle Étape', open: true, services: [] });
}
function removePoint(pIdx: number, ptIdx: number) {
  plans.value[pIdx].points.splice(ptIdx, 1);
}
function addService(pIdx: number, ptIdx: number) {
  plans.value[pIdx].points[ptIdx].services.push({ _id: 's-' + Date.now(), service: 'Nouveau Service', fournisseurs: [] });
}
function removeService(pIdx: number, ptIdx: number, sIdx: number) {
  plans.value[pIdx].points[ptIdx].services.splice(sIdx, 1);
}
function addFournisseur(pIdx: number, ptIdx: number, sIdx: number) {
  plans.value[pIdx].points[ptIdx].services[sIdx].fournisseurs.push({
    _id: 'fr-' + Date.now(), fournisseur: 'Nouveau Prestataire', prix_unitaire: 0, mode_charge: 'Unité'
  });
}

// --- 4. GESTION DU STOCK ---
const products = ref([
  { nom: 'Maïs Jaune', reference: 'ALIM-001', type: 'Matière Première', unite_mesure: 'Tonne', stock_securite: 10 },
  { nom: 'Fer à Béton 12mm', reference: 'CONST-002', type: 'Matière Première', unite_mesure: 'Barres', stock_securite: 100 }
]);
const productsNormalized = computed(() => {
  return products.value.map(p => ({
    id: p.nom,
    name: p.nom,
    sku: p.reference,
    category: p.type,
    price: 0 // Mock price
  }));
});

const handleProductCreated = (newProd) => {
  products.value.push({
    nom: newProd.name,
    reference: newProd.sku,
    type: newProd.category,
    unite_mesure: newProd.unit,
    stock_securite: 0
  });
  modal.value.data.produit = newProd.name;
};

const search = ref('');
const filterType = ref('');

const filteredProducts = computed(() => {
  return products.value.filter(p => {
    return p.nom.toLowerCase().includes(search.value.toLowerCase()) || p.reference.toLowerCase().includes(search.value.toLowerCase());
  });
});

const showProductModal = ref(false); // We don't use this one anymore, we'll use a unified modal approach or Modal.vue
function openAddProduct() { alert("Action: Ouverture du Modal de Stock (Using Modal.vue base)"); }
function editProduct(idx: number) { console.log("Edit product", idx); }
function deleteProduct(idx: number) { products.value.splice(idx, 1); }

function getTypeBadge(type: string) {
  return 'px-3 py-1 rounded-full text-[8px] font-black uppercase  shadow-sm bg-indigo-100 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400';
}
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(59, 130, 246, 0.1);
  border-radius: 10px;
}

.custom-scrollbar-thin::-webkit-scrollbar {
  height: 4px;
}

.custom-scrollbar-thin::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.05);
  border-radius: 10px;
}

.handle {
  cursor: grab;
}

.handle:active {
  cursor: grabbing;
}

/* Impression optimisée */
@media print {
  .print-area {
    display: block !important;
    width: 100% !important;
    margin: 0 !important;
  }

  .no-print {
    display: none !important;
  }
}
</style>
