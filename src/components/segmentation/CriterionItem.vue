<template>
  <div v-for="(crit, idx) in criteria" :key="idx" class="ml-2 group">
    <div class="flex items-center justify-between p-2 transition-all duration-200 rounded-xl hover:bg-slate-100/50">
      <div 
        class="flex items-center flex-1 space-x-2 cursor-pointer" 
        @click.stop="crit.expanded = !crit.expanded"
      >
        <div class="flex items-center justify-center w-5 h-5">
          <ChevronRight 
            v-if="crit.subCriteria?.length" 
            :class="['w-4 h-4 text-slate-400 transition-transform duration-200', crit.expanded ? 'rotate-90' : '']"
          />
          <div v-else class="w-1 h-1 rounded-full bg-slate-200"></div>
        </div>
        <span class="text-sm font-medium text-slate-700">{{ crit.name }}</span>
      </div>

      <div class="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button 
          title="Ajouter sous-critère"
          class="p-1 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors"
          @click.stop="crit.showForm = !crit.showForm"
        >
          <Plus class="w-4 h-4" />
        </button>
        <button 
          title="Générer questionnaire"
          class="p-1 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-xl transition-colors"
          @click.stop="$emit('generate', crit)"
        >
          <FileQuestion class="w-4 h-4" />
        </button>
      </div>
    </div>

    <!-- Formulaire ajout sous-critère -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="transform scale-95 opacity-0"
      enter-to-class="transform scale-100 opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="transform scale-100 opacity-100"
      leave-to-class="transform scale-95 opacity-0"
    >
      <div v-if="crit.showForm" class="mt-1 ml-7 flex items-center space-x-2 bg-white p-2 rounded-xl border border-slate-200 shadow-sm">
        <input
          v-model="crit.newName"
          placeholder="Nom du sous-critère..."
          class="flex-1 bg-transparent text-sm focus:outline-none"
          @keyup.enter="addSubCriterion(crit)"
        />
        <button
          class="px-3 py-1 text-xs font-semibold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 shadow-sm transition-all"
          @click.stop="addSubCriterion(crit)"
        >
          Ajouter
        </button>
      </div>
    </Transition>

    <!-- Affichage récursif des sous-critères -->
    <div
      v-if="crit.expanded && crit.subCriteria?.length"
      class="ml-5 mt-1 border-l border-slate-200"
    >
      <CriterionItem 
        :criteria="crit.subCriteria" 
        @generate="(item) => $emit('generate', item)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ChevronRight, Plus, FileQuestion } from 'lucide-vue-next';

interface Criterion {
  name: string;
  subCriteria: Criterion[];
  expanded: boolean;
  showForm: boolean;
  newName: string;
}

defineProps<{
  criteria: Criterion[]
}>();

defineEmits(['generate']);


const addSubCriterion = (crit: Criterion) => {
  if (!crit.newName?.trim()) return;
  
  if (!crit.subCriteria) crit.subCriteria = [];
  
  crit.subCriteria.push({
    name: crit.newName,
    subCriteria: [],
    expanded: true,
    showForm: false,
    newName: ''
  });
  
  crit.newName = '';
  crit.showForm = false;
  crit.expanded = true;
};
</script>

