<template>
   <AdminLayout>
      <div class="min-h-screen w-full bg-slate-50 dark:bg-slate-950 flex flex-col font-inter transition-colors duration-500">
         <header class="h-24 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-b border-white dark:border-slate-800 flex items-center justify-between px-8 shrink-0 z-20 shadow-xl relative">
            <div class="absolute inset-0 bg-gradient-to-r from-amani-primary/5 to-transparent pointer-events-none"></div>
            <div class="flex items-center gap-5 relative z-10">
               <div class="w-14 h-14 bg-gradient-to-br from-violet-600 to-purple-600 rounded-xl flex items-center justify-center shadow-2xl shadow-violet-500/20">
                  <PackageSearch class="w-7 h-7 text-white" />
               </div>
               <div>
                  <div class="flex items-center gap-3 mb-1">
                     <router-link to="/Simm/IntelligenceCollecte" class="px-3 py-1 bg-amani-primary/10 text-amani-primary rounded-xl text-[9px] font-black uppercase border border-amani-primary/20 hover:bg-amani-primary/20 transition-all">Collecte</router-link>
                     <router-link to="/Simm/collecte/univers" class="px-3 py-1 bg-violet-500/10 text-violet-600 rounded-xl text-[9px] font-black uppercase border border-violet-500/20 hover:bg-violet-500/20 transition-all">Univers</router-link>
                     <span class="text-[9px] text-slate-400 font-black uppercase tracking-[0.2em]">Détail</span>
                  </div>
                  <h1 class="text-2xl font-black font-poppins uppercase tracking-tighter leading-none text-amani-primary dark:text-white">
                     {{ univers?.nom || 'Univers' }}
                  </h1>
               </div>
            </div>
         </header>

         <main class="flex-1 overflow-y-auto custom-scrollbar relative" v-if="univers">
            <!-- Navigation tabs -->
            <div class="sticky top-0 z-30 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 px-8 py-3 flex items-center gap-2 overflow-x-auto">
               <button v-for="t in tabs" :key="t.key" @click="currentTab = t.key"
                  :class="currentTab === t.key ? 'bg-violet-500 text-white shadow-lg shadow-violet-500/20' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-violet-600 dark:hover:text-violet-400'"
                  class="px-5 py-2.5 rounded-xl text-[8px] font-black uppercase tracking-widest transition-all flex items-center gap-2 shrink-0">
                  <component :is="t.icon" class="w-3.5 h-3.5" />
                  {{ t.label }}
               </button>
            </div>

            <div class="p-8">
               <div class="max-w-[1600px] mx-auto space-y-6 pb-20">
                  <!-- ========== TAB: INFO ========== -->
                  <div v-if="currentTab === 'info'" class="space-y-4">
                     <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl p-5">
                        <div class="flex items-start justify-between">
                           <div class="space-y-1">
                              <p class="text-[7px] font-black uppercase text-slate-400 tracking-wider">Description</p>
                              <p class="text-[11px] font-bold text-slate-800 dark:text-white">{{ univers.description || 'Aucune description' }}</p>
                           </div>
                           <button @click="editInfo"
                              class="px-3 py-1.5 bg-violet-500 text-white rounded-xl text-[8px] font-black uppercase tracking-wider hover:bg-violet-500/90 transition-all shadow-lg shadow-violet-500/20">
                              <Edit class="w-3 h-3 inline mr-1" /> Modifier
                           </button>
                        </div>
                     </div>
                     <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl p-5">
                        <h3 class="text-[9px] font-black uppercase tracking-widest text-slate-800 dark:text-white mb-3">
                           <Layers class="w-3.5 h-3.5 inline mr-1.5 text-cyan-500" />
                           Critères de segmentation
                        </h3>
                        <div class="flex flex-wrap gap-1.5" v-if="univers.criteresSegmentation?.length">
                           <span v-for="c in univers.criteresSegmentation" :key="c.nom"
                              class="px-2 py-1 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 rounded-lg text-[8px] font-bold">{{ c.nom }}</span>
                        </div>
                        <p v-else class="text-[10px] text-slate-400">Aucun critère défini</p>
                     </div>
                  </div>

                  <!-- ========== TAB: SEGMENTATION ========== -->
                  <div v-if="currentTab === 'segmentation'" class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl p-5">
                     <div class="flex items-center justify-between mb-4">
                        <h3 class="text-[9px] font-black uppercase tracking-widest text-slate-800 dark:text-white flex items-center gap-2">
                           <Target class="w-3.5 h-3.5 text-indigo-500" />
                           Segmentations
                        </h3>
                        <button @click="nouvelleSegmentation"
                           class="px-3 py-1.5 bg-indigo-500 text-white rounded-xl text-[8px] font-black uppercase tracking-wider hover:bg-indigo-500/90 transition-all flex items-center gap-1.5 shadow-lg shadow-indigo-500/20">
                           <Plus class="w-3 h-3" /> Nouvelle
                        </button>
                     </div>
                     <div v-if="getSegmentations().length" class="space-y-2">
                        <router-link v-for="s in getSegmentations()" :key="s.id"
                           :to="`/Segmentation/${s.id}`"
                           class="flex items-center justify-between px-4 py-3 bg-slate-50 dark:bg-slate-800 rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-900/10 transition-colors group">
                           <div class="flex items-center gap-3">
                              <PieChart class="w-4 h-4 text-indigo-400" />
                              <span class="text-[10px] font-bold text-slate-800 dark:text-white">{{ s.nom }}</span>
                           </div>
                           <div class="flex items-center gap-2">
                              <span class="text-[7px] text-slate-400">{{ s.steps?.length || 0 }} étapes</span>
                              <ArrowRight class="w-3 h-3 text-slate-300 group-hover:text-indigo-500 transition-colors" />
                           </div>
                        </router-link>
                     </div>
                     <p v-else class="text-[10px] text-slate-400 py-2">Aucune segmentation. Cliquez sur "Nouvelle" pour créer une segmentation géographique et démographique.</p>
                  </div>

                  <!-- ========== TAB: UCR ========== -->
                  <div v-if="currentTab === 'ucr'" class="space-y-4">
                     <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl p-5">
                        <div class="flex items-center justify-between mb-4">
                           <h3 class="text-[9px] font-black uppercase tracking-widest text-slate-800 dark:text-white flex items-center gap-2">
                              <Layers class="w-3.5 h-3.5 text-violet-500" />
                              Univers Concurrentiel de Référence
                           </h3>
                           <button @click="openUcrModal()"
                              class="px-3 py-1.5 bg-violet-500 text-white rounded-xl text-[8px] font-black uppercase tracking-wider hover:bg-violet-500/90 transition-all flex items-center gap-1.5 shadow-lg shadow-violet-500/20">
                              <Plus class="w-3 h-3" /> Nouvel UCR
                           </button>
                        </div>
                        <div v-if="ucrList.length" class="space-y-2">
                           <div v-for="ur in ucrList" :key="ur.id"
                              class="flex items-center justify-between px-4 py-3 bg-slate-50 dark:bg-slate-800 rounded-xl group">
                              <div class="flex-1">
                                 <div class="flex items-center gap-2">
                                    <Layers class="w-3.5 h-3.5 text-violet-500" />
                                    <p class="text-[10px] font-bold text-slate-800 dark:text-white">{{ ur.nom }}</p>
                                    <span class="px-1.5 py-0.5 rounded text-[6px] font-black uppercase bg-violet-500/10 text-violet-600">UCR</span>
                                 </div>
                                 <div class="flex flex-wrap gap-2 mt-1">
                                    <span class="text-[7px] text-slate-400">
                                       <span class="font-bold text-slate-500">{{ ur.produitIds?.length }}</span> produit(s)
                                    </span>
                                    <span v-if="ur.variables?.length" class="text-[7px] text-slate-400">
                                       <span class="font-bold text-slate-500">{{ ur.variables.length }}</span> variable(s)
                                    </span>
                                 </div>
                              </div>
                              <div class="flex items-center gap-1">
                                 <button @click="openUcrModal(ur)" title="Modifier"
                                    class="p-1.5 rounded-lg hover:bg-white dark:hover:bg-slate-700 text-slate-400 hover:text-violet-500 transition-all">
                                    <Edit class="w-3 h-3" />
                                 </button>
                                 <button @click="openUcrCotation(ur)" title="Coter"
                                    class="p-1.5 rounded-lg hover:bg-white dark:hover:bg-slate-700 text-slate-400 hover:text-amber-500 transition-all">
                                    <SlidersHorizontal class="w-3 h-3" />
                                 </button>
                                 <button @click="removeUcr(ur.id)" title="Supprimer"
                                    class="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-red-500 transition-all">
                                    <Trash2 class="w-3 h-3" />
                                 </button>
                              </div>
                           </div>
                        </div>
                        <p v-else class="text-[10px] text-slate-400 py-2">Aucun UCR. Cliquez sur "Nouvel UCR" pour en créer un.</p>
                     </div>
                  </div>

                  <!-- ========== TAB: CONCURRENTS ========== -->
                  <div v-if="currentTab === 'concurrents'" class="space-y-4">
                     <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl p-5">
                        <div class="flex items-center justify-between mb-4">
                           <h3 class="text-[9px] font-black uppercase tracking-widest text-slate-800 dark:text-white flex items-center gap-2">
                              <Building2 class="w-3.5 h-3.5 text-rose-500" />
                              Entreprises concurrentes
                           </h3>
                           <button @click="modals.lierConcurrent = true"
                              class="px-3 py-1.5 bg-rose-500 text-white rounded-xl text-[8px] font-black uppercase tracking-wider hover:bg-rose-500/90 transition-all flex items-center gap-1.5 shadow-lg shadow-rose-500/20">
                              <Link2 class="w-3 h-3" /> Lier une entreprise
                           </button>
                        </div>
                        <div v-if="getConcurrents().length" class="space-y-2">
                           <div v-for="ent in getConcurrents()" :key="ent.id"
                              class="flex items-center justify-between px-4 py-3 bg-slate-50 dark:bg-slate-800 rounded-xl group">
                              <div class="flex items-center gap-3">
                                 <div class="w-8 h-8 bg-rose-500/10 rounded-lg flex items-center justify-center">
                                    <Building2 class="w-4 h-4 text-rose-500" />
                                 </div>
                                 <div>
                                    <p class="text-[10px] font-bold text-slate-800 dark:text-white">{{ ent.nom }}</p>
                                    <p class="text-[7px] text-slate-400">{{ ent.siege }}</p>
                                 </div>
                              </div>
                              <div class="flex items-center gap-1">
                                 <button @click="openEntCotation(ent)" title="Coter"
                                    class="p-1.5 rounded-lg hover:bg-white dark:hover:bg-slate-700 text-slate-400 hover:text-amber-500 transition-all">
                                    <SlidersHorizontal class="w-3 h-3" />
                                 </button>
                                 <button @click="retirerConcurrent(ent.id)" title="Retirer"
                                    class="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-red-500 transition-all">
                                    <X class="w-3 h-3" />
                                 </button>
                              </div>
                           </div>
                        </div>
                        <p v-else class="text-[10px] text-slate-400 py-2">Aucune entreprise concurrente liée.</p>
                     </div>
                  </div>

                  <!-- ========== TAB: COTATION ========== -->
                  <div v-if="currentTab === 'cotation'" class="space-y-4">
                     <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl p-5">
                        <h3 class="text-[9px] font-black uppercase tracking-widest text-slate-800 dark:text-white mb-4 flex items-center gap-2">
                           <SlidersHorizontal class="w-3.5 h-3.5 text-amber-500" />
                           Cotations
                        </h3>
                        <div class="space-y-3">
                           <div v-for="inv in getInvars(univers.id)" :key="inv.id"
                              class="flex items-center justify-between px-4 py-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
                              <div class="flex items-center gap-2">
                                 <p class="text-[10px] font-bold text-slate-800 dark:text-white">{{ inv.nom }}</p>
                                 <span class="px-1.5 py-0.5 rounded text-[6px] font-black uppercase"
                                    :class="inv.cotation.type === 'chiffre' ? 'bg-blue-500/10 text-blue-500' : inv.cotation.type === 'selection' ? 'bg-purple-500/10 text-purple-500' : inv.cotation.type === 'pourcentage' ? 'bg-green-500/10 text-green-500' : 'bg-rose-500/10 text-rose-500'">{{ inv.cotation.type }}</span>
                              </div>
                              <div class="flex items-center gap-2">
                                 <template v-if="inv.cote !== undefined">
                                    <span class="text-[10px] font-black text-amber-600">{{ inv.cote }}</span>
                                    <span class="text-[8px] text-slate-400">/ {{ inv.cotation.coteMaximum || 10 }}</span>
                                 </template>
                                 <template v-else-if="inv.coteText">
                                    <span class="text-[10px] font-bold text-amber-600">{{ inv.coteText }}</span>
                                 </template>
                                 <button @click="retirerInv(univers.id, inv.id)"
                                    class="p-1 text-slate-300 hover:text-red-500 transition-colors">
                                    <Trash2 class="w-3 h-3" />
                                 </button>
                              </div>
                           </div>
                           <p v-if="!getInvars(univers.id).length" class="text-[10px] text-slate-400">Aucune cotation. Ajoutez des variables via le bouton ci-dessous.</p>
                        </div>
                        <button @click="openCotationModal()"
                           class="mt-4 w-full py-2.5 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl text-[9px] font-black uppercase text-slate-400 hover:text-amber-500 hover:border-amber-500/50 transition-all flex items-center justify-center gap-2">
                           <Plus class="w-3.5 h-3.5" /> Ajouter une variable de cotation
                        </button>
                     </div>
                  </div>

                   <!-- ========== TAB: ANALYSE ========== -->
                   <div v-if="currentTab === 'analyse'" class="space-y-6">
                      <div class="flex items-center justify-between">
                         <div>
                            <h2 class="text-lg font-black text-slate-800 dark:text-white font-poppins uppercase tracking-tighter">Analyse du Marché</h2>
                            <p class="text-[9px] text-slate-400 font-black mt-1 uppercase tracking-[0.2em]">PESTEL • SWOT • Matrice des Risques</p>
                         </div>
                         <button @click="initialiserAnalyse"
                            class="px-4 py-2 bg-amani-primary text-white rounded-xl text-[8px] font-black uppercase tracking-wider hover:bg-amani-primary/90 transition-all shadow-lg shadow-amani-primary/20 flex items-center gap-2"
                            v-if="!analyse">
                            <BarChart3 class="w-3.5 h-3.5" /> Initialiser l'analyse
                         </button>
                      </div>

                      <template v-if="analyse">
                         <!-- SECTION: ENVIRONNEMENT -->
                         <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl overflow-hidden">
                            <div class="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3">
                               <Globe class="w-5 h-5 text-emerald-500" />
                               <span class="text-[10px] font-black uppercase text-slate-700 dark:text-slate-300 tracking-wider font-poppins">Macro-environnement <span class="text-slate-400 normal-case">(PESTEL)</span></span>
                               <span class="ml-auto text-[8px] text-slate-400">Facteurs externes incontrôlables</span>
                            </div>
                            <div class="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                               <div v-for="cat in pestelCategories" :key="cat.key" class="p-4 rounded-xl border border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/30">
                                  <div class="flex items-center justify-between mb-3">
                                     <div class="flex items-center gap-2">
                                        <component :is="cat.icon" class="w-4 h-4" :class="cat.color" />
                                        <span class="text-[9px] font-black uppercase tracking-wider" :class="cat.textColor">{{ cat.label }}</span>
                                     </div>
                                     <button @click="ajouterFacteurPestel(cat.key)"
                                        class="p-1.5 text-slate-400 hover:text-amani-primary hover:bg-amani-primary/10 rounded-lg transition-all" title="Ajouter un facteur">
                                        <Plus class="w-3.5 h-3.5" />
                                     </button>
                                  </div>
                                  <div class="space-y-2">
                                     <div v-for="(f, fi) in getPestelFacteurs(cat.key)" :key="fi"
                                        class="flex items-start gap-2 p-2.5 bg-white dark:bg-slate-800 rounded-lg border border-slate-100 dark:border-slate-700 group">
                                        <div class="flex-1 min-w-0">
                                           <input v-model="f.facteur" type="text" placeholder="Facteur..."
                                              class="w-full text-[10px] font-bold text-slate-800 dark:text-slate-200 bg-transparent outline-none placeholder:text-slate-300" />
                                           <input v-model="f.description" type="text" placeholder="Description..."
                                              class="w-full text-[8px] text-slate-500 bg-transparent outline-none mt-1 placeholder:text-slate-300" />
                                        </div>
                                        <button @click="retirerFacteurPestel(cat.key, fi)"
                                           class="p-1 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all shrink-0">
                                           <X class="w-3 h-3" />
                                        </button>
                                     </div>
                                     <p v-if="getPestelFacteurs(cat.key).length === 0" class="text-[8px] text-slate-400 italic">Aucun facteur. Cliquez sur + pour ajouter.</p>
                                  </div>
                               </div>
                            </div>
                         </div>

                         <!-- SECTION: SWOT -->
                         <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl overflow-hidden">
                            <div class="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3">
                               <BarChart3 class="w-5 h-5 text-indigo-500" />
                               <span class="text-[10px] font-black uppercase text-slate-700 dark:text-slate-300 tracking-wider font-poppins">Micro-environnement <span class="text-slate-400 normal-case">(SWOT)</span></span>
                               <span class="ml-auto text-[8px] text-slate-400">Forces, Faiblesses, Opportunités, Menaces</span>
                            </div>
                            <div class="p-6 grid grid-cols-2 gap-4">
                               <div v-for="(swotCat, sk) in swotCategories" :key="sk" class="p-4 rounded-xl border" :class="swotCat.borderClass">
                                  <div class="flex items-center justify-between mb-3">
                                     <div class="flex items-center gap-2">
                                        <component :is="swotCat.icon" class="w-4 h-4" :class="swotCat.color" />
                                        <span class="text-[9px] font-black uppercase tracking-wider" :class="swotCat.textColor">{{ swotCat.label }}</span>
                                     </div>
                                     <button @click="ajouterItemSwot(swotCat.key)"
                                        class="p-1.5 text-slate-400 hover:text-amani-primary hover:bg-amani-primary/10 rounded-lg transition-all" title="Ajouter un élément">
                                        <Plus class="w-3.5 h-3.5" />
                                     </button>
                                  </div>
                                  <div class="space-y-1.5">
                                     <div v-for="(item, si) in getSwotItems(swotCat.key)" :key="si"
                                        class="flex items-center gap-2 p-2 bg-white dark:bg-slate-800 rounded-lg border border-slate-100 dark:border-slate-700 group">
                                        <input v-model="analyse.swot[swotCat.key][si]" type="text" :placeholder="'Élément...'"
                                           class="flex-1 text-[10px] font-bold text-slate-800 dark:text-slate-200 bg-transparent outline-none placeholder:text-slate-300" />
                                        <button @click="retirerItemSwot(swotCat.key, si)"
                                           class="p-1 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all">
                                           <X class="w-3 h-3" />
                                        </button>
                                     </div>
                                     <p v-if="getSwotItems(swotCat.key).length === 0" class="text-[8px] text-slate-400 italic">Aucun élément</p>
                                  </div>
                               </div>
                            </div>
                         </div>

                          <!-- SECTION: MATRICE FORCE × FAIBLESSE -->
                         <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl overflow-hidden">
                            <div class="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3">
                               <Shield class="w-5 h-5 text-rose-500" />
                               <span class="text-[10px] font-black uppercase text-slate-700 dark:text-slate-300 tracking-wider font-poppins">Matrice Force × Faiblesse</span>
                               <button @click="initialiserMatrice" v-if="!analyse.matriceRisques?.axes"
                                  class="ml-auto px-4 py-2 bg-amani-primary text-white rounded-xl text-[8px] font-black uppercase tracking-wider hover:bg-amani-primary/90 transition-all shadow-lg flex items-center gap-2">
                                  <BarChart3 class="w-3.5 h-3.5" /> Initialiser la matrice
                               </button>
                               <div v-else class="ml-auto flex items-center gap-3">
                                  <span class="text-[8px] text-slate-400">Cliquez sur la grille ou glissez les points</span>
                               </div>
                            </div>
                            <div v-if="analyse.matriceRisques?.axes" class="p-6 space-y-6">

                               <!-- Axes labels -->
                               <div class="grid grid-cols-2 gap-4">
                                  <div class="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
                                     <span class="text-[8px] font-black uppercase text-slate-400 tracking-wider shrink-0">Axe X</span>
                                     <input v-model="analyse.matriceRisques.axes.xMin" type="text" placeholder="Min (ex: Faible)"
                                        class="w-full p-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-[9px] font-bold outline-none focus:border-amani-primary placeholder:text-slate-300" />
                                     <span class="text-[8px] text-slate-400">→</span>
                                     <input v-model="analyse.matriceRisques.axes.xMax" type="text" placeholder="Max (ex: Fort)"
                                        class="w-full p-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-[9px] font-bold outline-none focus:border-amani-primary placeholder:text-slate-300" />
                                  </div>
                                  <div class="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
                                     <span class="text-[8px] font-black uppercase text-slate-400 tracking-wider shrink-0">Axe Y</span>
                                     <input v-model="analyse.matriceRisques.axes.yMin" type="text" placeholder="Min (ex: Faible)"
                                        class="w-full p-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-[9px] font-bold outline-none focus:border-amani-primary placeholder:text-slate-300" />
                                     <span class="text-[8px] text-slate-400">→</span>
                                     <input v-model="analyse.matriceRisques.axes.yMax" type="text" placeholder="Max (ex: Fort)"
                                        class="w-full p-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-[9px] font-bold outline-none focus:border-amani-primary placeholder:text-slate-300" />
                                  </div>
                                </div>

                                <!-- Toggle Ajout -->
                                <div class="flex items-center gap-2">
                                   <button @click="toggleFormulaireAjout"
                                      class="px-4 py-2 rounded-xl text-[8px] font-black uppercase tracking-wider transition-all flex items-center gap-2"
                                      :class="showAjoutForm ? 'bg-rose-500/10 text-rose-600 hover:bg-rose-500/20' : 'bg-amani-primary/10 text-amani-primary hover:bg-amani-primary/20'">
                                      <component :is="showAjoutForm ? X : Plus" class="w-3.5 h-3.5" />
                                      {{ showAjoutForm ? 'Fermer' : 'Ajouter un produit' }}
                                   </button>
                                   <span v-if="!showAjoutForm" class="text-[7px] text-slate-400">ou cliquez directement sur la grille</span>
                                </div>
                                <div v-if="showAjoutForm"
                                   class="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200">
                                   <div class="grid grid-cols-3 gap-3">
                                      <div class="space-y-1">
                                         <label class="text-[7px] font-black uppercase text-slate-400 tracking-wider block">Produit</label>
                                         <input v-model="positionForm.produit" type="text" placeholder="Nom"
                                            class="w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-[9px] font-bold outline-none focus:border-amani-primary placeholder:text-slate-300" />
                                      </div>
                                      <div class="space-y-1">
                                         <label class="text-[7px] font-black uppercase text-slate-400 tracking-wider block">Force X <span class="text-slate-300 normal-case">(-10 à 10)</span></label>
                                         <input v-model.number="positionForm.x" type="number" min="-10" max="10" step="0.5"
                                            class="w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-[9px] font-bold outline-none focus:border-amani-primary" />
                                      </div>
                                      <div class="space-y-1">
                                         <label class="text-[7px] font-black uppercase text-slate-400 tracking-wider block">Faiblesse Y <span class="text-slate-300 normal-case">(-10 à 10)</span></label>
                                         <input v-model.number="positionForm.y" type="number" min="-10" max="10" step="0.5"
                                            class="w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-[9px] font-bold outline-none focus:border-amani-primary" />
                                      </div>
                                   </div>
                                   <button @click="validerPosition"
                                      class="w-full py-2 bg-amani-primary text-white rounded-lg text-[8px] font-black uppercase tracking-wider hover:bg-amani-primary/90 transition-all flex items-center justify-center gap-2">
                                      <Plus class="w-3.5 h-3.5" /> Positionner
                                   </button>
                                </div>

                                <!-- Grid -->
                                <div class="relative select-none pt-7 pb-7 pl-10 pr-10" ref="matriceRef">
                                  <div class="relative w-full aspect-square max-w-[550px] mx-auto">
                                     <!-- Y axis label -->
                                     <div class="absolute -top-7 left-1/2 -translate-x-1/2 text-[9px] font-black uppercase text-slate-500 tracking-wider whitespace-nowrap">Faiblesse ({{ analyse.matriceRisques.axes.yMax || 'Fort' }}) →</div>
                                     <!-- X axis label -->
                                     <div class="absolute top-1/2 -right-16 -translate-y-1/2 text-[9px] font-black uppercase text-slate-500 tracking-wider whitespace-nowrap [writing-mode:vertical-rl]">Force ({{ analyse.matriceRisques.axes.xMax || 'Fort' }}) →</div>

                                     <!-- Y graduation -->
                                     <div class="absolute -left-8 top-0 bottom-0 flex flex-col justify-between text-[7px] font-bold text-slate-400 pointer-events-none">
                                        <span>10</span>
                                        <span>5</span>
                                        <span>0</span>
                                        <span>-5</span>
                                        <span>-10</span>
                                     </div>

                                     <!-- The grid -->
                                      <div @click="toggleFormulaireAjout($event)"
                                        class="relative w-full h-full border-2 border-slate-300 dark:border-slate-600 rounded-xl overflow-hidden cursor-crosshair"
                                        style="background: linear-gradient(to top right, #22c55e 0%, #eab308 40%, #ef4444 100%)">

                                        <!-- Grid lines + graduation -->
                                        <svg class="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                                           <line v-for="i in 4" :key="'h'+i" x1="0" :y1="i*20" x2="100" :y2="i*20"
                                              :stroke="i === 2 ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.2)'" :stroke-width="i === 2 ? 1 : 0.4" />
                                           <line v-for="i in 4" :key="'v'+i" :x1="i*20" y1="0" :x2="i*20" y2="100"
                                              :stroke="i === 2 ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.2)'" :stroke-width="i === 2 ? 1 : 0.4" />
                                        </svg>

                                        <!-- X graduation bottom -->
                                        <div class="absolute -bottom-6 left-0 right-0 flex justify-between px-1 text-[7px] font-bold text-slate-500 pointer-events-none">
                                           <span>-10</span><span>-5</span><span>0</span><span>5</span><span>10</span>
                                        </div>

                                        <!-- Axis labels extremes -->
                                        <div class="absolute -bottom-8 left-0 text-[7px] font-black text-slate-600 uppercase">{{ analyse.matriceRisques.axes.xMin || 'Faible' }}</div>
                                        <div class="absolute -bottom-8 right-0 text-[7px] font-black text-slate-600 uppercase">{{ analyse.matriceRisques.axes.xMax || 'Fort' }}</div>

                                        <!-- Product markers (draggable) -->
                                        <div v-for="(pos, pi) in analyse.matriceRisques.positions" :key="pi"
                                           class="absolute z-10 flex flex-col items-center group/pos"
                                           :class="{ 'z-20': draggingIndex === pi }"
                                           :style="{ left: toPercent(pos.x) + '%', top: toPercent(pos.y) + '%' }"
                                           @pointerdown.prevent="demarrerDrag(pi, $event)">

                                           <div class="w-4 h-4 rounded-full border-2 border-white shadow-lg cursor-grab active:cursor-grabbing transition-shadow hover:shadow-xl"
                                              :class="draggingIndex === pi ? 'bg-amani-accent scale-125 shadow-[0_0_12px_#f67043]' : 'bg-slate-800 dark:bg-slate-200'">
                                           </div>
                                           <div class="mt-1 px-2 py-0.5 bg-white/90 dark:bg-slate-800/90 backdrop-blur rounded text-[7px] font-black uppercase text-slate-700 dark:text-slate-200 shadow-lg whitespace-nowrap transition-all"
                                              :class="draggingIndex === pi ? 'opacity-100 scale-110' : 'opacity-0 group-hover/pos:opacity-100'">
                                              {{ pos.produit }}
                                              <span class="text-slate-400 normal-case font-bold ml-1">({{ pos.x }}, {{ pos.y }})</span>
                                              <button @click.stop="retirerPositionMatrice(pi)"
                                                 class="ml-1 text-rose-400 hover:text-rose-600">
                                                 <X class="w-2.5 h-2.5 inline" />
                                              </button>
                                           </div>
                                        </div>
                                     </div>
                                  </div>
                               </div>

                               <!-- Product list -->
                               <div v-if="analyse.matriceRisques.positions.length > 0" class="space-y-1">
                                  <p class="text-[8px] font-black uppercase text-slate-400 tracking-wider">Produits positionnés :</p>
                                  <div class="flex flex-wrap gap-2">
                                     <span v-for="(pos, pi) in analyse.matriceRisques.positions" :key="pi"
                                        class="inline-flex items-center gap-1.5 px-2.5 py-1 bg-amani-primary/10 text-amani-primary rounded-lg text-[8px] font-black uppercase tracking-wider">
                                        {{ pos.produit }}
                                        <span class="text-slate-400">({{ pos.x }}, {{ pos.y }})</span>
                                        <button @click="retirerPositionMatrice(pi)"
                                           class="text-rose-400 hover:text-rose-600">
                                           <X class="w-2.5 h-2.5" />
                                        </button>
                                     </span>
                                  </div>
                               </div>
                            </div>
                         </div>

                          <button @click="sauvegarderAnalyse"
                             class="w-full py-4 bg-amani-primary text-white rounded-xl font-black text-xs uppercase tracking-[0.4em] shadow-3xl shadow-amani-primary/20 hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-4 font-poppins">
                             <Save class="w-5 h-5" /> Enregistrer l'analyse
                          </button>
                       </template>
                    </div>


               </div>
            </div>
         </main>

         <main v-else class="flex-1 flex items-center justify-center">
            <div class="text-center">
               <PackageSearch class="w-16 h-16 mx-auto text-slate-300 dark:text-slate-600 mb-4" />
               <p class="text-[13px] font-bold text-slate-400">Univers introuvable</p>
               <router-link to="/Simm/collecte/univers" class="text-[10px] text-violet-500 font-bold mt-2 inline-block hover:underline">Retour à la liste</router-link>
            </div>
         </main>
      </div>

      <!-- Modal UCR -->
      <Modal v-if="modals.ucr" :visible="modals.ucr" @close="modals.ucr = false">
         <template #body>
            <div class="no-scrollbar relative w-full max-w-[900px] overflow-y-auto rounded-xl bg-white/95 backdrop-blur-3xl p-6 dark:bg-gray-900/95 lg:p-6 shadow-2xl transition-all duration-300 animate-slide-up ring-1 ring-gray-200 dark:ring-gray-800">
               <div class="flex items-center gap-3 mb-4">
                  <div class="w-10 h-10 bg-gradient-to-br from-violet-500/10 to-purple-500/10 rounded-xl flex items-center justify-center">
                     <Layers class="w-5 h-5 text-violet-500" />
                  </div>
                  <h3 class="text-[13px] font-black uppercase tracking-wider text-slate-800 dark:text-white">
                     {{ ucrEditTarget ? 'Modifier' : 'Nouvel' }} UCR
                  </h3>
               </div>
               <div class="space-y-4">
                  <div>
                     <label class="text-[8px] font-black uppercase text-slate-400 tracking-wider block mb-1">Nom</label>
                     <input v-model="ucrForm.nom" type="text" placeholder="Ex: Concurrent A"
                        class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 outline-none transition-all" />
                  </div>
                  <div>
                     <label class="text-[8px] font-black uppercase text-slate-400 tracking-wider block mb-1">Produits liés</label>
                     <div class="max-h-[150px] overflow-y-auto space-y-1.5 p-2 bg-slate-50 dark:bg-slate-800 rounded-xl">
                        <div v-for="p in store.produits.value" :key="p.id"
                           class="flex items-center gap-2 px-2 py-1 rounded-lg hover:bg-white dark:hover:bg-slate-700 transition-colors">
                           <input type="checkbox" :value="p.id" v-model="ucrForm.produitIds"
                              class="rounded accent-violet-500" />
                           <span class="text-[10px] font-bold text-slate-700 dark:text-slate-300">{{ p.nom }}</span>
                        </div>
                        <p v-if="!store.produits.value.length" class="text-[9px] text-slate-400 text-center py-2">Aucun produit</p>
                     </div>
                  </div>
                  <div>
                     <label class="text-[8px] font-black uppercase text-slate-400 tracking-wider block mb-1">Variables</label>
                     <div class="flex gap-2 mb-2">
                        <input v-model="newVarKey" placeholder="Nom (ex: Part de marché)"
                           class="flex-1 h-9 px-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[9px] font-bold outline-none focus:ring-2 focus:ring-violet-500/10" />
                        <input v-model="newVarVal" placeholder="Valeur"
                           class="w-28 h-9 px-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[9px] font-bold outline-none focus:ring-2 focus:ring-violet-500/10" />
                        <button @click="addVariable"
                           class="h-9 px-3 bg-violet-500 text-white rounded-xl text-[8px] font-black uppercase tracking-wider hover:bg-violet-500/90 transition-all flex items-center gap-1">
                           <Plus class="w-3 h-3" /> Ajouter
                        </button>
                     </div>
                     <div v-if="ucrForm.variables.length" class="space-y-1 max-h-[200px] overflow-y-auto">
                        <div v-for="(v, vi) in ucrForm.variables" :key="vi"
                           class="flex items-center gap-2 px-3 py-1.5 bg-slate-50 dark:bg-slate-800 rounded-lg">
                           <span class="text-[9px] font-bold text-slate-600 dark:text-slate-400 w-24 truncate">{{ v.nom }}</span>
                           <input v-model="v.valeur" type="text" placeholder="Valeur"
                              class="flex-1 h-7 px-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-[9px] font-bold outline-none focus:ring-2 focus:ring-violet-500/10" />
                           <button @click="ucrForm.variables.splice(vi, 1)"
                              class="p-0.5 text-slate-300 hover:text-red-500 transition-colors">
                              <X class="w-3 h-3" />
                           </button>
                        </div>
                     </div>
                  </div>
               </div>
               <div class="flex gap-3 pt-4 border-t border-slate-100 dark:border-slate-800 mt-4">
                  <button @click="modals.ucr = false"
                     class="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">
                     Annuler
                  </button>
                  <button @click="saveUcr"
                     class="flex-1 py-2.5 bg-violet-500 text-white rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-violet-500/90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-violet-500/20">
                     {{ ucrEditTarget ? 'Modifier' : 'Créer' }}
                  </button>
               </div>
            </div>
         </template>
      </Modal>

      <!-- Modal Lier Concurrent -->
      <Modal v-if="modals.lierConcurrent" :visible="modals.lierConcurrent" @close="modals.lierConcurrent = false">
         <template #body>
            <div class="no-scrollbar relative w-full max-w-[800px] overflow-y-auto rounded-xl bg-white/95 backdrop-blur-3xl p-6 dark:bg-gray-900/95 lg:p-6 shadow-2xl transition-all duration-300 animate-slide-up ring-1 ring-gray-200 dark:ring-gray-800">
               <div class="flex items-center gap-3 mb-4">
                  <div class="w-10 h-10 bg-gradient-to-br from-rose-500/10 to-pink-500/10 rounded-xl flex items-center justify-center">
                     <Building2 class="w-5 h-5 text-rose-500" />
                  </div>
                  <h3 class="text-[13px] font-black uppercase tracking-wider text-slate-800 dark:text-white">Lier une entreprise concurrente</h3>
               </div>
               <div class="max-h-[300px] overflow-y-auto space-y-1.5">
                  <div v-for="ent in store.entreprises.value" :key="ent.id"
                     class="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                     :class="isConcurrent(ent.id) ? 'bg-rose-500/10 opacity-50' : ''"
                     @click="lierConcurrent(ent.id)">
                     <input type="checkbox" :checked="isConcurrent(ent.id)" :disabled="isConcurrent(ent.id)"
                        class="rounded accent-rose-500" />
                     <div>
                        <p class="text-[10px] font-bold text-slate-800 dark:text-white">{{ ent.nom }}</p>
                        <p class="text-[7px] text-slate-400">{{ ent.siege }}</p>
                     </div>
                     <span v-if="isConcurrent(ent.id)" class="ml-auto text-[7px] font-black uppercase text-rose-500">Lié</span>
                  </div>
                  <p v-if="!store.entreprises.value.length" class="text-[9px] text-slate-400 text-center py-4">Aucune entreprise disponible</p>
               </div>
               <button @click="modals.lierConcurrent = false"
                  class="mt-4 w-full py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">
                  Fermer
               </button>
            </div>
         </template>
      </Modal>

      <!-- Modal Cotation UCR -->
      <CollecteInvariableModal :open="modals.cotationUcr" entity-type="universReference"
         :entity-id="cotationEntityId" :entity-name="cotationEntityName"
         @close="modals.cotationUcr = false" @toast="showToast" />

      <!-- Modal Cotation Concurrent -->
      <CollecteInvariableModal :open="modals.cotationEnt" entity-type="entreprise"
         :entity-id="cotationEntityId" :entity-name="cotationEntityName"
         @close="modals.cotationEnt = false" @toast="showToast" />

      <!-- Modal Cotation Univers -->
      <CollecteInvariableModal :open="modals.cotationUnivers" entity-type="universConcurrentiel"
         :entity-id="cotationEntityId" :entity-name="cotationEntityName"
         @close="modals.cotationUnivers = false" @toast="showToast" />

      <!-- Toast -->
      <div v-if="toast.show"
         class="fixed bottom-6 right-6 px-5 py-3 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-[10px] font-black uppercase tracking-wider shadow-2xl z-50 animate-in fade-in slide-in-from-bottom-4 duration-300 flex items-center gap-2.5">
         <CheckCircle class="w-4 h-4 text-emerald-400 dark:text-emerald-600" />{{ toast.message }}
      </div>
   </AdminLayout>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useRoute } from 'vue-router'
