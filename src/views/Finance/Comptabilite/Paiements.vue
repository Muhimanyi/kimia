<template>
  <AdminLayout>
    <div class="p-6 bg-slate-50/50 dark:bg-gray-950/50 min-h-screen backdrop-blur-sm pb-20">

      <!-- Header Section -->
      <div class="mb-10 flex flex-col md:flex-row justify-between items-end gap-8 animate-fade-in">
        <div class="relative">
          <div
            class="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-amani-primary to-amani-accent rounded-full hidden md:block">
          </div>
          <h1 class="text-3xl font-black text-slate-800 dark:text-white uppercase tracking-tighter ">
            Gestion des <span class="text-amani-primary">Paiements</span>
          </h1>
          <p class="text-[11px] text-slate-500 font-black uppercase tracking-[0.2em] mt-1 ml-1 flex items-center gap-2">
            <CreditCardIcon class="w-3 h-3 text-amani-primary" />
            Règlement Factures & Bons de Sortie Caisse
          </p>

          <!-- Tabs Modernization -->
          <div
            class="flex gap-2 mt-8 bg-white/70 dark:bg-gray-900/70 backdrop-blur-md p-1.5 rounded-xl border border-white/20 dark:border-gray-800 shadow-xl w-fit">
            <button v-for="tab in tabs" :key="tab.id" @click="activeTab = tab.id"
              :class="tabClass(activeTab === tab.id)">
              {{ tab.label }}
            </button>
          </div>
        </div>

        <div class="flex gap-4 animate-fade-in-right">
          <div
            class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl p-8 rounded-xl border border-white/20 dark:border-gray-800 shadow-2xl relative overflow-hidden group">
            <div class="absolute -right-4 -top-4 opacity-5 group-hover:scale-110 transition-transform duration-700">
              <BanknoteIcon class="w-24 h-24 text-rose-500" />
            </div>
            <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ">Total à Régler</p>
            <p class="text-3xl font-black text-rose-600 tabular-nums">{{ totalToPay }} $</p>
          </div>
        </div>
      </div>

      <!-- MAIN CONTENT: TABLE OF INVOICES -->
      <main v-if="activeTab === 'pending'" class="animate-fade-in">
        <div
          class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800/50 shadow-2xl overflow-hidden">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr
                class="bg-slate-50/50 dark:bg-gray-800/50 text-slate-400 font-black uppercase text-[10px] tracking-widest  border-b border-slate-100 dark:border-gray-800">
                <th class="px-10 py-6">Référence Facture</th>
                <th class="px-10 py-6">Fournisseur</th>
                <th class="px-10 py-6">Date d'émission</th>
                <th class="px-10 py-6">Montant Dû</th>
                <th class="px-10 py-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-50 dark:divide-gray-800/50">
              <tr v-for="inv in unpaidInvoices" :key="inv.id"
                class="group hover:bg-amani-primary/[0.02] transition-all duration-300">
                <td class="px-10 py-6">
                  <div class="flex items-center gap-4">
                    <div
                      class="p-2.5 bg-amani-primary/10 rounded-xl group-hover:bg-amani-primary transition-colors duration-300">
                      <FileTextIcon
                        class="w-4 h-4 text-amani-primary group-hover:text-white transition-colors duration-300" />
                    </div>
                    <span class="text-sm font-black uppercase  tracking-tight text-slate-800 dark:text-white">{{
                      inv.number }}</span>
                  </div>
                </td>
                <td class="px-10 py-6">
                  <div class="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-tight ">{{
                    getSupplierName(inv.supplierId) }}</div>
                  <div class="text-[9px] text-slate-400 font-black uppercase mt-1">Fournisseur Partenaire</div>
                </td>
                <td class="px-10 py-6">
                  <div class="flex items-center gap-2 text-xs font-bold text-slate-400">
                    <CalendarIcon class="w-3 h-3" />
                    {{ inv.date }}
                  </div>
                </td>
                <td class="px-10 py-6">
                  <span class="text-lg font-black  tracking-tighter text-amani-primary tabular-nums">{{ inv.total
                  }} $</span>
                </td>
                <td class="px-10 py-6 text-right">
                  <button @click="openPaymentModal(inv)"
                    class="group px-6 py-3 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl hover:bg-amani-primary transition-all duration-300 active:scale-95 flex items-center gap-2 ml-auto">
                    <span>Émettre Bon de Sortie</span>
                    <ArrowRightIcon class="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </button>
                </td>
              </tr>
              <tr v-if="unpaidInvoices.length === 0">
                <td colspan="5" class="px-10 py-32 text-center">
                  <div class="flex flex-col items-center gap-6 opacity-20">
                    <div
                      class="w-24 h-24 bg-emerald-500 rounded-full flex items-center justify-center text-white text-5xl">
                      ✓</div>
                    <p class="text-xl font-black uppercase  tracking-widest text-slate-500">Toutes les factures
                      sont réglées</p>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>

      <!-- CONTENT: PAYMENT HISTORY -->
      <main v-if="activeTab === 'history'" class="animate-fade-in grid grid-cols-1 md:grid-cols-2 gap-6">
        <div v-for="pay in payments" :key="pay.id"
          class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl p-8 rounded-xl border border-white/20 dark:border-gray-800 shadow-2xl group hover:border-emerald-500/50 transition-all duration-500 relative overflow-hidden">
          <div class="absolute -right-10 -bottom-10 opacity-5 group-hover:scale-110 transition-transform duration-700">
            <CheckCircle2Icon class="w-48 h-48 text-emerald-500" />
          </div>

          <div class="flex justify-between items-start mb-8 relative z-10">
            <div class="flex items-center gap-5">
              <div
                class="w-14 h-14 bg-emerald-500 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:rotate-12 transition-transform duration-500">
                <CheckIcon class="w-6 h-6 text-white" />
              </div>
              <div>
                <div class="flex items-center gap-3">
                  <p class="text-[10px] font-black uppercase text-emerald-500 tracking-widest ">{{ pay.id }}</p>
                  <div class="w-1 h-1 rounded-full bg-slate-300"></div>
                  <p class="text-[10px] font-black uppercase text-slate-400 tracking-widest ">{{ pay.date }}</p>
                </div>
                <h3 class="text-lg font-black uppercase  tracking-tighter text-slate-800 dark:text-white mt-1">{{
                  pay.description }}</h3>
              </div>
            </div>
            <span
              class="px-4 py-1.5 bg-emerald-500/10 text-emerald-600 rounded-xl text-[9px] font-black uppercase tracking-widest border border-emerald-500/20 shadow-sm">Confirmé</span>
          </div>

          <div class="flex justify-between items-end relative z-10">
            <div class="space-y-1">
              <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest ">Méthode de règlement</p>
              <div class="flex items-center gap-2 px-3 py-1 bg-slate-100 dark:bg-gray-800 rounded-lg w-fit">
                <WalletIcon class="w-3 h-3 text-slate-500" />
                <span class="text-[10px] font-black uppercase text-slate-700 dark:text-slate-300">{{ pay.method
                }}</span>
              </div>
            </div>
            <div class="text-right">
              <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest  mb-1">Montant Décaissé</p>
              <p class="text-3xl font-black  tracking-tighter text-emerald-500 tabular-nums">{{ pay.amount }} $
              </p>
            </div>
          </div>
        </div>

        <div v-if="payments.length === 0" class="col-span-full py-32 text-center opacity-20">
          <div class="flex flex-col items-center gap-6">
            <ClockIcon class="w-20 h-20 text-slate-500" />
            <p class="text-xl font-black uppercase  tracking-widest text-slate-500">Aucun historique de paiement
            </p>
          </div>
        </div>
      </main>

      <!-- PAYMENT MODAL (Modern Side Panel) -->
      <Transition name="slide-side">
        <div v-if="showPaymentModal"
          class="fixed inset-y-0 right-0 w-full sm:w-[500px] bg-white/95 dark:bg-gray-900/95 backdrop-blur-2xl shadow-[-50px_0_100px_rgba(0,0,0,0.1)] z-50 flex flex-col border-l border-white/20 dark:border-gray-800 overflow-hidden">

          <div class="p-10 flex-1 custom-scrollbar overflow-y-auto space-y-12">
            <header class="flex justify-between items-center relative">
              <div class="absolute -left-10 top-1/2 -translate-y-1/2 w-1 h-10 bg-amani-primary rounded-full"></div>
              <div>
                <h2 class="text-3xl font-black uppercase  tracking-tighter text-slate-800 dark:text-white">Bon de
                  Sortie <span class="text-amani-primary">Caisse</span></h2>
                <p class="text-[10px] font-black uppercase text-slate-400 tracking-widest mt-1">Validation de règlement
                  fournisseur</p>
              </div>
              <button @click="showPaymentModal = false"
                class="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-gray-800 transition-colors group">
                <XIcon class="w-5 h-5 text-slate-400 group-hover:rotate-90 transition-transform duration-300" />
              </button>
            </header>

            <!-- Invoice Details Card -->
            <div
              class="bg-gradient-to-br from-amani-primary to-indigo-700 p-8 rounded-xl text-white shadow-2xl shadow-amani-primary/30 relative overflow-hidden group">
              <div class="absolute -right-8 -top-8 opacity-10 group-hover:scale-110 transition-transform duration-700">
                <ReceiptIcon class="w-48 h-48" />
              </div>

              <div class="space-y-6 relative z-10">
                <div class="flex justify-between items-center border-b border-white/20 pb-4">
                  <div>
                    <p class="text-[9px] font-black uppercase opacity-60 tracking-widest mb-1 ">N° Facture</p>
                    <p class="text-lg font-black uppercase tracking-tight ">{{ selectedInvoice?.number }}</p>
                  </div>
                  <div class="text-right">
                    <p class="text-[9px] font-black uppercase opacity-60 tracking-widest mb-1 ">Date d'émission
                    </p>
                    <p class="text-sm font-bold opacity-90">{{ selectedInvoice?.date }}</p>
                  </div>
                </div>

                <div>
                  <p class="text-[9px] font-black uppercase opacity-60 tracking-widest mb-1 ">Fournisseur</p>
                  <p class="text-xl font-black uppercase tracking-tight ">{{
                    getSupplierName(selectedInvoice?.supplierId) }}</p>
                </div>

                <div class="pt-4 flex justify-between items-end">
                  <div>
                    <p class="text-[9px] font-black uppercase opacity-60 tracking-widest mb-1 ">Solde Total Dû</p>
                    <p class="text-4xl font-black  tracking-tighter tabular-nums">{{ selectedInvoice?.total }} $
                    </p>
                  </div>
                  <div class="p-3 bg-white/20 rounded-2xl backdrop-blur-md">
                    <ShieldCheckIcon class="w-6 h-6" />
                  </div>
                </div>
              </div>
            </div>

            <!-- Form Fields -->
            <div class="space-y-8 animate-fade-in-bottom" style="animation-delay: 0.1s">
              <div class="group">
                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-4 mb-3 block ">Mode de
                  Règlement</label>
                <div class="relative">
                  <WalletIcon
                    class="w-4 h-4 absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-amani-primary transition-colors" />
                  <select v-model="paymentForm.method"
                    class="w-full pl-14 pr-6 py-4 bg-slate-100/50 dark:bg-gray-800/50 border border-transparent focus:border-amani-primary focus:bg-white dark:focus:bg-gray-900 rounded-xl text-[11px] font-black uppercase transition-all outline-none appearance-none cursor-pointer">
                    <option value="Virement Chèque">Virement Chèque</option>
                    <option value="Espèces">Espèces (Caisse)</option>
                    <option value="Prélèvement">Prélèvement</option>
                  </select>
                  <ChevronDownIcon
                    class="w-4 h-4 absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                </div>
              </div>

              <div class="group">
                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-4 mb-3 block ">Note /
                  Observation</label>
                <div class="relative">
                  <MessageSquareIcon
                    class="w-4 h-4 absolute left-5 top-5 text-slate-400 group-focus-within:text-amani-primary transition-colors" />
                  <textarea v-model="paymentForm.description" rows="4"
                    class="w-full pl-14 pr-6 py-5 bg-slate-100/50 dark:bg-gray-800/50 border border-transparent focus:border-amani-primary focus:bg-white dark:focus:bg-gray-900 rounded-xl text-[11px] font-bold uppercase transition-all outline-none resize-none"
                    placeholder="Précisez le motif du règlement ou références bancaires..."></textarea>
                </div>
              </div>
            </div>
          </div>

          <!-- Bottom Action Button -->
          <div class="p-10 bg-slate-50 dark:bg-gray-800/50 border-t border-slate-100 dark:border-gray-800">
            <button @click="confirmPayment"
              class="w-full py-5 bg-amani-primary text-white rounded-xl font-black text-[11px] uppercase tracking-[0.2em] shadow-2xl shadow-amani-primary/30 hover:bg-slate-900 transition-all active:scale-95 flex items-center justify-center gap-4 group ">
              <span class="group-hover:translate-x-1 transition-transform">Valider le Règlement & Émettre BS</span>
              <CheckCircle2Icon class="w-5 h-5 group-hover:scale-110 transition-transform" />
            </button>
          </div>
        </div>
      </Transition>

      <div v-if="showPaymentModal" @click="showPaymentModal = false"
        class="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-40 transition-opacity"></div>

    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, computed, reactive, onMounted } from 'vue';
