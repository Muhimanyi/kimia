<template>
   <AdminLayout>
      <div class="h-screen w-full bg-slate-50 dark:bg-slate-950 flex flex-col overflow-hidden font-inter transition-colors duration-500">
         <!-- Premium Header -->
         <header class="h-32 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-b border-white dark:border-slate-800 flex items-center justify-between px-8 shrink-0 z-20 shadow-xl relative">
            <div class="absolute inset-0 bg-gradient-to-r from-amani-primary/5 to-transparent pointer-events-none"></div>
            <div class="flex items-center gap-6 relative z-10">
               <div class="w-16 h-16 bg-amani-primary rounded-xl flex items-center justify-center shadow-2xl shadow-amani-primary/20 transform rotate-3">
                  <Package class="w-8 h-8 text-white" />
               </div>
               <div>
                  <h1 class="text-3xl font-black font-poppins uppercase tracking-tighter leading-none text-amani-primary dark:text-white">
                     Produits, <span class="text-amani-accent">Prix</span> & Coûts
                  </h1>
                  <p class="text-[10px] text-slate-400 uppercase font-black tracking-[0.3em] mt-2 flex items-center gap-2">
                     <span class="w-2 h-2 bg-amani-accent rounded-full animate-pulse"></span>
                     Gestion des Offres, Tarifs & Analyse des Coûts
                  </p>
               </div>
            </div>
            <!-- Tabs -->
            <nav class="flex items-center space-x-3 bg-slate-100/50 dark:bg-slate-800/50 backdrop-blur-md p-1.5 rounded-xl shadow-inner border border-white/20 dark:border-slate-700 relative z-10 font-poppins">
               <button v-for="tab in tabs" :key="tab.key" @click="activeTab = tab.key"
                  :class="activeTab === tab.key ? 'bg-white dark:bg-amani-primary text-amani-primary dark:text-white shadow-xl scale-105' : 'text-slate-500 hover:text-amani-primary dark:hover:text-slate-300'"
                  class="px-8 py-3.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-3">
                  <component :is="tab.icon" class="w-4 h-4" />
                  {{ tab.label }}
               </button>
            </nav>
         </header>

         <!-- Main Surface -->
         <main class="flex-1 overflow-y-auto custom-scrollbar relative">
            <div class="absolute top-0 right-0 w-1/3 h-1/3 bg-amani-primary/5 blur-[120px] rounded-xl pointer-events-none"></div>
            <div class="absolute bottom-0 left-0 w-1/4 h-1/4 bg-amani-accent/5 blur-[100px] rounded-xl pointer-events-none"></div>
            <div class="p-8">
               <div class="max-w-[1600px] mx-auto space-y-8 pb-20">

                  <!-- ======================= TAB 1: DISPONIBILITE ======================= -->
                  <div v-if="activeTab === 'disponibilite'" class="animate-in fade-in slide-in-from-bottom-8 duration-700">
                     <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        <!-- Table -->
                        <div class="lg:col-span-8 space-y-6">
                           <ComponentCard title="Liste des Disponibilités">
                              <div class="overflow-x-auto">
                                 <table class="w-full text-left">
                                    <thead>
                                       <tr class="border-b border-slate-100 dark:border-slate-800">
                                          <th class="px-6 py-4 text-[9px] font-black uppercase text-slate-400 tracking-widest">Entreprise</th>
                                          <th class="px-6 py-4 text-[9px] font-black uppercase text-slate-400 tracking-widest">Domaine</th>
                                          <th class="px-6 py-4 text-[9px] font-black uppercase text-slate-400 tracking-widest">Produit / Service</th>
                                          <th class="px-6 py-4 text-[9px] font-black uppercase text-slate-400 tracking-widest text-right">Quantité</th>
                                          <th class="px-6 py-4 w-20"></th>
                                       </tr>
                                    </thead>
                                    <tbody>
                                       <tr v-for="d in store.disponibilites.value" :key="d.id"
                                          class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-all">
                                          <td class="px-6 py-5">
                                             <span class="text-[11px] font-black text-slate-800 dark:text-white uppercase">{{ getEntrepriseName(d.entrepriseId) }}</span>
                                          </td>
                                          <td class="px-6 py-5">
                                             <span class="text-[10px] font-bold text-slate-500">{{ getDomaineName(d.domaineId) || '—' }}</span>
                                          </td>
                                          <td class="px-6 py-5">
                                             <span class="text-[10px] font-bold text-slate-500">{{ getProduitName(d.produitId) || '—' }}</span>
                                          </td>
                                          <td class="px-6 py-5 text-right">
                                             <span class="text-sm font-black text-amani-primary">{{ d.quantite.toLocaleString() }}</span>
                                          </td>
                                          <td class="px-6 py-5 text-right">
                                             <button @click="removeDispo(d.id)"
                                                class="p-2 bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-xl transition-all opacity-0 group-hover:opacity-100">
                                                <Trash2 class="w-3.5 h-3.5" />
                                             </button>
                                          </td>
                                       </tr>
                                       <tr v-if="store.disponibilites.value.length === 0">
                                          <td colspan="5" class="px-6 py-16 text-center">
                                             <Package class="w-16 h-16 text-slate-200 dark:text-slate-700 mx-auto mb-4" />
                                             <p class="text-[10px] font-black text-slate-300 dark:text-slate-600 uppercase tracking-[0.3em]">Aucune disponibilité enregistrée</p>
                                          </td>
                                       </tr>
                                    </tbody>
                                 </table>
                              </div>
                           </ComponentCard>
                        </div>

                        <!-- Add Form -->
                        <div class="lg:col-span-4 space-y-6">
                           <ComponentCard title="Ajouter une Disponibilité">
                              <div class="space-y-4">
                                 <div>
                                    <label class="text-[9px] font-black uppercase text-slate-400 tracking-widest block mb-2">Entreprise *</label>
                                    <select v-model="dispoForm.entrepriseId"
                                       class="w-full h-12 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 text-[11px] font-bold outline-none focus:ring-2 focus:ring-amani-primary/20 transition-all">
                                       <option value="">Sélectionner...</option>
                                       <option v-for="e in entreprises" :key="e.id" :value="e.id">{{ e.nom }}</option>
                                    </select>
                                 </div>
                                 <div>
                                    <label class="text-[9px] font-black uppercase text-slate-400 tracking-widest block mb-2">Domaine</label>
                                    <select v-model="dispoForm.domaineId"
                                       class="w-full h-12 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 text-[11px] font-bold outline-none focus:ring-2 focus:ring-amani-primary/20 transition-all">
                                       <option value="">Optionnel...</option>
                                       <option v-for="d in domaines" :key="d.id" :value="d.id">{{ d.nom }}</option>
                                    </select>
                                 </div>
                                 <div>
                                    <label class="text-[9px] font-black uppercase text-slate-400 tracking-widest block mb-2">Produit / Service</label>
                                    <select v-model="dispoForm.produitId"
                                       class="w-full h-12 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 text-[11px] font-bold outline-none focus:ring-2 focus:ring-amani-primary/20 transition-all">
                                       <option value="">Optionnel...</option>
                                       <option v-for="p in produitsLocaux" :key="p.id" :value="p.id">{{ p.nom }}</option>
                                    </select>
                                 </div>
                                 <div>
                                    <label class="text-[9px] font-black uppercase text-slate-400 tracking-widest block mb-2">Quantité *</label>
                                    <input type="number" v-model.number="dispoForm.quantite" min="0"
                                       class="w-full h-12 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 text-[11px] font-bold outline-none focus:ring-2 focus:ring-amani-primary/20 transition-all"
                                       placeholder="0" />
                                 </div>
                                 <button @click="addDispo"
                                    class="w-full py-4 bg-amani-primary text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-amani-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3">
                                    <PlusIcon class="w-4 h-4" /> Ajouter
                                 </button>
                              </div>
                           </ComponentCard>
                        </div>
                     </div>
                  </div>

                  <!-- ======================= TAB 2: PRIX ======================= -->
                  <div v-if="activeTab === 'prix'" class="animate-in fade-in slide-in-from-bottom-8 duration-700">
                     <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        <!-- Table -->
                        <div class="lg:col-span-8 space-y-6">
                           <ComponentCard title="Liste des Prix">
                              <div class="overflow-x-auto">
                                 <table class="w-full text-left">
                                    <thead>
                                       <tr class="border-b border-slate-100 dark:border-slate-800">
                                          <th class="px-6 py-4 text-[9px] font-black uppercase text-slate-400 tracking-widest">Entreprise</th>
                                          <th class="px-6 py-4 text-[9px] font-black uppercase text-slate-400 tracking-widest">Domaine</th>
                                          <th class="px-6 py-4 text-[9px] font-black uppercase text-slate-400 tracking-widest">Produit / Service</th>
                                          <th class="px-6 py-4 text-[9px] font-black uppercase text-slate-400 tracking-widest text-right">P.U.</th>
                                          <th class="px-6 py-4 text-[9px] font-black uppercase text-slate-400 tracking-widest text-center">Unité</th>
                                          <th class="px-6 py-4 text-[9px] font-black uppercase text-slate-400 tracking-widest text-right">Forfait</th>
                                          <th class="px-6 py-4 text-[9px] font-black uppercase text-slate-400 tracking-widest">Emballages</th>
                                          <th class="px-6 py-4 w-20"></th>
                                       </tr>
                                    </thead>
                                    <tbody>
                                       <tr v-for="p in store.prix.value" :key="p.id"
                                          class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-all">
                                          <td class="px-6 py-5">
                                             <span class="text-[11px] font-black text-slate-800 dark:text-white uppercase">{{ getEntrepriseName(p.entrepriseId) }}</span>
                                          </td>
                                          <td class="px-6 py-5">
                                             <span class="text-[10px] font-bold text-slate-500">{{ getDomaineName(p.domaineId) || '—' }}</span>
                                          </td>
                                          <td class="px-6 py-5">
                                             <span class="text-[10px] font-bold text-slate-500">{{ getProduitName(p.produitId) || getServiceName(p.serviceId) || '—' }}</span>
                                          </td>
                                          <td class="px-6 py-5 text-right">
                                             <span class="text-sm font-black text-amani-primary">{{ p.pu.toLocaleString() }}</span>
                                          </td>
                                          <td class="px-6 py-5 text-center">
                                             <span class="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-[8px] font-black uppercase">{{ p.unite }}</span>
                                          </td>
                                          <td class="px-6 py-5 text-right">
                                             <span class="text-[11px] font-bold text-slate-500">{{ p.prixForfaitaire?.toLocaleString() || '—' }}</span>
                                          </td>
                                          <td class="px-6 py-5">
                                             <div v-if="p.niveauxEmballage?.length" class="flex flex-wrap gap-1">
                                                <span v-for="n in p.niveauxEmballage" :key="n.niveau"
                                                   class="px-2 py-0.5 bg-amani-accent/10 text-amani-accent rounded-lg text-[7px] font-black uppercase">
                                                   {{ n.niveau }}: {{ n.prix }}
                                                </span>
                                             </div>
                                             <span v-else class="text-[9px] text-slate-400">—</span>
                                          </td>
                                          <td class="px-6 py-5 text-right">
                                             <div class="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all">
                                                <button @click="editPrix(p)"
                                                   class="p-2 bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-amani-accent hover:bg-amani-accent/10 rounded-xl transition-all">
                                                   <Pencil class="w-3.5 h-3.5" />
                                                </button>
                                                <button @click="store.removePrix(p.id)"
                                                   class="p-2 bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-xl transition-all">
                                                   <Trash2 class="w-3.5 h-3.5" />
                                                </button>
                                             </div>
                                          </td>
                                       </tr>
                                       <tr v-if="store.prix.value.length === 0">
                                          <td colspan="8" class="px-6 py-16 text-center">
                                             <DollarSign class="w-16 h-16 text-slate-200 dark:text-slate-700 mx-auto mb-4" />
                                             <p class="text-[10px] font-black text-slate-300 dark:text-slate-600 uppercase tracking-[0.3em]">Aucun prix enregistré</p>
                                          </td>
                                       </tr>
                                    </tbody>
                                 </table>
                              </div>
                           </ComponentCard>
                        </div>

                        <!-- Add Form -->
                        <div class="lg:col-span-4 space-y-6">
                           <ComponentCard :title="prixEditingId ? 'Modifier un Prix' : 'Ajouter un Prix'">
                              <div class="space-y-4">
                                 <div>
                                    <label class="text-[9px] font-black uppercase text-slate-400 tracking-widest block mb-2">Entreprise *</label>
                                    <select v-model="prixForm.entrepriseId"
                                       class="w-full h-12 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 text-[11px] font-bold outline-none focus:ring-2 focus:ring-amani-primary/20 transition-all">
                                       <option value="">Sélectionner...</option>
                                       <option v-for="e in entreprises" :key="e.id" :value="e.id">{{ e.nom }}</option>
                                    </select>
                                 </div>
                                 <div>
                                    <label class="text-[9px] font-black uppercase text-slate-400 tracking-widest block mb-2">Domaine</label>
                                    <select v-model="prixForm.domaineId"
                                       class="w-full h-12 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 text-[11px] font-bold outline-none focus:ring-2 focus:ring-amani-primary/20 transition-all">
                                       <option value="">Optionnel...</option>
                                       <option v-for="d in domaines" :key="d.id" :value="d.id">{{ d.nom }}</option>
                                    </select>
                                 </div>
                                 <div>
                                    <label class="text-[9px] font-black uppercase text-slate-400 tracking-widest block mb-2">Produit</label>
                                    <select v-model="prixForm.produitId"
                                       class="w-full h-12 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 text-[11px] font-bold outline-none focus:ring-2 focus:ring-amani-primary/20 transition-all">
                                       <option value="">Optionnel...</option>
                                       <option v-for="p in produitsLocaux" :key="p.id" :value="p.id">{{ p.nom }}</option>
                                    </select>
                                 </div>
                                 <div class="grid grid-cols-2 gap-3">
                                    <div>
                                       <label class="text-[9px] font-black uppercase text-slate-400 tracking-widest block mb-2">P.U. *</label>
                                       <input type="number" v-model.number="prixForm.pu" min="0"
                                          class="w-full h-12 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 text-[11px] font-bold outline-none focus:ring-2 focus:ring-amani-primary/20 transition-all"
                                          placeholder="0" />
                                    </div>
                                    <div>
                                       <label class="text-[9px] font-black uppercase text-slate-400 tracking-widest block mb-2">Unité *</label>
                                       <select v-model="prixForm.unite"
                                          class="w-full h-12 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 text-[11px] font-bold outline-none focus:ring-2 focus:ring-amani-primary/20 transition-all">
                                          <option v-for="u in unites" :key="u" :value="u">{{ u }}</option>
                                       </select>
                                    </div>
                                 </div>
                                 <div>
                                    <label class="text-[9px] font-black uppercase text-slate-400 tracking-widest block mb-2">Prix Forfaitaire</label>
                                    <input type="number" v-model.number="prixForm.prixForfaitaire" min="0"
                                       class="w-full h-12 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 text-[11px] font-bold outline-none focus:ring-2 focus:ring-amani-primary/20 transition-all"
                                       placeholder="Optionnel" />
                                 </div>

                                 <!-- Niveaux d'emballage -->
                                 <div>
                                    <div class="flex items-center justify-between mb-2">
                                       <label class="text-[9px] font-black uppercase text-slate-400 tracking-widest">Niveaux d'emballage</label>
                                       <button @click="addEmballageRow"
                                          class="p-1.5 bg-amani-accent/10 text-amani-accent rounded-lg hover:bg-amani-accent/20 transition-all">
                                          <PlusIcon class="w-3.5 h-3.5" />
                                       </button>
                                    </div>
                                    <div v-for="(row, ri) in prixForm.niveauxEmballage" :key="ri"
                                       class="flex items-center gap-2 mb-2">
                                       <input v-model="row.niveau" placeholder="Niveau"
                                          class="flex-1 h-10 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 text-[9px] font-bold outline-none focus:ring-2 focus:ring-amani-primary/20 transition-all" />
                                       <input type="number" v-model.number="row.prix" placeholder="Prix" min="0"
                                          class="w-24 h-10 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 text-[9px] font-bold outline-none focus:ring-2 focus:ring-amani-primary/20 transition-all" />
                                       <button @click="removeEmballageRow(ri)"
                                          class="p-2 text-slate-400 hover:text-rose-500 transition-all shrink-0">
                                          <XIcon class="w-3.5 h-3.5" />
                                       </button>
                                    </div>
                                 </div>

                                 <div class="flex gap-3 pt-2">
                                    <button v-if="prixEditingId" @click="cancelPrixEdit"
                                       class="flex-1 py-4 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">
                                       Annuler
                                    </button>
                                    <button @click="savePrix"
                                       class="flex-[2] py-4 bg-amani-primary text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-amani-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3">
                                       <SaveIcon class="w-4 h-4" /> {{ prixEditingId ? 'Mettre à jour' : 'Ajouter' }}
                                    </button>
                                 </div>
                              </div>
                           </ComponentCard>
                        </div>
                     </div>
                  </div>

                  <!-- ======================= TAB 3: COUTS DIRECTS ======================= -->
                  <div v-if="activeTab === 'couts'" class="animate-in fade-in slide-in-from-bottom-8 duration-700">
                     <div class="space-y-8">
                        <!-- Selectors -->
                        <section class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl p-6 space-y-5">
                           <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                              <div>
                                 <div class="flex items-center gap-2 mb-3">
                                    <div class="w-7 h-7 bg-amber-500/10 rounded-lg flex items-center justify-center">
                                       <Package class="w-4 h-4 text-amber-500" />
                                    </div>
                                    <span class="text-[9px] font-black uppercase text-slate-400 tracking-wider">Produit</span>
                                 </div>
                                 <select v-model="selectedProduitId"
                                    class="w-full h-11 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 text-[11px] font-bold outline-none focus:ring-2 focus:ring-amani-primary/20 transition-all appearance-none">
                                    <option value="">Sélectionner...</option>
                                    <option v-for="p in produitsLocaux" :key="p.id" :value="p.id">{{ p.nom }}</option>
                                 </select>
                              </div>
                              <div>
                                 <div class="flex items-center gap-2 mb-3">
                                    <div class="w-7 h-7 bg-indigo-500/10 rounded-lg flex items-center justify-center">
                                       <Briefcase class="w-4 h-4 text-indigo-500" />
                                    </div>
                                    <span class="text-[9px] font-black uppercase text-slate-400 tracking-wider">Service</span>
                                 </div>
                                 <select v-model="selectedServiceId"
                                    class="w-full h-11 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 text-[11px] font-bold outline-none focus:ring-2 focus:ring-amani-primary/20 transition-all appearance-none">
                                    <option value="">Optionnel...</option>
                                    <option v-for="s in services" :key="s.id" :value="s.id">{{ s.nom }}</option>
                                 </select>
                              </div>
                              <div>
                                 <div class="flex items-center gap-2 mb-3">
                                    <div class="w-7 h-7 bg-emerald-500/10 rounded-lg flex items-center justify-center">
                                       <Building2 class="w-4 h-4 text-emerald-500" />
                                    </div>
                                    <span class="text-[9px] font-black uppercase text-slate-400 tracking-wider">Entreprise</span>
                                 </div>
                                 <select v-model="selectedEntrepriseId"
                                    class="w-full h-11 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 text-[11px] font-bold outline-none focus:ring-2 focus:ring-amani-primary/20 transition-all appearance-none">
                                    <option value="">Sélectionner...</option>
                                    <option v-for="e in entreprises" :key="e.id" :value="e.id">{{ e.nom }}</option>
                                 </select>
                              </div>
                              <div>
                                 <div class="flex items-center gap-2 mb-3">
                                    <div class="w-7 h-7 bg-rose-500/10 rounded-lg flex items-center justify-center">
                                       <User class="w-4 h-4 text-rose-500" />
                                    </div>
                                    <span class="text-[9px] font-black uppercase text-slate-400 tracking-wider">Personne</span>
                                 </div>
                                 <select v-model="selectedPersonneId"
                                    class="w-full h-11 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 text-[11px] font-bold outline-none focus:ring-2 focus:ring-amani-primary/20 transition-all appearance-none">
                                    <option value="">Optionnelle...</option>
                                    <option v-for="p in personnes" :key="p.id" :value="p.id">{{ p.nom }}</option>
                                 </select>
                              </div>
                           </div>
                        </section>

                        <!-- Cost Table -->
                        <section class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl overflow-hidden">
                           <div class="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
                              <div class="flex items-center gap-3">
                                 <Calculator class="w-5 h-5 text-amani-primary" />
                                 <span class="text-[10px] font-black uppercase text-slate-600 dark:text-slate-300">Lignes de Coûts</span>
                              </div>
                              <span class="text-[9px] font-bold text-slate-400">{{ costLines.length }} ligne{{ costLines.length > 1 ? 's' : '' }}</span>
                           </div>

                           <div class="overflow-x-auto">
                              <table class="w-full border-collapse">
                                 <thead>
                                    <tr class="bg-slate-50/50 dark:bg-slate-800/30">
                                       <th class="px-6 py-4 text-left text-[9px] font-black uppercase text-slate-400 tracking-widest">Libellé</th>
                                       <th class="px-6 py-4 text-center text-[9px] font-black uppercase text-slate-400 tracking-widest">Quantité</th>
                                       <th class="px-6 py-4 text-center text-[9px] font-black uppercase text-slate-400 tracking-widest">P.U.</th>
                                       <th class="px-6 py-4 text-right text-[9px] font-black uppercase text-slate-400 tracking-widest">P.T.</th>
                                       <th class="px-6 py-4 text-center w-20"></th>
                                    </tr>
                                 </thead>
                                 <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                                    <tr v-for="(line, i) in costLines" :key="i"
                                       class="group/row hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-all">
                                       <td class="px-6 py-4">
                                          <div class="flex items-center gap-3">
                                             <div class="w-1 h-8 bg-amani-primary/20 rounded-full group-hover/row:bg-amani-primary transition-all shrink-0"></div>
                                             <input v-model="line.libelle" placeholder="Libellé du coût..."
                                                class="w-full h-10 bg-transparent text-[11px] font-bold text-slate-800 dark:text-white uppercase outline-none focus:ring-2 focus:ring-amani-primary/10 rounded-lg px-3 placeholder:text-slate-300 dark:placeholder:text-slate-600"
                                                @blur="onLineChange" />
                                          </div>
                                       </td>
                                       <td class="px-6 py-4 text-center">
                                          <input v-model.number="line.quantite" type="number" min="0" step="0.01"
                                             class="w-24 h-10 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl text-center text-[11px] font-bold text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-amani-accent/20 transition-all"
                                             @blur="onLineChange" />
                                       </td>
                                       <td class="px-6 py-4 text-center">
                                          <input v-model.number="line.pu" type="number" min="0" step="0.01"
                                             class="w-32 h-10 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl text-center text-[11px] font-bold text-slate-800 dark:text-white outline-none focus:ring-2 focus:ring-amani-accent/20 transition-all"
                                             @blur="onLineChange" />
                                       </td>
                                       <td class="px-6 py-4 text-right">
                                          <span class="text-sm font-black text-amani-accent tracking-tight">{{ formatCurrency((line.quantite || 0) * (line.pu || 0)) }}</span>
                                       </td>
                                       <td class="px-6 py-4 text-center">
                                          <button @click="removeLine(i)"
                                             class="p-2 text-slate-300 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-xl transition-all opacity-0 group-hover/row:opacity-100">
                                             <Trash2 class="w-4 h-4" />
                                          </button>
                                       </td>
                                    </tr>

                                    <tr v-if="costLines.length === 0 && hasSelection">
                                       <td colspan="5" class="px-6 py-16 text-center">
                                          <Calculator class="w-16 h-16 text-slate-200 dark:text-slate-700 mx-auto mb-4" />
                                          <p class="text-[10px] font-black text-slate-300 dark:text-slate-600 uppercase tracking-[0.3em]">Aucune ligne de coût</p>
                                          <p class="text-[8px] text-slate-400 mt-2">Ajoutez votre première ligne ci-dessous</p>
                                       </td>
                                    </tr>
                                    <tr v-if="!hasSelection">
                                       <td colspan="5" class="px-6 py-16 text-center">
                                          <Package class="w-16 h-16 text-slate-200 dark:text-slate-700 mx-auto mb-4" />
                                          <p class="text-[10px] font-black text-slate-300 dark:text-slate-600 uppercase tracking-[0.3em]">Sélectionnez un produit ou service</p>
                                       </td>
                                    </tr>
                                 </tbody>
                              </table>
                           </div>

                           <!-- Add Line Inline Form -->
                           <div class="px-6 py-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-800/20">
                              <div class="flex items-center gap-3">
                                 <input v-model="newLine.libelle" placeholder="Libellé..."
                                    class="flex-1 h-11 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 text-[11px] font-bold uppercase outline-none focus:ring-2 focus:ring-amani-primary/20 transition-all placeholder:text-slate-300 dark:placeholder:text-slate-600"
                                    @keyup.enter="addLine" />
                                 <input v-model.number="newLine.quantite" type="number" min="0" step="0.01" placeholder="Qté"
                                    class="w-28 h-11 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 text-[11px] font-bold text-center outline-none focus:ring-2 focus:ring-amani-primary/20 transition-all placeholder:text-slate-300 dark:placeholder:text-slate-600"
                                    @keyup.enter="addLine" />
                                 <input v-model.number="newLine.pu" type="number" min="0" step="0.01" placeholder="P.U."
                                    class="w-32 h-11 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 text-[11px] font-bold text-center outline-none focus:ring-2 focus:ring-amani-primary/20 transition-all placeholder:text-slate-300 dark:placeholder:text-slate-600"
                                    @keyup.enter="addLine" />
                                 <button @click="addLine"
                                    :disabled="!newLine.libelle || !hasSelection"
                                    class="h-11 px-5 bg-amani-primary text-white rounded-xl text-[10px] font-black uppercase tracking-wider shadow-lg shadow-amani-primary/20 hover:scale-105 active:scale-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed disabled:scale-100 flex items-center gap-2 shrink-0">
                                    <PlusIcon class="w-4 h-4" /> Ajouter
                                 </button>
                              </div>
                           </div>

                           <!-- Summary Footer -->
                           <div class="px-6 py-4 border-t border-slate-100 dark:border-slate-800 bg-amani-primary/[0.02] dark:bg-amani-primary/[0.04]">
                              <div class="flex items-center justify-between">
                                 <div class="flex items-center gap-3">
                                    <div class="w-10 h-10 bg-amani-accent/10 rounded-xl flex items-center justify-center">
                                       <DollarSign class="w-5 h-5 text-amani-accent" />
                                    </div>
                                    <span class="text-[11px] font-black uppercase text-slate-600 dark:text-slate-300 tracking-wider">Total Coûts Directs</span>
                                 </div>
                                 <span class="text-2xl font-black text-amani-accent tracking-tight">{{ formatCurrency(total) }}</span>
                              </div>
                           </div>
                        </section>

                        <!-- Produits / Services Management -->
                        <section class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                           <!-- Produits -->
                           <ComponentCard title="Produits">
                              <div class="space-y-4">
                                 <div v-if="editingProduit !== null" class="border-b border-slate-100 dark:border-slate-800 pb-4">
                                    <div class="flex gap-2 mb-3">
                                       <input v-model="produitForm.nom" placeholder="Nom du produit"
                                          class="flex-1 h-10 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 text-[11px] font-bold outline-none focus:ring-2 focus:ring-amani-primary/20 transition-all"
                                          @keyup.enter="saveProduit" />
                                    </div>
                                    <div class="flex gap-2">
                                       <button @click="saveProduit"
                                          class="flex-1 py-3 bg-amani-primary text-white rounded-xl text-[9px] font-black uppercase tracking-widest shadow-lg shadow-amani-primary/20 hover:scale-[1.02] active:scale-95 transition-all">
                                          <SaveIcon class="w-3.5 h-3.5 inline mr-2" />{{ editingProduit !== 'new' ? 'Mettre à jour' : 'Ajouter' }}
                                       </button>
                                       <button @click="cancelProduitEdit"
                                          class="py-3 px-4 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">
                                          <XIcon class="w-3.5 h-3.5" />
                                       </button>
                                    </div>
                                 </div>
                                 <div class="space-y-1 max-h-64 overflow-y-auto custom-scrollbar">
                                    <div v-for="p in produitsLocaux" :key="p.id"
                                       class="flex items-center justify-between px-4 py-3 bg-slate-50/50 dark:bg-slate-800/20 rounded-xl group/item hover:bg-slate-100/50 dark:hover:bg-slate-800/40 transition-all">
                                       <span class="text-[11px] font-bold text-slate-700 dark:text-slate-300">{{ p.nom }}</span>
                                       <div class="flex gap-1 opacity-0 group-hover/item:opacity-100 transition-all">
                                          <button @click="editProduit(p)"
                                             class="p-1.5 text-slate-400 hover:text-amani-accent hover:bg-amani-accent/10 rounded-lg transition-all">
                                             <Pencil class="w-3 h-3" />
                                          </button>
                                          <button @click="removeProduit(p.id)"
                                             class="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-lg transition-all">
                                             <Trash2 class="w-3 h-3" />
                                          </button>
                                       </div>
                                    </div>
                                    <div v-if="produitsLocaux.length === 0" class="text-center py-8">
                                       <p class="text-[10px] font-black text-slate-300 dark:text-slate-600 uppercase tracking-[0.3em]">Aucun produit</p>
                                    </div>
                                 </div>
                                 <button v-if="editingProduit === null" @click="startNewProduit"
                                    class="w-full py-3 bg-amani-accent/10 text-amani-accent rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-amani-accent/20 transition-all flex items-center justify-center gap-2">
                                    <PlusIcon class="w-3.5 h-3.5" /> Nouveau Produit
                                 </button>
                              </div>
                           </ComponentCard>

                           <!-- Services -->
                           <ComponentCard title="Services">
                              <div class="space-y-4">
                                 <div v-if="editingService !== null" class="border-b border-slate-100 dark:border-slate-800 pb-4">
                                    <div class="flex gap-2 mb-3">
                                       <input v-model="serviceForm.nom" placeholder="Nom du service"
                                          class="flex-1 h-10 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 text-[11px] font-bold outline-none focus:ring-2 focus:ring-amani-primary/20 transition-all"
                                          @keyup.enter="saveService" />
                                    </div>
                                    <div class="flex gap-2">
                                       <button @click="saveService"
                                          class="flex-1 py-3 bg-amani-primary text-white rounded-xl text-[9px] font-black uppercase tracking-widest shadow-lg shadow-amani-primary/20 hover:scale-[1.02] active:scale-95 transition-all">
                                          <SaveIcon class="w-3.5 h-3.5 inline mr-2" />{{ editingService !== 'new' ? 'Mettre à jour' : 'Ajouter' }}
                                       </button>
                                       <button @click="cancelServiceEdit"
                                          class="py-3 px-4 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">
                                          <XIcon class="w-3.5 h-3.5" />
                                       </button>
                                    </div>
                                 </div>
                                 <div class="space-y-1 max-h-64 overflow-y-auto custom-scrollbar">
                                    <div v-for="s in services" :key="s.id"
                                       class="flex items-center justify-between px-4 py-3 bg-slate-50/50 dark:bg-slate-800/20 rounded-xl group/item hover:bg-slate-100/50 dark:hover:bg-slate-800/40 transition-all">
                                       <span class="text-[11px] font-bold text-slate-700 dark:text-slate-300">{{ s.nom }}</span>
                                       <div class="flex gap-1 opacity-0 group-hover/item:opacity-100 transition-all">
                                          <button @click="editService(s)"
                                             class="p-1.5 text-slate-400 hover:text-amani-accent hover:bg-amani-accent/10 rounded-lg transition-all">
                                             <Pencil class="w-3 h-3" />
                                          </button>
                                          <button @click="removeService(s.id)"
                                             class="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-lg transition-all">
                                             <Trash2 class="w-3 h-3" />
                                          </button>
                                       </div>
                                    </div>
                                    <div v-if="services.length === 0" class="text-center py-8">
                                       <p class="text-[10px] font-black text-slate-300 dark:text-slate-600 uppercase tracking-[0.3em]">Aucun service</p>
                                    </div>
                                 </div>
                                 <button v-if="editingService === null" @click="startNewService"
                                    class="w-full py-3 bg-amani-accent/10 text-amani-accent rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-amani-accent/20 transition-all flex items-center justify-center gap-2">
                                    <PlusIcon class="w-3.5 h-3.5" /> Nouveau Service
                                 </button>
                              </div>
                           </ComponentCard>
                        </section>
                     </div>
                  </div>

               </div>
            </div>
         </main>

         <!-- Toast -->
         <transition name="toast">
            <div v-if="toast.show"
               class="fixed bottom-8 right-8 px-6 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl shadow-2xl text-[10px] font-black uppercase flex items-center gap-3 z-50">
               <CheckCircle class="w-4 h-4" /> {{ toast.message }}
            </div>
         </transition>
      </div>
   </AdminLayout>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch, onMounted } from 'vue'
