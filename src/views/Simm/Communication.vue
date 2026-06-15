<template>
   <AdminLayout>
      <div class="h-screen w-full bg-slate-50 dark:bg-slate-950 flex flex-col overflow-hidden font-inter transition-colors duration-500">
         <!-- Premium Header -->
         <header class="h-32 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-b border-white dark:border-slate-800 flex items-center justify-between px-8 shrink-0 z-20 shadow-xl relative">
            <div class="absolute inset-0 bg-gradient-to-r from-amani-primary/5 to-transparent pointer-events-none"></div>
            <div class="flex items-center gap-6 relative z-10">
               <div class="w-16 h-16 bg-amani-primary rounded-xl flex items-center justify-center shadow-2xl shadow-amani-primary/20 transform rotate-3">
                  <div class="relative">
                     <MessageSquare class="w-7 h-7 text-white absolute -left-3 -top-2" />
                     <TrendingUp class="w-6 h-6 text-white absolute left-1 top-1" />
                  </div>
               </div>
               <div>
                  <div class="flex items-center gap-3 mb-2">
                     <span class="px-3 py-1 bg-amani-primary/10 text-amani-primary rounded-xl text-[9px] font-black uppercase border border-amani-primary/20">SIMM v2.0</span>
                     <span class="text-[9px] text-slate-400 font-black uppercase tracking-[0.2em]">Communication & Investissements</span>
                  </div>
                  <h1 class="text-3xl font-black font-poppins uppercase tracking-tighter leading-none text-amani-primary dark:text-white">
                     Communication <span class="text-amani-accent">&</span> Investissements
                  </h1>
               </div>
            </div>
         </header>

         <!-- Main Surface -->
         <main class="flex-1 overflow-y-auto custom-scrollbar relative">
            <div class="absolute top-0 right-0 w-1/3 h-1/3 bg-amani-primary/5 blur-[120px] rounded-xl pointer-events-none"></div>
            <div class="absolute bottom-0 left-0 w-1/4 h-1/4 bg-amani-accent/5 blur-[100px] rounded-xl pointer-events-none"></div>
            <div class="p-8">
               <div class="max-w-[1600px] mx-auto space-y-8 pb-20">

                  <!-- Tabs -->
                  <div class="flex gap-2">
                     <button @click="activeTab = 'communication'"
                        :class="activeTab === 'communication'
                           ? 'bg-amani-primary text-white shadow-md shadow-amani-primary/20 ring-2 ring-amani-primary/30'
                           : 'bg-white/70 dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 border border-white dark:border-slate-800'"
                        class="px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-2 backdrop-blur-xl shadow-xl">
                        <MessageSquare class="w-4 h-4" />
                        Communication
                     </button>
                     <button @click="activeTab = 'investissements'"
                        :class="activeTab === 'investissements'
                           ? 'bg-amani-primary text-white shadow-md shadow-amani-primary/20 ring-2 ring-amani-primary/30'
                           : 'bg-white/70 dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 border border-white dark:border-slate-800'"
                        class="px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-2 backdrop-blur-xl shadow-xl">
                        <TrendingUp class="w-4 h-4" />
                        Investissements
                     </button>
                  </div>

                  <!-- ======================= TAB: COMMUNICATION ======================= -->
                  <template v-if="activeTab === 'communication'">

                     <!-- Entity Selector -->
                     <section class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl p-6 space-y-5">
                        <div>
                           <div class="flex items-center gap-2 mb-3">
                              <div class="w-7 h-7 bg-amber-500/10 rounded-lg flex items-center justify-center">
                                 <Filter class="w-4 h-4 text-amber-500" />
                              </div>
                              <span class="text-[9px] font-black uppercase text-slate-400 tracking-wider">Type d'Entité</span>
                           </div>
                           <div class="flex flex-wrap gap-2">
                              <button v-for="et in entityTypes" :key="et.value" @click="selectEntityType(et.value)"
                                 :class="selectedEntityType === et.value
                                    ? 'bg-amani-primary text-white shadow-md shadow-amani-primary/20 ring-2 ring-amani-primary/30'
                                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'"
                                 class="px-4 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all flex items-center gap-2">
                                 <component :is="et.icon" class="w-3.5 h-3.5" /> {{ et.label }}
                              </button>
                           </div>
                        </div>
                        <div>
                           <div class="flex items-center gap-2 mb-3">
                              <div class="w-7 h-7 bg-indigo-500/10 rounded-lg flex items-center justify-center">
                                 <Tag class="w-4 h-4 text-indigo-500" />
                              </div>
                              <span class="text-[9px] font-black uppercase text-slate-400 tracking-wider">{{ entityTypeLabel }}</span>
                           </div>
                           <div class="flex flex-wrap gap-2">
                              <button v-for="ent in entityOptionsByType" :key="ent" @click="selectedEntityId = ent"
                                 :class="selectedEntityId === ent
                                    ? 'bg-amani-primary text-white shadow-md shadow-amani-primary/20 ring-2 ring-amani-primary/30'
                                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'"
                                 class="px-4 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all flex items-center gap-2">
                                 <Box class="w-3.5 h-3.5" /> {{ ent }}
                              </button>
                           </div>
                        </div>
                     </section>

                     <!-- Communication List -->
                     <section class="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
                        <div class="flex items-center gap-6">
                           <div class="w-14 h-14 bg-amani-primary text-white rounded-xl flex items-center justify-center shadow-2xl shadow-amani-primary/20">
                              <MessageSquare class="w-7 h-7" />
                           </div>
                           <div>
                              <h2 class="text-4xl font-black font-poppins uppercase tracking-tighter text-amani-primary dark:text-white leading-none">
                                 Communications <span class="text-amani-accent">Enregistrées</span>
                              </h2>
                              <p class="text-[10px] text-slate-400 uppercase font-black tracking-[0.4em] mt-3 flex items-center gap-2">
                                 <span class="w-2 h-2 bg-amani-accent rounded-full animate-pulse"></span>
                                 {{ filteredCommunications.length }} message{{ filteredCommunications.length > 1 ? 's' : '' }}
                              </p>
                           </div>
                        </div>

                        <div v-if="filteredCommunications.length === 0"
                           class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl p-12 text-center">
                           <MessageSquare class="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
                           <p class="text-[10px] font-black uppercase text-slate-400">Aucune communication pour cette entité</p>
                        </div>

                        <div v-for="comm in filteredCommunications" :key="comm.id"
                           class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl overflow-hidden">
                           <div class="p-5">
                              <div class="flex items-start justify-between gap-4">
                                 <div class="flex-1 min-w-0">
                                    <p class="text-[10px] text-slate-600 dark:text-slate-300 whitespace-pre-line leading-relaxed">{{ comm.contenu }}</p>
                                 </div>
                                 <div class="flex items-center gap-2 shrink-0">
                                    <button @click="confirmDelete(comm)"
                                       class="p-2 text-slate-400 hover:text-red-500 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-all">
                                       <Trash2 class="w-4 h-4" />
                                    </button>
                                 </div>
                              </div>
                              <div class="flex items-center gap-3 mt-3">
                                 <Calendar class="w-3.5 h-3.5 text-slate-400" />
                                 <span class="text-[8px] font-bold text-slate-400">{{ formatDate(comm.date) }}</span>
                              </div>
                           </div>
                        </div>
                     </section>

                     <!-- Add Communication -->
                     <section v-if="selectedEntityId" class="animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150">
                        <div class="flex items-center gap-6 mb-6">
                           <div class="w-14 h-14 bg-amani-accent text-white rounded-xl flex items-center justify-center shadow-2xl shadow-amani-accent/20">
                              <PlusIcon class="w-7 h-7" />
                           </div>
                           <div>
                              <h2 class="text-4xl font-black font-poppins uppercase tracking-tighter text-amani-primary dark:text-white leading-none">
                                 Nouvelle <span class="text-amani-accent">Communication</span>
                              </h2>
                              <p class="text-[10px] text-slate-400 uppercase font-black tracking-[0.4em] mt-3 flex items-center gap-2">
                                 <span class="w-2 h-2 bg-amani-primary rounded-full animate-pulse"></span>
                                 Ajouter un message à {{ selectedEntityId }}
                              </p>
                           </div>
                        </div>

                        <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl p-6 space-y-4">
                           <div>
                              <label class="text-[9px] font-black uppercase text-slate-400 tracking-wider mb-2 block">Contenu</label>
                              <textarea v-model="newContent" rows="4" placeholder="Saisissez le contenu de la communication..."
                                 class="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-[10px] outline-none focus:ring-1 focus:ring-indigo-500/30 placeholder:text-slate-300 dark:placeholder:text-slate-600 resize-none"></textarea>
                           </div>
                           <div>
                              <label class="text-[9px] font-black uppercase text-slate-400 tracking-wider mb-2 block">Date</label>
                              <input v-model="newDate" type="date"
                                 class="h-10 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 text-[10px] font-bold outline-none focus:ring-1 focus:ring-indigo-500/30" />
                           </div>
                           <div class="flex justify-end">
                              <button @click="addCommunicationHandler"
                                 :disabled="!canAdd"
                                 class="px-6 py-3 bg-amani-primary text-white rounded-xl text-[10px] font-black uppercase shadow-2xl shadow-amani-primary/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100">
                                 <Send class="w-4 h-4" />
                                 Enregistrer
                              </button>
                           </div>
                        </div>
                     </section>

                  </template>

                  <!-- ======================= TAB: INVESTISSEMENTS ======================= -->
                  <template v-if="activeTab === 'investissements'">

                     <!-- Header Action -->
                     <div class="flex justify-end">
                        <button @click="openCreateModal"
                           class="px-6 py-3 bg-amani-primary text-white rounded-xl text-[10px] font-black uppercase shadow-2xl shadow-amani-primary/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-2">
                           <PlusIcon class="w-4 h-4" />
                           Nouvel Investissement
                        </button>
                     </div>

                     <!-- Stats Cards -->
                     <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div class="p-6 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl flex items-center gap-6 group">
                           <div class="w-14 h-14 bg-amani-primary/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                              <DollarSign class="w-7 h-7 text-amani-primary" />
                           </div>
                           <div>
                              <p class="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">Total Investi</p>
                              <h4 class="text-2xl font-black text-amani-primary dark:text-white tracking-tighter">{{ formatCurrency(totalInvesti) }}</h4>
                           </div>
                        </div>
                        <div class="p-6 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl flex items-center gap-6 group">
                           <div class="w-14 h-14 bg-emerald-500/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                              <BarChart3 class="w-7 h-7 text-emerald-500" />
                           </div>
                           <div>
                              <p class="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">Nombre d'investissements</p>
                              <h4 class="text-2xl font-black text-emerald-600 dark:text-emerald-400 tracking-tighter">{{ investissements.length }}</h4>
                           </div>
                        </div>
                        <div class="p-6 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl flex items-center gap-6 group">
                           <div class="w-14 h-14 bg-indigo-500/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                              <TrendingUp class="w-7 h-7 text-indigo-500" />
                           </div>
                           <div>
                              <p class="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">Investissement Moyen</p>
                              <h4 class="text-2xl font-black text-indigo-600 dark:text-indigo-400 tracking-tighter">{{ formatCurrency(investissementMoyen) }}</h4>
                           </div>
                        </div>
                     </div>

                     <!-- Investments Table -->
                     <section class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl overflow-hidden">
                        <div class="flex items-center gap-3 px-6 py-5 border-b border-slate-100 dark:border-slate-800">
                           <div class="w-8 h-8 bg-amani-primary/10 rounded-lg flex items-center justify-center">
                              <ListOrdered class="w-4 h-4 text-amani-primary" />
                           </div>
                           <span class="text-[10px] font-black uppercase text-slate-500 tracking-widest">Liste des Investissements</span>
                           <span class="text-[9px] font-bold text-slate-400 ml-auto">{{ investissements.length }} investissement(s)</span>
                        </div>

                        <div class="overflow-x-auto">
                           <table class="w-full text-left border-collapse">
                              <thead>
                                 <tr class="bg-slate-50/50 dark:bg-slate-800/30">
                                    <th class="px-6 py-4 text-[9px] font-black uppercase text-slate-400 tracking-[0.2em]">Libellé</th>
                                    <th class="px-6 py-4 text-[9px] font-black uppercase text-slate-400 tracking-[0.2em]">Montant</th>
                                    <th class="px-6 py-4 text-[9px] font-black uppercase text-slate-400 tracking-[0.2em]">Date</th>
                                    <th class="px-6 py-4 text-[9px] font-black uppercase text-slate-400 tracking-[0.2em]">Type</th>
                                    <th class="px-6 py-4 text-[9px] font-black uppercase text-slate-400 tracking-[0.2em]">Entreprise liée</th>
                                    <th class="px-6 py-4 text-[9px] font-black uppercase text-slate-400 tracking-[0.2em] text-right">Actions</th>
                                 </tr>
                              </thead>
                              <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                                 <tr v-for="item in investissements" :key="item.id"
                                    class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-all">
                                    <td class="px-6 py-4">
                                       <span class="text-[11px] font-semibold text-slate-600 dark:text-slate-300">{{ item.libelle }}</span>
                                    </td>
                                    <td class="px-6 py-4">
                                       <span class="text-[11px] font-black text-emerald-600 dark:text-emerald-400">{{ formatCurrency(item.montant) }}</span>
                                    </td>
                                    <td class="px-6 py-4">
                                       <span class="text-[10px] font-semibold text-slate-500 dark:text-slate-400">{{ formatDate(item.date) }}</span>
                                    </td>
                                    <td class="px-6 py-4">
                                       <span class="px-2.5 py-1 rounded-lg text-[8px] font-black uppercase"
                                          :class="typeBadgeClass(item.type)">
                                          {{ item.type }}
                                       </span>
                                    </td>
                                    <td class="px-6 py-4">
                                       <span class="px-2.5 py-1 rounded-lg text-[8px] font-black uppercase bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                                          {{ getEntrepriseName(item.entrepriseId) }}
                                       </span>
                                    </td>
                                    <td class="px-6 py-4">
                                       <div class="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all">
                                          <button @click="openEditModal(item)"
                                             class="p-2 text-slate-400 hover:text-amani-primary hover:bg-amani-primary/5 rounded-lg transition-all">
                                             <Pencil class="w-3.5 h-3.5" />
                                          </button>
                                          <button @click="confirmDeleteInvest(item)"
                                             class="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all">
                                             <Trash2 class="w-3.5 h-3.5" />
                                          </button>
                                       </div>
                                    </td>
                                 </tr>
                                 <tr v-if="investissements.length === 0">
                                    <td colspan="6" class="px-6 py-12 text-center">
                                       <div class="flex flex-col items-center gap-3">
                                          <TrendingUp class="w-10 h-10 text-slate-300 dark:text-slate-600" />
                                          <span class="text-[10px] font-black text-slate-400 uppercase">Aucun investissement enregistré</span>
                                          <button @click="openCreateModal"
                                             class="px-4 py-2 bg-amani-primary/10 text-amani-primary rounded-xl text-[9px] font-black uppercase hover:bg-amani-primary/20 transition-all">
                                             Ajouter le premier investissement
                                          </button>
                                       </div>
                                    </td>
                                 </tr>
                              </tbody>
                           </table>
                        </div>
                     </section>

                  </template>

               </div>
            </div>
         </main>

         <!-- ======================= DELETE COMMUNICATION CONFIRMATION MODAL ======================= -->
         <transition name="fade-scale">
            <div v-if="deleteTarget"
               class="fixed inset-0 backdrop-blur-xl bg-amani-primary/20 flex items-center justify-center z-[100]"
               @click.self="deleteTarget = null">
               <div class="bg-white/95 dark:bg-gray-900 rounded-xl p-6 w-full max-w-lg shadow-2xl border border-white dark:border-slate-800 relative overflow-hidden">
                  <div class="absolute top-0 left-0 w-full h-1.5 bg-red-500"></div>
                  <div class="flex items-center gap-4 mb-10">
                     <div class="w-14 h-14 bg-red-500 text-white rounded-xl flex items-center justify-center shadow-xl shadow-red-500/20">
                        <AlertTriangle class="w-7 h-7" />
                     </div>
                     <div>
                        <h3 class="text-2xl font-black uppercase tracking-tighter text-amani-primary dark:text-white leading-none">Confirmer</h3>
                        <p class="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-2">Supprimer cette communication ?</p>
                     </div>
                  </div>
                  <div class="bg-slate-50 dark:bg-slate-800 rounded-xl p-4 mb-6">
                     <p class="text-[10px] text-slate-600 dark:text-slate-300 line-clamp-3">{{ deleteTarget?.contenu }}</p>
                  </div>
                  <div class="flex gap-4">
                     <button @click="deleteTarget = null"
                        class="flex-1 h-14 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded-xl font-black uppercase text-[10px] tracking-widest hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">Annuler</button>
                     <button @click="executeDeleteComm"
                        class="flex-1 h-14 bg-red-500 text-white rounded-xl font-black uppercase text-[10px] tracking-widest shadow-xl shadow-red-500/20 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2">
                        <Trash2 class="w-4 h-4" /> Supprimer
                     </button>
                  </div>
               </div>
            </div>
         </transition>

         <!-- ======================= CREATE / EDIT INVESTISSEMENT MODAL ======================= -->
         <Modal v-if="showModal" @close="closeModal">
            <template #body>
               <div class="relative w-full max-w-[600px] overflow-y-auto rounded-xl bg-white dark:bg-slate-900 p-6 shadow-2xl ring-1 ring-slate-100 dark:ring-slate-800" style="max-height: 90vh;">
                  <div class="flex justify-between items-center mb-8">
                     <div>
                        <h3 class="text-2xl font-black uppercase text-slate-800 dark:text-white">
                           {{ isEdit ? 'Modifier' : 'Nouvel' }} Investissement
                        </h3>
                        <p class="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">
                           {{ isEdit ? 'Modifiez les informations de l\'investissement' : 'Enregistrez un nouvel investissement' }}
                        </p>
                     </div>
                     <button @click="closeModal"
                        class="p-2 bg-slate-100 dark:bg-slate-800 rounded-xl hover:text-red-500 transition-colors">
                        <XIcon class="w-5 h-5" />
                     </button>
                  </div>

                  <form @submit.prevent="saveInvestissement" class="space-y-6">
                     <div class="flex flex-col gap-2">
                        <label class="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Entreprise liée</label>
                        <select v-model="form.entrepriseId"
                           class="w-full h-12 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-5 text-sm font-bold outline-none focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary transition-all dark:text-white appearance-none cursor-pointer"
                           required>
                           <option value="" disabled>Sélectionnez une entreprise</option>
                           <option v-for="e in entreprises" :key="e.id" :value="e.id">{{ e.nom }}</option>
                        </select>
                     </div>

                     <div class="flex flex-col gap-2">
                        <label class="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Libellé</label>
                        <input v-model="form.libelle" type="text" placeholder="Ex: Acquisition nouvelle flotte de véhicules"
                           class="w-full h-12 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-5 text-sm font-bold outline-none focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary transition-all dark:text-white"
                           required />
                     </div>

                     <div class="grid grid-cols-2 gap-4">
                        <div class="flex flex-col gap-2">
                           <label class="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Montant</label>
                           <input v-model.number="form.montant" type="number" min="0" step="0.01" placeholder="0.00"
                              class="w-full h-12 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-5 text-sm font-bold outline-none focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary transition-all dark:text-white"
                              required />
                        </div>

                        <div class="flex flex-col gap-2">
                           <label class="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Date</label>
                           <input v-model="form.date" type="date"
                              class="w-full h-12 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-5 text-sm font-bold outline-none focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary transition-all dark:text-white"
                              required />
                        </div>
                     </div>

                     <div class="flex flex-col gap-2">
                        <label class="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Type d'investissement</label>
                        <select v-model="form.type"
                           class="w-full h-12 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-5 text-sm font-bold outline-none focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary transition-all dark:text-white appearance-none cursor-pointer"
                           required>
                           <option value="" disabled>Sélectionnez un type</option>
                           <option v-for="t in typeOptions" :key="t" :value="t">{{ t }}</option>
                        </select>
                     </div>

                     <div class="flex flex-col gap-2">
                        <label class="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Description (optionnelle)</label>
                        <textarea v-model="form.description" rows="3" placeholder="Décrivez l'investissement..."
                           class="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-5 py-3 text-sm font-bold outline-none focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary transition-all dark:text-white resize-none"></textarea>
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

         <!-- ======================= DELETE INVESTISSEMENT CONFIRMATION ======================= -->
         <Modal v-if="showDeleteModal" @close="showDeleteModal = false">
            <template #body>
               <div class="relative w-full max-w-[480px] overflow-y-auto rounded-xl bg-white dark:bg-slate-900 p-6 shadow-2xl ring-1 ring-slate-100 dark:ring-slate-800">
                  <div class="w-20 h-20 bg-red-50 dark:bg-red-500/10 text-red-500 rounded-xl flex items-center justify-center mx-auto mb-6 border-4 border-white dark:border-slate-800 shadow-lg">
                     <AlertTriangle class="w-10 h-10" />
                  </div>
                  <h3 class="text-xl font-black text-slate-800 dark:text-white uppercase tracking-tight text-center">Supprimer ?</h3>
                  <p class="text-sm text-slate-500 mt-3 text-center leading-relaxed font-medium">
                     Êtes-vous sûr de vouloir supprimer <strong class="text-slate-800 dark:text-white">{{ deleteTargetInvest?.libelle }}</strong> ?<br />
                     Cette action est irréversible.
                  </p>
                  <div class="grid grid-cols-2 gap-4 mt-8">
                     <button @click="showDeleteModal = false"
                        class="py-3.5 bg-slate-100 dark:bg-slate-800 text-slate-500 font-black rounded-xl uppercase text-[10px] tracking-widest hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">
                        Annuler
                     </button>
                     <button @click="executeDeleteInvest"
                        class="py-3.5 bg-red-500 text-white font-black rounded-xl uppercase text-[10px] tracking-widest shadow-lg shadow-red-500/20 hover:bg-red-600 active:scale-95 transition-all">
                        Supprimer
                     </button>
                  </div>
               </div>
            </template>
         </Modal>

         <!-- Toast -->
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
import { ref, computed, reactive, onMounted } from 'vue'
import AdminLayout from "@/components/layout/AdminLayout.vue"
import Modal from "@/components/profile/Modal.vue"
import {
   MessageSquare, TrendingUp, Plus as PlusIcon, Trash2, Pencil, ListOrdered,
   Send, Filter, Box, Tag, Calendar, CheckCircle, AlertTriangle,
   DollarSign, BarChart3, X as XIcon
} from 'lucide-vue-next'
import { useSimmStore } from '@/composables/useSimmStore'
import type { Communication } from '@/types/simm'

