<template>
  <div class="animate-in fade-in slide-in-from-bottom-4 duration-700">
    <header class="flex flex-col md:flex-row justify-between items-center md:items-end mb-10 gap-6">
      <div>
        <h2
          class="text-4xl font-black uppercase tracking-tighter text-slate-800 dark:text-white flex items-center gap-4">
          <div class="p-3 bg-amani-primary rounded-2xl shadow-xl shadow-amani-primary/20">
            <NetworkIcon class="w-8 h-8 text-white" />
          </div>
          <span class="text-amani-primary">
            Moteur de
          </span> <span class="text-amani-accent">Structure</span>
        </h2>
        <p class="text-[11px] font-black text-slate-500 uppercase tracking-[0.3em] mt-3 ml-2 flex items-center gap-2">
          <WorkflowIcon class="w-3 h-3 text-amani-primary" />
          Architecture de Mintzberg : Flux d'autorité & échelons
        </p>
      </div>

      <div
        class="flex gap-6 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl p-6 rounded-[2rem] border border-white/20 dark:border-gray-800 shadow-2xl">
        <div class="text-center px-4">
          <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Échelons</p>
          <p class="text-2xl font-black text-amani-primary tabular-nums">{{ totalNiveaux }}</p>
        </div>
        <div class="w-px h-10 bg-slate-200 dark:bg-gray-700"></div>
        <div class="text-center px-4">
          <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Postes</p>
          <p class="text-2xl font-black text-amani-accent tabular-nums">{{ totalPostes }}</p>
        </div>
      </div>
    </header>

    <!-- Structure Overview Grid -->
    <div
      class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl p-10 rounded-[3rem] border border-white/20 dark:border-gray-800 shadow-3xl relative overflow-hidden mb-12">
      <div class="absolute top-0 right-0 p-10 opacity-5 text-9xl font-black tracking-tighter select-none">MINTZBERG
      </div>

      <div class="relative z-10 grid grid-cols-12 gap-8">
        <div v-for="(zone, name) in structureData" :key="name" :class="getZoneClass(name)" @click="ouvrirZone(name)"
          class="p-8 rounded-[2rem] border-2 cursor-pointer transition-all duration-500 hover:scale-[1.03] active:scale-95 flex flex-col items-center justify-center text-center group shadow-2xl overflow-hidden relative border-white/10">

          <div
            class="absolute -right-4 -top-4 opacity-10 text-6xl font-black uppercase group-hover:scale-125 transition-transform duration-700">
            {{ name }}</div>
          <span class="text-5xl mb-6 group-hover:scale-110 transition-transform duration-500">{{ zoneIcons[name]
          }}</span>
          <h5
            class="text-xs font-black uppercase tracking-[0.3em] text-white/90 group-hover:text-white transition-colors">
            {{ name }}</h5>

          <div class="mt-6 flex gap-3">
            <span
              class="px-4 py-1.5 bg-black/20 dark:bg-white/10 backdrop-blur-md rounded-xl text-[10px] font-black uppercase tracking-widest text-white/80">
              {{ zone.niveaux.length }} Échelons
            </span>
            <span
              class="px-4 py-1.5 bg-amani-primary text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg">
              {{ countPostesInZone(zone) }} Postes
            </span>
          </div>

          <div
            class="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
            <ArrowUpRightIcon class="w-5 h-5 text-white/50" />
          </div>
        </div>
      </div>
    </div>

    <!-- Modal for Zone Configuration -->
    <Modal v-if="showModal" @close="closeModal">
      <template #body>
        <div
          class="no-scrollbar relative w-full max-w-[1100px] overflow-y-auto rounded-[3rem] bg-white dark:bg-gray-900 p-0 shadow-3xl border border-white/20 dark:border-gray-800">
          <!-- Modal Header -->
          <div
            class="p-10 border-b border-slate-100 dark:border-gray-800 flex justify-between items-center bg-slate-50/50 dark:bg-black/20 backdrop-blur-xl sticky top-0 z-20">
            <div class="flex items-center gap-8">
              <div
                class="text-6xl bg-white dark:bg-gray-800 w-24 h-24 rounded-3xl flex items-center justify-center shadow-2xl border border-slate-100 dark:border-gray-700">
                {{ zoneIcons[activeZone] }}
              </div>
              <div>
                <h3 class="text-4xl font-black uppercase tracking-tighter text-slate-800 dark:text-white">{{ activeZone
                }}</h3>
                <p
                  class="text-[11px] font-black text-amani-primary uppercase tracking-[0.2em] mt-2 flex items-center gap-2">
                  <GitBranchIcon class="w-4 h-4" /> Configuration des échelons & flux documentaires
                </p>
              </div>
            </div>
            <div class="flex gap-4">
              <button @click="ajouterNiveau"
                class="bg-amani-primary text-white px-10 py-5 rounded-2xl text-[11px] font-black uppercase tracking-widest shadow-2xl shadow-amani-primary/30 hover:bg-slate-800 transition-all active:scale-95 flex items-center gap-3">
                <PlusIcon class="w-5 h-5" /> Ajouter un Échelon
              </button>
              <button @click="showModal = false"
                class="w-16 h-16 rounded-2xl bg-rose-500/10 text-rose-500 font-black hover:bg-rose-500 hover:text-white transition-all text-2xl flex items-center justify-center active:scale-90">
                <XIcon class="w-6 h-6" />
              </button>
            </div>
          </div>

          <!-- Modal Content -->
          <div class="p-10 space-y-12 bg-slate-50/50 dark:bg-transparent">
            <div v-for="(niveau, nIdx) in structureData[activeZone].niveaux" :key="niveau.id"
              class="relative p-10 bg-white/70 dark:bg-gray-800/50 backdrop-blur-xl rounded-[2.5rem] border border-slate-200 dark:border-gray-800 shadow-2xl group/niveau">

              <div
                class="absolute -left-4 top-10 w-2 h-12 bg-amani-primary rounded-full shadow-lg shadow-amani-primary/40">
              </div>

              <div class="flex justify-between items-center mb-12">
                <div class="flex items-center gap-8">
                  <div
                    class="w-16 h-16 rounded-2xl bg-slate-900 dark:bg-black text-white flex items-center justify-center font-black text-2xl shadow-2xl ring-4 ring-white dark:ring-gray-800">
                    N{{ nIdx + 1 }}
                  </div>
                  <input v-model="niveau.label"
                    class="bg-transparent text-4xl font-black uppercase tracking-tighter outline-none focus:text-amani-primary border-b-4 border-transparent focus:border-amani-primary transition-all w-full max-w-lg text-slate-800 dark:text-white"
                    placeholder="Nom de l'échelon...">
                </div>
                <button @click="supprimerNiveau(nIdx)"
                  class="text-rose-500 text-[10px] font-black opacity-40 hover:opacity-100 tracking-[0.3em] uppercase transition-all flex items-center gap-2 hover:bg-rose-50 px-4 py-2 rounded-xl">
                  <Trash2Icon class="w-4 h-4" /> Démanteler
                </button>
              </div>

              <div class="grid grid-cols-12 gap-10">
                <!-- HR Column -->
                <div class="col-span-12 lg:col-span-4 space-y-8">
                  <div
                    class="flex justify-between items-center px-6 py-4 bg-slate-100/50 dark:bg-black/20 rounded-2xl border border-slate-200 dark:border-gray-700">
                    <h4
                      class="text-[10px] font-black uppercase text-slate-500 tracking-[0.2em] flex items-center gap-2">
                      <UsersIcon class="w-3 h-3 text-amani-primary" /> Ressources Humaines
                    </h4>
                    <button @click="ajouterPoste(niveau)"
                      class="w-8 h-8 rounded-xl bg-amani-primary text-white shadow-lg shadow-amani-primary/20 font-black hover:scale-110 active:scale-90 transition-all flex items-center justify-center">
                      <PlusIcon class="w-4 h-4" />
                    </button>
                  </div>

                  <div class="space-y-4">
                    <div v-for="(poste, pIdx) in niveau.postes" :key="poste.id"
                      class="flex items-center gap-3 group/poste">
                      <div
                        class="w-2 h-12 bg-slate-200 dark:bg-gray-700 rounded-full group-focus-within/poste:bg-amani-primary transition-colors">
                      </div>
                      <input v-model="poste.label"
                        class="flex-1 p-5 bg-slate-50 dark:bg-gray-900/50 rounded-2xl border border-transparent focus:border-amani-primary/30 text-xs font-black uppercase outline-none transition-all text-slate-800 dark:text-white shadow-sm">
                      <button @click="niveau.postes.splice(pIdx, 1)"
                        class="w-12 h-12 text-rose-400 opacity-0 group-hover/poste:opacity-100 transition-all hover:bg-rose-500 hover:text-white rounded-2xl flex items-center justify-center shadow-lg">
                        <Trash2Icon class="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>

                <!-- Units Column -->
                <div class="col-span-12 lg:col-span-8 space-y-8">
                  <div
                    class="flex justify-between items-center px-6 py-4 bg-slate-900 dark:bg-black rounded-2xl shadow-xl">
                    <h4 class="text-[10px] font-black uppercase text-white/50 tracking-[0.2em] flex items-center gap-2">
                      <LayersIcon class="w-4 h-4 text-amani-primary" /> Unités de Travail & Flux
                    </h4>
                    <button @click="ajouterUnite(niveau)"
                      class="bg-amani-primary/20 text-amani-primary border border-amani-primary/30 px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-amani-primary hover:text-white transition-all active:scale-95">
                      + CRÉER UNE UNITÉ
                    </button>
                  </div>

                  <div class="grid grid-cols-1 gap-8">
                    <div v-for="(unite, uIdx) in niveau.unites" :key="unite.id"
                      class="p-8 bg-slate-50/50 dark:bg-gray-900/50 rounded-[2rem] border border-slate-200 dark:border-gray-800 relative shadow-sm group/unite hover:shadow-xl transition-all">

                      <div class="flex justify-between items-start mb-8">
                        <div class="flex items-center gap-4 flex-1">
                          <BoxIcon class="w-6 h-6 text-amani-primary" />
                          <input v-model="unite.label"
                            class="bg-transparent text-3xl font-black uppercase tracking-tighter outline-none focus:text-amani-primary w-full text-slate-800 dark:text-white border-b-2 border-transparent focus:border-amani-primary/30"
                            placeholder="Nom de l'unité...">
                        </div>
                        <button @click="niveau.unites.splice(uIdx, 1)"
                          class="w-10 h-10 rounded-xl bg-white dark:bg-gray-800 text-rose-500 shadow-sm border border-slate-100 dark:border-gray-700 hover:bg-rose-500 hover:text-white transition-all flex items-center justify-center">
                          <Trash2Icon class="w-4 h-4" />
                        </button>
                      </div>

                      <div class="mb-10">
                        <p
                          class="text-[10px] font-black text-slate-400 uppercase mb-5 tracking-widest flex items-center gap-2">
                          <UsersIcon class="w-3 h-3 text-amani-primary" /> Composition de l'équipe :
                        </p>
                        <div class="flex flex-wrap gap-2">
                          <button v-for="p in niveau.postes" :key="p.id" @click="togglePosteDansUnite(unite, p.id)"
                            :class="unite.postesIds.includes(p.id)
                              ? 'bg-amani-primary text-white border-amani-primary shadow-xl shadow-amani-primary/20'
                              : 'bg-white dark:bg-gray-800 text-slate-400 border-slate-100 dark:border-gray-700'"
                            class="px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest border-2 transition-all active:scale-95">
                            {{ p.label }}
                          </button>
                        </div>
                      </div>

                      <div class="pt-10 border-t border-slate-200 dark:border-gray-700 space-y-8">
                        <p
                          class="text-[10px] font-black text-amani-primary uppercase tracking-[0.3em] flex items-center gap-4">
                        <div class="w-8 h-px bg-amani-primary"></div> Liens de Transmission
                        </p>

                        <div v-for="(rep, rIdx) in unite.reportings" :key="rIdx"
                          class="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white dark:bg-black/40 p-8 rounded-[2rem] border border-slate-100 dark:border-gray-800 shadow-lg relative group/rep hover:border-amani-primary/30 transition-all">

                          <div class="space-y-3">
                            <label
                              class="text-[9px] font-black text-slate-400 uppercase tracking-widest block ml-2">Unité de
                              destination (Chef)</label>
                            <div class="relative">
                              <ChefHatIcon
                                class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-amani-primary" />
                              <select v-model="rep.targetId"
                                class="w-full bg-slate-50 dark:bg-gray-900 text-[10px] font-black uppercase tracking-widest pl-12 pr-4 py-4 rounded-2xl border-none outline-none focus:ring-2 ring-amani-primary/30 text-slate-800 dark:text-white appearance-none shadow-inner">
                                <option :value="null">-- Choisir Destination --</option>
                                <optgroup v-for="(zone, zName) in structureData" :key="zName" :label="zName">
                                  <option v-for="u in getAllUnites(zName)" :key="u.id" :value="u.id">{{ u.label }} ({{
                                    zName }})</option>
                                </optgroup>
                              </select>
                            </div>
                          </div>

                          <div class="space-y-3">
                            <label
                              class="text-[9px] font-black text-slate-400 uppercase tracking-widest block ml-2">Liasse
                              Documentaire Transmise</label>
                            <div class="flex flex-wrap gap-2 min-h-[44px]">
                              <span v-for="(d, dIdx) in rep.docs" :key="dIdx"
                                class="bg-amani-primary text-white px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest flex items-center gap-2 shadow-lg shadow-amani-primary/20 border border-white/10 animate-in zoom-in-50 duration-300">
                                <FileTextIcon class="w-3 h-3" /> {{ d }}
                                <button @click="rep.docs.splice(dIdx, 1)"
                                  class="hover:text-rose-500 bg-black/20 rounded-full w-4 h-4 flex items-center justify-center">×</button>
                              </span>
                              <div class="relative flex-1 min-w-[150px]">
                                <PlusIcon
                                  class="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-amani-primary" />
                                <input @keyup.enter="addDoc($event, rep)" placeholder="Nouveau document..."
                                  class="bg-slate-100 dark:bg-gray-900/50 text-[10px] font-black uppercase tracking-widest pl-9 pr-4 py-3 rounded-xl outline-none focus:ring-2 ring-amani-primary/20 w-full border border-transparent focus:border-amani-primary/30">
                              </div>
                            </div>
                          </div>

                          <button @click="unite.reportings.splice(rIdx, 1)"
                            class="absolute -right-4 -top-4 w-10 h-10 bg-rose-500 text-white rounded-2xl opacity-0 group-hover/rep:opacity-100 transition-all shadow-xl shadow-rose-500/30 flex items-center justify-center text-sm font-black active:scale-90">
                            <XIcon class="w-5 h-5" />
                          </button>
                        </div>

                        <button @click="unite.reportings.push({ targetId: null, docs: [] })"
                          class="text-[10px] font-black text-amani-primary uppercase tracking-[0.3em] hover:translate-x-4 transition-all inline-flex items-center gap-3 bg-amani-primary/5 px-6 py-3 rounded-2xl border border-amani-primary/10 group">
                          <Link2Icon class="w-4 h-4 group-hover:rotate-45 transition-transform" />
                          Établir un nouveau lien de reporting
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </template>
    </Modal>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue';
