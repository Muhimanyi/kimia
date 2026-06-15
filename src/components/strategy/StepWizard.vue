<template>
   <div class="space-y-4 animate-in fade-in duration-700">

      <!-- Header: Operational Intelligence -->
      <header
         class="bg-slate-900 rounded-xl p-5 text-white shadow-[0_20px_50px_rgba(0,0,0,0.2)] relative overflow-hidden">
         <div class="absolute inset-0 bg-gradient-to-br from-indigo-600/20 to-transparent pointer-events-none"></div>
         <div class="relative z-10 flex flex-col lg:flex-row justify-between items-center gap-5">
            <div class="space-y-2 text-center lg:text-left">
               <div class="flex items-center justify-center lg:justify-start gap-4 mb-2">
                  <div
                     class="w-10 h-10 bg-indigo-600/30 rounded-xl flex items-center justify-center border border-indigo-500/30">
                     <Layers class="w-6 h-6 text-indigo-400 dark:text-indigo-300" />
                  </div>
                  <h1 class="text-4xl font-black tracking-tighter  uppercase leading-none">Moteur de <span
                        class="text-indigo-500 dark:text-indigo-400">Segmentation</span></h1>
               </div>
               <p class="text-white/40 text-[9px] font-black uppercase tracking-[0.4em] ml-1">
                  Arborescence Tactique & Analyse de Pénétration
               </p>
            </div>

            <div class="flex items-center gap-6 bg-white/5 backdrop-blur-xl p-6 rounded-xl border border-white/10">
               <div class="text-center">
                  <p class="text-[8px] font-black text-white/30 uppercase mb-2 tracking-widest">Volume Cible Final</p>
                  <p class="text-5xl font-black text-white  tracking-tighter tabular-nums">{{
                     formatNumber(finalTargetVolume) }}</p>
               </div>
               <div class="w-px h-16 bg-white/10"></div>
               <div class="text-center">
                  <p class="text-[8px] font-black text-white/30 uppercase mb-2 tracking-widest">Pénétration du Marché
                  </p>
                  <p class="text-5xl font-black text-indigo-400  tracking-tighter tabular-nums">{{ marketShare }}%
                  </p>
               </div>
            </div>
         </div>
         <div class="absolute -right-20 -top-6 w-80 h-80 bg-indigo-600/10 rounded-full blur-[120px]"></div>
      </header>

      <!-- Main Engine: Column Flow -->
      <main class="flex gap-6 overflow-x-auto pb-10 custom-scrollbar items-start scroll-smooth">

         <section v-for="(step, stepIndex) in steps" :key="step.id"
            v-show="stepIndex === 0 || selections[stepIndex - 1]"
            class="bg-white/70 dark:bg-slate-900/40 backdrop-blur-md border border-slate-200 dark:border-white/5 rounded-xl p-6 space-y-6 min-w-[340px] max-w-[340px] flex-shrink-0 animate-in slide-in-from-left-8 duration-500 shadow-xl relative group/col">

            <div
               class="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent opacity-0 group-hover/col:opacity-100 transition-opacity">
            </div>

            <div class="flex items-center justify-between border-b border-slate-100 dark:border-white/5 pb-5">
               <div class="flex-1 flex items-center gap-3">
                  <div
                     class="w-8 h-8 bg-indigo-600/10 dark:bg-indigo-500/10 rounded-xl flex items-center justify-center border border-indigo-600/20 dark:border-indigo-400/20">
                     <component :is="step.icon || Layers" class="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <input v-model="step.title"
                     class="text-[10px] font-black uppercase tracking-widest text-slate-900 dark:text-white bg-transparent border-none p-0 focus:ring-0 w-full "
                     placeholder="Nom de l'axe stratégique" />
               </div>
               <button v-if="stepIndex > 0" @click="removeStep(stepIndex)"
                  class="p-2 text-slate-400 dark:text-slate-600 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all opacity-0 group-hover/col:opacity-100">
                  <Trash2 class="w-4 h-4" />
               </button>
            </div>

            <div class="flex flex-col items-center gap-1">
               <p class="text-[8px] font-black text-slate-400 uppercase tracking-[0.2em]">Flux Entrant</p>
               <div
                  class="px-6 py-2 bg-slate-100 dark:bg-slate-800/50 rounded-full text-sm font-black  text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-white/5 tabular-nums">
                  {{ formatNumber(getIncomingVolume(stepIndex)) }}
               </div>
            </div>

            <div class="space-y-4 overflow-y-auto max-h-[500px] pr-2 custom-scrollbar-dark">
               <div v-for="(item, itemIndex) in step.items" :key="item.id" @click="selectItem(stepIndex, item)"
                  :class="selections[stepIndex]?.id === item.id
                     ? 'bg-slate-900 dark:bg-indigo-600 text-white shadow-2xl scale-[1.02] border-indigo-400'
                     : 'bg-white dark:bg-white/[0.02] text-slate-700 dark:text-slate-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/10 border-slate-100 dark:border-white/5'"
                  class="w-full p-5 rounded-xl transition-all cursor-pointer border relative overflow-hidden group/item">

                  <div v-if="selections[stepIndex]?.id === item.id"
                     class="absolute top-0 right-0 w-24 h-24 bg-white/10 blur-2xl -mr-12 -mt-12"></div>

                  <div class="flex justify-between items-start mb-3 relative z-10">
                     <input v-model="item.name" @click.stop
                        :class="selections[stepIndex]?.id === item.id ? 'text-white placeholder-indigo-200' : 'text-slate-900 dark:text-white'"
                        class="text-[11px] font-black bg-transparent border-none p-0 focus:ring-0 w-[80%] uppercase " />
                     <button @click.stop="removeItem(stepIndex, itemIndex)"
                        class="opacity-0 group-hover/item:opacity-100 text-slate-400 hover:text-red-500 transition-opacity">
                        <X class="w-4 h-4" />
                     </button>
                  </div>

                  <div class="flex items-end gap-2 mb-4 relative z-10" @click.stop>
                     <input type="number" :value="Math.round(getIncomingVolume(stepIndex) * item.ratio)"
                        @input="(e) => updateItemVolume(stepIndex, itemIndex, Number((e.target as HTMLInputElement).value))"
                        :class="selections[stepIndex]?.id === item.id ? 'text-white' : 'text-indigo-600 dark:text-indigo-400'"
                        class="text-2xl font-black bg-transparent border-none p-0 w-32 focus:ring-0 tracking-tighter tabular-nums leading-none" />
                     <span class="text-[8px] font-black uppercase opacity-60 mb-1"
                        :class="selections[stepIndex]?.id === item.id ? 'text-white' : 'text-slate-500 dark:text-slate-400'">Hab.</span>
                  </div>

                  <div class="space-y-1 relative z-10">
                     <div class="h-1.5 rounded-full overflow-hidden"
                        :class="selections[stepIndex]?.id === item.id ? 'bg-white/20' : 'bg-slate-100 dark:bg-slate-800'">
                        <div class="h-full transition-all duration-700 ease-out"
                           :class="selections[stepIndex]?.id === item.id ? 'bg-white' : 'bg-indigo-600'"
                           :style="{ width: (item.ratio * 100) + '%' }"></div>
                     </div>
                     <div class="flex justify-end">
                        <span class="text-[8px] font-black uppercase tabular-nums"
                           :class="selections[stepIndex]?.id === item.id ? 'text-white/80' : 'text-slate-500 dark:text-slate-400'">
                           {{ (item.ratio * 100).toFixed(1) }}% du flux
                        </span>
                     </div>
                  </div>

                  <!-- Quick Action: Target Pin -->
                  <button @click.stop="togglePotentialTarget(step, item, getIncomingVolume(stepIndex) * item.ratio)"
                     :class="isPotentialTarget(item.id)
                        ? 'bg-emerald-600 text-white shadow-lg border-emerald-500'
                        : 'bg-transparent border-slate-200 dark:border-white/10 text-slate-400 hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-400'"
                     class="mt-5 w-full py-3 px-4 rounded-xl border-2 text-[8px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-3 group/btn">
                     <Target
                        :class="isPotentialTarget(item.id) ? 'animate-pulse' : 'group-hover/btn:scale-110 transition-transform'"
                        class="w-4 h-4" />
                     {{ isPotentialTarget(item.id) ? 'Capture Validée' : 'Cibler ce segment' }}
                  </button>
               </div>
            </div>

            <button @click="addItem(stepIndex)"
               class="w-full py-4 border-2 border-dashed border-slate-200 dark:border-white/10 text-slate-400 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-3 group">
               <Plus class="w-4 h-4 group-hover:rotate-90 transition-transform" /> Ajouter une variable
            </button>

            <div class="p-4 rounded-xl flex items-center gap-3 text-[8px] font-black uppercase tracking-widest"
               :class="isStepValid(stepIndex) ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600' : 'bg-red-50 dark:bg-red-900/20 text-red-600'">
               <CheckCircle2 v-if="isStepValid(stepIndex)" class="w-4 h-4" />
               <AlertCircle v-else class="w-4 h-4" />
               <span class="tabular-nums">Flux: {{ formatNumber(getIncomingVolume(stepIndex)) }}</span>
            </div>
         </section>

         <!-- Trigger: New Logic Column -->
         <button @click="addStep" v-show="steps.length === 0 || selections[steps.length - 1]"
            class="min-w-[140px] h-[700px] rounded-xl border-2 border-dashed border-slate-300 dark:border-white/10 flex flex-col items-center justify-center text-slate-400 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-white dark:hover:bg-slate-900/40 transition-all group shrink-0">
            <div
               class="w-14 h-14 bg-slate-100 dark:bg-slate-800 group-hover:bg-indigo-100 dark:group-hover:bg-indigo-900/40 rounded-xl flex items-center justify-center mb-4 transition-all shadow-sm">
               <Plus class="w-7 h-7" />
            </div>
            <span
               class="text-[9px] font-black uppercase tracking-[0.3em] text-center px-6 leading-relaxed">Injection<br>Stratégique</span>
         </button>

      </main>
   </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch } from 'vue';