defineOptions({ name: 'SimmCommunicationInvestissements' })

/* ------------------------------------------------------------------ */
/*  Tab state                                                          */
/* ------------------------------------------------------------------ */

const activeTab = ref<'communication' | 'investissements'>('communication')

/* ================================================================== */
/*  COMMUNICATION                                                      */
/* ================================================================== */

const store = useSimmStore()

const entityTypes: { value: Communication['entiteType']; label: string; icon: unknown }[] = [
   { value: 'produit',    label: 'Produits',     icon: Box },
   { value: 'shop',       label: 'Shops',        icon: Tag },
   { value: 'entreprise', label: 'Entreprises',  icon: Filter },
]

const ENTITY_OPTIONS: Record<string, string[]> = {
   produit: ['Panneaux Solaires', 'Agroalimentaire', 'E-commerce', 'Produit Alpha', 'Produit Beta'],
   shop: ['Boutique Paris', 'Boutique Lyon', 'Boutique Marseille', 'Shop Online', 'Shop Pro'],
   entreprise: ['TechCorp', 'GreenEnergy', 'AgriFrance', 'LogiTrans', 'SantéPlus'],
}

const selectedEntityType = ref<Communication['entiteType']>('produit')
const selectedEntityId = ref('')
const newContent = ref('')
const newDate = ref(new Date().toISOString().split('T')[0])
const deleteTarget = ref<Communication | null>(null)