import AdminLayout from "@/components/layout/AdminLayout.vue"
import Modal from "@/components/profile/Modal.vue"
import Invariables from './Invariables.vue'
import CollecteInvariableModal from './CollecteInvariableModal.vue'
import { useSimmStore } from '@/composables/useSimmStore'
import type { UniversReference } from '@/types/simm'
import {
   PackageSearch, Plus, Edit, Trash2, Layers, Building2, SlidersHorizontal, BarChart3,
   CheckCircle, X, Link2, Globe, Target, History, PieChart, ArrowRight, Lightbulb, AlertTriangle,
   Shield, TrendingUp, TrendingDown, Users, Save
} from 'lucide-vue-next'

defineOptions({ name: 'UniversDetails' })
const route = useRoute()
const store = useSimmStore()

const toast = reactive({ show: false, message: '', timer: 0 })
function showToast(msg: string) { toast.message = msg; toast.show = true; window.clearTimeout(toast.timer); toast.timer = window.setTimeout(() => { toast.show = false }, 2500) }

const univers = computed(() => store.getUniversConcurrentiel(route.params.id as string))
const ucrList = computed(() => univers.value ? store.getReferencesByUnivers(univers.value.id) : [])

const tabs = [
   { key: 'info', label: 'Info', icon: Globe },
   { key: 'segmentation', label: 'Segmentation', icon: Target },
   { key: 'ucr', label: 'UCR', icon: Layers },
   { key: 'concurrents', label: 'Concurrents', icon: Building2 },
   { key: 'cotation', label: 'Cotation', icon: SlidersHorizontal },
   { key: 'analyse', label: 'Analyse', icon: BarChart3 },
   { key: 'invariables', label: 'Invariables', icon: History },
]
const currentTab = ref('info')