import { Layers, Trash2, Plus, X, CheckCircle2, AlertCircle, Globe, Users, Activity, Target } from 'lucide-vue-next';
import { useStrategyStore } from '@/composables/useStrategyStore';

const props = defineProps<{
  modelValue?: { id: string; title: string; items: { id: string; name: string; ratio: number }[] }[]
}>()

const emit = defineEmits<{
  'update:modelValue': [{ id: string; title: string; items: { id: string; name: string; ratio: number }[] }[]]
}>()

const { addPotentialTarget, removePotentialTarget, isPotentialTarget } = useStrategyStore();

const togglePotentialTarget = (step: any, item: any, volume: number) => {
   if (isPotentialTarget(item.id)) {
      removePotentialTarget(item.id);
   } else {
      addPotentialTarget({
         id: item.id,
         name: item.name,
         category: step.title,
         volume: Math.round(volume),
         ratio: item.ratio
      });
   }
};

const BASE_POPULATION = 115000000; // Mise à jour population RDC approx

// 2. ÉTAT DU MOTEUR
const defaultSteps = [
   {
      id: 's_geo',
      title: 'Échelon Géographique',
      icon: Globe,
      items: [
         { id: 'i_rdc', name: 'RDC Entière', ratio: 1.0 },
         { id: 'i_nk', name: 'Nord-Kivu', ratio: 0.08 },
         { id: 'i_goma', name: 'Goma', ratio: 0.012 }
      ]
   },
   {
      id: 's_genre',
      title: 'Genre & Identité',
      icon: Users,
      items: [
         { id: 'i_h', name: 'Hommes', ratio: 0.505 },
         { id: 'i_f', name: 'Femmes', ratio: 0.495 }
      ]
   },
   {
      id: 's_age',
      title: 'Démographie (Âge)',
      icon: Activity,
      items: [
         { id: 'i_a1', name: '0 - 15 Ans', ratio: 0.45 },
         { id: 'i_a2', name: '15 - 35 Ans (Jeunes)', ratio: 0.35 },
         { id: 'i_a3', name: '35 - 55 Ans', ratio: 0.15 },
         { id: 'i_a4', name: '55+ Ans', ratio: 0.05 }
      ]
   }
]

