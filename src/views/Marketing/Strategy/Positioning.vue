<template>
  <AdminLayout shadow-2xl>
    <div
      class="h-screen w-full bg-slate-50 dark:bg-slate-950 flex flex-col overflow-hidden font-sans  font-bold animate-in fade-in duration-700">

      <!-- Header: Concept Lab (Modernized Height & Contrast) -->
      <header
        class="h-24  bg-white/90 dark:bg-slate-900/90 backdrop-blur-2xl border-b border-slate-200 dark:border-white/10 flex items-center justify-between px-6  shrink-0 shadow-lg">
        <div class="flex items-center gap-4 p-2">
          <div
            class="w-12 h-12 lg:w-14 lg:h-14 bg-indigo-600/10 dark:bg-indigo-500/20 rounded-xl flex items-center justify-center border border-indigo-600/30 shadow-inner">
            <LayoutGrid class="w-6 h-6 lg:w-7 lg:h-7 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div class="hidden sm:block">
            <div class="flex items-center gap-3 mb-1">
              <span
                class="px-3 py-1 bg-indigo-600/10 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-xl text-[8px] font-black uppercase  border border-indigo-600/20 dark:border-indigo-400/20 tracking-[0.2em]">Strategy
                Lab 01</span>
              <span class="text-[9px] text-slate-500 dark:text-slate-400 font-black uppercase tracking-widest ">Analyse
                Multidimensionnelle</span>
            </div>
            <h1
              class="text-2xl lg:text-4xl font-black uppercase tracking-tighter  leading-none text-slate-900 dark:text-white">
              Positioning <span class="text-indigo-600 dark:text-indigo-400">Lab</span>
            </h1>
          </div>
        </div>

        <nav class="flex gap-2 items-center">
          <router-link to="/Ciblage"
            class="px-4 py-3 lg:px-6 lg:py-4 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-xl text-[9px] uppercase font-black  transition-all flex items-center gap-2 lg:gap-3 border border-slate-200 dark:border-white/5 shadow-inner group">
            <ArrowLeft class="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> <span
              class="hidden md:inline">Ciblage Opérationnel</span>
          </router-link>
          <button @click="addPotentialTarget"
            class="px-4 py-3 lg:px-8 lg:py-4 bg-slate-900 dark:bg-indigo-600 text-white rounded-xl text-[10px] uppercase font-black  transition-all flex items-center gap-2 lg:gap-4 shadow-xl hover:scale-105 active:scale-95 border border-white/10">
            <PlusCircle class="w-4 h-4 lg:w-5 lg:h-5" /> <span class="hidden sm:inline">Importer une Cible</span>
          </button>
        </nav>
      </header>

      <div class="flex-1 flex flex-col xl:flex-row overflow-hidden">

        <!-- Sidebar: Laboratory Controls (Responsive Width & Padding) -->
        <aside
          class="w-full xl:w-[400px] 2xl:w-[450px] bg-white/70 dark:bg-slate-900/60 backdrop-blur-3xl border-b xl:border-b-0 xl:border-r border-slate-200 dark:border-white/5 p-2 lg:p-4 lg:pt-8 overflow-y-auto custom-scrollbar relative z-20 shrink-0 h-1/3 xl:h-full">
          <div class="absolute inset-0 bg-gradient-to-b from-indigo-600/5 to-transparent pointer-events-none"></div>

          <div class="relative z-10 space-y-4">

            <!-- Axis Configuration -->
            <section class="space-y-4">
              <div class="flex items-center gap-3 border-b border-slate-100 dark:border-white/5 pb-4">
                <div
                  class="w-8 h-8 bg-slate-900 dark:bg-indigo-600/20 rounded-xl flex items-center justify-center shadow-lg border border-white/10">
                  <Settings2 class="w-4 h-4 text-white dark:text-indigo-400" />
                </div>
                <h3 class="text-xs font-black uppercase text-slate-900 dark:text-white tracking-widest ">
                  Paramétrage des Axes</h3>
              </div>

              <div class="space-y-4">
                <div
                  class="bg-white/50 dark:bg-slate-800/30 p-4 rounded-xl border border-slate-100 dark:border-white/5 shadow-inner space-y-4">
                  <label
                    class="text-[9px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest ml-1  leading-none">Axe
                    Vertical (Ordinateur)</label>
                  <div class="flex gap-3">
                    <input v-model="yLabelTop"
                      class="flex-1 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 p-2 rounded-xl text-[10px] font-black uppercase  focus:ring-2 focus:ring-indigo-500 text-slate-800 dark:text-white placeholder:text-slate-300 dark:placeholder:text-slate-700 transition-all shadow-sm"
                      placeholder="Top" />
                    <input v-model="yLabelBottom"
                      class="flex-1 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 p-2 rounded-xl text-[10px] font-black uppercase  focus:ring-2 focus:ring-indigo-500 text-slate-800 dark:text-white placeholder:text-slate-300 dark:placeholder:text-slate-700 transition-all shadow-sm"
                      placeholder="Bottom" />
                  </div>
                </div>

                <div
                  class="bg-white/50 dark:bg-slate-800/30 p-4 rounded-xl border border-slate-100 dark:border-white/5 shadow-inner space-y-4">
                  <label
                    class="text-[9px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest ml-1  leading-none">Axe
                    Horizontal (Abscisse)</label>
                  <div class="flex gap-3">
                    <input v-model="xLabelLeft"
                      class="flex-1 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 p-2 rounded-xl text-[10px] font-black uppercase  focus:ring-2 focus:ring-indigo-500 text-slate-800 dark:text-white placeholder:text-slate-300 dark:placeholder:text-slate-700 transition-all shadow-sm"
                      placeholder="Left" />
                    <input v-model="xLabelRight"
                      class="flex-1 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-white/10 p-2 rounded-xl text-[10px] font-black uppercase  focus:ring-2 focus:ring-indigo-500 text-slate-800 dark:text-white placeholder:text-slate-300 dark:placeholder:text-slate-700 transition-all shadow-sm"
                      placeholder="Right" />
                  </div>
                </div>
              </div>
            </section>

            <!-- Segment Registry -->
            <section class="space-y-6">
              <div class="flex items-center justify-between border-b border-slate-100 dark:border-white/5 pb-4 px-1">
                <div class="flex items-center gap-3">
                  <div
                    class="w-8 h-8 bg-slate-900 dark:bg-indigo-600/20 rounded-xl flex items-center justify-center shadow-lg border border-white/10">
                    <Users class="w-4 h-4 text-white dark:text-indigo-400" />
                  </div>
                  <h3 class="text-xs font-black uppercase text-slate-900 dark:text-white tracking-widest ">
                    Segments en Lab</h3>
                </div>
                <span
                  class="text-[10px] font-black text-indigo-600 dark:text-indigo-400 bg-indigo-600/10 dark:bg-indigo-500/20 px-3 py-1 rounded-xl  tabular-nums border border-indigo-600/20 dark:border-indigo-400/20">{{
                    segments.length }}</span>
              </div>

              <div class="space-y-4">
                <div v-for="(seg, index) in segments" :key="seg.id"
                  class="bg-white/80 dark:bg-slate-800/40 p-5 lg:p-6 rounded-xl border border-slate-200 dark:border-white/5 shadow-sm group/item transition-all hover:bg-white dark:hover:bg-slate-800 focus-within:ring-2 focus-within:ring-indigo-500">
                  <div class="flex justify-between items-center mb-6">
                    <div class="flex items-center gap-4 flex-1">
                      <div
                        class="w-9 h-9 lg:w-10 lg:h-10 bg-slate-900 dark:bg-indigo-600 rounded-xl flex items-center justify-center text-white text-[10px] font-black  shadow-inner shrink-0 border border-white/10">
                        {{ seg.name.substring(0, 2).toUpperCase() }}
                      </div>
                      <input v-model="seg.name"
                        class="bg-transparent border-none p-0 text-xs font-black text-slate-800 dark:text-white focus:ring-0 uppercase  w-full" />
                    </div>
                    <button @click="removeSegment(index)"
                      class="w-8 h-8 flex items-center justify-center text-slate-300 dark:text-slate-600 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-xl transition-all opacity-0 group-hover/item:opacity-100">
                      <Trash2 class="w-4 h-4" />
                    </button>
                  </div>

                  <div class="grid grid-cols-2 gap-6">
                    <div class="space-y-3">
                      <div class="flex justify-between items-center px-1">
                        <span
                          class="text-[8px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest  leading-none">Axe
                          X</span>
                        <span class="text-[9px] font-black text-indigo-600 dark:text-indigo-400 tabular-nums ">{{
                          seg.x }}</span>
                      </div>
                      <input type="range" v-model.number="seg.x" min="-100" max="100"
                        class="w-full h-1 bg-slate-100 dark:bg-slate-700/50 rounded-full appearance-none accent-slate-900 dark:accent-indigo-500 cursor-pointer" />
                    </div>
                    <div class="space-y-3">
                      <div class="flex justify-between items-center px-1">
                        <span
                          class="text-[8px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest  leading-none">Axe
                          Y</span>
                        <span class="text-[9px] font-black text-indigo-600 dark:text-indigo-400 tabular-nums ">{{
                          seg.y }}</span>
                      </div>
                      <input type="range" v-model.number="seg.y" min="-100" max="100"
                        class="w-full h-1 bg-slate-100 dark:bg-slate-700/50 rounded-full appearance-none accent-slate-900 dark:accent-indigo-500 cursor-pointer" />
                    </div>
                  </div>
                </div>

                <button @click="addPotentialTarget" v-if="segments.length === 0"
                  class="w-full py-12 lg:py-16 border-2 border-dashed border-slate-200 dark:border-white/10 rounded-xl flex flex-col items-center justify-center text-slate-400 dark:text-slate-600 group hover:border-indigo-500/50 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all">
                  <PlusCircle class="w-10 h-10 mb-4 opacity-20 group-hover:rotate-90 transition-transform" />
                  <span class="text-[10px] font-black uppercase tracking-[0.2em] ">Initialiser les Cibles</span>
                </button>
              </div>
            </section>
          </div>
        </aside>

        <!-- Main Display: Perceptual Matrix (Fixed Responsiveness & Contrast) -->
        <main
          class="flex-1 bg-slate-100 dark:bg-slate-950 p-4 lg:p-6 2xl:p-6 flex items-center justify-center relative overflow-hidden h-2/3 xl:h-full">

          <!-- Background Visual artifacts -->
          <div
            class="absolute top-0 right-0 w-[50%] h-[50%] bg-indigo-600/[0.05] blur-[150px] rounded-full translate-x-1/4 -translate-y-1/4 pointer-events-none">
          </div>
          <div
            class="absolute bottom-0 left-0 w-[50%] h-[50%] bg-emerald-600/[0.05] blur-[150px] rounded-full -translate-x-1/4 translate-y-1/4 pointer-events-none">
          </div>

          <div
            class="relative w-full max-w-[85vh] aspect-square bg-white dark:bg-slate-900 rounded-xl border-[12px] lg:border-[24px] border-white dark:border-slate-800 shadow-[0_60px_120px_rgba(0,0,0,0.2)] overflow-hidden flex items-center justify-center group/matrix sm:scale-[0.8] md:scale-90 lg:scale-100 mt-4">

            <!-- Heatmap Gradient Over-layer -->
            <div
              class="absolute inset-0 opacity-20 dark:opacity-25 transition-opacity group-hover/matrix:opacity-30 duration-700"
              :style="heatmapStyle"></div>

            <!-- Cartesian Graph System -->
            <div class="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
              <div class="absolute h-full w-px bg-slate-200 dark:bg-white/10 shadow-sm"></div>
              <div class="absolute w-full h-px bg-slate-200 dark:bg-white/10 shadow-sm"></div>

              <!-- Quadrant Divisions (Dashed) -->
              <div class="absolute inset-[25%] border border-dashed border-slate-100 dark:border-white/5 rounded-full">
              </div>

              <!-- AXIS LABELS - FIXED POSITIONS (Better contrast in Dark Mode) -->
              <div
                class="absolute top-6 lg:top-6 font-black text-[9px] lg:text-[12px] uppercase tracking-[0.3em] lg:tracking-[0.4em] text-indigo-600 dark:text-indigo-400 bg-white/95 dark:bg-slate-800/95 px-5 py-2 lg:px-8 lg:py-3 rounded-xl shadow-xl border border-indigo-100 dark:border-indigo-900/30 ">
                {{ yLabelTop }}
              </div>
              <div
                class="absolute bottom-6 lg:bottom-12 font-black text-[9px] lg:text-[12px] uppercase tracking-[0.3em] lg:tracking-[0.4em] text-slate-400 dark:text-slate-500 bg-white/95 dark:bg-slate-800/95 px-5 py-2 lg:px-8 lg:py-3 rounded-xl shadow-xl border border-slate-100 dark:border-white/10 ">
                {{ yLabelBottom }}
              </div>
              <div
                class="absolute left-6 lg:left-12 font-black text-[9px] lg:text-[12px] uppercase tracking-[0.3em] lg:tracking-[0.4em] text-slate-400 dark:text-slate-500 bg-white/95 dark:bg-slate-800/95 px-5 py-2 lg:px-8 lg:py-3 rounded-xl shadow-xl border border-slate-100 dark:border-white/10  -rotate-90 origin-left">
                {{ xLabelLeft }}
              </div>
              <div
                class="absolute right-6 lg:right-12 font-black text-[9px] lg:text-[12px] uppercase tracking-[0.3em] lg:tracking-[0.4em] text-indigo-600 dark:text-indigo-400 bg-white/95 dark:bg-slate-800/95 px-5 py-2 lg:px-8 lg:py-3 rounded-xl shadow-xl border border-indigo-100 dark:border-indigo-900/30  rotate-90 origin-right">
                {{ xLabelRight }}
              </div>
            </div>

            <!-- Segment Nodes (Fixed Size & Contrast) -->
            <div v-for="seg in segments" :key="seg.id"
              class="absolute transition-all duration-1000 cubic-bezier(0.16, 1, 0.3, 1) z-20"
              :style="{ left: `calc(50% + ${seg.x / 2.3}%)`, bottom: `calc(50% + ${seg.y / 2.3}%)` }">
              <div class="group/node -translate-x-1/2 translate-y-1/2 flex flex-col items-center cursor-move">
                <div class="relative">
                  <!-- Pulse Effect for Active Nodes -->
                  <div class="absolute inset-0 bg-indigo-600/30 rounded-xl animate-ping scale-110"
                    style="animation-duration: 3s"></div>

                  <div
                    class="w-12 h-12 lg:w-16 lg:h-16 rounded-xl lg:rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 border-4 lg:border-8 border-white dark:border-slate-800 shadow-2xl flex items-center justify-center group-hover/node:scale-125 transition-all duration-500 relative z-20 overflow-hidden">
                    <span class="text-[10px] lg:text-xs font-black  select-none">{{ seg.name.substring(0,
                      2).toUpperCase() }}</span>
                    <div
                      class="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-transparent pointer-events-none">
                    </div>
                  </div>
                </div>

                <div
                  class="mt-4 lg:mt-6 px-4 py-3 lg:px-6 lg:py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl lg:rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] opacity-0 group-hover/node:opacity-100 transition-all duration-500 pointer-events-none translate-y-4 group-hover/node:translate-y-0 min-w-[150px] lg:min-w-[220px]">
                  <p class="text-[9px] lg:text-[10px] font-black uppercase tracking-[0.2em]  mb-1 truncate">{{
                    seg.name }}</p>
                  <div class="flex justify-between items-center">
                    <span
                      class="text-[8px] lg:text-[9px] font-black text-indigo-400 dark:text-indigo-600 uppercase ">Coordinate
                      X/Y</span>
                    <p class="text-[8px] lg:text-[9px] font-black tabular-nums">{{ seg.x }} / {{ seg.y }}</p>
                  </div>
                  <div class="mt-2 lg:mt-3 w-full h-1 bg-white/10 dark:bg-slate-100 rounded-full overflow-hidden">
                    <div class="h-full bg-indigo-500"
                      :style="{ width: ((Math.abs(seg.x) + Math.abs(seg.y)) / 2) + '%' }"></div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Empty State Matrix -->
            <div v-if="segments.length === 0" class="flex flex-col items-center justify-center opacity-10 space-y-10">
              <Boxes class="w-32 h-32 lg:w-56 lg:h-56 text-slate-400" />
              <p class="text-xl lg:text-3xl font-black uppercase  tracking-[0.5em] text-slate-400">Prêt au Lab</p>
            </div>

          </div>
        </main>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { LayoutGrid, PlusCircle, Users, Trash2, Settings2, ArrowLeft, Boxes } from 'lucide-vue-next';
