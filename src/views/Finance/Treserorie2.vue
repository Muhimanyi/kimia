<template>
  <AdminLayout>
    <div class="p-6 max-w-[1600px] mx-auto space-y-6 font-sans text-slate-900 dark:text-zinc-100">

      <div
        class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white dark:bg-zinc-900 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
        <div>
          <h1 class="text-xl font-black uppercase tracking-tighter">Gestion de Trésorerie</h1>
          <p class="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Contrôle des flux & Balance de caisse
          </p>
        </div>
        <nav class="flex bg-zinc-100 dark:bg-zinc-800 p-1 rounded-xl">
          <button v-for="t in tresoTabs" :key="t.id" @click="activeTab = t.id"
            :class="activeTab === t.id ? 'bg-white dark:bg-zinc-700 text-indigo-600 shadow-sm' : 'text-zinc-500'"
            class="px-4 py-2 rounded-xl text-[10px] font-black uppercase transition-all">
            {{ t.label }}
          </button>
        </nav>
      </div>

      <div v-if="activeTab === 'dashboard'" class="space-y-6 animate-in fade-in duration-500">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div v-for="stat in globalBalances" :key="stat.label"
            class="bg-white dark:bg-zinc-900 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800">
            <p class="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-1">{{ stat.label }}</p>
            <p class="text-2xl font-mono font-black" :class="stat.color">{{ formatNum(stat.amount) }} $</p>
            <div
              class="mt-4 flex justify-between text-[9px] font-bold uppercase border-t border-zinc-100 dark:border-zinc-800 pt-3">
              <span class="text-emerald-500">↑ {{ formatNum(stat.in) }}</span>
              <span class="text-rose-500">↓ {{ formatNum(stat.out) }}</span>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
          <div class="px-6 py-4 border-b border-zinc-100 dark:border-zinc-800 flex justify-between items-center">
            <h2 class="text-xs font-black uppercase tracking-widest">Répertoire des Comptes de Trésorerie</h2>
            <button class="text-[10px] bg-indigo-600 text-white px-3 py-1.5 rounded-xl font-black uppercase">+ Nouveau
              Compte</button>
          </div>
          <table class="w-full text-left">
            <thead class="bg-zinc-50 dark:bg-zinc-800/50 text-[10px] font-black uppercase text-zinc-400">
              <tr>
                <th class="px-6 py-4">Type</th>
                <th class="px-6 py-4">Nom / Code</th>
                <th class="px-6 py-4">Agent Assigné</th>
                <th class="px-6 py-4 text-center">Statut</th>
                <th class="px-6 py-4 text-right">Solde Actuel</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-zinc-100 dark:divide-zinc-800 text-xs">
              <tr v-for="acc in accounts" :key="acc.id"
                class="hover:bg-zinc-50 dark:hover:bg-zinc-800/30 transition-colors">
                <td class="px-6 py-4">
                  <span class="px-2 py-1 rounded text-[9px] font-black uppercase"
                    :class="acc.type === 'Banque' ? 'bg-blue-100 text-blue-600' : acc.type === 'Mobile' ? 'bg-amber-100 text-amber-600' : 'bg-purple-100 text-purple-600'">
                    {{ acc.type }}
                  </span>
                </td>
                <td class="px-6 py-4 font-bold dark:text-zinc-300">{{ acc.name }} <span
                    class="block text-[9px] font-normal text-zinc-500">{{ acc.code }}</span></td>
                <td class="px-6 py-4 text-zinc-500">{{ acc.agent || 'Direction' }}</td>
                <td class="px-6 py-4 text-center">
                  <span class="w-2 h-2 rounded-full inline-block"
                    :class="acc.isOpen ? 'bg-emerald-500' : 'bg-rose-500'"></span>
                </td>
                <td class="px-6 py-4 text-right font-mono font-black text-sm">{{ formatNum(acc.balance) }} $</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div v-if="activeTab === 'flux'" class="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in duration-500">
        <div
          class="lg:col-span-1 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-6 space-y-4">
          <h2 class="text-xs font-black uppercase tracking-widest mb-4">Enregistrer une opération</h2>

          <div>
            <label class="text-[10px] font-black text-zinc-400 uppercase">Type de flux</label>
            <select v-model="newOp.type"
              class="w-full mt-1 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-2.5 text-xs font-bold focus:ring-2 focus:ring-indigo-500 outline-none">
              <option value="entrée">📥 Entrée (Vente, Apport, Remboursement)</option>
              <option value="sortie">📤 Sortie (Paiement, Retrait, Achat)</option>
              <option value="transfert">🔄 Transfert Interne</option>
            </select>
          </div>

          <div>
            <label class="text-[10px] font-black text-zinc-400 uppercase">Compte Source / Caisse</label>
            <select v-model="newOp.source"
              class="w-full mt-1 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-2.5 text-xs font-bold outline-none">
              <option v-for="a in accounts" :key="a.id" :value="a.name">{{ a.name }} ({{ formatNum(a.balance) }}$)
              </option>
            </select>
          </div>

          <div v-if="newOp.type === 'transfert'">
            <label class="text-[10px] font-black text-zinc-400 uppercase">Compte Destination</label>
            <select
              class="w-full mt-1 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-2.5 text-xs font-bold outline-none">
              <option v-for="a in accounts" :key="a.id" :value="a.name">{{ a.name }}</option>
            </select>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="text-[10px] font-black text-zinc-400 uppercase">Montant ($)</label>
              <input type="number" v-model="newOp.amount"
                class="w-full mt-1 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-2.5 font-mono text-sm font-black outline-none focus:ring-2 focus:ring-indigo-600">
            </div>
            <div>
              <label class="text-[10px] font-black text-zinc-400 uppercase">Frais (Transfert)</label>
              <input type="number"
                class="w-full mt-1 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-2.5 font-mono text-sm outline-none">
            </div>
          </div>

          <button
            class="w-full py-3 bg-indigo-600 text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-lg shadow-indigo-200 dark:shadow-none hover:bg-indigo-700 transition-all">
            Valider l'opération
          </button>
        </div>

        <div
          class="lg:col-span-2 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
          <div class="px-6 py-4 border-b border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/30">
            <h2 class="text-xs font-black uppercase tracking-widest">Journal des mouvements récents</h2>
          </div>
          <table class="w-full text-left">
            <thead class="text-[9px] font-black uppercase text-zinc-400 border-b border-zinc-100 dark:border-zinc-800">
              <tr>
                <th class="px-6 py-3">Horodatage</th>
                <th class="px-6 py-3">Agent</th>
                <th class="px-6 py-3">Détails / Réf</th>
                <th class="px-6 py-3 text-right">Flux ($)</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-zinc-100 dark:divide-zinc-800 text-[11px]">
              <tr v-for="log in history" :key="log.id" class="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/20">
                <td class="px-6 py-3 text-zinc-400 font-mono">{{ log.time }}</td>
                <td class="px-6 py-3 font-bold uppercase">{{ log.agent }}</td>
                <td class="px-6 py-3 ">{{ log.desc }}</td>
                <td class="px-6 py-3 text-right font-black"
                  :class="log.amount > 0 ? 'text-emerald-500' : 'text-rose-500'">
                  {{ log.amount > 0 ? '+' : '' }}{{ formatNum(log.amount) }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div v-if="activeTab === 'audit'" class="max-w-3xl mx-auto animate-in fade-in duration-500">
        <div class="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
          <div
            class="p-6 border-b border-zinc-100 dark:border-zinc-800 bg-zinc-900 text-white flex justify-between items-center">
            <h2 class="text-sm font-black uppercase tracking-widest ">Clôture de Caisse & Inspection</h2>
            <span class="text-[10px] font-bold px-2 py-1 bg-white/10 rounded">SÉCURISÉ</span>
          </div>

          <div class="p-6 space-y-6">
            <div class="grid grid-cols-2 gap-6">
              <div>
                <label class="text-[10px] font-black text-zinc-400 uppercase">Sélectionner la Caisse</label>
                <select v-model="audit.caisse"
                  class="w-full mt-1 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-3 text-xs font-bold outline-none">
                  <option v-for="a in accounts" :key="a.id" :value="a">{{ a.name }}</option>
                </select>
              </div>
              <div>
                <label class="text-[10px] font-black text-zinc-400 uppercase">Mot de passe de clôture</label>
                <input type="password"
                  class="w-full mt-1 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl p-3 text-sm outline-none focus:ring-2 focus:ring-rose-500">
              </div>
            </div>

            <div
              class="grid grid-cols-1 md:grid-cols-2 gap-6 py-6 border-y border-zinc-100 dark:border-zinc-800 border-dashed">
              <div class="text-center p-4">
                <p class="text-[10px] font-black text-zinc-400 uppercase mb-2">Solde Théorique (Système)</p>
                <p class="text-3xl font-mono font-black text-zinc-400">{{ formatNum(audit.caisse?.balance || 0) }} $</p>
              </div>
              <div
                class="text-center p-4 bg-zinc-50 dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700">
                <p class="text-[10px] font-black text-indigo-600 uppercase mb-2">Montant Physique Réel</p>
                <input type="number" v-model="audit.physique" placeholder="0.00"
                  class="w-full bg-transparent text-center text-3xl font-mono font-black text-indigo-600 outline-none">
              </div>
            </div>

            <div v-if="audit.physique !== null" class="p-6 rounded-xl border"
              :class="auditDiff === 0 ? 'bg-emerald-50 border-emerald-200 dark:bg-emerald-900/10' : 'bg-rose-50 border-rose-200 dark:bg-rose-900/10'">
              <div class="flex justify-between items-center mb-4">
                <span class="text-[10px] font-black uppercase tracking-widest"
                  :class="auditDiff === 0 ? 'text-emerald-600' : 'text-rose-600'">Écart de Caisse</span>
                <span class="font-mono font-black text-xl"
                  :class="auditDiff === 0 ? 'text-emerald-600' : 'text-rose-600'">{{ formatNum(auditDiff) }} $</span>
              </div>
              <div v-if="auditDiff !== 0" class="text-[10px] font-bold text-rose-500 uppercase flex justify-between">
                <span>Pénalité sur écart (10%)</span>
                <span>{{ formatNum(Math.abs(auditDiff * 0.1)) }} $</span>
              </div>
            </div>

            <button
              class="w-full py-4 bg-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 text-white rounded-xl text-xs font-black uppercase tracking-[0.2em] shadow-xl hover:scale-[1.01] transition-all">
              Confirmer la Clôture & Archiver
            </button>
          </div>
        </div>
      </div>

    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, computed } from 'vue';