// Build steps from modelValue or defaults
function buildSteps(data: ({ id: string; title: string; icon?: any; items: { id: string; name: string; ratio: number }[] })[]) {
  return data.map(s => {
    const found = defaultSteps.find(d => d.id === s.id)
    return {
      ...s,
      icon: s.icon || found?.icon || Layers,
      items: s.items.map(i => ({ ...i }))
    }
  })
}

const steps = reactive(buildSteps(props.modelValue || defaultSteps))

const selections = reactive<Record<number, any>>({});

const getIncomingVolume = (stepIndex: number): number => {
   if (stepIndex === 0) return BASE_POPULATION;
   const prevSelection = selections[stepIndex - 1];
   if (!prevSelection) return 0;
   return getIncomingVolume(stepIndex - 1) * prevSelection.ratio;
};

const getStepSum = (stepIndex: number): number => {
   const incoming = getIncomingVolume(stepIndex);
   const ratioSum = steps[stepIndex].items.reduce((acc, item) => acc + item.ratio, 0);
   return Math.round(incoming * ratioSum);
};

const isStepValid = (stepIndex: number): boolean => {
   const sum = getStepSum(stepIndex);
   const incoming = getIncomingVolume(stepIndex);
   return Math.abs(sum - incoming) <= 1;
};

