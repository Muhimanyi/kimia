<!-- eslint-disable vue/multi-word-component-names -->
<template>
  <AdminLayout shadow-2xl>
    <div class="p-6 bg-slate-50 dark:bg-slate-950 min-h-screen">
      <div class="mb-8 text-center">
        <h1
          class="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400">
          Univers Concurrentiels
        </h1>
        <p class="text-slate-500 dark:text-slate-400 mt-2 text-sm uppercase tracking-widest font-medium">Liste des
          univers
          & analyse stratégique</p>
      </div>

      <div
        class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl overflow-hidden">

        <table class="min-w-full border-collapse">
          <thead>
            <tr
              class="bg-slate-100 dark:bg-slate-800/50 text-slate-600 dark:text-slate-300 uppercase text-[11px] tracking-wider font-bold border-b border-slate-200 dark:border-slate-800">
              <th class="px-6 py-4">Univers Concurrentiel</th>
              <th class="px-6 py-4 text-center">UCR</th>
              <th class="px-6 py-4 text-center">Concurrents</th>
              <th class="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody class="divide-y divide-slate-200 dark:divide-slate-800">
            <template v-for="(u, i) in univers" :key="u.id">
              <!-- ===== LIGNE PRINCIPALE ===== -->
              <tr class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all duration-200">
                <td class="px-6 py-5">
                  <div class="flex items-center gap-3">
                    <span class="text-base font-bold text-indigo-700 dark:text-indigo-400">{{ u.univerConcurentiel
                      }}</span>
                  </div>
                </td>
                <td class="px-6 py-5 text-center">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs font-bold text-slate-600 dark:text-slate-300">
                    {{ u.UCR?.length || 0 }}
                  </span>
                </td>
                <td class="px-6 py-5 text-center">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs font-bold text-slate-600 dark:text-slate-300">
                    {{ totalConcurents(u) }}
                  </span>
                </td>
                <td class="px-6 py-5 text-right">
                  <div class="flex items-center justify-end gap-2">
                    <router-link :to="'/univers/' + u.id"
                      class="px-4 py-2 text-[10px] font-bold uppercase rounded-lg transition-all bg-blue-100 text-blue-700 hover:bg-blue-200 hover:text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 dark:hover:bg-blue-800/50 dark:hover:text-blue-300">
                      Ouvrir
                    </router-link>
                    <button @click="toggleDetails(u.id)"
                      class="px-4 py-2 text-[10px] font-bold uppercase rounded-lg transition-all"
                      :class="expandedUnivers[u.id] ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400' : 'bg-slate-100 text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 dark:bg-slate-800 dark:text-slate-400'">
                      Détails
                    </button>
                    <button @click="removeUnivers(i)"
                      class="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all">
                      <TrashIcon class="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>

              <!-- ===== LIGNE DÉTAILS EXPANDED ===== -->
              <tr v-if="expandedUnivers[u.id]">
                <td colspan="4" class="p-0 bg-slate-50/50 dark:bg-slate-800/10">
                  <div class="p-6 animate-fade-in border-b border-slate-200 dark:border-slate-700">

                    <!-- Navigation interne des sections -->
                    <div class="flex gap-2 mb-8 flex-wrap">
                      <button v-for="tab in detailTabs" :key="tab.key" @click="activeDetailTab[u.id] = tab.key"
                        :class="activeDetailTab[u.id] === tab.key ? 'bg-indigo-600 text-white shadow-md' : 'bg-white dark:bg-slate-800 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700'"
                        class="px-5 py-2.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all">
                        {{ tab.label }}
                      </button>
                    </div>

                    <!-- ========== TAB : MACRO-ENVIRONNEMENT (PESTEL) ========== -->
                    <div v-if="activeDetailTab[u.id] === 'macro'" class="space-y-6">
                      <div class="flex items-center justify-between mb-2">
                        <h4 class="text-xs font-bold uppercase text-indigo-600 dark:text-indigo-400 tracking-widest">
                          Analyse PESTEL — Facteurs Macro-Environnementaux</h4>
                      </div>

                      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div v-for="(cat, catKey) in pestelCategories" :key="catKey"
                          class="bg-white dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">

                          <!-- Header -->
                          <div class="flex items-center gap-3 px-4 py-3 border-b border-slate-100 dark:border-slate-700"
                            :style="{ background: cat.color + '15' }">
                            <component :is="cat.icon" class="w-5 h-5" :style="{ color: cat.color }" />
                            <span class="text-[10px] font-black uppercase tracking-widest" :style="{ color: cat.color }">{{ cat.label }}</span>
                            <span class="ml-auto text-[9px] font-bold text-slate-400">{{ getPestelItems(u, catKey).length }}</span>
                          </div>

                          <!-- Items -->
                          <div class="p-3 space-y-2 max-h-[280px] overflow-y-auto custom-scrollbar">
                            <div v-for="(item, idx) in getPestelItems(u, catKey)" :key="item.id"
                              class="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-800 group hover:border-indigo-200 dark:hover:border-indigo-800 transition-all">
                              <div class="flex items-start justify-between gap-2 mb-2">
                                <input v-model="item.name"
                                  class="flex-1 text-[10px] font-black uppercase bg-transparent border-b border-transparent focus:border-indigo-400 outline-none p-0 leading-tight transition-all"
                                  placeholder="Facteur..." />
                                <button @click="removePestelItem(u, catKey, idx)"
                                  class="p-1 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all shrink-0">
                                  <TrashIcon class="w-3.5 h-3.5" />
                                </button>
                              </div>
                              <textarea v-model="item.description" rows="2"
                                class="w-full text-[9px] bg-transparent border border-transparent hover:border-slate-200 dark:hover:border-slate-700 focus:border-indigo-300 rounded-lg p-2 outline-none resize-none mt-1 transition-all"
                                placeholder="Description..."></textarea>
                              <div class="flex items-center justify-between mt-2">
                                <select v-model="item.impact"
                                  class="text-[8px] font-black uppercase bg-transparent border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 outline-none transition-all">
                                  <option value="positif">Positif</option>
                                  <option value="negatif">Négatif</option>
                                  <option value="neutre">Neutre</option>
                                </select>
                                <span v-if="item.example"
                                  class="text-[7px] text-slate-400 italic truncate ml-2 max-w-[140px]"
                                  :title="item.example">ex: {{ item.example }}</span>
                              </div>
                            </div>

                            <!-- Empty state -->
                            <div v-if="getPestelItems(u, catKey).length === 0"
                              class="py-6 text-center border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-xl">
                              <p class="text-[8px] font-bold text-slate-300 uppercase tracking-widest">Aucun facteur</p>
                            </div>
                          </div>

                          <!-- Add form -->
                          <div class="p-3 border-t border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/30">
                            <div class="flex items-center gap-2">
                              <input v-model="pestelNewName[u.id + '-' + catKey]"
                                placeholder="Nouveau facteur..."
                                class="flex-1 h-8 text-[9px] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 outline-none"
                                @keydown.enter="addPestelItem(u, catKey)" />
                              <button @click="addPestelItem(u, catKey)"
                                class="h-8 px-3 rounded-lg text-white text-[8px] font-bold uppercase transition-all flex items-center gap-1"
                                :style="{ background: cat.color }">
                                <PlusIcon class="w-3 h-3" /> Ajouter
                              </button>
                            </div>
                            <div class="flex items-center gap-2 mt-1.5">
                              <input v-model="pestelNewExample[u.id + '-' + catKey]"
                                placeholder="Exemple (optionnel)"
                                class="flex-1 h-7 text-[8px] bg-transparent border border-dashed border-slate-200 dark:border-slate-700 rounded-lg px-3 outline-none text-slate-400"
                                @keydown.enter="addPestelItem(u, catKey)" />
                              <span class="text-[7px] text-slate-400">Impact</span>
                              <select v-model="pestelNewImpact[u.id + '-' + catKey]"
                                class="h-7 text-[8px] font-black uppercase bg-transparent border border-slate-200 dark:border-slate-700 rounded-lg px-1 outline-none">
                                <option value="positif">Positif</option>
                                <option value="negatif">Négatif</option>
                                <option value="neutre">Neutre</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <!-- ========== TAB : MICRO-ENVIRONNEMENT (SWOT + PORTER) ========== -->
                    <div v-if="activeDetailTab[u.id] === 'micro'" class="space-y-6">
                      <!-- Sub-tabs -->
                      <div class="flex gap-2 mb-4">
                        <button v-for="st in microSubTabs" :key="st.key" @click="microSubTab[u.id] = st.key"
                          :class="(microSubTab[u.id] || 'swot') === st.key ? 'bg-purple-600 text-white shadow-md' : 'bg-white dark:bg-slate-800 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700'"
                          class="px-5 py-2.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all flex items-center gap-2">
                          <component :is="st.icon" class="w-4 h-4" /> {{ st.label }}
                        </button>
                      </div>

                      <!-- ===== SWOT ===== -->
                      <div v-if="(microSubTab[u.id] || 'swot') === 'swot'" class="space-y-6">
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div v-for="(cat, catKey) in swotCategories" :key="catKey"
                            class="rounded-xl border overflow-hidden"
                            :style="{ borderColor: cat.color + '30' }">
                            <div class="flex items-center gap-2 px-4 py-3 border-b"
                              :style="{ background: cat.color + '12', borderColor: cat.color + '20' }">
                              <component :is="cat.icon" class="w-4 h-4" :style="{ color: cat.color }" />
                              <span class="text-[10px] font-black uppercase" :style="{ color: cat.color }">{{ cat.label }}</span>
                              <span class="ml-auto text-[9px] font-bold text-slate-400">{{ getSwotItems(u, catKey).length }}</span>
                            </div>
                            <div class="p-3 space-y-2 bg-white dark:bg-slate-800/30">
                              <div v-for="(item, idx) in getSwotItems(u, catKey)" :key="item.id"
                                class="p-2.5 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-800 group hover:opacity-100 transition-all">
                                <div class="flex items-start justify-between gap-2">
                                  <input v-model="item.name"
                                    class="flex-1 text-[9px] font-black uppercase bg-transparent border-b border-transparent focus:border-purple-400 outline-none p-0 leading-tight transition-all"
                                    placeholder="Facteur..." />
                                  <button @click="removeSwotItem(u, catKey, idx)"
                                    class="p-1 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all shrink-0">
                                    <TrashIcon class="w-3 h-3" />
                                  </button>
                                </div>
                                <textarea v-model="item.description" rows="1"
                                  class="w-full text-[8px] bg-transparent border border-transparent hover:border-slate-200 dark:hover:border-slate-700 focus:border-purple-300 rounded-lg p-1.5 outline-none resize-none mt-1 transition-all"
                                  placeholder="Description..."></textarea>
                              </div>
                              <div v-if="getSwotItems(u, catKey).length === 0"
                                class="py-4 text-center border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-xl">
                                <p class="text-[7px] font-bold text-slate-300 uppercase tracking-widest">Aucun élément</p>
                              </div>
                              <div class="flex items-center gap-1.5 mt-1">
                                <input v-model="swotNewName[u.id + '-' + catKey]"
                                  placeholder="Ajouter..."
                                  class="flex-1 h-7 text-[8px] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 outline-none"
                                  @keydown.enter="addSwotItem(u, catKey)" />
                                <button @click="addSwotItem(u, catKey)"
                                  class="h-7 px-2.5 rounded-lg text-white text-[7px] font-bold uppercase transition-all flex items-center gap-1"
                                  :style="{ background: cat.color }">
                                  <PlusIcon class="w-2.5 h-2.5" /> +
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <!-- ===== PORTER (5 Forces) ===== -->
                      <div v-if="(microSubTab[u.id] || 'swot') === 'porter'" class="space-y-6">
                        <p class="text-[9px] font-bold text-slate-400 uppercase tracking-widest -mb-2">Analyse des 5 Forces de Porter</p>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div v-for="(cat, catKey) in porterCategories" :key="catKey"
                            class="rounded-xl border overflow-hidden"
                            :style="{ borderColor: cat.color + '30' }">
                            <div class="flex items-center gap-2 px-4 py-3 border-b"
                              :style="{ background: cat.color + '12', borderColor: cat.color + '20' }">
                              <component :is="cat.icon" class="w-4 h-4" :style="{ color: cat.color }" />
                              <span class="text-[10px] font-black uppercase" :style="{ color: cat.color }">{{ cat.label }}</span>
                              <span class="ml-auto text-[9px] font-bold text-slate-400">{{ getPorterItems(u, catKey).length }}</span>
                            </div>
                            <div class="p-3 space-y-2 bg-white dark:bg-slate-800/30 max-h-[300px] overflow-y-auto custom-scrollbar">
                              <div v-for="(item, idx) in getPorterItems(u, catKey)" :key="item.id"
                                class="p-2.5 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-800 group">
                                <div class="flex items-start justify-between gap-2 mb-1.5">
                                  <input v-model="item.name"
                                    class="flex-1 text-[9px] font-black uppercase bg-transparent border-b border-transparent focus:border-blue-400 outline-none p-0 leading-tight transition-all"
                                    placeholder="Facteur..." />
                                  <div class="flex items-center gap-1 shrink-0">
                                    <span class="text-[7px] font-bold text-slate-400">Niv.</span>
                                    <select v-model="item.level"
                                      class="text-[8px] font-black bg-transparent border border-slate-200 dark:border-slate-700 rounded-lg px-1 py-0.5 outline-none">
                                      <option v-for="l in 5" :key="l" :value="l">{{ l }}</option>
                                    </select>
                                    <button @click="removePorterItem(u, catKey, idx)"
                                      class="p-0.5 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all">
                                      <X class="w-3 h-3" />
                                    </button>
                                  </div>
                                </div>
                                <textarea v-model="item.description" rows="1"
                                  class="w-full text-[8px] bg-transparent border border-transparent hover:border-slate-200 dark:hover:border-slate-700 focus:border-blue-300 rounded-lg p-1.5 outline-none resize-none mt-1 transition-all"
                                  placeholder="Description..."></textarea>
                                <div v-if="item.level" class="mt-1.5">
                                  <div class="h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                                    <div class="h-full rounded-full transition-all duration-500"
                                      :style="{ width: item.level * 20 + '%', background: cat.color }"></div>
                                  </div>
                                </div>
                              </div>
                              <div v-if="getPorterItems(u, catKey).length === 0"
                                class="py-4 text-center border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-xl">
                                <p class="text-[7px] font-bold text-slate-300 uppercase tracking-widest">Aucun facteur</p>
                              </div>
                              <div class="flex items-center gap-1.5 mt-1">
                                <input v-model="porterNewName[u.id + '-' + catKey]"
                                  placeholder="Ajouter..."
                                  class="flex-1 h-7 text-[8px] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 outline-none"
                                  @keydown.enter="addPorterItem(u, catKey)" />
                                <select v-model="porterNewLevel[u.id + '-' + catKey]"
                                  class="h-7 text-[8px] font-black bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-1 outline-none">
                                  <option v-for="l in 5" :key="l" :value="l">{{ l }}</option>
                                </select>
                                <button @click="addPorterItem(u, catKey)"
                                  class="h-7 px-2.5 rounded-lg text-white text-[7px] font-bold uppercase transition-all flex items-center gap-1"
                                  :style="{ background: cat.color }">
                                  <PlusIcon class="w-2.5 h-2.5" /> +
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <!-- ========== TAB : UCR & CONCURRENTS ========== -->
                    <div v-if="activeDetailTab[u.id] === 'ucr'" class="space-y-4">
                      <h4 class="text-xs font-bold uppercase text-blue-600 dark:text-blue-400 tracking-widest mb-4">
                        Unités
                        de Concurrence Réelle (UCR)</h4>

                      <template v-for="(ucr, j) in u.UCR" :key="j">
                        <div
                          class="bg-white dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                          <div class="flex items-center justify-between px-5 py-4 cursor-pointer"
                            @click="toggleExpandUcr(u.id, j)">
                            <div class="flex items-center gap-3">
                              <ChevronRightIcon v-if="!expandedUCR[u.id + '-' + j]"
                                class="w-4 h-4 text-blue-500 transition-transform" />
                              <ChevronDownIcon v-else class="w-4 h-4 text-blue-500 transition-transform" />
                              <span class="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase">{{
                                ucr.nominamtion }}</span>
                            </div>
                            <div class="flex items-center gap-3">
                              <span class="text-[10px] text-slate-400">{{ ucr.concurents?.length || 0 }}
                                concurrents</span>
                              <button @click.stop="removeUCR(u, j)"
                                class="p-1 text-slate-300 hover:text-red-500 transition-all">
                                <TrashIcon class="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          <div v-if="expandedUCR[u.id + '-' + j]" class="px-5 pb-4 space-y-3">
                            <div v-for="(conc, k) in ucr.concurents" :key="k"
                              class="bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-700 overflow-hidden">
                              <div class="flex items-center justify-between px-4 py-3 cursor-pointer"
                                @click="toggleExpandConc(u.id, j, k)">
                                <div class="flex items-center gap-2">
                                  <ChevronRightIcon v-if="!expandedConc[u.id + '-' + j + '-' + k]"
                                    class="w-3 h-3 text-indigo-400 transition-transform" />
                                  <ChevronDownIcon v-else class="w-3 h-3 text-indigo-400 transition-transform" />
                                  <span class="text-xs font-semibold text-slate-800 dark:text-slate-200">{{
                                    conc.nomination }}</span>
                                </div>
                                <button @click.stop="removeConcurrent(ucr, k)"
                                  class="p-1 text-slate-300 hover:text-red-500 transition-all">
                                  <TrashIcon class="w-3 h-3" />
                                </button>
                              </div>

                              <!-- Variables du concurrent -->
                              <div v-if="expandedConc[u.id + '-' + j + '-' + k]" class="px-4 pb-3">
                                <div class="bg-white dark:bg-slate-800/30 rounded-xl p-3 space-y-2">
                                  <div v-for="(val, varName) in conc.variables" :key="varName"
                                    class="flex items-center gap-2 text-xs">
                                    <span
                                      class="font-bold text-indigo-600 dark:text-indigo-400 min-w-[90px] uppercase">{{
                                      varName }}</span>
                                    <input v-model="val.description"
                                      class="flex-1 h-8 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 text-[11px] outline-none"
                                      placeholder="Description" />
                                    <input v-model.number="val.cote" type="number"
                                      class="w-14 h-8 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-center text-xs font-bold outline-none" />
                                    <button @click="removeVariable(conc, varName)"
                                      class="text-slate-300 hover:text-red-500">×</button>
                                  </div>
                                </div>
                                <div class="flex items-center gap-1.5 mt-2">
                                  <input v-model="newVariableName[conc.nomination]" placeholder="Variable"
                                    class="flex-1 h-8 text-[10px] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 outline-none" />
                                  <input v-model="newVariableDescription[conc.nomination]" placeholder="Description"
                                    class="flex-1 h-8 text-[10px] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 outline-none" />
                                  <input v-model.number="newVariableCote[conc.nomination]" type="number" placeholder="0"
                                    class="w-12 h-8 text-[10px] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-center outline-none" />
                                  <button @click="addVariable(conc)"
                                    class="h-8 px-3 bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold rounded-lg transition flex items-center gap-1">
                                    <PlusIcon class="w-3 h-3" /> Ajouter
                                  </button>
                                </div>
                              </div>
                            </div>

                            <!-- Ajouter concurrent -->
                            <div class="flex items-center gap-2 pt-1">
                              <input v-model="newConcNames[u.id + '-' + ucr.nominamtion]"
                                placeholder="Nouveau concurrent..."
                                class="flex-1 h-9 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 text-[10px] outline-none" />
                              <button @click="addConcurrent(u, ucr)"
                                class="px-4 h-9 bg-blue-600 text-white text-[9px] font-bold uppercase rounded-lg hover:bg-blue-700 transition">
                                + Concurrent
                              </button>
                            </div>
                          </div>
                        </div>
                      </template>

                      <!-- Ajouter UCR -->
                      <div class="flex items-center gap-2 pt-2">
                        <input v-model="newUcrNames[u.id]" placeholder="Nouvelle UCR..."
                          class="flex-1 h-10 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 text-xs outline-none" />
                        <button @click="addUCR(u)"
                          class="px-5 h-10 bg-slate-800 dark:bg-indigo-600 text-white text-[10px] font-bold uppercase rounded-lg hover:bg-black dark:hover:bg-indigo-700 transition">
                          + Ajouter UCR
                        </button>
                      </div>
                    </div>

                    <!-- ========== TAB : PRODUITS ========== -->
                    <div v-if="activeDetailTab[u.id] === 'produits'" class="space-y-4">
                      <h4
                        class="text-xs font-bold uppercase text-emerald-600 dark:text-emerald-400 tracking-widest mb-4">
                        Produits & Variables Associées</h4>

                      <div v-for="(prod, pIdx) in u.produits" :key="pIdx"
                        class="bg-white dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 p-5">
                        <div class="flex items-center justify-between mb-4">
                          <div class="flex items-center gap-3">
                            <div
                              class="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl flex items-center justify-center">
                              <PackageIcon class="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                            </div>
                            <input v-model="prod.nom"
                              class="text-sm font-bold text-slate-800 dark:text-slate-200 bg-transparent border-b border-transparent focus:border-emerald-500 outline-none uppercase"
                              placeholder="Nom du produit" />
                          </div>
                          <button @click="removeProduit(u, pIdx)"
                            class="p-1 text-slate-300 hover:text-red-500 transition-all">
                            <TrashIcon class="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div>
                            <label class="text-[9px] font-bold uppercase text-slate-400 mb-1 block">Prix ($)</label>
                            <input v-model.number="prod.prix" type="number"
                              class="w-full h-9 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 text-xs font-bold outline-none" />
                          </div>
                          <div>
                            <label class="text-[9px] font-bold uppercase text-slate-400 mb-1 block">Part de Marché
                              (%)</label>
                            <input v-model.number="prod.partMarche" type="number"
                              class="w-full h-9 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 text-xs font-bold outline-none" />
                          </div>
                        </div>

                        <div>
                          <label class="text-[9px] font-bold uppercase text-slate-400 mb-2 block">Variables du
                            Produit</label>
                          <div class="space-y-1.5">
                            <div v-for="(vVal, vKey) in prod.variables" :key="vKey"
                              class="flex items-center gap-2 text-xs">
                              <span class="font-bold text-emerald-600 dark:text-emerald-400 min-w-[80px] uppercase">{{
                                vKey }}</span>
                              <input v-model="prod.variables[vKey]"
                                class="flex-1 h-8 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 text-[11px] outline-none"
                                placeholder="Valeur" />
                            </div>
                          </div>
                          <div class="flex items-center gap-2 mt-2">
                            <input v-model="newProdVarKey[u.id + '-' + pIdx]" placeholder="Nouvelle variable..."
                              class="h-8 flex-1 text-[10px] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 outline-none" />
                            <input v-model="newProdVarVal[u.id + '-' + pIdx]" placeholder="Valeur"
                              class="h-8 w-24 text-[10px] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 outline-none" />
                            <button @click="addProdVariable(u, pIdx)"
                              class="h-8 px-3 bg-emerald-600 text-white text-[9px] font-bold rounded-lg hover:bg-emerald-700 transition">+</button>
                          </div>
                        </div>
                      </div>

                      <!-- Ajouter produit -->
                      <div class="flex items-center gap-2 pt-2">
                        <input v-model="newProdName[u.id]" placeholder="Nouveau produit..."
                          class="flex-1 h-10 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 text-xs outline-none" />
                        <button @click="addProduit(u)"
                          class="px-5 h-10 bg-emerald-600 text-white text-[10px] font-bold uppercase rounded-lg hover:bg-emerald-700 transition flex items-center gap-2">
                          <PlusIcon class="w-3.5 h-3.5" /> Ajouter
                        </button>
                      </div>
                    </div>

                    <!-- ========== TAB : SEGMENTATION ========== -->
                    <div v-if="activeDetailTab[u.id] === 'segmentation'" class="space-y-4">
                      <StepWizard />
                    </div>

                    <!-- ========== TAB : CIBLAGE ========== -->
                    <div v-if="activeDetailTab[u.id] === 'ciblage'" class="space-y-4">

                      <!-- Summary Stats -->
                      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div class="bg-slate-900 rounded-xl p-5 text-white shadow-xl relative overflow-hidden">
                          <div class="absolute inset-0 bg-gradient-to-br from-indigo-600/20 to-transparent pointer-events-none"></div>
                          <div class="relative z-10">
                            <p class="text-[9px] font-black text-indigo-400 uppercase mb-2 tracking-[0.3em]">Volume de Marché Ciblé</p>
                            <p class="text-4xl font-black tracking-tighter tabular-nums">{{ formatNumber(ciblageTotalVolume) }}</p>
                          </div>
                        </div>
                        <div class="bg-white dark:bg-slate-800/50 rounded-xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm">
                          <p class="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-2">Segments Actifs</p>
                          <p class="text-4xl font-black tracking-tighter text-slate-900 dark:text-white tabular-nums">{{ ciblageTargets.length }}</p>
                        </div>
                        <div class="bg-white dark:bg-slate-800/50 rounded-xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm">
                          <p class="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-2">Score de Priorité</p>
                          <p class="text-4xl font-black tracking-tighter text-emerald-600 tabular-nums">{{ Math.min(ciblageTargets.length * 25, 100) }}%</p>
                        </div>
                      </div>

                      <!-- Registry Table -->
                      <div class="bg-white dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                        <div v-if="ciblageTargets.length > 0">
                          <table class="w-full text-left">
                            <thead>
                              <tr class="text-[10px] font-black uppercase text-slate-500 border-b border-slate-100 dark:border-slate-700">
                                <th class="py-4 px-5">Segment</th>
                                <th class="py-4 px-5">Axe Stratégique</th>
                                <th class="py-4 px-5 text-right">Potentiel (Hab.)</th>
                                <th class="py-4 px-5 text-right">Ratio Flux</th>
                                <th class="py-4 px-5 text-center">Actions</th>
                              </tr>
                            </thead>
                            <tbody class="divide-y divide-slate-50 dark:divide-slate-700/50">
                              <tr v-for="target in ciblageTargets" :key="target.id" class="hover:bg-indigo-50/30 dark:hover:bg-indigo-900/10 transition-all">
                                <td class="py-4 px-5">
                                  <div class="flex items-center gap-3">
                                    <div class="w-10 h-10 rounded-xl bg-slate-900 dark:bg-indigo-600 flex items-center justify-center text-white text-xs font-black shadow-sm">
                                      {{ target.name.substring(0, 2).toUpperCase() }}
                                    </div>
                                    <span class="text-sm font-black text-slate-900 dark:text-white uppercase">{{ target.name }}</span>
                                  </div>
                                </td>
                                <td class="py-4 px-5">
                                  <span class="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-[9px] font-black uppercase rounded-lg border border-slate-200 dark:border-slate-700">
                                    {{ target.category }}
                                  </span>
                                </td>
                                <td class="py-4 px-5 text-right">
                                  <span class="text-lg font-black text-indigo-600 dark:text-indigo-400 tabular-nums">{{ formatNumber(target.volume) }}</span>
                                </td>
                                <td class="py-4 px-5 text-right">
                                  <span class="text-[10px] font-black text-slate-500 tabular-nums uppercase">{{ (target.ratio * 100).toFixed(2) }}% flux</span>
                                </td>
                                <td class="py-4 px-5 text-center">
                                  <button @click="removeCiblageTarget(target.id)" class="w-8 h-8 flex items-center justify-center bg-red-100 dark:bg-red-900/20 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all active:scale-90 border border-red-500/10">
                                    <TrashIcon class="w-3.5 h-3.5" />
                                  </button>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                        <div v-else class="py-16 flex flex-col items-center justify-center text-center space-y-4">
                          <div class="w-20 h-20 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-300">
                            <Layers class="w-10 h-10 text-slate-300 dark:text-slate-600" />
                          </div>
                          <div>
                            <h4 class="text-lg font-black text-slate-500 dark:text-slate-400 uppercase">Aucune Cible</h4>
                            <p class="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Utilisez le moteur de segmentation pour capturer des cibles</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <!-- ========== TAB : POSITIONEMENT ========== -->
                    <div v-if="activeDetailTab[u.id] === 'positionement'" class="space-y-4">
                      <div class="flex flex-col lg:flex-row gap-4">
                        <!-- Sidebar Controls -->
                        <div class="w-full lg:w-72 bg-white dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 p-4 space-y-4 shrink-0">
                          <!-- Axis Labels -->
                          <div class="space-y-3">
                            <h4 class="text-[9px] font-black uppercase text-slate-500 tracking-widest">Paramétrage des Axes</h4>
                            <div class="space-y-2">
                              <label class="text-[8px] font-black text-slate-400 uppercase tracking-widest">Axe Vertical</label>
                              <div class="flex gap-2">
                                <input v-model="posLabels[u.id].yTop" class="flex-1 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-2 rounded-lg text-[9px] font-black uppercase outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Top" />
                                <input v-model="posLabels[u.id].yBottom" class="flex-1 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-2 rounded-lg text-[9px] font-black uppercase outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Bottom" />
                              </div>
                            </div>
                            <div class="space-y-2">
                              <label class="text-[8px] font-black text-slate-400 uppercase tracking-widest">Axe Horizontal</label>
                              <div class="flex gap-2">
                                <input v-model="posLabels[u.id].xLeft" class="flex-1 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-2 rounded-lg text-[9px] font-black uppercase outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Left" />
                                <input v-model="posLabels[u.id].xRight" class="flex-1 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-2 rounded-lg text-[9px] font-black uppercase outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Right" />
                              </div>
                            </div>
                          </div>
                          <!-- Segments List -->
                          <div class="space-y-3">
                            <div class="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-2">
                              <h4 class="text-[9px] font-black uppercase text-slate-500 tracking-widest">Segments en Lab</h4>
                              <span class="text-[9px] font-black text-indigo-600 bg-indigo-100 dark:bg-indigo-900/30 px-2 py-0.5 rounded-lg">{{ posSegments[u.id]?.length || 0 }}</span>
                            </div>
                            <div v-for="(seg, sIdx) in posSegments[u.id] || []" :key="seg.id" class="bg-slate-50 dark:bg-slate-900/50 p-3 rounded-lg border border-slate-200 dark:border-slate-700 space-y-2">
                              <div class="flex items-center justify-between gap-2">
                                <input v-model="seg.name" class="flex-1 bg-transparent border-none p-0 text-[9px] font-black uppercase outline-none text-slate-800 dark:text-white" />
                                <button @click="removePosSegment(u.id, sIdx)" class="p-1 text-slate-300 hover:text-red-500">
                                  <TrashIcon class="w-3 h-3" />
                                </button>
                              </div>
                              <div class="grid grid-cols-2 gap-3">
                                <div>
                                  <div class="flex justify-between text-[7px] font-black text-slate-400 uppercase tracking-widest">X <span class="text-indigo-600">{{ seg.x }}</span></div>
                                  <input type="range" v-model.number="seg.x" min="-100" max="100" class="w-full h-1 bg-slate-200 dark:bg-slate-700 rounded-full appearance-none accent-slate-900 dark:accent-indigo-500 cursor-pointer mt-1" />
                                </div>
                                <div>
                                  <div class="flex justify-between text-[7px] font-black text-slate-400 uppercase tracking-widest">Y <span class="text-indigo-600">{{ seg.y }}</span></div>
                                  <input type="range" v-model.number="seg.y" min="-100" max="100" class="w-full h-1 bg-slate-200 dark:bg-slate-700 rounded-full appearance-none accent-slate-900 dark:accent-indigo-500 cursor-pointer mt-1" />
                                </div>
                              </div>
                            </div>
                            <button @click="addPosSegment(u.id)" class="w-full py-3 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-lg text-[8px] font-black uppercase text-slate-400 hover:text-indigo-600 hover:border-indigo-500 transition-all flex items-center justify-center gap-2">
                              <PlusIcon class="w-3 h-3" /> Ajouter Segment
                            </button>
                          </div>
                        </div>
                        <!-- 2D Matrix -->
                        <div class="flex-1 bg-white dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 relative overflow-hidden aspect-square max-h-[600px]">
                          <!-- Heatmap -->
                          <div class="absolute inset-0 opacity-10" :style="posHeatmapStyle"></div>
                          <!-- Grid -->
                          <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div class="absolute h-full w-px bg-slate-200 dark:bg-slate-700"></div>
                            <div class="absolute w-full h-px bg-slate-200 dark:bg-slate-700"></div>
                            <!-- Axis Labels -->
                            <div class="absolute top-3 font-black text-[8px] uppercase tracking-widest text-indigo-600 bg-white/90 dark:bg-slate-800/90 px-3 py-1.5 rounded-lg shadow border border-indigo-100 dark:border-indigo-900/30">
                              {{ posLabels[u.id]?.yTop || 'Attractivité Haute' }}
                            </div>
                            <div class="absolute bottom-3 font-black text-[8px] uppercase tracking-widest text-slate-400 bg-white/90 dark:bg-slate-800/90 px-3 py-1.5 rounded-lg shadow border border-slate-100 dark:border-slate-700">
                              {{ posLabels[u.id]?.yBottom || 'Attractivité Basse' }}
                            </div>
                            <div class="absolute left-3 font-black text-[8px] uppercase tracking-widest text-slate-400 bg-white/90 dark:bg-slate-800/90 px-3 py-1.5 rounded-lg shadow border border-slate-100 dark:border-slate-700 -rotate-90 origin-left">
                              {{ posLabels[u.id]?.xLeft || 'Risque Bas' }}
                            </div>
                            <div class="absolute right-3 font-black text-[8px] uppercase tracking-widest text-indigo-600 bg-white/90 dark:bg-slate-800/90 px-3 py-1.5 rounded-lg shadow border border-indigo-100 dark:border-indigo-900/30 rotate-90 origin-right">
                              {{ posLabels[u.id]?.xRight || 'Risque Élevé' }}
                            </div>
                          </div>
                          <!-- Segment Nodes -->
                          <div v-for="seg in posSegments[u.id] || []" :key="seg.id"
                            class="absolute transition-all duration-700 ease-out z-10"
                            :style="{ left: `calc(50% + ${seg.x / 2.3}%)`, bottom: `calc(50% + ${seg.y / 2.3}%)` }">
                            <div class="group/node -translate-x-1/2 translate-y-1/2 flex flex-col items-center">
                              <div class="w-10 h-10 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-4 border-white dark:border-slate-800 shadow-xl flex items-center justify-center text-[9px] font-black">
                                {{ seg.name.substring(0, 2).toUpperCase() }}
                              </div>
                              <div class="absolute bottom-full mb-2 px-3 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-lg shadow-lg opacity-0 group-hover/node:opacity-100 transition-all pointer-events-none whitespace-nowrap text-[8px] font-black uppercase">
                                {{ seg.name }} — X:{{ seg.x }} Y:{{ seg.y }}
                              </div>
                            </div>
                          </div>
                          <div v-if="!posSegments[u.id]?.length" class="absolute inset-0 flex items-center justify-center opacity-10">
                            <Layers class="w-24 h-24 text-slate-400" />
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>
                </td>
              </tr>
            </template>
          </tbody>
        </table>

        <!-- ========== BAS : AJOUT UNIVERS ========== -->
        <div class="p-6 bg-slate-50 dark:bg-slate-900/80 border-t border-slate-200 dark:border-slate-800">
          <div class="max-w-3xl mx-auto flex flex-col md:flex-row items-center gap-4">
            <input v-model="newUniversName" placeholder="Nom du nouvel univers concurrentiel"
              class="w-full h-12 bg-white dark:bg-slate-950 rounded-xl border border-slate-300 dark:border-slate-700 px-6 text-sm focus:ring-4 focus:ring-purple-500/10 focus:border-purple-500 outline-none transition-all shadow-inner" />
            <button @click="addUnivers"
              class="w-full md:w-64 h-12 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold rounded-xl hover:shadow-lg hover:scale-[1.02] active:scale-95 transition-all">
              + Créer un Univers
            </button>
          </div>

          <div class="mt-8 flex justify-center">
            <button @click="saveAll"
              class="group flex items-center gap-3 px-10 py-4 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 shadow-xl transition-all">
              <SaveIcon class="w-5 h-5 group-hover:rotate-12 transition-transform" />
              ENREGISTRER TOUTES LES MODIFICATIONS
            </button>
          </div>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import StepWizard from '@/components/strategy/StepWizard.vue'
