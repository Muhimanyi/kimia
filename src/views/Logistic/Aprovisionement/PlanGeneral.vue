<template>
  <div class="p-8 space-y-10 text-slate-800 dark:text-slate-200 font-inter max-w-[1600px] mx-auto animate-in fade-in duration-700">

    <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
      <div class="space-y-2">
        <h1 class="text-4xl font-black text-amani-primary dark:text-white tracking-tighter font-poppins uppercase">
          Plan <span class="text-amani-accent">G&eacute;n&eacute;ral</span>
        </h1>
        <p class="text-[10px] text-slate-400 font-black uppercase tracking-[0.4em] flex items-center gap-3">
          <span class="w-2 h-2 bg-amani-accent rounded-full animate-pulse shadow-[0_0_10px_#f67043]"></span>
          Plans Principaux &bull; Plans Secondaires &bull; Projets N2/N3
        </p>
      </div>
      <div class="flex items-center gap-4">
        <div class="flex items-center gap-3 px-6 py-3 bg-white/50 dark:bg-slate-800/50 rounded-xl border border-white/20">
          <span class="text-[8px] text-slate-400 font-black uppercase tracking-widest">Plans actifs</span>
          <span class="text-lg font-black text-amani-primary font-poppins">{{ plansPrincipaux.length }}</span>
        </div>
        <button @click="openCreatePrincipal"
          class="flex items-center gap-3 px-6 py-3 bg-amani-primary text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:scale-105 active:scale-95 transition-all font-poppins">
          <PlusCircle class="w-5 h-5" />
          Plan Principal
        </button>
      </div>
    </div>

    <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl shadow-2xl border border-white dark:border-slate-800 overflow-hidden">
      <div class="p-6 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-950/50">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 bg-slate-900 text-white rounded-lg flex items-center justify-center">
            <Building2 class="w-4 h-4" />
          </div>
          <h3 class="text-xs font-black uppercase text-slate-500 tracking-widest font-poppins">Plans Principaux</h3>
        </div>
      </div>

      <div class="divide-y divide-slate-100 dark:divide-slate-800">
        <div v-for="pp in plansPrincipaux" :key="pp.id">
          <div class="p-6 flex items-center gap-6 hover:bg-amani-primary/[0.02] transition-colors group">
            <div class="w-12 h-12 bg-amani-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
              <Building2 class="w-6 h-6 text-amani-accent" />
            </div>
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-3 mb-1">
                <h4 class="text-sm font-black text-amani-primary dark:text-white font-poppins truncate">{{ pp.nom }}</h4>
                <span class="px-3 py-1 bg-emerald-500/10 text-emerald-600 rounded-lg text-[8px] font-black uppercase tracking-widest">{{ pp.typePlan }}</span>
              </div>
              <div class="flex items-center gap-4 text-[9px] font-black text-slate-400 uppercase tracking-widest">
                <span>{{ getDeptName(pp.departementPrincipal) }}</span>
                <span class="w-1 h-1 bg-slate-300 rounded-full"></span>
                <span>Projet N2: {{ pp.projetN2 }}</span>
                <span class="w-1 h-1 bg-slate-300 rounded-full"></span>
                <span>{{ getSecondaires(pp.id).length }} secondaire(s)</span>
              </div>
            </div>
            <div class="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all flex-shrink-0">
              <button @click="toggleExpand(pp.id)"
                class="p-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-amani-primary rounded-xl hover:scale-110 transition-all"
                :class="expandedId === pp.id ? 'bg-amani-primary text-white' : ''">
                <Eye class="w-4 h-4" />
              </button>
              <button @click="openEditPrincipal(pp)"
                class="p-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-amani-primary rounded-xl hover:scale-110 transition-all">
                <Pencil class="w-4 h-4" />
              </button>
              <button @click="confirmDeletePrincipal(pp)"
                class="p-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-rose-500 rounded-xl hover:scale-110 transition-all">
                <Trash2 class="w-4 h-4" />
              </button>
            </div>
          </div>

          <Transition name="expand">
            <div v-if="expandedId === pp.id" class="border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/30">
              <div class="p-8 space-y-8">
                <div class="flex flex-wrap items-center gap-4">
                  <div class="flex items-center gap-3 px-5 py-3 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm">
                    <Users class="w-4 h-4 text-amani-primary" />
                    <span class="text-[9px] font-black uppercase tracking-widest text-slate-500">Intervenants:</span>
                    <div class="flex gap-1.5">
                      <span v-for="d in pp.deptsIntervenants" :key="d"
                        class="px-2.5 py-1 bg-amani-primary/10 text-amani-primary rounded-lg text-[8px] font-black uppercase tracking-widest">
                        {{ getDeptName(d) }}
                      </span>
                    </div>
                  </div>
                  <button @click="openCreateSecondaire(pp)"
                    class="flex items-center gap-2 px-5 py-3 bg-amani-accent text-white rounded-xl text-[9px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-lg font-poppins">
                    <PlusCircle class="w-4 h-4" />
                    Plan Secondaire
                  </button>
                </div>

                <div v-if="getSecondaires(pp.id).length > 0">
                  <div class="flex items-center gap-3 mb-6">
                    <Layers class="w-4 h-4 text-amani-accent" />
                    <span class="text-[10px] font-black uppercase tracking-[0.3em] text-amani-accent font-poppins">Plans Secondaires</span>
                    <span class="text-xs font-black text-slate-400 font-poppins">({{ getSecondaires(pp.id).length }})</span>
                  </div>
                  <div class="overflow-x-auto rounded-xl border border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm">
                    <table class="w-full text-left border-collapse">
                      <thead>
                        <tr class="text-[9px] font-black uppercase tracking-widest text-slate-400 bg-slate-50 dark:bg-slate-950/50 font-poppins border-b border-slate-100 dark:border-slate-700">
                          <th class="p-4">Nom</th>
                          <th class="p-4">D&eacute;partement</th>
                          <th class="p-4">Besoin</th>
                          <th class="p-4">Projet N3</th>
                          <th class="p-4">Intervenants</th>
                          <th class="p-4">PGA</th>
                          <th class="p-4 text-center">Immobiliers</th>
                          <th class="p-4 text-center">Produits</th>
                          <th class="p-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody class="divide-y divide-slate-100 dark:divide-slate-700">
                        <tr v-for="ps in getSecondaires(pp.id)" :key="ps.id"
                          class="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors group">
                          <td class="p-4">
                            <span class="text-xs font-black text-slate-800 dark:text-white font-poppins">{{ ps.nom }}</span>
                          </td>
                          <td class="p-4">
                            <span class="text-[10px] font-black text-slate-500 uppercase tracking-wider">{{ getDeptName(ps.departementSecondaire) }}</span>
                          </td>
                          <td class="p-4">
                            <span class="text-[10px] font-black text-slate-500 uppercase tracking-wider">{{ ps.besoin }}</span>
                          </td>
                          <td class="p-4">
                            <span class="text-[10px] font-black text-slate-500">{{ ps.projetN3 }}</span>
                          </td>
                          <td class="p-4">
                            <div class="flex flex-wrap gap-1">
                              <span v-for="d in ps.deptsIntervenants" :key="d"
                                class="px-2 py-0.5 bg-amani-accent/10 text-amani-accent rounded-md text-[7px] font-black uppercase tracking-widest">
                                {{ getDeptName(d) }}
                              </span>
                            </div>
                          </td>
                          <td class="p-4">
                            <span v-if="ps.pga"
                              class="text-[10px] font-black text-emerald-600 uppercase tracking-wider">Configur&eacute;</span>
                            <span v-else
                              class="text-[10px] font-black text-slate-300 uppercase tracking-wider">-</span>
                          </td>
                          <td class="p-4 text-center">
                            <div v-if="ps.immobiliers && ps.immobiliers.length > 0" class="flex flex-col items-center gap-1">
                              <span class="text-[10px] font-black text-slate-600 dark:text-white font-poppins">{{ ps.immobiliers.length }} bien(s)</span>
                              <span class="text-[8px] font-black text-slate-400 uppercase tracking-tight">{{ totalChargesPlan(ps).toLocaleString() }}$/mois</span>
                            </div>
                            <span v-else class="text-[9px] text-slate-300">-</span>
                          </td>
                          <td class="p-4 text-center">
                            <div v-if="ps.produits && ps.produits.length > 0" class="flex flex-col items-center gap-1">
                              <span class="text-[10px] font-black text-slate-600 dark:text-white font-poppins">{{ ps.produits.length }} art.</span>
                              <span class="text-[8px] font-black text-slate-400 uppercase tracking-tight">{{ totalQteProduits(ps) }} unités</span>
                            </div>
                            <span v-else class="text-[9px] text-slate-300">-</span>
                          </td>
                          <td class="p-4 text-right">
                            <div class="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all">
                              <button @click="ouvrirGestionProduits(ps)"
                                class="p-2 text-slate-400 hover:text-emerald-500 transition-colors" title="Gérer Produits">
                                <Package class="w-4 h-4" />
                              </button>
                              <button @click="ouvrirAjoutImmobilier(ps)"
                                class="p-2 text-slate-400 hover:text-amber-500 transition-colors" title="Gérer Immobilier">
                                <Warehouse class="w-4 h-4" />
                              </button>
                              <button @click="openConfigPGA(ps)"
                                class="p-2 text-slate-400 hover:text-amani-primary transition-colors" title="Config PGA">
                                <Settings class="w-4 h-4" />
                              </button>
                              <button @click="openEditSecondaire(ps)"
                                class="p-2 text-slate-400 hover:text-amani-primary transition-colors" title="Modifier">
                                <Pencil class="w-4 h-4" />
                              </button>
                              <button @click="confirmDeleteSecondaire(ps)"
                                class="p-2 text-slate-400 hover:text-rose-500 transition-colors" title="Supprimer">
                                <Trash2 class="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                <div v-else class="py-12 text-center opacity-20">
                  <Layers class="w-12 h-12 mx-auto mb-3" />
                  <p class="text-[10px] font-black uppercase tracking-widest">Aucun plan secondaire &mdash; cliquez sur &laquo; Plan Secondaire &raquo;</p>
                </div>
              </div>
            </div>
          </Transition>
        </div>

        <div v-if="plansPrincipaux.length === 0" class="py-24 text-center">
          <div class="flex flex-col items-center gap-4 opacity-20">
            <Building2 class="w-16 h-16" />
            <p class="text-sm font-black uppercase tracking-[0.4em]">Aucun plan principal cr&eacute;&eacute;</p>
            <button @click="openCreatePrincipal" class="px-8 py-4 bg-amani-primary text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:scale-105 transition-all">
              Cr&eacute;er le Premier Plan
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>

  <Modal v-if="showPrincipalModal" @close="showPrincipalModal = false">
    <template #body>
      <div class="relative w-full max-w-3xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div class="p-6 bg-slate-900 text-white flex items-center justify-between">
          <div class="flex items-center gap-4">
            <div class="w-10 h-10 bg-amani-accent rounded-xl flex items-center justify-center shadow-lg">
              <Building2 class="w-5 h-5" />
            </div>
            <div>
              <h3 class="text-lg font-black font-poppins uppercase tracking-tight">{{ editingPrincipal ? 'Modifier' : 'Nouveau' }} Plan Principal</h3>
              <p class="text-[9px] text-white/40 font-black uppercase tracking-widest">D&eacute;partement m&eacute;tier &rarr; Plan d&rsquo;ex&eacute;cution &rarr; Projet N2</p>
            </div>
          </div>
          <button @click="showPrincipalModal = false" class="p-3 hover:bg-white/10 rounded-xl transition-all">
            <X class="w-6 h-6" />
          </button>
        </div>
        <div class="p-8 overflow-y-auto custom-scrollbar space-y-8">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="space-y-2">
              <label class="text-[9px] font-black uppercase text-slate-400 ml-4 font-poppins">D&eacute;partement Principal</label>
              <div class="relative">
                <Building2 class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-amani-primary opacity-40" />
                <select v-model="formPrincipal.departementPrincipal"
                  class="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-xl text-[10px] font-black uppercase tracking-widest outline-none transition-all cursor-pointer dark:text-white appearance-none">
                  <option value="">S&eacute;lectionner...</option>
                  <option v-for="d in departements" :key="d.id" :value="d.id">{{ d.nom }}</option>
                </select>
              </div>
            </div>
            <div class="space-y-2">
              <label class="text-[9px] font-black uppercase text-slate-400 ml-4 font-poppins">Type de Plan d&rsquo;Ex&eacute;cution</label>
              <div class="relative">
                <FileText class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-amani-accent opacity-40" />
                <select v-model="formPrincipal.typePlan"
                  class="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-accent rounded-xl text-[10px] font-black uppercase tracking-widest outline-none transition-all cursor-pointer dark:text-white appearance-none">
                  <option value="">S&eacute;lectionner...</option>
                  <option v-for="t in typesPlan" :key="t" :value="t">{{ t }}</option>
                </select>
              </div>
            </div>
          </div>
          <div class="space-y-2">
            <label class="text-[9px] font-black uppercase text-slate-400 ml-4 font-poppins">D&eacute;partements Intervenants</label>
            <div class="flex flex-wrap gap-2">
              <button v-for="d in departements" :key="d.id" @click="toggleDeptPrincipal(d.id)"
                :class="formPrincipal.deptsIntervenants.includes(d.id)
                  ? 'bg-amani-primary text-white shadow-lg shadow-amani-primary/20 scale-105'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'"
                class="px-5 py-3 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all duration-300 border border-transparent">
                {{ d.nom }}
              </button>
            </div>
          </div>
          <div class="space-y-2">
            <label class="text-[9px] font-black uppercase text-slate-400 ml-4 font-poppins">Projet Niveau 2</label>
            <div class="relative">
              <Flag class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-amani-accent opacity-40" />
              <select v-model="formPrincipal.projetN2"
                class="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-accent rounded-xl text-[10px] font-black uppercase tracking-widest outline-none transition-all cursor-pointer dark:text-white appearance-none">
                <option value="">S&eacute;lectionner projet N2...</option>
                <option v-for="p in mockProjetsN2" :key="p.id" :value="p.nom">{{ p.nom }}</option>
              </select>
            </div>
          </div>
          <div class="space-y-2">
            <label class="text-[9px] font-black uppercase text-slate-400 ml-4 font-poppins">Nom du Plan</label>
            <div class="relative">
              <FileText class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-amani-primary opacity-40" />
              <input v-model="formPrincipal.nom" placeholder="Ex: PGA Logistique 2026"
                class="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-xl text-xs font-black uppercase tracking-wider outline-none transition-all dark:text-white" />
            </div>
          </div>
        </div>
        <div class="p-6 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-4">
          <button @click="showPrincipalModal = false" class="px-8 py-4 text-[11px] font-black uppercase text-slate-400 hover:text-rose-500 transition-colors font-poppins">Annuler</button>
          <button @click="savePrincipal" :disabled="!isPrincipalValid"
            class="px-12 py-4 bg-amani-primary text-white rounded-xl font-black text-[11px] uppercase tracking-widest shadow-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-20 font-poppins flex items-center gap-3">
            <Check class="w-5 h-5" />
            {{ editingPrincipal ? 'Enregistrer' : 'Cr&eacute;er' }}
          </button>
        </div>
      </div>
    </template>
  </Modal>

  <Modal v-if="showSecondaireModal" @close="showSecondaireModal = false">
    <template #body>
      <div class="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div class="p-6 bg-slate-900 text-white flex items-center justify-between">
          <div class="flex items-center gap-4">
            <div class="w-10 h-10 bg-amani-accent rounded-xl flex items-center justify-center shadow-lg">
              <Layers class="w-5 h-5" />
            </div>
            <div>
              <h3 class="text-lg font-black font-poppins uppercase tracking-tight">{{ editingSecondaire ? 'Modifier' : 'Nouveau' }} Plan Secondaire</h3>
              <p class="text-[9px] text-white/40 font-black uppercase tracking-widest">D&eacute;partement &rarr; Besoin &rarr; Projet N3 &rarr; PGA</p>
            </div>
          </div>
          <button @click="showSecondaireModal = false" class="p-3 hover:bg-white/10 rounded-xl transition-all">
            <X class="w-6 h-6" />
          </button>
        </div>
        <div class="p-8 overflow-y-auto custom-scrollbar space-y-8">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="space-y-2">
              <label class="text-[9px] font-black uppercase text-slate-400 ml-4 font-poppins">D&eacute;partement Secondaire</label>
              <div class="relative">
                <Users class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-amani-accent opacity-40" />
                <select v-model="formSecondaire.departementSecondaire"
                  class="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-accent rounded-xl text-[10px] font-black uppercase tracking-widest outline-none transition-all cursor-pointer dark:text-white appearance-none">
                  <option value="">S&eacute;lectionner...</option>
                  <option v-for="d in departements" :key="d.id" :value="d.id">{{ d.nom }}</option>
                </select>
              </div>
            </div>
            <div class="space-y-2">
              <label class="text-[9px] font-black uppercase text-slate-400 ml-4 font-poppins">Besoin</label>
              <div class="relative">
                <Package class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-amani-accent opacity-40" />
                <input v-model="formSecondaire.besoin" placeholder="Ex: Ciment, Acier, &Eacute;nergie..."
                  class="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-accent rounded-xl text-xs font-black uppercase tracking-wider outline-none transition-all dark:text-white" />
              </div>
            </div>
          </div>
          <div class="space-y-2">
            <label class="text-[9px] font-black uppercase text-slate-400 ml-4 font-poppins">Projet Niveau 3</label>
            <div class="relative">
              <Flag class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-amani-accent opacity-40" />
              <select v-model="formSecondaire.projetN3"
                class="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-accent rounded-xl text-[10px] font-black uppercase tracking-widest outline-none transition-all cursor-pointer dark:text-white appearance-none">
                <option value="">S&eacute;lectionner projet N3...</option>
                <option v-for="p in mockProjetsN3" :key="p.id" :value="p.nom">{{ p.nom }}</option>
              </select>
            </div>
          </div>
          <div class="space-y-2">
            <label class="text-[9px] font-black uppercase text-slate-400 ml-4 font-poppins">D&eacute;partements Intervenants</label>
            <div class="flex flex-wrap gap-2">
              <button v-for="d in departements" :key="d.id" @click="toggleDeptSecondaire(d.id)"
                :class="formSecondaire.deptsIntervenants.includes(d.id)
                  ? 'bg-amani-accent text-white shadow-lg shadow-amani-accent/20 scale-105'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'"
                class="px-5 py-3 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all duration-300 border border-transparent">
                {{ d.nom }}
              </button>
            </div>
          </div>
          <div class="space-y-2">
            <label class="text-[9px] font-black uppercase text-slate-400 ml-4 font-poppins">Nom du Plan G&eacute;n&eacute;ral</label>
            <div class="relative">
              <FileText class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-amani-primary opacity-40" />
              <input v-model="formSecondaire.nom" placeholder="Ex: PGA Production Secondaire"
                class="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-xl text-xs font-black uppercase tracking-wider outline-none transition-all dark:text-white" />
            </div>
          </div>
          <div class="p-6 bg-slate-50 dark:bg-slate-950/50 rounded-xl border border-slate-100 dark:border-slate-800 space-y-6">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-3">
                <Settings class="w-4 h-4 text-amani-accent" />
                <span class="text-[10px] font-black uppercase tracking-[0.3em] text-amani-accent font-poppins">Configuration PGA</span>
              </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div class="space-y-2">
                <label class="text-[8px] font-black uppercase text-slate-400 ml-2 font-poppins">Lead Time (j)</label>
                <input v-model.number="formSecondaire.pga.leadTime" type="number"
                  class="w-full p-3 bg-orange-50 dark:bg-orange-950/20 text-amani-accent border-2 border-transparent focus:border-amani-accent rounded-xl font-black text-sm outline-none transition-all" />
              </div>
              <div class="space-y-2">
                <label class="text-[8px] font-black uppercase text-slate-400 ml-2 font-poppins">Rappel (j)</label>
                <input v-model.number="formSecondaire.pga.dureeProcessus" type="number"
                  class="w-full p-3 bg-orange-50 dark:bg-orange-950/20 text-amani-accent border-2 border-transparent focus:border-amani-accent rounded-xl font-black text-sm outline-none transition-all" />
              </div>
              <div class="space-y-2">
                <label class="text-[8px] font-black uppercase text-slate-400 ml-2 font-poppins">Stock S&eacute;curit&eacute;</label>
                <input v-model.number="formSecondaire.pga.stockSecurite" type="number"
                  class="w-full p-3 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 border-2 border-transparent focus:border-emerald-500 rounded-xl font-black text-sm outline-none transition-all" />
              </div>
              <div class="space-y-2">
                <label class="text-[8px] font-black uppercase text-slate-400 ml-2 font-poppins">P.A. Unit ($)</label>
                <input v-model.number="formSecondaire.pga.prixAchatUnitaire" type="number"
                  class="w-full p-3 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-xl font-black text-sm outline-none transition-all dark:text-white" />
              </div>
            </div>
          </div>
        </div>
        <div class="p-6 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-4">
          <button @click="showSecondaireModal = false" class="px-8 py-4 text-[11px] font-black uppercase text-slate-400 hover:text-rose-500 transition-colors font-poppins">Annuler</button>
          <button @click="saveSecondaire" :disabled="!isSecondaireValid"
            class="px-12 py-4 bg-amani-accent text-white rounded-xl font-black text-[11px] uppercase tracking-widest shadow-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-20 font-poppins flex items-center gap-3">
            <Check class="w-5 h-5" />
            {{ editingSecondaire ? 'Enregistrer' : 'Ajouter' }}
          </button>
        </div>
      </div>
    </template>
  </Modal>

  <Modal v-if="showDeleteModal" @close="showDeleteModal = false">
    <template #body>
      <div class="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden">
        <div class="p-8 text-center space-y-6">
          <div class="w-16 h-16 mx-auto bg-rose-100 dark:bg-rose-900/30 rounded-2xl flex items-center justify-center">
            <AlertTriangle class="w-8 h-8 text-rose-500" />
          </div>
          <div>
            <h3 class="text-xl font-black font-poppins uppercase tracking-tight text-slate-900 dark:text-white">Confirmer la suppression</h3>
            <p class="text-xs font-black text-slate-400 uppercase tracking-widest mt-2">
              &laquo;{{ deletingItem?.nom }}&raquo; sera d&eacute;finitivement supprim&eacute;.
            </p>
          </div>
          <div class="flex gap-4 justify-center">
            <button @click="showDeleteModal = false" class="px-8 py-4 text-[11px] font-black uppercase text-slate-400 hover:text-amani-primary transition-colors font-poppins">Annuler</button>
            <button @click="executeDelete"
              class="px-10 py-4 bg-rose-500 text-white rounded-xl font-black text-[11px] uppercase tracking-widest shadow-xl hover:scale-105 active:scale-95 transition-all font-poppins flex items-center gap-3">
              <Trash2 class="w-5 h-5" />
              Supprimer
            </button>
          </div>
        </div>
      </div>
    </template>
  </Modal>

  <!-- Immobilier Modal -->
  <Modal v-if="showImmobilierModal" @close="showImmobilierModal = false">
    <template #body>
      <div class="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div class="p-6 bg-slate-900 text-white flex items-center justify-between">
          <div class="flex items-center gap-4">
            <div class="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center shadow-lg">
              <Warehouse class="w-5 h-5" />
            </div>
            <div>
              <h3 class="text-lg font-black font-poppins uppercase tracking-tight">Gestion des Immobiliers</h3>
              <p class="text-[9px] text-white/40 font-black uppercase tracking-widest">Dépôts &bull; Véhicules &bull; Équipements</p>
            </div>
          </div>
          <button @click="showImmobilierModal = false" class="p-3 hover:bg-white/10 rounded-xl transition-all">
            <X class="w-6 h-6" />
          </button>
        </div>
        <div class="p-8 overflow-y-auto custom-scrollbar space-y-8">
          <div v-if="currentImmobilierPs && currentImmobilierPs.immobiliers && currentImmobilierPs.immobiliers.length > 0">
            <div class="space-y-6">
              <div v-for="(imm, idx) in currentImmobilierPs.immobiliers" :key="imm.id"
                class="bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-700 p-6">
                <div class="flex items-start justify-between mb-4">
                  <div class="flex items-center gap-4">
                    <div class="w-10 h-10 rounded-xl flex items-center justify-center" :class="imm.type === 'Dépôt' ? 'bg-amani-primary/10 text-amani-primary' : imm.type === 'Véhicule' ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'">
                      <Warehouse v-if="iconeTypeImmobilier(imm.type) === 'Warehouse'" class="w-5 h-5" />
                      <Truck v-else-if="iconeTypeImmobilier(imm.type) === 'Truck'" class="w-5 h-5" />
                      <Wrench v-else-if="iconeTypeImmobilier(imm.type) === 'Wrench'" class="w-5 h-5" />
                      <Fuel v-else-if="iconeTypeImmobilier(imm.type) === 'Fuel'" class="w-5 h-5" />
                      <MapPin v-else class="w-5 h-5" />
                    </div>
                    <div>
                      <h4 class="text-sm font-black text-slate-800 dark:text-white font-poppins">{{ imm.nom }}</h4>
                      <div class="flex items-center gap-3 text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">
                        <span>{{ imm.type }}</span>
                        <span v-if="imm.localisation" class="flex items-center gap-1"><MapPin class="w-3 h-3" /> {{ imm.localisation }}</span>
                      </div>
                    </div>
                  </div>
                  <div class="flex items-center gap-2">
                    <button @click="ouvrirEditImmobilier(currentImmobilierPs, idx)" class="p-2 text-slate-400 hover:text-amani-primary rounded-lg hover:bg-white dark:hover:bg-slate-700 transition-all">
                      <Pencil class="w-4 h-4" />
                    </button>
                    <button @click="supprimerImmobilier(currentImmobilierPs, idx)" class="p-2 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-white dark:hover:bg-slate-700 transition-all">
                      <Trash2 class="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div v-if="imm.charges && imm.charges.length > 0">
                  <div class="overflow-x-auto rounded-lg border border-slate-100 dark:border-slate-700">
                    <table class="w-full text-left">
                      <thead>
                        <tr class="text-[8px] font-black uppercase tracking-widest text-slate-400 bg-white dark:bg-slate-800 font-poppins">
                          <th class="p-3">Type</th>
                          <th class="p-3">Description</th>
                          <th class="p-3 text-right">Montant / Mois</th>
                        </tr>
                      </thead>
                      <tbody class="divide-y divide-slate-100 dark:divide-slate-700">
                        <tr v-for="chg in imm.charges" :key="chg.id" class="text-[10px] font-black text-slate-600 dark:text-slate-300">
                          <td class="p-3">{{ chg.type }}</td>
                          <td class="p-3 text-slate-400 font-normal">{{ chg.description }}</td>
                          <td class="p-3 text-right font-poppins">{{ chg.montantMensuel.toLocaleString() }}$</td>
                        </tr>
                      </tbody>
                      <tfoot>
                        <tr class="text-[11px] font-black bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-white font-poppins">
                          <td colspan="2" class="p-3 text-right uppercase tracking-widest">Total / Mois</td>
                          <td class="p-3 text-right">{{ totalChargesImmobilier(imm).toLocaleString() }}$</td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </div>
                <p v-else class="text-[9px] text-slate-400 italic mt-2">Aucune charge définie pour cet immobilier.</p>
              </div>
            </div>
          </div>

          <div v-else class="py-10 text-center opacity-30">
            <Warehouse class="w-16 h-16 mx-auto mb-4" />
            <p class="text-sm font-black uppercase tracking-widest">Aucun immobilier</p>
            <p class="text-[9px] font-black text-slate-400 mt-2">Ajoutez des dépôts, véhicules ou équipements</p>
          </div>

          <div class="border-t border-slate-100 dark:border-slate-700 pt-6">
            <div class="flex items-center justify-between mb-6">
              <span class="text-[10px] font-black uppercase tracking-[0.3em] text-amber-500 font-poppins flex items-center gap-3">
                <PlusCircle class="w-4 h-4" />
                {{ editingImmobilierIdx !== null ? 'Modifier' : 'Nouvel' }} Immobilier
              </span>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div class="space-y-2">
                <label class="text-[8px] font-black uppercase text-slate-400 ml-2 font-poppins">Nom</label>
                <input v-model="formImmobilier.nom" placeholder="Ex: Dépôt Central"
                  class="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black outline-none focus:border-amber-500 transition-all dark:text-white" />
              </div>
              <div class="space-y-2">
                <label class="text-[8px] font-black uppercase text-slate-400 ml-2 font-poppins">Type</label>
                <select v-model="formImmobilier.type"
                  class="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black outline-none focus:border-amber-500 transition-all dark:text-white">
                  <option v-for="t in typesImmobilier" :key="t" :value="t">{{ t }}</option>
                </select>
              </div>
              <div class="space-y-2">
                <label class="text-[8px] font-black uppercase text-slate-400 ml-2 font-poppins">Localisation</label>
                <input v-model="formImmobilier.localisation" placeholder="Ex: Goma"
                  class="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black outline-none focus:border-amber-500 transition-all dark:text-white" />
              </div>
            </div>

            <div class="bg-slate-50 dark:bg-slate-800/30 rounded-xl p-4 border border-slate-100 dark:border-slate-700">
              <div class="flex items-center justify-between mb-4">
                <span class="text-[9px] font-black uppercase tracking-widest text-slate-400 font-poppins">Charges ({{ formImmobilier.charges.length }})</span>
              </div>

              <div v-if="formImmobilier.charges.length > 0" class="space-y-2 mb-4">
                <div v-for="(chg, ci) in formImmobilier.charges" :key="chg.id"
                  class="flex items-center gap-3 bg-white dark:bg-slate-800 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
                  <span class="text-[10px] font-black text-slate-600 dark:text-white min-w-[100px]">{{ chg.type }}</span>
                  <span class="text-[9px] text-slate-400 flex-1">{{ chg.description }}</span>
                  <span class="text-[10px] font-black font-poppins text-slate-700 dark:text-white">{{ chg.montantMensuel.toLocaleString() }}$</span>
                  <button @click="supprimerCharge(ci)" class="p-1 text-slate-300 hover:text-rose-500"><X class="w-3.5 h-3.5" /></button>
                </div>
              </div>

              <div class="flex flex-wrap items-center gap-3">
                <select v-model="formCharge.type"
                  class="p-2.5 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-lg text-[9px] font-black outline-none focus:border-amber-500 dark:text-white">
                  <option v-for="t in typesCharge" :key="t" :value="t">{{ t }}</option>
                </select>
                <input v-model="formCharge.description" placeholder="Description"
                  class="flex-1 min-w-[150px] p-2.5 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-lg text-[9px] font-black outline-none focus:border-amber-500 dark:text-white" />
                <input v-model.number="formCharge.montantMensuel" type="number" placeholder="Montant"
                  class="w-24 p-2.5 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-lg text-[9px] font-black outline-none focus:border-amber-500 dark:text-white text-right" />
                <button @click="ajouterCharge"
                  class="p-2.5 bg-amber-500 text-white rounded-lg hover:scale-105 transition-all"><PlusCircle class="w-4 h-4" /></button>
              </div>
            </div>
          </div>
        </div>
        <div class="p-6 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-4">
          <button @click="showImmobilierModal = false" class="px-8 py-4 text-[11px] font-black uppercase text-slate-400 hover:text-rose-500 transition-colors font-poppins">Fermer</button>
          <button @click="ajouterImmobilier" :disabled="!formImmobilier.nom.trim()"
            class="px-12 py-4 bg-amber-500 text-white rounded-xl font-black text-[11px] uppercase tracking-widest shadow-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-20 font-poppins flex items-center gap-3">
            <Check class="w-5 h-5" />
            {{ editingImmobilierIdx !== null ? 'Enregistrer' : 'Ajouter' }}
          </button>
        </div>
      </div>
    </template>
  </Modal>

  <!-- Produits Modal -->
  <Modal v-if="showProduitsModal" @close="showProduitsModal = false">
    <template #body>
      <div class="relative w-full max-w-5xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div class="p-6 bg-slate-900 text-white flex items-center justify-between">
          <div class="flex items-center gap-4">
            <div class="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
              <Package class="w-5 h-5" />
            </div>
            <div>
              <h3 class="text-lg font-black font-poppins uppercase tracking-tight">Produits à Commander</h3>
              <p class="text-[9px] text-white/40 font-black uppercase tracking-widest">Référence &bull; Quantité &bull; Incoterm &bull; Détails</p>
            </div>
          </div>
          <button @click="showProduitsModal = false" class="p-3 hover:bg-white/10 rounded-xl transition-all">
            <X class="w-6 h-6" />
          </button>
        </div>

        <div class="p-8 overflow-y-auto custom-scrollbar space-y-8">
          <div v-if="currentProduitsPs && currentProduitsPs.produits && currentProduitsPs.produits.length > 0">
            <div class="overflow-x-auto rounded-xl border border-slate-100 dark:border-slate-700">
              <table class="w-full text-left">
                <thead>
                  <tr class="text-[9px] font-black uppercase tracking-widest text-slate-400 bg-slate-50 dark:bg-slate-950/50 font-poppins">
                    <th class="p-4">Réf.</th>
                    <th class="p-4">Désignation</th>
                    <th class="p-4 text-right">Quantité</th>
                    <th class="p-4 text-center">Incoterm</th>
                    <th class="p-4">Détails</th>
                    <th class="p-4 text-right w-24">Actions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 dark:divide-slate-700">
                  <tr v-for="(prod, idx) in currentProduitsPs.produits" :key="prod.id"
                    class="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors text-xs font-black text-slate-700 dark:text-slate-200">
                    <td class="p-4 font-poppins">{{ prod.ref }}</td>
                    <td class="p-4">{{ prod.designation }}</td>
                    <td class="p-4 text-right font-poppins">{{ prod.quantite.toLocaleString() }}</td>
                    <td class="p-4 text-center">
                      <span class="px-2.5 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest"
                        :class="prod.incoterm === 'FOB' ? 'bg-blue-100 text-blue-600' : 'bg-amber-100 text-amber-600'">{{ prod.incoterm }}</span>
                    </td>
                    <td class="p-4 text-slate-400 font-normal text-[10px]">{{ prod.details || '-' }}</td>
                    <td class="p-4 text-right">
                      <div class="flex items-center justify-end gap-1">
                        <button @click="ouvrirEditProduit(idx)" class="p-1.5 text-slate-400 hover:text-amani-primary rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700">
                          <Pencil class="w-3.5 h-3.5" />
                        </button>
                        <button @click="supprimerProduit(idx)" class="p-1.5 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700">
                          <Trash2 class="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                </tbody>
                <tfoot>
                  <tr class="text-[11px] font-black bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-white font-poppins">
                    <td colspan="2" class="p-4 text-right uppercase tracking-widest">Total</td>
                    <td class="p-4 text-right">{{ totalQteProduits(currentProduitsPs).toLocaleString() }}</td>
                    <td colspan="3"></td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          <div v-else class="py-10 text-center opacity-30">
            <Package class="w-16 h-16 mx-auto mb-4" />
            <p class="text-sm font-black uppercase tracking-widest">Aucun produit</p>
            <p class="text-[9px] font-black text-slate-400 mt-2">Ajoutez les produits à commander pour ce plan</p>
          </div>

          <!-- Add / Edit Product Form -->
          <div class="border-t border-slate-100 dark:border-slate-700 pt-6">
            <div class="flex items-center justify-between mb-6">
              <span class="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-500 font-poppins flex items-center gap-3">
                <PlusCircle class="w-4 h-4" />
                {{ editingProduitIdx !== null ? 'Modifier' : 'Ajouter' }} un Produit
              </span>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div class="space-y-2">
                <label class="text-[8px] font-black uppercase text-slate-400 ml-2 font-poppins">Référence</label>
                <input v-model="formProduit.ref" placeholder="Ex: MP-001"
                  class="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black outline-none focus:border-emerald-500 transition-all dark:text-white" />
              </div>
              <div class="space-y-2">
                <label class="text-[8px] font-black uppercase text-slate-400 ml-2 font-poppins">Désignation</label>
                <input v-model="formProduit.designation" placeholder="Ex: Ciment Portland"
                  class="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black outline-none focus:border-emerald-500 transition-all dark:text-white" />
              </div>
              <div class="space-y-2">
                <label class="text-[8px] font-black uppercase text-slate-400 ml-2 font-poppins">Quantité</label>
                <input v-model.number="formProduit.quantite" type="number" placeholder="0"
                  class="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black text-right outline-none focus:border-emerald-500 transition-all dark:text-white" />
              </div>
              <div class="space-y-2">
                <label class="text-[8px] font-black uppercase text-slate-400 ml-2 font-poppins">Incoterm</label>
                <select v-model="formProduit.incoterm"
                  class="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black outline-none focus:border-emerald-500 transition-all dark:text-white appearance-none cursor-pointer">
                  <option v-for="inc in incotermsList" :key="inc" :value="inc">{{ inc }}</option>
                </select>
              </div>
              <div class="space-y-2">
                <label class="text-[8px] font-black uppercase text-slate-400 ml-2 font-poppins">Détails</label>
                <input v-model="formProduit.details" placeholder="Conditionnement, specs..."
                  class="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black outline-none focus:border-emerald-500 transition-all dark:text-white" />
              </div>
            </div>
            <div class="flex justify-end mt-6">
              <button @click="ajouterProduit" :disabled="!formProduit.ref.trim()"
                class="px-8 py-3.5 bg-emerald-500 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-20 font-poppins flex items-center gap-3">
                <Check class="w-4 h-4" />
                {{ editingProduitIdx !== null ? 'Enregistrer' : 'Ajouter au Plan' }}
              </button>
            </div>
          </div>
        </div>

        <div class="p-6 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex justify-end">
          <button @click="showProduitsModal = false" class="px-8 py-4 text-[11px] font-black uppercase text-slate-400 hover:text-rose-500 transition-colors font-poppins">Fermer</button>
        </div>
      </div>
    </template>
  </Modal>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue';
