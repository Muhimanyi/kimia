<template>
  <div class="space-y-8 animate-in slide-in-from-bottom duration-700">

    <div
      class="flex flex-col md:flex-row justify-between items-center gap-6 bg-white/80 dark:bg-gray-950/50 backdrop-blur-xl p-6 rounded-2xl shadow-xl border border-white/20 dark:border-slate-800/50 relative overflow-hidden group">
      <div
        class="absolute -left-10 -top-10 w-40 h-40 bg-amani-primary/5 rounded-full blur-3xl group-hover:bg-amani-primary/10 transition-all duration-700">
      </div>

      <div class="flex items-center gap-5 relative z-10">
        <div
          class="p-4 bg-amani-primary/10 dark:bg-amani-primary/20 rounded-2xl text-amani-primary dark:text-amani-secondary shadow-inner">
          <Calendar class="w-6 h-6" />
        </div>
        <div>
          <h4 class="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500 mb-1">Période
            de Paie Active</h4>
          <div class="relative group/select">
            <select
              class="bg-transparent border-none text-lg font-black uppercase p-0 focus:ring-0 appearance-none pr-8 cursor-pointer dark:text-white transition-colors hover:text-amani-primary">
              <option class="dark:bg-slate-900">Mars 2026 (En cours)</option>
              <option class="dark:bg-slate-900">Février 2026 (Clôturé)</option>
            </select>
            <ChevronDown
              class="w-4 h-4 absolute right-0 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none group-hover/select:text-amani-primary transition-colors" />
          </div>
        </div>
      </div>

      <div class="flex gap-4 relative z-10">
        <button @click="simulerPaie"
          class="px-6 py-4 bg-slate-900 dark:bg-gray-800 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-amani-primary dark:hover:bg-amani-primary hover:shadow-xl hover:shadow-amani-primary/20 transition-all duration-300 flex items-center gap-2 group/btn">
          <RefreshCw class="w-3.5 h-3.5 group-hover/btn:rotate-180 transition-transform duration-500" />
          Recalculer Tout
        </button>
        <button @click="cloturerMois"
          class="px-6 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-emerald-900/20 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2">
          <Lock class="w-3.5 h-3.5" />
          Clôturer le Mois
        </button>
      </div>
    </div>

    <div
      class="bg-white/80 dark:bg-gray-950/50 backdrop-blur-xl rounded-2xl border border-white/20 dark:border-slate-800/50 shadow-2xl overflow-hidden group">
      <div class="p-8 border-b border-slate-100 dark:border-slate-800 flex flex-wrap justify-between items-center gap-6">
        <div class="flex items-center gap-4">
          <div class="w-1.5 h-8 bg-amani-accent rounded-full"></div>
          <h4 class="text-xs font-black uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Livre de Paie
            Opérationnel</h4>
        </div>

        <div class="flex gap-8">
          <div class="text-right group/stat">
            <p class="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1">Masse
              Salariale (Net)</p>
            <div class="flex items-baseline justify-end gap-2">
              <p class="text-2xl font-black text-slate-900 dark:text-white tracking-tighter">{{ totalNet }}</p>
              <span class="text-[10px] font-black text-amani-primary">USD</span>
            </div>
          </div>
          <div class="text-right group/stat">
            <p class="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1">Charges
              Patronales</p>
            <div class="flex items-baseline justify-end gap-2">
              <p class="text-2xl font-black text-amani-accent tracking-tighter">{{ totalCharges }}</p>
              <span class="text-[10px] font-black text-amani-accent/50">USD</span>
            </div>
          </div>
        </div>
      </div>

      <div class="overflow-x-auto no-scrollbar">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr
              class="bg-slate-50/50 dark:bg-white/5 text-[10px] font-black uppercase text-slate-400 dark:text-slate-500 tracking-tighter border-b border-slate-100 dark:border-slate-800">
              <th class="p-6">Agent & Matricule</th>
              <th class="p-6">Base (USD)</th>
              <th class="p-6">Performance</th>
              <th class="p-6 text-indigo-500 dark:text-indigo-400">Indemnités</th>
              <th class="p-6 text-rose-500 dark:text-rose-400">Retenues</th>
              <th class="p-6 bg-amani-accent/5 dark:bg-amani-accent/10 text-amani-accent">Net à Payer</th>
              <th class="p-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
            <tr v-for="fiche in livreDePaie" :key="fiche.id"
              class="hover:bg-amani-primary/5 dark:hover:bg-amani-primary/10 transition-all duration-300 group">
              <td class="p-6">
                <div class="flex items-center gap-4">
                  <div
                    class="w-10 h-10 rounded-2xl bg-slate-900 dark:bg-slate-800 text-white flex items-center justify-center text-[11px] font-black shadow-lg group-hover:scale-110 transition-transform duration-300">
                    {{ fiche.initiales }}
                  </div>
                  <div>
                    <p class="text-xs font-black uppercase dark:text-white group-hover:text-amani-primary transition-colors">
                      {{ fiche.nom }}</p>
                    <p class="text-[9px] font-bold text-amani-primary dark:text-amani-secondary font-mono tracking-wider">
                      {{ fiche.matricule }}</p>
                  </div>
                </div>
              </td>
              <td class="p-6">
                <p class="text-sm font-black text-slate-700 dark:text-slate-300">{{ fiche.salaireBase }} <span
                    class="text-[9px] opacity-30 uppercase ml-1 font-bold">USD</span></p>
              </td>
              <td class="p-6">
                <div class="flex flex-col">
                  <span class="text-sm font-black text-emerald-600 dark:text-emerald-400">+{{ fiche.bonusPerf }}</span>
                  <span class="text-[8px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">{{
                    fiche.critereRef }}</span>
                </div>
              </td>
              <td class="p-6">
                <span class="text-sm font-black text-indigo-500 dark:text-indigo-400">+{{ fiche.totalIndemnites }}</span>
              </td>
              <td class="p-6">
                <div class="flex flex-col">
                  <span class="text-sm font-black text-rose-500 dark:text-rose-400">-{{ fiche.totalRetenues }}</span>
                  <span class="text-[8px] font-black text-rose-300 dark:text-rose-900 uppercase tracking-widest">Absences:
                    {{ fiche.absences }}</span>
                </div>
              </td>
              <td class="p-6 bg-amani-accent/5 dark:bg-amani-accent/5">
                <div class="flex flex-col">
                  <span
                    class="text-base font-black text-amani-accent dark:text-amani-accent tracking-tighter group-hover:scale-110 transition-transform origin-left">{{
                      fiche.netAPayer }} USD</span>
                  <div class="w-12 h-0.5 bg-amani-accent/20 rounded-full mt-1"></div>
                </div>
              </td>
              <td class="p-6 text-right">
                <button @click="voirDetail(fiche)"
                  class="p-3 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:border-amani-primary hover:text-amani-primary dark:hover:text-white transition-all duration-300 group/btn">
                  <Search class="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <Modal v-if="showModal" @close="showModal = false">
      <template #body>
        <div
          class="no-scrollbar relative w-full max-w-[1100px] overflow-y-auto rounded-3xl bg-white dark:bg-slate-900 p-8 shadow-4xl border border-white/20 dark:border-slate-800/50">

          <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12 relative z-10">
            <div>
              <div class="flex items-center gap-3 mb-2">
                <div class="w-1 h-8 bg-amani-accent rounded-full"></div>
                <h3 class="text-3xl font-black uppercase tracking-tighter dark:text-white">
                  Fiche de <span class="text-amani-primary">Salaire Individuelle</span>
                </h3>
              </div>
              <p
                class="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.4em] ml-4 flex items-center gap-2">
                <User class="w-3.5 h-3.5" />
                {{ ficheSelectionnee.nom }} <span class="text-slate-200 dark:text-slate-800">|</span> {{
                  ficheSelectionnee.matricule }}
              </p>
            </div>
            <div
              class="px-8 py-5 bg-slate-900 dark:bg-black/40 backdrop-blur-xl rounded-2xl text-white text-center shadow-2xl border border-white/5 group/net">
              <p class="text-[9px] font-black uppercase opacity-50 mb-1 tracking-[0.2em]">Net à percevoir</p>
              <div class="flex items-baseline justify-center gap-2">
                <p class="text-3xl font-black text-amani-accent group-hover:scale-110 transition-transform">{{
                  calculerNet() }}</p>
                <span class="text-xs font-black text-amani-accent/50 uppercase">USD</span>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-12 gap-8 relative z-10">

            <div class="col-span-12 lg:col-span-4 space-y-6">
              <div
                class="bg-emerald-50/30 dark:bg-emerald-900/10 p-6 rounded-2xl border border-emerald-100/50 dark:border-emerald-800/30">
                <h5
                  class="text-[11px] font-black text-emerald-700 dark:text-emerald-400 uppercase mb-6 tracking-widest border-b border-emerald-200/50 dark:border-emerald-800/50 pb-3 flex items-center gap-2">
                  <TrendingUp class="w-4 h-4" /> Salaire & Avantages
                </h5>
                <div class="space-y-5">
                  <div class="space-y-1.5">
                    <label class="text-[9px] font-black uppercase text-slate-400 dark:text-slate-500 ml-2">Salaire de Base
                      Contractuel</label>
                    <input type="number" v-model="ficheSelectionnee.salaireBase"
                      class="w-full bg-white dark:bg-slate-800 p-4 rounded-xl border-none font-black text-xs text-slate-700 dark:text-white shadow-sm focus:ring-2 ring-emerald-500/20 transition-all">
                  </div>
                  <div v-for="(gain, idx) in gainsDetail" :key="idx" class="space-y-1.5 group/line">
                    <div class="flex justify-between px-2">
                      <input v-model="gain.label"
                        class="text-[9px] font-black uppercase text-slate-400 dark:text-slate-500 bg-transparent border-none p-0 w-2/3 focus:ring-0">
                      <button @click="supprimerLigne(gainsDetail, idx)"
                        class="opacity-0 group-hover/line:opacity-100 text-[10px] text-rose-400 hover:text-rose-600 transition-all">
                        <Trash2 class="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <input type="number" v-model="gain.valeur"
                      class="w-full bg-white dark:bg-slate-800 p-4 rounded-xl border-none font-black text-xs text-emerald-600 dark:text-emerald-400 shadow-sm focus:ring-2 ring-emerald-500/20 transition-all">
                  </div>
                  <button @click="ajouterLigne(gainsDetail)"
                    class="w-full py-3 border-2 border-dashed border-emerald-200 dark:border-emerald-900 text-emerald-600 dark:text-emerald-400 rounded-xl text-[10px] font-black uppercase flex items-center justify-center gap-2 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-all">
                    <Plus class="w-3.5 h-3.5" /> Ajouter Avantage
                  </button>
                </div>
              </div>
            </div>

            <div class="col-span-12 lg:col-span-4 space-y-6">
              <div
                class="bg-amani-accent/5 dark:bg-amani-accent/10 p-6 rounded-2xl border border-amani-accent/20 dark:border-amani-accent/30 shadow-inner">
                <h5
                  class="text-[11px] font-black text-amani-accent uppercase mb-6 tracking-widest border-b border-amani-accent/20 dark:border-amani-accent/40 pb-3 flex items-center gap-2">
                  <Zap class="w-4 h-4" /> Facteurs Performance
                </h5>
                <div class="space-y-5">
                  <div class="space-y-1.5">
                    <label class="text-[9px] font-black uppercase text-slate-400 dark:text-slate-500 ml-2">Sélectionner
                      Poste</label>
                    <select
                      class="w-full p-4 bg-white dark:bg-slate-800 rounded-xl border-none font-black text-[11px] uppercase shadow-sm dark:text-white focus:ring-2 ring-amani-accent/20">
                      <option v-for="p in ficheSelectionnee.postes" :key="p">{{ p }}</option>
                    </select>
                  </div>
                  <div class="space-y-1.5">
                    <label class="text-[9px] font-black uppercase text-slate-400 dark:text-slate-500 ml-2">Critère
                      (CDC)</label>
                    <select v-model="ficheSelectionnee.critereRef"
                      class="w-full p-4 bg-white dark:bg-slate-800 rounded-xl border-none font-black text-[11px] uppercase shadow-sm dark:text-white focus:ring-2 ring-amani-accent/20">
                      <option>Rapidité</option>
                      <option>Efficacité (Alerte & Sol)</option>
                      <option>Quota</option>
                      <option>Précision</option>
                    </select>
                  </div>
                  <div class="space-y-1.5">
                    <label class="text-[9px] font-black uppercase text-slate-400 dark:text-slate-500 ml-2">Montant Bonus
                      (Points)</label>
                    <input type="number" v-model="ficheSelectionnee.bonusPerf"
                      class="w-full bg-white dark:bg-slate-800 p-4 rounded-xl border-none font-black text-xs text-amani-accent shadow-sm focus:ring-2 ring-amani-accent/20 transition-all">
                  </div>
                </div>
              </div>

              <div
                class="bg-slate-50/50 dark:bg-gray-800/50 p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/50">
                <h5
                  class="text-[11px] font-black text-slate-500 dark:text-slate-400 uppercase mb-6 tracking-widest border-b border-slate-200 dark:border-slate-800 pb-3 flex items-center gap-2">
                  <Calculator class="w-4 h-4" /> Charges Patronales
                </h5>
                <div class="space-y-3">
                  <div v-for="tp in taxesPatronales" :key="tp.label"
                    class="flex justify-between items-center text-[10px] font-bold">
                    <span class="text-slate-400 dark:text-slate-500 uppercase">{{ tp.label }}</span>
                    <span class="font-black dark:text-white">{{ tp.valeur }} <span
                        class="text-[8px] opacity-40">USD</span></span>
                  </div>
                </div>
              </div>
            </div>

            <div class="col-span-12 lg:col-span-4 space-y-6">
              <div class="bg-rose-50/30 dark:bg-rose-900/10 p-6 rounded-2xl border border-rose-100/50 dark:border-rose-800/30">
                <h5
                  class="text-[11px] font-black text-rose-700 dark:text-rose-400 uppercase mb-6 tracking-widest border-b border-rose-200/50 dark:border-rose-800/50 pb-3 flex items-center gap-2">
                  <ShieldAlert class="w-4 h-4" /> Retenues & Absences
                </h5>
                <div class="space-y-5">
                  <div class="grid grid-cols-2 gap-3">
                    <div class="space-y-1.5">
                      <label class="text-[9px] font-black uppercase text-slate-400 dark:text-slate-500 ml-2">Jours
                        Absents</label>
                      <input type="number" v-model="ficheSelectionnee.absences"
                        class="w-full bg-white dark:bg-slate-800 p-4 rounded-xl border-none font-black text-xs text-rose-600 dark:text-rose-400 shadow-sm focus:ring-2 ring-rose-500/20 transition-all">
                    </div>
                    <div class="space-y-1.5">
                      <label
                        class="text-[9px] font-black uppercase text-slate-400 dark:text-slate-500 ml-2">Montant/Jour</label>
                      <input type="number" v-model="tauxAbsence"
                        class="w-full bg-white dark:bg-slate-800 p-4 rounded-xl border-none font-black text-xs text-rose-400 shadow-sm focus:ring-2 ring-rose-500/20 transition-all">
                    </div>
                  </div>
                  <div v-for="(ret, idx) in retenuesDetail" :key="idx" class="space-y-1.5 group/line">
                    <div class="flex justify-between px-2">
                      <input v-model="ret.label"
                        class="text-[9px] font-black uppercase text-slate-400 dark:text-slate-500 bg-transparent border-none p-0 w-2/3 focus:ring-0">
                      <button @click="supprimerLigne(retenuesDetail, idx)"
                        class="opacity-0 group-hover/line:opacity-100 text-[10px] text-rose-400 hover:text-rose-600 transition-all">
                        <Trash2 class="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <input type="number" v-model="ret.valeur"
                      class="w-full bg-white dark:bg-slate-800 p-4 rounded-xl border-none font-black text-xs text-rose-600 dark:text-rose-400 shadow-sm focus:ring-2 ring-rose-500/20 transition-all">
                  </div>
                  <button @click="ajouterLigne(retenuesDetail)"
                    class="w-full py-3 border-2 border-dashed border-rose-200 dark:border-rose-900 text-rose-600 dark:text-rose-400 rounded-xl text-[10px] font-black uppercase flex items-center justify-center gap-2 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-all">
                    <Plus class="w-3.5 h-3.5" /> Insérer Autre Retenue
                  </button>
                </div>
              </div>
            </div>

          </div>

          <button @click="sauvegarderAjustement"
            class="w-full mt-12 py-6 bg-slate-900 dark:bg-amani-primary text-white rounded-2xl font-black uppercase text-xs tracking-[0.2em] shadow-2xl hover:bg-amani-primary dark:hover:bg-amani-primary-hover hover:scale-[1.02] active:scale-95 transition-all duration-300 flex items-center justify-center gap-4">
            <Save class="w-5 h-5" />
            Valider le calcul pour ce mois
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
  Calendar,
  ChevronDown,
  RefreshCw,
  Lock,
  Search,
  User,
  Calculator,
  TrendingUp,
  Zap,
  ShieldAlert,
  Trash2,
  Plus,
  Save
} from 'lucide-vue-next';