const selectItem = (stepIndex: number, item: any) => {
   selections[stepIndex] = item;
   for (let i = stepIndex + 1; i < steps.length; i++) {
      selections[i] = null;
   }
};

const updateItemVolume = (stepIndex: number, itemIndex: number, newVolume: number) => {
   const incoming = getIncomingVolume(stepIndex);
   if (incoming === 0) return;
   let newRatio = newVolume / incoming;
   newRatio = Math.max(0, Math.min(1, newRatio));
   steps[stepIndex].items[itemIndex].ratio = newRatio;
};

const addStep = () => {
   steps.push({
      id: 's_' + Date.now(),
      title: 'Nouvelle Invariable',
      icon: Layers,
      items: [
         { id: 'i_' + Date.now(), name: 'Variable A', ratio: 0.5 },
         { id: 'i_' + (Date.now() + 1), name: 'Variable B', ratio: 0.5 }
      ]
   });
};

const removeStep = (index: number) => {
   steps.splice(index, 1);
   for (let i = index; i <= steps.length; i++) {
      selections[i] = null;
   }
};

const addItem = (stepIndex: number) => {
   steps[stepIndex].items.push({
      id: 'i_' + Date.now(),
      name: 'Nouveau Segment',
      ratio: 0.0
   });
};

const removeItem = (stepIndex: number, itemIndex: number) => {
   const removedItem = steps[stepIndex].items[itemIndex];
   steps[stepIndex].items.splice(itemIndex, 1);
   if (selections[stepIndex]?.id === removedItem.id) {
      selections[stepIndex] = null;
      for (let i = stepIndex + 1; i < steps.length; i++) {
         selections[i] = null;
      }
   }
};

const finalTargetVolume = computed(() => {
   let lastValidIndex = -1;
   for (let i = 0; i < steps.length; i++) {
      if (selections[i]) lastValidIndex = i;
      else break;
   }
   if (lastValidIndex === -1) return BASE_POPULATION;
   return getIncomingVolume(lastValidIndex) * selections[lastValidIndex].ratio;
});

const marketShare = computed(() => {
   return ((finalTargetVolume.value / BASE_POPULATION) * 100).toFixed(4);
});

const formatNumber = (num: number) => Math.round(num).toLocaleString('fr-FR');

watch(steps, () => {
  emit('update:modelValue', steps.map(s => ({ id: s.id, title: s.title, items: s.items.map(i => ({ id: i.id, name: i.name, ratio: i.ratio })) })))
}, { deep: true })
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
   height: 8px;
   width: 6px;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
   background: #cbd5e1;
   border-radius: 10px;
}

.custom-scrollbar-dark::-webkit-scrollbar {
   width: 4px;
}

.custom-scrollbar-dark::-webkit-scrollbar-thumb {
   background: rgba(0, 0, 0, 0.1);
   border-radius: 10px;
}

.animate-in {
   animation: fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes fadeIn {
   from {
      opacity: 0;
      transform: translateY(10px);
   }

   to {
      opacity: 1;
      transform: translateY(0);
   }
}
</style>
