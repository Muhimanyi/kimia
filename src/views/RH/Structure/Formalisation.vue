<template>
  <div class="p-0 space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
    <!-- Section Règlements Généraux -->
    <section class="bg-slate-900 dark:bg-black rounded-[3rem] p-10 shadow-3xl text-white relative overflow-hidden">
      <div class="absolute top-0 right-0 p-10 opacity-5 text-9xl font-black tracking-tighter select-none">RULES</div>

      <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6 relative z-10">
        <div class="flex items-center gap-6">
          <div class="p-4 bg-amani-primary rounded-2xl shadow-xl shadow-amani-primary/20">
            <GavelIcon class="w-8 h-8 text-white" />
          </div>
          <div>
            <h2 class="text-3xl font-black uppercase tracking-tighter text-amani-primary">
              Formalisation de l'Entreprise
            </h2>
            <p class="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-2">
              Règlements, Politiques & Normes Générales
            </p>
          </div>
        </div>
        <button @click="ajouterRegle"
          class="bg-white/10 hover:bg-amani-primary px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border border-white/10 hover:border-transparent active:scale-95 flex items-center gap-3">
          <PlusIcon class="w-4 h-4" /> Ajouter une règle
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
        <div v-for="(regle, index) in reglementEntreprise" :key="index"
          class="group relative bg-white/5 backdrop-blur-xl p-6 rounded-[2rem] border border-white/10 hover:border-amani-primary/50 transition-all duration-300">
          <div class="flex gap-6 items-start">
            <span
              class="w-10 h-10 rounded-xl bg-amani-primary/10 text-amani-primary flex items-center justify-center font-black text-sm border border-amani-primary/20">
              {{ index + 1 < 10 ? '0' + (index + 1) : index + 1 }} </span>
                <div class="flex-1 pt-2">
                  <textarea v-model="reglementEntreprise[index]"
                    class="bg-transparent border-none w-full text-xs font-bold leading-relaxed text-slate-300 focus:ring-0 p-0 resize-none outline-none custom-scrollbar"
                    rows="3" placeholder="Saisir la règle..."></textarea>
                </div>
                <button @click="supprimerRegle(index)"
                  class="opacity-0 group-hover:opacity-100 p-3 bg-amani-primary text-white rounded-xl transition-all hover:scale-110 active:scale-90 shadow-lg shadow-amani-primary/20">
                  <Trash2Icon class="w-4 h-4" />
                </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Section Spécifications Postes -->
    <section
      class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-[3rem] p-10 border border-white/20 dark:border-gray-800 shadow-3xl">
      <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div class="flex items-center gap-6">
          <div class="p-4 bg-amani-primary rounded-2xl shadow-xl shadow-amani-primary/20">
            <FileSignatureIcon class="w-8 h-8 text-white" />
          </div>
          <div>
            <h2 class="text-3xl font-black uppercase tracking-tighter text-slate-800 dark:text-white">
              <span class="text-amani-primary">Spécifications</span> <span class="text-amani-accent">Postes &
                Unités</span>
            </h2>
            <p class="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mt-2">
              Standardisation des processus de travail par fonction
            </p>
          </div>
        </div>
        <button @click="creerFichePoste"
          class="bg-amani-primary text-white px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl shadow-amani-primary/20 active:scale-95 flex items-center gap-3">
          <PlusIcon class="w-4 h-4" /> Créer Spécification
        </button>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <!-- List Sidebar -->
        <div class="lg:col-span-4 space-y-4 max-h-[700px] overflow-y-auto pr-4 custom-scrollbar">
          <div v-for="fiche in fichesPostes" :key="fiche.id" @click="selectedFiche = fiche"
            :class="['p-6 rounded-2xl cursor-pointer transition-all duration-300 border-2 relative overflow-hidden group',
              selectedFiche?.id === fiche.id
                ? 'border-amani-primary bg-amani-primary/5 dark:bg-amani-primary/10 shadow-lg'
                : 'border-slate-50 dark:border-gray-800 bg-slate-50/50 dark:bg-gray-800/30 hover:bg-white dark:hover:bg-gray-800 hover:border-slate-200 dark:hover:border-gray-700']">

            <div v-if="selectedFiche?.id === fiche.id" class="absolute left-0 top-0 bottom-0 w-1.5 bg-amani-primary">
            </div>

            <div class="flex justify-between items-start gap-4">
              <div class="flex-1">
                <p
                  class="text-xs font-black uppercase tracking-tighter text-slate-800 dark:text-white group-hover:text-amani-primary transition-colors">
                  {{ fiche.titre || 'Nouveau Poste' }}
                </p>
                <div class="flex items-center gap-2 mt-2">
                  <BoxIcon class="w-3 h-3 text-slate-400" />
                  <p class="text-[9px] text-slate-500 font-black uppercase tracking-widest">{{ fiche.unite }}</p>
                </div>
              </div>
              <span
                class="text-[8px] font-black px-3 py-1 bg-slate-900 dark:bg-black text-white rounded-lg uppercase tracking-widest border border-white/10">
                {{ fiche.type }}
              </span>
            </div>

            <div
              class="mt-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0">
              <span class="text-[9px] font-black text-amani-primary uppercase tracking-widest">Éditer la fiche</span>
              <ArrowRightIcon class="w-3 h-3 text-amani-primary" />
            </div>
          </div>
        </div>

        <!-- Detail Panel -->
        <div class="lg:col-span-8">
          <div v-if="selectedFiche"
            class="bg-slate-50 dark:bg-gray-800/50 rounded-[2.5rem] p-10 border border-slate-100 dark:border-gray-700 shadow-inner relative overflow-hidden">
            <div class="absolute top-0 right-0 p-10 opacity-5 text-8xl font-black tracking-tighter select-none">FORM
            </div>

            <div class="space-y-10 relative z-10">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="space-y-3">
                  <label class="text-[10px] font-black uppercase text-slate-400 ml-3 tracking-widest">Intitulé du Poste
                    / Unité</label>
                  <div class="relative">
                    <UserIcon class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-amani-primary" />
                    <input v-model="selectedFiche.titre" type="text"
                      class="w-full pl-12 pr-6 py-4 bg-white dark:bg-gray-900 rounded-2xl border-none font-black text-xs uppercase tracking-tighter focus:ring-2 ring-amani-primary shadow-xl text-slate-800 dark:text-white">
                  </div>
                </div>
                <div class="space-y-3">
                  <label class="text-[10px] font-black uppercase text-slate-400 ml-3 tracking-widest">Type de
                    Structure</label>
                  <div class="relative">
                    <LayersIcon class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-amani-primary" />
                    <select v-model="selectedFiche.type"
                      class="w-full pl-12 pr-6 py-4 bg-white dark:bg-gray-900 rounded-2xl border-none font-black text-[10px] uppercase tracking-widest focus:ring-2 ring-amani-primary shadow-xl text-slate-800 dark:text-white appearance-none">
                      <option>Technostructure</option>
                      <option>Centre Opérationnel</option>
                      <option>Ligne Hiérarchique</option>
                      <option>Support Logistique</option>
                    </select>
                  </div>
                </div>
              </div>

              <div class="space-y-3">
                <label class="text-[10px] font-black uppercase text-slate-400 ml-3 tracking-widest">Spécifications &
                  Comportements</label>
                <div class="relative">
                  <AlignLeftIcon class="absolute left-5 top-6 w-4 h-4 text-amani-primary opacity-30" />
                  <textarea v-model="selectedFiche.description" rows="10"
                    class="w-full p-10 bg-white dark:bg-gray-900 rounded-3xl border-none font-medium text-xs leading-relaxed focus:ring-2 ring-amani-primary shadow-xl text-slate-800 dark:text-white custom-scrollbar"
                    placeholder="Décrire le flux de travail et les règlements spécifiques..."></textarea>
                </div>
              </div>

              <div class="flex gap-4 pt-6">
                <button @click="sauvegarderFiche"
                  class="flex-1 py-5 bg-slate-900 dark:bg-black text-white rounded-2xl font-black uppercase text-[11px] tracking-[0.3em] shadow-2xl hover:bg-amani-primary transition-all active:scale-[0.98] flex items-center justify-center gap-4 group">
                  <SaveIcon class="w-5 h-5 group-hover:scale-110 transition-transform" />
                  Sauvegarder les modifications
                </button>
                <button @click="supprimerFiche(selectedFiche.id)"
                  class="px-8 py-5 bg-rose-50 dark:bg-amani-primary/10 text-rose-600 rounded-2xl font-black uppercase text-[11px] hover:bg-rose-600 hover:text-white transition-all active:scale-90 border border-rose-100 dark:border-amani-primary/20">
                  <Trash2Icon class="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
          <div v-else
            class="h-[600px] flex flex-col items-center justify-center text-slate-300 dark:text-gray-700 bg-slate-50/30 dark:bg-black/10 rounded-[2.5rem] border-2 border-dashed border-slate-100 dark:border-gray-800 space-y-6">
            <div
              class="w-24 h-24 bg-white dark:bg-gray-800 rounded-3xl flex items-center justify-center shadow-xl border border-slate-50 dark:border-gray-700 animate-pulse">
              <FileTextIcon class="w-10 h-10 text-slate-200 dark:text-gray-600" />
            </div>
            <p class="text-[11px] font-black uppercase tracking-[0.4em] text-slate-400">Sélectionner une fiche pour
              l'éditer</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import {
  GavelIcon, PlusIcon, Trash2Icon, FileSignatureIcon,
  BoxIcon, ArrowRightIcon, UserIcon, LayersIcon,
  AlignLeftIcon, SaveIcon, FileTextIcon
} from 'lucide-vue-next';