import AdminLayout from "@/components/layout/AdminLayout.vue"
import ComponentCard from "@/components/common/ComponentCard.vue"
import { useSimmStore } from '@/composables/useSimmStore'
import type { Disponibilite, Prix, CoutDirect } from '@/types/simm'
import {
   Package, DollarSign, Trash2, Plus as PlusIcon,
   Save as SaveIcon, Pencil, CheckCircle, X as XIcon,
   Calculator, Briefcase, Building2, User
} from 'lucide-vue-next'

defineOptions({ name: 'SimmProduits' })

const store = useSimmStore()

/* ------------------------------------------------------------------ */
/*  Tabs                                                              */
/* ------------------------------------------------------------------ */

type TabKey = 'disponibilite' | 'prix' | 'couts'

const tabs = [
   { key: 'disponibilite' as TabKey, label: 'Disponibilité', icon: Package },
   { key: 'prix' as TabKey,          label: 'Prix',           icon: DollarSign },
   { key: 'couts' as TabKey,         label: 'Coûts Directs',  icon: Calculator },
]

const activeTab = ref<TabKey>('disponibilite')

/* ------------------------------------------------------------------ */
/*  Lookup data                                                        */
/* ------------------------------------------------------------------ */

interface NamedEntity { id: string; nom: string }