import { useStrategyStore } from '@/composables/useStrategyStore'
import {
  TrashIcon, SaveIcon, PlusIcon,
  ChevronRightIcon, ChevronDownIcon,
  Package as PackageIcon,
  Layers, X,
  Landmark, TrendingUp, Users, Cpu, Leaf, Scale,
  ArrowUp, ArrowDown, TrendingDown, Briefcase, ShoppingCart, DoorOpen, Replace, GitFork
} from 'lucide-vue-next'

const { potentialTargets, removePotentialTarget } = useStrategyStore()

const pestelCategories = {
  politique:     { label: 'Politique',       icon: Landmark,    color: '#6366f1' },
  economique:    { label: 'Économique',      icon: TrendingUp,  color: '#10b981' },
  socioculturel: { label: 'Socioculturel',  icon: Users,       color: '#f59e0b' },
  technologique: { label: 'Technologique',  icon: Cpu,         color: '#3b82f6' },
  environnemental: { label: 'Environnemental', icon: Leaf,     color: '#22c55e' },
  legal:         { label: 'Légal',           icon: Scale,       color: '#ef4444' },
}

const microSubTabs = [
  { key: 'swot',   label: 'SWOT',         icon: ArrowUp },
  { key: 'porter', label: '5 Forces Porter', icon: Briefcase },
]