import Modal from '@/components/profile/Modal.vue';
import {
  NetworkIcon, WorkflowIcon, GitBranchIcon, XIcon,
  PlusIcon, Trash2Icon, UsersIcon, LayersIcon,
  BoxIcon, FileTextIcon, ChefHatIcon, Link2Icon,
  ArrowUpRightIcon, GitPullRequestIcon
} from 'lucide-vue-next';

// --- CONFIGURATION ---
const showModal = ref(false);
const activeZone = ref('Ligne');
const zoneIcons = {
  Sommet: '👑',
  Technostructure: '⚙️',
  Ligne: '📊',
  Logistique: '🛠️',
  Operationnel: '🏭'
};

function closeModal() {
  showModal.value = false;
  activeZone.value = 'Ligne';
}

// --- STRUCTURE DATA SIMULÉE ---
const structureData = reactive({
  'Sommet': {
    niveaux: [{
      id: 'niv-exec',
      label: 'Direction Générale',
      postes: [{ id: 'p-ceo', label: 'Directeur Général' }],
      unites: [{ id: 'u-comex', label: 'Bureau Stratégique', postesIds: ['p-ceo'], reportings: [] }]
    }]
  },
  'Technostructure': {
    niveaux: [{
      id: 'niv-tech-1',
      label: 'Qualité & Process',
      postes: [{ id: 'p-qual-1', label: 'Expert Processus' }],
      unites: [{ id: 'u-qualite', label: 'Cellule Méthodes', postesIds: ['p-qual-1'], reportings: [{ targetId: 'u-comex', docs: ['Rapport Annuel'] }] }]
    }]
  },
  'Ligne': {
    niveaux: [
      {
        id: 'niv-l1',
        label: 'Top Management Opérationnel',
        postes: [{ id: 'p-dir-op', label: 'Directeur Opérations' }],
        unites: [{ id: 'u-ops', label: 'Pilotage Industriel', postesIds: ['p-dir-op'], reportings: [{ targetId: 'u-comex', docs: ['KPI Hebdo'] }] }]
      }
    ]
  },
  'Logistique': {
    niveaux: [{
      id: 'niv-log-1',
      label: 'Services Support',
      postes: [{ id: 'p-maint-1', label: 'Tech. Maintenance' }],
      unites: [{ id: 'u-maint', label: 'Atelier Maintenance', postesIds: ['p-maint-1'], reportings: [] }]
    }]
  },
  'Operationnel': {
    niveaux: [{
      id: 'niv-op-1',
      label: 'Lignes de Fabrication',
      postes: [{ id: 'p-op-1', label: 'Opérateur A' }, { id: 'p-op-2', label: 'Contrôleur' }],
      unites: [{ id: 'u-prod', label: 'Atelier Alpha', postesIds: ['p-op-1', 'p-op-2'], reportings: [{ targetId: 'u-ops', docs: ['Bons de Prod'] }] }]
    }]
  }
});