const entreprises = ref<NamedEntity[]>([
   { id: 'ENT-1', nom: 'Nestlé' },
   { id: 'ENT-2', nom: 'L\'Oréal' },
   { id: 'ENT-3', nom: 'TotalEnergies' },
   { id: 'ENT-4', nom: 'Orange' },
   { id: 'ENT-5', nom: 'SONATAM' },
])

const domaines = ref<NamedEntity[]>([
   { id: 'DOM-1', nom: 'Agroalimentaire' },
   { id: 'DOM-2', nom: 'Cosmétique' },
   { id: 'DOM-3', nom: 'Énergie' },
   { id: 'DOM-4', nom: 'Télécommunications' },
])

const produitsLocaux = ref<NamedEntity[]>([
   { id: 'PROD-1', nom: 'Biscuit Parle-G' },
   { id: 'PROD-2', nom: 'Shampooing Elvive' },
   { id: 'PROD-3', nom: 'Carburant Premium' },
   { id: 'PROD-4', nom: 'Forfait Mobile' },
])

const services = ref<NamedEntity[]>([
   { id: 'SERV-1', nom: 'Transport Express' },
   { id: 'SERV-2', nom: 'Maintenance Industrielle' },
   { id: 'SERV-3', nom: 'Conseil Stratégique' },
])