const swotCategories = {
  strengths:     { label: 'Forces',        icon: ArrowUp,        color: '#22c55e' },
  weaknesses:    { label: 'Faiblesses',    icon: ArrowDown,      color: '#ef4444' },
  opportunities: { label: 'Opportunités',  icon: TrendingUp,     color: '#3b82f6' },
  threats:       { label: 'Menaces',       icon: TrendingDown,   color: '#f59e0b' },
}

const porterCategories = {
  supplierPower: { label: 'Pouvoir Fournisseurs',  icon: ShoppingCart,   color: '#8b5cf6' },
  buyerPower:    { label: 'Pouvoir Clients',       icon: Users,          color: '#ec4899' },
  newEntrants:   { label: 'Nouveaux Entrants',     icon: DoorOpen,       color: '#f97316' },
  substitution:  { label: 'Substitution',          icon: Replace,        color: '#14b8a6' },
  rivalry:       { label: 'Rivalité Interne',      icon: GitFork,        color: '#6b7280' },
}

const detailTabs = [
  { key: 'macro', label: 'Macro-Environnement' },
  { key: 'micro', label: 'Micro-Environnement' },
  { key: 'ucr', label: 'UCR & Concurrents' },
  { key: 'produits', label: 'Produits' },
  { key: 'segmentation', label: 'Segmentation' },
  { key: 'ciblage', label: 'Ciblage' },
  { key: 'positionement', label: 'Positionement' },
]

