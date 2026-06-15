<template>
  <AdminLayout>
    <div class="h-screen w-full bg-slate-50 dark:bg-slate-950 flex flex-col overflow-hidden font-inter transition-colors duration-500">
      <header class="h-28 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-b border-white dark:border-slate-800 flex items-center justify-between px-8 shrink-0 z-20 shadow-xl relative">
        <div class="absolute inset-0 bg-gradient-to-r from-amani-primary/5 to-transparent pointer-events-none"></div>
        <div class="flex items-center gap-6 relative z-10">
          <div class="w-16 h-16 bg-amani-primary rounded-xl flex items-center justify-center shadow-2xl shadow-amani-primary/20 transform rotate-3">
            <ClipboardList class="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 class="text-3xl font-black font-poppins uppercase tracking-tighter leading-none text-amani-primary dark:text-white">
              Questionnaires
            </h1>
            <p class="text-[10px] text-slate-400 font-black mt-2 tracking-[0.3em] flex items-center gap-2">
              <span class="w-2 h-2 bg-amani-accent rounded-full animate-pulse"></span>
              Questions & Collecte
            </p>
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

      <main class="flex-1 p-8 overflow-y-auto custom-scrollbar">
        <div class="max-w-[1600px] mx-auto pb-20">

          <!-- ==================== TAB 1: QUESTIONS ==================== -->
          <div v-if="activeTab === 'questions'" class="space-y-8 animate-in fade-in slide-up duration-700">

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div class="lg:col-span-7 space-y-6">
                <ComponentCard title="Nouvelle question" desc="Créez une question réutilisable">
                  <div class="space-y-5 text-left">
                    <div class="space-y-3">
                      <label class="text-[10px] font-black uppercase text-slate-400 block ml-4 tracking-widest font-poppins">Nom de la question</label>
                      <input v-model="questionForm.nom" type="text"
                        class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent dark:border-slate-700 rounded-xl text-sm font-black focus:ring-8 focus:ring-amani-primary/5 focus:border-amani-primary outline-none transition-all dark:text-white placeholder:opacity-20 shadow-inner"
                        placeholder="Ex: Quel est votre budget mensuel ?" />
                    </div>
                    <div class="space-y-3">
                      <label class="text-[10px] font-black uppercase text-slate-400 block ml-4 tracking-widest font-poppins">Type de réponse</label>
                      <div class="flex gap-3">
                        <button @click="questionForm.type = 'assertions'"
                          :class="questionForm.type === 'assertions' ? 'bg-amani-primary text-white shadow-lg' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'"
                          class="px-6 py-4 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-2 border border-slate-200 dark:border-slate-700">
                          <CheckSquare class="w-4 h-4" /> Choix multiples
                        </button>
                        <button @click="questionForm.type = 'texte'"
                          :class="questionForm.type === 'texte' ? 'bg-amani-primary text-white shadow-lg' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'"
                          class="px-6 py-4 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-2 border border-slate-200 dark:border-slate-700">
                          <Type class="w-4 h-4" /> Texte libre
                        </button>
                      </div>
                    </div>
                    <div v-if="questionForm.type === 'assertions'" class="space-y-3">
                      <label class="text-[10px] font-black uppercase text-slate-400 block ml-4 tracking-widest font-poppins">Assertions <span class="text-slate-300 normal-case">(propositions)</span></label>
                      <div class="space-y-2">
                        <div v-for="(a, ai) in questionForm.assertions" :key="ai" class="flex gap-2">
                          <div class="w-8 h-8 bg-amani-accent/10 text-amani-accent rounded-lg flex items-center justify-center text-[10px] font-black shrink-0">
                            {{ String.fromCharCode(65 + ai) }}
                          </div>
                          <input v-model="questionForm.assertions[ai]" type="text"
                            class="flex-1 p-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[10px] font-black uppercase dark:text-white outline-none focus:border-amani-primary transition-all placeholder:opacity-20"
                            :placeholder="'Assertion ' + (ai + 1)" />
                          <button @click="removeAssertion(ai)" v-if="questionForm.assertions.length > 1"
                            class="p-2 text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-lg transition-all">
                            <X class="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <button @click="addAssertion"
                        class="text-[9px] font-black text-amani-accent uppercase tracking-[0.2em] hover:bg-amani-accent/5 px-4 py-2 rounded-xl transition-all border-2 border-dashed border-amani-accent/20 flex items-center gap-2">
                        <Plus class="w-3.5 h-3.5" /> Ajouter une assertion
                      </button>
                    </div>
                    <div class="space-y-3">
                      <label class="text-[10px] font-black uppercase text-slate-400 block ml-4 tracking-widest font-poppins">Lier à <span class="text-slate-300 normal-case">(optionnel)</span></label>
                      <div class="grid grid-cols-3 gap-3">
                        <button @click="questionForm.entiteType = questionForm.entiteType === 'univers' ? undefined : 'univers'"
                          :class="questionForm.entiteType === 'univers' ? 'bg-amani-primary text-white shadow-lg ring-2 ring-amani-primary/30' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 border border-slate-200 dark:border-slate-700'"
                          class="p-3 rounded-xl text-[9px] font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2">
                          <Globe class="w-3.5 h-3.5" /> Univers
                        </button>
                        <button @click="questionForm.entiteType = questionForm.entiteType === 'domaine' ? undefined : 'domaine'"
                          :class="questionForm.entiteType === 'domaine' ? 'bg-amani-primary text-white shadow-lg ring-2 ring-amani-primary/30' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 border border-slate-200 dark:border-slate-700'"
                          class="p-3 rounded-xl text-[9px] font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2">
                          <Layers class="w-3.5 h-3.5" /> Domaine
                        </button>
                        <button @click="questionForm.entiteType = questionForm.entiteType === 'produit' ? undefined : 'produit'"
                          :class="questionForm.entiteType === 'produit' ? 'bg-amani-primary text-white shadow-lg ring-2 ring-amani-primary/30' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 border border-slate-200 dark:border-slate-700'"
                          class="p-3 rounded-xl text-[9px] font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2">
                          <Package class="w-3.5 h-3.5" /> Produit
                        </button>
                      </div>
                      <select v-if="questionForm.entiteType" v-model="questionForm.entiteId"
                        class="w-full p-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[10px] font-black uppercase dark:text-white outline-none focus:border-amani-primary transition-all">
                        <option value="">— Sélectionnez —</option>
                        <option v-for="e in entitesPourQuestion" :key="e.id" :value="e.id">{{ e.nom }}</option>
                      </select>
                    </div>
                    <button @click="saveQuestion"
                      class="w-full py-5 bg-amani-primary text-white rounded-xl font-black text-xs uppercase tracking-[0.4em] transition-all shadow-3xl shadow-amani-primary/20 hover:scale-[1.01] active:scale-95 flex items-center justify-center gap-4 font-poppins">
                      <Save class="w-5 h-5" /> {{ editingQuestionId ? 'Mettre à jour' : 'Enregistrer la question' }}
                    </button>
                  </div>
                </ComponentCard>
              </div>

              <div class="lg:col-span-5 space-y-4">
                <h4 class="text-[11px] font-black uppercase text-slate-400 tracking-[0.4em] flex items-center gap-4 font-poppins">
                  <span class="w-2.5 h-2.5 bg-amani-accent rounded-full animate-pulse shadow-[0_0_10px_#f67043]"></span>
                  Toutes les questions ({{ store.questions.value.length }})
                </h4>
                <div class="space-y-3 max-h-[700px] overflow-y-auto pr-2 custom-scrollbar">
                  <div v-for="q in store.questions.value" :key="q.id"
                    class="p-5 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-white dark:border-slate-800 rounded-xl shadow-lg border-l-[6px] border-l-amani-primary group hover:shadow-xl transition-all">
                    <div class="flex items-start justify-between mb-3">
                      <div class="flex-1 min-w-0">
                        <p class="text-sm font-black text-slate-800 dark:text-slate-200 leading-snug truncate">{{ q.nom }}</p>
                        <div class="flex items-center gap-2 mt-2">
                          <span class="px-2.5 py-1 rounded-lg text-[7px] font-black uppercase tracking-wider"
                            :class="q.type === 'assertions' ? 'bg-amani-accent/10 text-amani-accent' : 'bg-indigo-500/10 text-indigo-600'">
                            {{ q.type === 'assertions' ? `${q.assertions.length} assertions` : 'Texte libre' }}
                          </span>
                          <span v-if="q.entiteType" class="px-2.5 py-1 bg-amani-primary/10 text-amani-primary rounded-lg text-[7px] font-black uppercase tracking-wider">
                            {{ getEntiteNom(q) }}
                          </span>
                        </div>
                      </div>
                      <div class="flex items-center gap-1 shrink-0 ml-3">
                        <button @click="editQuestion(q)"
                          class="p-2 text-slate-400 hover:text-amani-accent hover:bg-amani-accent/10 rounded-lg transition-all" title="Modifier">
                          <Pencil class="w-4 h-4" />
                        </button>
                        <button @click="deleteQuestion(q.id)"
                          class="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-lg transition-all" title="Supprimer">
                          <Trash2 class="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <div v-if="q.type === 'assertions'" class="flex flex-wrap gap-1.5">
                      <span v-for="(a, ai) in q.assertions" :key="ai"
                        class="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-lg text-[7px] font-black uppercase tracking-wider">
                        {{ String.fromCharCode(65 + ai) }}. {{ a }}
                      </span>
                    </div>
                  </div>
                  <div v-if="store.questions.value.length === 0"
                    class="p-12 border-4 border-dashed border-slate-100 dark:border-slate-800 rounded-xl bg-slate-50/50 dark:bg-slate-900/30 flex flex-col items-center gap-6">
                    <FileQuestion class="w-16 h-16 text-slate-200 dark:text-slate-700" />
                    <p class="text-[10px] font-black text-slate-300 dark:text-slate-600 uppercase tracking-[0.3em]">Aucune question créée</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- ==================== TAB 2: QUESTIONNAIRE ==================== -->
          <div v-if="activeTab === 'questionnaire'" class="space-y-8 animate-in fade-in slide-up duration-700">

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div class="lg:col-span-7 space-y-6">
                <ComponentCard title="Nouveau questionnaire" desc="Assemblez des questions pour créer un questionnaire">
                  <div class="space-y-5 text-left">
                    <div class="space-y-3">
                      <label class="text-[10px] font-black uppercase text-slate-400 block ml-4 tracking-widest font-poppins">Nom du questionnaire</label>
                      <input v-model="questionnaireForm.nom" type="text"
                        class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent dark:border-slate-700 rounded-xl text-sm font-black focus:ring-8 focus:ring-amani-primary/5 focus:border-amani-primary outline-none transition-all dark:text-white placeholder:opacity-20 shadow-inner"
                        placeholder="Ex: Enquête satisfaction client" />
                    </div>
                    <div class="space-y-3">
                      <label class="text-[10px] font-black uppercase text-slate-400 block ml-4 tracking-widest font-poppins">Sélectionner les questions</label>
                      <div class="space-y-2 max-h-80 overflow-y-auto custom-scrollbar">
                        <div v-for="q in store.questions.value" :key="q.id"
                          @click="toggleQuestionSelection(q.id)"
                          :class="questionnaireForm.questionIds.includes(q.id) ? 'border-amani-primary bg-amani-primary/5 dark:bg-amani-primary/20 ring-2 ring-amani-primary/20' : 'border-slate-100 dark:border-slate-700 hover:border-amani-primary/30'"
                          class="p-4 bg-white/50 dark:bg-slate-800/50 border-2 rounded-xl cursor-pointer transition-all flex items-center gap-4">
                          <div :class="questionnaireForm.questionIds.includes(q.id) ? 'bg-amani-accent scale-110 shadow-[0_0_10px_#f67043]' : 'bg-slate-200 dark:bg-slate-700'"
                            class="w-5 h-5 border-2 border-white dark:border-slate-900 rounded transition-all flex items-center justify-center shrink-0">
                            <Check v-if="questionnaireForm.questionIds.includes(q.id)" class="w-3 h-3 text-white" />
                          </div>
                          <div class="flex-1 min-w-0">
                            <span class="text-xs font-black text-slate-800 dark:text-white uppercase block truncate">{{ q.nom }}</span>
                            <span class="text-[8px] font-black text-slate-400 uppercase tracking-wider">
                              {{ q.type === 'assertions' ? q.assertions.length + ' assertions' : 'Texte libre' }}
                            </span>
                          </div>
                        </div>
                        <div v-if="store.questions.value.length === 0"
                          class="p-8 text-center border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl">
                          <p class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Créez d'abord des questions dans l'onglet "Questions"</p>
                        </div>
                      </div>
                    </div>
                    <button @click="saveQuestionnaire"
                      class="w-full py-5 bg-amani-primary text-white rounded-xl font-black text-xs uppercase tracking-[0.4em] transition-all shadow-3xl shadow-amani-primary/20 hover:scale-[1.01] active:scale-95 flex items-center justify-center gap-4 font-poppins">
                      <Save class="w-5 h-5" /> Créer le questionnaire
                    </button>
                  </div>
                </ComponentCard>
              </div>

              <div class="lg:col-span-5 space-y-4">
                <h4 class="text-[11px] font-black uppercase text-slate-400 tracking-[0.4em] flex items-center gap-4 font-poppins">
                  <span class="w-2.5 h-2.5 bg-amani-accent rounded-full animate-pulse shadow-[0_0_10px_#f67043]"></span>
                  Aperçu ({{ questionnaireForm.questionIds.length }} questions)
                </h4>
                <div class="space-y-3 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                  <div v-for="(qId, idx) in questionnaireForm.questionIds" :key="qId"
                    class="p-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-white dark:border-slate-800 rounded-xl shadow-md border-l-[6px] border-l-amani-accent">
                    <div class="flex items-center gap-3 mb-2">
                      <span class="w-7 h-7 bg-amani-accent text-white rounded-lg flex items-center justify-center text-[10px] font-black shrink-0">{{ idx + 1 }}</span>
                      <span class="text-xs font-black text-slate-800 dark:text-slate-200 truncate">{{ getQuestionText(qId) || '?' }}</span>
                      <button @click="removeFromQuestionnaire(qId)" class="ml-auto p-1 text-slate-300 hover:text-rose-500 transition-all">
                        <X class="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <div v-if="questionnaireForm.questionIds.length === 0"
                    class="p-8 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl text-center">
                    <p class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Sélectionnez des questions</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Liste des questionnaires existants -->
            <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-3xl overflow-hidden">
              <div class="px-8 py-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div class="flex items-center gap-4">
                  <ClipboardList class="w-6 h-6 text-amani-primary" />
                  <span class="text-[11px] font-black uppercase text-slate-600 dark:text-slate-300 tracking-wider font-poppins">Questionnaires actifs</span>
                  <span class="px-3 py-1 bg-amani-primary/10 text-amani-primary rounded-xl text-[9px] font-black">{{ questionnairesActifs.length }}</span>
                </div>
              </div>
              <div class="overflow-x-auto">
                <table class="w-full">
                  <thead>
                    <tr class="text-[9px] font-black uppercase text-slate-400 tracking-widest border-b border-slate-100 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-900/30">
                      <th class="text-left px-8 py-5 font-poppins">Nom</th>
                      <th class="text-center px-8 py-5 font-poppins">Questions</th>
                      <th class="text-center px-8 py-5 font-poppins">Date</th>
                      <th class="text-right px-8 py-5 font-poppins">Actions</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                    <tr v-for="q in questionnairesActifs" :key="q.id"
                      class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-all">
                      <td class="px-8 py-5">
                        <span class="text-sm font-black text-slate-800 dark:text-white uppercase font-poppins">{{ q.nom }}</span>
                      </td>
                      <td class="px-8 py-5 text-center">
                        <span class="px-3 py-1.5 bg-amani-accent/10 text-amani-accent rounded-xl text-[11px] font-black">{{ q.questionIds.length }}</span>
                      </td>
                      <td class="px-8 py-5 text-center text-[10px] font-black text-slate-500">{{ formatDate(q.dateCreation) }}</td>
                      <td class="px-8 py-5 text-right">
                        <div class="flex items-center justify-end gap-2">
                          <button @click="imprimerQuestionnaire(q)"
                            class="p-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-amani-primary hover:bg-amani-primary/10 rounded-xl transition-all" title="Imprimer">
                            <Printer class="w-4 h-4" />
                          </button>
                          <button @click="archiverQuestionnaire(q.id)"
                            class="p-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-900/20 rounded-xl transition-all" title="Archiver">
                            <Archive class="w-4 h-4" />
                          </button>
                          <button @click="deleteQuestionnaire(q.id)"
                            class="p-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-xl transition-all" title="Supprimer">
                            <Trash2 class="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div v-if="questionnairesActifs.length === 0"
                class="py-20 flex flex-col items-center justify-center border-t border-slate-100 dark:border-slate-800">
                <ClipboardX class="w-20 h-20 text-slate-200 dark:text-slate-700 mb-6" />
                <p class="text-[10px] font-black text-slate-300 dark:text-slate-600 uppercase tracking-[0.4em]">Aucun questionnaire actif</p>
              </div>
            </div>
          </div>

          <!-- ==================== TAB 3: RÉPONSES ==================== -->
          <div v-if="activeTab === 'reponses'" class="space-y-8 animate-in fade-in slide-up duration-700">

            <div v-if="!reponseQuestionnaireId" class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-3xl overflow-hidden">
              <div class="px-8 py-6 border-b border-slate-100 dark:border-slate-800 flex items-center gap-4">
                <ClipboardCheck class="w-6 h-6 text-amani-primary" />
                <span class="text-[11px] font-black uppercase text-slate-600 dark:text-slate-300 tracking-wider font-poppins">Sélectionnez un questionnaire</span>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-8">
                <button v-for="q in questionnairesActifs" :key="q.id" @click="reponseQuestionnaireId = q.id"
                  class="p-6 bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-left hover:border-amani-primary hover:shadow-xl transition-all group">
                  <div class="flex items-center gap-4 mb-4">
                    <div class="w-12 h-12 bg-amani-primary/10 rounded-xl flex items-center justify-center group-hover:bg-amani-primary group-hover:text-white transition-all">
                      <FileText class="w-6 h-6 text-amani-primary group-hover:text-white" />
                    </div>
                    <div class="min-w-0">
                      <span class="text-sm font-black text-slate-800 dark:text-white uppercase block font-poppins truncate">{{ q.nom }}</span>
                    </div>
                  </div>
                  <span class="text-[9px] font-black text-slate-400">{{ q.questionIds.length }} questions</span>
                </button>
              </div>
              <div v-if="questionnairesActifs.length === 0"
                class="flex flex-col items-center py-16 opacity-40">
                <ClipboardX class="w-16 h-16 text-slate-300 dark:text-slate-600 mb-4" />
                <p class="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Aucun questionnaire actif</p>
              </div>
            </div>

            <template v-if="reponseQuestionnaireId && reponseQuestionnaire">
              <div class="flex items-center justify-between">
                <div>
                  <h3 class="text-xl font-black text-amani-primary dark:text-white font-poppins uppercase tracking-tighter">{{ reponseQuestionnaire.nom }}</h3>
                </div>
                <button @click="reponseQuestionnaireId = ''"
                  class="px-5 py-3 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-slate-200 dark:hover:bg-slate-700 transition-all flex items-center gap-2 border border-slate-200 dark:border-slate-700">
                  <ArrowLeft class="w-4 h-4" /> Changer
                </button>
              </div>

              <div v-for="(qId, qIdx) in reponseQuestionnaire.questionIds" :key="qId"
                class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl p-8 border border-white dark:border-slate-800 shadow-3xl">
                <div class="mb-6 flex items-start gap-5">
                  <span class="w-10 h-10 bg-amani-primary text-white rounded-xl flex items-center justify-center text-sm font-black shrink-0">{{ qIdx + 1 }}</span>
                  <div>
                    <h3 class="text-lg font-black text-slate-800 dark:text-slate-200 leading-snug">{{ getQuestionText(qId) }}</h3>
                    <span v-if="getQuestionObj(qId)?.entiteType" class="text-[8px] font-black text-amani-accent uppercase tracking-wider mt-1 flex items-center gap-2">
                      <Globe class="w-3 h-3" /> {{ getEntiteNom(getQuestionObj(qId)!) }}
                    </span>
                  </div>
                </div>
                <div class="space-y-3">
                  <div v-if="getQuestionObj(qId)?.type === 'assertions'">
                    <div v-for="a in getQuestionObj(qId)?.assertions" :key="a"
                      @click="toggleReponseAssertion(qId, a)"
                      :class="isReponseAssertionSelected(qId, a) ? 'border-amani-primary bg-amani-primary/5 dark:bg-amani-primary/20 shadow-lg scale-[1.01]' : 'border-slate-100 dark:border-slate-800 bg-white/50 dark:bg-slate-800/50 hover:border-amani-primary/30'"
                      class="p-4 border-2 rounded-xl cursor-pointer transition-all flex items-center gap-4">
                      <div :class="isReponseAssertionSelected(qId, a) ? 'bg-amani-accent scale-125 shadow-[0_0_12px_#f67043]' : 'bg-slate-200 dark:bg-slate-700'"
                        class="w-5 h-5 border-2 border-white dark:border-slate-900 rounded transition-all flex items-center justify-center shrink-0">
                        <Check v-if="isReponseAssertionSelected(qId, a)" class="w-3 h-3 text-white" />
                      </div>
                      <span class="text-sm font-black text-slate-700 dark:text-slate-300 uppercase">{{ a }}</span>
                    </div>
                  </div>
                  <div v-else>
                    <textarea v-model="reponseTextes[qId]" rows="3"
                      class="w-full p-5 bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-sm font-black dark:text-white outline-none focus:border-amani-primary transition-all resize-none"
                      placeholder="Saisissez votre réponse..."></textarea>
                  </div>
                </div>
              </div>

              <div class="flex justify-end gap-4">
                <button @click="saveReponses"
                  class="px-12 py-5 bg-amani-primary text-white rounded-xl font-black text-xs uppercase tracking-[0.4em] shadow-3xl shadow-amani-primary/20 hover:scale-[1.01] active:scale-95 transition-all flex items-center gap-4">
                  <Save class="w-5 h-5" /> Enregistrer les réponses
                </button>
              </div>
            </template>
          </div>

          <!-- ==================== TAB 4: ARCHIVES ==================== -->
          <div v-if="activeTab === 'archives'" class="space-y-8 animate-in fade-in slide-up duration-700">

            <section class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-3xl overflow-hidden">
              <div class="px-8 py-6 border-b border-slate-100 dark:border-slate-800 flex items-center gap-4">
                <Archive class="w-6 h-6 text-amber-500" />
                <span class="text-[11px] font-black uppercase text-slate-600 dark:text-slate-300 tracking-wider font-poppins">Questionnaires archivés</span>
                <span class="px-3 py-1 bg-amber-500/10 text-amber-600 rounded-xl text-[9px] font-black">{{ questionnairesArchives.length }}</span>
              </div>
              <div v-if="questionnairesArchives.length === 0" class="py-16 flex flex-col items-center opacity-40">
                <Archive class="w-16 h-16 text-slate-300 dark:text-slate-600 mb-4" />
                <p class="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Aucun questionnaire archivé</p>
              </div>
              <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-8">
                <div v-for="q in questionnairesArchives" :key="q.id"
                  class="p-6 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl shadow-lg">
                  <div class="flex items-center gap-4 mb-4">
                    <div class="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center">
                      <Archive class="w-5 h-5 text-amber-500" />
                    </div>
                    <div class="min-w-0">
                      <span class="text-sm font-black text-slate-800 dark:text-white uppercase block truncate font-poppins">{{ q.nom }}</span>
                      <span class="text-[8px] font-black text-slate-400 uppercase tracking-wider flex items-center gap-1 mt-1">
                        <User class="w-3 h-3" /> {{ q.repondeur }}
                      </span>
                    </div>
                  </div>
                  <div class="flex items-center gap-3 text-[9px] font-black text-slate-400">
                    <span>{{ q.questionIds.length }} questions</span>
                    <span class="text-slate-300">•</span>
                    <span>{{ formatDate(q.dateCreation) }}</span>
                  </div>
                  <div class="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700 flex gap-2">
                    <button @click="restaurerQuestionnaire(q.id)"
                      class="px-4 py-2 bg-amani-primary/10 text-amani-primary rounded-xl text-[8px] font-black uppercase tracking-wider hover:bg-amani-primary hover:text-white transition-all flex items-center gap-2">
                      <RotateCcw class="w-3 h-3" /> Restaurer
                    </button>
                  </div>
                </div>
              </div>
            </section>

            <section class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-3xl overflow-hidden">
              <div class="px-8 py-6 border-b border-slate-100 dark:border-slate-800 flex items-center gap-4">
                <Database class="w-6 h-6 text-indigo-500" />
                <span class="text-[11px] font-black uppercase text-slate-600 dark:text-slate-300 tracking-wider font-poppins">Réponses archivées</span>
                <span class="px-3 py-1 bg-indigo-500/10 text-indigo-600 rounded-xl text-[9px] font-black">{{ reponsesArchivees.length }}</span>
              </div>
              <div v-if="reponsesArchivees.length === 0" class="py-16 flex flex-col items-center opacity-40">
                <Database class="w-16 h-16 text-slate-300 dark:text-slate-600 mb-4" />
                <p class="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Aucune réponse archivée</p>
              </div>
              <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-8">
                <div v-for="r in reponsesArchivees" :key="r.id"
                  class="p-6 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl shadow-lg">
                  <div class="flex items-center gap-4 mb-4">
                    <div class="w-10 h-10 bg-indigo-500/10 rounded-xl flex items-center justify-center">
                      <User class="w-5 h-5 text-indigo-500" />
                    </div>
                    <div class="min-w-0">
                      <span class="text-sm font-black text-slate-800 dark:text-white uppercase block truncate font-poppins">{{ r.repondeur }}</span>
                      <span class="text-[8px] font-black text-slate-400 uppercase tracking-wider block">{{ getQuestionnaireNom(r.questionnaireId) }}</span>
                    </div>
                  </div>
                  <div class="flex items-center gap-2 text-[9px] font-black text-slate-400">
                    <Calendar class="w-3 h-3" /> {{ formatDate(r.dateCollecte) }}
                  </div>
                </div>
              </div>
            </section>
          </div>

        </div>
      </main>

      <!-- ==================== PRINT PREVIEW MODAL ==================== -->
      <div v-if="printModal.show"
        class="fixed inset-0 z-[999999] flex items-start justify-center overflow-y-auto bg-gray-900/60 backdrop-blur-sm p-4 sm:p-6 no-print">
        <div class="fixed top-4 right-4 sm:right-10 flex flex-col gap-3 z-[1000] no-print">
          <button @click="handlePrintModalPrint"
            class="w-12 h-12 flex items-center justify-center bg-brand-500 hover:bg-brand-600 text-white rounded-full shadow-lg transition-transform hover:scale-105"
            title="Imprimer le document">
            <Printer class="w-5 h-5" />
          </button>
          <button @click="closePrintModal"
            class="w-12 h-12 flex items-center justify-center bg-white text-gray-700 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 shadow-lg rounded-full transition-transform hover:scale-105"
            title="Fermer l'aperçu">
            <X class="w-5 h-5" />
          </button>
        </div>

        <div class="printable-document w-full max-w-[210mm] min-h-[297mm] bg-white text-black shadow-2xl origin-top mx-auto py-[10mm] flex flex-col relative">
          <div class="w-full flex items-center justify-between px-[20mm]">
            <div class="flex gap-2 items-center">
              <div class="w-12 h-12 bg-amani-primary rounded-full flex items-center justify-center">
                <h1 class="text-3xl font-black tracking-tighter uppercase text-white">AV</h1>
              </div>
              <div class="flex flex-col">
                <h1 class="text-2xl font-black tracking-tighter uppercase text-amani-primary">Kimia System</h1>
                <p class="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-1">Enterprise Resource Planning</p>
              </div>
            </div>
            <div class="text-[10px] text-gray-600 space-y-0.5 text-right font-black uppercase tracking-wider">
              <p>Tel: +243 000 000 000</p>
              <p>contact@amanivision.com</p>
              <p>RCCM: CD/KIN/RCCM/12-B-0000</p>
            </div>
          </div>

          <div class="bg-amani-primary text-white p-4 mt-5 mx-[20mm] rounded-lg">
            <h1 class="text-xl font-bold uppercase text-center font-poppins" style="letter-spacing: 0.2px">
              {{ printModal.questionnaire?.nom || 'QUESTIONNAIRE' }}
            </h1>
          </div>

          <div class="px-[20mm] py-6 flex-1">
            <div class="text-[10px] flex justify-between w-full mb-6">
              <div class="text-left">
                <p class="font-bold m-0"><span class="text-gray-500 font-normal">Réf. :</span> {{ printModal.questionnaire?.id || 'N/A' }}</p>
                <p class="font-bold m-0 mt-1"><span class="text-gray-500 font-normal">Date :</span> {{ formatDate(printModal.questionnaire?.dateCreation || '') }}</p>
              </div>
              <div class="text-left">
                <p class="font-bold m-0"><span class="text-gray-500 font-normal">Répondant :</span></p>
                <input v-model="printModal.repondeur" type="text"
                  class="mt-1 px-3 py-2 border-2 border-dashed border-gray-300 rounded-lg text-sm font-bold uppercase w-64 outline-none focus:border-amani-primary"
                  placeholder="Nom du répondant" />
              </div>
            </div>

            <div class="space-y-6">
              <div v-for="(qId, idx) in printModal.questionnaire?.questionIds" :key="qId"
                class="border-l-[6px] border-l-amani-primary rounded-xl p-5 bg-gray-50">
                <div class="flex items-start gap-4 mb-4">
                  <div class="w-9 h-9 bg-amani-primary text-white rounded-lg flex items-center justify-center text-sm font-bold shrink-0">{{ idx + 1 }}</div>
                  <div>
                    <h3 class="text-base font-bold text-gray-800 leading-snug">{{ getQuestionText(qId) }}</h3>
                    <p v-if="getQuestionObj(qId)?.entiteType" class="text-[9px] font-bold text-amani-accent uppercase tracking-wider mt-1">
                      {{ getEntiteNom(getQuestionObj(qId)!) }}
                    </p>
                  </div>
                </div>
                <div v-if="getQuestionObj(qId)?.type === 'assertions'" class="space-y-2 pl-14">
                  <div v-for="a in getQuestionObj(qId)?.assertions" :key="a"
                    class="flex items-center gap-3 p-3 border-2 border-gray-200 rounded-xl">
                    <div class="w-5 h-5 border-2 border-gray-400 rounded shrink-0"></div>
                    <span class="text-sm font-bold text-gray-700 uppercase">{{ a }}</span>
                  </div>
                </div>
                <div v-else class="pl-14">
                  <div class="w-full min-h-[80px] border-2 border-dashed border-gray-300 rounded-xl p-4 text-sm text-gray-400">
                    Réponse...
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="px-[20mm] pb-[10mm] text-center text-[8px] font-black uppercase text-slate-300 tracking-[1em]">Kimia System Operational Document • Sync v4</div>
        </div>
      </div>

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
import { ref, reactive, computed } from 'vue'
import AdminLayout from "@/components/layout/AdminLayout.vue"
import ComponentCard from "@/components/common/ComponentCard.vue"
import { useSimmStore } from '@/composables/useSimmStore'
import type { QuestionData } from '@/types/simm'
import {
  ClipboardList, ClipboardCheck, ClipboardX, FileText, FileQuestion,
  Plus, X, Save, Trash2, Pencil,
  Globe, Package, Layers, User, Phone, Calendar, Check, CheckSquare, Type,
  Printer, Archive, ArrowLeft, RotateCcw, Database, CheckCircle
} from 'lucide-vue-next'

