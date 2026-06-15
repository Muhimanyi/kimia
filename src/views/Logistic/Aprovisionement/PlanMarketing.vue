<template>
  <div class="p-8 space-y-10 text-slate-800 dark:text-slate-200 font-inter max-w-[1600px] mx-auto animate-in fade-in duration-700">

    <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
      <div class="space-y-2">
        <h1 class="text-4xl font-black text-amani-primary dark:text-white tracking-tighter font-poppins uppercase">
          Plan <span class="text-amani-accent">Marketing</span>
        </h1>
        <p class="text-[10px] text-slate-400 font-black uppercase tracking-[0.4em] flex items-center gap-3">
           <span class="w-2 h-2 bg-amani-accent rounded-full animate-pulse shadow-[0_0_10px_#f67043]"></span>
           Univers concurrentiel &bull; Budget &bull; P&eacute;riode &bull; Projet N1
        </p>
      </div>
      <div class="flex items-center gap-4">
        <div class="flex items-center gap-3 px-6 py-3 bg-white/50 dark:bg-slate-800/50 rounded-xl border border-white/20">
          <span class="text-[8px] text-slate-400 font-black uppercase tracking-widest">Total Plans</span>
          <span class="text-lg font-black text-amani-primary font-poppins">{{ plansMarketing.length }}</span>
        </div>
        <button @click="openCreate"
          class="flex items-center gap-3 px-6 py-3 bg-amani-primary text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:scale-105 active:scale-95 transition-all font-poppins">
          <PlusCircle class="w-5 h-5" />
          Nouveau Plan
        </button>
      </div>
    </div>

    <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl shadow-2xl border border-white dark:border-slate-800 overflow-hidden">
      <div class="p-6 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-950/50">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 bg-slate-900 text-white rounded-lg flex items-center justify-center">
            <List class="w-4 h-4" />
          </div>
          <h3 class="text-xs font-black uppercase text-slate-500 tracking-widest font-poppins">Plans Marketing Enregistr&eacute;s</h3>
        </div>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="text-[9px] font-black uppercase tracking-widest text-slate-400 bg-slate-50/20 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-800 font-poppins">
              <th class="p-6">Projet N1</th>
              <th class="p-6">UC / UCR</th>
              <th class="p-6">Budget</th>
              <th class="p-6">P&eacute;riode</th>
              <th class="p-6">D&eacute;partements</th>
              <th class="p-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-50 dark:divide-slate-800">
            <tr v-for="plan in plansMarketing" :key="plan.id"
              class="hover:bg-amani-primary/[0.02] transition-colors group">
              <td class="p-6">
                <p class="text-sm font-black text-amani-primary dark:text-white font-poppins">{{ plan.projetNom }}</p>
                <p class="text-[9px] text-slate-400 font-black uppercase tracking-widest mt-1">Ref: {{ plan.id }}</p>
              </td>
              <td class="p-6">
                <span class="text-[10px] font-black text-slate-600 dark:text-slate-300">{{ getUcName(plan.uc) }}</span>
                <span class="text-[9px] text-slate-400 block mt-1">{{ getUcrName(plan.ucr) }}</span>
              </td>
              <td class="p-6">
                <span class="text-sm font-black font-poppins text-emerald-500">{{ getBudgetLabel(plan.budgetId) }}</span>
              </td>
              <td class="p-6">
                <span class="text-[10px] font-black uppercase text-slate-500">{{ formatPeriode(plan.dateDebut, plan.dateFin) }}</span>
              </td>
              <td class="p-6">
                <div class="flex flex-wrap gap-1.5">
                  <span v-for="d in plan.depts" :key="d"
                    class="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded-lg text-[8px] font-black uppercase tracking-widest">
                    {{ getDeptName(d) }}
                  </span>
                </div>
              </td>
              <td class="p-6 text-right">
                <div class="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all">
                  <button @click="openEdit(plan)"
                    class="p-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-amani-primary rounded-xl hover:scale-110 transition-all">
                    <Pencil class="w-4 h-4" />
                  </button>
                  <button @click="confirmDelete(plan)"
                    class="p-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-rose-500 rounded-xl hover:scale-110 transition-all">
                    <Trash2 class="w-4 h-4" />
                  </button>
                  <button @click="selectPlan(plan)"
                    class="px-5 py-2.5 bg-amani-primary text-white rounded-xl text-[9px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-lg shadow-amani-primary/20">
                    G&eacute;n&eacute;rer Plan G&eacute;n&eacute;ral
                  </button>
                </div>
              </td>
            </tr>
            <tr v-if="plansMarketing.length === 0">
              <td colspan="6" class="py-24 text-center">
                <div class="flex flex-col items-center gap-4 opacity-20">
                  <Target class="w-16 h-16" />
                  <p class="text-sm font-black uppercase tracking-[0.4em]">Aucun plan marketing cr&eacute;&eacute;</p>
                  <button @click="openCreate" class="px-8 py-4 bg-amani-primary text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:scale-105 transition-all">
                    Cr&eacute;er le Premier Plan
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>

  <Modal v-if="showFormModal" @close="closeFormModal">
    <template #body>
      <div class="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div class="p-6 bg-slate-900 text-white flex items-center justify-between">
          <div class="flex items-center gap-4">
            <div class="w-10 h-10 bg-amani-primary rounded-xl flex items-center justify-center shadow-lg">
              <Target class="w-5 h-5" />
            </div>
            <div>
              <h3 class="text-lg font-black font-poppins uppercase tracking-tight">{{ editingId ? 'Modifier' : 'Nouveau' }} Plan Marketing</h3>
              <p class="text-[9px] text-white/40 font-black uppercase tracking-widest">D&eacute;finir le cadre strat&eacute;gique</p>
            </div>
          </div>
          <button @click="closeFormModal" class="p-3 hover:bg-white/10 rounded-xl transition-all">
            <X class="w-6 h-6" />
          </button>
        </div>
        <div class="p-8 overflow-y-auto custom-scrollbar space-y-8">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div class="space-y-2">
              <label class="text-[9px] font-black uppercase text-slate-400 ml-4 font-poppins">Univers Concurrentiel</label>
              <div class="relative">
                <Globe class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-amani-primary opacity-40" />
                <select v-model="form.uc"
                  class="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-xl text-[10px] font-black uppercase tracking-widest outline-none transition-all cursor-pointer dark:text-white appearance-none">
                  <option value="">S&eacute;lectionner UC...</option>
                  <option v-for="uc in mockUC" :key="uc.id" :value="uc.id">{{ uc.nom }}</option>
                </select>
              </div>
            </div>
            <div class="space-y-2">
              <label class="text-[9px] font-black uppercase text-slate-400 ml-4 font-poppins">UC de R&eacute;f&eacute;rence</label>
              <div class="relative">
                <Bookmark class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-amani-accent opacity-40" />
                <select v-model="form.ucr"
                  class="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-accent rounded-xl text-[10px] font-black uppercase tracking-widest outline-none transition-all cursor-pointer dark:text-white appearance-none">
                  <option value="">S&eacute;lectionner UCR...</option>
                  <option v-for="ucr in mockUCR" :key="ucr.id" :value="ucr.id">{{ ucr.nom }}</option>
                </select>
              </div>
            </div>
            <div class="space-y-2">
              <label class="text-[9px] font-black uppercase text-slate-400 ml-4 font-poppins">&Eacute;tude de March&eacute;</label>
              <div class="relative">
                <Search class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500 opacity-40" />
                <select v-model="form.etudeMarche"
                  class="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-emerald-500 rounded-xl text-[10px] font-black uppercase tracking-widest outline-none transition-all cursor-pointer dark:text-white appearance-none">
                  <option value="">S&eacute;lectionner &eacute;tude...</option>
                  <option v-for="etude in mockEtudes" :key="etude.id" :value="etude.id">{{ etude.titre }}</option>
                </select>
              </div>
            </div>
            <div class="space-y-2">
              <label class="text-[9px] font-black uppercase text-slate-400 ml-4 font-poppins">Budget de Vente</label>
              <div class="relative">
                <DollarSign class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500 opacity-40" />
                <select v-model="form.budgetId"
                  class="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-emerald-500 rounded-xl text-[10px] font-black uppercase tracking-widest outline-none transition-all cursor-pointer dark:text-white appearance-none">
                  <option value="">S&eacute;lectionner budget...</option>
                  <option v-for="b in mockBudgets" :key="b.id" :value="b.id">{{ b.titre }} &mdash; {{ formatCurrency(b.totalCA) }}</option>
                </select>
              </div>
            </div>
            <div class="space-y-2">
              <label class="text-[9px] font-black uppercase text-slate-400 ml-4 font-poppins">P&eacute;riode (d&eacute;but)</label>
              <div class="relative">
                <Calendar class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-amani-primary opacity-40" />
                <input v-model="form.dateDebut" type="date"
                  class="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-xl text-[10px] font-black uppercase tracking-widest outline-none transition-all dark:text-white" />
              </div>
            </div>
            <div class="space-y-2">
              <label class="text-[9px] font-black uppercase text-slate-400 ml-4 font-poppins">P&eacute;riode (fin)</label>
              <div class="relative">
                <Calendar class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-amani-accent opacity-40" />
                <input v-model="form.dateFin" type="date"
                  class="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-accent rounded-xl text-[10px] font-black uppercase tracking-widest outline-none transition-all dark:text-white" />
              </div>
            </div>
          </div>
          <div class="space-y-2">
            <label class="text-[9px] font-black uppercase text-slate-400 ml-4 font-poppins">D&eacute;partements Intervenants</label>
            <div class="flex flex-wrap gap-2">
              <button v-for="dept in departements" :key="dept.id" @click="toggleDept(dept.id)"
                :class="form.depts.includes(dept.id)
                  ? 'bg-amani-primary text-white shadow-lg shadow-amani-primary/20 scale-105'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'"
                class="px-5 py-3 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all duration-300 border border-transparent">
                {{ dept.nom }}
              </button>
            </div>
          </div>
          <div class="space-y-2">
            <label class="text-[9px] font-black uppercase text-slate-400 ml-4 font-poppins">Nom du Projet Niveau 1</label>
            <div class="relative">
              <Flag class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-amani-accent opacity-40" />
              <input v-model="form.projetNom" placeholder="Ex: Expansion Goma 2026"
                class="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-accent rounded-xl text-xs font-black uppercase tracking-wider outline-none transition-all dark:text-white" />
            </div>
          </div>
        </div>
        <div class="p-6 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-4">
          <button @click="closeFormModal" class="px-8 py-4 text-[11px] font-black uppercase text-slate-400 hover:text-rose-500 transition-colors font-poppins">Annuler</button>
          <button @click="savePlanMarketing" :disabled="!isFormValid"
            class="px-12 py-4 bg-amani-primary text-white rounded-xl font-black text-[11px] uppercase tracking-widest shadow-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-20 font-poppins flex items-center gap-3">
            <Check class="w-5 h-5" />
            {{ editingId ? 'Enregistrer' : 'Cr&eacute;er le Plan' }}
          </button>
        </div>
      </div>
    </template>
  </Modal>

  <Modal v-if="showDeleteModal" @close="showDeleteModal = false">
    <template #body>
      <div class="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden">
        <div class="p-8 text-center space-y-6">
          <div class="w-16 h-16 mx-auto bg-rose-100 dark:bg-rose-900/30 rounded-2xl flex items-center justify-center">
            <AlertTriangle class="w-8 h-8 text-rose-500" />
          </div>
          <div>
            <h3 class="text-xl font-black font-poppins uppercase tracking-tight text-slate-900 dark:text-white">Confirmer la suppression</h3>
            <p class="text-xs font-black text-slate-400 uppercase tracking-widest mt-2">
              &laquo;{{ deletingPlan?.projetNom }}&raquo; sera d&eacute;finitivement supprim&eacute;.
            </p>
          </div>
          <div class="flex gap-4 justify-center">
            <button @click="showDeleteModal = false" class="px-8 py-4 text-[11px] font-black uppercase text-slate-400 hover:text-amani-primary transition-colors font-poppins">Annuler</button>
            <button @click="deletePlan"
              class="px-10 py-4 bg-rose-500 text-white rounded-xl font-black text-[11px] uppercase tracking-widest shadow-xl hover:scale-105 active:scale-95 transition-all font-poppins flex items-center gap-3">
              <Trash2 class="w-5 h-5" />
              Supprimer
            </button>
          </div>
        </div>
      </div>
    </template>
  </Modal>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue';