import {
  Building2, PlusCircle, Pencil, Trash2, Users, Layers, Eye,
  FileText, Flag, Settings, Package, X, Check, AlertTriangle,
  Warehouse, Truck, Wrench, Fuel, DollarSign, MapPin
} from 'lucide-vue-next';
import Modal from '@/components/profile/Modal.vue';

const departements = [
  { id: 'logistique', nom: 'Logistique' },
  { id: 'production', nom: 'Production' },
  { id: 'finance', nom: 'Finance' },
  { id: 'rh', nom: 'Ressources Humaines' },
  { id: 'marketing', nom: 'Marketing' },
  { id: 'immobilier', nom: 'Immobilier' }
];

const typesPlan = [
  'Plan d\'Approvisionnement Général',
  'Plan de Production Général',
  'Plan de Maintenance Général',
  'Plan Logistique Général'
];

const mockProjetsN2 = [
  { id: 'N2-001', nom: 'Expansion Goma Nord 2026' },
  { id: 'N2-002', nom: 'Développement Corridor Est' },
  { id: 'N2-003', nom: 'Modernisation Entrepôt Central' }
];

const mockProjetsN3 = [
  { id: 'N3-001', nom: 'Achat Équipements Logistiques' },
  { id: 'N3-002', nom: 'Construction Dépôt Bukavu' },
  { id: 'N3-003', nom: 'Mise en Place ERP Stock' }
];