import AdminLayout from '@/components/layout/AdminLayout.vue';
import { useProcurementStore } from '@/composables/useProcurementStore';
import {
  CreditCardIcon, BanknoteIcon, FileTextIcon, CalendarIcon,
  ArrowRightIcon, CheckCircle2Icon, CheckIcon, WalletIcon,
  ClockIcon, XIcon, ReceiptIcon, ShieldCheckIcon,
  ChevronDownIcon, MessageSquareIcon
} from 'lucide-vue-next';

const store = useProcurementStore();
const { invoices, payments, addPayment, recordInvoice } = store;

const tabs = [
  { id: 'pending', label: 'Factures à Régler' },
  { id: 'history', label: 'Bons de Sortie émis' }
];
const activeTab = ref('pending');

const tabClass = (isActive) => [
  'px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.15em] transition-all duration-500 ',
  isActive
    ? 'bg-slate-900 text-white shadow-2xl shadow-slate-900/20 scale-105 relative z-10'
    : 'text-slate-400 hover:text-amani-primary hover:bg-slate-50 dark:hover:bg-gray-800'
];

const unpaidInvoices = computed(() => invoices.value.filter(i => i.status !== 'paid'));
const totalToPay = computed(() => unpaidInvoices.value.reduce((sum, i) => sum + i.total, 0));