import {
  Target, Globe, Bookmark, Search, DollarSign, Calendar,
  Flag, PlusCircle, List, Pencil, Trash2, X, Check, AlertTriangle
} from 'lucide-vue-next';
import Modal from '@/components/profile/Modal.vue';

const departements = [
  { id: 'marketing', nom: 'Marketing' },
  { id: 'logistique', nom: 'Logistique' },
  { id: 'production', nom: 'Production' },
  { id: 'finance', nom: 'Finance' },
  { id: 'rh', nom: 'Ressources Humaines' },
  { id: 'immobilier', nom: 'Immobilier' }
];

const mockUC = [
  { id: 'UC-001', nom: 'Construction & BTP' },
  { id: 'UC-002', nom: 'Distribution Agroalimentaire' },
  { id: 'UC-003', nom: 'Energie & Hydrocarbures' }
];

const mockUCR = [
  { id: 'UCR-001', nom: 'RDC Est (Goma, Bukavu)' },
  { id: 'UCR-002', nom: 'Marché Régional EAC' },
  { id: 'UCR-003', nom: 'Corridor Nord (Mombasa-Kampala)' }
];

const mockEtudes = [
  { id: 'ET-001', titre: 'Étude Marché BTP Goma 2026' },
  { id: 'ET-002', titre: 'Analyse Concurrentielle RDC Est' }
];