// --- LOGIQUE MÉTIER ---
const ouvrirZone = (z) => { activeZone.value = z; showModal.value = true; };

const ajouterNiveau = () => {
  structureData[activeZone.value].niveaux.push({
    id: 'niv-' + Date.now(),
    label: 'Nouvel Échelon',
    postes: [],
    unites: []
  });
};

const supprimerNiveau = (idx) => {
  if (confirm("Démanteler ce niveau structurel ?")) structureData[activeZone.value].niveaux.splice(idx, 1);
};

const ajouterPoste = (niv) => {
  niv.postes.push({ id: 'p-' + Math.random().toString(36).substr(2, 5), label: 'Nouveau Poste' });
};

const ajouterUnite = (niv) => {
  niv.unites.push({
    id: 'u-' + Math.random().toString(36).substr(2, 5),
    label: 'Nouvelle Unité',
    postesIds: [],
    reportings: []
  });
};

const togglePosteDansUnite = (unite, pid) => {
  const i = unite.postesIds.indexOf(pid);
  if (i === -1) {
    unite.postesIds.push(pid);
  } else {
    unite.postesIds.splice(i, 1);
  }
};

const addDoc = (e, rep) => {
  const v = e.target.value.trim();
  if (v && !rep.docs.includes(v)) { rep.docs.push(v); e.target.value = ''; }
};