const showModal = ref(false);
const ficheSelectionnee = ref({});
const tauxAbsence = ref(15); // Montant par absence par défaut

// LIVRE DE PAIE (Données enrichies selon CDC)
const livreDePaie = ref([
  { id: 1, nom: 'Amani Jean', initiales: 'AJ', matricule: 'EMP-6-001', salaireBase: 1200, score: 9.2, bonusPerf: 138, critereRef: 'Quota', totalIndemnites: 230, totalRetenues: 215, absences: 1, netAPayer: 1353, postes: ['Poste 1a', 'Poste 1b'] },
  { id: 2, nom: 'Ndaye Eric', initiales: 'NE', matricule: 'EMP-6-006', salaireBase: 800, score: 7.5, bonusPerf: 112, critereRef: 'Rapidité', totalIndemnites: 150, totalRetenues: 145, absences: 2, netAPayer: 917, postes: ['Poste 2a'] },
]);

const totalNet = computed(() => livreDePaie.value.reduce((acc, f) => acc + f.netAPayer, 0));
const totalCharges = computed(() => (totalNet.value * 0.15).toFixed(2)); // Simulation simplifiée

const gainsDetail = ref([
  { label: 'Indemnité Logement', valeur: 150 },
  { label: 'Prime Transport', valeur: 80 }
]);

