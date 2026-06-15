<template>
   <AdminLayout>
      <div class="h-screen w-full bg-slate-50 dark:bg-slate-950 flex flex-col overflow-hidden font-inter transition-colors duration-500">
         <header class="h-28 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-b border-white dark:border-slate-800 flex items-center justify-between px-8 shrink-0 z-20 shadow-xl relative">
            <div class="absolute inset-0 bg-gradient-to-r from-amani-primary/5 to-transparent pointer-events-none"></div>
            <div class="flex items-center gap-6 relative z-10">
               <div class="w-16 h-16 bg-amani-primary rounded-xl flex items-center justify-center shadow-2xl shadow-amani-primary/20 transform rotate-3">
                  <Variable class="w-8 h-8 text-white" />
               </div>
               <div>
                  <div class="flex items-center gap-3 mb-2">
                     <span class="px-3 py-1 bg-amani-primary/10 text-amani-primary rounded-xl text-[9px] font-black uppercase border border-amani-primary/20">SIMM v2.0</span>
                     <span class="text-[9px] text-slate-400 font-black uppercase tracking-[0.2em]">Données Invariables</span>
                  </div>
                  <h1 class="text-3xl font-black font-poppins uppercase tracking-tighter leading-none text-amani-primary dark:text-white">
                     Invariables <span class="text-amani-accent">SIMM</span>
                  </h1>
               </div>
            </div>
            <nav class="flex items-center space-x-3 bg-slate-100/50 dark:bg-slate-800/50 backdrop-blur-md p-1.5 rounded-xl shadow-inner border border-white/20 dark:border-slate-700 relative z-10 font-poppins">
               <button v-for="tab in tabs" :key="tab.id" @click="activeTab = tab.id"
                  :class="activeTab === tab.id ? 'bg-white dark:bg-amani-primary text-amani-primary dark:text-white shadow-xl scale-105' : 'text-slate-500 hover:text-amani-primary dark:hover:text-slate-300'"
                  class="px-8 py-3.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-3">
                  <component :is="tab.icon" class="w-4 h-4" />
                  {{ tab.label }}
               </button>
            </nav>
         </header>

         <main class="flex-1 overflow-y-auto custom-scrollbar relative">
            <div class="absolute top-0 right-0 w-1/3 h-1/3 bg-amani-primary/5 blur-[120px] rounded-xl pointer-events-none"></div>
            <div class="absolute bottom-0 left-0 w-1/4 h-1/4 bg-amani-accent/5 blur-[100px] rounded-xl pointer-events-none"></div>
            <div class="p-8">
               <div class="max-w-[1600px] mx-auto space-y-8 pb-20">

                  <!-- ==================== TAB 1: COTATION ==================== -->
                  <div v-if="activeTab === 'cotation'" class="animate-in fade-in slide-up duration-700">

                     <section class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl overflow-hidden">
                        <div class="flex items-center gap-3 px-6 py-5 border-b border-slate-100 dark:border-slate-800">
                           <div class="w-8 h-8 bg-amani-primary/10 rounded-lg flex items-center justify-center">
                              <ListOrdered class="w-4 h-4 text-amani-primary" />
                           </div>
                           <span class="text-[10px] font-black uppercase text-slate-500 tracking-widest">Liste des Invariables</span>
                           <span class="text-[9px] font-bold text-slate-400 ml-auto">{{ invariables.length }} invariant(s)</span>
                           <button @click="openCreateModal"
                              class="px-4 py-2 bg-amani-primary text-white rounded-xl text-[9px] font-black uppercase shadow-lg shadow-amani-primary/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-2">
                              <PlusIcon class="w-3.5 h-3.5" />
                              Nouvel
                           </button>
                        </div>

                        <div class="overflow-x-auto">
                           <table class="w-full text-left border-collapse">
                              <thead>
                                 <tr class="bg-slate-50/50 dark:bg-slate-800/30">
                                    <th class="px-6 py-4 text-[9px] font-black uppercase text-slate-400 tracking-[0.2em]">Nom</th>
                                    <th class="px-6 py-4 text-[9px] font-black uppercase text-slate-400 tracking-[0.2em]">Type d'entité</th>
                                    <th class="px-6 py-4 text-[9px] font-black uppercase text-slate-400 tracking-[0.2em]">Type de cotation</th>
                                    <th class="px-6 py-4 text-[9px] font-black uppercase text-slate-400 tracking-[0.2em]">Cote max</th>
                                    <th class="px-6 py-4 text-[9px] font-black uppercase text-slate-400 tracking-[0.2em] text-right">Actions</th>
                                 </tr>
                              </thead>
                              <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                                 <tr v-for="inv in invariables" :key="inv.id"
                                    class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-all">
                                    <td class="px-6 py-4">
                                       <span class="text-[11px] font-bold text-slate-800 dark:text-white">{{ inv.nom }}</span>
                                    </td>
                                    <td class="px-6 py-4">
                                       <span class="px-2.5 py-1 rounded-lg text-[8px] font-black uppercase"
                                          :class="entiteTypeBadge(inv.entiteType)">
                                          {{ entiteTypeLabel(inv.entiteType) }}
                                       </span>
                                    </td>
                                    <td class="px-6 py-4">
                                       <span class="text-[10px] font-semibold text-slate-600 dark:text-slate-300">{{ cotationTypeLabel(inv.cotation.type) }}</span>
                                    </td>
                                    <td class="px-6 py-4">
                                       <span class="text-[10px] font-black text-slate-800 dark:text-white">
                                          {{ inv.cotation.coteMaximum ?? '-' }}
                                       </span>
                                    </td>
                                    <td class="px-6 py-4">
                                       <div class="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all">
                                          <button @click="openEditModal(inv)"
                                             class="p-2 text-slate-400 hover:text-amani-primary hover:bg-amani-primary/5 rounded-lg transition-all">
                                             <Pencil class="w-3.5 h-3.5" />
                                          </button>
                                          <button @click="confirmDelete(inv)"
                                             class="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all">
                                             <Trash2 class="w-3.5 h-3.5" />
                                          </button>
                                       </div>
                                    </td>
                                 </tr>
                                 <tr v-if="invariables.length === 0">
                                    <td colspan="5" class="px-6 py-12 text-center">
                                       <div class="flex flex-col items-center gap-3">
                                          <Variable class="w-10 h-10 text-slate-300 dark:text-slate-600" />
                                          <span class="text-[10px] font-black text-slate-400 uppercase">Aucun invariable défini</span>
                                          <button @click="openCreateModal"
                                             class="px-4 py-2 bg-amani-primary/10 text-amani-primary rounded-xl text-[9px] font-black uppercase hover:bg-amani-primary/20 transition-all">
                                             Créer le premier
                                          </button>
                                       </div>
                                    </td>
                                 </tr>
                              </tbody>
                           </table>
                        </div>
                     </section>

                     <Modal v-if="showModal" @close="closeModal">
                        <template #body>
                           <div class="relative w-full max-w-[600px] overflow-y-auto rounded-xl bg-white dark:bg-slate-900 p-6 shadow-2xl ring-1 ring-slate-100 dark:ring-slate-800" style="max-height: 90vh;">
                              <div class="flex justify-between items-center mb-8">
                                 <div>
                                    <h3 class="text-2xl font-black uppercase text-slate-800 dark:text-white">
                                       {{ isEdit ? 'Modifier' : 'Nouvel' }} Invariable
                                    </h3>
                                    <p class="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">
                                       {{ isEdit ? "Modifiez les propriétés de l'invariable" : 'Définissez un nouvel invariable' }}
                                    </p>
                                 </div>
                                 <button @click="closeModal"
                                    class="p-2 bg-slate-100 dark:bg-slate-800 rounded-xl hover:text-red-500 transition-colors">
                                    <X class="w-5 h-5" />
                                 </button>
                              </div>

                              <form @submit.prevent="saveInvariable" class="space-y-6">
                                 <div class="flex flex-col gap-2">
                                    <label class="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Nom de l'invariable</label>
                                    <input v-model="form.nom" type="text" placeholder="Ex: Chiffre d'affaires"
                                       class="w-full h-12 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-5 text-sm font-bold outline-none focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary transition-all dark:text-white"
                                       required />
                                 </div>

                                 <div class="flex flex-col gap-2">
                                    <label class="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Type d'entité</label>
                                    <select v-model="form.entiteType"
                                       class="w-full h-12 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-5 text-sm font-bold outline-none focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary transition-all dark:text-white appearance-none cursor-pointer">
                                       <option value="produit">Produit</option>
                                       <option value="domaine">Domaine</option>
                                       <option value="entreprise">Entreprise</option>
                                       <option value="questionnaire">Questionnaire</option>
                                       <option value="universReference">Univers de Référence</option>
                                    </select>
                                 </div>

                                 <div class="flex flex-col gap-2">
                                    <label class="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">ID d'entité</label>
                                    <input v-model="form.entiteId" type="text" placeholder="ID de l'entité liée"
                                       class="w-full h-12 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-5 text-sm font-bold outline-none focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary transition-all dark:text-white" />
                                 </div>

                                 <div class="flex flex-col gap-2">
                                    <label class="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Type de cotation</label>
                                    <select v-model="form.cotationType"
                                       class="w-full h-12 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-5 text-sm font-bold outline-none focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary transition-all dark:text-white appearance-none cursor-pointer">
                                       <option value="selection">Sélection</option>
                                       <option value="pourcentage">Pourcentage</option>
                                       <option value="signe">Signe</option>
                                       <option value="chiffre">Chiffre</option>
                                    </select>
                                 </div>

                                 <div v-if="form.cotationType === 'selection'" class="flex flex-col gap-2">
                                    <label class="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Options (séparées par des virgules)</label>
                                    <input v-model="form.optionsText" type="text" placeholder="Ex: Faible, Moyen, Élevé"
                                       class="w-full h-12 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-5 text-sm font-bold outline-none focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary transition-all dark:text-white" />
                                 </div>

                                 <div v-if="form.cotationType === 'chiffre' || form.cotationType === 'pourcentage'" class="flex flex-col gap-2">
                                    <label class="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Cote maximum</label>
                                    <input v-model.number="form.coteMaximum" type="number" min="0" step="1" placeholder="100"
                                       class="w-full h-12 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-5 text-sm font-bold outline-none focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary transition-all dark:text-white" />
                                 </div>

                                 <div class="flex justify-end gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                                    <button type="button" @click="closeModal"
                                       class="px-6 py-3 text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-slate-600 transition-colors">
                                       Annuler
                                    </button>
                                    <button type="submit"
                                       class="px-8 py-3 bg-amani-primary text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-amani-primary/20 hover:bg-amani-primary/90 active:scale-95 transition-all">
                                       {{ isEdit ? 'Mettre à jour' : 'Enregistrer' }}
                                    </button>
                                 </div>
                              </form>
                           </div>
                        </template>
                     </Modal>

                     <Modal v-if="showDeleteModal" @close="showDeleteModal = false">
                        <template #body>
                           <div class="relative w-full max-w-[480px] overflow-y-auto rounded-xl bg-white dark:bg-slate-900 p-6 shadow-2xl ring-1 ring-slate-100 dark:ring-slate-800">
                              <div class="w-20 h-20 bg-red-50 dark:bg-red-500/10 text-red-500 rounded-xl flex items-center justify-center mx-auto mb-6 border-4 border-white dark:border-slate-800 shadow-lg">
                                 <AlertTriangle class="w-10 h-10" />
                              </div>
                              <h3 class="text-xl font-black text-slate-800 dark:text-white uppercase tracking-tight text-center">Supprimer ?</h3>
                              <p class="text-sm text-slate-500 mt-3 text-center leading-relaxed font-medium">
                                 Êtes-vous sûr de vouloir supprimer <strong class="text-slate-800 dark:text-white">{{ deleteTarget?.nom }}</strong> ?<br />
                                 Cette action est irréversible.
                              </p>
                              <div class="grid grid-cols-2 gap-4 mt-8">
                                 <button @click="showDeleteModal = false"
                                    class="py-3.5 bg-slate-100 dark:bg-slate-800 text-slate-500 font-black rounded-xl uppercase text-[10px] tracking-widest hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">
                                    Annuler
                                 </button>
                                 <button @click="executeDelete"
                                    class="py-3.5 bg-red-500 text-white font-black rounded-xl uppercase text-[10px] tracking-widest shadow-lg shadow-red-500/20 hover:bg-red-600 active:scale-95 transition-all">
                                    Supprimer
                                 </button>
                              </div>
                           </div>
                        </template>
                     </Modal>

                  </div>

                  <!-- ==================== TAB 2: BASE ==================== -->
                  <div v-if="activeTab === 'base'" class="animate-in fade-in slide-up duration-700">

                     <section class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl p-6">
                        <div class="flex items-center gap-2 mb-4">
                           <div class="w-7 h-7 bg-indigo-500/10 rounded-lg flex items-center justify-center">
                              <Filter class="w-4 h-4 text-indigo-500" />
                           </div>
                           <span class="text-[9px] font-black uppercase text-slate-400 tracking-wider">Filtrer par type</span>
                        </div>
                        <div class="flex flex-wrap gap-2">
                           <button v-for="t in typeOptions" :key="t.value" @click="selectedType = t.value"
                              :class="selectedType === t.value
                                 ? 'bg-amani-primary text-white shadow-md shadow-amani-primary/20 ring-2 ring-amani-primary/30'
                                 : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'"
                              class="px-4 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all flex items-center gap-2">
                              <component :is="t.icon" class="w-3.5 h-3.5" /> {{ t.label }}
                           </button>
                           <button @click="selectedType = ''"
                              :class="!selectedType
                                 ? 'bg-amani-primary text-white shadow-md shadow-amani-primary/20 ring-2 ring-amani-primary/30'
                                 : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'"
                              class="px-4 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all">
                              Tous
                           </button>
                        </div>
                     </section>

                     <section class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl overflow-hidden">
                        <div class="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
                           <div class="flex items-center gap-3">
                              <Table class="w-5 h-5 text-amani-primary" />
                              <span class="text-[10px] font-black uppercase text-slate-600 dark:text-slate-300">Entrées</span>
                              <span class="text-[8px] font-bold text-slate-400">({{ filteredEntries.length }})</span>
                           </div>
                           <button @click="showForm = !showForm"
                              class="px-4 py-2 bg-amani-primary text-white rounded-xl text-[9px] font-black uppercase shadow-lg shadow-amani-primary/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-2">
                              <Plus class="w-3.5 h-3.5" />
                              {{ editingId ? 'Modifier' : 'Nouveau' }}
                           </button>
                        </div>
                        <div class="overflow-x-auto">
                           <table class="w-full border-collapse border-separate border-spacing-0">
                              <thead>
                                 <tr class="bg-slate-50 dark:bg-slate-800/50">
                                    <th class="px-6 py-4 text-left text-[9px] font-black uppercase tracking-widest text-slate-400">Type</th>
                                    <th class="px-6 py-4 text-left text-[9px] font-black uppercase tracking-widest text-slate-400">Univers</th>
                                    <th class="px-6 py-4 text-left text-[9px] font-black uppercase tracking-widest text-slate-400">Réf. Univers</th>
                                    <th class="px-6 py-4 text-left text-[9px] font-black uppercase tracking-widest text-slate-400">Produit</th>
                                    <th class="px-6 py-4 text-right text-[9px] font-black uppercase tracking-widest text-slate-400">Valeur</th>
                                    <th class="px-6 py-4 text-right text-[9px] font-black uppercase tracking-widest text-slate-400">Année</th>
                                    <th class="px-6 py-4 text-center text-[9px] font-black uppercase tracking-widest text-slate-400">Actions</th>
                                 </tr>
                              </thead>
                              <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                                 <tr v-for="entry in filteredEntries" :key="entry.id"
                                    class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-all">
                                    <td class="px-6 py-4">
                                       <span class="px-2.5 py-1.5 rounded-lg text-[8px] font-black uppercase border"
                                          :class="getTypeBadge(entry.type)">
                                          {{ getTypeLabel(entry.type) }}
                                       </span>
                                    </td>
                                    <td class="px-6 py-4 text-[10px] font-bold text-slate-600 dark:text-slate-400">{{ entry.universId || '-' }}</td>
                                    <td class="px-6 py-4 text-[10px] font-bold text-slate-600 dark:text-slate-400">{{ entry.universReferenceId || '-' }}</td>
                                    <td class="px-6 py-4 text-[10px] font-bold text-slate-600 dark:text-slate-400">{{ entry.produitId || '-' }}</td>
                                    <td class="px-6 py-4 text-right text-[10px] font-black text-slate-800 dark:text-white">{{ formatValue(entry.valeur) }}</td>
                                    <td class="px-6 py-4 text-right text-[10px] font-bold text-slate-600 dark:text-slate-400">{{ entry.annee }}</td>
                                    <td class="px-6 py-4">
                                       <div class="flex items-center justify-center gap-1">
                                          <button @click="editEntry(entry)" class="p-1.5 text-slate-300 hover:text-amani-primary rounded-lg hover:bg-amani-primary/10 transition-all">
                                             <Pencil class="w-3.5 h-3.5" />
                                          </button>
                                          <button @click="confirmDeleteBase(entry)" class="p-1.5 text-slate-300 hover:text-red-500 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-all">
                                             <Trash2 class="w-3.5 h-3.5" />
                                          </button>
                                       </div>
                                    </td>
                                 </tr>
                                 <tr v-if="filteredEntries.length === 0">
                                    <td colspan="7" class="px-6 py-16 text-center">
                                       <div class="flex flex-col items-center gap-4">
                                          <Inbox class="w-12 h-12 text-slate-200 dark:text-slate-700" />
                                          <span class="text-[10px] font-black text-slate-300 dark:text-slate-600 uppercase tracking-widest">Aucune entrée</span>
                                       </div>
                                    </td>
                                 </tr>
                              </tbody>
                           </table>
                        </div>
                     </section>

                     <transition name="slide">
                        <section v-if="showForm" class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl p-6">
                           <div class="flex items-center justify-between mb-6">
                              <div class="flex items-center gap-3">
                                 <div class="w-8 h-8 bg-amani-accent/10 rounded-lg flex items-center justify-center">
                                    <FileEdit class="w-4 h-4 text-amani-accent" />
                                 </div>
                                 <span class="text-[10px] font-black uppercase text-slate-600 dark:text-slate-300">
                                    {{ editingId ? "Modifier l'entrée" : 'Nouvelle entrée' }}
                                 </span>
                              </div>
                              <button @click="closeForm" class="p-1 text-slate-400 hover:text-slate-600 transition-colors">
                                 <X class="w-4 h-4" />
                              </button>
                           </div>
                           <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                              <div class="space-y-2">
                                 <label class="text-[9px] font-black uppercase text-slate-400 tracking-wider">Type</label>
                                 <select v-model="baseForm.type"
                                    class="w-full h-10 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 text-[10px] font-bold outline-none focus:ring-2 focus:ring-amani-primary/20">
                                    <option v-for="t in typeOptions" :key="t.value" :value="t.value">{{ t.label }}</option>
                                 </select>
                              </div>
                              <div v-if="requiresField('universId')" class="space-y-2">
                                 <label class="text-[9px] font-black uppercase text-slate-400 tracking-wider">Univers ID</label>
                                 <input v-model="baseForm.universId" placeholder="ex: UNIV-001"
                                    class="w-full h-10 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 text-[10px] font-bold outline-none focus:ring-2 focus:ring-amani-primary/20" />
                              </div>
                              <div v-if="requiresField('universReferenceId')" class="space-y-2">
                                 <label class="text-[9px] font-black uppercase text-slate-400 tracking-wider">Réf. Univers ID</label>
                                 <input v-model="baseForm.universReferenceId" placeholder="ex: REF-001"
                                    class="w-full h-10 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 text-[10px] font-bold outline-none focus:ring-2 focus:ring-amani-primary/20" />
                              </div>
                              <div v-if="requiresField('produitId')" class="space-y-2">
                                 <label class="text-[9px] font-black uppercase text-slate-400 tracking-wider">Produit ID</label>
                                 <input v-model="baseForm.produitId" placeholder="ex: PROD-001"
                                    class="w-full h-10 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 text-[10px] font-bold outline-none focus:ring-2 focus:ring-amani-primary/20" />
                              </div>
                              <div class="space-y-2">
                                 <label class="text-[9px] font-black uppercase text-slate-400 tracking-wider">Valeur</label>
                                 <input type="number" v-model.number="baseForm.valeur" placeholder="0"
                                    class="w-full h-10 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 text-[10px] font-bold outline-none focus:ring-2 focus:ring-amani-primary/20" />
                              </div>
                              <div class="space-y-2">
                                 <label class="text-[9px] font-black uppercase text-slate-400 tracking-wider">Année</label>
                                 <input type="number" v-model.number="baseForm.annee" :placeholder="new Date().getFullYear().toString()"
                                    class="w-full h-10 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 text-[10px] font-bold outline-none focus:ring-2 focus:ring-amani-primary/20" />
                              </div>
                           </div>
                           <div class="flex items-center gap-3 mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                              <button @click="submitForm"
                                 class="px-8 py-3 bg-amani-primary text-white rounded-xl text-[10px] font-black uppercase shadow-lg shadow-amani-primary/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-2">
                                 <Save class="w-4 h-4" />
                                 {{ editingId ? 'Mettre à jour' : 'Ajouter' }}
                              </button>
                              <button @click="closeForm"
                                 class="px-6 py-3 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl text-[10px] font-black uppercase border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all">
                                 Annuler
                              </button>
                           </div>
                        </section>
                     </transition>

                     <transition name="modal">
                        <div v-if="deleteTarget" class="fixed inset-0 flex items-center justify-center z-50 bg-black/40 backdrop-blur-sm">
                           <div class="bg-white dark:bg-slate-900 rounded-2xl border border-white dark:border-slate-800 shadow-3xl p-8 max-w-sm w-full mx-4 animate-in zoom-in-95 duration-200">
                              <div class="flex items-center gap-4 mb-6">
                                 <div class="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center">
                                    <AlertTriangle class="w-6 h-6 text-red-500" />
                                 </div>
                                 <div>
                                    <h3 class="text-sm font-black text-slate-800 dark:text-white uppercase">Confirmer</h3>
                                    <p class="text-[9px] font-bold text-slate-400 mt-1">Supprimer cette entrée ?</p>
                                 </div>
                              </div>
                              <div class="flex gap-3">
                                 <button @click="deleteTarget = null"
                                    class="flex-1 py-3 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl text-[10px] font-black uppercase hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">
                                    Annuler
                                 </button>
                                  <button @click="executeDelete"
                                    class="flex-1 py-3 bg-red-500 text-white rounded-xl text-[10px] font-black uppercase hover:bg-red-600 transition-all flex items-center justify-center gap-2">
                                    <Trash2 class="w-4 h-4" /> Supprimer
                                 </button>
                              </div>
                           </div>
                        </div>
                     </transition>

                  </div>

               </div>
            </div>
         </main>

         <transition name="toast">
            <div v-if="toast.show"
               class="fixed bottom-8 right-8 px-6 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl shadow-2xl text-[10px] font-black uppercase flex items-center gap-3 z-50">
               <CheckCircle class="w-4 h-4" />
               {{ toast.message }}
            </div>
         </transition>
      </div>
   </AdminLayout>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import AdminLayout from "@/components/layout/AdminLayout.vue"