const entityTypeLabel = computed(() => {
   switch (selectedEntityType.value) {
      case 'produit': return 'Produits'
      case 'shop': return 'Shops'
      case 'entreprise': return 'Entreprises'
   }
})

const entityOptionsByType = computed(() => {
   return ENTITY_OPTIONS[selectedEntityType.value] || []
})

const filteredCommunications = computed(() => {
   if (!selectedEntityId.value) return []
   return store.communications.value.filter(
      (c: Communication) => c.entiteType === selectedEntityType.value && c.entiteId === selectedEntityId.value
   )
})

const canAdd = computed(() => newContent.value.trim() && newDate.value)

function selectEntityType(type: Communication['entiteType']) {
   selectedEntityType.value = type
   selectedEntityId.value = ''
}

function formatDate(iso: string) {
   try {
      return new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })
   } catch { return iso }
}

function addCommunicationHandler() {
   if (!canAdd.value) return
   store.addCommunication({
      entiteType: selectedEntityType.value,
      entiteId: selectedEntityId.value,
      contenu: newContent.value.trim(),
      date: new Date(newDate.value).toISOString(),
   })
   newContent.value = ''
   newDate.value = new Date().toISOString().split('T')[0]
   showToast('Communication ajoutée')
}

function confirmDelete(comm: Communication) {
   deleteTarget.value = comm
}

