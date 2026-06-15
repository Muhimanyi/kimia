<!-- eslint-disable vue/multi-word-component-names -->
<template>
  <AdminLayout>
    <div class="p-4 md:p-6 lg:p-8 bg-slate-50/50 dark:bg-slate-950/50 min-h-screen">

      <!-- Header -->
      <div class="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
        <div class="flex items-center gap-4">
          <div class="w-12 h-12 bg-[#3F5EB5] rounded-2xl flex items-center justify-center shadow-lg shadow-[#3F5EB5]/20">
            <Users class="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 class="text-2xl font-black uppercase tracking-tighter text-slate-900 dark:text-white leading-none">
              Portail <span class="text-[#f67043]">Client</span>
            </h1>
            <p class="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mt-1.5">Espace de Gestion Commerciale
            </p>
          </div>
        </div>

        <div v-if="selectedClient"
          class="flex items-center gap-3 px-6 py-3 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200/50 dark:border-slate-800">
          <div class="w-10 h-10 rounded-xl bg-[#3F5EB5]/10 flex items-center justify-center">
            <Building2 class="w-5 h-5 text-[#3F5EB5]" />
          </div>
          <div>
            <p class="text-xs font-black uppercase">{{ selectedClient.name }}</p>
            <p class="text-[8px] font-bold text-slate-400">{{ selectedClient.city }}</p>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">

        <!-- ===== LEFT PANEL ===== -->
        <aside class="lg:col-span-3 space-y-6">

          <!-- Client Selector -->
          <div class="bg-white dark:bg-slate-900 rounded-xl p-6 shadow-xl border border-slate-100 dark:border-slate-800">
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-[11px] font-black uppercase tracking-widest text-slate-400">Clients</h3>
              <button @click="showCreateClient = true"
                class="text-[#f67043] hover:scale-110 transition-transform">
                <UserPlus class="w-5 h-5" />
              </button>
            </div>

            <div class="relative mb-4">
              <Search class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
              <input v-model="clientSearch" type="text" placeholder="CHERCHER..."
                class="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-[10px] font-black uppercase outline-none focus:ring-2 focus:ring-[#3F5EB5]/10" />
            </div>

            <div class="space-y-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              <button v-for="c in filteredClients" :key="c.id" @click="selectClient(c)" :class="[
                selectedClient?.id === c.id ? 'bg-[#3F5EB5] text-white' : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700',
                'w-full p-4 rounded-2xl transition-all text-left group relative flex items-center gap-3'
              ]">
                <div class="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                  <Building2 v-if="c.type === 'Entreprise'" class="w-4 h-4" />
                  <User v-else class="w-4 h-4" />
                </div>
                <div class="flex-1 min-w-0">
                  <p class="text-[10px] font-black uppercase truncate">{{ c.name }}</p>
                  <p class="text-[8px] font-bold opacity-60 mt-0.5 truncate">{{ c.city }}</p>
                </div>
                <Check v-if="selectedClient?.id === c.id" class="w-4 h-4 text-white shrink-0" />
              </button>
            </div>
          </div>

          <!-- Quick Stats -->
          <div v-if="selectedClient"
            class="bg-white dark:bg-slate-900 rounded-xl p-6 shadow-xl border border-slate-100 dark:border-slate-800 space-y-4">
            <h4 class="text-[9px] font-black uppercase tracking-widest text-slate-400">Résumé</h4>
            <div class="grid grid-cols-2 gap-3">
              <div class="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-center">
                <p class="text-lg font-black text-[#3F5EB5]">{{ clientPriceRequests.length }}</p>
                <p class="text-[7px] font-black uppercase text-slate-400">Demandes</p>
              </div>
              <div class="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-center">
                <p class="text-lg font-black text-[#f67043]">{{ clientProformas.length }}</p>
                <p class="text-[7px] font-black uppercase text-slate-400">Proformas</p>
              </div>
              <div class="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-center">
                <p class="text-lg font-black text-emerald-500">{{ clientOrders.length }}</p>
                <p class="text-[7px] font-black uppercase text-slate-400">Commandes</p>
              </div>
              <div class="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-center">
                <p class="text-lg font-black text-amber-500">{{ clientInvoices.length }}</p>
                <p class="text-[7px] font-black uppercase text-slate-400">Factures</p>
              </div>
            </div>
          </div>
        </aside>

        <!-- ===== MAIN PANEL ===== -->
        <main class="lg:col-span-9 space-y-8">

          <!-- No client selected -->
          <div v-if="!selectedClient"
            class="bg-white dark:bg-slate-900 rounded-xl p-20 shadow-xl border border-slate-100 dark:border-slate-800 text-center">
            <div class="w-24 h-24 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center mx-auto mb-6">
              <User class="w-12 h-12 text-slate-300 dark:text-slate-600" />
            </div>
            <h2 class="text-xl font-black uppercase tracking-tighter text-slate-300 dark:text-slate-600">Sélectionnez un client</h2>
            <p class="text-[10px] font-black text-slate-300 dark:text-slate-600 mt-2 uppercase tracking-widest">Choisissez ou créez un client dans le panneau de gauche</p>
          </div>

          <!-- Client Workspace -->
          <template v-else>

            <!-- Tabs Navigation -->
            <div class="bg-white dark:bg-slate-900 rounded-xl p-2 shadow-xl border border-slate-100 dark:border-slate-800 flex flex-wrap gap-1">
              <button v-for="tab in tabs" :key="tab.id" @click="activeTab = tab.id" :class="[
                activeTab === tab.id ? 'bg-[#3F5EB5] text-white shadow-md' : 'text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800',
                'px-5 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 flex-1 justify-center'
              ]">
                <component :is="tab.icon" class="w-4 h-4" />
                <span class="hidden sm:inline">{{ tab.label }}</span>
              </button>
            </div>

            <!-- ============================================================ -->
            <!-- TAB 1: DEMANDE DE PRIX -->
            <!-- ============================================================ -->
            <div v-if="activeTab === 'price_request'" class="space-y-6 animate-in fade-in duration-300">

              <!-- Create Price Request -->
              <div class="bg-white dark:bg-slate-900 rounded-xl p-8 shadow-xl border border-slate-100 dark:border-slate-800">
                <div class="flex items-center gap-4 mb-8">
                  <div class="w-12 h-12 bg-amber-500/10 rounded-2xl flex items-center justify-center">
                    <FileSearch class="w-6 h-6 text-amber-500" />
                  </div>
                  <div>
                    <h2 class="text-lg font-black uppercase tracking-tighter">Nouvelle Demande de Prix</h2>
                    <p class="text-[8px] font-black text-slate-400 uppercase tracking-widest mt-1">Liste des produits et informations de livraison</p>
                  </div>
                </div>

                <!-- Products Table (Appendable) -->
                <div class="mb-6">
                  <div class="flex items-center justify-between mb-4">
                    <h4 class="text-[10px] font-black uppercase tracking-widest text-slate-400">Produits</h4>
                    <button @click="addPriceRequestProduct"
                      class="text-[9px] font-black uppercase text-[#3F5EB5] hover:underline flex items-center gap-1">
                      <Plus class="w-3.5 h-3.5" /> Ajouter Produit
                    </button>
                  </div>
                  <div class="overflow-x-auto rounded-2xl border border-slate-100 dark:border-slate-800">
                    <table class="w-full text-left">
                      <thead>
                        <tr class="text-[9px] font-black uppercase text-slate-400 tracking-widest bg-slate-50 dark:bg-slate-800/50">
                          <th class="px-4 py-3">Désignation</th>
                          <th class="px-4 py-3 w-24">Qté</th>
                          <th class="px-4 py-3 w-20">Unité</th>
                          <th class="px-4 py-3">Détails</th>
                          <th class="px-4 py-3 w-10"></th>
                        </tr>
                      </thead>
                      <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                        <tr v-for="(p, idx) in priceRequestForm.products" :key="idx">
                          <td class="px-2 py-2">
                            <input v-model="p.name" type="text" placeholder="NOM DU PRODUIT"
                              class="w-full px-3 py-2 bg-transparent border border-transparent hover:border-slate-200 focus:border-[#3F5EB5] rounded-lg text-[10px] font-black uppercase outline-none transition-all" />
                          </td>
                          <td class="px-2 py-2">
                            <input v-model.number="p.qty" type="number" min="1"
                              class="w-full px-3 py-2 bg-transparent border border-transparent hover:border-slate-200 focus:border-[#3F5EB5] rounded-lg text-[10px] font-black text-center outline-none transition-all" />
                          </td>
                          <td class="px-2 py-2">
                            <input v-model="p.unit" type="text" placeholder="U"
                              class="w-full px-3 py-2 bg-transparent border border-transparent hover:border-slate-200 focus:border-[#3F5EB5] rounded-lg text-[10px] font-black text-center outline-none transition-all" />
                          </td>
                          <td class="px-2 py-2">
                            <input v-model="p.details" type="text" placeholder="Spécifications..."
                              class="w-full px-3 py-2 bg-transparent border border-transparent hover:border-slate-200 focus:border-[#3F5EB5] rounded-lg text-[9px] outline-none transition-all" />
                          </td>
                          <td class="px-2 py-2 text-center">
                            <button @click="removePriceRequestProduct(idx)"
                              class="p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all">
                              <Trash2 class="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                        <tr v-if="priceRequestForm.products.length === 0">
                          <td colspan="5" class="px-6 py-12 text-center">
                            <PackageSearch class="w-8 h-8 text-slate-200 mx-auto mb-2" />
                            <p class="text-[9px] font-black text-slate-300 uppercase tracking-widest">Aucun produit ajouté</p>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <!-- Delivery Info (Appendable Key-Value) -->
                <div class="mb-6">
                  <div class="flex items-center justify-between mb-4">
                    <h4 class="text-[10px] font-black uppercase tracking-widest text-slate-400">Infos Livraison</h4>
                    <button @click="addDeliveryInfo"
                      class="text-[9px] font-black uppercase text-[#f67043] hover:underline flex items-center gap-1">
                      <Plus class="w-3.5 h-3.5" /> Ajouter Champ
                    </button>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div v-for="(info, idx) in priceRequestForm.deliveryInfo" :key="idx"
                      class="flex items-center gap-2 p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700">
                      <input v-model="info.key" type="text" placeholder="CLÉ (ex: Incoterm)"
                        class="flex-1 px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-[9px] font-black uppercase outline-none" />
                      <span class="text-slate-300">:</span>
                      <input v-model="info.value" type="text" placeholder="VALEUR"
                        class="flex-1 px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-[9px] outline-none" />
                      <button @click="priceRequestForm.deliveryInfo.splice(idx, 1)"
                        class="p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all shrink-0">
                        <X class="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div v-if="priceRequestForm.deliveryInfo.length === 0"
                      class="col-span-full text-center py-6 border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-2xl">
                      <p class="text-[9px] font-black text-slate-300 uppercase tracking-widest">Ajoutez des informations de livraison (CBM, Incoterm, Délais, etc.)</p>
                    </div>
                  </div>
                </div>

                <!-- Reference Documents -->
                <div class="mb-6">
                  <div class="flex items-center justify-between mb-4">
                    <h4 class="text-[10px] font-black uppercase tracking-widest text-slate-400">Documents de Référence</h4>
                  </div>
                  <div class="flex flex-wrap gap-2 mb-3">
                    <span v-for="(ref, idx) in priceRequestForm.linkedDocs" :key="idx"
                      class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#3F5EB5]/10 text-[#3F5EB5] text-[9px] font-black uppercase">
                      {{ ref }}
                      <button @click="priceRequestForm.linkedDocs.splice(idx, 1)" class="hover:text-red-500">
                        <X class="w-3 h-3" />
                      </button>
                    </span>
                  </div>
                  <div class="flex items-center gap-2">
                    <input v-model="newLinkedDoc" @keydown.enter.prevent="addLinkedDoc('priceRequestForm')" type="text"
                      placeholder="Ex: BC-2026-001 (Appuyez sur Entrée)"
                      class="flex-1 max-w-xs px-4 py-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl text-[9px] font-black uppercase outline-none border border-transparent focus:border-[#3F5EB5]/30 transition-all" />
                    <button @click="addLinkedDoc('priceRequestForm')"
                      class="p-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-[#3F5EB5] rounded-xl transition-all">
                      <Plus class="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <!-- Actions -->
                <div class="flex justify-end gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <button @click="resetPriceRequestForm"
                    class="px-6 py-3 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-slate-200 transition-all">
                    Réinitialiser
                  </button>
                  <button @click="generatePriceRequest"
                    :disabled="priceRequestForm.products.length === 0"
                    class="px-8 py-3 bg-[#3F5EB5] text-white rounded-xl text-[9px] font-black uppercase tracking-widest shadow-lg hover:bg-[#f67043] transition-all disabled:opacity-20 flex items-center gap-2">
                    <FileText class="w-4 h-4" /> Générer la Demande
                  </button>
                </div>
              </div>

              <!-- List of Price Requests -->
              <div class="bg-white dark:bg-slate-900 rounded-xl p-8 shadow-xl border border-slate-100 dark:border-slate-800">
                <h3 class="text-sm font-black uppercase tracking-tighter mb-6 flex items-center gap-3">
                  <Archive class="w-4 h-4 text-amber-500" /> Demandes de Prix
                  <span class="text-[9px] font-black text-slate-400">({{ clientPriceRequests.length }})</span>
                </h3>
                <div v-if="clientPriceRequests.length === 0" class="py-12 text-center border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-2xl">
                  <Inbox class="w-10 h-10 text-slate-200 mx-auto mb-3" />
                  <p class="text-[9px] font-black text-slate-300 uppercase tracking-widest">Aucune demande de prix</p>
                </div>
                <div v-else class="space-y-3">
                  <div v-for="req in clientPriceRequests" :key="req.id"
                    class="p-5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-700 hover:border-[#3F5EB5]/20 transition-all">
                    <div class="flex items-start justify-between gap-4">
                      <div class="flex-1 min-w-0">
                        <div class="flex items-center gap-3 mb-2">
                          <span class="text-[10px] font-black text-[#3F5EB5]">{{ req.id }}</span>
                          <span class="text-[8px] font-bold text-slate-400">{{ req.date }}</span>
                          <span :class="req.status === 'converted' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'"
                            class="px-2 py-0.5 rounded text-[7px] font-black uppercase tracking-widest">
                            {{ req.status === 'converted' ? 'Convertie' : 'Brouillon' }}
                          </span>
                        </div>
                        <p class="text-[10px] font-bold text-slate-500">{{ req.products.length }} produit(s)</p>
                        <div v-if="req.linkedDocs?.length" class="flex flex-wrap gap-1 mt-2">
                          <span v-for="doc in req.linkedDocs" :key="doc"
                            class="px-2 py-0.5 bg-slate-200/50 dark:bg-slate-700 rounded text-[7px] font-black text-slate-400">
                            {{ doc }}
                          </span>
                        </div>
                      </div>
                      <div class="flex items-center gap-2 shrink-0">
                        <button @click="previewDoc(req.templateId || 'demande_prix', req)"
                          class="p-2 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 text-slate-400 hover:text-[#3F5EB5] transition-all">
                          <Eye class="w-4 h-4" />
                        </button>
                        <button v-if="req.status !== 'converted'" @click="convertToProforma(req)"
                          class="px-4 py-2 bg-[#3F5EB5] text-white rounded-xl text-[8px] font-black uppercase hover:bg-emerald-500 transition-all">
                          Créer Proforma
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- ============================================================ -->
            <!-- TAB 2: PROFORMA -->
            <!-- ============================================================ -->
            <div v-if="activeTab === 'proforma'" class="space-y-6 animate-in fade-in duration-300">

              <!-- Create Proforma (from scratch) -->
              <div class="bg-white dark:bg-slate-900 rounded-xl p-8 shadow-xl border border-slate-100 dark:border-slate-800">
                <div class="flex items-center gap-4 mb-8">
                  <div class="w-12 h-12 bg-violet-500/10 rounded-2xl flex items-center justify-center">
                    <FileSignature class="w-6 h-6 text-violet-500" />
                  </div>
                  <div>
                    <h2 class="text-lg font-black uppercase tracking-tighter">Nouvelle Facture Proforma</h2>
                    <p class="text-[8px] font-black text-slate-400 uppercase tracking-widest mt-1">Créez depuis une demande de prix ou directement</p>
                  </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest mb-2 block">Réf. Demande de Prix (optionnelle)</label>
                    <select v-model="proformaForm.sourcePriceRequestId"
                      class="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-[10px] font-black uppercase outline-none border border-transparent focus:border-[#3F5EB5]/30">
                      <option value="">-- Directe (sans DP) --</option>
                      <option v-for="req in unconvertedPriceRequests" :key="req.id" :value="req.id">{{ req.id }} - {{ req.products.length }} produit(s)</option>
                    </select>
                  </div>
                  <div>
                    <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest mb-2 block">Validité</label>
                    <input v-model="proformaForm.validite" type="text" placeholder="30 Jours"
                      class="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-[10px] font-black uppercase outline-none border border-transparent focus:border-[#3F5EB5]/30" />
                  </div>
                </div>

                <!-- Proforma Items (Appendable) -->
                <div class="mb-6">
                  <div class="flex items-center justify-between mb-4">
                    <h4 class="text-[10px] font-black uppercase tracking-widest text-slate-400">Articles</h4>
                    <button @click="addProformaItem"
                      class="text-[9px] font-black uppercase text-[#3F5EB5] hover:underline flex items-center gap-1">
                      <Plus class="w-3.5 h-3.5" /> Ajouter Ligne
                    </button>
                  </div>
                  <div class="overflow-x-auto rounded-2xl border border-slate-100 dark:border-slate-800">
                    <table class="w-full text-left">
                      <thead>
                        <tr class="text-[9px] font-black uppercase text-slate-400 tracking-widest bg-slate-50 dark:bg-slate-800/50">
                          <th class="px-4 py-3">Désignation</th>
                          <th class="px-4 py-3 w-20">Qté</th>
                          <th class="px-4 py-3 w-24">P.U ($)</th>
                          <th class="px-4 py-3 w-24 text-right">Total</th>
                          <th class="px-4 py-3 w-10"></th>
                        </tr>
                      </thead>
                      <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                        <tr v-for="(item, idx) in proformaForm.items" :key="idx">
                          <td class="px-2 py-2">
                            <input v-model="item.name" type="text" placeholder="DÉSIGNATION"
                              class="w-full px-3 py-2 bg-transparent border border-transparent hover:border-slate-200 focus:border-[#3F5EB5] rounded-lg text-[10px] font-black uppercase outline-none transition-all" />
                          </td>
                          <td class="px-2 py-2">
                            <input v-model.number="item.qty" type="number" min="1"
                              class="w-full px-3 py-2 bg-transparent border border-transparent hover:border-slate-200 focus:border-[#3F5EB5] rounded-lg text-[10px] font-black text-center outline-none transition-all" />
                          </td>
                          <td class="px-2 py-2">
                            <input v-model.number="item.price" type="number" min="0" step="0.01"
                              class="w-full px-3 py-2 bg-transparent border border-transparent hover:border-slate-200 focus:border-[#f67043] rounded-lg text-[10px] font-black text-right outline-none transition-all text-[#f67043]" />
                          </td>
                          <td class="px-2 py-2 text-right">
                            <span class="text-[10px] font-black text-[#3F5EB5] px-2">{{ ((item.price || 0) * (item.qty || 0)).toLocaleString() }}$</span>
                          </td>
                          <td class="px-2 py-2 text-center">
                            <button @click="proformaForm.items.splice(idx, 1)"
                              class="p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all">
                              <Trash2 class="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                        <tr v-if="proformaForm.items.length === 0">
                          <td colspan="5" class="px-6 py-12 text-center">
                            <p class="text-[9px] font-black text-slate-300 uppercase tracking-widest">Aucun article</p>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <!-- Proforma Delivery Info -->
                <div class="mb-6">
                  <div class="flex items-center justify-between mb-4">
                    <h4 class="text-[10px] font-black uppercase tracking-widest text-slate-400">Infos Livraison</h4>
                    <button @click="proformaForm.deliveryInfo.push({ key: '', value: '' })"
                      class="text-[9px] font-black uppercase text-[#f67043] hover:underline flex items-center gap-1">
                      <Plus class="w-3.5 h-3.5" /> Ajouter
                    </button>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <div v-for="(info, idx) in proformaForm.deliveryInfo" :key="idx"
                      class="flex items-center gap-2 p-2 bg-slate-50 dark:bg-slate-800 rounded-xl">
                      <input v-model="info.key" placeholder="CLÉ"
                        class="flex-1 px-3 py-2 bg-white dark:bg-slate-900 rounded-lg text-[9px] font-black uppercase outline-none border border-slate-200 dark:border-slate-700" />
                      <input v-model="info.value" placeholder="VALEUR"
                        class="flex-1 px-3 py-2 bg-white dark:bg-slate-900 rounded-lg text-[9px] outline-none border border-slate-200 dark:border-slate-700" />
                      <button @click="proformaForm.deliveryInfo.splice(idx, 1)" class="p-1 text-slate-300 hover:text-red-500">
                        <X class="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>

                <!-- Payment Fields -->
                <div class="mb-6">
                  <h4 class="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">Paiement</h4>
                  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div>
                      <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest mb-1.5 block">Mode de Paiement</label>
                      <select v-model="proformaForm.modePaiement"
                        class="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-[10px] font-black uppercase outline-none border border-transparent focus:border-violet-500/30 transition-all">
                        <option value="" disabled>Sélectionner...</option>
                        <option value="Cash">Espèces (Cash)</option>
                        <option value="Mobile Money">Mobile Money</option>
                        <option value="Virement Bancaire">Virement Bancaire</option>
                        <option value="Carte Bancaire">Carte Bancaire</option>
                        <option value="Chèque">Chèque</option>
                        <option value="Troc">Troc / Compensation</option>
                      </select>
                    </div>
                    <div>
                      <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest mb-1.5 block">Style de Paiement</label>
                      <select v-model="proformaForm.stylePaiement"
                        class="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-[10px] font-black uppercase outline-none border border-transparent focus:border-violet-500/30 transition-all">
                        <option value="" disabled>Sélectionner...</option>
                        <option value="Avant Livraison">Avant Livraison</option>
                        <option value="Après Livraison">Après Livraison</option>
                      </select>
                    </div>
                    <div>
                      <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest mb-1.5 block">Délais de Paiement</label>
                      <input v-model="proformaForm.delaisPaiement" type="text" placeholder="Ex: 30 Jours"
                        class="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-[10px] font-black uppercase outline-none border border-transparent focus:border-violet-500/30 transition-all" />
                    </div>
                    <div>
                      <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest mb-1.5 block">Mode Crédit</label>
                      <select v-model="proformaForm.modeCredit"
                        class="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-[10px] font-black uppercase outline-none border border-transparent focus:border-violet-500/30 transition-all">
                        <option value="" disabled>Sélectionner...</option>
                        <option value="Total">Total</option>
                        <option value="Partielle">Partielle</option>
                      </select>
                    </div>
                  </div>
                </div>

                <!-- Reference Documents -->
                <div class="mb-6">
                  <h4 class="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3">Documents de Référence</h4>
                  <div class="flex flex-wrap gap-2 mb-3">
                    <span v-for="(ref, idx) in proformaForm.linkedDocs" :key="idx"
                      class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-violet-500/10 text-violet-500 text-[9px] font-black uppercase">
                      {{ ref }}
                      <button @click="proformaForm.linkedDocs.splice(idx, 1)" class="hover:text-red-500"><X class="w-3 h-3" /></button>
                    </span>
                  </div>
                  <div class="flex items-center gap-2">
                    <input v-model="newLinkedDoc" @keydown.enter.prevent="addLinkedDoc('proformaForm')" type="text" placeholder="Ex: DP-2026-001"
                      class="flex-1 max-w-xs px-4 py-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl text-[9px] font-black uppercase outline-none" />
                    <button @click="addLinkedDoc('proformaForm')" class="p-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-violet-500 rounded-xl">
                      <Plus class="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <!-- Total & Generate -->
                <div class="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div>
                    <p class="text-[8px] font-black text-slate-400 uppercase tracking-widest">Total HT</p>
                    <p class="text-2xl font-black text-[#3F5EB5]">{{ proformaTotal.toLocaleString() }}$</p>
                  </div>
                  <button @click="generateProforma" :disabled="proformaForm.items.length === 0"
                    class="px-8 py-4 bg-violet-500 text-white rounded-xl text-[9px] font-black uppercase tracking-widest shadow-lg hover:bg-[#3F5EB5] transition-all disabled:opacity-20 flex items-center gap-2">
                    <FileText class="w-4 h-4" /> Générer Proforma
                  </button>
                </div>
              </div>

              <!-- List of Proformas -->
              <div class="bg-white dark:bg-slate-900 rounded-xl p-8 shadow-xl border border-slate-100 dark:border-slate-800">
                <h3 class="text-sm font-black uppercase tracking-tighter mb-6 flex items-center gap-3">
                  <Archive class="w-4 h-4 text-violet-500" /> Proformas
                  <span class="text-[9px] font-black text-slate-400">({{ clientProformas.length }})</span>
                </h3>
                <div v-if="clientProformas.length === 0" class="py-12 text-center border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-2xl">
                  <Inbox class="w-10 h-10 text-slate-200 mx-auto mb-3" />
                  <p class="text-[9px] font-black text-slate-300 uppercase tracking-widest">Aucune proforma</p>
                </div>
                <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div v-for="pf in clientProformas" :key="pf.id"
                    class="p-5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-700 hover:border-violet-500/20 transition-all">
                    <div class="flex items-start justify-between mb-4">
                      <div>
                        <p class="text-[10px] font-black text-violet-500">{{ pf.number }}</p>
                        <p class="text-[8px] font-bold text-slate-400 mt-1">{{ pf.date }}</p>
                      </div>
                      <span :class="pf.status === 'converted' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'"
                        class="px-2 py-0.5 rounded text-[7px] font-black uppercase">
                        {{ pf.status === 'converted' ? 'Convertie' : 'Active' }}
                      </span>
                    </div>
                    <p class="text-xl font-black text-[#3F5EB5] mb-4">{{ (pf.total || 0).toLocaleString() }}$</p>
                    <div class="flex gap-2">
                      <button @click="previewDoc('proforma', pf)"
                        class="flex-1 py-2.5 bg-white dark:bg-slate-900 rounded-xl text-[8px] font-black uppercase border border-slate-100 dark:border-slate-700 hover:text-[#3F5EB5] transition-all flex items-center justify-center gap-1.5">
                        <Eye class="w-3.5 h-3.5" /> Aperçu
                      </button>
                      <button v-if="pf.status !== 'converted'" @click="convertProformaToOrder(pf)"
                        class="flex-1 py-2.5 bg-emerald-500 text-white rounded-xl text-[8px] font-black uppercase hover:bg-emerald-600 transition-all flex items-center justify-center gap-1.5">
                        <ArrowRight class="w-3.5 h-3.5" /> Commande
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- ============================================================ -->
            <!-- TAB 3: COMMANDE -->
            <!-- ============================================================ -->
            <div v-if="activeTab === 'order'" class="space-y-6 animate-in fade-in duration-300">

              <!-- Create Order -->
              <div class="bg-white dark:bg-slate-900 rounded-xl p-8 shadow-xl border border-slate-100 dark:border-slate-800">
                <div class="flex items-center gap-4 mb-8">
                  <div class="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center">
                    <ShoppingCart class="w-6 h-6 text-emerald-500" />
                  </div>
                  <div>
                    <h2 class="text-lg font-black uppercase tracking-tighter">Nouvelle Commande</h2>
                    <p class="text-[8px] font-black text-slate-400 uppercase tracking-widest mt-1">Produits, quantités, prix unitaires et détails</p>
                  </div>
                </div>

                <div class="mb-6">
                  <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest mb-2 block">Réf. Proforma (optionnelle)</label>
                  <select v-model="orderForm.sourceProformaId"
                    class="w-full max-w-md px-4 py-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-[10px] font-black uppercase outline-none border border-transparent focus:border-[#3F5EB5]/30">
                    <option value="">-- Directe (sans Proforma) --</option>
                    <option v-for="pf in unconvertedProformas" :key="pf.id" :value="pf.id">{{ pf.number }} - {{ (pf.total || 0).toLocaleString() }}$</option>
                  </select>
                </div>

                <div class="mb-6">
                  <div class="flex items-center justify-between mb-4">
                    <h4 class="text-[10px] font-black uppercase tracking-widest text-slate-400">Articles</h4>
                    <button @click="addOrderItem"
                      class="text-[9px] font-black uppercase text-emerald-500 hover:underline flex items-center gap-1">
                      <Plus class="w-3.5 h-3.5" /> Ajouter Ligne
                    </button>
                  </div>
                  <div class="overflow-x-auto rounded-2xl border border-slate-100 dark:border-slate-800">
                    <table class="w-full text-left">
                      <thead>
                        <tr class="text-[9px] font-black uppercase text-slate-400 tracking-widest bg-slate-50 dark:bg-slate-800/50">
                          <th class="px-4 py-3">Produit</th>
                          <th class="px-4 py-3 w-20">Qté</th>
                          <th class="px-4 py-3 w-24">P.U ($)</th>
                          <th class="px-4 py-3">Détails</th>
                          <th class="px-4 py-3 w-24 text-right">Total</th>
                          <th class="px-4 py-3 w-10"></th>
                        </tr>
                      </thead>
                      <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                        <tr v-for="(item, idx) in orderForm.items" :key="idx">
                          <td class="px-2 py-2">
                            <input v-model="item.name" type="text" placeholder="PRODUIT"
                              class="w-full px-3 py-2 bg-transparent border border-transparent hover:border-slate-200 focus:border-emerald-500 rounded-lg text-[10px] font-black uppercase outline-none transition-all" />
                          </td>
                          <td class="px-2 py-2">
                            <input v-model.number="item.qty" type="number" min="1"
                              class="w-full px-3 py-2 bg-transparent border border-transparent hover:border-slate-200 focus:border-emerald-500 rounded-lg text-[10px] font-black text-center outline-none transition-all" />
                          </td>
                          <td class="px-2 py-2">
                            <input v-model.number="item.price" type="number" min="0" step="0.01"
                              class="w-full px-3 py-2 bg-transparent border border-transparent hover:border-slate-200 focus:border-emerald-500 rounded-lg text-[10px] font-black text-right outline-none transition-all text-emerald-600" />
                          </td>
                          <td class="px-2 py-2">
                            <input v-model="item.details" type="text" placeholder="Détails..."
                              class="w-full px-3 py-2 bg-transparent border border-transparent hover:border-slate-200 focus:border-emerald-500 rounded-lg text-[9px] outline-none transition-all" />
                          </td>
                          <td class="px-2 py-2 text-right">
                            <span class="text-[10px] font-black text-emerald-600 px-2">{{ ((item.price || 0) * (item.qty || 0)).toLocaleString() }}$</span>
                          </td>
                          <td class="px-2 py-2 text-center">
                            <button @click="orderForm.items.splice(idx, 1)"
                              class="p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all">
                              <Trash2 class="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                        <tr v-if="orderForm.items.length === 0">
                          <td colspan="6" class="px-6 py-12 text-center">
                            <p class="text-[9px] font-black text-slate-300 uppercase tracking-widest">Aucun article</p>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <!-- Linked Docs -->
                <div class="mb-6">
                  <h4 class="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3">Documents de Référence</h4>
                  <div class="flex flex-wrap gap-2 mb-3">
                    <span v-for="(ref, idx) in orderForm.linkedDocs" :key="idx"
                      class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-500 text-[9px] font-black uppercase">
                      {{ ref }}
                      <button @click="orderForm.linkedDocs.splice(idx, 1)" class="hover:text-red-500"><X class="w-3 h-3" /></button>
                    </span>
                  </div>
                  <div class="flex items-center gap-2">
                    <input v-model="newLinkedDoc" @keydown.enter.prevent="addLinkedDoc('orderForm')" type="text" placeholder="Ex: PF-2026-001"
                      class="flex-1 max-w-xs px-4 py-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl text-[9px] font-black uppercase outline-none" />
                    <button @click="addLinkedDoc('orderForm')" class="p-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-emerald-500 rounded-xl">
                      <Plus class="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div class="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div>
                    <p class="text-[8px] font-black text-slate-400 uppercase tracking-widest">Total Commande</p>
                    <p class="text-2xl font-black text-emerald-600">{{ orderTotal.toLocaleString() }}$</p>
                  </div>
                  <button @click="generateOrder" :disabled="orderForm.items.length === 0"
                    class="px-8 py-4 bg-emerald-500 text-white rounded-xl text-[9px] font-black uppercase tracking-widest shadow-lg hover:bg-emerald-600 transition-all disabled:opacity-20 flex items-center gap-2">
                    <ShoppingCart class="w-4 h-4" /> Enregistrer Commande
                  </button>
                </div>
              </div>

              <!-- List of Orders -->
              <div class="bg-white dark:bg-slate-900 rounded-xl p-8 shadow-xl border border-slate-100 dark:border-slate-800">
                <h3 class="text-sm font-black uppercase tracking-tighter mb-6 flex items-center gap-3">
                  <Archive class="w-4 h-4 text-emerald-500" /> Commandes
                  <span class="text-[9px] font-black text-slate-400">({{ clientOrders.length }})</span>
                </h3>
                <div v-if="clientOrders.length === 0" class="py-12 text-center border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-2xl">
                  <Inbox class="w-10 h-10 text-slate-200 mx-auto mb-3" />
                  <p class="text-[9px] font-black text-slate-300 uppercase tracking-widest">Aucune commande</p>
                </div>
                <div v-else class="overflow-x-auto">
                  <table class="w-full text-left border-separate border-spacing-y-3">
                    <thead>
                      <tr class="text-[9px] font-black uppercase text-slate-400 tracking-widest">
                        <th class="px-4 py-2">N° Commande</th>
                        <th class="px-4 py-2">Date</th>
                        <th class="px-4 py-2">Articles</th>
                        <th class="px-4 py-2 text-right">Total</th>
                        <th class="px-4 py-2 text-center">Statut</th>
                        <th class="px-4 py-2 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="order in clientOrders" :key="order.id"
                        class="bg-slate-50/50 dark:bg-slate-800/40 hover:bg-white dark:hover:bg-slate-800 transition-all rounded-2xl">
                        <td class="px-4 py-4 rounded-l-2xl border-y border-l border-slate-100 dark:border-slate-700">
                          <p class="text-[10px] font-black text-emerald-600">{{ order.number }}</p>
                        </td>
                        <td class="px-4 py-4 border-y border-slate-100 dark:border-slate-700 text-[9px] font-bold text-slate-400">{{ order.date }}</td>
                        <td class="px-4 py-4 border-y border-slate-100 dark:border-slate-700 text-[9px] font-bold">{{ order.items?.length || 0 }} lignes</td>
                        <td class="px-4 py-4 border-y border-slate-100 dark:border-slate-700 text-right text-xs font-black">{{ (order.total || 0).toLocaleString() }}$</td>
                        <td class="px-4 py-4 border-y border-slate-100 dark:border-slate-700 text-center">
                          <span :class="order.status === 'confirmed' ? 'bg-blue-500/10 text-blue-500' : order.status === 'delivered' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-slate-500/10 text-slate-500'"
                            class="px-2 py-0.5 rounded text-[7px] font-black uppercase tracking-widest">{{ order.status }}</span>
                        </td>
                        <td class="px-4 py-4 rounded-r-2xl border-y border-r border-slate-100 dark:border-slate-700 text-right">
                          <div class="flex items-center justify-end gap-1.5">
                            <button @click="previewOrderDoc(order)"
                              class="p-2 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 text-slate-400 hover:text-emerald-500 transition-all">
                              <Eye class="w-3.5 h-3.5" />
                            </button>
                            <button @click="convertOrderToInvoice(order)"
                              class="px-3 py-2 bg-amber-500 text-white rounded-xl text-[7px] font-black uppercase hover:bg-amber-600 transition-all">
                              Facturer
                            </button>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <!-- ============================================================ -->
            <!-- TAB 4: FACTURE -->
            <!-- ============================================================ -->
            <div v-if="activeTab === 'invoice'" class="space-y-6 animate-in fade-in duration-300">

              <!-- Create Invoice -->
              <div class="bg-white dark:bg-slate-900 rounded-xl p-8 shadow-xl border border-slate-100 dark:border-slate-800">
                <div class="flex items-center gap-4 mb-8">
                  <div class="w-12 h-12 bg-rose-500/10 rounded-2xl flex items-center justify-center">
                    <FileBadge class="w-6 h-6 text-rose-500" />
                  </div>
                  <div>
                    <h2 class="text-lg font-black uppercase tracking-tighter">Nouvelle Facture</h2>
                    <p class="text-[8px] font-black text-slate-400 uppercase tracking-widest mt-1">Depuis une commande ou en direct</p>
                  </div>
                </div>

                <div class="mb-6">
                  <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest mb-2 block">Réf. Commande</label>
                  <select v-model="invoiceForm.sourceOrderId"
                    class="w-full max-w-md px-4 py-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-[10px] font-black uppercase outline-none border border-transparent focus:border-[#3F5EB5]/30">
                    <option value="">-- Directe --</option>
                    <option v-for="o in uninvoicedOrders" :key="o.id" :value="o.id">{{ o.number }} - {{ (o.total || 0).toLocaleString() }}$</option>
                  </select>
                </div>

                <div class="mb-6">
                  <div class="flex items-center justify-between mb-4">
                    <h4 class="text-[10px] font-black uppercase tracking-widest text-slate-400">Lignes de Facture</h4>
                    <button @click="addInvoiceItem"
                      class="text-[9px] font-black uppercase text-rose-500 hover:underline flex items-center gap-1">
                      <Plus class="w-3.5 h-3.5" /> Ajouter Ligne
                    </button>
                  </div>
                  <div class="overflow-x-auto rounded-2xl border border-slate-100 dark:border-slate-800">
                    <table class="w-full text-left">
                      <thead>
                        <tr class="text-[9px] font-black uppercase text-slate-400 tracking-widest bg-slate-50 dark:bg-slate-800/50">
                          <th class="px-4 py-3">Description</th>
                          <th class="px-4 py-3 w-20">Qté</th>
                          <th class="px-4 py-3 w-24">P.U ($)</th>
                          <th class="px-4 py-3 w-24 text-right">Total</th>
                          <th class="px-4 py-3 w-10"></th>
                        </tr>
                      </thead>
                      <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                        <tr v-for="(item, idx) in invoiceForm.items" :key="idx">
                          <td class="px-2 py-2">
                            <input v-model="item.name" placeholder="DÉSIGNATION"
                              class="w-full px-3 py-2 bg-transparent border border-transparent hover:border-slate-200 focus:border-rose-500 rounded-lg text-[10px] font-black uppercase outline-none" />
                          </td>
                          <td class="px-2 py-2">
                            <input v-model.number="item.qty" type="number" min="1"
                              class="w-full px-3 py-2 bg-transparent border border-transparent hover:border-slate-200 focus:border-rose-500 rounded-lg text-[10px] font-black text-center outline-none" />
                          </td>
                          <td class="px-2 py-2">
                            <input v-model.number="item.price" type="number" min="0" step="0.01"
                              class="w-full px-3 py-2 bg-transparent border border-transparent hover:border-slate-200 focus:border-rose-500 rounded-lg text-[10px] font-black text-right outline-none text-rose-600" />
                          </td>
                          <td class="px-2 py-2 text-right">
                            <span class="text-[10px] font-black text-rose-600 px-2">{{ ((item.price || 0) * (item.qty || 0)).toLocaleString() }}$</span>
                          </td>
                          <td class="px-2 py-2 text-center">
                            <button @click="invoiceForm.items.splice(idx, 1)" class="p-1.5 text-slate-300 hover:text-red-500 rounded-lg">
                              <Trash2 class="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div class="mb-6">
                  <h4 class="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3">Documents de Référence</h4>
                  <div class="flex flex-wrap gap-2 mb-3">
                    <span v-for="(ref, idx) in invoiceForm.linkedDocs" :key="idx"
                      class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500/10 text-rose-500 text-[9px] font-black uppercase">
                      {{ ref }}
                      <button @click="invoiceForm.linkedDocs.splice(idx, 1)" class="hover:text-red-500"><X class="w-3 h-3" /></button>
                    </span>
                  </div>
                  <div class="flex items-center gap-2">
                    <input v-model="newLinkedDoc" @keydown.enter.prevent="addLinkedDoc('invoiceForm')" type="text" placeholder="Ex: CMD-2026-001"
                      class="flex-1 max-w-xs px-4 py-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl text-[9px] font-black uppercase outline-none" />
                    <button @click="addLinkedDoc('invoiceForm')" class="p-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-rose-500 rounded-xl">
                      <Plus class="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div class="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div>
                    <p class="text-[8px] font-black text-slate-400 uppercase tracking-widest">Total Facture</p>
                    <p class="text-2xl font-black text-rose-600">{{ invoiceTotal.toLocaleString() }}$</p>
                  </div>
                  <button @click="generateInvoice" :disabled="invoiceForm.items.length === 0"
                    class="px-8 py-4 bg-rose-500 text-white rounded-xl text-[9px] font-black uppercase tracking-widest shadow-lg hover:bg-rose-600 transition-all disabled:opacity-20 flex items-center gap-2">
                    <FileBadge class="w-4 h-4" /> Générer Facture
                  </button>
                </div>
              </div>

              <!-- List of Invoices -->
              <div class="bg-white dark:bg-slate-900 rounded-xl p-8 shadow-xl border border-slate-100 dark:border-slate-800">
                <h3 class="text-sm font-black uppercase tracking-tighter mb-6 flex items-center gap-3">
                  <Archive class="w-4 h-4 text-rose-500" /> Factures
                  <span class="text-[9px] font-black text-slate-400">({{ clientInvoices.length }})</span>
                </h3>
                <div v-if="clientInvoices.length === 0" class="py-12 text-center border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-2xl">
                  <Inbox class="w-10 h-10 text-slate-200 mx-auto mb-3" />
                  <p class="text-[9px] font-black text-slate-300 uppercase tracking-widest">Aucune facture</p>
                </div>
                <div v-else class="overflow-x-auto">
                  <table class="w-full text-left border-separate border-spacing-y-3">
                    <thead>
                      <tr class="text-[9px] font-black uppercase text-slate-400 tracking-widest">
                        <th class="px-4 py-2">N° Facture</th>
                        <th class="px-4 py-2">Date</th>
                        <th class="px-4 py-2 text-right">Montant</th>
                        <th class="px-4 py-2 text-center">Statut</th>
                        <th class="px-4 py-2 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="inv in clientInvoices" :key="inv.id"
                        class="bg-slate-50/50 dark:bg-slate-800/40 hover:bg-white dark:hover:bg-slate-800 transition-all rounded-2xl">
                        <td class="px-4 py-4 rounded-l-2xl border-y border-l border-slate-100 dark:border-slate-700">
                          <p class="text-[10px] font-black text-rose-600">{{ inv.number }}</p>
                        </td>
                        <td class="px-4 py-4 border-y border-slate-100 dark:border-slate-700 text-[9px] font-bold text-slate-400">{{ inv.date }}</td>
                        <td class="px-4 py-4 border-y border-slate-100 dark:border-slate-700 text-right text-xs font-black">{{ (inv.total || 0).toLocaleString() }}$</td>
                        <td class="px-4 py-4 border-y border-slate-100 dark:border-slate-700 text-center">
                          <span :class="inv.status === 'paid' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'"
                            class="px-2 py-0.5 rounded text-[7px] font-black uppercase tracking-widest">{{ inv.status }}</span>
                        </td>
                        <td class="px-4 py-4 rounded-r-2xl border-y border-r border-slate-100 dark:border-slate-700 text-right">
                          <button @click="previewDoc('facture_client', inv)"
                            class="p-2 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 text-slate-400 hover:text-rose-500 transition-all">
                            <Eye class="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <!-- ============================================================ -->
            <!-- TAB 5: ARCHIVES -->
            <!-- ============================================================ -->
            <div v-if="activeTab === 'archives'" class="space-y-6 animate-in fade-in duration-300">
              <div class="bg-white dark:bg-slate-900 rounded-xl p-8 shadow-xl border border-slate-100 dark:border-slate-800">
                <div class="flex items-center gap-4 mb-8">
                  <div class="w-12 h-12 bg-slate-500/10 rounded-2xl flex items-center justify-center">
                    <FolderArchive class="w-6 h-6 text-slate-500" />
                  </div>
                  <div>
                    <h2 class="text-lg font-black uppercase tracking-tighter">Archives</h2>
                    <p class="text-[8px] font-black text-slate-400 uppercase tracking-widest mt-1">Tous les documents liés à ce client</p>
                  </div>
                </div>

                <div class="space-y-4">
                  <div v-for="dossier in clientDossiers" :key="dossier.name"
                    class="p-5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-700">
                    <div class="flex items-center justify-between mb-4">
                      <div class="flex items-center gap-3">
                        <Folder class="w-5 h-5 text-[#f67043]" />
                        <h4 class="text-xs font-black uppercase">{{ dossier.name }}</h4>
                      </div>
                      <span class="text-[9px] font-bold text-slate-400">{{ dossier.docs.length }} document(s)</span>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                      <div v-for="doc in dossier.docs" :key="doc.id"
                        class="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center justify-between group hover:border-[#3F5EB5]/20 transition-all">
                        <div class="min-w-0 flex-1">
                          <p class="text-[9px] font-black uppercase truncate">{{ doc.reference }}</p>
                          <p class="text-[7px] font-bold text-slate-400 mt-0.5">{{ doc.type }} • {{ doc.date }}</p>
                        </div>
                        <button @click="previewDoc(doc.templateId || doc.type, doc)"
                          class="p-1.5 text-slate-300 hover:text-[#3F5EB5] opacity-0 group-hover:opacity-100 transition-all shrink-0">
                          <Eye class="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                  <div v-if="clientDossiers.length === 0" class="py-12 text-center">
                    <FolderSearch class="w-10 h-10 text-slate-200 mx-auto mb-3" />
                    <p class="text-[9px] font-black text-slate-300 uppercase tracking-widest">Aucun document archivé pour ce client</p>
                  </div>
                </div>
              </div>
            </div>

          </template>
        </main>
      </div>

      <!-- ===== DynamicDocModal ===== -->
      <DynamicDocModal v-model:isOpen="docModalOpen" :templateId="docTemplateId" :existingData="docExistingData" @submit="onDocSubmit" />

      <!-- ===== DynamicDocPreview ===== -->
      <DynamicDocPreview v-model:isOpen="previewOpen" :templateId="previewTemplateId" :documentData="previewData" />

      <!-- ===== Create Client Modal ===== -->
      <Modal v-if="showCreateClient" @close="showCreateClient = false">
        <template #body>
          <div class="w-full max-w-xl bg-white dark:bg-slate-900 rounded-xl p-10 shadow-3xl text-left">
            <h3 class="text-2xl font-black uppercase tracking-tighter mb-8">Nouveau Client</h3>
            <div class="space-y-6">
              <input v-model="newClient.name" type="text" placeholder="NOM..."
                class="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 rounded-2xl text-[10px] font-black uppercase outline-none" />
              <input v-model="newClient.city" type="text" placeholder="VILLE..."
                class="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 rounded-2xl text-[10px] font-black uppercase outline-none" />
              <div>
                <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest mb-2 block">Type</label>
                <select v-model="newClient.type"
                  class="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 rounded-2xl text-[10px] font-black uppercase outline-none">
                  <option value="Entreprise">Entreprise</option>
                  <option value="Particulier">Particulier</option>
                  <option value="PME">PME</option>
                </select>
              </div>
              <button @click="saveNewClient"
                class="w-full py-5 bg-[#3F5EB5] text-white rounded-2xl text-[10px] font-black uppercase shadow-xl hover:bg-[#f67043] transition-all">
                Enregistrer
              </button>
            </div>
          </div>
        </template>
      </Modal>

    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import Modal from '@/components/profile/Modal.vue'