const personnes = ref<NamedEntity[]>([
   { id: 'PERS-1', nom: 'Jean Dupont' },
   { id: 'PERS-2', nom: 'Marie Koné' },
   { id: 'PERS-3', nom: 'Amadou Diallo' },
])

const unites = ['UNIT', 'SAC', 'FORFAIT', 'KG', 'L', 'M²', 'M³', 'BOÎTE', 'PALETTE', 'CARTON']

function getEntrepriseName(id?: string) {
   return entreprises.value.find(e => e.id === id)?.nom || id || '—'
}

function getDomaineName(id?: string) {
   return domaines.value.find(d => d.id === id)?.nom || id || ''
}

function getProduitName(id?: string) {
   return produitsLocaux.value.find(p => p.id === id)?.nom || id || ''
}

function getServiceName(id?: string) {
   return services.value.find(s => s.id === id)?.nom || id || ''
}

/* ------------------------------------------------------------------ */
/*  Produits / Services CRUD (local reactive)                          */
/* ------------------------------------------------------------------ */

const editingProduit = ref<string | null>(null)
const produitForm = reactive({ nom: '' })

function startNewProduit() {
   editingProduit.value = 'new'
   produitForm.nom = ''
}

function editProduit(p: NamedEntity) {
   editingProduit.value = p.id
   produitForm.nom = p.nom
}