defineOptions({ name: 'SimmQuestionnairesCollecte' })

const store = useSimmStore()

/* ------------------------------------------------------------------ */
/*  Tabs                                                               */
/* ------------------------------------------------------------------ */

const activeTab = ref<'questions' | 'questionnaire' | 'reponses' | 'archives'>('questions')

const tabs = [
  { id: 'questions' as const, label: 'Questions', icon: CheckSquare },
  { id: 'questionnaire' as const, label: 'Questionnaire', icon: FileText },
  { id: 'reponses' as const, label: 'Réponses', icon: ClipboardCheck },
  { id: 'archives' as const, label: 'Archives', icon: Archive },
]

/* ------------------------------------------------------------------ */
/*  Shared Helpers                                                     */
/* ------------------------------------------------------------------ */

const toast = reactive({ show: false, message: '', timer: 0 })

function showToast(msg: string) {
  toast.message = msg
  toast.show = true
  clearTimeout(toast.timer)
  toast.timer = window.setTimeout(() => { toast.show = false }, 2500)
}

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString('fr-FR', {
      day: 'numeric', month: 'short', year: 'numeric',
    })
  } catch { return iso }
}

/* ------------------------------------------------------------------ */
/*  TAB 1: QUESTIONS                                                   */
/* ------------------------------------------------------------------ */