import DynamicDocModal from '@/components/logistics/DynamicDocModal.vue'
import DynamicDocPreview from '@/components/logistics/DynamicDocPreview.vue'
import { useDocumentsStore } from '@/composables/useDocumentsStore'
import { useDocumentTemplates } from '@/composables/useDocumentTemplates'
import {
  Users, User, Building2, Search, Check, Plus, X, Trash2, Eye,
  FileSearch, FileSignature, FileText, FileBadge, ShoppingCart,
  FolderArchive, Folder, FolderSearch, Archive, Inbox, PackageSearch,
  UserPlus, ArrowRight
} from 'lucide-vue-next'

// =============================================================
// TYPES
// =============================================================
interface Client {
  id: string
  name: string
  city: string
  type: string
}

/* eslint-disable-next-line @typescript-eslint/no-explicit-any */
type DocData = Record<string, any>

interface PriceRequest {
  id: string
  date: string
  clientId: string
  products: { name: string; qty: number; unit: string; details: string }[]
  deliveryInfo: { key: string; value: string }[]
  linkedDocs: string[]
  status: 'draft' | 'converted'
  templateId?: string
}

interface Proforma {
  id: string
  number: string
  date: string
  clientId: string
  sourcePriceRequestId?: string
  items: { name: string; qty: number; price: number }[]
  total: number
  deliveryInfo: { key: string; value: string }[]
  linkedDocs: string[]
  validite: string
  modePaiement: string
  stylePaiement: string
  delaisPaiement: string
  modeCredit: string
  status: 'pending' | 'converted'
  templateId?: string
}