const typesImmobilier = ['Dépôt', 'Véhicule', 'Équipement de Manutention', 'Citernes', 'Quai de Chargement', 'Zone de Stockage'];
const typesCharge = ['Maintenance', 'Déplacement', 'Carburant', 'Location', 'Assurance', 'Personnel', 'Énergie', 'Entretien'];
const incotermsList = ['EXW', 'FCA', 'CPT', 'CIP', 'DAP', 'DDP', 'FOB', 'CIF'];

const expandedId = ref<string | null>(null);

function toggleExpand(id: string) {
  expandedId.value = expandedId.value === id ? null : id;
}

const plansPrincipaux = ref<Array<{
  id: string; nom: string; departementPrincipal: string; typePlan: string;
  deptsIntervenants: string[]; projetN2: string;
}>>([
  {
    id: 'PP-001', nom: 'PGA Logistique 2026', departementPrincipal: 'logistique',
    typePlan: 'Plan d\'Approvisionnement Général', deptsIntervenants: ['production', 'finance'],
    projetN2: 'Expansion Goma Nord 2026'
  },
  {
    id: 'PP-002', nom: 'PGA Production 2026', departementPrincipal: 'production',
    typePlan: 'Plan de Production Général', deptsIntervenants: ['logistique', 'finance', 'rh'],
    projetN2: 'Modernisation Entrepôt Central'
  }
]);

