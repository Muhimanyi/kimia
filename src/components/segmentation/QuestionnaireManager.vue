<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div class="flex items-center space-x-3">
        <div class="p-2 bg-amber-50 rounded-xl text-amber-600">
          <ClipboardList class="w-6 h-6" />
        </div>
        <h2 class="text-xl font-bold text-slate-800">Gestion des Questionnaires</h2>
      </div>
      <button
        class="px-4 py-2 text-sm font-bold text-white bg-amber-500 rounded-xl hover:bg-amber-600 shadow-sm transition-all flex items-center space-x-2"
        @click="addNewQuestionnaire"
      >
        <Plus class="w-4 h-4" />
        <span>Nouveau</span>
      </button>
    </div>

    <div v-if="questionnaires.length === 0" class="flex flex-col items-center justify-center p-6 bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl">
      <Search class="w-12 h-12 text-slate-300 mb-4" />
      <p class="text-slate-500 font-medium">Aucun questionnaire généré pour le moment.</p>
      <p class="text-slate-400 text-sm mt-1">Générez-en un depuis les segments ou critéres.</p>
    </div>

    <div
      v-for="(q, qidx) in questionnaires"
      :key="qidx"
      class="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden"
    >
      <div class="p-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
        <h3 class="font-bold text-slate-700 flex items-center space-x-2">
          <div class="w-2 h-2 bg-amber-400 rounded-full"></div>
          <span>{{ q.title }}</span>
        </h3>
        <button 
          class="p-1 text-slate-400 hover:text-red-500 transition-colors"
          @click="removeQuestionnaire(qidx)"
        >
          <Trash2 class="w-4 h-4" />
        </button>
      </div>

      <div class="p-6 space-y-6">
        <div v-for="(question, qid) in q.questions" :key="qid" class="p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-indigo-100 transition-colors group">
          <div class="flex justify-between items-start mb-4">
            <div class="flex space-x-3">
              <span class="flex-shrink-0 w-6 h-6 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-xs font-bold">{{ qid + 1 }}</span>
              <p class="text-sm font-semibold text-slate-800">{{ question.text }}</p>
            </div>
            <button
              class="px-2 py-1 bg-white border border-slate-200 text-indigo-600 rounded-xl text-xs font-bold hover:bg-indigo-50 transition-all flex items-center space-x-1"
              @click="addAnswerInput(qid, qidx)"
            >
              <Plus class="w-3 h-3" />
              <span>Réponse</span>
            </button>
          </div>

          <div class="grid gap-2 sm:grid-cols-2">
            <div v-for="(ans, aidx) in question.answers" :key="aidx" class="relative group/ans">
              <input
                v-model="question.answers[aidx]"
                placeholder="Option de réponse..."
                class="w-full text-xs p-2 pl-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 transition-all outline-none"
              />
              <button 
                class="absolute right-2 top-1/2 -translate-y-1/2 opacity-0 group-hover/ans:opacity-100 text-slate-300 hover:text-red-400 transition-all"
                @click="removeAnswer(qid, qidx, aidx)"
              >
                <X class="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>

        <!-- Ajouter une question -->
        <div class="flex space-x-2 pt-2">
          <div class="relative flex-1">
            <HelpCircle class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              v-model="q.newQuestion"
              placeholder="Saisissez une nouvelle question..."
              class="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-100 focus:border-amber-400 outline-none transition-all"
              @keyup.enter="addQuestion(qidx)"
            />
          </div>
          <button
            class="px-6 py-2 text-sm font-bold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 shadow-md transition-all active:scale-95"
            @click="addQuestion(qidx)"
          >
            Ajouter
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { 
  ClipboardList, 
  Plus, 
  Trash2, 
  HelpCircle, 
  Search, 
  X 
} from 'lucide-vue-next';

interface Question {
  text: string;
  answers: string[];
}

interface Questionnaire {
  title: string;
  questions: Question[];
  newQuestion: string;
}

const questionnaires = defineModel<Questionnaire[]>('questionnaires', { required: true });

const addNewQuestionnaire = () => {
  questionnaires.value.push({
    title: `Nouveau Questionnaire ${questionnaires.value.length + 1}`,
    questions: [],
    newQuestion: ''
  });
};

const addQuestion = (qidx: number) => {
  const q = questionnaires.value[qidx];
  if (!q.newQuestion?.trim()) return;
  q.questions.push({ text: q.newQuestion, answers: [''] });
  q.newQuestion = '';
};

const addAnswerInput = (qid: number, qidx: number) => {
  questionnaires.value[qidx].questions[qid].answers.push('');
};

const removeQuestionnaire = (qidx: number) => {
  questionnaires.value.splice(qidx, 1);
};

const removeAnswer = (qid: number, qidx: number, aidx: number) => {
  questionnaires.value[qidx].questions[qid].answers.splice(aidx, 1);
};
</script>