import Modal from "@/components/profile/Modal.vue"
import {
   Variable, Plus as PlusIcon, Trash2, Pencil, ListOrdered,
   CheckCircle, AlertTriangle, X,
   Filter, Table, Save, Plus, FileEdit, Inbox, BarChart3
} from 'lucide-vue-next'
import { useSimmStore } from '@/composables/useSimmStore'
import type { Invariable, CotationType, InvariableBase } from '@/types/simm'

defineOptions({ name: 'SimmInvariables' })

const store = useSimmStore()
const { invariables, addInvariable, updateInvariable, removeInvariable } = store

const activeTab = ref('cotation')
const tabs = [
   { id: 'cotation', label: 'Cotation', icon: ListOrdered },
   { id: 'base', label: 'Base', icon: BarChart3 },
]

/* ------------------------------------------------------------------ */
/*  Cotation Tab                                                      */
/* ------------------------------------------------------------------ */

const showModal = ref(false)
const showDeleteModal = ref(false)
const isEdit = ref(false)
const editId = ref<string | null>(null)
const deleteTarget = ref<Invariable | null>(null)

interface InvariableForm {
   nom: string
   entiteType: Invariable['entiteType']
   entiteId: string
   cotationType: CotationType
   optionsText: string
   coteMaximum: number | undefined
}