const plansSecondaires = ref<Array<{
  id: string; principalId: string; nom: string; departementSecondaire: string;
  besoin: string; projetN3: string; deptsIntervenants: string[];
  pga: { leadTime: number; dureeProcessus: number; stockSecurite: number; prixAchatUnitaire: number; donneesPeriodiques: any[] };
  immobiliers: Array<{
    id: string; nom: string; type: string; localisation: string;
    charges: Array<{ id: string; type: string; montantMensuel: number; description: string }>;
  }>;
  produits: Array<{
    id: string; ref: string; designation: string; quantite: number; incoterm: string; details: string;
  }>;
}>>([
  {
    id: 'PS-001', principalId: 'PP-001', nom: 'PGA Production Secondaire',
    departementSecondaire: 'production', besoin: 'Ciment, Acier', projetN3: 'Achat Équipements Logistiques',
    deptsIntervenants: ['finance', 'logistique'],
    pga: {
      leadTime: 10, dureeProcessus: 3, stockSecurite: 5000, prixAchatUnitaire: 25,
      donneesPeriodiques: Array.from({ length: 12 }, () => ({
        mvj: Math.floor(Math.random() * 500 + 100), reception: 0, jourCommande: 15, qteCommande: 0, chargesRates: {}
      }))
    },
    immobiliers: [
      { id: 'IMM-001', nom: 'Dépôt Central Goma', type: 'Dépôt', localisation: 'Goma', charges: [
        { id: 'CHG-001', type: 'Location', montantMensuel: 4500, description: 'Loyer mensuel entrepôt' },
        { id: 'CHG-002', type: 'Énergie', montantMensuel: 1200, description: 'Électricité et eau' }
      ]},
      { id: 'IMM-002', nom: 'Camion Benne 15T', type: 'Véhicule', localisation: 'Goma - Bukavu', charges: [
        { id: 'CHG-003', type: 'Carburant', montantMensuel: 3200, description: 'Carburant tournées mensuelles' },
        { id: 'CHG-004', type: 'Maintenance', montantMensuel: 800, description: 'Entretien mécanique' }
      ]}
    ],
    produits: [
      { id: 'PRD-001', ref: 'CIM-P42.5', designation: 'Ciment Portland 42.5', quantite: 5000, incoterm: 'FOB', details: 'Sac de 50kg, palette de 40 sacs' },
      { id: 'PRD-002', ref: 'FER-D12', designation: 'Fer à Béton D12', quantite: 2000, incoterm: 'CIF', details: 'Barres de 12m, lot de 100' }
    ]
  }
]);