// Info edit
function editInfo() {
   const newNom = prompt('Nom:', univers.value?.nom || '')
   if (newNom?.trim() && univers.value) store.updateUniversConcurrentiel(univers.value.id, { nom: newNom.trim() })
   const newDesc = prompt('Description:', univers.value?.description || '')
   if (newDesc && univers.value) store.updateUniversConcurrentiel(univers.value.id, { description: newDesc })
   if (newNom?.trim() || newDesc) showToast('Univers modifié')
}

// UCR CRUD
const modals = reactive({ ucr: false, lierConcurrent: false, cotationUcr: false, cotationEnt: false, cotationUnivers: false })
const showAjoutForm = ref(false)
const ucrEditTarget = ref<UniversReference | null>(null)
const ucrForm = reactive({ nom: '', produitIds: [] as string[], variables: [] as { nom: string; valeur: string }[] })
const newVarKey = ref('')
const newVarVal = ref('')

function addVariable() {
   const k = newVarKey.value.trim()
   const v = newVarVal.value.trim()
   if (k && !ucrForm.variables.find(x => x.nom === k)) {
      ucrForm.variables.push({ nom: k, valeur: v })
      newVarKey.value = ''
      newVarVal.value = ''
   }
}

function openUcrModal(ur?: UniversReference) {
   ucrEditTarget.value = ur || null
   ucrForm.nom = ur?.nom || ''
   ucrForm.produitIds = ur ? [...ur.produitIds] : []
   ucrForm.variables = ur ? ur.variables.map(v => ({ ...v })) : []
   modals.ucr = true
}