const form = reactive<InvariableForm>({
   nom: '',
   entiteType: 'produit',
   entiteId: '',
   cotationType: 'selection',
   optionsText: '',
   coteMaximum: undefined,
})

const toast = reactive({ show: false, message: '', timer: 0 })

function showToast(msg: string) {
   toast.message = msg
   toast.show = true
   clearTimeout(toast.timer)
   toast.timer = window.setTimeout(() => { toast.show = false }, 2500)
}

function resetForm() {
   form.nom = ''
   form.entiteType = 'produit'
   form.entiteId = ''
   form.cotationType = 'selection'
   form.optionsText = ''
   form.coteMaximum = undefined
   editId.value = null
   isEdit.value = false
}

function openCreateModal() {
   resetForm()
   showModal.value = true
}

function openEditModal(inv: Invariable) {
   form.nom = inv.nom
   form.entiteType = inv.entiteType
   form.entiteId = inv.entiteId
   form.cotationType = inv.cotation.type
   form.optionsText = (inv.cotation.options ?? []).join(', ')
   form.coteMaximum = inv.cotation.coteMaximum
   editId.value = inv.id
   isEdit.value = true
   showModal.value = true
}

function closeModal() {
   showModal.value = false
   resetForm()
}

function saveInvariable() {
   const cotation: Invariable['cotation'] = {
      type: form.cotationType,
      ...(form.cotationType === 'selection'
         ? { options: form.optionsText.split(',').map(s => s.trim()).filter(Boolean) }
         : {}),
      ...((form.cotationType === 'chiffre' || form.cotationType === 'pourcentage') && form.coteMaximum !== undefined
         ? { coteMaximum: form.coteMaximum }
         : {}),
   }

   if (isEdit.value && editId.value) {
      updateInvariable(editId.value, { nom: form.nom, entiteType: form.entiteType, entiteId: form.entiteId, cotation })
      showToast('Invariable mis à jour')
   } else {
      addInvariable({ nom: form.nom, entiteType: form.entiteType, entiteId: form.entiteId, cotation })
      showToast('Invariable créé')
   }

   closeModal()
}