function cancelProduitEdit() {
   editingProduit.value = null
   produitForm.nom = ''
}

function saveProduit() {
   if (!produitForm.nom.trim()) return
   if (editingProduit.value === 'new') {
      const id = `PROD-${Date.now()}`
      produitsLocaux.value.push({ id, nom: produitForm.nom.trim() })
      showToast('Produit ajouté')
   } else if (editingProduit.value) {
      const p = produitsLocaux.value.find(x => x.id === editingProduit.value)
      if (p) p.nom = produitForm.nom.trim()
      showToast('Produit mis à jour')
   }
   cancelProduitEdit()
}

function removeProduit(id: string) {
   produitsLocaux.value = produitsLocaux.value.filter(p => p.id !== id)
   showToast('Produit supprimé')
}

const editingService = ref<string | null>(null)
const serviceForm = reactive({ nom: '' })

function startNewService() {
   editingService.value = 'new'
   serviceForm.nom = ''
}

function editService(s: NamedEntity) {
   editingService.value = s.id
   serviceForm.nom = s.nom
}

function cancelServiceEdit() {
   editingService.value = null
   serviceForm.nom = ''
}

function saveService() {
   if (!serviceForm.nom.trim()) return
   if (editingService.value === 'new') {
      const id = `SERV-${Date.now()}`
      services.value.push({ id, nom: serviceForm.nom.trim() })
      showToast('Service ajouté')
   } else if (editingService.value) {
      const s = services.value.find(x => x.id === editingService.value)
      if (s) s.nom = serviceForm.nom.trim()
      showToast('Service mis à jour')
   }
   cancelServiceEdit()
}

