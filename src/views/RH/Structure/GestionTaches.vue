<template>
  <div class="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
    <header class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
      <div>
        <h2
          class="text-3xl font-black uppercase tracking-tighter text-slate-800 dark:text-white flex items-center gap-3">
          <div class="p-2 bg-amani-primary rounded-xl">
            <ClipboardListIcon class="w-6 h-6 text-white" />
          </div>
          <span class="text-amani-primary">Architecture des</span>
          <span class="text-amani-accent">Tâches</span>
        </h2>
        <p class="text-[11px] font-black text-slate-500 uppercase tracking-[0.2em] mt-2 ml-1 flex items-center gap-2">
          <SettingsIcon class="w-3 h-3 text-amani-primary" />
          Configuration de la technostructure & exigences
        </p>
      </div>
      <button @click="ouvrirModalCreer"
        class="px-8 py-4 bg-amani-primary text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-amani-primary/20 hover:bg-slate-800 dark:hover:bg-amani-primary/80 transition-all active:scale-95 flex items-center gap-3 group">
        <PlusIcon class="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
        Créer une nouvelle tâche
      </button>
    </header>

    <div
      class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800 shadow-2xl overflow-hidden">
      <div
        class="p-4 border-b border-slate-100 dark:border-gray-800 flex flex-col md:flex-row justify-between items-center gap-6">
        <div class="flex p-1.5 bg-slate-100 dark:bg-gray-800 rounded-2xl gap-2">
          <button v-for="type in types" :key="type.id" @click="filtreType = type.id" :class="filtreType === type.id
            ? 'bg-white dark:bg-gray-700 text-amani-primary shadow-md scale-105'
            : 'text-slate-400 hover:text-slate-600 dark:hover:text-white'"
            class="px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300">
            {{ type.label }}
          </button>
        </div>

        <div class="relative w-full md:w-64 group">
          <SearchIcon
            class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-amani-primary transition-colors" />
          <input type="text" placeholder="Rechercher..."
            class="w-full pl-12 pr-6 py-3 bg-slate-100 dark:bg-gray-800 border-none rounded-2xl text-xs font-bold outline-none focus:ring-2 ring-amani-primary/20 transition-all">
        </div>
      </div>

      <div class="overflow-x-auto custom-scrollbar">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr
              class="bg-slate-50/50 dark:bg-gray-800/50 text-[10px] font-black uppercase text-slate-400 tracking-widest border-b border-slate-100 dark:border-gray-800">
              <th class="p-4">Type & Intitulé</th>
              <th class="p-4">Technostructure</th>
              <th class="p-4">Formation Requise</th>
              <th class="p-4">Exigences</th>
              <th class="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-50 dark:divide-gray-800">
            <tr v-for="tache in tachesFiltrees" :key="tache.id"
              class="hover:bg-amani-primary/[0.02] dark:hover:bg-amani-primary/[0.05] transition-all group">
              <td class="p-4">
                <div class="flex items-center gap-4">
                  <div
                    class="w-10 h-10 rounded-xl bg-slate-100 dark:bg-gray-800 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <ActivityIcon class="w-5 h-5 text-amani-primary" />
                  </div>
                  <div>
                    <p class="text-xs font-black uppercase tracking-tighter text-slate-800 dark:text-white">{{
                      tache.intitule }}</p>
                    <span class="text-[9px] font-black text-amani-primary uppercase tracking-widest opacity-60">{{
                      tache.categorie }}</span>
                  </div>
                </div>
              </td>
              <td class="p-4">
                <span
                  class="px-4 py-1.5 bg-amani-primary/10 text-amani-primary rounded-xl text-[9px] font-black uppercase tracking-widest border border-amani-primary/20">
                  {{ tache.partieStructure }}
                </span>
              </td>
              <td class="p-4">
                <div class="flex items-center gap-2">
                  <GraduationCapIcon class="w-3.5 h-3.5 text-slate-400" />
                  <span class="text-[11px] font-bold text-slate-600 dark:text-gray-400">{{ tache.besoinFormation
                  }}</span>
                </div>
              </td>
              <td class="p-4">
                <div class="flex items-center gap-2">
                  <BoxIcon class="w-3.5 h-3.5 text-slate-400" />
                  <span class="text-[11px] font-bold text-slate-400 dark:text-gray-500">{{ tache.exigence }}</span>
                </div>
              </td>
              <td class="p-4 text-right">
                <div class="flex items-center justify-end gap-2">
                  <button @click="editerTache(tache)"
                    class="p-3 bg-white dark:bg-gray-800 rounded-xl text-slate-400 hover:text-amani-primary hover:bg-amani-primary/10 transition-all active:scale-90 shadow-sm border border-slate-100 dark:border-gray-700">
                    <Edit3Icon class="w-4 h-4" />
                  </button>
                  <button @click="supprimerTache(tache.id)"
                    class="p-3 bg-white dark:bg-gray-800 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition-all active:scale-90 shadow-sm border border-slate-100 dark:border-gray-700">
                    <Trash2Icon class="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal for Create/Edit -->
    <Modal v-if="showModal" @close="showModal = false">
      <template #body>
        <div
          class="no-scrollbar relative w-full max-w-[900px] overflow-y-auto rounded-xl bg-white dark:bg-gray-900 p-10 shadow-3xl border border-white/20 dark:border-gray-800">
          <div class="flex justify-between items-center mb-10">
            <h3 class="text-3xl font-black uppercase tracking-tighter text-amani-primary">
              Définition de la <span class="text-amani-accent">Tâche</span>
            </h3>
            <button @click="showModal = false"
              class="p-4 bg-slate-100 dark:bg-gray-800 rounded-2xl hover:bg-rose-500 hover:text-white transition-all">
              <XIcon class="w-6 h-6" />
            </button>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div class="col-span-2 flex p-2 bg-slate-100 dark:bg-gray-800 rounded-2xl gap-2">
              <button v-for="type in ['Système de Base', 'Invariable', 'Hors Système']" :key="type"
                @click="formTache.type = type"
                :class="formTache.type === type ? 'bg-white dark:bg-gray-700 shadow-xl text-amani-primary' : 'text-slate-400'"
                class="flex-1 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all">
                {{ type }}
              </button>
            </div>

            <div class="space-y-6">
              <div v-if="formTache.type === 'Hors Système'" class="space-y-3">
                <label class="text-[10px] font-black uppercase text-slate-400 ml-2 tracking-widest">Département</label>
                <select v-model="formTache.departement"
                  class="w-full p-5 bg-slate-50 dark:bg-gray-800/50 rounded-2xl border-none text-xs font-black uppercase outline-none focus:ring-2 ring-amani-primary/20 text-slate-800 dark:text-white">
                  <option>Marketing</option>
                  <option>Finance & Comptabilité</option>
                  <option>Production</option>
                </select>
              </div>

              <div class="space-y-3">
                <label class="text-[10px] font-black uppercase text-slate-400 ml-2 tracking-widest">Intitulé de la
                  Tâche</label>
                <input type="text" v-model="formTache.intitule" placeholder="Ex: Audit de performance..."
                  class="w-full p-5 bg-slate-50 dark:bg-gray-800/50 rounded-2xl border-none text-xs font-black uppercase outline-none focus:ring-2 ring-amani-primary/20 text-slate-800 dark:text-white">
              </div>

              <div v-if="formTache.type === 'Invariable'" class="space-y-3">
                <label class="text-[10px] font-black uppercase text-slate-400 ml-2 tracking-widest">Sélectionner
                  Invariable</label>
                <select v-model="formTache.invariableRef"
                  class="w-full p-5 bg-slate-50 dark:bg-gray-800/50 rounded-2xl border-none text-xs font-black uppercase outline-none focus:ring-2 ring-amani-primary/20 text-slate-800 dark:text-white">
                  <option>Règlement Intérieur</option>
                  <option>Code de Conduite</option>
                  <option>Norme Qualité ISO</option>
                </select>
              </div>
            </div>

            <div class="space-y-6">
              <div class="space-y-3">
                <label class="text-[10px] font-black uppercase text-slate-400 ml-2 tracking-widest">Technostructure
                  (Mintzberg)</label>
                <select v-model="formTache.partieStructure"
                  class="w-full p-5 bg-slate-900 dark:bg-black text-amani-primary rounded-2xl border border-amani-primary/30 text-[10px] font-black uppercase tracking-[0.2em] shadow-2xl outline-none focus:ring-2 ring-amani-primary/50">
                  <option>Centre Opérationnel</option>
                  <option>Ligne Hiérarchique</option>
                  <option>Sommet Stratégique</option>
                  <option>Support Logistique</option>
                  <option>Technostructure</option>
                </select>
              </div>

              <div class="space-y-3">
                <label class="text-[10px] font-black uppercase text-slate-400 ml-2 tracking-widest">Besoin en
                  Formation</label>
                <textarea v-model="formTache.besoinFormation"
                  class="w-full p-5 bg-slate-50 dark:bg-gray-800/50 rounded-2xl border-none text-xs font-bold outline-none focus:ring-2 ring-amani-primary/20 h-24 text-slate-800 dark:text-white"
                  placeholder="Décrire les compétences à acquérir..."></textarea>
              </div>
            </div>

            <div class="col-span-2 space-y-3">
              <label class="text-[10px] font-black uppercase text-slate-400 ml-2 tracking-widest">Autre Exigence</label>
              <div class="relative group">
                <BoxIcon
                  class="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-amani-primary transition-colors" />
                <input type="text" v-model="formTache.exigence" placeholder="Matériel requis, habilitations, etc."
                  class="w-full pl-14 pr-6 py-5 bg-slate-50 dark:bg-gray-800/50 rounded-2xl border-none text-xs font-black uppercase outline-none focus:ring-2 ring-amani-primary/20 text-slate-800 dark:text-white">
              </div>
            </div>
          </div>

          <button @click="sauvegarderTache"
            class="w-full mt-12 py-6 bg-amani-primary text-white rounded-2xl font-black uppercase text-xs tracking-[0.3em] shadow-3xl shadow-amani-primary/30 hover:bg-slate-800 dark:hover:bg-amani-primary/80 transition-all active:scale-[0.98] flex items-center justify-center gap-4 group">
            <SaveIcon class="w-5 h-5 group-hover:scale-110 transition-transform" />
            Enregistrer dans le Catalogue des Tâches
          </button>
        </div>
      </template>
    </Modal>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import Modal from '@/components/profile/Modal.vue';