const questionForm = reactive({
  nom: '',
  type: 'assertions' as 'assertions' | 'texte',
  assertions: [''],
  entiteType: undefined as 'univers' | 'domaine' | 'produit' | undefined,
  entiteId: '',
})

const editingQuestionId = ref<string | null>(null)

function addAssertion() {
  questionForm.assertions.push('')
}

function removeAssertion(idx: number) {
  if (questionForm.assertions.length > 1) questionForm.assertions.splice(idx, 1)
}

function resetQuestionForm() {
  questionForm.nom = ''
  questionForm.type = 'assertions'
  questionForm.assertions = ['']
  questionForm.entiteType = undefined
  questionForm.entiteId = ''
  editingQuestionId.value = null
}

const entitesPourQuestion = computed(() => {
  if (questionForm.entiteType === 'univers') return store.universConcurrentiel.value.map(u => ({ id: u.id, nom: u.nom }))
  if (questionForm.entiteType === 'domaine') return store.domaines.value.map(d => ({ id: d.id, nom: d.nom }))
  if (questionForm.entiteType === 'produit') return store.produits.value.map(p => ({ id: p.id, nom: p.nom }))
  return []
})

function saveQuestion() {
  if (!questionForm.nom.trim()) { showToast('Veuillez saisir le nom de la question'); return }

  const data = {
    nom: questionForm.nom.trim(),
    type: questionForm.type,
    assertions: questionForm.type === 'assertions' ? questionForm.assertions.filter(a => a.trim()) : [],
    entiteType: questionForm.entiteType || undefined,
    entiteId: questionForm.entiteId || undefined,
  }

  if (editingQuestionId.value) {
    store.updateQuestion(editingQuestionId.value, data)
    showToast('Question mise à jour')
  } else {
    store.addQuestion(data)
    showToast('Question créée')
  }
  resetQuestionForm()
}