function removeService(id: string) {
   services.value = services.value.filter(s => s.id !== id)
   showToast('Service supprimé')
}

/* ------------------------------------------------------------------ */
/*  Toast                                                             */
/* ------------------------------------------------------------------ */

const toast = reactive({ show: false, message: '', timer: 0 })

function showToast(msg: string) {
   toast.message = msg
   toast.show = true
   clearTimeout(toast.timer)
   toast.timer = window.setTimeout(() => { toast.show = false }, 2500)
}

/* ------------------------------------------------------------------ */
/*  Disponibilité CRUD                                                */
/* ------------------------------------------------------------------ */

const dispoForm = reactive({
   entrepriseId: '',
   domaineId: '',
   produitId: '',
   quantite: 0,
})

function addDispo() {
   if (!dispoForm.entrepriseId || dispoForm.quantite <= 0) {
      showToast('Veuillez remplir l\'entreprise et la quantité')
      return
   }
   store.addDisponibilite({
      entrepriseId: dispoForm.entrepriseId,
      domaineId: dispoForm.domaineId || undefined,
      produitId: dispoForm.produitId || undefined,
      quantite: dispoForm.quantite,
   })
   dispoForm.entrepriseId = ''
   dispoForm.domaineId = ''
   dispoForm.produitId = ''
   dispoForm.quantite = 0
   showToast('Disponibilité ajoutée')
}