const retenuesDetail = ref([
  { label: 'CNSS Part Employé', valeur: 65 },
  { label: 'IPR (Fisc)', valeur: 150 }
]);

const taxesPatronales = ref([
  { label: 'CNSS Patronale (13%)', valeur: 156 },
  { label: 'ONEM/INPP (2%)', valeur: 24 }
]);

const voirDetail = (fiche) => {
  ficheSelectionnee.value = { ...fiche };
  showModal.value = true;
};

const ajouterLigne = (tableau) => tableau.push({ label: 'Nouveau', valeur: 0 });
const supprimerLigne = (tableau, index) => tableau.splice(index, 1);

const calculerNet = () => {
  const base = Number(ficheSelectionnee.value.salaireBase || 0);
  const bonus = Number(ficheSelectionnee.value.bonusPerf || 0);
  const gains = gainsDetail.value.reduce((acc, g) => acc + Number(g.valeur), 0);
  const rets = retenuesDetail.value.reduce((acc, r) => acc + Number(r.valeur), 0);
  const abs = Number(ficheSelectionnee.value.absences || 0) * tauxAbsence.value;

  return (base + bonus + gains - rets - abs).toFixed(2);
};

const sauvegarderAjustement = () => {
  // Ici tu injectes le calcul final dans ton tableau principal
  showModal.value = false;
};

const simulerPaie = () => {
  alert("Simulation de recalcul en cours...");
};

const cloturerMois = () => {
  alert("Clôture du mois de Mars 2026...");
};
</script>