// --- Données initiales ---
const univers = ref([
  {
    id: 1,
    univerConcurentiel: 'Énergie',
    macroEnvironnement: {
      politique: [
        { id: 'pol1', name: 'Réglementation sectorielle', description: 'Nouvelles lois sur le cadre des investissements énergétiques en RDC', impact: 'neutre', example: 'Loi n°23/2024' },
        { id: 'pol2', name: 'Stabilité gouvernementale', description: 'Climat politique apaisé favorisant les partenariats public-privé', impact: 'positif' }
      ],
      economique: [
        { id: 'eco1', name: 'Croissance du PIB', description: 'Croissance économique soutenue tirée par les investissements', impact: 'positif', example: 'PIB +6.2% en 2025' },
        { id: 'eco2', name: 'Inflation', description: 'Pression inflationniste sur les coûts opérationnels', impact: 'negatif', example: 'Inflation 12%' },
        { id: 'eco3', name: 'Taux de change', description: 'Volatilité du franc congolais impactant les importations', impact: 'negatif' }
      ],
      socioculturel: [
        { id: 'soc1', name: 'Urbanisation', description: 'Exode rural accru augmentant la demande énergétique urbaine', impact: 'positif', example: '+4% citadins/an' },
        { id: 'soc2', name: 'Conscience écologique', description: 'Demande croissante pour des solutions durables', impact: 'positif' }
      ],
      technologique: [
        { id: 'tech1', name: 'Innovation solaire', description: 'Baisse des coûts des panneaux solaires de 40% en 3 ans', impact: 'positif', example: 'Panneaux 400W à 250$' },
        { id: 'tech2', name: 'Digitalisation', description: 'Adoption des smarts grids et compteurs intelligents', impact: 'neutre' }
      ],
      environnemental: [
        { id: 'env1', name: 'Changement climatique', description: 'Régimes de pluie irréguliers impactant l\'hydroélectricité', impact: 'negatif' },
        { id: 'env2', name: 'Ressources naturelles', description: 'Potentiel solaire et éolien élevé dans la région', impact: 'positif', example: '5.5 kWh/m²/jour' }
      ],
      legal: [
        { id: 'leg1', name: 'Code des investissements', description: 'Nouveau code offrant des avantages fiscaux aux énergies renouvelables', impact: 'positif', example: 'Exonération 5 ans' },
        { id: 'leg2', name: 'Normes environnementales', description: 'Renforcement des normes d\'émission pour les industries', impact: 'negatif' }
      ]
    },
    microEnvironnement: {
      swot: {
        strengths: [
          { id: 's1', name: 'Équipe technique qualifiée', description: 'Ingénieurs formés aux standards internationaux' },
          { id: 's2', name: 'Partenariats locaux solides', description: 'Réseau de distributeurs couvrant 15 provinces' },
          { id: 's3', name: 'Certifications qualité', description: 'ISO 9001 et normes IEC pour tous les équipements' }
        ],
        weaknesses: [
          { id: 'w1', name: 'Dépendance aux importations', description: '80% des composants viennent de l\'étranger' },
          { id: 'w2', name: 'Capacité de production limitée', description: 'Usine tourne à 60% de sa capacité' }
        ],
        opportunities: [
          { id: 'o1', name: 'Programme national électrification', description: 'Plan gouvernemental 500K foyers d\'ici 2028' },
          { id: 'o2', name: 'Baisse des coûts solaires', description: 'Prix des panneaux en chute de 15% par an' }
        ],
        threats: [
          { id: 't1', name: 'Concurrence chinoise agressive', description: 'Produits low-cost inondent le marché' },
          { id: 't2', name: 'Instabilité sécuritaire', description: 'Zones de desserte affectées par l\'insécurité' }
        ]
      },
      porter: {
        supplierPower: [
          { id: 'ps1', name: 'Concentration des fournisseurs', description: '3 fournisseurs contrôlent 70% du marché des panneaux', level: 4 },
          { id: 'ps2', name: 'Coûts de changement élevés', description: 'Changer de fournisseur implique des frais de requalification', level: 3 }
        ],
        buyerPower: [
          { id: 'pb1', name: 'Grands comptes étatiques', description: 'Les appels d\'offres publics ont un fort pouvoir de négociation', level: 4 },
          { id: 'pb2', name: 'Sensibilité au prix', description: 'Clients ménages très sensibles au coût initial', level: 3 }
        ],
        newEntrants: [
          { id: 'ne1', name: 'Barrières réglementaires', description: 'Agréments ministériels nécessaires', level: 2 },
          { id: 'ne2', name: 'Investissement initial élevé', description: 'Installation usine: $2M minimum', level: 2 }
        ],
        substitution: [
          { id: 'sub1', name: 'Générateurs diesel', description: 'Solution de secours largement utilisée malgré le coût', level: 3 },
          { id: 'sub2', name: 'Réseau national SNEL', description: 'Amélioration progressive du réseau électrique', level: 2 }
        ],
        rivalry: [
          { id: 'r1', name: 'Guerre des prix', description: 'Marges comprimées par la concurrence agressive', level: 4 },
          { id: 'r2', name: 'Différenciation faible', description: 'Produits peu différenciés entre concurrents', level: 3 }
        ]
      }
    },
    produits: [
      {
        nom: 'Panneau Solaire 400W',
        prix: 450,
        partMarche: 15,
        variables: { autonomie: '24h', garantie: '5 ans' }
      }
    ],
    UCR: [
      {
        nominamtion: 'Hydroélectrique',
        concurents: [
          {
            nomination: 'Virunga SARL',
            variables: {
              qualité: { description: 'Qualité du service', cote: 10 },
              notoriété: { description: 'Notoriété sur le marché', cote: 8 },
            },
          },
        ],
      },
    ],
  },
  {
    id: 2,
    univerConcurentiel: 'Transport',
    macroEnvironnement: {
      politique: [
        { id: 'pol-tr1', name: 'Libéralisation du transport', description: 'Ouverture du secteur aux opérateurs privés', impact: 'positif', example: 'Loi 2024/Transport' },
        { id: 'pol-tr2', name: 'Taxes sur les carburants', description: 'Augmentation des taxes impactant les coûts', impact: 'negatif' }
      ],
      economique: [
        { id: 'eco-tr1', name: 'Coût du carburant', description: 'Volatilité des prix pétroliers', impact: 'negatif', example: '+15% en 2025' },
        { id: 'eco-tr2', name: 'Subventions publiques', description: 'Programme de subventions pour transports propres', impact: 'positif' }
      ],
      socioculturel: [
        { id: 'soc-tr1', name: 'Mobilité urbaine', description: 'Besoins croissants de transport dans les grandes villes', impact: 'positif', example: 'Kinshasa: 15M hab.' },
        { id: 'soc-tr2', name: 'Préférences écologiques', description: 'Demande de véhicules électriques', impact: 'positif' }
      ],
      technologique: [
        { id: 'tech-tr1', name: 'Véhicules électriques', description: 'Adoption croissante des bus électriques', impact: 'positif' },
        { id: 'tech-tr2', name: 'Applications mobiles', description: 'Digitalisation de la réservation et du paiement', impact: 'positif', example: 'Uber, Yango' }
      ],
      environnemental: [
        { id: 'env-tr1', name: 'Pollution atmosphérique', description: 'Niveaux de pollution élevés dans les centres-villes', impact: 'negatif' },
        { id: 'env-tr2', name: 'Transition énergétique', description: 'Pression pour réduire les émissions de CO2', impact: 'neutre' }
      ],
      legal: [
        { id: 'leg-tr1', name: 'Code de la route', description: 'Nouvelles réglementations sur les normes de sécurité', impact: 'neutre' },
        { id: 'leg-tr2', name: 'Licences d\'exploitation', description: 'Processus d\'octroi des licences complexe', impact: 'negatif' }
      ]
    },
    microEnvironnement: {
      swot: {
        strengths: [
          { id: 's-tr1', name: 'Flotte moderne', description: 'Véhicules < 3 ans d\'âge moyen' },
          { id: 's-tr2', name: 'Couverture nationale', description: 'Présence dans 12 provinces' }
        ],
        weaknesses: [
          { id: 'w-tr1', name: 'Coûts d\'exploitation élevés', description: 'Carburant + entretien = 65% du CA' },
          { id: 'w-tr2', name: 'Retards fréquents', description: '30% des trajets accusent +1h de retard' }
        ],
        opportunities: [
          { id: 'o-tr1', name: 'Subventions véhicules propres', description: 'Programme gouvernemental pour bus électriques' },
          { id: 'o-tr2', name: 'Digitalisation', description: 'Boom des apps de réservation en ligne' }
        ],
        threats: [
          { id: 't-tr1', name: 'Taxes carburant', description: 'Hausse prévue de 15% des taxes en 2026' },
          { id: 't-tr2', name: 'Motos-taxis', description: 'Concurrence informelle croissante dans les villes' }
        ]
      },
      porter: {
        supplierPower: [
          { id: 'ps-tr1', name: 'Fabricants uniques', description: 'Pièces détachées importées d\'un seul fournisseur', level: 4 }
        ],
        buyerPower: [
          { id: 'pb-tr1', name: 'Clients très mobiles', description: 'Faible fidélité, changement de transporteur facile', level: 5 }
        ],
        newEntrants: [
          { id: 'ne-tr1', name: 'Barrière faible', description: 'Achat d\'un bus et licence suffisent', level: 2 }
        ],
        substitution: [
          { id: 'sub-tr1', name: 'Transport informel', description: 'Motos, minibus non régulés', level: 4 }
        ],
        rivalry: [
          { id: 'r-tr1', name: 'Très forte concurrence', description: '+ de 20 opérateurs sur Kinshasa', level: 5 }
        ]
      }
    },
    produits: [
      {
        nom: 'Bus Electrique City',
        prix: 120000,
        partMarche: 8,
        variables: { autonomie: '200km', capacité: '80 pers.' }
      }
    ],
    UCR: [
      {
        nominamtion: 'Terrestre',
        concurents: [
          {
            nomination: 'Mapasa Car',
            variables: {
              qualité: { description: 'Qualité des véhicules', cote: 10 },
              notoriété: { description: 'Popularité', cote: 8 },
            },
          },
        ],
      },
    ],
  },
])