import {
  ClipboardListIcon, SettingsIcon, PlusIcon, SearchIcon,
  ActivityIcon, Edit3Icon, Trash2Icon, XIcon, SaveIcon,
  GraduationCapIcon, BoxIcon
} from 'lucide-vue-next';

const showModal = ref(false);
const filtreType = ref('base');
const types = [
  { id: 'base', label: 'Système Base' },
  { id: 'invariable', label: 'Invariables' },
  { id: 'hors', label: 'Hors Système' }
];

// DATA MOCK (READ)
const taches = ref([
  { id: 1, intitule: 'Saisie Facture', type: 'Système de Base', partieStructure: 'Centre Opérationnel', besoinFormation: 'Logiciel Comptable', exigence: 'PC + Scanner', categorie: 'Opération' },
  { id: 2, intitule: 'Validation Stratégie', type: 'Système de Base', partieStructure: 'Sommet Stratégique', besoinFormation: 'MBA Executive', exigence: 'Rapport Annuel', categorie: 'Décision' },
  { id: 3, intitule: 'Maintenance Serveurs', type: 'Invariable', partieStructure: 'Support Logistique', besoinFormation: 'Certif Cisco', exigence: 'Accès Salle Serveur', categorie: 'Invariable' },
  { id: 4, intitule: 'Campagne Adwords', type: 'Hors Système', partieStructure: 'Technostructure', besoinFormation: 'Google Ads', exigence: 'Budget Marketing', categorie: 'Marketing' },
]);