interface Order {
  id: string
  number: string
  date: string
  clientId: string
  sourceProformaId?: string
  items: { name: string; qty: number; price: number; details: string; total: number }[]
  total: number
  linkedDocs: string[]
  status: 'confirmed' | 'delivered' | 'invoiced'
  templateId?: string
}

interface Invoice {
  id: string
  number: string
  date: string
  clientId: string
  sourceOrderId?: string
  items: { name: string; qty: number; price: number; total: number }[]
  total: number
  linkedDocs: string[]
  status: 'unpaid' | 'paid'
  templateId?: string
}

// =============================================================
// STORES
// =============================================================
const docStore = useDocumentsStore()
const { saveDocument } = docStore
const { addTemplate, getTemplateById } = useDocumentTemplates()

// =============================================================
// REGISTER DOCUMENT TEMPLATES
// =============================================================
onMounted(() => {
  if (!getTemplateById('demande_prix')) {
    addTemplate({
      id: 'demande_prix',
      name: 'Demande de Prix',
      category: 'sortie',
      fields: [
        { name: 'client', label: 'Client', type: 'text', required: true },
        { name: 'date_demande', label: 'Date de la Demande', type: 'date', required: true },
        { name: 'reference_externe', label: 'Référence Client', type: 'text' },
        {
          name: 'articles',
          label: 'Produits Demandés',
          type: 'table',
          columns: [
            { name: 'reference', label: 'Référence', type: 'text', required: true },
            { name: 'description', label: 'Description', type: 'text', required: true },
            { name: 'quantite', label: 'Quantité', type: 'number', required: true },
            { name: 'unite', label: 'Unité', type: 'text' },
            { name: 'details', label: 'Détails', type: 'text' }
          ]
        },
        {
          name: 'infos_livraison',
          label: 'Infos Livraison',
          type: 'table',
          columns: [
            { name: 'cle', label: 'Clé', type: 'text' },
            { name: 'valeur', label: 'Valeur', type: 'text' }
          ]
        },
        { name: 'validite', label: 'Validité de l\'offre', type: 'text' }
      ]
    })
  }

  if (!getTemplateById('proforma')) {
    addTemplate({
      id: 'proforma',
      name: 'Facture Proforma',
      category: 'sortie',
      fields: [
        { name: 'client', label: 'Client', type: 'text', required: true },
        { name: 'date_emission', label: "Date d'émission", type: 'date', required: true },
        { name: 'reference_externe', label: 'Référence Client', type: 'text' },
        {
          name: 'articles',
          label: 'Articles',
          type: 'table',
          columns: [
            { name: 'reference', label: 'Réf.', type: 'text', required: true },
            { name: 'description', label: 'Description', type: 'text', required: true },
            { name: 'quantite', label: 'Qté', type: 'number', required: true },
            { name: 'prix_unitaire', label: 'P.U ($)', type: 'number', required: true },
            { name: 'total', label: 'Total ($)', type: 'number' }
          ]
        },
        { name: 'montant_total', label: 'Montant Total HT', type: 'number' },
        { name: 'validite', label: 'Validité', type: 'text' },
        { name: 'incoterm', label: 'Incoterm', type: 'text' },
        { name: 'delai_livraison', label: 'Délai de Livraison', type: 'text' },
        {
          name: 'mode_paiement', label: 'Mode de Paiement', type: 'select', options: [
            { label: 'Espèces (Cash)', value: 'Cash' },
            { label: 'Mobile Money', value: 'Mobile Money' },
            { label: 'Virement Bancaire', value: 'Virement Bancaire' },
            { label: 'Carte Bancaire', value: 'Carte Bancaire' },
            { label: 'Chèque', value: 'Chèque' },
            { label: 'Troc / Compensation', value: 'Troc' }
          ]
        },
        {
          name: 'style_paiement', label: 'Style de Paiement', type: 'select', options: [
            { label: 'Avant Livraison', value: 'Avant Livraison' },
            { label: 'Après Livraison', value: 'Après Livraison' }
          ]
        },
        { name: 'delais_paiement', label: 'Délais de Paiement', type: 'text' },
        {
          name: 'mode_credit', label: 'Mode Crédit', type: 'select', options: [
            { label: 'Total', value: 'Total' },
            { label: 'Partielle', value: 'Partielle' }
          ]
        }
      ]
    })
  }

  if (!getTemplateById('bon_commande_client')) {
    addTemplate({
      id: 'bon_commande_client',
      name: 'Bon de Commande Client',
      category: 'sortie',
      fields: [
        { name: 'client', label: 'Client', type: 'text', required: true },
        { name: 'date_commande', label: 'Date de Commande', type: 'date', required: true },
        { name: 'reference_externe', label: 'Réf. Bon de Commande Client', type: 'text' },
        {
          name: 'articles',
          label: 'Articles Commandés',
          type: 'table',
          columns: [
            { name: 'reference', label: 'Réf.', type: 'text', required: true },
            { name: 'description', label: 'Description', type: 'text', required: true },
            { name: 'quantite', label: 'Qté', type: 'number', required: true },
            { name: 'prix_unitaire', label: 'P.U ($)', type: 'number', required: true },
            { name: 'total', label: 'Total ($)', type: 'number' },
            { name: 'details', label: 'Détails', type: 'text' }
          ]
        },
        { name: 'montant_total', label: 'Montant Total', type: 'number' }
      ]
    })
  }

  if (!getTemplateById('facture_client')) {
    addTemplate({
      id: 'facture_client',
      name: 'Facture Client',
      category: 'sortie',
      fields: [
        { name: 'client', label: 'Client', type: 'text', required: true },
        { name: 'date_facture', label: 'Date de Facture', type: 'date', required: true },
        { name: 'reference_externe', label: 'Réf. Commande Client', type: 'text' },
        {
          name: 'articles',
          label: 'Lignes de Facture',
          type: 'table',
          columns: [
            { name: 'reference', label: 'Réf.', type: 'text' },
            { name: 'description', label: 'Description', type: 'text', required: true },
            { name: 'quantite', label: 'Qté', type: 'number', required: true },
            { name: 'prix_unitaire', label: 'P.U ($)', type: 'number', required: true },
            { name: 'total', label: 'Total ($)', type: 'number' }
          ]
        },
        { name: 'montant_total', label: 'Montant Total', type: 'number', required: true },
        { name: 'conditions_paiement', label: 'Conditions de Paiement', type: 'text' },
        { name: 'mode_paiement', label: 'Mode de Paiement', type: 'text' }
      ]
    })
  }
})