function removeDispo(id: string) {
   store.removeDisponibilite(id)
   showToast('Disponibilité supprimée')
}

/* ------------------------------------------------------------------ */
/*  Prix CRUD                                                         */
/* ------------------------------------------------------------------ */

const prixEditingId = ref<string | null>(null)

const prixForm = reactive({
   entrepriseId: '',
   domaineId: '',
   produitId: '',
   serviceId: '',
   pu: 0,
   unite: 'UNIT',
   prixForfaitaire: null as number | null,
   niveauxEmballage: [] as { niveau: string; prix: number }[],
})

function resetPrixForm() {
   prixForm.entrepriseId = ''
   prixForm.domaineId = ''
   prixForm.produitId = ''
   prixForm.serviceId = ''
   prixForm.pu = 0
   prixForm.unite = 'UNIT'
   prixForm.prixForfaitaire = null
   prixForm.niveauxEmballage = []
   prixEditingId.value = null
}

function addEmballageRow() {
   prixForm.niveauxEmballage.push({ niveau: '', prix: 0 })
}

function removeEmballageRow(idx: number) {
   prixForm.niveauxEmballage.splice(idx, 1)
}

function savePrix() {
   if (!prixForm.entrepriseId || prixForm.pu <= 0) {
      showToast('Veuillez remplir l\'entreprise et le prix unitaire')
      return
   }
   const data: Omit<Prix, 'id'> = {
      entrepriseId: prixForm.entrepriseId,
      domaineId: prixForm.domaineId || undefined,
      produitId: prixForm.produitId || undefined,
      serviceId: prixForm.serviceId || undefined,
      pu: prixForm.pu,
      unite: prixForm.unite,
      prixForfaitaire: prixForm.prixForfaitaire || undefined,
      niveauxEmballage: prixForm.niveauxEmballage.filter(n => n.niveau.trim()),
   }
   if (prixEditingId.value) {
      store.updatePrix(prixEditingId.value, data)
      showToast('Prix mis à jour')
   } else {
      store.addPrix(data)
      showToast('Prix ajouté')
   }
   resetPrixForm()
}

