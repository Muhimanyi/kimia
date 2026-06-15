<template>
  <AdminLayout>
    <div
      class="h-screen w-full bg-slate-50 dark:bg-slate-950 flex flex-col overflow-hidden font-inter transition-colors duration-500">

      <!-- Premium Header -->
      <header
        class="h-28 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-b border-white dark:border-slate-800 flex items-center justify-between px-8 shrink-0 z-20 shadow-xl relative">
        <div class="absolute inset-0 bg-gradient-to-r from-amani-primary/5 to-transparent pointer-events-none"></div>
        <div class="flex items-center gap-6 relative z-10">
          <div
            class="w-16 h-16 bg-amani-primary rounded-xl flex items-center justify-center shadow-2xl shadow-amani-primary/20 transform rotate-3">
            <LayoutPanelLeft class="w-8 h-8 text-white" />
          </div>
          <div>
            <h1
              class="text-3xl font-black font-poppins uppercase tracking-tighter leading-none text-amani-primary dark:text-white">
              Architecture <span class="text-amani-accent">& Collecte</span>
            </h1>
            <p class="text-[10px] text-slate-400 font-black mt-2 tracking-[0.3em] flex items-center gap-2">
              <span class="w-2 h-2 bg-amani-accent rounded-full animate-pulse"></span>
              Ingénierie des Diagnostics Terrain
            </p>
          </div>
        </div>

        <!-- TOP NAV TABS -->
        <nav
          class="flex items-center space-x-3 bg-slate-100/50 dark:bg-slate-800/50 backdrop-blur-md p-1.5 rounded-xl shadow-inner border border-white/20 dark:border-slate-700 relative z-10 font-poppins">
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

          <!-- TAB 1: BANQUE DE BRIQUES -->
          <div v-if="activeTab === 'architecture'"
            class="grid grid-cols-1 lg:grid-cols-12 gap-10 animate-in fade-in slide-up duration-700">
            <div class="lg:col-span-8 space-y-8">
              <div
                class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl p-10 border border-white dark:border-slate-800 shadow-3xl relative overflow-hidden group">
                <div
                  class="absolute top-0 right-0 w-48 h-48 bg-amani-primary/[0.03] rounded-full blur-3xl -mr-20 -mt-20 group-hover:scale-125 transition-transform duration-1000">
                </div>

                <div class="mb-10 relative z-10">
                  <h3
                    class="text-2xl font-black text-amani-primary dark:text-white font-poppins uppercase tracking-tighter">
                    Créer une Brique de Diagnostic</h3>
                  <p
                    class="text-[10px] font-black text-slate-400 mt-3 uppercase tracking-widest flex items-center gap-3">
                    <span class="w-1.5 h-1.5 bg-amani-accent rounded-full"></span>
                    Définissez une question stratégique pour valider une hypothèse.
                  </p>
                </div>

                <div class="space-y-10 relative z-10">
                  <div class="space-y-3 text-left">
                    <label
                      class="text-[10px] font-black uppercase text-slate-400 mb-2 block ml-4 tracking-widest font-poppins">Libellé
                      de la question</label>
                    <textarea v-model="newQuestion.text" rows="3"
                      class="w-full p-8 bg-slate-50 dark:bg-slate-800 border-2 border-transparent dark:border-slate-700 rounded-xl text-sm font-black focus:ring-8 focus:ring-amani-primary/5 focus:border-amani-primary outline-none transition-all resize-none dark:text-white placeholder:opacity-20 shadow-inner"
                      placeholder="Ex: Pourquoi n'utilisez-vous pas de panneaux solaires ?"></textarea>
                  </div>

                  <div class="grid md:grid-cols-2 gap-10">
                    <div class="space-y-4 text-left">
                      <label
                        class="text-[10px] font-black uppercase text-slate-400 block ml-4 tracking-widest font-poppins">Format
                        de Réponse</label>
                      <div
                        class="flex p-2 bg-slate-100 dark:bg-slate-800 rounded-xl gap-2 shadow-inner border border-slate-200/50 dark:border-slate-700">
                        <button @click="newQuestion.type = 'text'"
                          :class="newQuestion.type === 'text' ? 'bg-amani-primary text-white shadow-xl' : 'text-slate-500 hover:text-amani-primary'"
                          class="flex-1 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-3 font-poppins">
                          <FileText class="w-4 h-4" /> Texte Libre
                        </button>
                        <button @click="newQuestion.type = 'choice'"
                          :class="newQuestion.type === 'choice' ? 'bg-amani-primary text-white shadow-xl' : 'text-slate-500 hover:text-amani-primary'"
                          class="flex-1 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-3 font-poppins">
                          <Check class="w-4 h-4" /> QCM / Choix
                        </button>
                      </div>

                      <div v-if="newQuestion.type === 'choice'"
                        class="space-y-4 p-8 bg-amani-primary/5 dark:bg-amani-primary/10 rounded-xl border-2 border-dashed border-amani-primary/20 animate-in zoom-in-95 duration-300">
                        <div v-for="(opt, idx) in newQuestion.options" :key="idx" class="flex gap-3">
                          <input v-model="newQuestion.options[idx]"
                            class="flex-1 p-4 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl text-[10px] font-black uppercase dark:text-white outline-none focus:border-amani-primary" />
                          <button @click="newQuestion.options.splice(idx, 1)"
                            class="bg-rose-50 text-rose-500 p-3 rounded-xl hover:bg-rose-500 hover:text-white transition-all shadow-sm">
                            <X class="w-5 h-5" />
                          </button>
                        </div>
                        <button @click="newQuestion.options.push('')"
                          class="w-full py-4 text-[9px] font-black text-amani-accent uppercase tracking-[0.2em] hover:bg-white dark:hover:bg-slate-800 rounded-xl transition-all border-2 border-dashed border-amani-accent/20">
                          + Ajouter une option
                        </button>
                      </div>
                    </div>

                    <div class="space-y-4 text-left">
                      <label
                        class="text-[10px] font-black uppercase text-slate-400 block ml-4 tracking-widest font-poppins">Cible
                        du Diagnostic (Hypothèse)</label>
                      <div class="space-y-3 max-h-[250px] overflow-y-auto pr-3 custom-scrollbar p-1">
                        <div v-for="diag in diagnostics" :key="diag.id" @click="toggleProblemTag(diag.id)"
                          :class="newQuestion.linkedProblemIds.includes(diag.id) ? 'border-amani-primary bg-amani-primary/5 dark:bg-amani-primary/20 shadow-xl scale-[1.02]' : 'border-slate-100 dark:border-slate-800 bg-white/50 dark:bg-slate-800/50 hover:border-amani-primary/30'"
                          class="p-5 border-2 rounded-xl cursor-pointer transition-all flex items-center gap-5 group">
                          <div
                            :class="newQuestion.linkedProblemIds.includes(diag.id) ? 'bg-amani-accent scale-125 shadow-[0_0_12px_#f67043]' : 'bg-slate-200 dark:bg-slate-700'"
                            class="w-4 h-4 border-2 border-white dark:border-slate-900 rounded-full transition-all">
                          </div>
                          <div class="text-left">
                            <span
                              class="text-xs font-black text-amani-primary dark:text-white uppercase tracking-widest block font-poppins">{{
                              diag.product }}</span>
                            <span
                              class="text-[8px] font-black text-slate-400 uppercase leading-none block mt-1 line-clamp-1">{{
                              diag.desc }}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button @click="saveToBank"
                    class="w-full py-6 bg-amani-primary text-white rounded-xl font-black text-xs uppercase tracking-[0.4em] transition-all shadow-3xl shadow-amani-primary/20 hover:scale-[1.01] active:scale-95 flex items-center justify-center gap-4 group/btn font-poppins">
                    <Plus class="w-6 h-6" /> Ajouter à la banque de questions
                  </button>
                </div>
              </div>
            </div>

            <div class="lg:col-span-4 space-y-6">
              <h4
                class="text-[11px] font-black uppercase text-slate-400 ml-6 tracking-[0.4em] flex items-center gap-4 font-poppins">
                <span class="w-2.5 h-2.5 bg-amani-accent rounded-full animate-pulse shadow-[0_0_10px_#f67043]"></span>
                Banque de briques ({{ questionBank.length }})
              </h4>
              <div class="space-y-5 max-h-[800px] overflow-y-auto pr-3 custom-scrollbar p-2">
                <div v-for="(q, idx) in questionBank" :key="idx"
                  class="p-8 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-white dark:border-slate-800 rounded-xl shadow-2xl hover:shadow-amani-primary/5 transition-all border-l-[6px] border-l-amani-primary group animate-in slide-in-from-right-8 duration-500"
                  :style="{ animationDelay: idx * 100 + 'ms' }">
                  <div class="flex justify-between items-center mb-6">
                    <span
                      class="text-[9px] font-black px-4 py-1.5 bg-amani-primary/10 text-amani-primary dark:text-white rounded-xl uppercase tracking-[0.2em] border border-amani-primary/10 font-poppins">
                      {{ q.type === 'choice' ? 'Format QCM' : 'Texte Libre' }}
                    </span>
                    <div class="flex items-center gap-2">
                      <span v-for="id in q.linkedProblemIds" :key="id"
                        class="w-2.5 h-2.5 bg-amani-accent rounded-full shadow-[0_0_8px_#f6704340]"></span>
                    </div>
                  </div>
                  <p
                    class="text-sm font-black text-slate-800 dark:text-slate-200 leading-relaxed group-hover:text-amani-primary transition-colors">
                    "{{ q.text }}"
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- TAB 2: ASSEMBLAGE -->
          <div v-if="activeTab === 'assembler'"
            class="grid grid-cols-1 lg:grid-cols-12 gap-10 animate-in fade-in slide-up duration-700">
            <div class="lg:col-span-8">
              <div
                class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl p-10 border border-white dark:border-slate-800 shadow-3xl relative min-h-[700px] flex flex-col group">
                <div class="absolute inset-0 bg-gradient-to-br from-amani-primary/5 to-transparent pointer-events-none">
                </div>

                <input v-model="assembly.title"
                  class="text-4xl font-black text-amani-primary dark:text-white bg-transparent outline-none border-b-2 border-slate-100 dark:border-slate-800 mb-12 w-full pb-8 placeholder:opacity-10 font-poppins tracking-tighter"
                  placeholder="Titre du Questionnaire final..." />

                <div class="space-y-5 flex-1">
                  <TransitionGroup name="list">
                    <div v-for="(qid, idx) in assembly.selectedQuestionIds" :key="qid"
                      class="flex items-center gap-6 p-6 bg-white dark:bg-slate-800/50 border-2 border-slate-50 dark:border-slate-700 rounded-xl shadow-xl hover:shadow-2xl hover:border-amani-primary/20 transition-all group/item">
                      <span
                        class="w-12 h-12 flex items-center justify-center bg-amani-primary text-white rounded-xl text-sm font-black shadow-xl font-poppins transform group-hover/item:rotate-12 transition-transform">
                        {{ idx + 1 }}
                      </span>
                      <div class="flex-1 text-left">
                        <p class="text-sm font-black text-slate-800 dark:text-slate-200 leading-snug">"{{
                          getQuestionText(qid) }}"</p>
                        <div class="flex items-center gap-3 mt-3">
                          <span
                            class="px-3 py-1 bg-amani-accent/10 text-amani-accent rounded-xl text-[9px] font-black uppercase tracking-widest border border-amani-accent/10">
                            {{ getDiagName(getQuestionObj(qid)?.linkedProblemIds[0]) }}
                          </span>
                        </div>
                      </div>
                      <button @click="deselectQuestion(qid)"
                        class="w-12 h-12 flex items-center justify-center bg-rose-50 text-rose-500 rounded-xl hover:bg-rose-500 hover:text-white transition-all scale-0 group-hover/item:scale-100 shadow-xl">
                        <Trash2 class="w-6 h-6" />
                      </button>
                    </div>
                  </TransitionGroup>

                  <div v-if="assembly.selectedQuestionIds.length === 0"
                    class="h-96 flex flex-col items-center justify-center border-4 border-dashed border-slate-100 dark:border-slate-800 rounded-xl bg-slate-50/50 dark:bg-slate-900/30">
                    <PackageOpen class="w-24 h-24 text-slate-200 dark:text-slate-700 mb-8 animate-bounce" />
                    <p class="text-[10px] font-black text-slate-300 dark:text-slate-600 uppercase tracking-[0.5em]">
                      Glissez des briques depuis la banque</p>
                  </div>
                </div>

                <button @click="publishQuestionnaire" v-if="assembly.selectedQuestionIds.length > 0"
                  class="mt-12 w-full py-8 bg-amani-primary text-white rounded-xl font-black text-xs uppercase tracking-[0.5em] shadow-3xl shadow-amani-primary/30 hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-6 font-poppins relative z-10 overflow-hidden">
                  <Check class="w-7 h-7" /> Enregistrer le Questionnaire
                </button>
              </div>
            </div>

            <div class="lg:col-span-4 space-y-8">
              <div class="relative group">
                <Search
                  class="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-amani-primary/40 group-focus-within:text-amani-accent transition-colors" />
                <input v-model="searchQuery"
                  class="w-full p-6 pl-16 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl text-[11px] font-black uppercase tracking-[0.2em] outline-none focus:border-amani-primary shadow-2xl transition-all dark:text-white"
                  placeholder="Rechercher une brique..." />
              </div>
              <div class="space-y-4 overflow-y-auto max-h-[700px] pr-3 custom-scrollbar p-2">
                <div v-for="q in filteredQuestions" :key="q.id" @click="toggleQuestionInAssembly(q.id)"
                  :class="assembly.selectedQuestionIds.includes(q.id) ? 'border-amani-primary bg-amani-primary/5 dark:bg-amani-primary/20 shadow-2xl translate-x-3 scale-[1.02]' : 'border-slate-100 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 hover:border-amani-primary/30 hover:shadow-xl'"
                  class="p-6 border-2 rounded-xl cursor-pointer transition-all group relative overflow-hidden backdrop-blur-xl">
                  <div v-if="assembly.selectedQuestionIds.includes(q.id)"
                    class="absolute right-0 top-0 w-10 h-10 bg-amani-primary rounded-bl-xl flex items-center justify-center animate-in slide-in-from-top-2">
                    <Check class="w-5 h-5 text-white" />
                  </div>
                  <div class="flex items-center gap-5 text-left">
                    <div
                      :class="assembly.selectedQuestionIds.includes(q.id) ? 'bg-amani-accent scale-125 shadow-[0_0_12px_#f67043]' : 'bg-slate-200 dark:bg-slate-700'"
                      class="w-4 h-4 border-2 border-white dark:border-slate-900 rounded-full transition-all shrink-0">
                    </div>
                    <p :class="assembly.selectedQuestionIds.includes(q.id) ? 'text-amani-primary dark:text-white' : 'text-slate-500'"
                      class="text-xs font-black leading-relaxed transition-colors uppercase tracking-tight">
                      {{ q.text }}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- TAB 3: ARCHIVES & SAISIE -->
          <div v-if="activeTab === 'liste'"
            class="grid grid-cols-1 lg:grid-cols-12 gap-10 animate-in fade-in slide-up duration-700 pb-20">
            <div class="lg:col-span-4 space-y-8">
              <h4
                class="text-[11px] font-black uppercase text-slate-400 ml-6 tracking-[0.4em] flex items-center gap-4 font-poppins">
                <span class="w-2.5 h-2.5 bg-amani-accent rounded-full animate-pulse shadow-[0_0_10px_#f67043]"></span>
                Documents Archivés
              </h4>
              <div class="space-y-5 max-h-[800px] overflow-y-auto pr-3 custom-scrollbar p-2">
                <div v-for="(item, index) in publishedQuestionnaires" :key="index" @click="selectedPreview = item"
                  :class="selectedPreview?.title === item.title ? 'border-amani-primary bg-amani-primary/10 dark:bg-amani-primary/30 shadow-3xl ring-4 ring-amani-primary/5 scale-[1.02]' : 'border-slate-100 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl'"
                  class="p-8 border-2 rounded-xl cursor-pointer hover:shadow-2xl transition-all group flex items-center justify-between overflow-hidden relative">
                  <div v-if="selectedPreview?.title === item.title"
                    class="absolute left-0 top-0 bottom-0 w-2 bg-amani-primary"></div>
                  <div class="flex items-center gap-6">
                    <div
                      class="w-14 h-14 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center group-hover:bg-amani-primary group-hover:text-white transition-all shadow-inner">
                      <FileText class="w-7 h-7" />
                    </div>
                    <div class="text-left">
                      <span
                        class="text-lg font-black text-slate-900 dark:text-white uppercase tracking-tighter font-poppins">{{
                        item.title }}</span>
                      <p
                        class="text-[9px] font-black text-slate-400 mt-2 uppercase tracking-widest flex items-center gap-2">
                        <span class="w-1.5 h-1.5 bg-amani-accent rounded-full"></span>
                        {{ item.questions.length }} briques intégrées
                      </p>
                    </div>
                  </div>
                  <button @click.stop="deleteQuestionnaire(index)"
                    class="bg-rose-50 text-rose-500 p-3 rounded-xl hover:bg-rose-500 hover:text-white transition-all opacity-0 group-hover:opacity-100 shadow-xl">
                    <Trash2 class="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            <div class="lg:col-span-8">
              <div v-if="selectedPreview"
                class="bg-white dark:bg-slate-900 rounded-xl border border-white dark:border-slate-800 shadow-3xl overflow-hidden min-h-[900px] flex flex-col group/terminal font-inter animate-in zoom-in-95 duration-500">

                <div
                  class="px-12 py-8 bg-slate-50/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-100 dark:border-slate-800 flex justify-between items-center no-print sticky top-0 z-50">
                  <div class="flex items-center gap-4">
                    <div class="w-4 h-4 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_12px_#10b981]"></div>
                    <span class="text-[11px] font-black uppercase text-slate-400 tracking-[0.3em] font-poppins">Terminal
                      de Saisie Mobile • Connecté</span>
                  </div>
                  <div class="flex gap-4">
                    <button @click="printDoc"
                      class="p-5 bg-white dark:bg-slate-800 text-amani-primary dark:text-white border border-slate-100 dark:border-slate-700 rounded-xl hover:bg-amani-primary hover:text-white transition-all shadow-xl active:scale-90">
                      <Printer class="w-6 h-6" />
                    </button>
                    <button @click="selectedPreview = null"
                      class="p-5 bg-white dark:bg-slate-800 text-slate-400 border border-slate-100 dark:border-slate-700 rounded-xl hover:bg-rose-500 hover:text-white transition-all shadow-xl active:scale-90">
                      <X class="w-6 h-6" />
                    </button>
                  </div>
                </div>

                <div id="printableArea"
                  class="flex-1 p-12 lg:p-20 space-y-20 bg-white relative overflow-hidden text-slate-950">
                  <div
                    class="absolute top-0 right-0 w-96 h-96 bg-amani-primary/[0.02] rounded-full blur-3xl -mr-48 -mt-48">
                  </div>

                  <div class="text-center border-b-2 border-slate-50 pb-16 mb-16 relative z-10">
                    <div class="w-24 h-1.5 bg-amani-accent mx-auto mb-10 rounded-full"></div>
                    <h2
                      class="text-5xl font-black text-amani-primary font-poppins uppercase tracking-tighter leading-tight">
                      {{ selectedPreview.title }}</h2>
                    <div class="flex items-center justify-center gap-6 mt-10">
                      <span class="text-[10px] font-black text-slate-300 uppercase tracking-[0.5em]">© 2026 Collecte
                        Stratégique Terrain</span>
                      <span class="w-2 h-2 bg-slate-100 rounded-full"></span>
                      <span class="text-[10px] font-black text-slate-300 uppercase tracking-[0.5em]">Amani Vision
                        SIMM</span>
                    </div>
                  </div>

                  <div class="space-y-24 relative z-10">
                    <div v-for="(qid, idx) in selectedPreview.questions" :key="idx" class="space-y-8 group/question">
                      <div class="flex gap-8 items-start">
                        <span
                          class="text-3xl font-black text-slate-100 group-hover/question:text-amani-primary transition-colors leading-none pt-2 font-poppins">{{
                            (idx + 1).toString().padStart(2, '0') }}</span>
                        <label class="text-2xl font-black text-slate-800 leading-snug font-poppins">"{{
                          getQuestionObj(qid)?.text }}"</label>
                      </div>

                      <div class="pl-20">
                        <div v-if="getQuestionObj(qid)?.type === 'choice'"
                          class="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <label v-for="(opt, oIdx) in getQuestionObj(qid)?.options" :key="oIdx"
                            class="flex items-center gap-6 p-6 bg-slate-50/50 border-2 border-slate-50 rounded-xl cursor-pointer hover:bg-white hover:border-amani-primary/20 hover:shadow-2xl transition-all group/opt">
                            <input type="checkbox"
                              class="w-6 h-6 border-2 border-slate-200 rounded-xl text-amani-primary focus:ring-amani-primary transition-all accent-amani-primary" />
                            <span
                              class="text-[11px] font-black text-slate-500 uppercase tracking-[0.2em] group-hover/opt:text-amani-primary transition-colors">{{
                              opt }}</span>
                          </label>
                        </div>
                        <div v-else>
                          <textarea rows="4"
                            class="w-full p-8 bg-slate-50/50 border-2 border-slate-50 rounded-xl text-sm font-black focus:bg-white focus:border-amani-primary/20 focus:shadow-3xl transition-all outline-none resize-none placeholder:opacity-20"
                            placeholder="Saisie des observations de l'enquêté..."></textarea>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div
                    class="pt-20 border-t-2 border-slate-50 flex flex-col md:flex-row justify-between items-center gap-10 no-print relative z-10">
                    <div class="flex items-center gap-6">
                      <div class="w-16 h-16 bg-slate-100 rounded-xl flex items-center justify-center shadow-inner">
                        <MousePointerClick class="w-8 h-8 text-amani-primary" />
                      </div>
                      <div class="text-left text-[11px] uppercase tracking-[0.4em] text-slate-400 font-black">
                        Agent de collecte: <span class="text-amani-primary">ADMIN-KSH-01</span><br />
                        Date & Heure: <span class="text-amani-accent">{{ new Date().toLocaleTimeString() }}</span>
                      </div>
                    </div>
                    <button @click="openalert()"
                      class="w-full md:w-auto px-16 py-8 bg-amani-primary text-white rounded-xl font-black text-xs uppercase tracking-[0.5em] shadow-3xl shadow-amani-primary/40 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-6 group/submit overflow-hidden font-poppins relative">
                      <Check class="w-7 h-7" /> Valider la Saisie Terrain
                    </button>
                  </div>
                </div>
              </div>
            </div>


          </div>
        </div>
      </main>

    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue';
