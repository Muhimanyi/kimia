<template>
  <div class="space-y-10">
    <!-- 1. Dynamic Analytical Filter Manager -->
    <section class="bg-slate-50 p-4 rounded-xl border-2 border-slate-100 space-y-6">
      <div class="flex items-center justify-between">
        <div class="flex items-center space-x-3">
          <Zap class="w-6 h-6 text-indigo-600" />
          <h4 class="text-lg font-black text-slate-800 tracking-tighter uppercase">Gestionnaire de Filtres Analytiques
          </h4>
        </div>
        <button @click="showAddFilter = !showAddFilter"
          class="px-6 py-3 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-600 transition-all shadow-xl shadow-slate-100">
          + Nouveau Filtre
        </button>
      </div>

      <!-- Add Filter Form -->
      <Transition mode="out-in" enter-active-class="transition-all duration-300 ease-out"
        enter-from-class="transform -translate-y-4 opacity-0" enter-to-class="transform translate-y-0 opacity-100">
        <div v-if="showAddFilter"
          class="p-6 bg-white border-2 border-slate-200 rounded-xl grid md:grid-cols-3 gap-6 shadow-sm">
          <div class="space-y-2">
            <span class="text-[10px] font-black text-slate-400 uppercase">Label du Filtre</span>
            <input v-model="newFilter.label"
              class="w-full bg-slate-50 border-none p-4 rounded-xl text-xs font-black focus:ring-4 focus:ring-indigo-100 outline-none"
              placeholder="Ex: Revenues > 500$" />
          </div>
          <div class="space-y-2">
            <span class="text-[10px] font-black text-slate-400 uppercase">Ratio (%)</span>
            <input v-model.number="newFilter.ratio" type="number"
              class="w-full bg-slate-50 border-none p-4 rounded-xl text-xs font-black focus:ring-4 focus:ring-indigo-100 outline-none"
              placeholder="Ex: 25" />
          </div>
          <div class="flex items-end">
            <button @click="addFilter"
              class="w-full py-4 bg-indigo-600 text-white rounded-xl text-xs font-black uppercase shadow-lg shadow-indigo-100 hover:-translate-y-1 transition-all">Ajouter
              à la Matrice</button>
          </div>
        </div>
      </Transition>

      <!-- Active Filters Selector (Pills) -->
      <div class="flex flex-wrap gap-2 pt-2">
        <div v-for="f in availableFilters" :key="f.id"
          class="flex items-center space-x-2 px-4 py-2 rounded-full border-2 transition-all cursor-pointer shadow-sm group"
          :class="f.active ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-slate-100 text-slate-400 hover:border-indigo-300'"
          @click="f.active = !f.active">
          <span class="text-[10px] font-black uppercase tracking-tight">{{ f.label }} ({{ f.ratio }}%)</span>
          <button @click.stop="removeFilter(f.id)"
            class="opacity-0 group-hover:opacity-100 hover:text-rose-400 transition-opacity">
            <X class="w-3 h-3" />
          </button>
        </div>
      </div>
    </section>

    <!-- 2. Dynamic Matrix Table (Multi-Column) -->
    <div
      class="bg-white border-2 border-slate-100 rounded-xl overflow-hidden shadow-sm overflow-x-auto no-scrollbar relative">
      <table class="w-full text-left border-collapse min-w-[1200px]">
        <thead>
          <tr class="bg-slate-50 border-b-2 border-slate-100">
            <th
              class="px-8 py-8 text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] w-80 sticky left-0 bg-slate-50 z-20">
              Critère (Hiérarchie)</th>
            <th class="px-8 py-8 text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] text-right">Population
              Base</th>

            <!-- Dynamic Active Filter Columns -->
            <th v-for="filter in activeFilters" :key="filter.id"
              class="px-8 py-8 text-[10px] font-black uppercase tracking-[0.2em] text-center border-l border-slate-100 transition-all bg-indigo-50/20 text-indigo-700 min-w-[180px]">
              {{ filter.label }} ({{ filter.ratio }}%)
            </th>

            <th class="px-8 py-8 text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] text-center w-24">
              Ratio P/C</th>
            <th class="px-8 py-8 w-24 text-center">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-50">
          <tr v-for="row in visibleRows" :key="row.id" class="group hover:bg-slate-50/50 transition-all duration-300">
            <!-- Indented Criteria -->
            <td class="px-8 py-6 sticky left-0 bg-white group-hover:bg-slate-50/50 z-20 shadow-xl shadow-slate-100/50">
              <div class="flex items-center" :style="{ paddingLeft: (row.level * 24) + 'px' }">
                <!-- Toggle Expand Button -->
                <button v-if="hasChildren(row.id)" @click="toggleExpand(row)"
                  class="mr-2 p-1 hover:bg-slate-100 rounded-xl transition-colors text-slate-400">
                  <ChevronDown v-if="row.expanded" class="w-4 h-4" />
                  <ChevronRight v-else class="w-4 h-4" />
                </button>
                <div v-else class="w-6 mr-1"></div>

                <div
                  class="w-1.5 h-6 bg-indigo-500 rounded-full mr-4 opacity-20 group-hover:opacity-100 transition-opacity">
                </div>
                <div>
                  <input v-model="row.label"
                    class="bg-transparent border-none p-0 text-sm font-black text-slate-800 focus:ring-0 outline-none w-full" />
                </div>
              </div>
            </td>

            <!-- Base Population -->
            <td class="px-8 py-6 text-right">
              <input v-model.number="row.totalPop" type="number"
                class="w-28 bg-slate-50 border-none px-3 py-1.5 rounded-xl text-xs font-black text-slate-900 focus:ring-4 focus:ring-indigo-100 text-right outline-none transition-all" />
            </td>

            <!-- Dynamic Result Columns -->
            <td v-for="filter in activeFilters" :key="filter.id"
              class="px-8 py-6 text-center border-l border-slate-50 bg-indigo-50/10 group-hover:bg-indigo-50/30 transition-colors">
              <div class="text-sm font-black text-indigo-700">
                {{ formatNumber(calculateTargeted(row.totalPop, filter.ratio)) }}
              </div>
            </td>

            <!-- Ratio Relative -->
            <td class="px-8 py-6 text-center">
              <span class="text-[10px] font-black text-slate-400 bg-slate-50 px-2.5 py-1 rounded-full">{{ getRatio(row)
                }}%</span>
            </td>

            <!-- Row Actions -->
            <td class="px-8 py-6 text-center">
              <div class="flex items-center justify-center space-x-2">
                <button @click="addChild(row)"
                  class="p-2.5 bg-slate-50 text-slate-300 hover:bg-indigo-600 hover:text-white rounded-xl transition-all scale-90 group-hover:scale-100">
                  <Plus class="w-4 h-4" />
                </button>
                <button @click="removeRow(row.id)" v-if="row.level > 0"
                  class="p-2.5 bg-slate-50 text-slate-200 hover:bg-rose-500 hover:text-white rounded-xl transition-all scale-90 group-hover:scale-100">
                  <Trash2 class="w-4 h-4" />
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Final Dashboard Footer -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
      <div v-for="cf in activeFilters" :key="cf.id + 'card'"
        class="p-6 bg-white border-2 border-indigo-100 rounded-xl space-y-4 shadow-sm hover:shadow-2xl hover:border-indigo-500 transition-all group overflow-hidden relative">
        <div class="relative z-10 flex flex-col space-y-1">
          <h5 class="text-[10px] font-black text-indigo-400 uppercase tracking-widest">{{ cf.label }} Final</h5>
          <div class="text-4xl font-black text-slate-900 tracking-tighter">
            {{ formatNumber(calculateTargeted(lastEntity.totalPop, cf.ratio)) }}
          </div>
          <p class="text-[9px] text-slate-400 font-medium ">Sur : {{ lastEntity.label }}</p>
        </div>
        <Activity
          class="absolute -right-4 -bottom-4 w-20 h-20 text-indigo-50 opacity-30 group-hover:rotate-12 transition-all duration-1000" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive } from 'vue';