import AdminLayout from '@/components/layout/AdminLayout.vue';

const activeTab = ref('dashboard');
const tresoTabs = [
  { id: 'dashboard', label: '📊 Tableau de Bord' },
  { id: 'flux', label: '💸 Mouvements' },
  { id: 'audit', label: '🔒 Audit & Clôture' }
];

// --- DONNÉES SIMULÉES ---
const globalBalances = [
  { label: 'Total Caisses & Petty', amount: 12450.50, in: 4500, out: 1200, color: 'text-purple-600' },
  { label: 'Total Banques (TMB)', amount: 85200.00, in: 12000, out: 8000, color: 'text-blue-600' },
  { label: 'Total Mobile Money', amount: 3105.20, in: 950, out: 400, color: 'text-amber-600' },
];

const accounts = ref([
  { id: 1, type: 'Caisse', name: 'Caisse Centrale HQ', code: 'CASH-01', agent: 'Jean-Luc K.', balance: 8500, isOpen: true },
  { id: 2, type: 'Caisse', name: 'Petty Cash Marketing', code: 'PC-MKT', agent: 'Sarah M.', balance: 450, isOpen: true },
  { id: 3, type: 'Banque', name: 'TMB - Compte $', code: 'TMB-12778', agent: null, balance: 85200, isOpen: true },
  { id: 4, type: 'Mobile', name: 'M-Pesa Business', code: '08122...99', agent: 'Trésorerie', balance: 1205.20, isOpen: false },
]);

const history = [
  { id: 101, time: '08:15', agent: 'Jean-Luc K.', desc: 'Vente Cash Boutique Goma', amount: 1200 },
  { id: 102, time: '10:30', agent: 'Sarah M.', desc: 'Transport Marketing (Petty)', amount: -45 },
  { id: 103, time: '11:45', agent: 'Trésorerie', desc: 'Approvisionnement M-Pesa via TMB', amount: 2500 },
];

// --- LOGIQUE OPÉRATIONS ---
const newOp = ref({ type: 'entrée', source: '', amount: 0 });

// --- LOGIQUE AUDIT ---
const audit = ref({ caisse: null, physique: null });
const auditDiff = computed(() => {
  if (audit.value.physique === null || !audit.value.caisse) return 0;
  return audit.value.physique - audit.value.caisse.balance;
});

const formatNum = (v) => new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 2 }).format(v || 0);
</script>

<style scoped>
@keyframes fade-in {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}

.animate-in {
  animation-fill-mode: both;
}

.fade-in {
  animation-name: fade-in;
}
</style>
