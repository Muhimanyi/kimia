<template>
  <div class="grid grid-cols-12 gap-6 animate-in slide-in-from-right duration-500 p-4">

    <div class="col-span-12 lg:col-span-4 space-y-6">
      <div class="bg-white dark:bg-gray-950/50 p-6 rounded-xl shadow-xl border border-slate-100 dark:border-slate-800 sticky top-6">
        <div class="flex justify-between items-center mb-6">
          <h3 class="text-xs font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500 flex items-center gap-2">
            <span class="w-2 h-8 bg-indigo-600 rounded-full"></span>
            Sélection Agent
          </h3>
          <div class="text-right">
            <p class="text-[8px] font-black text-slate-400 dark:text-slate-500 uppercase">Agents dispos</p>
            <p class="text-xl font-black dark:text-white">{{ agentsDispos.length }}</p>
          </div>
        </div>

        <div class="space-y-3 max-h-[500px] overflow-y-auto no-scrollbar pr-2">
          <div v-for="agent in agentsDispos" :key="agent.id" @click="selectionnerAgent(agent)"
            :class="agentSelectionne?.id === agent.id ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 scale-[1.02]' : 'border-transparent bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800'"
            class="p-4 rounded-xl border-2 cursor-pointer transition-all group shadow-sm relative overflow-hidden">

            <div v-if="getPostesOccupes(agent.id).length > 0"
              class="absolute top-0 right-0 bg-indigo-600 text-white px-2 py-1 text-[8px] font-black rounded-bl-xl">
              OCCUPÉ ({{ getPostesOccupes(agent.id).length }})
            </div>

            <div class="flex items-center gap-3">
              <div
                class="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-black  text-xs">
                {{ agent.initiales }}
              </div>
              <div>
                <p class="text-xs font-black uppercase text-slate-900 dark:text-white">{{ agent.nom }}</p>
                <p class="text-[9px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-tighter">{{ agent.specialisation }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="col-span-12 lg:col-span-8 space-y-6">

      <div class="flex flex-col md:flex-row justify-between items-center gap-4">
        <div class="flex flex-wrap gap-2 p-2 bg-slate-200/50 dark:bg-slate-800/50 rounded-xl w-fit">
          <button v-for="zone in zones" :key="zone" @click="zoneSelectionnee = zone"
            :class="zoneSelectionnee === zone ? 'bg-slate-900 dark:bg-indigo-600 text-white shadow-lg' : 'text-slate-500 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-700'"
            class="px-5 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all">
            {{ zone }}
          </button>
        </div>

        <div class="flex items-center gap-2 px-4 py-2 bg-rose-50 dark:bg-rose-900/10 rounded-xl border border-rose-100 dark:border-rose-900/20">
          <span class="w-2 h-2 bg-rose-500 rounded-full animate-pulse"></span>
          <span class="text-[10px] font-black text-rose-600 dark:text-rose-400 uppercase">Postes vacants : {{ totalVacants }}</span>
        </div>
      </div>

      <div class="space-y-8">
        <div v-for="niveau in niveauxSimules" :key="niveau.id" class="space-y-4">
          <div class="flex items-center gap-4">
            <h4 class="text-[10px] font-black text-indigo-500 uppercase tracking-[0.4em] ">{{ niveau.label }}</h4>
            <div class="flex-1 h-[1px] bg-slate-200 dark:bg-slate-800"></div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div v-for="poste in niveau.postes" :key="poste.id"
              class="bg-white dark:bg-gray-950/50 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden transition-all hover:border-indigo-300 dark:hover:border-indigo-500 group">
              <div v-if="!poste.occupePar"
                class="absolute top-0 right-0 bg-rose-500 text-white px-4 py-1 rounded-bl-2xl text-[8px] font-black uppercase ">
                Poste Vacant</div>

              <div class="flex flex-col h-full justify-between gap-6">
                <div>
                  <p class="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1">{{ poste.code }}</p>
                  <h5 class="text-sm font-black uppercase  tracking-tighter text-slate-800 dark:text-white">{{ poste.nom }}</h5>
                </div>

                <div v-if="poste.occupePar"
                  class="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-900/20 transition-colors">
                  <div class="flex items-center gap-3">
                    <div
                      class="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center text-[10px] font-black  shadow-lg">
                      {{ poste.occupePar.initiales }}
                    </div>
                    <div>
                      <p class="text-[10px] font-black uppercase text-slate-900 dark:text-white">{{ poste.occupePar.nom }}</p>
                      <div class="flex gap-2">
                        <button @click="ouvrirMouvement(poste, 'provisoire')"
                          class="text-[7px] font-black text-indigo-500 underline uppercase">Provisoire</button>
                        <button @click="ouvrirMouvement(poste, 'suspension')"
                          class="text-[7px] font-black text-rose-500 underline uppercase">Suspendre</button>
                        <button @click="ouvrirMouvement(poste, 'desaffectation')"
                          class="text-[7px] font-black text-slate-400 underline uppercase">Libérer</button>
                      </div>
                    </div>
                  </div>
                </div>

                <button v-else @click="affecterDirect(poste)" :disabled="!agentSelectionne"
                  :class="agentSelectionne ? 'border-emerald-500 text-emerald-600 bg-emerald-50 dark:bg-emerald-900/10' : 'border-slate-200 dark:border-slate-800 text-slate-300 dark:text-slate-600 bg-slate-50 dark:bg-slate-800/50'"
                  class="w-full py-4 border-2 border-dashed rounded-xl text-[9px] font-black uppercase transition-all">
                  {{ agentSelectionne ? 'Affecter ' + agentSelectionne.nom : 'Sélectionner un agent à gauche' }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <Modal v-if="showModal" @close="closeModal">
      <template #body>
        <div class="no-scrollbar relative w-full max-w-[900px] overflow-y-auto rounded-xl bg-white dark:bg-slate-900 p-6 shadow-2xl">
          <div class="flex justify-between items-center mb-8 border-b border-slate-100 dark:border-slate-800 pb-6">
            <h3 class="text-2xl font-black uppercase  tracking-tighter dark:text-white">Mouvement <span
                class="text-indigo-600">Poste</span></h3>
            <div class="text-right">
              <p class="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase">Agent concerné</p>
              <p class="text-sm font-black uppercase dark:text-white">{{ posteEnCours?.occupePar?.nom }}</p>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="space-y-3">
              <p class="text-[10px] font-black text-slate-400 uppercase mb-4 tracking-widest ">// Type d'action
              </p>
              <button v-for="mode in modes" :key="mode.id" @click="modeMouvement = mode.id"
                :class="modeMouvement === mode.id ? mode.activeClass : 'bg-slate-50 dark:bg-slate-800/50 text-slate-400 dark:text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'"
                class="w-full p-4 rounded-xl text-left transition-all border-2 border-transparent">
                <p class="text-[9px] font-black uppercase">{{ mode.label }}</p>
              </button>
            </div>

            <div class="md:col-span-2 bg-slate-50 dark:bg-slate-800/50 p-6 rounded-xl space-y-6 border border-slate-100 dark:border-slate-800">

              <div v-if="modeMouvement === 'provisoire'" class="animate-in fade-in space-y-4">
                <div class="grid grid-cols-2 gap-4">
                  <div class="space-y-2">
                    <label class="text-[9px] font-black uppercase text-slate-400 ml-2">Durée estimée</label>
                    <input v-model="mouvementForm.duree" type="text" placeholder="Ex: 3 mois"
                      class="w-full p-3 bg-white dark:bg-slate-800 rounded-xl border-none text-xs font-bold dark:text-white">
                  </div>
                  <div class="space-y-2">
                    <label class="text-[9px] font-black uppercase text-slate-400 ml-2">Date début</label>
                    <input v-model="mouvementForm.dateDebut" type="date"
                      class="w-full p-3 bg-white dark:bg-slate-800 rounded-xl border-none text-xs font-bold dark:text-white">
                  </div>
                </div>
                <div class="space-y-3">
                  <label class="text-[9px] font-black uppercase text-slate-400 ml-2">Avantages spécifiques à octroyer
                    :</label>
                  <div class="grid grid-cols-2 gap-2">
                    <label v-for="av in avantagesList" :key="av"
                      class="flex items-center gap-2 p-2 bg-white dark:bg-slate-800 rounded-xl cursor-pointer hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors">
                      <input type="checkbox" :value="av" v-model="mouvementForm.avantages" class="accent-indigo-600">
                      <span class="text-[9px] font-bold uppercase dark:text-slate-300">{{ av }}</span>
                    </label>
                  </div>
                </div>
              </div>

              <div v-if="modeMouvement === 'suspension'" class="animate-in fade-in space-y-4">
                <div class="space-y-2">
                  <label class="text-[9px] font-black uppercase text-rose-500 ml-2 ">// Raison de la
                    suspension</label>
                  <textarea v-model="mouvementForm.raison" rows="3" placeholder="Précisez le motif..."
                    class="w-full p-4 bg-white dark:bg-slate-800 rounded-xl border-none text-xs font-bold dark:text-white"></textarea>
                </div>
                <div class="space-y-2">
                  <label class="text-[9px] font-black uppercase text-slate-400 ml-2">Durée de suspension</label>
                  <input v-model="mouvementForm.duree" type="text" placeholder="Ex: 15 jours"
                    class="w-full p-3 bg-white dark:bg-slate-800 rounded-xl border-none text-xs font-bold dark:text-white">
                </div>
                <div class="space-y-3">
                  <label class="text-[9px] font-black uppercase text-rose-400 ml-2">Avantages à conserver (Malgré
                    suspension) :</label>
                  <div class="grid grid-cols-2 gap-2">
                    <label v-for="av in avantagesList" :key="av"
                      class="flex items-center gap-2 p-2 bg-white dark:bg-slate-800 rounded-xl cursor-pointer">
                      <input type="checkbox" :value="av" v-model="mouvementForm.avantages" class="accent-rose-500">
                      <span class="text-[9px] font-bold uppercase dark:text-slate-300">{{ av }}</span>
                    </label>
                  </div>
                </div>
              </div>

              <div v-if="modeMouvement === 'desaffectation'" class="animate-in fade-in space-y-4">
                <div class="p-4 bg-rose-50 rounded-xl border border-rose-100">
                  <p class="text-[10px] font-bold text-rose-600 leading-tight">Attention : Cette action libère
                    définitivement le poste "{{ posteEnCours?.nom }}".</p>
                </div>
                <div class="space-y-3">
                  <label class="text-[9px] font-black uppercase text-slate-400 ml-2">Avantages acquis à conserver par
                    l'agent :</label>
                  <div class="grid grid-cols-2 gap-2">
                    <label v-for="av in avantagesList" :key="av"
                      class="flex items-center gap-2 p-2 bg-white dark:bg-slate-800 rounded-xl cursor-pointer">
                      <input type="checkbox" :value="av" v-model="mouvementForm.avantages" class="accent-slate-900 dark:accent-indigo-500">
                      <span class="text-[9px] font-bold uppercase dark:text-slate-300">{{ av }}</span>
                    </label>
                  </div>
                </div>
              </div>

              <button @click="validerMouvement"
                class="w-full py-5 bg-slate-900 dark:bg-indigo-600 text-white rounded-xl font-black uppercase text-[10px] tracking-widest hover:bg-indigo-600 dark:hover:bg-indigo-700 transition-all shadow-xl shadow-slate-200 dark:shadow-none">
                Confirmer la décision RH
              </button>
            </div>
          </div>
        </div>
      </template>
    </Modal>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import Modal from '@/components/profile/Modal.vue';

const showModal = ref(false);
const zoneSelectionnee = ref('Centre Opérationnel');
const agentSelectionne = ref(null);
const posteEnCours = ref(null);
const modeMouvement = ref('provisoire');

const mouvementForm = ref({
  raison: '',
  duree: '',
  dateDebut: '',
  avantages: []
});

const avantagesList = ['Logement', 'Indemnité Véhicule', 'Prime Risque', 'Prime Panier', 'Assurance Santé Famille'];

const zones = ['Sommet', 'Ligne', 'Technostructure', 'Logistique', 'Centre Opérationnel'];
const modes = [
  { id: 'provisoire', label: 'Affectation Provisoire', activeClass: 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' },
  { id: 'suspension', label: 'Suspension Agent', activeClass: 'bg-rose-600 text-white shadow-lg shadow-rose-200' },
  { id: 'desaffectation', label: 'Désaffecter (Libérer)', activeClass: 'bg-slate-900 text-white shadow-lg shadow-slate-200' }
];

const agentsDispos = ref([
  { id: 1, nom: 'Amani Jean', matricule: 'EMP-6-001', specialisation: 'Expert Processus', initiales: 'AJ' },
  { id: 2, nom: 'Ndaye Eric', matricule: 'EMP-6-006', specialisation: 'Électricien de Bord', initiales: 'NE' },
  { id: 3, nom: 'Kabange Sarah', matricule: 'EMP-6-002', specialisation: 'Comptabilité', initiales: 'KS' },
]);

const niveauxSimules = ref([
  {
    id: 'n1', label: 'Supervision',
    postes: [
      { id: 'p1', code: 'P1-A', nom: 'Chef de Poste Production', occupePar: null },
      { id: 'p2', code: 'P1-B', nom: 'Consultant Méthodes', occupePar: null },
      { id: 'p3', code: 'P1-C', nom: 'Superviseur HSE', occupePar: { id: 3, nom: 'Kabange Sarah', initiales: 'KS' } }
    ]
  }
]);

// CALCULS
const totalVacants = computed(() => {
  let count = 0;
  niveauxSimules.value.forEach(niv => {
    niv.postes.forEach(p => { if (!p.occupePar) count++; });
  });
  return count;
});

const getPostesOccupes = (agentId) => {
  const list = [];
  niveauxSimules.value.forEach(niv => {
    niv.postes.forEach(p => {
      if (p.occupePar && p.occupePar.id === agentId) list.push(p.code);
    });
  });
  return list;
};

// ACTIONS
const selectionnerAgent = (agent) => {
  agentSelectionne.value = (agentSelectionne.value?.id === agent.id) ? null : agent;
};

const affecterDirect = (poste) => {
  if (agentSelectionne.value) {
    poste.occupePar = { ...agentSelectionne.value };
    agentSelectionne.value = null;
  }
};

const ouvrirMouvement = (poste, mode) => {
  posteEnCours.value = poste;
  modeMouvement.value = mode;
  // Reset form
  mouvementForm.value = { raison: '', duree: '', dateDebut: '', avantages: [] };
  showModal.value = true;
};

const closeModal = () => { showModal.value = false; };

const validerMouvement = () => {
  // Logique de traitement selon le mode
  if (modeMouvement.value === 'desaffectation') {
    posteEnCours.value.occupePar = null;
  } else if (modeMouvement.value === 'suspension') {
    // Dans une vraie app, on changerait le statut de l'agent
    posteEnCours.value.occupePar = null;
  }

  console.log("Mouvement Validé :", modeMouvement.value, mouvementForm.value);
  closeModal();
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

textarea:focus {
  outline: none;
}

input:focus {
  outline: none;
}
</style>