// =============================================================
// STATE
// =============================================================
const tabs = [
  { id: 'price_request', label: 'Demande de Prix', icon: FileSearch },
  { id: 'proforma', label: 'Proforma', icon: FileSignature },
  { id: 'order', label: 'Commande', icon: ShoppingCart },
  { id: 'invoice', label: 'Facture', icon: FileBadge },
  { id: 'archives', label: 'Archives', icon: FolderArchive }
]

const activeTab = ref('price_request')
const clientSearch = ref('')
const showCreateClient = ref(false)
const newLinkedDoc = ref('')

// ---- Document Modal State ----
const docModalOpen = ref(false)
const docTemplateId = ref('')
const docExistingData = ref<DocData | null>(null)

// ---- Preview State ----
const previewOpen = ref(false)
const previewTemplateId = ref('')
const previewData = ref<DocData | null>(null)

// =============================================================
// DATA
// =============================================================
const mockClients = ref<Client[]>([
  { id: 'CLI-001', name: 'Global Tech Solutions', city: 'Goma, RDC', type: 'Entreprise' },
  { id: 'CLI-002', name: 'Jean-Pierre Amisi', city: 'Bukavu, Sud-Kivu', type: 'Particulier' },
  { id: 'CLI-003', name: 'Hôtel Résidence', city: 'Kinshasa, RDC', type: 'Entreprise' },
  { id: 'CLI-004', name: 'Boutique Horizon', city: 'Lubumbashi, Katanga', type: 'PME' },
  { id: 'CLI-005', name: 'Pharmacie du Centre', city: 'Bukavu, RDC', type: 'Entreprise' }
])