import {
  Plus, X, Trash2, Activity,
  ChevronRight, ChevronDown
} from 'lucide-vue-next';

interface AnalyticalFilter {
  id: string;
  label: string;
  ratio: number;
  active: boolean;
}

interface InvariableRow {
  id: string;
  label: string;
  totalPop: number;
  level: number;
  parentId?: string;
  expanded?: boolean;
}

// ================= Dynamic Filters State =================
const showAddFilter = ref(false);
const newFilter = reactive({ label: '', ratio: 0 });

const availableFilters = ref<AnalyticalFilter[]>([
  { id: '1', label: 'Enfants 0-5 ans', ratio: 30, active: true },
  { id: '2', label: 'Femmes Actives 18-35 ans', ratio: 25, active: true },
  { id: '3', label: 'Revenus Urbains > 300$', ratio: 15, active: false },
]);

const activeFilters = computed(() => availableFilters.value.filter(f => f.active));

const addFilter = () => {
  if (!newFilter.label) return;
  availableFilters.value.push({
    id: Date.now().toString(),
    label: newFilter.label,
    ratio: newFilter.ratio || 10,
    active: true
  });
  newFilter.label = '';
  newFilter.ratio = 0;
  showAddFilter.value = false;
};

const removeFilter = (id: string) => {
  availableFilters.value = availableFilters.value.filter(f => f.id !== id);
};

