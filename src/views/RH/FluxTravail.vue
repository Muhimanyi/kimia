<template>
  <div class="min-h-screen bg-slate-50 dark:bg-slate-950 p-6">

    <div class="max-w-7xl mx-auto">
      <h2 class="text-3xl font-black uppercase  mb-8">Cartographie des Flux Régulés</h2>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">

        <div class="lg:col-span-5 space-y-6">
          <div
            class="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800">

            <div class="flex gap-2 mb-6">
              <button v-for="t in ['Opérationnel', 'Contrôle', 'Fonctionnel']" :key="t" @click="flowForm.type = t"
                :class="flowForm.type === t ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'"
                class="flex-1 py-2 rounded-xl text-[9px] font-black uppercase tracking-tighter transition-all">
                {{ t }}
              </button>
            </div>

            <div v-if="flowForm.type === 'Opérationnel'" class="space-y-4 animate-in fade-in duration-300">
              <div class="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-100">
                <label class="text-[9px] font-black text-emerald-600 uppercase">Catégorie de Flux</label>
                <select v-model="flowForm.category" class="w-full bg-transparent font-bold text-xs outline-none mt-1">
                  <option>Matériel (Production)</option>
                  <option>Stocks (Matières premières)</option>
                  <option>Flux Financier (Argent)</option>
                  <option>Information pure</option>
                </select>
              </div>

              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="text-[8px] font-black text-slate-400 uppercase">Poste/Unité Départ</label>
                  <select v-model="flowForm.from"
                    class="w-full p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs outline-none">
                    <option v-for="p in allEntities" :key="p.id">{{ p.label }}</option>
                  </select>
                </div>
                <div>
                  <label class="text-[8px] font-black text-slate-400 uppercase">Poste/Unité Arrivée</label>
                  <select v-model="flowForm.to"
                    class="w-full p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs outline-none">
                    <option v-for="p in allEntities" :key="p.id">{{ p.label }}</option>
                  </select>
                </div>
              </div>
            </div>

            <div v-if="flowForm.type === 'Contrôle'" class="space-y-4 animate-in fade-in duration-300">
              <div class="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl border border-indigo-100">
                <label class="text-[9px] font-black text-indigo-600 uppercase">Direction du flux</label>
                <select v-model="flowForm.direction" class="w-full bg-transparent font-bold text-xs outline-none mt-1">
                  <option value="up">Ascendant (Centre Op. ➔ Sommet)</option>
                  <option value="down">Descendant (Sommet ➔ Centre Op.)</option>
                </select>
              </div>

              <div v-if="flowForm.direction === 'down'" class="p-4 bg-white dark:bg-slate-800 rounded-xl shadow-inner">
                <label class="text-[8px] font-black text-slate-400 uppercase">Pouvoir de décision</label>
                <div class="flex flex-wrap gap-2 mt-2">
                  <span v-for="action in ['Approuver', 'Rejeter', 'Recaler', 'Transférer']" :key="action"
                    @click="toggleAction(action)"
                    :class="flowForm.actions.includes(action) ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-700'"
                    class="px-3 py-1 rounded-xl text-[9px] font-black cursor-pointer uppercase">
                    {{ action }}
                  </span>
                </div>
              </div>
            </div>

            <div v-if="flowForm.type === 'Fonctionnel'" class="space-y-4">
              <div class="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl border border-purple-100">
                <p class="text-[9px] font-black text-purple-600 uppercase">Lien Technostructure/Support ➔ Opérationnel
                </p>
                <input v-model="flowForm.docName" placeholder="Nom du document/procédure à produire"
                  class="w-full bg-transparent text-xs font-bold mt-2 outline-none border-b border-purple-200">
              </div>
              <select v-model="flowForm.receiver"
                class="w-full p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs outline-none">
                <option disabled value="">Poste Réceptionniste du document</option>
                <option v-for="p in allEntities" :key="p.id">{{ p.label }}</option>
              </select>
            </div>

            <button @click="saveFlow"
              class="w-full mt-8 py-4 bg-slate-900 text-white dark:bg-white dark:text-slate-900 rounded-xl font-black uppercase text-[10px] tracking-widest shadow-xl">
              Insérer l'étape du flux
            </button>
          </div>
        </div>

        <div class="lg:col-span-7 space-y-4">
          <div v-for="f in flows" :key="f.id"
            class="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-6 group">

            <div :class="getFlowColor(f.type)"
              class="w-14 h-14 rounded-xl flex items-center justify-center text-white font-black shadow-lg">
              <span v-if="f.type === 'Opérationnel'">📦</span>
              <span v-if="f.type === 'Contrôle'">⚖️</span>
              <span v-if="f.type === 'Fonctionnel'">📄</span>
            </div>

            <div class="flex-1">
              <div class="flex justify-between">
                <span class="text-[8px] font-black uppercase tracking-widest text-slate-400">{{ f.type }} // {{
                  f.category || f.direction }}</span>
                <span class="text-[10px] font-mono font-bold text-indigo-500">ID-{{ f.id.toString().slice(-4) }}</span>
              </div>

              <div class="flex items-center gap-4 mt-1">
                <span class="text-sm font-black uppercase ">{{ f.from || 'Sommet' }}</span>
                <span class="text-slate-300">➔</span>
                <span class="text-sm font-black uppercase  text-indigo-600">{{ f.to || f.receiver }}</span>
              </div>

              <div v-if="f.actions && f.actions.length" class="flex gap-1 mt-2">
                <span v-for="a in f.actions" :key="a"
                  class="text-[7px] font-black bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded uppercase">{{ a
                  }}</span>
              </div>
            </div>

            <button @click="deleteFlow(f.id)"
              class="opacity-0 group-hover:opacity-100 transition-opacity p-2 text-rose-500 font-bold text-xl">×</button>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';

const allEntities = ref([
  { id: 1, label: 'Atelier A' },
  { id: 2, label: 'Service Achat' },
  { id: 3, label: 'Directeur Général' },
  { id: 4, label: 'Contrôleur de Gestion' }
]);

const flows = ref([
  { id: 101, type: 'Opérationnel', category: 'Matériel', from: 'Atelier A', to: 'Entrepôt B', actions: [] },
  { id: 102, type: 'Contrôle', direction: 'down', from: 'Directeur', to: 'Atelier A', actions: ['Approuver', 'Recaler'] }
]);

const flowForm = reactive({
  type: 'Opérationnel',
  category: 'Matériel (Production)',
  from: '',
  to: '',
  direction: 'up',
  actions: [],
  docName: '',
  receiver: ''
});

const toggleAction = (action) => {
  const idx = flowForm.actions.indexOf(action);
  idx === -1 ? flowForm.actions.push(action) : flowForm.actions.splice(idx, 1);
};

const saveFlow = () => {
  flows.value.push({ ...flowForm, id: Date.now() });
  // Reset partiel
};

const getFlowColor = (type) => {
  if (type === 'Opérationnel') return 'bg-emerald-500';
  if (type === 'Contrôle') return 'bg-indigo-500';
  return 'bg-purple-500';
};

const deleteFlow = (id) => flows.value = flows.value.filter(f => f.id !== id);
</script>