const showPrincipalModal = ref(false);
const showSecondaireModal = ref(false);
const showDeleteModal = ref(false);
const editingPrincipal = ref<string | null>(null);
const editingSecondaire = ref<string | null>(null);
const deletingItem = ref<any>(null);
const deletingType = ref<'principal' | 'secondaire' | null>(null);
const parentPrincipalId = ref<string | null>(null);

const formPrincipal = reactive({
  nom: '', departementPrincipal: '', typePlan: '', deptsIntervenants: [] as string[], projetN2: ''
});

const formSecondaire = reactive({
  nom: '', departementSecondaire: '', besoin: '', projetN3: '', deptsIntervenants: [] as string[],
  immobiliers: [] as Array<{
    id: string; nom: string; type: string; localisation: string;
    charges: Array<{ id: string; type: string; montantMensuel: number; description: string }>;
  }>,
  produits: [] as Array<{
    id: string; ref: string; designation: string; quantite: number; incoterm: string; details: string;
  }>,
  pga: {
    leadTime: 10, dureeProcessus: 3, stockSecurite: 5000, prixAchatUnitaire: 0,
    donneesPeriodiques: Array.from({ length: 12 }, () => ({
      mvj: Math.floor(Math.random() * 500 + 100), reception: 0, jourCommande: 15, qteCommande: 0, chargesRates: {}
    }))
  }
});