// ================= Hierarchy State =================
const flatHierarchy = ref<InvariableRow[]>([
  { id: 'h1', label: 'RDC (République)', totalPop: 100000000, level: 0, expanded: true },
  { id: 'h2', label: 'Province : Nord-Kivu', totalPop: 10000000, level: 1, parentId: 'h1', expanded: true },
  { id: 'h3', label: 'Ville : Goma', totalPop: 3000000, level: 2, parentId: 'h2', expanded: true },
  { id: 'h4', label: 'Quartier : Katoyi', totalPop: 300000, level: 3, parentId: 'h3', expanded: true },
]);

// Helper to check if a row has children
const hasChildren = (id: string) => flatHierarchy.value.some(r => r.parentId === id);

// Toggle expanded state
const toggleExpand = (row: InvariableRow) => {
  row.expanded = !row.expanded;
};

// Filter rows based on parent expansion state
const visibleRows = computed(() => {
  return flatHierarchy.value.filter(row => {
    if (row.level === 0) return true;

    // Check if all levels above are expanded
    let currentParentId = row.parentId;
    while (currentParentId) {
      const parent = flatHierarchy.value.find(r => r.id === currentParentId);
      if (!parent || !parent.expanded) return false;
      currentParentId = parent.parentId;
    }
    return true;
  });
});

const lastEntity = computed(() => flatHierarchy.value[flatHierarchy.value.length - 1]);

// ================= Calculations =================
const calculateTargeted = (pop: number, ratio: number) => {
  return Math.floor(pop * (ratio / 100));
};

const getRatio = (row: InvariableRow) => {
  if (row.level === 0) return 100;
  const parent = flatHierarchy.value.find(r => r.id === row.parentId);
  if (!parent) return 100;
  return ((row.totalPop / (parent.totalPop || 1)) * 100).toFixed(1);
};

const formatNumber = (num: number) => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(0) + 'k';
  return num.toLocaleString();
};

// ================= UI Interactivity =================
const addChild = (parent: InvariableRow) => {
  // Ensure parent is expanded when adding a child
  parent.expanded = true;

  const newRow: InvariableRow = {
    id: 'h' + Date.now().toString(),
    label: 'Nouvelle Sous-Entité...',
    totalPop: Math.floor(parent.totalPop * 0.4),
    level: parent.level + 1,
    parentId: parent.id,
    expanded: true
  };
  const parentIdx = flatHierarchy.value.findIndex(r => r.id === parent.id);
  flatHierarchy.value.splice(parentIdx + 1, 0, newRow);
};

const removeRow = (id: string) => {
  flatHierarchy.value = flatHierarchy.value.filter(r => r.id !== id);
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
</style>