import AdminLayout from "@/components/layout/AdminLayout.vue";
import {
  Settings, X, Trash2, FileText,
  Search, Check, PackageOpen, LayoutPanelLeft,
  ClipboardList, Printer, MousePointerClick
} from 'lucide-vue-next';

const activeTab = ref('liste');
const searchQuery = ref('');
const selectedPreview = ref<any>(null);
const openalert = () => {
  alert('Données synchronisées !')
}
const tabs = [
  { id: 'architecture', label: 'Banque de Briques', icon: Settings },
  { id: 'assembler', label: 'Assemblage', icon: LayoutPanelLeft },
  { id: 'liste', label: 'Archives & Saisie', icon: ClipboardList },
];

const diagnostics = ref([
  { id: 1, product: 'SOLAIRE-X', desc: 'Hypothèse : Le coût initial bloque l\'achat.' },
  { id: 2, product: 'MOBI-TRANS', desc: 'Hypothèse : L\'attente aux arrêts est le point noir.' }
]);

const newQuestion = reactive({ text: '', type: 'choice', options: ['Oui', 'Non'], linkedProblemIds: [] as number[] });

const questionBank = ref<any[]>([
  {
    id: 101,
    text: 'Quel mode de transport utilisez-vous majoritairement pour aller au travail ?',
    type: 'choice',
    options: ['Bus Vert (Esprit de Vie)', 'Taxi privé', 'Moto-taxi', 'Marche à pied'],
    linkedProblemIds: [2]
  },
  {
    id: 102,
    text: 'Combien dépensez-vous par jour pour recharger vos appareils mobiles ?',
    type: 'choice',
    options: ['Moins de 1000 FC', '1000 - 3000 FC', 'Plus de 3000 FC'],
    linkedProblemIds: [1]
  },
  {
    id: 103,
    text: 'Décrivez votre principale crainte face à l\'installation d\'un panneau solaire.',
    type: 'text',
    options: [],
    linkedProblemIds: [1]
  }
]);