const isPrincipalValid = computed(() =>
  formPrincipal.nom.trim() && formPrincipal.departementPrincipal && formPrincipal.typePlan &&
  formPrincipal.deptsIntervenants.length > 0 && formPrincipal.projetN2
);

const isSecondaireValid = computed(() =>
  formSecondaire.nom.trim() && formSecondaire.departementSecondaire && formSecondaire.besoin.trim() &&
  formSecondaire.projetN3 && formSecondaire.deptsIntervenants.length > 0
);

function getDeptName(id: string) { return departements.find(d => d.id === id)?.nom || id; }
function getSecondaires(principalId: string) { return plansSecondaires.value.filter(ps => ps.principalId === principalId); }

function resetPrincipalForm() {
  formPrincipal.nom = ''; formPrincipal.departementPrincipal = ''; formPrincipal.typePlan = '';
  formPrincipal.deptsIntervenants = []; formPrincipal.projetN2 = '';
}
function resetSecondaireForm() {
  formSecondaire.nom = ''; formSecondaire.departementSecondaire = ''; formSecondaire.besoin = '';
  formSecondaire.projetN3 = ''; formSecondaire.deptsIntervenants = [];
  formSecondaire.immobiliers = []; formSecondaire.produits = [];
  formSecondaire.pga = {
    leadTime: 10, dureeProcessus: 3, stockSecurite: 5000, prixAchatUnitaire: 0,
    donneesPeriodiques: Array.from({ length: 12 }, () => ({
      mvj: Math.floor(Math.random() * 500 + 100), reception: 0, jourCommande: 15, qteCommande: 0, chargesRates: {}
    }))
  };
}