// FILTRE
const tachesFiltrees = computed(() => {
  if (filtreType.value === 'base') return taches.value.filter(t => t.type === 'Système de Base');
  if (filtreType.value === 'invariable') return taches.value.filter(t => t.type === 'Invariable');
  return taches.value.filter(t => t.type === 'Hors Système');
});

// FORMULAIRE
const formTache = ref({
  id: null,
  type: 'Système de Base',
  intitule: '',
  departement: 'Marketing',
  invariableRef: '',
  partieStructure: 'Centre Opérationnel',
  besoinFormation: '',
  exigence: ''
});

const ouvrirModalCreer = () => {
  formTache.value = { id: null, type: 'Système de Base', intitule: '', partieStructure: 'Centre Opérationnel', besoinFormation: '', exigence: '' };
  showModal.value = true;
};

const editerTache = (tache) => {
  formTache.value = { ...tache };
  showModal.value = true;
};

const supprimerTache = (id) => {
  if (confirm('Supprimer cette tâche ?')) {
    taches.value = taches.value.filter(t => t.id !== id);
  }
};

const sauvegarderTache = () => {
  if (formTache.value.id) {
    const index = taches.value.findIndex(t => t.id === formTache.value.id);
    taches.value[index] = { ...formTache.value };
  } else {
    taches.value.push({ ...formTache.value, id: Date.now() });
  }
  showModal.value = false;
};
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  height: 6px;
  width: 6px;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(23, 34, 82, 0.2);
  border-radius: 10px;
}

.no-scrollbar::-webkit-scrollbar {
  display: none;
}

.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