function confirmDelete(inv: Invariable) {
   deleteTarget.value = inv
   showDeleteModal.value = true
}

function executeDelete() {
   if (deleteTarget.value) {
      removeInvariable(deleteTarget.value.id)
      showToast(`"${deleteTarget.value.nom}" supprimé`)
   }
   showDeleteModal.value = false
   deleteTarget.value = null
}

const entiteTypeLabels: Record<Invariable['entiteType'], string> = {
   produit: 'Produit',
   domaine: 'Domaine',
   entreprise: 'Entreprise',
   questionnaire: 'Questionnaire',
   universReference: 'Réf. Univers',
}

function entiteTypeLabel(type: Invariable['entiteType']): string {
   return entiteTypeLabels[type] ?? type
}

const entiteTypeBadgeClasses: Record<Invariable['entiteType'], string> = {
   produit: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800',
   domaine: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800',
   entreprise: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800',
   questionnaire: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800',
   universReference: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 border border-purple-200 dark:border-purple-800',
}

function entiteTypeBadge(type: Invariable['entiteType']): string {
   return entiteTypeBadgeClasses[type] ?? ''
}

const cotationTypeLabels: Record<CotationType, string> = {
   selection: 'Sélection',
   pourcentage: 'Pourcentage',
   signe: 'Signe',
   chiffre: 'Chiffre',
}