const getAllUnites = (zoneName = null) => {
  const list = [];
  if (zoneName) {
    structureData[zoneName].niveaux.forEach(n => list.push(...n.unites));
  } else {
    Object.values(structureData).forEach(z => z.niveaux.forEach(n => list.push(...n.unites)));
  }
  return list;
};

// --- STYLES & ANALYTICS ---
const getZoneClass = (name) => {
  const classes = {
    'Sommet': 'col-span-12 bg-slate-900 dark:bg-black text-white border-slate-800 h-48',
    'Ligne': 'col-span-12 md:col-span-4 bg-amani-primary text-white border-amani-primary/30 h-72',
    'Technostructure': 'col-span-12 md:col-span-4 bg-slate-100 dark:bg-gray-800 text-slate-800 dark:text-white border-slate-200 dark:border-gray-700 h-72',
    'Logistique': 'col-span-12 md:col-span-4 bg-slate-100 dark:bg-gray-800 text-slate-800 dark:text-white border-slate-200 dark:border-gray-700 h-72',
    'Operationnel': 'col-span-12 bg-amani-accent text-white border-amani-accent/30 h-56'
  };
  return classes[name] || '';
};

const countPostesInZone = (zone) => zone.niveaux.reduce((acc, n) => acc + n.postes.length, 0);
const totalNiveaux = computed(() => Object.values(structureData).reduce((acc, z) => acc + z.niveaux.length, 0));
const totalPostes = computed(() => {
  let count = 0;
  Object.values(structureData).forEach(z => z.niveaux.forEach(n => count += n.postes.length));
  return count;
});
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}

.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

input::placeholder {
  opacity: 0.3;
}
</style>