function editQuestion(q: QuestionData) {
  questionForm.nom = q.nom
  questionForm.type = q.type
  questionForm.assertions = q.assertions.length > 0 ? [...q.assertions] : ['']
  questionForm.entiteType = q.entiteType
  questionForm.entiteId = q.entiteId || ''
  editingQuestionId.value = q.id
}

function deleteQuestion(id: string) {
  if (confirm('Supprimer cette question définitivement ?')) {
    store.removeQuestion(id)
    showToast('Question supprimée')
  }
}

function getEntiteNom(q: QuestionData) {
  if (!q.entiteType) return ''
  if (q.entiteType === 'univers') return store.universConcurrentiel.value.find(u => u.id === q.entiteId)?.nom || q.entiteId
  if (q.entiteType === 'domaine') return store.domaines.value.find(d => d.id === q.entiteId)?.nom || q.entiteId
  return store.produits.value.find(p => p.id === q.entiteId)?.nom || q.entiteId
}

/* ------------------------------------------------------------------ */
/*  TAB 2: QUESTIONNAIRE                                               */
/* ------------------------------------------------------------------ */

const questionnaireForm = reactive({
  nom: '',
  questionIds: [] as string[],
})

function resetQuestionnaireForm() {
  questionnaireForm.nom = ''
  questionnaireForm.questionIds = []
}

