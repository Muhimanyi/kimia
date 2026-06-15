<template>
  <div class="space-y-4">
    <div v-for="(t, tidx) in types" :key="tidx" 
      class="border border-slate-200 rounded-xl shadow-sm overflow-hidden bg-white transition-all duration-300"
      :class="t.expanded ? 'ring-1 ring-indigo-100 shadow-md' : 'hover:border-indigo-200'"
    >
      <header
        class="flex items-center justify-between px-6 py-4 cursor-pointer bg-slate-50/50 hover:bg-slate-50 transition-colors select-none"
        @click="t.expanded = !t.expanded"
      >
        <div class="flex items-center space-x-3">
          <div class="p-2 rounded-xl bg-indigo-50 text-indigo-600">
            <Building2 v-if="t.name.includes('Business')" class="w-5 h-5" />
            <Users v-else class="w-5 h-5" />
          </div>
          <h2 class="text-lg font-bold text-slate-800">{{ t.name }}</h2>
        </div>
        <ChevronDown 
          :class="['w-5 h-5 text-slate-400 transition-transform duration-300', t.expanded ? 'rotate-180' : '']"
        />
      </header>

      <Transition
        enter-active-class="transition duration-300 ease-out"
        enter-from-class="transform -translate-y-4 opacity-0 max-h-0"
        enter-to-class="transform translate-y-0 opacity-100 max-h-[2000px]"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="transform translate-y-0 opacity-100 max-h-[2000px]"
        leave-to-class="transform -translate-y-4 opacity-0 max-h-0"
      >
        <div v-if="t.expanded" class="p-4 bg-white border-t border-slate-100 space-y-4 overflow-hidden">
          <!-- Ajouter un segment -->
          <div class="flex items-center space-x-2 bg-slate-50 p-3 rounded-xl border border-slate-100 group">
            <div class="relative flex-1">
              <input
                v-model="t.newSegmentName"
                placeholder="Nouveau segment (ex: Géographique...)"
                class="w-full bg-transparent text-sm focus:outline-none pl-1"
                @keyup.enter="addSegment(t)"
              />
            </div>
            <button
              class="px-4 py-2 text-xs font-bold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 shadow-sm transition-all flex items-center space-x-2"
              @click="addSegment(t)"
            >
              <Plus class="w-4 h-4" />
              <span>Segment</span>
            </button>
          </div>

          <!-- Liste des segments -->
          <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <div
              v-for="(s, sidx) in t.segments"
              :key="sidx"
              class="border border-slate-100 rounded-xl bg-white p-2 hover:shadow-sm transition-all"
            >
              <div
                class="flex items-center justify-between p-2 rounded-xl cursor-pointer hover:bg-slate-50 group"
                @click="s.expanded = !s.expanded"
              >
                <div class="flex items-center space-x-2">
                  <div class="w-1.5 h-6 bg-indigo-500 rounded-full"></div>
                  <span class="font-bold text-slate-700">{{ s.name }}</span>
                </div>
                <div class="flex items-center space-x-2">
                   <button 
                    title="Générer questionnaire"
                    class="p-1 px-2 text-amber-600 hover:bg-amber-50 rounded-xl transition-colors text-xs flex items-center space-x-1"
                    @click.stop="$emit('generate', s)"
                  >
                    <FileQuestion class="w-4 h-4" />
                    <span class="hidden sm:inline">Questionnaire</span>
                  </button>
                  <ChevronDown 
                    :class="['w-4 h-4 text-slate-400 transition-transform duration-200', s.expanded ? 'rotate-180' : '']"
                  />
                </div>
              </div>

              <div v-if="s.expanded" class="mt-2 pl-4 space-y-2 pb-2">
                <!-- Ajouter un critère -->
                <div class="flex items-center space-x-2 px-2 py-1 bg-slate-50/50 rounded-xl border border-dashed border-slate-200">
                  <input
                    v-model="s.newCriterionName"
                    placeholder="+ Nouveau critère"
                    class="flex-1 bg-transparent text-xs focus:outline-none"
                    @keyup.enter="addCriterion(s)"
                  />
                  <button
                    class="p-1 text-emerald-600 hover:bg-emerald-50 rounded transition-colors"
                    @click="addCriterion(s)"
                  >
                    <Plus class="w-4 h-4" />
                  </button>
                </div>

                <!-- Liste des critères (Récursif) -->
                <CriterionItem 
                  :criteria="s.criteria" 
                  @generate="(item) => $emit('generate', item)"
                />
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { 
  Building2, 
  Users, 
  ChevronDown, 
  Plus, 
  FileQuestion 
} from 'lucide-vue-next';
import CriterionItem from './CriterionItem.vue';

const props = defineProps({
  types: {
    type: Array,
    required: true
  }
});

const emit = defineEmits(['generate']);

const addSegment = (t) => {
  if (!t.newSegmentName?.trim()) return;
  t.segments.push({
    name: t.newSegmentName,
    expanded: true,
    newCriterionName: '',
    criteria: []
  });
  t.newSegmentName = '';
};

const addCriterion = (segment) => {
  if (!segment.newCriterionName?.trim()) return;
  segment.criteria.push({
    name: segment.newCriterionName,
    subCriteria: [],
    expanded: true,
    showForm: false,
    newName: ''
  });
  segment.newCriterionName = '';
  segment.expanded = true;
};
</script>

<style scoped>
.max-h-0 {
  max-height: 0;
}
</style>