function executeDeleteComm() {
   if (!deleteTarget.value) return
   store.removeCommunication(deleteTarget.value.id)
   deleteTarget.value = null
   showToast('Communication supprimée')
}

/* ================================================================== */
/*  INVESTISSEMENTS                                                    */
/* ================================================================== */

interface Investissement {
   id: string
   libelle: string
   montant: number
   date: string
   type: TypeInvestissement
   entrepriseId: string
   description: string
}

type TypeInvestissement = 'Équipement' | 'Immobilier' | 'Logiciel' | 'Transport' | 'Autre'

interface InvestissementForm {
   libelle: string
   montant: number | undefined
   date: string
   type: TypeInvestissement | ''
   entrepriseId: string
   description: string
}

const STORAGE_KEY = 'kimia_investissements'

const typeOptions: TypeInvestissement[] = ['Équipement', 'Immobilier', 'Logiciel', 'Transport', 'Autre']

const entreprises = [
   { id: 'ent-001', nom: 'AMANI Corp' },
   { id: 'ent-002', nom: 'Mulose Corp' },
   { id: 'ent-003', nom: 'Global Shippers' },
   { id: 'ent-004', nom: 'TransLog Africa' },
   { id: 'ent-005', nom: 'Béton & Construction SARL' },
   { id: 'ent-006', nom: 'AgriFrais International' },
   { id: 'ent-007', nom: 'Tech Solutions RDC' },
]