const selectedClient = ref<Client | null>(null)

const priceRequests = ref<PriceRequest[]>([])
const proformas = ref<Proforma[]>([])
const orders = ref<Order[]>([])
const invoices = ref<Invoice[]>([])

// ---- Forms ----
const priceRequestForm = reactive({
  products: [] as { name: string; qty: number; unit: string; details: string }[],
  deliveryInfo: [] as { key: string; value: string }[],
  linkedDocs: [] as string[]
})

const proformaForm = reactive({
  sourcePriceRequestId: '',
  items: [] as { name: string; qty: number; price: number }[],
  deliveryInfo: [] as { key: string; value: string }[],
  linkedDocs: [] as string[],
  validite: '30 Jours',
  modePaiement: '',
  stylePaiement: '',
  delaisPaiement: '',
  modeCredit: ''
})

const orderForm = reactive({
  sourceProformaId: '',
  items: [] as { name: string; qty: number; price: number; details: string; total: number }[],
  linkedDocs: [] as string[]
})

const invoiceForm = reactive({
  sourceOrderId: '',
  items: [] as { name: string; qty: number; price: number; total: number }[],
  linkedDocs: [] as string[]
})

const newClient = reactive({ name: '', city: '', type: 'Entreprise' })

// =============================================================
// COMPUTED
// =============================================================
const filteredClients = computed(() =>
  mockClients.value.filter(c => c.name.toLowerCase().includes(clientSearch.value.toLowerCase()))
)