import AdminLayout from "@/components/layout/AdminLayout.vue";

// 1. AXIS STATE
const xLabelLeft = ref('Risque Stratégique Bas');
const xLabelRight = ref('Risque Stratégique Élevé');
const yLabelBottom = ref('Attractivité Démog. Basse');
const yLabelTop = ref('Attractivité Démog. Haute');

// 2. SEGMENT STATE (STP HUB)
const segments = ref([
  { id: 1, name: 'Jeunes Digital - Goma', x: -65, y: 80 },
  { id: 2, name: 'Cadres Senior - Kinshasa', x: 20, y: 92 },
  { id: 3, name: 'PME Katanga - Industriel', x: 45, y: -30 }
]);

// 3. CRUD LOGIC
const addPotentialTarget = () => {
  const newId = Date.now();
  segments.value.push({
    id: newId,
    name: 'Nouveau Segment ' + (segments.value.length + 1),
    x: 0,
    y: 0
  });
};

const removeSegment = (index: number) => {
  segments.value.splice(index, 1);
};

// 4. MATRIX VISUALS (DYNAMIC HEATMAP)
const heatmapStyle = computed(() => {
  return {
    background: `radial-gradient(circle at 100% 0%, rgba(239, 68, 68, 0.15) 0%, rgba(251, 191, 36, 0.08) 50%, rgba(16, 185, 129, 0.15) 100%)`
  };
});
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 5px;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.1);
  border-radius: 10px;
}

.dark .custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.05);
}

input[type=range]::-webkit-slider-thumb {
  -webkit-appearance: none;
  height: 14px;
  width: 14px;
  border-radius: 50%;
  background: #3F5EB5;
  border: 3px solid white;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
  cursor: pointer;
  transition: all 0.2s ease;
}

.dark input[type=range]::-webkit-slider-thumb {
  background: #4f46e5;
  border-color: #1e1b4b;
}

input[type=range]:hover::-webkit-slider-thumb {
  transform: scale(1.2);
}

.animate-in {
  animation: fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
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
</style>