function saveUcr() {
   if (!ucrForm.nom.trim() || !univers.value) return
   const data = {
      nom: ucrForm.nom,
      universId: univers.value.id,
      produitIds: ucrForm.produitIds,
      invariables: [] as any[],
      variables: ucrForm.variables
   }
   if (ucrEditTarget.value) {
      store.updateUniversReference(ucrEditTarget.value.id, data)
      showToast('UCR modifié')
   } else {
      store.addUniversReference(data)
      showToast('UCR créé')
   }
   modals.ucr = false
}

function removeUcr(id: string) { store.removeUniversReference(id); showToast('UCR supprimé') }

// UCR Cotation
const cotationEntityId = ref('')
const cotationEntityName = ref('')
function openUcrCotation(ur: UniversReference) {
   cotationEntityId.value = ur.id
   cotationEntityName.value = ur.nom
   modals.cotationUcr = true
}
function openEntCotation(ent: { id: string; nom: string }) {
   cotationEntityId.value = ent.id
   cotationEntityName.value = ent.nom
   modals.cotationEnt = true
}
function openCotationModal() {
   if (!univers.value) return
   cotationEntityId.value = univers.value.id
   cotationEntityName.value = univers.value.nom
   modals.cotationUnivers = true
}

// Concurrents
function getConcurrents() {
   if (!univers.value) return []
   const ids = univers.value.entrepriseIds || []
   return store.entreprises.value.filter(e => ids.includes(e.id))
}
function isConcurrent(id: string) { return (univers.value?.entrepriseIds || []).includes(id) }
function lierConcurrent(id: string) {
   if (!univers.value) return
   const ids = univers.value.entrepriseIds || []
   if (!ids.includes(id)) {
      store.updateUniversConcurrentiel(univers.value.id, { entrepriseIds: [...ids, id] })
      showToast('Entreprise liée comme concurrent')
   }
}
function retirerConcurrent(id: string) {
   if (!univers.value) return
   store.updateUniversConcurrentiel(univers.value.id, {
      entrepriseIds: (univers.value.entrepriseIds || []).filter(e => e !== id)
   })
   showToast('Concurrent retiré')
}