const clientPriceRequests = computed(() =>
  priceRequests.value.filter(r => r.clientId === selectedClient.value?.id)
)
const clientProformas = computed(() =>
  proformas.value.filter(p => p.clientId === selectedClient.value?.id)
)
const clientOrders = computed(() =>
  orders.value.filter(o => o.clientId === selectedClient.value?.id)
)
const clientInvoices = computed(() =>
  invoices.value.filter(i => i.clientId === selectedClient.value?.id)
)

const unconvertedPriceRequests = computed(() =>
  priceRequests.value.filter(r => r.clientId === selectedClient.value?.id && r.status !== 'converted')
)
const unconvertedProformas = computed(() =>
  proformas.value.filter(p => p.clientId === selectedClient.value?.id && p.status !== 'converted')
)
const uninvoicedOrders = computed(() =>
  orders.value.filter(o => o.clientId === selectedClient.value?.id && o.status !== 'invoiced')
)

const proformaTotal = computed(() =>
  proformaForm.items.reduce((sum, i) => sum + ((i.price || 0) * (i.qty || 0)), 0)
)
const orderTotal = computed(() =>
  orderForm.items.reduce((sum, i) => sum + ((i.price || 0) * (i.qty || 0)), 0)
)
const invoiceTotal = computed(() =>
  invoiceForm.items.reduce((sum, i) => sum + ((i.price || 0) * (i.qty || 0)), 0)
)