const mockBudgets = [
  { id: 'BDV-001', titre: 'Budget Vente BTP 2026', totalCA: 2500000, debut: '2026-01-01', fin: '2026-12-31' },
  { id: 'BDV-002', titre: 'Budget Vente Agro 2026', totalCA: 1800000, debut: '2026-01-01', fin: '2026-09-30' },
  { id: 'BDV-003', titre: 'Budget Vente Energie H1', totalCA: 3200000, debut: '2026-01-01', fin: '2026-06-30' }
];

const form = reactive({
  uc: '',
  ucr: '',
  etudeMarche: '',
  budgetId: '',
  dateDebut: '',
  dateFin: '',
  depts: [] as string[],
  projetNom: ''
});

const plansMarketing = ref<Array<{
  id: string; uc: string; ucr: string; etudeMarche: string;
  budgetId: string; dateDebut: string; dateFin: string; depts: string[]; projetNom: string
}>>([
  {
    id: 'PM-2026-001', uc: 'UC-001', ucr: 'UCR-001', etudeMarche: 'ET-001',
    budgetId: 'BDV-001', dateDebut: '2026-01-01', dateFin: '2026-12-31',
    depts: ['logistique', 'production', 'finance'], projetNom: 'Expansion Goma Nord 2026'
  }
]);