function toggleDeptPrincipal(id: string) {
  const idx = formPrincipal.deptsIntervenants.indexOf(id);
  if (idx > -1) formPrincipal.deptsIntervenants.splice(idx, 1);
  else formPrincipal.deptsIntervenants.push(id);
}
function toggleDeptSecondaire(id: string) {
  const idx = formSecondaire.deptsIntervenants.indexOf(id);
  if (idx > -1) formSecondaire.deptsIntervenants.splice(idx, 1);
  else formSecondaire.deptsIntervenants.push(id);
}

function openCreatePrincipal() {
  editingPrincipal.value = null;
  resetPrincipalForm();
  showPrincipalModal.value = true;
}
function openEditPrincipal(pp: any) {
  editingPrincipal.value = pp.id;
  formPrincipal.nom = pp.nom;
  formPrincipal.departementPrincipal = pp.departementPrincipal;
  formPrincipal.typePlan = pp.typePlan;
  formPrincipal.deptsIntervenants = [...pp.deptsIntervenants];
  formPrincipal.projetN2 = pp.projetN2;
  showPrincipalModal.value = true;
}
function savePrincipal() {
  if (!isPrincipalValid.value) return;
  if (editingPrincipal.value) {
    const idx = plansPrincipaux.value.findIndex(p => p.id === editingPrincipal.value);
    if (idx > -1) plansPrincipaux.value[idx] = { id: editingPrincipal.value, ...formPrincipal };
  } else {
    plansPrincipaux.value.unshift({ id: `PP-${Date.now()}`, ...formPrincipal });
  }
  showPrincipalModal.value = false;
}

function openCreateSecondaire(pp: any) {
  parentPrincipalId.value = pp.id;
  editingSecondaire.value = null;
  resetSecondaireForm();
  showSecondaireModal.value = true;
}
function openEditSecondaire(ps: any) {
  parentPrincipalId.value = ps.principalId;
  editingSecondaire.value = ps.id;
  formSecondaire.nom = ps.nom;
  formSecondaire.departementSecondaire = ps.departementSecondaire;
  formSecondaire.besoin = ps.besoin;
  formSecondaire.projetN3 = ps.projetN3;
  formSecondaire.deptsIntervenants = [...ps.deptsIntervenants];
  formSecondaire.immobiliers = JSON.parse(JSON.stringify(ps.immobiliers || []));
  formSecondaire.produits = JSON.parse(JSON.stringify(ps.produits || []));
  formSecondaire.pga = JSON.parse(JSON.stringify(ps.pga));
  showSecondaireModal.value = true;
}
function saveSecondaire() {
  if (!isSecondaireValid.value) return;
  if (editingSecondaire.value) {
    const idx = plansSecondaires.value.findIndex(p => p.id === editingSecondaire.value);
    if (idx > -1) plansSecondaires.value[idx] = { id: editingSecondaire.value, principalId: parentPrincipalId.value!, ...formSecondaire };
  } else {
    plansSecondaires.value.unshift({ id: `PS-${Date.now()}`, principalId: parentPrincipalId.value!, ...formSecondaire });
  }
  showSecondaireModal.value = false;
}

function openConfigPGA(ps: any) {
  editingSecondaire.value = ps.id;
  parentPrincipalId.value = ps.principalId;
  formSecondaire.nom = ps.nom;
  formSecondaire.departementSecondaire = ps.departementSecondaire;
  formSecondaire.besoin = ps.besoin;
  formSecondaire.projetN3 = ps.projetN3;
  formSecondaire.deptsIntervenants = [...ps.deptsIntervenants];
  formSecondaire.immobiliers = JSON.parse(JSON.stringify(ps.immobiliers || []));
  formSecondaire.produits = JSON.parse(JSON.stringify(ps.produits || []));
  formSecondaire.pga = JSON.parse(JSON.stringify(ps.pga));
  showSecondaireModal.value = true;
}

function confirmDeletePrincipal(pp: any) {
  deletingItem.value = pp;
  deletingType.value = 'principal';
  showDeleteModal.value = true;
}
function confirmDeleteSecondaire(ps: any) {
  deletingItem.value = ps;
  deletingType.value = 'secondaire';
  showDeleteModal.value = true;
}
function executeDelete() {
  if (deletingType.value === 'principal') {
    plansSecondaires.value = plansSecondaires.value.filter(ps => ps.principalId !== deletingItem.value.id);
    plansPrincipaux.value = plansPrincipaux.value.filter(p => p.id !== deletingItem.value.id);
    if (expandedId.value === deletingItem.value.id) expandedId.value = null;
  } else {
    plansSecondaires.value = plansSecondaires.value.filter(p => p.id !== deletingItem.value.id);
  }
  showDeleteModal.value = false;
  deletingItem.value = null;
  deletingType.value = null;
}

const showImmobilierModal = ref(false);
const editingImmobilierIdx = ref<number | null>(null);
const currentImmobilierPs = ref<any>(null);

const formImmobilier = reactive({
  nom: '', type: typesImmobilier[0], localisation: '',
  charges: [] as Array<{ id: string; type: string; montantMensuel: number; description: string }>
});

const formCharge = reactive({
  type: typesCharge[0], montantMensuel: 0, description: ''
});

function ouvrirAjoutImmobilier(ps: any) {
  currentImmobilierPs.value = ps;
  editingImmobilierIdx.value = null;
  formImmobilier.nom = ''; formImmobilier.type = typesImmobilier[0];
  formImmobilier.localisation = ''; formImmobilier.charges = [];
  formCharge.type = typesCharge[0]; formCharge.montantMensuel = 0; formCharge.description = '';
  showImmobilierModal.value = true;
}

