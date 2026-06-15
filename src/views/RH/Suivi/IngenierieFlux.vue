<template>
  <div class="space-y-10 animate-in slide-in-from-bottom-4 duration-700">
    <!-- Configuration Card -->
    <div
      class="bg-white/80 dark:bg-gray-950/50 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/20 dark:border-slate-800/50 relative overflow-hidden group">
      <div
        class="absolute -right-20 -top-20 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl group-hover:bg-indigo-500/10 transition-all duration-1000">
      </div>

      <h3 class="text-xs font-black uppercase mb-10 text-indigo-600 dark:text-indigo-400 flex items-center gap-3 relative z-10 tracking-[0.2em]">
        <span class="w-3 h-3 rounded-full bg-indigo-600 animate-pulse"></span>
        Ingénierie des Flux : Configuration
      </h3>

      <div class="grid grid-cols-1 md:grid-cols-4 gap-8 items-end relative z-10">
        <div class="space-y-2.5">
          <label class="text-[10px] font-black uppercase ml-4 text-slate-400 dark:text-slate-500">Type de flux</label>
          <div class="relative group/select">
            <select v-model="formFlow.type"
              class="w-full p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border-none text-xs font-black uppercase dark:text-white focus:ring-2 ring-indigo-500/20 appearance-none">
              <option>Opérationnel</option>
              <option>Contrôle</option>
              <option>Fonctionnel</option>
            </select>
            <Layers class="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 pointer-events-none" />
          </div>
        </div>

        <div class="space-y-2.5">
          <label class="text-[10px] font-black uppercase ml-4 text-slate-400 dark:text-slate-500">Étape / Document</label>
          <div class="relative group/input">
            <input type="text" v-model="formFlow.step" placeholder="Ex: Livraison"
              class="w-full p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border-none text-xs font-bold dark:text-white focus:ring-2 ring-indigo-500/20 transition-all">
            <FileText class="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-hover/input:text-indigo-500 transition-colors" />
          </div>
        </div>

        <div class="space-y-2.5 md:col-span-1">
          <label class="text-[10px] font-black uppercase ml-4 text-slate-400 dark:text-slate-500">De ➔ À</label>
          <div class="flex gap-3">
            <input type="text" v-model="formFlow.from" placeholder="Source"
              class="w-full p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border-none text-xs font-bold dark:text-white focus:ring-2 ring-indigo-500/20 transition-all">
            <div class="flex items-center text-indigo-400">
              <MoveRight class="w-5 h-5 animate-pulse" />
            </div>
            <input type="text" v-model="formFlow.to" placeholder="Cible"
              class="w-full p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border-none text-xs font-bold dark:text-white focus:ring-2 ring-indigo-500/20 transition-all">
          </div>
        </div>

        <button @click="ajouterFlux"
          class="py-5 bg-indigo-600 dark:bg-indigo-500 text-white rounded-2xl font-black uppercase text-[11px] tracking-widest hover:bg-slate-900 dark:hover:bg-indigo-400 transition-all shadow-xl shadow-indigo-200 dark:shadow-indigo-900/20 flex items-center justify-center gap-3 group/btn">
          <GitBranch class="w-4 h-4 group-hover/btn:rotate-180 transition-transform duration-500" />
          Injecter l'étape
        </button>
      </div>
    </div>

    <!-- Workflow Visualization -->
    <div class="relative group">
      <div class="flex items-center gap-3 mb-8 ml-4">
        <Info class="w-4 h-4 text-amani-primary" />
        <p class="text-[10px] font-black uppercase text-slate-400 dark:text-slate-500 tracking-widest">
          💡 Glissez-déposez les blocs pour réorganiser la chaine de valeur
        </p>
      </div>

      <div class="flex gap-8 overflow-x-auto pb-12 pt-6 no-scrollbar cursor-grab active:cursor-grabbing px-4"
        @dragover.prevent @drop="onDrop">
        
        <div v-for="(flux, index) in listeFlux" :key="flux.id" draggable="true"
          @dragstart="onDragStart($event, index)"
          class="relative flex-shrink-0 w-80 bg-white/60 dark:bg-gray-950/40 backdrop-blur-md p-8 rounded-3xl border border-white/20 dark:border-slate-800/50 shadow-sm hover:shadow-4xl hover:-translate-y-3 transition-all duration-500 group/card">
          
          <div
            class="absolute -left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-slate-900 dark:bg-amani-primary text-white rounded-2xl flex items-center justify-center text-xs font-black z-10 border-4 border-white dark:border-slate-900 shadow-xl group-hover/card:scale-110 transition-transform">
            {{ index + 1 }}
          </div>

          <div class="flex items-center gap-5 mb-8">
            <div :class="getColorByType(flux.type)"
              class="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg relative overflow-hidden group-hover/card:rotate-6 transition-transform">
              <div class="absolute inset-0 bg-white/20 animate-pulse"></div>
              <span class="relative z-10">{{ getIconByType(flux.type) }}</span>
            </div>
            <div>
              <h4 class="text-[9px] font-black uppercase text-indigo-500 dark:text-indigo-400 tracking-widest mb-1">{{ flux.type }}</h4>
              <h3 class="text-sm font-black uppercase dark:text-white leading-tight">{{ flux.step }}</h3>
            </div>
          </div>

          <div
            class="bg-slate-50/50 dark:bg-white/5 p-6 rounded-2xl border border-slate-100 dark:border-slate-800/50 space-y-4 relative overflow-hidden group/path">
            <div class="flex justify-between items-center opacity-40">
              <span class="text-[8px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em]">Source Input</span>
              <span class="text-[8px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em]">Target Output</span>
            </div>
            <div class="flex justify-between items-center text-xs font-black dark:text-white">
              <span class="bg-white dark:bg-slate-800 px-3 py-1.5 rounded-lg shadow-sm">{{ flux.from }}</span>
              <div class="relative flex-1 px-4 flex items-center justify-center">
                <div class="w-full h-px bg-indigo-200 dark:bg-indigo-900"></div>
                <MoveRight class="absolute text-indigo-500 w-4 h-4 animate-bounce-horizontal" />
              </div>
              <span class="bg-white dark:bg-slate-800 px-3 py-1.5 rounded-lg shadow-sm">{{ flux.to }}</span>
            </div>
          </div>

          <button @click="supprimerFlux(flux.id)"
            class="mt-8 w-full py-3 text-[9px] font-black uppercase text-rose-400 dark:text-rose-500 hover:text-white hover:bg-rose-500 border-2 border-dashed border-rose-200 dark:border-rose-900/50 rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 group/del">
            <Trash2 class="w-3.5 h-3.5 group-hover/del:animate-shake" />
            Retirer du flux
          </button>

          <div v-if="index < listeFlux.length - 1"
            class="absolute -right-8 top-1/2 -translate-y-1/2 text-slate-200 dark:text-slate-800 text-4xl hidden xl:block">
            <ChevronRight class="w-8 h-8 opacity-50" />
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { 
  Layers, 
  FileText, 
  MoveRight, 
  GitBranch, 
  Trash2, 
  Info, 
  ChevronRight 
} from 'lucide-vue-next';