function cotationTypeLabel(type: CotationType): string {
   return cotationTypeLabels[type] ?? type
}

/* ------------------------------------------------------------------ */
/*  Base Tab                                                          */
/* ------------------------------------------------------------------ */

const typeLabels: Record<InvariableBase['type'], string> = {
   demandeMarche: 'Demande du marché',
   previsionMarche: 'Prévision du marché',
   marchePotentiel: 'Marché potentiel',
   marcheDisponible: 'Marché disponible',
   marcheVise: 'Marché visé',
   marcheTouche: 'Marché touché',
   partMarche: 'Part de marché',
   demandeEntreprise: "Demande de l'entreprise",
   marcheMinimal: 'Marché minimal',
}

const typeOptions = [
   { value: 'demandeMarche', label: 'Demande du marché', icon: BarChart3 },
   { value: 'previsionMarche', label: 'Prévision du marché', icon: BarChart3 },
   { value: 'marchePotentiel', label: 'Marché potentiel', icon: BarChart3 },
   { value: 'marcheDisponible', label: 'Marché disponible', icon: BarChart3 },
   { value: 'marcheVise', label: 'Marché visé', icon: BarChart3 },
   { value: 'marcheTouche', label: 'Marché touché', icon: BarChart3 },
   { value: 'partMarche', label: 'Part de marché', icon: BarChart3 },
   { value: 'demandeEntreprise', label: "Demande de l'entreprise", icon: BarChart3 },
   { value: 'marcheMinimal', label: 'Marché minimal', icon: BarChart3 },
]