const showFormModal = ref(false);
const showDeleteModal = ref(false);
const editingId = ref<string | null>(null);
const deletingPlan = ref<any>(null);

const isFormValid = computed(() =>
  form.uc && form.ucr && form.etudeMarche && form.budgetId &&
  form.dateDebut && form.dateFin && new Date(form.dateFin) >= new Date(form.dateDebut) &&
  form.depts.length > 0 && form.projetNom.trim()
);

function resetForm() {
  form.uc = ''; form.ucr = ''; form.etudeMarche = ''; form.budgetId = '';
  form.dateDebut = ''; form.dateFin = ''; form.depts = []; form.projetNom = '';
}

function openCreate() {
  editingId.value = null;
  resetForm();
  showFormModal.value = true;
}

function openEdit(plan: any) {
  editingId.value = plan.id;
  form.uc = plan.uc;
  form.ucr = plan.ucr;
  form.etudeMarche = plan.etudeMarche;
  form.budgetId = plan.budgetId;
  form.dateDebut = plan.dateDebut;
  form.dateFin = plan.dateFin;
  form.depts = [...plan.depts];
  form.projetNom = plan.projetNom;
  showFormModal.value = true;
}

function closeFormModal() {
  showFormModal.value = false;
  editingId.value = null;
}

function toggleDept(id: string) {
  const idx = form.depts.indexOf(id);
  if (idx > -1) form.depts.splice(idx, 1);
  else form.depts.push(id);
}

function getUcName(id: string) { return mockUC.find(u => u.id === id)?.nom || id; }
function getUcrName(id: string) { return mockUCR.find(u => u.id === id)?.nom || id; }
function getDeptName(id: string) { return departements.find(d => d.id === id)?.nom || id; }
function getBudgetLabel(id: string) {
  const b = mockBudgets.find(v => v.id === id);
  return b ? `${b.titre} — ${formatCurrency(b.totalCA)}` : id;
}

function formatCurrency(v: number) {
  return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(v);
}

function formatPeriode(debut: string, fin: string) {
  if (!debut || !fin) return '';
  const d = new Date(debut), f = new Date(fin);
  const opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' };
  return `${d.toLocaleDateString('fr-FR', opts)} → ${f.toLocaleDateString('fr-FR', opts)}`;
}

function savePlanMarketing() {
  if (!isFormValid.value) return;
  if (editingId.value) {
    const idx = plansMarketing.value.findIndex(p => p.id === editingId.value);
    if (idx > -1) {
      plansMarketing.value[idx] = { id: editingId.value, ...form };
    }
  } else {
    plansMarketing.value.unshift({ id: `PM-${Date.now()}`, ...form });
  }
  closeFormModal();
}

function confirmDelete(plan: any) {
  deletingPlan.value = plan;
  showDeleteModal.value = true;
}

function deletePlan() {
  if (deletingPlan.value) {
    plansMarketing.value = plansMarketing.value.filter(p => p.id !== deletingPlan.value.id);
  }
  showDeleteModal.value = false;
  deletingPlan.value = null;
}

const emit = defineEmits<{ selectPlan: [plan: any] }>();
function selectPlan(plan: any) { emit('selectPlan', plan); }
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 6px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(63,94,181,0.1); border-radius: 12px; }
</style>