function toggleQuestionSelection(id: string) {
  const idx = questionnaireForm.questionIds.indexOf(id)
  if (idx > -1) questionnaireForm.questionIds.splice(idx, 1)
  else questionnaireForm.questionIds.push(id)
}

function removeFromQuestionnaire(id: string) {
  const idx = questionnaireForm.questionIds.indexOf(id)
  if (idx > -1) questionnaireForm.questionIds.splice(idx, 1)
}

function getQuestionText(id: string) {
  return store.questions.value.find(q => q.id === id)?.nom || '?'
}

function getQuestionObj(id: string) {
  return store.questions.value.find(q => q.id === id)
}

function saveQuestionnaire() {
  if (!questionnaireForm.nom.trim()) { showToast('Veuillez saisir un nom'); return }
  if (questionnaireForm.questionIds.length === 0) { showToast('Sélectionnez au moins une question'); return }

  store.addQuestionnaire({
    nom: questionnaireForm.nom.trim(),
    repondeur: '',
    questionIds: [...questionnaireForm.questionIds],
    statut: 'actif',
  })
  showToast(`Questionnaire "${questionnaireForm.nom}" créé`)
  resetQuestionnaireForm()
}

const questionnairesActifs = computed(() => store.getQuestionnairesActifs())
const questionnairesArchives = computed(() =>
  store.questionnaires.value.filter(q => q.statut === 'archive')
)

