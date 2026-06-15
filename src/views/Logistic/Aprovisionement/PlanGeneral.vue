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
                          <td class="p-4 text-right">
                            <div class="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all">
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
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue';
import {
  Building2, PlusCircle, Pencil, Trash2, Users, Layers, Eye,
  FileText, Flag, Settings, Package, X, Check, AlertTriangle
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
    }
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