function ouvrirEditImmobilier(ps: any, idx: number) {
  currentImmobilierPs.value = ps;
  editingImmobilierIdx.value = idx;
  const imm = ps.immobiliers[idx];
  formImmobilier.nom = imm.nom;
  formImmobilier.type = imm.type;
  formImmobilier.localisation = imm.localisation;
  formImmobilier.charges = JSON.parse(JSON.stringify(imm.charges));
  showImmobilierModal.value = true;
}

function ajouterImmobilier() {
  if (!formImmobilier.nom.trim() || !currentImmobilierPs.value) return;
  const imm = {
    id: `IMM-${Date.now()}`, nom: formImmobilier.nom,
    type: formImmobilier.type, localisation: formImmobilier.localisation,
    charges: JSON.parse(JSON.stringify(formImmobilier.charges))
  };
  if (editingImmobilierIdx.value !== null) {
    currentImmobilierPs.value.immobiliers[editingImmobilierIdx.value] = imm;
  } else {
    if (!currentImmobilierPs.value.immobiliers) currentImmobilierPs.value.immobiliers = [];
    currentImmobilierPs.value.immobiliers.push(imm);
  }
  showImmobilierModal.value = false;
}

function supprimerImmobilier(ps: any, idx: number) {
  ps.immobiliers.splice(idx, 1);
}

function ajouterCharge() {
  if (!formCharge.type.trim()) return;
  formImmobilier.charges.push({
    id: `CHG-${Date.now()}`,
    type: formCharge.type,
    montantMensuel: formCharge.montantMensuel,
    description: formCharge.description
  });
  formCharge.type = typesCharge[0];
  formCharge.montantMensuel = 0;
  formCharge.description = '';
}

function supprimerCharge(idx: number) {
  formImmobilier.charges.splice(idx, 1);
}

function totalChargesImmobilier(imm: any) {
  return imm.charges.reduce((sum: number, c: any) => sum + (c.montantMensuel || 0), 0);
}

function totalChargesPlan(ps: any) {
  if (!ps.immobiliers) return 0;
  return ps.immobiliers.reduce((sum: number, imm: any) => sum + totalChargesImmobilier(imm), 0);
}

const showProduitsModal = ref(false);
const currentProduitsPs = ref<any>(null);
const editingProduitIdx = ref<number | null>(null);

const formProduit = reactive({
  ref: '', designation: '', quantite: 0, incoterm: 'FOB', details: ''
});

function ouvrirGestionProduits(ps: any) {
  currentProduitsPs.value = ps;
  showProduitsModal.value = true;
}

function ouvrirAjoutProduit() {
  editingProduitIdx.value = null;
  formProduit.ref = ''; formProduit.designation = '';
  formProduit.quantite = 0; formProduit.incoterm = 'FOB'; formProduit.details = '';
}

function ouvrirEditProduit(idx: number) {
  editingProduitIdx.value = idx;
  const p = currentProduitsPs.value.produits[idx];
  formProduit.ref = p.ref; formProduit.designation = p.designation;
  formProduit.quantite = p.quantite; formProduit.incoterm = p.incoterm; formProduit.details = p.details;
}

function ajouterProduit() {
  if (!formProduit.ref.trim() || !currentProduitsPs.value) return;
  const prod = {
    id: `PRD-${Date.now()}`,
    ref: formProduit.ref,
    designation: formProduit.designation,
    quantite: formProduit.quantite,
    incoterm: formProduit.incoterm,
    details: formProduit.details
  };
  if (editingProduitIdx.value !== null) {
    currentProduitsPs.value.produits[editingProduitIdx.value] = prod;
  } else {
    if (!currentProduitsPs.value.produits) currentProduitsPs.value.produits = [];
    currentProduitsPs.value.produits.push(prod);
  }
  ouvrirAjoutProduit();
}

function supprimerProduit(idx: number) {
  if (!currentProduitsPs.value) return;
  currentProduitsPs.value.produits.splice(idx, 1);
}

function totalQteProduits(ps: any) {
  if (!ps.produits) return 0;
  return ps.produits.reduce((sum: number, p: any) => sum + (p.quantite || 0), 0);
}

function iconeTypeImmobilier(type: string) {
  const map: Record<string, string> = {
    'Dépôt': 'Warehouse', 'Véhicule': 'Truck', 'Équipement de Manutention': 'Wrench',
    'Citernes': 'Fuel', 'Quai de Chargement': 'MapPin', 'Zone de Stockage': 'MapPin'
  };
  return map[type] || 'Building2';
}

function calculsMRP(ps: any) {
  const pga = ps.pga;
  if (!pga || !pga.donneesPeriodiques) return [];
  const moisInfos = [
    { nom: 'Janvier', jours: 31 }, { nom: 'Février', jours: 28 }, { nom: 'Mars', jours: 31 },
    { nom: 'Avril', jours: 30 }, { nom: 'Mai', jours: 31 }, { nom: 'Juin', jours: 30 },
    { nom: 'Juillet', jours: 31 }, { nom: 'Août', jours: 31 }, { nom: 'Septembre', jours: 30 },
    { nom: 'Octobre', jours: 31 }, { nom: 'Novembre', jours: 30 }, { nom: 'Décembre', jours: 31 }
  ];
  const delaiTotal = pga.leadTime + pga.dureeProcessus;
  let stockReporte = 0;
  const annee = 2026;
  return moisInfos.map((m, i) => {
    let simulatedReceptionThisMonth = 0;
    (pga.donneesPeriodiques || []).forEach((dp: any, prevIdx: number) => {
      if (dp.jourCommande > 0 && dp.qteCommande > 0) {
        const launchDate = new Date(annee, prevIdx, dp.jourCommande);
        const arrivalDate = new Date(launchDate);
        arrivalDate.setDate(arrivalDate.getDate() + delaiTotal);
        if (arrivalDate.getFullYear() === annee && arrivalDate.getMonth() === i) {
          simulatedReceptionThisMonth += dp.qteCommande;
        }
      }
    });
    const init = stockReporte;
    const receptionTotale = (pga.donneesPeriodiques[i]?.reception || 0) + simulatedReceptionThisMonth;
    const sorties = (pga.donneesPeriodiques[i]?.mvj || 0) * m.jours;
    const final = init + receptionTotale - sorties;
    stockReporte = final;
    let besoinLancement = false, dateAction = '';
    if (i < 11) {
      const mvjNext = pga.donneesPeriodiques[i + 1]?.mvj || 0;
      const joursCouverture = mvjNext > 0 ? Math.floor(final / mvjNext) : 99;
      const dateRupture = new Date(annee, i + 1, 1);
      dateRupture.setDate(dateRupture.getDate() + joursCouverture);
      const dateCmd = new Date(dateRupture);
      dateCmd.setDate(dateCmd.getDate() - delaiTotal);
      if (dateCmd.getMonth() === i) {
        besoinLancement = true;
        dateAction = dateCmd.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
      } else if (dateCmd.getTime() < new Date(annee, i, 1).getTime() && joursCouverture < 30) {
        besoinLancement = true;
        dateAction = 'URGENT';
      }
    }
    return { nomMois: m.nom, stockDisponibleInitial: init, stockFinal: final, sortiesMois: sorties, receptionSimulee: simulatedReceptionThisMonth, besoinLancement, dateAction };
  });
}
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 6px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(63,94,181,0.1); border-radius: 12px; }

.expand-enter-active, .expand-leave-active { transition: all 0.3s ease-out; overflow: hidden; }
.expand-enter-from { opacity: 0; max-height: 0; }
.expand-enter-to { opacity: 1; max-height: 2000px; }
.expand-leave-from { opacity: 1; max-height: 2000px; }
.expand-leave-to { opacity: 0; max-height: 0; }
</style>
