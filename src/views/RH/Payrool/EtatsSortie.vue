<template>
  <div class="space-y-8 animate-in slide-in-from-right duration-700">

    <div class="grid grid-cols-12 gap-8">

      <div class="col-span-12 lg:col-span-8 space-y-8">
        <div
          class="bg-white/80 dark:bg-gray-950/50 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/20 dark:border-slate-800/50 relative overflow-hidden group">
          <div
            class="absolute -right-20 -top-20 w-64 h-64 bg-amani-primary/5 rounded-full blur-3xl group-hover:bg-amani-primary/10 transition-all duration-1000">
          </div>

          <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10 relative z-10">
            <div>
              <div class="flex items-center gap-4 mb-2">
                <div class="w-1.5 h-8 bg-amani-primary rounded-full"></div>
                <h3 class="text-lg font-black uppercase tracking-tighter dark:text-white flex items-center gap-3">
                  <FileText class="w-5 h-5 text-amani-primary" />
                  Émission des Bulletins
                </h3>
              </div>
              <p
                class="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.3em] ml-5 flex items-center gap-2">
                <span class="w-6 h-px bg-slate-200 dark:bg-slate-800"></span>
                Mars 2026 - Prêts pour distribution
              </p>
            </div>
            <button
              class="bg-slate-900 dark:bg-amani-primary text-white px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-amani-primary dark:hover:bg-amani-primary-hover hover:shadow-2xl hover:shadow-amani-primary/20 transition-all duration-300 flex items-center gap-3 group/dl">
              <Download class="w-4 h-4 group-hover/dl:translate-y-0.5 transition-transform" />
              Télécharger Tout (ZIP)
            </button>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 max-h-[600px] overflow-y-auto no-scrollbar relative z-10">
            <div v-for="agent in bulletins" :key="agent.id"
              class="group p-6 bg-slate-50/50 dark:bg-gray-900/50 rounded-2xl border border-slate-100 dark:border-slate-800 hover:bg-white dark:hover:bg-gray-900 hover:shadow-2xl hover:border-amani-primary/20 transition-all duration-500 relative overflow-hidden">

              <div
                class="absolute top-0 right-0 px-5 py-1.5 bg-gradient-to-l from-emerald-500 to-teal-500 text-white text-[8px] font-black uppercase tracking-widest rounded-bl-xl shadow-lg">
                Validé</div>

              <div class="flex items-center gap-5 mb-6">
                <div
                  class="w-14 h-14 rounded-2xl bg-amani-primary/10 dark:bg-amani-primary/20 text-amani-primary dark:text-amani-secondary flex items-center justify-center font-black text-lg shadow-inner group-hover:scale-110 transition-transform duration-500">
                  {{ agent.initiales }}
                </div>
                <div>
                  <p class="text-sm font-black uppercase text-slate-900 dark:text-white group-hover:text-amani-primary transition-colors">
                    {{ agent.nom }}</p>
                  <p class="text-[10px] font-bold text-slate-400 dark:text-slate-500 font-mono flex items-center gap-2">
                    <span class="w-1.5 h-1.5 bg-amani-primary rounded-full"></span>
                    {{ agent.matricule }}
                  </p>
                </div>
              </div>

              <div class="flex justify-between items-end border-t border-slate-100 dark:border-slate-800/50 pt-5">
                <div>
                  <p class="text-[9px] font-black text-slate-300 dark:text-slate-600 uppercase tracking-widest mb-1">Net à
                    percevoir</p>
                  <div class="flex items-baseline gap-2">
                    <p class="text-2xl font-black text-slate-900 dark:text-white tracking-tighter">{{ agent.net }}</p>
                    <span class="text-[10px] font-black text-amani-primary">USD</span>
                  </div>
                </div>
                <button @click="genererPDF(agent)"
                  class="p-4 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 hover:border-amani-accent hover:text-amani-accent dark:hover:text-amani-accent transition-all duration-300 group/btn">
                  <FileText class="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="col-span-12 lg:col-span-4 space-y-8">
        <div
          class="bg-slate-900 dark:bg-black/40 backdrop-blur-xl p-8 rounded-3xl text-white shadow-4xl relative overflow-hidden group">
          <div
            class="absolute -right-20 -bottom-20 w-64 h-64 bg-amani-accent/10 rounded-full blur-3xl group-hover:bg-amani-accent/20 transition-all duration-1000">
          </div>

          <h3
            class="text-xs font-black uppercase tracking-[0.2em] text-amani-accent mb-8 flex items-center gap-3 relative z-10">
            <Archive class="w-4 h-4" />
            Décomptes de Fin de Contrat
          </h3>

          <div class="space-y-8 relative z-10">
            <p class="text-[11px] text-slate-400 dark:text-slate-500 font-bold leading-relaxed uppercase tracking-wide">
              Module de calcul des indemnités légales : démission, licenciement ou fin de CDD.
            </p>

            <div class="space-y-4">
              <div v-for="d in decomptesEncours" :key="d.id"
                class="p-5 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 hover:border-amani-accent/30 transition-all duration-300 group/item">
                <div class="flex justify-between items-center">
                  <div class="flex items-center gap-4">
                    <div class="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-amani-accent">
                      <User class="w-5 h-5" />
                    </div>
                    <div>
                      <p class="text-xs font-black uppercase tracking-tight">{{ d.nom }}</p>
                      <p class="text-[9px] text-rose-400 font-black uppercase tracking-widest">{{ d.motif }}</p>
                    </div>
                  </div>
                  <button @click="ouvrirDecompte(d)"
                    class="p-2 bg-white/5 rounded-lg text-amani-accent opacity-0 group-hover/item:opacity-100 transition-all duration-300">
                    <ArrowRight class="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <button @click="lancerNouveauDecompte"
              class="w-full py-5 bg-amani-accent text-white rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] shadow-xl shadow-amani-accent/20 hover:scale-[1.02] active:scale-95 transition-all duration-300 flex items-center justify-center gap-3">
              <Plus class="w-4 h-4" />
              Nouveau Décompte Final
            </button>
          </div>
        </div>

        <div
          class="bg-white/80 dark:bg-gray-950/50 backdrop-blur-xl p-8 rounded-3xl border border-white/20 dark:border-slate-800/50 shadow-xl space-y-6">
          <h4 class="text-[10px] font-black uppercase text-slate-400 dark:text-slate-500 tracking-[0.3em]">Export
            Comptable</h4>
          <div class="space-y-4">
            <div
              class="flex items-center justify-between p-5 bg-slate-50/50 dark:bg-gray-900/50 rounded-2xl border border-slate-100 dark:border-slate-800 group hover:border-amani-primary/30 transition-all duration-300 cursor-pointer">
              <div class="flex items-center gap-4">
                <FileCode class="w-5 h-5 text-indigo-500" />
                <span class="text-[10px] font-black uppercase tracking-tight dark:text-white">Livre de Paie .CSV</span>
              </div>
              <Download class="w-4 h-4 text-slate-400 group-hover:text-amani-primary transition-colors" />
            </div>
            <div
              class="flex items-center justify-between p-5 bg-slate-50/50 dark:bg-gray-900/50 rounded-2xl border border-slate-100 dark:border-slate-800 group hover:border-amani-primary/30 transition-all duration-300 cursor-pointer">
              <div class="flex items-center gap-4">
                <FileText class="w-5 h-5 text-rose-500" />
                <span class="text-[10px] font-black uppercase tracking-tight dark:text-white">Déclaration Fiscalité
                  .PDF</span>
              </div>
              <Download class="w-4 h-4 text-slate-400 group-hover:text-amani-primary transition-colors" />
            </div>
          </div>
        </div>
      </div>

    </div>

    <Modal v-if="showModalDecompte" @close="showModalDecompte = false">
      <template #body>
        <div
          class="no-scrollbar relative w-full max-w-[900px] overflow-y-auto rounded-3xl bg-white dark:bg-slate-900 p-10 shadow-4xl border border-white/20 dark:border-slate-800/50">

          <div class="flex justify-between items-center mb-12 border-b border-slate-100 dark:border-slate-800 pb-8">
            <div class="flex items-center gap-4">
              <div class="w-1.5 h-10 bg-rose-600 rounded-full shadow-lg shadow-rose-600/20"></div>
              <h3 class="text-3xl font-black uppercase tracking-tighter dark:text-white">
                Calcul du <span class="text-rose-600">Solde de Tout Compte</span>
              </h3>
            </div>
            <span
              class="px-5 py-2 bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 text-[10px] font-black rounded-xl uppercase tracking-widest">Calcul
              Légal</span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div class="space-y-8">
              <div class="space-y-2">
                <label class="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-4">Ancienneté
                  (Années)</label>
                <div class="relative group">
                  <input type="number" v-model="formDecompte.anciennete"
                    class="w-full p-5 bg-slate-50 dark:bg-slate-800 rounded-2xl border-none font-black text-sm dark:text-white focus:ring-2 ring-rose-500/20 transition-all">
                  <Briefcase
                    class="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 dark:text-slate-600 group-hover:text-rose-500 transition-colors" />
                </div>
              </div>
              <div class="space-y-2">
                <label class="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-4">Congés
                  restants (Jours)</label>
                <div class="relative group">
                  <input type="number" v-model="formDecompte.conges"
                    class="w-full p-5 bg-slate-50 dark:bg-slate-800 rounded-2xl border-none font-black text-sm dark:text-white focus:ring-2 ring-rose-500/20 transition-all">
                  <Calendar
                    class="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 dark:text-slate-600 group-hover:text-rose-500 transition-colors" />
                </div>
              </div>
            </div>

            <div
              class="bg-slate-900 dark:bg-black/40 backdrop-blur-xl rounded-3xl p-8 text-white shadow-2xl border border-white/5 space-y-8 relative overflow-hidden group">
              <div
                class="absolute -right-10 -top-10 w-32 h-32 bg-amani-accent/10 rounded-full blur-2xl group-hover:bg-amani-accent/20 transition-all duration-700">
              </div>

              <p class="text-[11px] font-black text-amani-accent uppercase tracking-[0.3em] relative z-10">Projection de
                Sortie</p>
              <div class="space-y-4 relative z-10">
                <div class="flex justify-between border-b border-white/5 pb-3">
                  <span class="text-[10px] font-bold opacity-50 uppercase tracking-widest">Indemnité de Préavis</span>
                  <span class="text-sm font-black">{{ formDecompte.anciennete * 120 }} <span
                      class="text-[10px] opacity-30">USD</span></span>
                </div>
                <div class="flex justify-between border-b border-white/5 pb-3">
                  <span class="text-[10px] font-bold opacity-50 uppercase tracking-widest">Indemnité de Congés</span>
                  <span class="text-sm font-black">{{ formDecompte.conges * 25 }} <span
                      class="text-[10px] opacity-30">USD</span></span>
                </div>
                <div class="pt-8 flex justify-between items-center group/total">
                  <span class="text-sm font-black uppercase tracking-widest text-amani-accent">Total Décompte</span>
                  <div class="text-right">
                    <p class="text-4xl font-black tracking-tighter group-hover/total:scale-110 transition-transform origin-right">
                      {{ (formDecompte.anciennete * 120) + (formDecompte.conges * 25) }}
                    </p>
                    <p class="text-[10px] font-black text-amani-accent/50">USD ESTIMÉS</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <button @click="showModalDecompte = false"
            class="w-full mt-12 py-6 bg-rose-600 text-white rounded-2xl font-black uppercase text-xs tracking-[0.3em] shadow-2xl shadow-rose-900/30 hover:bg-rose-700 hover:scale-[1.02] active:scale-95 transition-all duration-300 flex items-center justify-center gap-4">
            <Archive class="w-5 h-5" />
            Valider le Départ & Archiver l'Agent
          </button>
        </div>
      </template>
    </Modal>

  </div>
