<template>
  <AdminLayout>
    <div class="p-6 bg-slate-50/50 dark:bg-gray-950/50 min-h-screen backdrop-blur-sm pb-20">

      <!-- Header Section -->
      <div class="mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 animate-fade-in">
        <div class="relative">
          <div
            class="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-amani-primary to-amani-accent rounded-full hidden md:block">
          </div>
          <h1 class="text-3xl font-black text-slate-800 dark:text-white uppercase tracking-tighter">Paramétrage <span
              class="text-amani-primary">Produit & Workflow</span></h1>
          <p class="text-[11px] text-slate-500 font-black uppercase tracking-[0.2em] mt-1 ml-1 flex items-center gap-2">
            <PackageIcon class="w-3 h-3 text-amani-primary" />
            Ingénierie des processus, documents et structures de prix
          </p>
        </div>

        <div v-if="selectedProduct"
          class="flex bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl p-1.5 rounded-xl border border-white/20 dark:border-gray-800 shadow-xl overflow-x-auto no-scrollbar">
          <button v-for="tab in tabs" :key="tab.id" @click="currentTab = tab.id" :class="[
            'px-6 py-2.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all duration-300 flex items-center gap-2 whitespace-nowrap',
            currentTab === tab.id ? 'bg-amani-primary text-white shadow-lg shadow-amani-primary/20 scale-105' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-white/5'
          ]">
            <component :is="tab.icon" class="w-3.5 h-3.5" />
            {{ tab.name }}
          </button>
        </div>
      </div>

      <!-- Selection Step -->
      <div v-if="!selectedProduct" class=" animate-fade-in">
        <div
          class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800 shadow-2xl p-10 text-center">
          <div class="p-6 bg-amani-primary/10 rounded-3xl inline-block mb-6 text-amani-primary">
            <SearchIcon class="w-10 h-10" />
          </div>
          <h2 class="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tight mb-2">Sélectionner un
            <span class="text-amani-primary">Produit</span>
          </h2>
          <p class="text-slate-500 dark:text-slate-400 font-medium mb-10">Choisissez un produit dans la base pour
            configurer son cycle de vie et ses paramètres financiers.</p>

          <div class="relative max-w-xl mx-auto mb-10">
            <input v-model="searchQuery" type="text"
              class="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-2xl py-5 px-6 pl-14 text-sm font-bold text-slate-800 dark:text-white focus:ring-2 focus:ring-amani-primary shadow-inner"
              placeholder="Rechercher par nom ou référence..." />
            <SearchIcon class="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
            <button v-for="prod in filteredProducts" :key="prod.id" @click="selectProduct(prod)"
              class="flex items-center gap-4 p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 hover:border-amani-primary hover:shadow-xl hover:shadow-amani-primary/5 transition-all group text-left">
              <div
                class="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-900 overflow-hidden shrink-0 border border-slate-200 dark:border-slate-700">
                <img v-if="prod.image" :src="prod.image" class="w-full h-full object-cover">
                <PackageIcon v-else class="w-full h-full p-3 text-slate-300" />
              </div>
              <div class="flex-1 min-w-0">
                <h4 class="text-xs font-black text-slate-800 dark:text-white uppercase tracking-tight truncate">{{
                  prod.nom }}</h4>
                <p class="text-[9px] text-slate-400 font-bold uppercase tracking-wider">{{ prod.type }}</p>
              </div>
              <ChevronRightIcon
                class="w-4 h-4 text-slate-300 group-hover:text-amani-primary group-hover:translate-x-1 transition-all" />
            </button>
          </div>
        </div>
      </div>

      <!-- Content Area -->
      <div v-else class="animate-fade-in" style="animation-delay: 0.1s">

        <!-- Active Product Bar -->
        <div
          class="mb-8 flex items-center justify-between bg-amani-primary/5 dark:bg-amani-primary/10 border border-amani-primary/20 p-4 rounded-2xl backdrop-blur-md">
          <div class="flex items-center gap-4">
            <div
              class="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 flex items-center justify-center text-amani-primary shadow-sm">
              <PackageIcon class="w-5 h-5" />
            </div>
            <div>
              <span class="text-[9px] font-black uppercase text-amani-primary tracking-widest">Configuration
                active</span>
              <h3 class="text-sm font-black text-slate-800 dark:text-white uppercase tracking-tight">{{
                selectedProduct.nom }}</h3>
            </div>
          </div>
          <button @click="selectedProduct = null"
            class="flex items-center gap-2 px-4 py-2 text-[10px] font-black uppercase text-slate-500 hover:text-rose-500 transition-colors">
            <XIcon class="w-4 h-4" /> Changer de produit
          </button>
        </div>

        <!-- TAB 1: WORKFLOW -->
        <div v-if="currentTab === 'workflow'" class="space-y-8">
          <div class="grid grid-cols-12 gap-8">
            <div class="col-span-12 xl:col-span-8">
              <div
                class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800 shadow-2xl p-8 overflow-hidden relative">
                <div class="flex items-center justify-between mb-8">
                  <h2
                    class="text-xl font-black text-slate-800 dark:text-white uppercase tracking-tighter flex items-center gap-3">
                    <div class="p-2 bg-amani-primary rounded-xl">
                      <GitBranchIcon class="w-5 h-5 text-white" />
                    </div>
                    <span class="text-amani-primary">Parametrage</span>
                  </h2>
                  <button
                    class="px-4 py-2 bg-amani-primary/10 text-amani-primary rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-amani-primary hover:text-white transition-all">Enregistrer
                    le schéma</button>
                </div>

                <div class="relative py-10 px-4 flex flex-col gap-12 items-center">
                  <div
                    class="absolute left-1/2 top-20 bottom-20 w-0.5 bg-gradient-to-b from-amani-primary via-amani-accent to-slate-200 dark:to-slate-800 -translate-x-1/2 hidden md:block">
                  </div>

                  <div v-for="(step, index) in workflowSteps" :key="index" class="relative z-10 w-full max-w-xl group">
                    <div
                      class="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-white dark:border-slate-700 shadow-xl group-hover:border-amani-primary/50 transition-all duration-500 hover:-translate-y-1">
                      <div class="flex items-center gap-6">
                        <div
                          :class="['w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg shrink-0', step.active ? 'bg-amani-primary' : 'bg-slate-300 dark:bg-slate-700']">
                          <span class="text-sm font-black">{{ index + 1 }}</span>
                        </div>
                        <div class="flex-1">
                          <h3 class="text-sm font-black text-slate-800 dark:text-white uppercase tracking-tight">{{
                            step.name }}</h3>
                          <p class="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{{ step.department }}
                          </p>
                        </div>
                        <div class="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button class="p-2 hover:bg-slate-100 dark:hover:bg-white/5 rounded-lg text-slate-400">
                            <Edit3Icon class="w-4 h-4" />
                          </button>
                          <button @click="removeStep(index)"
                            class="p-2 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-lg text-rose-500">
                            <Trash2Icon class="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button @click="addStep"
                    class="relative z-10 p-6 bg-slate-100 dark:bg-slate-800 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-700 text-slate-400 hover:text-amani-primary hover:border-amani-primary/50 transition-all group w-full max-w-xl">
                    <div class="flex items-center justify-center gap-3">
                      <PlusIcon class="w-5 h-5 group-hover:scale-125 transition-transform" />
                      <span class="text-[10px] font-black uppercase tracking-[0.2em]">Ajouter une étape au
                        processus</span>
                    </div>
                  </button>
                </div>
              </div>
            </div>

            <div class="col-span-12 xl:col-span-4 space-y-8">
              <div
                class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800 shadow-2xl p-8">
                <h3
                  class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                  <LayersIcon class="w-4 h-4 text-amani-primary" /> Modèles Prédéfinis
                </h3>
                <div class="space-y-4">
                  <button v-for="template in workflowTemplates" :key="template.id" @click="applyTemplate(template)"
                    class="w-full text-left p-4 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-amani-primary/30 hover:bg-amani-primary/5 transition-all group">
                    <h4
                      class="text-xs font-black text-slate-800 dark:text-white uppercase tracking-tight group-hover:text-amani-primary">
                      {{ template.name }}</h4>
                    <p class="text-[10px] text-slate-400 mt-1 line-clamp-1">{{ template.steps.join(' → ') }}</p>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- TAB 2: DOCUMENTS -->
        <div v-if="currentTab === 'documents'" class="space-y-8">
          <div
            class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800 shadow-2xl p-8">
            <div class="flex items-center justify-between mb-10">
              <h2
                class="text-xl font-black text-slate-800 dark:text-white uppercase tracking-tighter flex items-center gap-3">
                <div class="p-2 bg-amani-accent rounded-xl">
                  <FileTextIcon class="w-5 h-5 text-white" />
                </div>
                Documents & <span class="text-amani-accent">Conformité</span>
              </h2>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div v-for="(doc, idx) in requiredDocuments" :key="idx"
                class="p-6 bg-slate-50/50 dark:bg-gray-800/30 rounded-3xl border border-slate-100 dark:border-gray-700 group hover:border-amani-accent transition-all">
                <div class="flex items-start justify-between mb-4">
                  <div class="p-3 bg-white dark:bg-slate-700 rounded-2xl shadow-sm">
                    <FileIcon class="w-5 h-5 text-amani-accent" />
                  </div>
                  <label class="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" v-model="doc.required" class="sr-only peer">
                    <div
                      class="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-gray-600 peer-checked:bg-amani-accent">
                    </div>
                  </label>
                </div>
                <h3 class="text-sm font-black text-slate-800 dark:text-white uppercase tracking-tight">{{ doc.name }}
                </h3>
                <p class="text-[10px] text-slate-400 font-bold uppercase mt-1 tracking-wider">Étape : {{ doc.stage }}
                </p>
                <div class="mt-4 pt-4 border-t border-slate-100 dark:border-gray-700 flex items-center justify-between">
                  <span class="text-[9px] font-black uppercase"
                    :class="doc.required ? 'text-rose-500' : 'text-slate-400'">{{ doc.required ? 'Obligatoire' :
                      'Facultatif' }}</span>
                  <button class="text-[9px] font-black uppercase text-amani-primary hover:underline">Editer
                    Template</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- TAB 3: PRICING -->
        <div v-if="currentTab === 'pricing'" class="space-y-8">
          <div class="grid grid-cols-12 gap-8">
            <div class="col-span-12 lg:col-span-7">
              <div
                class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800 shadow-2xl p-8">
                <h2
                  class="text-xl font-black text-slate-800 dark:text-white uppercase tracking-tighter flex items-center gap-3 mb-8">
                  <div class="p-2 bg-emerald-500 rounded-xl">
                    <DollarSignIcon class="w-5 h-5 text-white" />
                  </div>
                  Structure de <span class="text-emerald-500">Prix & Marges</span>
                </h2>

                <div class="space-y-6">
                  <div class="grid grid-cols-2 gap-6">
                    <div class="space-y-2">
                      <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Prix de Base
                        (HT)</label>
                      <div class="relative">
                        <input type="number"
                          class="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl p-4 text-sm font-black tabular-nums focus:ring-2 focus:ring-emerald-500"
                          placeholder="0.00">
                        <span class="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-black">$</span>
                      </div>
                    </div>
                    <div class="space-y-2">
                      <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Marge Cible
                        (%)</label>
                      <div class="relative">
                        <input type="number"
                          class="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl p-4 text-sm font-black tabular-nums focus:ring-2 focus:ring-emerald-500"
                          placeholder="25">
                        <span class="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-black">%</span>
                      </div>
                    </div>
                  </div>

                  <div class="p-6 bg-emerald-500/5 rounded-3xl border border-emerald-500/10">
                    <h3 class="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-4">Analyse des
                      Charges Appliquées</h3>
                    <div class="space-y-3">
                      <div v-for="(charge, i) in charges" :key="i"
                        class="flex items-center justify-between p-3 bg-white dark:bg-slate-800 rounded-xl shadow-sm">
                        <div class="flex items-center gap-3">
                          <div class="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                          <span class="text-xs font-bold text-slate-700 dark:text-slate-300">{{ charge.name }}</span>
                        </div>
                        <span class="text-xs font-black tabular-nums text-slate-900 dark:text-white">+{{ charge.value
                        }}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="col-span-12 lg:col-span-5">
              <div
                class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800 shadow-2xl p-8 h-full">
                <h3
                  class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-8 flex items-center gap-2">
                  <ActivityIcon class="w-4 h-4 text-rose-500" /> Tolérances & Écarts
                </h3>
                <div class="space-y-8">
                  <div class="p-6 bg-rose-500/5 rounded-3xl border border-rose-500/10">
                    <div class="flex justify-between items-center mb-4">
                      <span class="text-xs font-black text-rose-600 uppercase">Écart de Stock Tolérable</span>
                      <span class="text-xs font-black text-rose-600">2%</span>
                    </div>
                    <input type="range"
                      class="w-full h-1.5 bg-rose-200 dark:bg-rose-900/30 rounded-lg appearance-none cursor-pointer accent-rose-500">
                  </div>
                  <div class="p-6 bg-orange-500/5 rounded-3xl border border-orange-500/10">
                    <div class="flex justify-between items-center mb-4">
                      <span class="text-xs font-black text-orange-600 uppercase">Variabilité du Coût</span>
                      <span class="text-xs font-black text-orange-600">5%</span>
                    </div>
                    <input type="range"
                      class="w-full h-1.5 bg-orange-200 dark:bg-orange-900/30 rounded-lg appearance-none cursor-pointer accent-orange-500">
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- TAB 4: VARIABLES -->
        <div v-if="currentTab === 'variables'" class="space-y-8">
          <div class="grid grid-cols-12 gap-8">
            <div class="col-span-12 lg:col-span-8">
              <div
                class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800 shadow-2xl p-8">
                <div class="flex items-center justify-between mb-8">
                  <h2
                    class="text-xl font-black text-slate-800 dark:text-white uppercase tracking-tighter flex items-center gap-3">
                    <div class="p-2 bg-purple-500 rounded-xl">
                      <ActivityIcon class="w-5 h-5 text-white" />
                    </div>
                    Variables & <span class="text-purple-500">Coûts Dynamiques</span>
                  </h2>
                  <button @click="openVariableModal()"
                    class="px-4 py-2 bg-purple-500 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-purple-600 transition-all flex items-center gap-2">
                    <PlusIcon class="w-4 h-4" /> Nouvelle Variable
                  </button>
                </div>

                <div class="overflow-x-auto">
                  <table class="w-full">
                    <thead>
                      <tr
                        class="text-[10px] font-black uppercase text-slate-400 border-b border-slate-100 dark:border-slate-700">
                        <th class="py-4 px-4 text-left">Variable</th>
                        <th class="py-4 px-4 text-left">Liée à</th>
                        <th class="py-4 px-4 text-center">Niveau</th>
                        <th class="py-4 px-4 text-right">Prix</th>
                        <th class="py-4 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-50 dark:divide-slate-800">
                      <tr v-for="(variable, idx) in productVariables" :key="idx"
                        class="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                        <td class="py-4 px-4">
                          <div>
                            <span class="text-sm font-black text-slate-800 dark:text-white uppercase">{{ variable.name
                            }}</span>
                            <p class="text-[9px] text-slate-400">{{ variable.description }}</p>
                          </div>
                        </td>
                        <td class="py-4 px-4">
                          <span
                            :class="variable.linkType === 'service' ? 'bg-green-100 text-green-600' : variable.linkType === 'product' ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600'"
                            class="px-3 py-1 rounded-full text-[9px] font-black uppercase">
                            {{ variable.linkType === 'service' ? 'Service: ' + variable.linkName : variable.linkType ===
                              'product' ? 'Produit: ' + variable.linkName : variable.linkName }}
                          </span>
                        </td>
                        <td class="py-4 px-4 text-center">
                          <div class="flex items-center justify-center gap-2">
                            <div class="w-16 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                              <div class="h-full rounded-full transition-all"
                                :class="variable.level <= 3 ? 'bg-green-500' : variable.level <= 6 ? 'bg-yellow-500' : 'bg-red-500'"
                                :style="{ width: `${variable.level * 10}%` }"></div>
                            </div>
                            <span class="text-xs font-black"
                              :class="variable.level <= 3 ? 'text-green-600' : variable.level <= 6 ? 'text-yellow-600' : 'text-red-600'">{{
                                variable.level }}</span>
                          </div>
                        </td>
                        <td class="py-4 px-4 text-right">
                          <span class="text-sm font-black text-purple-500">{{ variable.price }} $/{{ variable.unit
                          }}</span>
                        </td>
                        <td class="py-4 px-4 text-right">
                          <div class="flex justify-end gap-2">
                            <button @click="editVariable(variable, idx)"
                              class="p-2 hover:bg-purple-100 dark:hover:bg-purple-900/20 rounded-lg transition-colors">
                              <Edit3Icon class="w-4 h-4 text-purple-500" />
                            </button>
                            <button @click="removeVariable(idx)"
                              class="p-2 hover:bg-rose-100 dark:hover:bg-rose-900/20 rounded-lg transition-colors">
                              <Trash2Icon class="w-4 h-4 text-rose-500" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div v-if="productVariables.length === 0" class="text-center py-12 text-slate-400">
                  <ActivityIcon class="w-12 h-12 mx-auto mb-4 opacity-30" />
                  <p class="text-xs font-black uppercase">Aucune variable définie</p>
                </div>
              </div>
            </div>

            <div class="col-span-12 lg:col-span-4 space-y-6">
              <div class="bg-purple-500/10 dark:bg-purple-900/20 rounded-xl border border-purple-500/20 p-8">
                <h3
                  class="text-[10px] font-black text-purple-600 uppercase tracking-widest mb-6 flex items-center gap-2">
                  <DollarSignIcon class="w-4 h-4" /> Résumé
                </h3>
                <div class="space-y-4">
                  <div class="flex justify-between items-center p-4 bg-white dark:bg-slate-800 rounded-xl">
                    <span class="text-xs font-black text-slate-600 dark:text-slate-400 uppercase">Total Variables</span>
                    <span class="text-lg font-black text-purple-500">{{ productVariables.length }}</span>
                  </div>
                  <div class="flex justify-between items-center p-4 bg-white dark:bg-slate-800 rounded-xl">
                    <span class="text-xs font-black text-slate-600 dark:text-slate-400 uppercase">Coût Total</span>
                    <span class="text-lg font-black text-green-500">{{ totalVariableCost }} $/unit</span>
                  </div>
                </div>
              </div>

              <div
                class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800 p-8">
                <h3
                  class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                  <LayersIcon class="w-4 h-4 text-purple-500" /> Prédéfinies
                </h3>
                <div class="space-y-3">
                  <button v-for="preset in presetVariables" :key="preset.name" @click="addPresetVariable(preset)"
                    class="w-full p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 hover:border-purple-500 hover:shadow-lg hover:shadow-purple-500/10 transition-all flex items-center justify-between">
                    <span class="text-xs font-black text-slate-700 dark:text-slate-300 uppercase">{{ preset.name
                    }}</span>
                    <span class="text-[9px] text-purple-500 font-bold">+</span>
                  </button>
                </div>
              </div>

              <div class="bg-blue-500/5 dark:bg-blue-900/10 rounded-xl border border-blue-500/20 p-8">
                <h3 class="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <BriefcaseIcon class="w-4 h-4" /> Services
                </h3>
                <div class="space-y-2 max-h-40 overflow-y-auto">
                  <div v-for="svc in allServices" :key="svc.id"
                    class="p-3 bg-white dark:bg-slate-800 rounded-xl cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all">
                    <span class="text-[10px] font-black text-slate-700 dark:text-slate-300 uppercase">{{ svc.name
                    }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      <!-- MODAL: ADD/EDIT VARIABLE -->
      <div v-if="showVariableModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/50 backdrop-blur-sm" @click="closeVariableModal"></div>
        <div
          class="relative bg-white dark:bg-slate-900 rounded-2xl shadow-3xl w-full max-w-lg p-8 animate-in zoom-in-95 duration-300 max-h-[90vh] overflow-y-auto">
          <div class="flex justify-between items-center mb-8">
            <h3 class="text-2xl font-black uppercase tracking-tighter text-purple-500">{{ editingVariable !== null ?
              'Modifier' : 'Nouvelle' }} Variable</h3>
            <button @click="closeVariableModal"
              class="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors">
              <XIcon class="w-6 h-6 text-slate-400" />
            </button>
          </div>

          <form @submit.prevent="saveVariable" class="space-y-6">
            <div>
              <label class="block text-[10px] font-black uppercase text-slate-400 mb-3 tracking-widest">Nom de la
                Variable</label>
              <input v-model="variableForm.name" type="text" required
                placeholder="Ex: Fragilité, Transport, Temperature..."
                class="w-full px-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-sm font-black uppercase outline-none focus:ring-4 focus:ring-purple-500/5 focus:border-purple-500 transition-all" />
            </div>

            <div>
              <label
                class="block text-[10px] font-black uppercase text-slate-400 mb-3 tracking-widest">Description</label>
              <textarea v-model="variableForm.description" rows="2" placeholder="Description..."
                class="w-full px-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-sm font-black uppercase outline-none focus:ring-4 focus:ring-purple-500/5 focus:border-purple-500 transition-all"></textarea>
            </div>

            <div>
              <label class="block text-[10px] font-black uppercase text-slate-400 mb-3 tracking-widest">Liée à</label>
              <div class="grid grid-cols-3 gap-3">
                <button type="button" @click="variableForm.linkType = 'product'"
                  :class="variableForm.linkType === 'product' ? 'bg-blue-500 text-white border-blue-500' : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-transparent'"
                  class="p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2">
                  <PackageIcon class="w-5 h-5" /><span class="text-[10px] font-black uppercase">Produit</span>
                </button>
                <button type="button" @click="variableForm.linkType = 'service'"
                  :class="variableForm.linkType === 'service' ? 'bg-green-500 text-white border-green-500' : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-transparent'"
                  class="p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2">
                  <BriefcaseIcon class="w-5 h-5" /><span class="text-[10px] font-black uppercase">Service</span>
                </button>
                <button type="button" @click="variableForm.linkType = 'none'"
                  :class="variableForm.linkType === 'none' ? 'bg-purple-500 text-white border-purple-500' : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-transparent'"
                  class="p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2">
                  <ActivityIcon class="w-5 h-5" /><span class="text-[10px] font-black uppercase">Autre</span>
                </button>
              </div>
            </div>

            <div v-if="variableForm.linkType !== 'none' && variableForm.linkType !== ''">
              <label class="block text-[10px] font-black uppercase text-slate-400 mb-3 tracking-widest">Sélectionner {{
                variableForm.linkType === 'product' ? 'le Produit' : 'le Service' }}</label>
              <select v-model="variableForm.linkId"
                class="w-full px-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-sm font-black uppercase outline-none focus:ring-4 focus:ring-purple-500/5 focus:border-purple-500 transition-all">
                <option value="">Sélectionner...</option>
                <option v-for="item in (variableForm.linkType === 'product' ? products : allServices)" :key="item.id"
                  :value="item.id">{{ item.nom || item.name }}</option>
              </select>
            </div>

            <div>
              <label class="block text-[10px] font-black uppercase text-slate-400 mb-3 tracking-widest">Niveau
                (0-10)</label>
              <div class="flex items-center gap-4">
                <input v-model.number="variableForm.level" type="range" min="0" max="10"
                  class="flex-1 h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-500" />
                <span class="text-2xl font-black text-purple-500 w-12 text-center">{{ variableForm.level }}</span>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-[10px] font-black uppercase text-slate-400 mb-3 tracking-widest">Prix
                  Unitaire</label>
                <input v-model.number="variableForm.price" type="number"
                  class="w-full px-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-sm font-black uppercase outline-none focus:ring-4 focus:ring-purple-500/5 focus:border-purple-500 transition-all"
                  placeholder="0" />
              </div>
              <div>
                <label class="block text-[10px] font-black uppercase text-slate-400 mb-3 tracking-widest">Unité</label>
                <select v-model="variableForm.unit"
                  class="w-full px-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-sm font-black uppercase outline-none focus:ring-4 focus:ring-purple-500/5 focus:border-purple-500 transition-all">
                  <option value="unit">unité</option>
                  <option value="kg">kg</option>
                  <option value="km">km</option>
                  <option value="heure">heure</option>
                  <option value="m2">m²</option>
                  <option value="voyage">voyage</option>
                </select>
              </div>
            </div>

            <div class="flex gap-4 pt-4">
              <button type="button" @click="closeVariableModal"
                class="flex-1 py-4 bg-slate-100 dark:bg-slate-800 text-slate-400 rounded-xl text-xs font-black uppercase transition-all hover:bg-slate-200 dark:hover:bg-slate-700">Annuler</button>
              <button type="submit"
                class="flex-1 py-4 bg-purple-500 text-white rounded-xl text-xs font-black uppercase shadow-xl shadow-purple-500/20 hover:bg-purple-600 transition-all">Enregistrer</button>
            </div>
          </form>
        </div>
      </div>

    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import AdminLayout from "@/components/layout/AdminLayout.vue"
import { PackageIcon, GitBranchIcon, FileTextIcon, DollarSignIcon, PlusIcon, Trash2Icon, Edit3Icon, LayersIcon, FileIcon, ActivityIcon, SearchIcon, ChevronRightIcon, XIcon, BriefcaseIcon } from "lucide-vue-next"

const currentTab = ref('workflow')
const selectedProduct = ref(null)
const searchQuery = ref('')
const showVariableModal = ref(false)
const editingVariable = ref(null)

const variableForm = reactive({
  name: '',
  description: '',
  linkType: 'none',
  linkId: '',
  level: 5,
  price: 0,
  unit: 'unit'
})

const products = ref([
  { id: 1, nom: 'Biscuit Parle-G', type: 'Produit Finis', image: null },
  { id: 2, nom: 'Savon Lux', type: 'Produit Finis', image: null },
  { id: 3, nom: 'Farine de Blé 25kg', type: 'Matière Première', image: null },
  { id: 4, nom: 'Huile de Palme 5L', type: 'Produit Semi-fini', image: null },
])

const allServices = ref([
  { id: 1, name: 'Audit Stratégique' },
  { id: 2, name: 'Campagne Social Media' },
  { id: 3, name: 'Maintenance Serveurs' },
  { id: 4, name: 'Formation Leadership' },
])

const productVariables = ref([
  { name: 'Fragilité', description: 'Risque de casse', linkType: 'none', linkId: '', linkName: 'Produit Standard', level: 7, price: 50, unit: 'kg' },
  { name: 'Sensibilité Temperature', description: 'Conservation chaleur', linkType: 'none', linkId: '', linkName: 'Produit Standard', level: 4, price: 25, unit: 'unit' },
  { name: 'Transport', description: 'Frais transport', linkType: 'service', linkId: 2, linkName: 'Maintenance Serveurs', level: 6, price: 100, unit: 'km' },
])

const totalVariableCost = computed(() => {
  return productVariables.value.reduce((sum, v) => sum + (v.price || 0), 0)
})

const presetVariables = [
  { name: 'Fragilité', description: 'Risque de casse', linkType: 'none', level: 5, price: 0, unit: 'unit' },
  { name: 'Température', description: 'Conservation tempérée', linkType: 'none', level: 5, price: 0, unit: 'unit' },
  { name: 'Humidité', description: 'Sensibilité humidité', linkType: 'none', level: 5, price: 0, unit: 'unit' },
  { name: 'Périssabilité', description: 'Durée de vie', linkType: 'none', level: 5, price: 0, unit: 'unit' },
  { name: 'Transport', description: 'Frais transport', linkType: 'service', level: 5, price: 100, unit: 'km' },
  { name: 'Manutention', description: 'Frais manutention', linkType: 'product', level: 4, price: 25, unit: 'kg' },
]

const addPresetVariable = (preset) => {
  const exists = productVariables.value.find(v => v.name.toLowerCase() === preset.name.toLowerCase())
  if (!exists) {
    let linkName = 'Variable'
    if (preset.linkType === 'service' && allServices.value.length > 0) {
      linkName = allServices.value[0].name
    }
    productVariables.value.push({ ...preset, linkId: preset.linkType === 'service' ? allServices.value[0]?.id : '', linkName: linkName })
  }
}

const openVariableModal = (variable = null) => {
  if (variable) {
    variableForm.name = variable.name
    variableForm.description = variable.description
    variableForm.linkType = variable.linkType
    variableForm.linkId = variable.linkId
    variableForm.level = variable.level
    variableForm.price = variable.price
    variableForm.unit = variable.unit
    editingVariable.value = variable
  } else {
    variableForm.name = ''
    variableForm.description = ''
    variableForm.linkType = 'none'
    variableForm.linkId = ''
    variableForm.level = 5
    variableForm.price = 0
    variableForm.unit = 'unit'
    editingVariable.value = null
  }
  showVariableModal.value = true
}

const editVariable = (variable, index) => { openVariableModal(variable) }

const removeVariable = (index) => {
  if (confirm('Êtes-vous sûr ?')) { productVariables.value.splice(index, 1) }
}

const saveVariable = () => {
  let linkName = 'Variable'
  if (variableForm.linkType === 'product') {
    const prod = products.value.find(p => p.id === parseInt(variableForm.linkId))
    linkName = prod?.nom || 'Produit'
  } else if (variableForm.linkType === 'service') {
    const svc = allServices.value.find(s => s.id === parseInt(variableForm.linkId))
    linkName = svc?.name || 'Service'
  } else { linkName = 'Produit Standard' }

  const newVar = { name: variableForm.name, description: variableForm.description, linkType: variableForm.linkType, linkId: variableForm.linkId, linkName: linkName, level: variableForm.level, price: variableForm.price, unit: variableForm.unit }

  if (editingVariable.value !== null) {
    const index = productVariables.value.findIndex(v => v === editingVariable.value)
    if (index !== -1) { productVariables.value[index] = newVar }
  } else { productVariables.value.push(newVar) }
  closeVariableModal()
}

const closeVariableModal = () => {
  showVariableModal.value = false
  editingVariable.value = null
}

const filteredProducts = computed(() => {
  if (!searchQuery.value) return products.value
  return products.value.filter(p => p.nom.toLowerCase().includes(searchQuery.value.toLowerCase()) || p.type.toLowerCase().includes(searchQuery.value.toLowerCase()))
})

const selectProduct = (prod) => { selectedProduct.value = prod }

const tabs = [
  { id: 'workflow', name: 'Cycle de Vie & Workflow', icon: GitBranchIcon },
  { id: 'documents', name: 'Conformité & Documents', icon: FileTextIcon },
  { id: 'pricing', name: 'Structure de Prix & Facteurs', icon: DollarSignIcon },
  { id: 'variables', name: 'Variables & Coûts', icon: ActivityIcon },
]

const workflowSteps = ref([
  { name: 'Approvisionnement', department: 'Logistique / Achats', active: true },
  { name: 'Stockage Initial', department: 'Entrepôt', active: true },
  { name: 'Transformation / Production', department: 'Atelier', active: true },
  { name: 'Mise en Vente', department: 'Commercial', active: true },
  { name: 'Livraison Client', department: 'Logistique / Expédition', active: true },
])

const workflowTemplates = [
  { id: 1, name: 'Standard (Négoce)', steps: ['Aprovisionnement', 'Stockage', 'Vente', 'Livraison'] },
  { id: 2, name: 'Direct (Drop)', steps: ['Aprovisionnement', 'Vente', 'Livraison'] },
  { id: 3, name: 'Industriel (Prod)', steps: ['Aprovisionnement', 'Production', 'Stockage', 'Vente', 'Livraison'] },
]

const requiredDocuments = ref([
  { name: 'Fiche de Stock', stage: 'Stockage', required: true },
  { name: 'Bon de Livraison', stage: 'Livraison', required: true },
  { name: 'Ordre de Production', stage: 'Production', required: false },
  { name: 'Certificat de Qualité', stage: 'Production', required: true },
])

const charges = ref([
  { name: 'Frais de Douane', value: 12 },
  { name: 'Assurance Transport', value: 2.5 },
  { name: 'Coût de Stockage Mensuel', value: 1.2 },
  { name: 'Commission Commerciale', value: 5 },
])

const addStep = () => { workflowSteps.value.push({ name: 'Nouvelle Étape', department: 'À définir', active: false }) }
const removeStep = (index) => { workflowSteps.value.splice(index, 1) }
const applyTemplate = (template) => { workflowSteps.value = template.steps.map(s => ({ name: s, department: 'Département Standard', active: true })) }
</script>

<style scoped>
.animate-fade-in {
  animation: fadeIn 0.6s cubic-bezier(0.4, 0, 0.2, 1) both;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.no-scrollbar::-webkit-scrollbar {
  display: none;
}

.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>