function archiverQuestionnaire(id: string) {
  store.updateQuestionnaire(id, { statut: 'archive' })
  showToast('Questionnaire archivé')
}

function restaurerQuestionnaire(id: string) {
  store.updateQuestionnaire(id, { statut: 'actif' })
  showToast('Questionnaire restauré')
}

function deleteQuestionnaire(id: string) {
  if (confirm('Supprimer ce questionnaire définitivement ?')) {
    store.removeQuestionnaire(id)
    showToast('Questionnaire supprimé')
  }
}

const printModal = reactive<{ show: boolean; questionnaire: any | null; repondeur: string }>({
  show: false, questionnaire: null, repondeur: '',
})

function imprimerQuestionnaire(q: any) {
  printModal.questionnaire = q
  printModal.repondeur = ''
  printModal.show = true
}

function handlePrintModalPrint() {
  window.print()
}

function closePrintModal() {
  printModal.show = false
  printModal.questionnaire = null
}

/* ------------------------------------------------------------------ */
/*  TAB 3: RÉPONSES                                                   */
/* ------------------------------------------------------------------ */

const reponseQuestionnaireId = ref('')

const reponseQuestionnaire = computed(() =>
  store.questionnaires.value.find(q => q.id === reponseQuestionnaireId.value) || null
)