const investissements = ref<Investissement[]>([])

const showModal = ref(false)
const showDeleteModal = ref(false)
const isEdit = ref(false)
const editId = ref<string | null>(null)
const deleteTargetInvest = ref<Investissement | null>(null)

const totalInvesti = computed(() =>
   investissements.value.reduce((sum, item) => sum + (Number(item.montant) || 0), 0)
)

const investissementMoyen = computed(() =>
   investissements.value.length > 0 ? totalInvesti.value / investissements.value.length : 0
)

let _idCounter = 0

function uid(prefix: string) {
   return prefix + '-' + Date.now() + '-' + (++_idCounter)
}

function getEntrepriseName(id: string): string {
   return entreprises.find(e => e.id === id)?.nom ?? id
}

function formatCurrency(val: number): string {
   return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val)
}

function typeBadgeClass(type: string): Record<string, boolean> {
   return {
      'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800': type === 'Équipement',
      'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 border border-purple-200 dark:border-purple-800': type === 'Immobilier',
      'bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-800': type === 'Logiciel',
      'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800': type === 'Transport',
      'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700': type === 'Autre',
   }
}

const form = reactive<InvestissementForm>({
   libelle: '',
   montant: undefined,
   date: '',
   type: '',
   entrepriseId: '',
   description: '',
})