const fieldRequirements: Record<InvariableBase['type'], { universId: boolean; universReferenceId: boolean; produitId: boolean }> = {
   demandeMarche: { universId: true, universReferenceId: true, produitId: false },
   previsionMarche: { universId: true, universReferenceId: true, produitId: false },
   marchePotentiel: { universId: true, universReferenceId: false, produitId: false },
   marcheDisponible: { universId: true, universReferenceId: false, produitId: false },
   marcheVise: { universId: false, universReferenceId: true, produitId: false },
   marcheTouche: { universId: false, universReferenceId: false, produitId: true },
   partMarche: { universId: false, universReferenceId: false, produitId: true },
   demandeEntreprise: { universId: false, universReferenceId: false, produitId: false },
   marcheMinimal: { universId: true, universReferenceId: true, produitId: true },
}

const selectedType = ref('')
const showForm = ref(false)
const editingId = ref<string | null>(null)
const deleteBaseTarget = ref<InvariableBase | null>(null)

const baseForm = reactive({
   type: 'demandeMarche' as InvariableBase['type'],
   universId: '',
   universReferenceId: '',
   produitId: '',
   valeur: 0,
   annee: new Date().getFullYear(),
})

const filteredEntries = computed(() => {
   let items = store.invariablesBase.value
   if (selectedType.value) {
      items = items.filter(i => i.type === selectedType.value)
   }
   return [...items].sort((a, b) => b.annee - a.annee)
})