function editPrix(p: Prix) {
   prixEditingId.value = p.id
   prixForm.entrepriseId = p.entrepriseId
   prixForm.domaineId = p.domaineId || ''
   prixForm.produitId = p.produitId || ''
   prixForm.serviceId = p.serviceId || ''
   prixForm.pu = p.pu
   prixForm.unite = p.unite
   prixForm.prixForfaitaire = p.prixForfaitaire ?? null
   prixForm.niveauxEmballage = p.niveauxEmballage
      ? p.niveauxEmballage.map(n => ({ ...n }))
      : []
}

function cancelPrixEdit() {
   resetPrixForm()
}

/* ------------------------------------------------------------------ */
/*  Coûts Directs                                                      */
/* ------------------------------------------------------------------ */

const selectedProduitId = ref('')
const selectedServiceId = ref('')
const selectedEntrepriseId = ref('')
const selectedPersonneId = ref('')

const hasSelection = computed(() =>
   !!selectedProduitId.value || !!selectedServiceId.value
)

const currentCoutId = ref<string | null>(null)
const costLines = ref<{ libelle: string; quantite: number; pu: number }[]>([])

const newLine = reactive({ libelle: '', quantite: 0, pu: 0 })

const total = computed(() =>
   costLines.value.reduce((sum, l) => sum + (l.quantite || 0) * (l.pu || 0), 0)
)

function formatCurrency(val: number) {
   return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XOF', maximumFractionDigits: 0 }).format(val)
}

function loadFromStore() {
   let records: CoutDirect[]
   if (selectedProduitId.value) {
      records = store.getCoutsByProduit(selectedProduitId.value)
   } else if (selectedServiceId.value) {
      records = store.coutsDirects.value.filter(c => c.serviceId === selectedServiceId.value)
   } else {
      costLines.value = []
      currentCoutId.value = null
      return
   }
   if (records.length > 0) {
      currentCoutId.value = records[0].id
      selectedEntrepriseId.value = records[0].entrepriseId
      selectedPersonneId.value = records[0].personneId || ''
      costLines.value = records[0].couts.map(l => ({ libelle: l.libelle, quantite: l.quantite, pu: l.pu }))
   } else {
      currentCoutId.value = null
      costLines.value = []
   }
}

function buildCoutsPayload() {
   return costLines.value.map(l => ({
      libelle: l.libelle,
      quantite: l.quantite || 0,
      pu: l.pu || 0,
      pt: (l.quantite || 0) * (l.pu || 0),
   }))
}

function saveToStore() {
   if (!hasSelection.value) return
   const payload = {
      produitId: selectedProduitId.value || undefined,
      serviceId: selectedServiceId.value || undefined,
      entrepriseId: selectedEntrepriseId.value || entreprises.value[0].id,
      personneId: selectedPersonneId.value || undefined,
      couts: buildCoutsPayload(),
   }
   if (currentCoutId.value) {
      store.updateCoutDirect(currentCoutId.value, payload)
   } else if (costLines.value.length > 0) {
      const created = store.addCoutDirect(payload)
      currentCoutId.value = created.id
   }
}

function addLine() {
   if (!newLine.libelle || !hasSelection.value) return
   costLines.value.push({
      libelle: newLine.libelle.trim(),
      quantite: newLine.quantite || 0,
      pu: newLine.pu || 0,
   })
   newLine.libelle = ''
   newLine.quantite = 0
   newLine.pu = 0
   saveToStore()
   showToast('Ligne ajoutée')
}

function removeLine(i: number) {
   costLines.value.splice(i, 1)
   if (costLines.value.length === 0 && currentCoutId.value) {
      store.removeCoutDirect(currentCoutId.value)
      currentCoutId.value = null
      showToast('Coûts supprimés')
   } else {
      saveToStore()
      showToast('Ligne supprimée')
   }
}

function onLineChange() {
   if (costLines.value.length > 0) saveToStore()
}

watch([selectedProduitId, selectedServiceId], () => {
   if (selectedProduitId.value && selectedServiceId.value) {
      selectedServiceId.value = ''
   }
   if (selectedServiceId.value && selectedProduitId.value) {
      selectedProduitId.value = ''
   }
   loadFromStore()
})

watch([selectedEntrepriseId, selectedPersonneId], () => {
   if (currentCoutId.value) saveToStore()
})

onMounted(() => {
   loadFromStore()
})
</script>