const reponseAssertions = ref<Record<string, string[]>>({})
const reponseTextes = ref<Record<string, string>>({})

function toggleReponseAssertion(questionId: string, assertion: string) {
  if (!reponseAssertions.value[questionId]) reponseAssertions.value[questionId] = []
  const idx = reponseAssertions.value[questionId].indexOf(assertion)
  if (idx > -1) reponseAssertions.value[questionId].splice(idx, 1)
  else reponseAssertions.value[questionId].push(assertion)
}

function isReponseAssertionSelected(questionId: string, assertion: string): boolean {
  return reponseAssertions.value[questionId]?.includes(assertion) || false
}

function saveReponses() {
  if (!reponseQuestionnaire.value) return

  const reponses = reponseQuestionnaire.value.questionIds.map(qId => {
    const q = getQuestionObj(qId)
    return {
      questionId: qId,
      valeur: q?.type === 'assertions'
        ? (reponseAssertions.value[qId] || [])
        : (reponseTextes.value[qId] || ''),
    }
  })

  store.addReponse({
    questionnaireId: reponseQuestionnaireId.value,
    repondeur: reponseQuestionnaire.value.repondeur,
    reponses,
    archive: false,
  })

  reponseAssertions.value = {}
  reponseTextes.value = {}
  reponseQuestionnaireId.value = ''
  showToast('Réponses enregistrées')
}