// --- Accordéon ---
const expandedUnivers = reactive({})
const expandedUCR = reactive({})
const expandedConc = reactive({})
const activeDetailTab = reactive({})

function toggleDetails(id) {
  expandedUnivers[id] = !expandedUnivers[id]
  if (expandedUnivers[id] && !activeDetailTab[id]) {
    activeDetailTab[id] = 'macro'
  }
}
function toggleExpandUcr(uId, j) {
  const key = uId + '-' + j
  expandedUCR[key] = !expandedUCR[key]
}
function toggleExpandConc(uId, j, k) {
  const key = uId + '-' + j + '-' + k
  expandedConc[key] = !expandedConc[key]
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function totalConcurents(u: any) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return u.UCR.reduce((sum: number, ucr: any) => sum + (ucr.concurents?.length || 0), 0)
}

// --- Champs temporaires ---
const newUniversName = ref('')
const newUcrNames = reactive({})
const newConcNames = reactive({})
const newVariableName = reactive({})
const newVariableDescription = reactive({})
const newVariableCote = reactive({})
const pestelNewName = reactive({})
const pestelNewExample = reactive({})
const pestelNewImpact = reactive({})
const microSubTab = reactive({})
const swotNewName = reactive({})
const porterNewName = reactive({})
const porterNewLevel = reactive({})
const newProdName = reactive({})
const newProdVarKey = reactive({})
const newProdVarVal = reactive({})

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function getPestelItems(u: any, catKey: string) {
  return u.macroEnvironnement[catKey] || []
}