// Archives: regroup all docs for the client from the doc store
const clientDossiers = computed(() => {
  const docs = docStore.allDocuments.value.filter(d => {
    const raw = d.rawData
    return raw?.client === selectedClient.value?.name ||
      raw?.destinataire === selectedClient.value?.name ||
      raw?.consignee === selectedClient.value?.name
  })
  const grouped: Record<string, { name: string; docs: typeof docs }> = {}
  for (const doc of docs) {
    const dossier = doc.rawData?.dossier || 'Sans dossier'
    if (!grouped[dossier]) grouped[dossier] = { name: dossier, docs: [] }
    grouped[dossier].docs.push(doc)
  }
  return Object.values(grouped)
})

// =============================================================
// METHODS
// =============================================================
const selectClient = (client: Client) => {
  selectedClient.value = client
}

const saveNewClient = () => {
  const c: Client = {
    id: `CLI-${Date.now().toString().slice(-3)}`,
    name: newClient.name,
    city: newClient.city,
    type: newClient.type
  }
  mockClients.value.unshift(c)
  selectedClient.value = c
  showCreateClient.value = false
  newClient.name = ''
  newClient.city = ''
  newClient.type = 'Entreprise'
}

// ---- Linked Docs Helper ----
const addLinkedDoc = (form: string) => {
  const val = newLinkedDoc.value.trim()
  if (!val) return
  const target =
    form === 'priceRequestForm' ? priceRequestForm :
    form === 'proformaForm' ? proformaForm :
    form === 'orderForm' ? orderForm :
    form === 'invoiceForm' ? invoiceForm : null
  if (target && !target.linkedDocs.includes(val)) {
    target.linkedDocs.push(val)
  }
  newLinkedDoc.value = ''
}

// ---- Demande de Prix ----
const addPriceRequestProduct = () => {
  priceRequestForm.products.push({ name: '', qty: 1, unit: 'U', details: '' })
}

const removePriceRequestProduct = (idx: number) => {
  priceRequestForm.products.splice(idx, 1)
}

const addDeliveryInfo = () => {
  priceRequestForm.deliveryInfo.push({ key: '', value: '' })
}

const resetPriceRequestForm = () => {
  priceRequestForm.products = []
  priceRequestForm.deliveryInfo = []
  priceRequestForm.linkedDocs = []
}