</template>

<script setup>
import { ref } from 'vue';
import Modal from '@/components/profile/Modal.vue';
import {
  FileText,
  Download,
  Search,
  Archive,
  Plus,
  User,
  ArrowRight,
  FileCode,
  Briefcase,
  Calendar
} from 'lucide-vue-next';

const showModalDecompte = ref(false);
const bulletins = ref([
  { id: 1, nom: 'Amani Jean', initiales: 'AJ', matricule: 'EMP-6-001', net: 1353 },
  { id: 2, nom: 'Ndaye Eric', initiales: 'NE', matricule: 'EMP-6-006', net: 917 },
  { id: 3, nom: 'Kabange Sarah', initiales: 'KS', matricule: 'EMP-6-002', net: 1642 },
  { id: 4, nom: 'Muteba Junior', initiales: 'MJ', matricule: 'EMP-6-003', net: 1105 },
]);

const decomptesEncours = ref([
  { id: 101, nom: 'Bakari Paul', motif: 'Fin de CDD' },
  { id: 102, nom: 'Lelo Marc', motif: 'Démission' }
]);

const formDecompte = ref({ anciennete: 2, conges: 14 });

const lancerNouveauDecompte = () => {
  showModalDecompte.value = true;
};

const genererPDF = (agent) => {
  alert(`Génération du bulletin PDF pour ${agent.nom}...`);
};

const ouvrirDecompte = (d) => {
  showModalDecompte.value = true;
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