function addPestelItem(u, catKey) {
  const key = u.id + '-' + catKey
  const name = pestelNewName[key]
  if (!name) return
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const item: Record<string, any> = {
    id: 'pestel-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
    name,
    description: '',
    impact: pestelNewImpact[key] || 'neutre',
  }
  if (pestelNewExample[key]) item.example = pestelNewExample[key]
  if (!u.macroEnvironnement[catKey]) u.macroEnvironnement[catKey] = []
  u.macroEnvironnement[catKey].push(item)
  pestelNewName[key] = ''
  pestelNewExample[key] = ''
  pestelNewImpact[key] = 'positif'
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function removePestelItem(u: any, catKey: string, idx: number) {
  if (u.macroEnvironnement[catKey]) {
    u.macroEnvironnement[catKey].splice(idx, 1)
  }
}

function addUnivers() {
  if (!newUniversName.value) return
  univers.value.push({
    id: Date.now(),
    univerConcurentiel: newUniversName.value,
    macroEnvironnement: {
      politique: [],
      economique: [],
      socioculturel: [],
      technologique: [],
      environnemental: [],
      legal: []
    },
    microEnvironnement: {
      swot: { strengths: [], weaknesses: [], opportunities: [], threats: [] },
      porter: { supplierPower: [], buyerPower: [], newEntrants: [], substitution: [], rivalry: [] }
    } /* eslint-disable-line @typescript-eslint/no-explicit-any */ as any,
    produits: [],
    UCR: [],
  })
  const id = univers.value[univers.value.length - 1].id
  expandedUnivers[id] = true
  activeDetailTab[id] = 'macro'
  newUniversName.value = ''
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const addUCR = (u: any) => {
  if (!newUcrNames[u.id]) return
  u.UCR.push({ nominamtion: newUcrNames[u.id], concurents: [] })
  newUcrNames[u.id] = ''
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const addConcurrent = (u: any, ucr: any) => {
  const key = u.id + '-' + ucr.nominamtion
  if (!newConcNames[key]) return
  ucr.concurents.push({ nomination: newConcNames[key], variables: {} })
  newConcNames[key] = ''
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const addVariable = (conc: any) => {
  const name = newVariableName[conc.nomination]
  const desc = newVariableDescription[conc.nomination]
  const cote = newVariableCote[conc.nomination]
  if (!name || !desc || cote === undefined || cote === '') return
  conc.variables[name] = { description: desc, cote }
  newVariableName[conc.nomination] = ''
  newVariableDescription[conc.nomination] = ''
  newVariableCote[conc.nomination] = ''
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function getSwotItems(u: any, catKey: string) {
  return u.microEnvironnement?.swot?.[catKey] || []
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function addSwotItem(u: any, catKey: string) {
  const key = u.id + '-' + catKey
  const name = swotNewName[key]
  if (!name) return
  if (!u.microEnvironnement.swot[catKey]) u.microEnvironnement.swot[catKey] = []
  u.microEnvironnement.swot[catKey].push({
    id: 'swot-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
    name,
    description: ''
  })
  swotNewName[key] = ''
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function removeSwotItem(u: any, catKey: string, idx: number) {
  u.microEnvironnement?.swot?.[catKey]?.splice(idx, 1)
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function getPorterItems(u: any, catKey: string) {
  return u.microEnvironnement?.porter?.[catKey] || []
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function addPorterItem(u: any, catKey: string) {
  const key = u.id + '-' + catKey
  const name = porterNewName[key]
  if (!name) return
  if (!u.microEnvironnement.porter[catKey]) u.microEnvironnement.porter[catKey] = []
  u.microEnvironnement.porter[catKey].push({
    id: 'porter-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
    name,
    description: '',
    level: porterNewLevel[key] || 3
  })
  porterNewName[key] = ''
  porterNewLevel[key] = 3
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function removePorterItem(u: any, catKey: string, idx: number) {
  u.microEnvironnement?.porter?.[catKey]?.splice(idx, 1)
}

const addProduit = (u) => {
  const name = newProdName[u.id]
  if (!name) return
  u.produits.push({ nom: name, prix: 0, partMarche: 0, variables: {} })
  newProdName[u.id] = ''
}

const removeProduit = (u, idx) => u.produits.splice(idx, 1)

const addProdVariable = (u, pIdx) => {
  const key = u.id + '-' + pIdx
  const varName = newProdVarKey[key]
  const varVal = newProdVarVal[key]
  if (!varName) return
  u.produits[pIdx].variables[varName] = varVal || ''
  newProdVarKey[key] = ''
  newProdVarVal[key] = ''
}

// --- Fonctions de suppression ---
const removeUnivers = (index) => univers.value.splice(index, 1)
const removeUCR = (u, index) => u.UCR.splice(index, 1)
const removeConcurrent = (ucr, index) => ucr.concurents.splice(index, 1)
const removeVariable = (conc, varName) => delete conc.variables[varName]

// --- Ciblage (useStrategyStore) ---
const ciblageTargets = potentialTargets
const ciblageTotalVolume = computed(() => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return ciblageTargets.value.reduce((acc: number, target: any) => acc + target.volume, 0)
})
const removeCiblageTarget = (id: string | number) => {
  removePotentialTarget(id)
}

// --- Positionement ---
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const posSegments = reactive<Record<string | number, any[]>>({})
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const posLabels = reactive<Record<string | number, any>>({})

function ensurePosState(uId: string | number) {
  if (!posSegments[uId]) posSegments[uId] = []
  if (!posLabels[uId]) posLabels[uId] = {
    yTop: 'Attractivité Démog. Haute',
    yBottom: 'Attractivité Démog. Basse',
    xLeft: 'Risque Stratégique Bas',
    xRight: 'Risque Stratégique Élevé',
  }
}

function addPosSegment(uId: string | number) {
  ensurePosState(uId)
  posSegments[uId].push({
    id: 'pos-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
    name: 'Nouveau Segment ' + (posSegments[uId].length + 1),
    x: 0,
    y: 0,
  })
}

function removePosSegment(uId: string | number, idx: number) {
  if (posSegments[uId]) posSegments[uId].splice(idx, 1)
}

const posHeatmapStyle = computed(() => ({
  background: 'radial-gradient(circle at 100% 0%, rgba(239, 68, 68, 0.15) 0%, rgba(251, 191, 36, 0.08) 50%, rgba(16, 185, 129, 0.15) 100%)'
}))

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const formatNumber = (n: any) => {
  if (n == null) return '0'
  return Number(n).toLocaleString('fr-FR')
}

// --- Fonction Enregistrer ---
const saveAll = () => {
  console.log('Données :', JSON.stringify(univers.value, null, 2))
  alert('Toutes les données ont été enregistrées (voir console).')
}
</script>

<style scoped>
.animate-fade-in {
  animation: fadeIn 0.3s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(8px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 10px;
}

.dark ::-webkit-scrollbar-thumb {
  background: #334155;
}

.custom-scrollbar::-webkit-scrollbar {
  height: 4px;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #d4d4d8;
  border-radius: 10px;
}
</style>