function getTypeLabel(type: InvariableBase['type']): string {
   return typeLabels[type] || type
}

function getTypeBadge(type: InvariableBase['type']): string {
   const map: Record<string, string> = {
      demandeMarche: 'bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800',
      previsionMarche: 'bg-cyan-100 text-cyan-700 border-cyan-200 dark:bg-cyan-900/30 dark:text-cyan-400 dark:border-cyan-800',
      marchePotentiel: 'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800',
      marcheDisponible: 'bg-teal-100 text-teal-700 border-teal-200 dark:bg-teal-900/30 dark:text-teal-400 dark:border-teal-800',
      marcheVise: 'bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800',
      marcheTouche: 'bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-900/30 dark:text-orange-400 dark:border-orange-800',
      partMarche: 'bg-purple-100 text-purple-700 border-purple-200 dark:bg-purple-900/30 dark:text-purple-400 dark:border-purple-800',
      demandeEntreprise: 'bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-900/30 dark:text-rose-400 dark:border-rose-800',
      marcheMinimal: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-700/30 dark:text-slate-400 dark:border-slate-600',
   }
   return map[type] || 'bg-slate-100 text-slate-700 border-slate-200'
}

function requiresField(field: keyof typeof fieldRequirements.demandeMarche): boolean {
   return fieldRequirements[baseForm.type]?.[field] ?? false
}