function resetForm() {
   form.libelle = ''
   form.montant = undefined
   form.date = ''
   form.type = ''
   form.entrepriseId = ''
   form.description = ''
   editId.value = null
   isEdit.value = false
}

function openCreateModal() {
   resetForm()
   showModal.value = true
}

function openEditModal(item: Investissement) {
   form.libelle = item.libelle
   form.montant = item.montant
   form.date = item.date.split('T')[0] || item.date
   form.type = item.type
   form.entrepriseId = item.entrepriseId
   form.description = item.description
   editId.value = item.id
   isEdit.value = true
   showModal.value = true
}

function closeModal() {
   showModal.value = false
   resetForm()
}

function saveInvestissement() {
   if (!form.libelle || form.montant === undefined || !form.date || !form.type || !form.entrepriseId) {
      showToast('Veuillez remplir tous les champs obligatoires')
      return
   }

   const data = {
      libelle: form.libelle.trim(),
      montant: form.montant,
      date: new Date(form.date).toISOString(),
      type: form.type as TypeInvestissement,
      entrepriseId: form.entrepriseId,
      description: form.description.trim(),
   }

   if (isEdit.value && editId.value) {
      const idx = investissements.value.findIndex(i => i.id === editId.value)
      if (idx >= 0) {
         investissements.value[idx] = { ...investissements.value[idx], ...data }
      }
      showToast('Investissement mis à jour')
   } else {
      investissements.value.push({ id: uid('inv'), ...data })
      showToast('Investissement ajouté')
   }

   persist()
   closeModal()
}