// Helpers
function getInvars(id: string) { return store.getInvariablesByEntite('universConcurrentiel', id) }
function retirerInv(universId: string, invId: string) { store.removeInvariable(invId); showToast('Cotation retirée') }

// Segmentations
function getSegmentations() { return store.segmentations.value }
function nouvelleSegmentation() {
   const nom = prompt('Nom de la segmentation:')
   if (!nom?.trim()) return
   store.addSegmentation({
      nom: nom.trim(),
      steps: [
         { id: 's_geo', title: 'Échelon Géographique', items: [
            { id: 'i_rdc', name: 'RDC Entière', ratio: 1.0 },
            { id: 'i_nk', name: 'Nord-Kivu', ratio: 0.08 },
         ]},
         { id: 's_demo', title: 'Démographie', items: [
            { id: 'i_h', name: 'Hommes', ratio: 0.505 },
            { id: 'i_f', name: 'Femmes', ratio: 0.495 },
         ]},
      ],
      selections: {}
   })
   showToast('Segmentation créée')
}

// ========== ANALYSE ==========
const analyse = computed(() => {
   const a = univers.value?.analyse
   if (a && !a.matriceRisques?.axes) {
      a.matriceRisques = {
         axes: { xMin: 'Faible', xMax: 'Fort', yMin: 'Faible', yMax: 'Fort' },
         positions: (a.matriceRisques as any)?.length ? [] : (a.matriceRisques as any)?.positions || [],
      }
   }
   return a
})