function formatValue(val: number): string {
   return new Intl.NumberFormat('fr-FR').format(val)
}

function editEntry(entry: InvariableBase) {
   editingId.value = entry.id
   baseForm.type = entry.type
   baseForm.universId = entry.universId || ''
   baseForm.universReferenceId = entry.universReferenceId || ''
   baseForm.produitId = entry.produitId || ''
   baseForm.valeur = entry.valeur
   baseForm.annee = entry.annee
   showForm.value = true
}

function confirmDeleteBase(entry: InvariableBase) {
   if (window.confirm(`Supprimer cette entrée "${entry.type}" ?`)) {
      store.removeInvariableBase(entry.id)
   }
}

function submitForm() {
   const data = {
      type: baseForm.type,
      valeur: baseForm.valeur,
      annee: baseForm.annee,
      universId: requiresField('universId') ? baseForm.universId || undefined : undefined,
      universReferenceId: requiresField('universReferenceId') ? baseForm.universReferenceId || undefined : undefined,
      produitId: requiresField('produitId') ? baseForm.produitId || undefined : undefined,
   }

   if (editingId.value) {
      store.updateInvariableBase(editingId.value, data)
   } else {
      store.addInvariableBase(data)
   }
   closeForm()
}

function closeForm() {
   showForm.value = false
   editingId.value = null
   baseForm.type = 'demandeMarche'
   baseForm.universId = ''
   baseForm.universReferenceId = ''
   baseForm.produitId = ''
   baseForm.valeur = 0
   baseForm.annee = new Date().getFullYear()
}
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
   width: 6px;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
   background: #3F5EB520;
   border-radius: 12px;
}
.slide-enter-active,
.slide-leave-active {
   transition: all 0.35s ease;
}
.slide-enter-from,
.slide-leave-to {
   opacity: 0;
   transform: translateY(-16px);
}
.modal-enter-active,
.modal-leave-active {
   transition: all 0.2s ease;
}
.modal-enter-from,
.modal-leave-to {
   opacity: 0;
}
.toast-enter-active,
.toast-leave-active {
   transition: all 0.3s ease;
}
.toast-enter-from,
.toast-leave-to {
   opacity: 0;
   transform: translateY(16px);
}
</style>