function confirmDeleteInvest(item: Investissement) {
   deleteTargetInvest.value = item
   showDeleteModal.value = true
}

function executeDeleteInvest() {
   if (deleteTargetInvest.value) {
      investissements.value = investissements.value.filter(i => i.id !== deleteTargetInvest.value!.id)
      showToast(`"${deleteTargetInvest.value.libelle}" supprimé`)
   }
   showDeleteModal.value = false
   deleteTargetInvest.value = null
   persist()
}

function persist() {
   localStorage.setItem(STORAGE_KEY, JSON.stringify(investissements.value))
}

function loadFromStorage() {
   try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
         investissements.value = JSON.parse(raw)
      }
   } catch {
      investissements.value = []
   }
}

/* ================================================================== */
/*  Toast (shared)                                                     */
/* ================================================================== */

const toast = reactive({ show: false, message: '', timer: 0 })

function showToast(msg: string) {
   toast.message = msg
   toast.show = true
   clearTimeout(toast.timer)
   toast.timer = window.setTimeout(() => { toast.show = false }, 2500)
}

/* ================================================================== */
/*  Init                                                               */
/* ================================================================== */

onMounted(() => {
   loadFromStorage()
})
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 5px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(63, 94, 181, 0.15); border-radius: 12px; }
.custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(246, 112, 67, 0.3); }

.fade-scale-enter-active,
.fade-scale-leave-active {
   transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.fade-scale-enter-from,
.fade-scale-leave-to {
   opacity: 0;
   transform: scale(0.95);
}
.toast-enter-active, .toast-leave-active {
   transition: all 0.3s ease;
}
.toast-enter-from, .toast-leave-to {
   opacity: 0;
   transform: translateY(16px);
}
</style>
