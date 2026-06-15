<template>
  <div class="animate-in fade-in slide-in-from-bottom-4 duration-700">
    <div class="flex flex-wrap gap-4 mb-10">
      <button v-for="tab in ['Structure', 'Liaisons', 'Projets & Comités']" :key="tab" @click="activeTab = tab"
        :class="activeTab === tab 
          ? 'bg-amani-primary text-white shadow-xl shadow-amani-primary/20 scale-105' 
          : 'bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl text-slate-500 hover:text-slate-800 dark:hover:text-white border border-white/20 dark:border-gray-800'"
        class="px-8 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 active:scale-95">
        {{ tab }}
      </button>
    </div>

    <div v-if="activeTab === 'Structure'" class="space-y-10">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <!-- Form Section -->
        <div class="lg:col-span-5">
          <div class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/20 dark:border-gray-800 shadow-2xl sticky top-6">
            <div class="flex items-center gap-3 mb-8">
              <div class="w-2 h-8 bg-amani-primary rounded-full"></div>
              <h2 class="text-2xl font-black uppercase tracking-tighter text-slate-800 dark:text-white">Créer <span class="text-amani-primary">Unité</span></h2>
            </div>

            <div class="space-y-6">
              <div class="space-y-2">
                <label class="text-[10px] font-black uppercase text-slate-400 ml-2 tracking-widest">Nom de l'unité</label>
                <input v-model="unitForm.label" placeholder="Ex: Département Marketing..."
                  class="w-full p-5 bg-slate-100 dark:bg-gray-800/50 rounded-2xl border-none text-xs font-black uppercase outline-none focus:ring-2 ring-amani-primary/20 text-slate-800 dark:text-white">
              </div>

              <div class="space-y-2">
                <label class="text-[10px] font-black uppercase text-slate-400 ml-2 tracking-widest">Filtration par :</label>
                <select v-model="unitForm.filter"
                  class="w-full p-5 bg-slate-100 dark:bg-gray-800/50 rounded-2xl text-xs font-black uppercase border-none outline-none focus:ring-2 ring-amani-primary/20 text-slate-800 dark:text-white">
                  <option>Spécialisation</option>
                  <option>Processus de travail</option>
                  <option>Produit</option>
                  <option>Client</option>
                  <option>Milieu Géographique</option>
                  <option>Moment (Shift)</option>
                </select>
              </div>

              <div class="p-6 bg-slate-100/50 dark:bg-gray-800/30 rounded-2xl border border-slate-200 dark:border-gray-700">
                <p class="text-[10px] font-black uppercase text-amani-primary mb-4 tracking-widest">Besoins en tâches :</p>
                <div class="flex gap-2 mb-4">
                  <div class="relative flex-1">
                    <PlusCircleIcon class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input v-model="tempTask" @keyup.enter="addTaskRequirement" placeholder="Nouvelle tâche..."
                      class="w-full bg-white dark:bg-gray-800 pl-12 pr-4 py-3 rounded-xl text-xs font-bold outline-none border border-slate-100 dark:border-gray-700">
                  </div>
                  <button @click="addTaskRequirement" class="bg-amani-primary text-white px-5 rounded-xl hover:bg-slate-800 transition-all active:scale-90">+</button>
                </div>
                <div class="flex flex-wrap gap-2">
                  <span v-for="t in unitForm.requirements" :key="t"
                    class="bg-white dark:bg-gray-800 px-3 py-1.5 rounded-xl text-[9px] font-black uppercase border border-slate-200 dark:border-gray-700 flex items-center gap-2 group">
                    {{ t }} 
                    <button @click="unitForm.requirements = unitForm.requirements.filter(x => x !== t)"
                      class="text-rose-500 hover:scale-125 transition-transform">×</button>
                  </span>
                </div>
              </div>

              <div class="p-6 bg-amani-primary/5 dark:bg-amani-primary/10 rounded-2xl border border-amani-primary/10">
                <p class="text-[10px] font-black uppercase text-amani-primary mb-4 tracking-widest">Composition de l'Unité :</p>
                <div class="space-y-2 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                  <div v-for="item in availableEntities" :key="item.id" @click="toggleEntityInUnit(item)"
                    :class="unitForm.composition.find(e => e.id === item.id) 
                      ? 'border-amani-primary bg-white dark:bg-gray-800 shadow-md scale-[1.02]' 
                      : 'border-transparent bg-slate-100/50 dark:bg-gray-800/50 text-slate-500'"
                    class="p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 flex justify-between items-center group">
                    <span class="text-[10px] font-black uppercase tracking-tighter">{{ item.label }}</span>
                    <span class="text-[8px] font-black text-slate-400 uppercase tracking-widest bg-slate-100 dark:bg-gray-700 px-2 py-0.5 rounded group-hover:bg-amani-primary group-hover:text-white transition-colors">{{ item.type }}</span>
                  </div>
                </div>
              </div>

              <button @click="saveUnit"
                class="w-full py-5 bg-amani-primary text-white rounded-2xl font-black uppercase text-[11px] tracking-[0.3em] shadow-2xl shadow-amani-primary/20 hover:bg-slate-800 transition-all active:scale-95 flex items-center justify-center gap-3">
                <LayersIcon class="w-4 h-4" />
                Créer l'unité
              </button>
            </div>
          </div>
        </div>

        <!-- List Section -->
        <div class="lg:col-span-7 space-y-6">
          <div v-for="unit in units" :key="unit.id"
            class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/20 dark:border-gray-800 shadow-2xl group hover:-translate-y-1 transition-all duration-500">
            <div class="flex justify-between items-start mb-8">
              <div class="flex items-center gap-4">
                <div class="p-3 bg-amani-primary/10 rounded-2xl">
                  <BoxIcon class="w-6 h-6 text-amani-primary" />
                </div>
                <div>
                  <h3 class="text-2xl font-black uppercase tracking-tighter text-slate-800 dark:text-white">{{ unit.label }}</h3>
                  <div class="flex items-center gap-2 mt-1">
                    <FilterIcon class="w-3 h-3 text-slate-400" />
                    <p class="text-[10px] font-black text-slate-500 uppercase tracking-widest">Filtré par: <span class="text-amani-primary">{{ unit.filter }}</span></p>
                  </div>
                </div>
              </div>
              <div class="flex gap-2">
                <span class="px-3 py-1.5 bg-emerald-500/10 text-emerald-600 text-[9px] font-black rounded-xl border border-emerald-500/20">COMBLES: {{ getTachesCombles(unit).length }}</span>
                <span class="px-3 py-1.5 bg-rose-500/10 text-rose-600 text-[9px] font-black rounded-xl border border-rose-500/20">MANQUANTS: {{ getTachesNonCombles(unit).length }}</span>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-slate-50/50 dark:bg-gray-800/30 rounded-2xl border border-slate-100 dark:border-gray-800">
              <div class="space-y-3">
                <p class="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                  <CheckCircleIcon class="w-3 h-3 text-emerald-500" /> Couvertures
                </p>
                <div class="flex flex-wrap gap-2">
                  <span v-for="t in getTachesCombles(unit)" :key="t"
                    class="px-3 py-1.5 bg-white dark:bg-gray-800 text-slate-600 dark:text-gray-300 text-[10px] font-bold rounded-xl border border-slate-100 dark:border-gray-700 shadow-sm">
                    {{ t }}
                  </span>
                </div>
              </div>
              <div class="space-y-3">
                <p class="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                  <AlertCircleIcon class="w-3 h-3 text-rose-500" /> Manquants
                </p>
                <div class="flex flex-wrap gap-2">
                  <span v-for="t in getTachesNonCombles(unit)" :key="t"
                    class="px-3 py-1.5 bg-rose-500 text-white text-[10px] font-black uppercase rounded-xl shadow-md shadow-rose-500/10">
                    {{ t }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-if="activeTab === 'Liaisons'" class="space-y-10 animate-in fade-in slide-in-from-right-4 duration-700">
      <div class="bg-slate-900 dark:bg-black text-white p-10 rounded-[3rem] shadow-3xl relative overflow-hidden">
        <div class="absolute top-0 right-0 p-10 opacity-5 text-[10rem] font-black tracking-tighter">BRIDGE</div>

        <h2 class="text-4xl font-black uppercase tracking-tighter mb-12 flex items-center gap-6">
          <div class="w-16 h-1.5 bg-amani-primary rounded-full"></div> 
          Mécanisme de Liaison
        </h2>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div class="space-y-8 bg-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-xl">
            <h4 class="text-[11px] font-black uppercase text-amani-primary tracking-[0.3em] flex items-center gap-3">
              <LinkIcon class="w-4 h-4" /> Insérer Poste de Liaison
            </h4>
            <div class="space-y-6">
              <div>
                <label class="text-[9px] font-black uppercase text-slate-500 mb-3 block tracking-widest">Poste Source (Point de contact)</label>
                <select v-model="liaisonForm.sourcePosteId"
                  class="w-full bg-black/40 border border-white/10 p-5 rounded-2xl text-xs font-black uppercase outline-none focus:ring-2 ring-amani-primary/40 text-white">
                  <option v-for="p in allPostes" :key="p.id" :value="p.id">{{ p.label }}</option>
                </select>
              </div>
              <div class="grid grid-cols-2 gap-6">
                <div>
                  <label class="text-[9px] font-black uppercase text-slate-500 mb-3 block tracking-widest">Unité en Tutelle</label>
                  <select v-model="liaisonForm.tutelleId"
                    class="w-full bg-black/40 border border-white/10 p-5 rounded-2xl text-xs font-black uppercase outline-none focus:ring-2 ring-amani-primary/40 text-white">
                    <option v-for="u in units" :key="u.id" :value="u.id">{{ u.label }}</option>
                  </select>
                </div>
                <div>
                  <label class="text-[9px] font-black uppercase text-slate-500 mb-3 block tracking-widest">Unité Affectée</label>
                  <select v-model="liaisonForm.affectationId"
                    class="w-full bg-black/40 border border-white/10 p-5 rounded-2xl text-xs font-black uppercase outline-none focus:ring-2 ring-amani-primary/40 text-white">
                    <option v-for="u in units" :key="u.id" :value="u.id">{{ u.label }}</option>
                  </select>
                </div>
              </div>
              <button @click="createLiaison"
                class="w-full py-5 bg-white text-slate-900 rounded-2xl font-black uppercase text-[11px] tracking-widest hover:bg-amani-primary hover:text-white transition-all active:scale-95 shadow-xl">
                Créer Poste de Liaison
              </button>
            </div>
          </div>

          <div class="space-y-8">
            <h4 class="text-[11px] font-black uppercase text-amani-primary tracking-[0.3em] flex items-center gap-3">
              <GitMergeIcon class="w-4 h-4" /> Unit Matrix (Liaisons Directes)
            </h4>
            <div class="grid grid-cols-1 gap-4">
              <div v-for="(link, idx) in unitLinks" :key="idx"
                class="flex items-center gap-6 bg-white/5 p-5 rounded-2xl border border-white/5 group hover:bg-white/10 transition-all">
                <span class="flex-1 text-center font-black uppercase text-[10px] tracking-widest text-slate-300">{{ link.u1 }}</span>
                <div class="flex items-center gap-2 text-amani-primary">
                  <div class="w-8 h-px bg-amani-primary/30"></div>
                  <ShuffleIcon class="w-4 h-4" />
                  <div class="w-8 h-px bg-amani-primary/30"></div>
                </div>
                <span class="flex-1 text-center font-black uppercase text-[10px] tracking-widest text-slate-300">{{ link.u2 }}</span>
                <button @click="unitLinks.splice(idx, 1)" class="p-2 text-slate-500 hover:text-rose-500 transition-colors">
                  <Trash2Icon class="w-4 h-4" />
                </button>
              </div>
              
              <div class="flex gap-3 bg-black/20 p-4 rounded-2xl border border-white/5">
                <select v-model="tempLink.u1"
                  class="flex-1 bg-transparent border-none p-3 text-[10px] font-black uppercase outline-none text-white">
                  <option v-for="u in units" :key="u.id" :value="u.label">{{ u.label }}</option>
                </select>
                <div class="flex items-center text-amani-primary">
                  <ArrowRightLeftIcon class="w-4 h-4" />
                </div>
                <select v-model="tempLink.u2"
                  class="flex-1 bg-transparent border-none p-3 text-[10px] font-black uppercase outline-none text-white">
                  <option v-for="u in units" :key="u.id" :value="u.label">{{ u.label }}</option>
                </select>
                <button @click="addUnitLink" class="bg-amani-primary text-white px-8 rounded-xl font-black text-lg hover:scale-110 active:scale-90 transition-all">+</button>
              </div>
            </div>

            <div class="mt-12 p-8 border-2 border-dashed border-white/10 rounded-3xl group hover:border-amani-primary/50 transition-all">
              <h4 class="text-[11px] font-black uppercase text-amani-primary mb-6 flex items-center gap-3">
                <ShieldCheckIcon class="w-4 h-4" /> Cadre Intégrateur (Coordinateur)
              </h4>
              <div class="flex gap-4">
                <select v-model="integrateurForm.posteId"
                  class="flex-1 bg-black/40 border border-white/10 p-5 rounded-2xl text-[10px] font-black uppercase outline-none focus:ring-2 ring-amani-primary/40 text-white">
                  <option v-for="p in allPostes" :key="p.id" :value="p.id">{{ p.label }}</option>
                </select>
                <button @click="addIntegrateur"
                  class="bg-amani-primary text-white px-8 py-5 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white hover:text-slate-900 transition-all active:scale-95">
                  Insérer Poste
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-if="activeTab === 'Projets & Comités'" class="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <!-- Project Form -->
      <div class="lg:col-span-5">
        <div class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/20 dark:border-gray-800 shadow-2xl space-y-6">
          <div class="flex items-center gap-3 mb-8">
            <div class="w-2 h-8 bg-amani-primary rounded-full"></div>
            <h2 class="text-2xl font-black uppercase tracking-tighter text-slate-800 dark:text-white">Insérer Groupe de <span class="text-amani-primary">Projet</span></h2>
          </div>

          <div class="space-y-6">
            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase text-slate-400 ml-2 tracking-widest">Catégorie</label>
              <select v-model="projectForm.category"
                class="w-full p-5 bg-slate-100 dark:bg-gray-800/50 rounded-2xl text-xs font-black uppercase border-none outline-none focus:ring-2 ring-amani-primary/20 text-slate-800 dark:text-white">
                <option>Projet Stratégique</option>
                <option>Cas d'Alerte Critique</option>
                <option>Cas Spécial / Task Force</option>
                <option>Comité Permanent</option>
              </select>
            </div>

            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase text-slate-400 ml-2 tracking-widest">Nom du Projet</label>
              <input v-model="projectForm.name" placeholder="Nom du projet / Objet de l'alerte..."
                class="w-full p-5 bg-slate-100 dark:bg-gray-800/50 rounded-2xl text-xs font-black outline-none focus:ring-2 ring-amani-primary/20 text-slate-800 dark:text-white uppercase">
            </div>

            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase text-slate-400 ml-2 tracking-widest">Mission & Objectifs</label>
              <textarea v-model="projectForm.description" placeholder="Description de l'objet / mission..."
                class="w-full p-5 bg-slate-100 dark:bg-gray-800/50 rounded-2xl text-xs font-bold border-none outline-none h-32 focus:ring-2 ring-amani-primary/20 text-slate-800 dark:text-white"></textarea>
            </div>

            <div class="grid grid-cols-2 gap-6">
              <div class="space-y-2">
                <label class="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-2">Durée estimée</label>
                <div class="relative">
                  <CalendarIcon class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input v-model="projectForm.duration" type="text" placeholder="Ex: 3 mois"
                    class="w-full pl-12 pr-4 py-4 bg-slate-100 dark:bg-gray-800/50 rounded-2xl text-xs font-black uppercase outline-none focus:ring-2 ring-amani-primary/20 text-slate-800 dark:text-white border-none">
                </div>
              </div>
              <div class="space-y-2">
                <label class="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-2">Rencontre</label>
                <div class="relative">
                  <ClockIcon class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input v-model="projectForm.meetingSchedule" type="text" placeholder="Ex: Lundi 14h"
                    class="w-full pl-12 pr-4 py-4 bg-slate-100 dark:bg-gray-800/50 rounded-2xl text-xs font-black uppercase outline-none focus:ring-2 ring-amani-primary/20 text-slate-800 dark:text-white border-none">
                </div>
              </div>
            </div>

            <div class="space-y-4">
              <p class="text-[10px] font-black uppercase text-amani-primary tracking-widest ml-2">Membres & Tâches :</p>
              <div class="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                <label v-for="item in availableEntities" :key="item.id"
                  class="flex items-center gap-3 bg-slate-100/50 dark:bg-gray-800/50 p-3 rounded-xl cursor-pointer hover:bg-white dark:hover:bg-gray-800 transition-all border border-transparent hover:border-amani-primary/20">
                  <input type="checkbox" v-model="projectForm.members" :value="item.label" 
                    class="w-4 h-4 rounded border-slate-300 text-amani-primary focus:ring-amani-primary/20 bg-white dark:bg-gray-900">
                  <div class="flex flex-col">
                    <span class="text-[9px] font-black uppercase text-slate-800 dark:text-white leading-none">{{ item.label }}</span>
                    <span class="text-[7px] font-black text-slate-400 uppercase tracking-widest">{{ item.type }}</span>
                  </div>
                </label>
              </div>
            </div>

            <button @click="createProject"
              class="w-full py-5 bg-amani-primary text-white rounded-2xl font-black uppercase text-[11px] tracking-[0.3em] shadow-3xl shadow-amani-primary/20 hover:bg-slate-800 transition-all active:scale-95 flex items-center justify-center gap-3">
              <RocketIcon class="w-4 h-4" />
              Initialiser le Projet
            </button>
          </div>
        </div>
      </div>

      <!-- Project List -->
      <div class="lg:col-span-7 space-y-6">
        <div v-for="proj in projects" :key="proj.id"
          class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/20 dark:border-gray-800 shadow-2xl group hover:-translate-y-1 transition-all duration-500 relative overflow-hidden">
          <div :class="proj.category.includes('Alerte') ? 'bg-rose-500' : 'bg-amani-primary'"
            class="absolute top-0 left-0 w-3 h-full"></div>
          
          <div class="flex justify-between items-start mb-6">
            <div>
              <span class="text-[9px] font-black uppercase px-3 py-1 bg-slate-100 dark:bg-gray-800 text-slate-500 rounded-xl tracking-widest border border-slate-200 dark:border-gray-700">
                {{ proj.category }}
              </span>
              <h3 class="text-2xl font-black uppercase tracking-tighter mt-4 text-slate-800 dark:text-white">{{ proj.name }}</h3>
            </div>
            <div class="flex flex-col items-end gap-2">
              <div class="flex items-center gap-2 text-slate-400">
                <CalendarIcon class="w-3.5 h-3.5" />
                <p class="text-[10px] font-black uppercase tracking-widest">{{ proj.duration }}</p>
              </div>
              <div class="flex items-center gap-2 text-amani-primary">
                <ClockIcon class="w-3.5 h-3.5" />
                <p class="text-[10px] font-black uppercase tracking-widest">{{ proj.meetingSchedule }}</p>
              </div>
            </div>
          </div>

          <p class="text-xs text-slate-500 dark:text-gray-400 font-medium leading-relaxed mb-8 p-6 bg-slate-50/50 dark:bg-gray-800/30 rounded-2xl border border-slate-100 dark:border-gray-800">
            {{ proj.description }}
          </p>

          <div class="flex flex-col gap-4">
            <p class="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Membres affectés :</p>
            <div class="flex flex-wrap gap-2">
              <span v-for="m in proj.members" :key="m"
                class="px-4 py-2 bg-white dark:bg-gray-800 text-slate-700 dark:text-gray-300 text-[10px] font-black uppercase tracking-widest rounded-xl border border-slate-100 dark:border-gray-700 shadow-sm flex items-center gap-2">
                <div class="w-1.5 h-1.5 rounded-full bg-amani-primary"></div>
                {{ m }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue';
import { 
  PlusCircleIcon, CheckCircleIcon, AlertCircleIcon,
  FilterIcon, BoxIcon, LinkIcon, GitMergeIcon,
  ShuffleIcon, Trash2Icon, ArrowRightLeftIcon,
  ShieldCheckIcon, CalendarIcon, ClockIcon,
  RocketIcon, LayersIcon
} from 'lucide-vue-next';

const activeTab = ref('Structure');

// --- DATA RÉFÉRENTIEL ---
const availableEntities = ref([
  { id: 'p1', label: 'Chef de Projet', type: 'Poste', tasks: ['Planification', 'Audit'] },
  { id: 'p2', label: 'Développeur Senior', type: 'Poste', tasks: ['Code', 'Test'] },
  { id: 'a1', label: 'Jean Dupont', type: 'Agent', tasks: [] },
  { id: 'u1', label: 'Service IT', type: 'Unité', tasks: ['Support', 'Infrastructure'] }
]);

const allPostes = ref([
  { id: 'p1', label: 'Directeur Marketing' },
  { id: 'p2', label: 'Responsable Production' },
  { id: 'p3', label: 'Contrôleur Qualité' }
]);

// --- ÉTAT UNITÉS ---
const units = ref([]);
const unitForm = reactive({ label: '', filter: 'Processus de travail', requirements: [], composition: [] });
const tempTask = ref('');

const addTaskRequirement = () => {
  if (tempTask.value) { unitForm.requirements.push(tempTask.value); tempTask.value = ''; }
};

const toggleEntityInUnit = (item) => {
  const idx = unitForm.composition.findIndex(e => e.id === item.id);
  idx === -1 ? unitForm.composition.push(item) : unitForm.composition.splice(idx, 1);
};

const saveUnit = () => {
  if(!unitForm.label) return;
  units.value.push({ ...unitForm, id: Date.now() });
  Object.assign(unitForm, { label: '', filter: 'Processus de travail', requirements: [], composition: [] });
};

const getTachesCombles = (unit) => {
  const comble = [];
  unit.composition.forEach(item => {
    if (item.tasks) item.tasks.forEach(t => { if (unit.requirements.includes(t)) comble.push(t); });
  });
  return [...new Set(comble)];
};

const getTachesNonCombles = (unit) => {
  const comble = getTachesCombles(unit);
  return unit.requirements.filter(t => !comble.includes(t));
};

// --- ÉTAT LIAISONS ---
const liaisonForm = reactive({ sourcePosteId: null, tutelleId: null, affectationId: null });
const unitLinks = ref([{ u1: 'Production', u2: 'Marketing' }]);
const tempLink = reactive({ u1: null, u2: null });
const integrateurForm = reactive({ posteId: null });

const addUnitLink = () => { if (tempLink.u1 && tempLink.u2) { unitLinks.value.push({ ...tempLink }); } };

// --- ÉTAT PROJETS ---
const projects = ref([]);
const projectForm = reactive({ category: 'Projet Stratégique', name: '', description: '', duration: '', meetingSchedule: '', members: [] });

const createProject = () => {
  if(!projectForm.name) return;
  projects.value.push({ ...projectForm, id: Date.now() });
  Object.assign(projectForm, { category: 'Projet Stratégique', name: '', description: '', duration: '', meetingSchedule: '', members: [] });
};
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(23, 34, 82, 0.2);
  border-radius: 10px;
}
</style>