function initialiserAnalyse() {
   if (!univers.value) return
   store.updateUniversConcurrentiel(univers.value.id, {
      analyse: {
         pestel: [],
         swot: { forces: [], faiblesses: [], opportunites: [], menaces: [] },
         matriceRisques: {
            axes: { xMin: 'Faible', xMax: 'Fort', yMin: 'Faible', yMax: 'Fort' },
            positions: [],
         },
      }
   })
   showToast('Analyse initialisée')
}

const pestelCategories = [
   { key: 'politique', label: 'Politique', icon: TrendingUp, color: 'text-blue-500', textColor: 'text-blue-600 dark:text-blue-400' },
   { key: 'economique', label: 'Économique', icon: TrendingDown, color: 'text-green-500', textColor: 'text-green-600 dark:text-green-400' },
   { key: 'socioculturel', label: 'Socioculturel', icon: Users, color: 'text-purple-500', textColor: 'text-purple-600 dark:text-purple-400' },
   { key: 'technologique', label: 'Technologique', icon: Lightbulb, color: 'text-cyan-500', textColor: 'text-cyan-600 dark:text-cyan-400' },
   { key: 'ecologique', label: 'Écologique', icon: Globe, color: 'text-emerald-500', textColor: 'text-emerald-600 dark:text-emerald-400' },
   { key: 'legal', label: 'Légal', icon: Shield, color: 'text-amber-500', textColor: 'text-amber-600 dark:text-amber-400' },
]