// Suppliers mock
const mockSuppliers = [
  { id: 'SUP-01', nom: 'Mombasa Logistics Group' },
  { id: 'SUP-02', nom: 'Kivu Building Materials' },
  { id: 'SUP-03', nom: 'Rwanda Steel Ind.' }
];
const getSupplierName = (id) => mockSuppliers.find(s => s.id === id)?.nom || 'Partenaire Inconnu';

// Payment Interaction
const showPaymentModal = ref(false);
const selectedInvoice = ref(null);
const paymentForm = reactive({
  method: 'Virement Chèque',
  description: ''
});

// --- SIMULATION DATA ---
onMounted(() => {
  const hasUnpaid = invoices.value.some(i => i.status === 'unpaid');
  if (!hasUnpaid) {
    const simInv = {
      id: 'INV-SIM-99',
      number: 'FAC-2024-0042',
      date: '2026-04-10',
      orderId: 'BC-8812',
      supplierId: 'SUP-01',
      items: [{ id: 'S1', name: 'Pièces de Rechange Broyeur', qty: 5, unit: 'Unité', price: 1200, total: 6000 }],
      total: 6000,
      status: 'unpaid'
    };
    recordInvoice(simInv);

    const simInv2 = {
      id: 'INV-SIM-101',
      number: 'FAC-2024-0088',
      date: '2026-04-11',
      orderId: 'BC-8855',
      supplierId: 'SUP-03',
      items: [{ id: 'S3', name: 'Service Maintenance Réseau', qty: 1, unit: 'Forfait', price: 450, total: 450 }],
      total: 450,
      status: 'unpaid'
    };
    recordInvoice(simInv2);
  }

  if (payments.value.length === 0) {
    const simPay = {
      id: 'BS-4421',
      date: '2026-04-05',
      amount: 1250,
      referenceId: 'INV-PREV-01',
      method: 'Virement Chèque',
      description: 'Solde Facture Materiel Bureau - Global Materials'
    };
    addPayment(simPay);
  }
});

const openPaymentModal = (inv) => {
  selectedInvoice.value = inv;
  paymentForm.description = `Règlement de la facture Nº ${inv.number} - ${getSupplierName(inv.supplierId)}`;
  showPaymentModal.value = true;
};

const confirmPayment = () => {
  if (!selectedInvoice.value) return;

  const pay = {
    id: `BS-${Date.now().toString().slice(-6)}`,
    date: new Date().toISOString().split('T')[0],
    amount: selectedInvoice.value.total,
    referenceId: selectedInvoice.value.id,
    method: paymentForm.method,
    description: paymentForm.description
  };

  addPayment(pay);
  showPaymentModal.value = false;
  activeTab.value = 'history';
};
</script>

<style scoped>
.slide-side-enter-active,
.slide-side-leave-active {
  transition: all 0.6s cubic-bezier(0.33, 1, 0.68, 1);
}

.slide-side-enter-from,
.slide-side-leave-to {
  transform: translateX(100%);
  opacity: 0;
}

.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.05);
  border-radius: 10px;
}
</style>