const generatePriceRequest = () => {
  const id = `DP-${Date.now().toString().slice(-4)}`
  const pr: PriceRequest = {
    id,
    date: new Date().toLocaleDateString('fr-FR'),
    clientId: selectedClient.value!.id,
    products: JSON.parse(JSON.stringify(priceRequestForm.products)),
    deliveryInfo: JSON.parse(JSON.stringify(priceRequestForm.deliveryInfo)),
    linkedDocs: [...priceRequestForm.linkedDocs],
    status: 'draft',
    templateId: 'demande_prix'
  }
  priceRequests.value.unshift(pr)

  // Open DynamicDocModal with pre-filled data
  docTemplateId.value = 'demande_prix'
  docExistingData.value = {
    rawData: {
      client: selectedClient.value!.name,
      date_demande: new Date().toISOString().split('T')[0],
      articles: pr.products.map((p, i) => ({
        reference: `ART-${i + 1}`,
        description: p.name,
        quantite: p.qty,
        unite: p.unit,
        details: p.details
      })),
      infos_livraison: pr.deliveryInfo.map(d => ({ cle: d.key, valeur: d.value })),
      validite: '30 Jours',
      linked_docs: pr.linkedDocs,
      reference: id
    }
  }
  docModalOpen.value = true

  resetPriceRequestForm()
}

const convertToProforma = (req: PriceRequest) => {
  activeTab.value = 'proforma'
  proformaForm.sourcePriceRequestId = req.id
  proformaForm.items = req.products.map(p => ({
    name: p.name,
    qty: p.qty,
    price: 0
  }))
  proformaForm.deliveryInfo = JSON.parse(JSON.stringify(req.deliveryInfo))
  req.status = 'converted'
}

// ---- Proforma ----
const addProformaItem = () => {
  proformaForm.items.push({ name: '', qty: 1, price: 0 })
}

const generateProforma = () => {
  const total = proformaTotal.value
  const pf: Proforma = {
    id: `PF-${Date.now().toString().slice(-4)}`,
    number: `PF/2026/${Math.floor(Math.random() * 1000)}`,
    date: new Date().toLocaleDateString('fr-FR'),
    clientId: selectedClient.value!.id,
    sourcePriceRequestId: proformaForm.sourcePriceRequestId || undefined,
    items: JSON.parse(JSON.stringify(proformaForm.items)),
    total,
    deliveryInfo: JSON.parse(JSON.stringify(proformaForm.deliveryInfo)),
    linkedDocs: [...proformaForm.linkedDocs],
    validite: proformaForm.validite,
    modePaiement: proformaForm.modePaiement,
    stylePaiement: proformaForm.stylePaiement,
    delaisPaiement: proformaForm.delaisPaiement,
    modeCredit: proformaForm.modeCredit,
    status: 'pending',
    templateId: 'proforma'
  }
  proformas.value.unshift(pf)

  // Open DynamicDocModal
  docTemplateId.value = 'proforma'
  docExistingData.value = {
    rawData: {
      client: selectedClient.value!.name,
      date_emission: new Date().toISOString().split('T')[0],
      articles: pf.items.map((i, idx) => ({
        reference: `LIG-${idx + 1}`,
        description: i.name,
        quantite: i.qty,
        prix_unitaire: i.price,
        total: i.price * i.qty
      })),
      montant_total: total,
      validite: pf.validite,
      incoterm: pf.deliveryInfo.find(d => d.key.toUpperCase() === 'INCOTERM')?.value || '',
      delai_livraison: pf.deliveryInfo.find(d => d.key.toUpperCase().includes('DELAI'))?.value || '',
      mode_paiement: pf.modePaiement,
      style_paiement: pf.stylePaiement,
      delais_paiement: pf.delaisPaiement,
      mode_credit: pf.modeCredit,
      linked_docs: pf.linkedDocs,
      reference: pf.number
    }
  }
  docModalOpen.value = true

  // Reset form
  proformaForm.sourcePriceRequestId = ''
  proformaForm.items = []
  proformaForm.deliveryInfo = []
  proformaForm.linkedDocs = []
  proformaForm.modePaiement = ''
  proformaForm.stylePaiement = ''
  proformaForm.delaisPaiement = ''
  proformaForm.modeCredit = ''
}

const convertProformaToOrder = (pf: Proforma) => {
  activeTab.value = 'order'
  orderForm.sourceProformaId = pf.id
  orderForm.items = pf.items.map(i => ({
    name: i.name,
    qty: i.qty,
    price: i.price,
    details: '',
    total: i.price * i.qty
  }))
  pf.status = 'converted'
}

// ---- Order ----
const addOrderItem = () => {
  orderForm.items.push({ name: '', qty: 1, price: 0, details: '', total: 0 })
}

const generateOrder = () => {
  const total = orderTotal.value
  const order: Order = {
    id: `CMD-${Date.now().toString().slice(-4)}`,
    number: `BC/2026/${Math.floor(Math.random() * 900 + 100)}`,
    date: new Date().toLocaleDateString('fr-FR'),
    clientId: selectedClient.value!.id,
    sourceProformaId: orderForm.sourceProformaId || undefined,
    items: orderForm.items.map(i => ({
      ...i,
      total: (i.price || 0) * (i.qty || 0)
    })),
    total,
    linkedDocs: [...orderForm.linkedDocs],
    status: 'confirmed',
    templateId: 'bon_commande_client'
  }
  orders.value.unshift(order)

  // Open DynamicDocModal
  docTemplateId.value = 'bon_commande_client'
  docExistingData.value = {
    rawData: {
      client: selectedClient.value!.name,
      date_commande: new Date().toISOString().split('T')[0],
      articles: order.items.map((i, idx) => ({
        reference: `LIG-${idx + 1}`,
        description: i.name,
        quantite: i.qty,
        prix_unitaire: i.price,
        total: i.total,
        details: i.details
      })),
      montant_total: total,
      linked_docs: order.linkedDocs,
      reference: order.number
    }
  }
  docModalOpen.value = true

  // Reset
  orderForm.sourceProformaId = ''
  orderForm.items = []
  orderForm.linkedDocs = []
}

const previewOrderDoc = (order: Order) => {
  previewDoc('bon_commande_client', order)
}

const convertOrderToInvoice = (order: Order) => {
  activeTab.value = 'invoice'
  invoiceForm.sourceOrderId = order.id
  invoiceForm.items = order.items.map(i => ({
    name: i.name,
    qty: i.qty,
    price: i.price,
    total: i.total
  }))
  order.status = 'invoiced'
}

// ---- Invoice ----
const addInvoiceItem = () => {
  invoiceForm.items.push({ name: '', qty: 1, price: 0, total: 0 })
}

const generateInvoice = () => {
  const total = invoiceTotal.value
  const inv: Invoice = {
    id: `FAC-${Date.now().toString().slice(-4)}`,
    number: `FAC/2026/${Math.floor(Math.random() * 1000)}`,
    date: new Date().toLocaleDateString('fr-FR'),
    clientId: selectedClient.value!.id,
    sourceOrderId: invoiceForm.sourceOrderId || undefined,
    items: invoiceForm.items.map(i => ({
      ...i,
      total: (i.price || 0) * (i.qty || 0)
    })),
    total,
    linkedDocs: [...invoiceForm.linkedDocs],
    status: 'unpaid',
    templateId: 'facture_client'
  }
  invoices.value.unshift(inv)

  // Open DynamicDocModal
  docTemplateId.value = 'facture_client'
  docExistingData.value = {
    rawData: {
      client: selectedClient.value!.name,
      date_facture: new Date().toISOString().split('T')[0],
      articles: inv.items.map((i, idx) => ({
        reference: `LIG-${idx + 1}`,
        description: i.name,
        quantite: i.qty,
        prix_unitaire: i.price,
        total: i.total
      })),
      montant_total: total,
      conditions_paiement: 'Net 30 jours',
      mode_paiement: 'Virement bancaire',
      linked_docs: inv.linkedDocs,
      reference: inv.number
    }
  }
  docModalOpen.value = true

  // Reset
  invoiceForm.sourceOrderId = ''
  invoiceForm.items = []
  invoiceForm.linkedDocs = []
}

// ---- Document Modal / Preview ----
/* eslint-disable-next-line @typescript-eslint/no-explicit-any */
const onDocSubmit = (payload: Record<string, any>) => {
  const prefixMap: Record<string, string> = {
    demande_prix: 'DP',
    proforma: 'PF',
    bon_commande_client: 'BC',
    facture_client: 'FAC'
  }
  const prefix = prefixMap[payload.templateId] || 'DOC'
  const year = new Date().getFullYear()
  const random = Math.floor(Math.random() * 9000 + 1000)

  saveDocument({
    id: payload.id || undefined,
    templateId: payload.templateId,
    category: 'sortie',
    reference: `${prefix}-${year}-${random}`,
    data: payload.data
  })
}

const previewDoc = (templateId: string, data: DocData) => {
  previewTemplateId.value = templateId
  previewData.value = data
  previewOpen.value = true
}
</script>