function getPestelFacteurs(key: string) {
   if (!analyse.value) return []
   return analyse.value.pestel.filter(f => f.environnement === key)
}

function ajouterFacteurPestel(key: string) {
   if (!analyse.value) return
   analyse.value.pestel.push({ facteur: '', description: '', environnement: key as any })
}

function retirerFacteurPestel(key: string, idx: number) {
   if (!analyse.value) return
   const toRemove = analyse.value.pestel.filter(f => f.environnement === key)[idx]
   if (toRemove) {
      const realIdx = analyse.value.pestel.indexOf(toRemove)
      if (realIdx > -1) analyse.value.pestel.splice(realIdx, 1)
   }
}

const swotCategories = [
   { key: 'forces', label: 'Forces', icon: TrendingUp, color: 'text-emerald-500', textColor: 'text-emerald-600 dark:text-emerald-400', borderClass: 'border-emerald-200 dark:border-emerald-900 bg-emerald-50/30 dark:bg-emerald-900/10' },
   { key: 'faiblesses', label: 'Faiblesses', icon: TrendingDown, color: 'text-rose-500', textColor: 'text-rose-600 dark:text-rose-400', borderClass: 'border-rose-200 dark:border-rose-900 bg-rose-50/30 dark:bg-rose-900/10' },
   { key: 'opportunites', label: 'Opportunités', icon: Lightbulb, color: 'text-blue-500', textColor: 'text-blue-600 dark:text-blue-400', borderClass: 'border-blue-200 dark:border-blue-900 bg-blue-50/30 dark:bg-blue-900/10' },
   { key: 'menaces', label: 'Menaces', icon: AlertTriangle, color: 'text-orange-500', textColor: 'text-orange-600 dark:text-orange-400', borderClass: 'border-orange-200 dark:border-orange-900 bg-orange-50/30 dark:bg-orange-900/10' },
]