// LOGIQUE FLUX (DRAG & DROP)
const listeFlux = ref([
  { id: 1, type: 'Opérationnel', step: 'Validation Commande', from: 'Ventes', to: 'Stocks' },
  { id: 2, type: 'Contrôle', step: 'Vérification Qualité', from: 'Stocks', to: 'Production' },
  { id: 3, type: 'Opérationnel', step: 'Assemblage Produit', from: 'Production', to: 'Emballage' }
]);

const formFlow = ref({ type: 'Opérationnel', step: '', from: '', to: '' });

// Native Drag & Drop Logic
let draggedItemIndex = null;

const onDragStart = (event, index) => {
  draggedItemIndex = index;
  event.dataTransfer.effectAllowed = 'move';
};

const onDrop = (event) => {
  // Simulé pour démo
};

const ajouterFlux = () => {
  if (!formFlow.value.step) return;
  listeFlux.value.push({ ...formFlow.value, id: Date.now() });
  formFlow.value.step = '';
};

const supprimerFlux = (id) => {
  listeFlux.value = listeFlux.value.filter(f => f.id !== id);
};

const getColorByType = (type) => {
  if (type === 'Opérationnel') return 'bg-emerald-500';
  if (type === 'Contrôle') return 'bg-indigo-600';
  return 'bg-purple-500';
};

const getIconByType = (type) => {
  const icons = { 'Opérationnel': '⚙️', 'Contrôle': '⚖️', 'Fonctionnel': '📄' };
  return icons[type] || '🌀';
};
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}

.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

@keyframes bounce-horizontal {
  0%, 100% { transform: translateX(-5px); }
  50% { transform: translateX(5px); }
}
.animate-bounce-horizontal {
  animation: bounce-horizontal 2s infinite ease-in-out;
}

@keyframes shake {
  0%, 100% { transform: rotate(0deg); }
  25% { transform: rotate(-10deg); }
  75% { transform: rotate(10deg); }
}
.animate-shake {
  animation: shake 0.3s infinite ease-in-out;
}
</style>