/* ------------------------------------------------------------------ */
/*  TAB 4: ARCHIVES                                                    */
/* ------------------------------------------------------------------ */

const reponsesArchivees = computed(() => store.getReponsesArchived())

function getQuestionnaireNom(id: string) {
  return store.questionnaires.value.find(q => q.id === id)?.nom || 'Inconnu'
}

/* ------------------------------------------------------------------ */
/*  Print hidden style                                                  */
/* ------------------------------------------------------------------ */

const printStyles = `
  @media print {
    body > *:not(.print-area) { display: none !important; }
  }
`

</script>

<style>
* { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }

@media print {
  @page { size: A4; margin: 0; }
  body * { visibility: hidden; }
  .printable-document, .printable-document * { visibility: visible; }
  .printable-document {
    position: absolute; left: 0; top: 0;
    width: 210mm !important; min-height: 297mm !important;
    margin: 0 !important; padding: 0 !important;
    box-shadow: none !important; overflow: hidden;
  }
  .no-print { display: none !important; }
}

.custom-scrollbar::-webkit-scrollbar { width: 6px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: #3F5EB520; border-radius: 12px; }
.toast-enter-active, .toast-leave-active { transition: all 0.3s ease; }
.toast-enter-from, .toast-leave-to { opacity: 0; transform: translateY(16px); }
</style>