const publishedQuestionnaires = ref<any[]>([
  { title: 'Enquête Mobilité Gombe 2026', questions: [101] },
  { title: 'Diagnostic Énergie - Quartier Binza', questions: [102, 103] }
]);

const assembly = reactive({ title: '', selectedQuestionIds: [] as number[] });

const saveToBank = () => {
  if (!newQuestion.text) return;
  questionBank.value.unshift({ id: Date.now(), ...JSON.parse(JSON.stringify(newQuestion)) });
  newQuestion.text = '';
};

const toggleProblemTag = (id: number) => {
  const idx = newQuestion.linkedProblemIds.indexOf(id);
  idx > -1 ? newQuestion.linkedProblemIds.splice(idx, 1) : newQuestion.linkedProblemIds.push(id);
};

const filteredQuestions = computed(() => {
  return questionBank.value.filter(q => q.text.toLowerCase().includes(searchQuery.value.toLowerCase()));
});

const toggleQuestionInAssembly = (id: number) => {
  const idx = assembly.selectedQuestionIds.indexOf(id);
  idx > -1 ? assembly.selectedQuestionIds.splice(idx, 1) : assembly.selectedQuestionIds.push(id);
};

const deselectQuestion = (id: number) => {
  assembly.selectedQuestionIds = assembly.selectedQuestionIds.filter(qid => qid !== id);
};

const publishQuestionnaire = () => {
  if (!assembly.title || assembly.selectedQuestionIds.length === 0) return;
  publishedQuestionnaires.value.unshift({ title: assembly.title, questions: [...assembly.selectedQuestionIds] });
  assembly.title = ''; assembly.selectedQuestionIds = [];
  activeTab.value = 'liste';
};

const deleteQuestionnaire = (idx: number) => {
  if (confirm("Supprimer ?")) publishedQuestionnaires.value.splice(idx, 1);
};

const getQuestionObj = (id: number) => questionBank.value.find(q => q.id === id);
const getQuestionText = (id: number) => getQuestionObj(id)?.text || '';
const getDiagName = (id: number) => diagnostics.value.find(d => d.id === id)?.product || 'MULTI-CIBLE';
const printDoc = () => window.print();
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #3F5EB520;
  border-radius: 12px;
}

.list-enter-active,
.list-leave-active {
  transition: all 0.5s ease;
}

.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}

@media print {
  .no-print {
    display: none !important;
  }

  body * {
    visibility: hidden;
  }

  #printableArea,
  #printableArea * {
    visibility: visible;
  }

  #printableArea {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    margin: 0 !important;
    padding: 0 !important;
  }
}
</style>