function getSwotItems(key: string) {
   if (!analyse.value) return []
   const map: Record<string, string[]> = {
      forces: analyse.value.swot.forces,
      faiblesses: analyse.value.swot.faiblesses,
      opportunites: analyse.value.swot.opportunites,
      menaces: analyse.value.swot.menaces,
   }
   return map[key] || []
}

function ajouterItemSwot(key: string) {
   if (!analyse.value) return
   const map: Record<string, string[]> = {
      forces: analyse.value.swot.forces,
      faiblesses: analyse.value.swot.faiblesses,
      opportunites: analyse.value.swot.opportunites,
      menaces: analyse.value.swot.menaces,
   }
   if (map[key]) map[key].push('')
}

function retirerItemSwot(key: string, idx: number) {
   if (!analyse.value) return
   const map: Record<string, string[]> = {
      forces: analyse.value.swot.forces,
      faiblesses: analyse.value.swot.faiblesses,
      opportunites: analyse.value.swot.opportunites,
      menaces: analyse.value.swot.menaces,
   }
   if (map[key]) map[key].splice(idx, 1)
}

const matriceRef = ref<HTMLElement | null>(null)
const draggingIndex = ref<number | null>(null)
const positionForm = reactive({ produit: '', x: 0, y: 0 })
function toPercent(val: number): number {
   return ((val + 10) / 20) * 100
}

function fromPercent(pct: number): number {
   return Math.round(((pct / 100) * 20 - 10) * 10) / 10
}

function initialiserMatrice() {
   if (!analyse.value) return
   if (!analyse.value.matriceRisques?.axes) {
      analyse.value.matriceRisques = {
         axes: { xMin: 'Faible', xMax: 'Fort', yMin: 'Faible', yMax: 'Fort' },
         positions: [],
      }
   }
}

function toggleFormulaireAjout(event: MouseEvent) {
   if (!analyse.value) return
   initialiserMatrice()
   const rect = (event.currentTarget as HTMLElement).getBoundingClientRect()
   const pctX = ((event.clientX - rect.left) / rect.width) * 100
   const pctY = ((event.clientY - rect.top) / rect.height) * 100
   positionForm.x = fromPercent(pctX)
   positionForm.y = fromPercent(pctY)
   positionForm.produit = ''
   showAjoutForm.value = true
}

function validerPosition() {
   if (!analyse.value) return
   if (!positionForm.produit.trim()) { showToast('Nom du produit requis'); return }
   if (positionForm.x < -10 || positionForm.x > 10 || positionForm.y < -10 || positionForm.y > 10) {
      showToast('Les coordonnées doivent être entre -10 et 10'); return
   }
   analyse.value.matriceRisques.positions.push({
      produit: positionForm.produit.trim(),
      x: positionForm.x,
      y: positionForm.y,
   })
    showAjoutForm.value = false
    showToast('Produit positionné')
}

function demarrerDrag(idx: number, event: PointerEvent) {
   if (!analyse.value) return
   draggingIndex.value = idx
   const el = event.currentTarget as HTMLElement
   el.setPointerCapture(event.pointerId)

   const onMove = (e: PointerEvent) => {
      if (draggingIndex.value === null || !analyse.value) return
      const grid = el.closest('.cursor-crosshair') as HTMLElement
      if (!grid) return
      const rect = grid.getBoundingClientRect()
      const pctX = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100))
      const pctY = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100))
      const pos = analyse.value.matriceRisques.positions[draggingIndex.value]
      if (pos) {
         pos.x = fromPercent(pctX)
         pos.y = fromPercent(pctY)
      }
   }

   const onUp = () => {
      draggingIndex.value = null
      document.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerup', onUp)
   }

   document.addEventListener('pointermove', onMove)
   document.addEventListener('pointerup', onUp)
}

function retirerPositionMatrice(idx: number) {
   if (!analyse.value) return
   if (!analyse.value.matriceRisques.positions[idx]) return
   analyse.value.matriceRisques.positions.splice(idx, 1)
   showToast('Produit retiré')
}

function sauvegarderAnalyse() {
   if (!univers.value || !analyse.value) return
   store.updateUniversConcurrentiel(univers.value.id, {
      analyse: { ...analyse.value }
   })
   showToast('Analyse enregistrée')
}
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 6px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.1); border-radius: 3px; }
.dark .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); }
</style>