// --- BLOCK 1 : LOGIQUE ENTREPRISE ---
const reglementEntreprise = ref([
  "Respect strict du flux d'autorité vertical.",
  "Validation systématique des flux financiers par la technostructure.",
  "Ponctualité rigoureuse au centre opérationnel."
]);

const ajouterRegle = () => {
  reglementEntreprise.value.push("Nouvelle règle de comportement...");
};

const supprimerRegle = (index) => {
  if (confirm("Supprimer cette règle formalisée ?")) {
    reglementEntreprise.value.splice(index, 1);
  }
};

// --- BLOCK 2 : LOGIQUE POSTES/UNITÉS ---
const fichesPostes = ref([
  {
    id: 1,
    titre: 'Analyste Technostructure',
    unite: 'Bureau des Méthodes',
    type: 'Technostructure',
    description: 'L\'analyste doit standardiser les procédés. Son comportement est régi par l\'analyse des écarts et la production de rapports hebdomadaires.'
  },
  {
    id: 2,
    titre: 'Opérateur Production',
    unite: 'Unité Farine A',
    type: 'Centre Opérationnel',
    description: 'L\'opérateur suit le flux de travail opérationnel sans déviation. Toute anomalie matérielle doit générer un flux d\'information ascendant immédiat.'
  }
]);

const selectedFiche = ref(null);

const creerFichePoste = () => {
  const nouvelle = {
    id: Date.now(),
    titre: '',
    unite: 'Nouvelle Unité',
    type: 'Centre Opérationnel',
    description: ''
  };
  fichesPostes.value.unshift(nouvelle);
  selectedFiche.value = nouvelle;
};

const sauvegarderFiche = () => {
  alert("Spécification formalisée enregistrée avec succès.");
};

const supprimerFiche = (id) => {
  if (confirm("Supprimer définitivement cette spécification ?")) {
    fichesPostes.value = fichesPostes.value.filter(f => f.id !== id);
    selectedFiche.value = null;
  }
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

.no-scrollbar::-webkit-scrollbar {
  display: none;
}

.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

textarea {
  scrollbar-gutter: stable;
}
</style>
