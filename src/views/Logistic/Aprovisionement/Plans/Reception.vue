<template>
  <div class="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
    <div
      class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl p-10 shadow-2xl border border-white dark:border-slate-800 relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.03] to-transparent pointer-events-none"></div>

      <div class="flex flex-col xl:flex-row justify-between items-start xl:items-center mb-16 gap-8 relative z-10">
        <div>
          <div class="flex items-center gap-4 mb-4">
            <div
              class="w-14 h-14 bg-emerald-500 text-white rounded-2xl flex items-center justify-center shadow-3xl shadow-emerald-500/20">
              <PackageCheck class="w-8 h-8" />
            </div>
            <h2
              class="text-4xl font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none">
              Conciliation <span class="text-emerald-500">& Réception</span></h2>
          </div>
          <p class="text-[11px] text-slate-400 uppercase font-black tracking-[0.3em] font-poppins ml-1">Vérification
            physique & matching financier 3-way</p>
        </div>
        <div class="text-right">
          <div
            class="px-6 py-3 bg-emerald-500/10 text-emerald-500 rounded-xl border border-emerald-500/20 text-[10px] font-black uppercase tracking-widest font-poppins">
            En Attente : {{ pendingReceptions.length }} dossiers prioritaires
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 gap-8 relative z-10">
        <!-- List of pending orders -->
        <div v-if="!selectedPO" class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div v-for="po in pendingReceptions" :key="po.id" @click="selectPO(po)"
            class="bg-white dark:bg-slate-800 p-8 rounded-xl group hover:shadow-3xl transition-all border border-slate-100 dark:border-slate-700 flex items-center gap-8 cursor-pointer relative overflow-hidden hover:scale-[1.02] active:scale-95 shadow-xl">
            <div class="absolute -right-6 -bottom-6 opacity-5 group-hover:scale-125 transition-transform">
              <Truck class="w-32 h-32 text-emerald-500" />
            </div>

            <div
              class="w-20 h-20 bg-slate-900 text-white rounded-2xl flex items-center justify-center text-3xl font-black font-poppins shadow-2xl border border-white/10 shrink-0 group-hover:bg-emerald-500 transition-colors">
              BC
            </div>

            <div class="min-w-0 flex-1">
              <p class="text-[10px] text-emerald-500 font-black uppercase tracking-widest font-poppins mb-2">{{ po.id }}
              </p>
              <h2
                class="text-2xl font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins leading-none truncate mb-4">
                {{ po.number }}</h2>
              <div class="flex items-center gap-4">
                <span
                  class="px-3 py-1 bg-slate-50 dark:bg-slate-900 text-slate-400 rounded-lg text-[9px] font-black uppercase tracking-widest">{{
                    po.items.length }} Articles</span>
                <span
                  class="px-3 py-1 bg-amani-accent/10 text-amani-accent border border-amani-accent/20 rounded-lg text-[9px] font-black uppercase tracking-widest">{{
                  po.status }}</span>
              </div>
            </div>
          </div>

          <div v-if="pendingReceptions.length === 0"
            class="col-span-full py-32 text-center border-4 border-dashed border-slate-100 dark:border-slate-800 rounded-xl">
            <Ship class="w-24 h-24 mx-auto text-slate-100 mb-8" />
            <p class="text-xs font-black uppercase tracking-[0.5em] text-slate-300">Aucun flux en attente de
              déchargement</p>
          </div>
        </div>

        <!-- Detail of selected order -->
        <div v-else class="space-y-10 animate-in slide-in-from-bottom-6 duration-1000">
          <div
            class="flex flex-col lg:flex-row justify-between items-start lg:items-center bg-slate-900 text-white p-10 rounded-2xl gap-10 shadow-3xl relative overflow-hidden">
            <div class="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-transparent"></div>
            <div class="flex items-center gap-10 relative z-10 w-full lg:w-auto">
              <button @click="closePO"
                class="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center hover:bg-white text-slate-900 transition-all shadow-2xl active:scale-90 shrink-0 group">
                <ArrowLeft class="w-8 h-8 group-hover:-translate-x-2 transition-transform" />
              </button>
              <div class="min-w-0">
                <h3 class="text-4xl font-black uppercase tracking-tighter font-poppins leading-none mb-4">{{
                  selectedPO.number }}</h3>
                <div class="flex items-center gap-4">
                  <div class="flex items-center gap-2 text-[10px] text-white/40 uppercase font-black tracking-widest">
                    <Building2 class="w-4 h-4 text-emerald-500" /> {{ getSupplierName(selectedPO.supplierId) }}
                  </div>
                  <div class="h-3 w-px bg-white/10"></div>
                  <span
                    class="px-4 py-1 bg-emerald-500 text-[9px] font-black uppercase rounded-lg tracking-widest font-poppins shadow-xl">Procurement
                    Stream</span>
                </div>
              </div>
            </div>

            <div
              class="flex gap-12 text-right relative z-10 w-full lg:w-auto justify-end border-t lg:border-t-0 lg:border-l border-white/10 pt-8 lg:pt-0 lg:pl-12">
              <div class="space-y-2">
                <p class="text-[10px] uppercase font-black text-white/40 tracking-widest font-poppins">Date BC</p>
                <p class="text-2xl font-black font-poppins text-emerald-400 tracking-tighter leading-none">{{
                  selectedPO.date }}</p>
              </div>
              <div class="space-y-2">
                <p class="text-[10px] uppercase font-black text-white/40 tracking-widest font-poppins">Valeur Dossier
                </p>
                <p class="text-2xl font-black font-poppins text-sky-400 tracking-tighter leading-none">{{
                  selectedPO.total.toLocaleString() }} <span class="text-xs">$</span></p>
              </div>
            </div>
          </div>

          <div
            class="bg-white dark:bg-slate-900 rounded-xl shadow-3xl border border-white dark:border-slate-800 overflow-hidden group/table">
            <div
              class="p-8 bg-slate-50 dark:bg-slate-950 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
              <div class="flex items-center gap-4">
                <div class="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                <h4 class="text-[11px] font-black uppercase tracking-[0.3em] text-slate-500 font-poppins">Matching 3-Way
                  : BC vs Facture vs Réception Réelle</h4>
              </div>
              <button @click="markAllConform"
                class="px-6 py-3 bg-emerald-500 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl font-poppins flex items-center gap-3">
                <CheckCircle class="w-4 h-4" /> Certification de conformité totale
              </button>
            </div>

            <div class="overflow-x-auto custom-scrollbar">
              <table class="w-full text-left border-collapse min-w-[1500px]">
                <thead>
                  <tr
                    class="text-slate-400 text-[10px] font-black uppercase tracking-widest bg-slate-50/50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-800 text-center font-poppins">
                    <th rowspan="2"
                      class="p-8 text-left border-r border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 sticky left-0 z-20">
                      Article & Spécifications</th>
                    <th colspan="3"
                      class="p-5 border-r border-slate-100 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-800/20">
                      Bon de Commande (BC)</th>
                    <th colspan="3"
                      class="p-5 border-r border-slate-100 dark:border-slate-800 bg-blue-50/20 dark:bg-blue-900/10">
                      Facture Fournisseur</th>
                    <th colspan="4" class="p-5 bg-emerald-500/5 dark:bg-emerald-900/10">Bon de Réception (BR)</th>
                  </tr>
                  <tr
                    class="text-[9px] font-black uppercase tracking-tighter border-b border-slate-100 dark:border-slate-800 text-center font-poppins">
                    <th class="p-5 bg-slate-100/30 dark:bg-slate-800/10 text-slate-500">Qté</th>
                    <th class="p-5 bg-slate-100/30 dark:bg-slate-800/10 text-slate-500">P.U.</th>
                    <th
                      class="p-5 border-r border-slate-100 dark:border-slate-800 bg-slate-100/30 dark:bg-slate-800/10 text-slate-500">
                      Total</th>

                    <th class="p-5 bg-blue-50/10 dark:bg-blue-900/5 text-blue-600">Qté Fact.</th>
                    <th class="p-5 bg-blue-50/10 dark:bg-blue-900/5 text-blue-600">P.U. Fact.</th>
                    <th
                      class="p-5 border-r border-slate-100 dark:border-slate-800 bg-blue-50/10 dark:bg-blue-900/5 text-blue-600">
                      Total Fact.</th>

                    <th class="p-5 bg-emerald-500/10 text-emerald-600">Qté Réelle</th>
                    <th class="p-5 bg-emerald-500/10 text-emerald-600">P.U.</th>
                    <th class="p-5 bg-emerald-500/10 text-emerald-600">Écart</th>
                    <th class="p-5 bg-emerald-500/10 text-emerald-600">Observations</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                  <tr v-for="(item, idx) in receptionChecklist" :key="item.id"
                    class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-all duration-300">

                    <td
                      class="p-8 border-r border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 sticky left-0 z-10">
                      <div class="flex items-center gap-5">
                        <div
                          class="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center font-black font-poppins text-slate-400 text-xs shadow-inner">
                          {{ (idx + 1).toString().padStart(2, '0') }}
                        </div>
                        <div>
                          <p
                            class="text-sm font-black uppercase tracking-tighter text-slate-800 dark:text-white leading-none mb-2 font-poppins">
                            {{ item.name }}</p>
                          <p class="text-[9px] text-slate-400 font-black uppercase tracking-widest">REF: {{ item.id }}
                          </p>
                        </div>
                      </div>
                    </td>

                    <!-- Section: BC -->
                    <td class="p-5 text-center font-black text-slate-600 font-poppins text-xs">{{ item.qtyOrdered }}
                    </td>
                    <td class="p-5 text-right font-black text-slate-400 font-poppins text-xs">{{
                      item.price.toLocaleString() }}$</td>
                    <td
                      class="p-5 text-right font-black text-slate-900 dark:text-slate-300 border-r border-slate-100 dark:border-slate-800 font-poppins text-xs bg-slate-50/30 dark:bg-slate-800/5 ">
                      {{ (item.qtyOrdered * item.price).toLocaleString() }}$
                    </td>

                    <!-- Section: Facture -->
                    <td class="p-5 text-center bg-blue-50/10 dark:bg-blue-900/5">
                      <input type="number" v-model.number="item.qtyInvoice"
                        class="w-20 bg-white dark:bg-slate-800 border-2 border-blue-100 dark:border-blue-900/40 rounded-xl p-2 text-center font-black text-blue-600 outline-none focus:border-blue-400 transition-all font-poppins" />
                    </td>
                    <td class="p-5 text-right bg-blue-50/10 dark:bg-blue-900/5">
                      <div class="relative">
                        <input type="number" v-model.number="item.priceInvoice"
                          class="w-24 bg-white dark:bg-slate-800 border-2 border-blue-100 dark:border-blue-900/40 rounded-xl p-2 text-right font-black text-blue-600 outline-none focus:border-blue-400 transition-all font-poppins pr-6" />
                        <span class="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-blue-300">$</span>
                      </div>
                    </td>
                    <td
                      class="p-5 text-right font-black text-blue-600 bg-blue-50/20 dark:bg-blue-900/10 border-r border-slate-100 dark:border-slate-800 font-poppins text-xs ">
                      {{ (item.qtyInvoice * item.priceInvoice).toLocaleString() }}$
                    </td>

                    <!-- Section: BR -->
                    <td class="p-5 bg-emerald-500/5 dark:bg-emerald-900/5">
                      <div
                        class="flex items-center justify-center bg-white dark:bg-slate-800 border-2 border-slate-900 rounded-xl shadow-xl overflow-hidden h-12 w-32">
                        <button @click="decrement(item)"
                          class="w-10 h-full hover:bg-slate-900 hover:text-white transition-all text-sm font-black">-</button>
                        <input type="number" v-model.number="item.qtyReceived"
                          class="flex-1 text-center bg-transparent font-black text-emerald-600 outline-none text-sm font-poppins" />
                        <button @click="increment(item)"
                          class="w-10 h-full hover:bg-slate-900 hover:text-white transition-all text-sm font-black">+</button>
                      </div>
                    </td>
                    <td
                      class="p-5 text-right font-black text-emerald-500 font-poppins text-xs bg-emerald-500/5 dark:bg-emerald-900/5">
                      {{ item.price.toLocaleString() }}$
                    </td>
                    <td class="p-5 text-center bg-emerald-500/5 dark:bg-emerald-900/5">
                      <div
                        :class="item.qtyReceived === item.qtyOrdered ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-rose-500/10 text-rose-500 border-rose-500/20'"
                        class="px-3 py-1.5 rounded-xl text-[10px] font-black tracking-widest border font-poppins">
                        {{ item.qtyReceived - item.qtyOrdered >= 0 ? '+' : '' }}{{ item.qtyReceived - item.qtyOrdered }}
                      </div>
                    </td>
                    <td class="p-5 bg-emerald-500/5 dark:bg-emerald-900/5 min-w-[200px]">
                      <input type="text" v-model="item.observation" placeholder="Observations..."
                        class="w-full bg-white dark:bg-slate-800 border-2 border-emerald-100 dark:border-emerald-900/30 rounded-xl p-3 text-[10px] font-black uppercase tracking-widest outline-none focus:border-emerald-500 transition-all dark:text-white" />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div
              class="p-12 bg-slate-950 dark:bg-black flex flex-col xl:flex-row justify-between items-center gap-10 relative overflow-hidden">
              <div class="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-transparent"></div>
              <div class="flex flex-col xl:flex-row items-stretch gap-10 w-full xl:w-auto relative z-10">

                <div class="bg-white/5 p-8 rounded-2xl border border-white/10 w-full xl:w-[450px] shadow-3xl">
                  <div class="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
                    <label
                      class="text-[10px] font-black uppercase text-white/30 tracking-[0.3em] font-poppins">Documents
                      Externes & Refs</label>
                    <button @click="addDocRef"
                      class="w-8 h-8 rounded-xl bg-amani-primary text-white flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-xl">
                      <Plus class="w-5 h-5" />
                    </button>
                  </div>

                  <div class="space-y-4 max-h-[180px] overflow-y-auto pr-3 custom-scrollbar">
                    <div class="grid grid-cols-2 gap-4">
                      <div class="space-y-2">
                        <p class="text-[8px] font-black text-white/20 uppercase tracking-widest ml-2">Date Réception</p>
                        <input type="date" v-model="receptionDate"
                          class="w-full bg-slate-900 text-white border-2 border-white/5 rounded-xl p-4 text-[11px] font-black uppercase outline-none focus:border-amani-primary transition-all shadow-inner appearance-none h-14" />
                      </div>
                      <div class="space-y-2">
                        <p class="text-[8px] font-black text-white/20 uppercase tracking-widest ml-2">Réf Facture
                          Fournisseur</p>
                        <input type="text" v-model="receptionRef" placeholder="FACT-XXXX"
                          class="w-full bg-slate-900 text-white border-2 border-white/5 rounded-xl p-4 text-[11px] font-black uppercase outline-none focus:border-amani-primary transition-all shadow-inner h-14" />
                      </div>
                    </div>

                    <div v-for="(doc, dIdx) in externalDocs" :key="dIdx"
                      class="flex gap-3 animate-in slide-in-from-right-4 duration-500 group/doc">
                      <input type="text" v-model="doc.label" placeholder="Type (Packing List...)"
                        class="flex-[2] bg-slate-900 text-white border-2 border-white/5 rounded-xl p-4 text-[10px] font-black uppercase focus:border-emerald-500 transition-all shadow-inner h-14" />
                      <input type="text" v-model="doc.ref" placeholder="N° Réf"
                        class="flex-1 bg-slate-900 text-white border-2 border-white/5 rounded-xl p-4 text-[10px] font-black uppercase focus:border-emerald-500 transition-all shadow-inner h-14" />
                      <button @click="removeDocRef(dIdx)"
                        class="w-14 h-14 rounded-xl bg-rose-500/10 text-rose-500 flex items-center justify-center hover:bg-rose-500 hover:text-white transition-all border border-rose-500/20">
                        <Trash2 class="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>

                <div class="flex flex-col gap-6 justify-center">
                  <div class="grid grid-cols-2 gap-6 w-full md:w-96">
                    <div
                      class="bg-white/5 p-6 rounded-2xl border border-white/10 shadow-2xl group hover:border-blue-500/30 transition-all">
                      <p class="text-[9px] uppercase font-black text-white/20 mb-2 tracking-widest">Valeur Facturée</p>
                      <p class="text-3xl font-black text-blue-400 font-poppins tracking-tighter leading-none">{{
                        totalInvoiceValue.toLocaleString() }}<span class="text-xs ml-1">$</span></p>
                    </div>
                    <div
                      class="bg-white/5 p-6 rounded-2xl border border-white/10 shadow-2xl group hover:border-emerald-500/30 transition-all">
                      <p class="text-[9px] uppercase font-black text-white/20 mb-2 tracking-widest">Valeur Réceptionnée
                      </p>
                      <p class="text-3xl font-black text-emerald-400 font-poppins tracking-tighter leading-none">{{
                        totalStockValue.toLocaleString() }}<span class="text-xs ml-1">$</span></p>
                    </div>
                  </div>

                  <div v-if="matchError"
                    class="bg-rose-500/10 text-rose-500 px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest border border-rose-500/20 animate-pulse flex items-center gap-3">
                    <AlertTriangle class="w-5 h-5" /> Écart financier détecté : Matching impossible
                  </div>
                </div>
              </div>

              <div class="w-full xl:w-auto relative z-10 flex flex-col items-center xl:items-end gap-6">
                <button @click="validateReception" :disabled="!isReadyToValidate || matchError"
                  class="w-full xl:w-96 py-8 bg-emerald-600 text-white rounded-2xl text-[11px] font-black uppercase tracking-[0.4em] shadow-3xl shadow-emerald-500/40 disabled:opacity-20 disabled:grayscale transition-all hover:scale-105 active:scale-95 flex flex-col items-center justify-center gap-3 font-poppins group">
                  <PackageSearch class="w-10 h-10 mb-1 group-hover:scale-125 transition-transform" />
                  Valider Conciliation & Stock
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useProcurementStore } from '@/composables/useProcurementStore';
import { useDocumentsStore } from '@/composables/useDocumentsStore';
import { useStockStore } from '@/composables/useStockStore';
import {
  PackageCheck, ArrowLeft, Plus, Trash2, Truck, Ship, Building2, CheckCircle,
  PackageSearch, AlertTriangle, Hash, Calendar, Box, Package
} from 'lucide-vue-next';

const store = useProcurementStore();
const { purchaseOrders, recordDelivery } = store;
const docStore = useDocumentsStore();
const { saveDocument } = docStore;
const { addStock } = useStockStore();

const selectedPO = ref(null);
const receptionDate = ref(new Date().toISOString().split('T')[0]);
const receptionRef = ref("");
const receptionChecklist = ref([]);
const externalDocs = ref([]);

const addDocRef = () => externalDocs.value.push({ label: "", ref: "" });
const removeDocRef = (idx) => externalDocs.value.splice(idx, 1);

const pendingReceptions = computed(() => purchaseOrders.value.filter(po =>
  ['ordered', 'partially_received', 'confirmé'].includes(po.status)
));

onMounted(() => {
  if (purchaseOrders.value.length === 0) {
    purchaseOrders.value.push({
      id: 'BC-MATCH-SIM', number: 'BC-2026-MATCH-DEMO', date: '2026-04-15', supplierId: 'SUP-01', total: 12450.50, status: 'confirmé',
      items: [
        { id: 'HEA-200', name: 'Poutrelles HEA 200 (12m)', qty: 12, unit: 'Pce', price: 420.00 },
        { id: 'CIM-50', name: 'Ciment Portland BelleVue (50kg)', qty: 400, unit: 'Sacs', price: 9.50 },
        { id: 'TOL-0.5', name: 'Tôles ondulées 0.5mm (6m)', qty: 80, unit: 'Feuilles', price: 28.00 }
      ]
    });
  }
});

const isReadyToValidate = computed(() => receptionChecklist.value.some(i => i.qtyReceived > 0));
const totalInvoiceValue = computed(() => receptionChecklist.value.reduce((acc, item) => acc + (item.priceInvoice * item.qtyInvoice), 0));
const totalStockValue = computed(() => receptionChecklist.value.reduce((acc, item) => acc + (item.price * item.qtyReceived), 0));
const matchError = computed(() => selectedPO.value ? Math.abs(totalInvoiceValue.value - selectedPO.value.total) > 0.1 : false);

const mockSuppliers = [
  { id: 'SUP-01', nom: 'Mombasa Logistics Group' },
  { id: 'SUP-02', nom: 'Kivu Building Materials' }
];
const getSupplierName = (id) => mockSuppliers.find(s => s.id === id)?.nom || 'Partenaire Inconnu';

const selectPO = (po) => {
  selectedPO.value = po;
  receptionChecklist.value = po.items.map(i => ({
    id: i.id, name: i.name, unit: i.unit, qtyOrdered: i.qty, price: i.price || 0,
    qtyInvoice: i.qty, priceInvoice: i.price || 0, qtyReceived: i.qty, observation: ""
  }));
};

const closePO = () => {
  selectedPO.value = null; receptionChecklist.value = []; receptionRef.value = ""; externalDocs.value = [];
};

const increment = (item) => item.qtyReceived++;
const decrement = (item) => { if (item.qtyReceived > 0) item.qtyReceived--; };

const markAllConform = () => {
  receptionChecklist.value.forEach(i => { i.qtyReceived = i.qtyOrdered; i.qtyInvoice = i.qtyOrdered; });
};

const validateReception = () => {
  if (!selectedPO.value) return;
  const brNumber = `BR-${Math.floor(Math.random() * 9000).toString().padStart(4, '0')}`;
  recordDelivery({ id: `DN-${Date.now()}`, number: brNumber, date: receptionDate.value, orderId: selectedPO.value.id, items: receptionChecklist.value.map(i => ({ id: i.id, name: i.name, qty: i.qtyReceived, unit: i.unit })) });

  receptionChecklist.value.forEach(item => {
    if (item.qtyReceived > 0) addStock(item.id, item.qtyReceived, { name: item.name, unit: item.unit, category: 'Approvisionnement', location: 'Entrepôt Réception' });
  });

  const allConform = receptionChecklist.value.every(i => i.qtyReceived >= i.qtyOrdered);
  selectedPO.value.status = allConform ? 'received' : 'partially_received';

  saveDocument({
    id: `ARCH-BR-${Date.now()}`, deliveryId: selectedPO.value.id, type: 'bon_reception', category: 'entree',
    data: {
      fournisseur: getSupplierName(selectedPO.value.supplierId), date_reception: receptionDate.value, ref_externe: receptionRef.value,
      documents_joints: [...externalDocs.value], ref_commande: selectedPO.value.number, total_facture: totalInvoiceValue.value, total_reception: totalStockValue.value,
      articles: receptionChecklist.value.map(i => ({ reference: i.id, description: i.name, bc: { qte: i.qtyOrdered, pu: i.price }, reception: { qte: i.qtyReceived, pu: i.price } }))
    },
    timestamp: new Date().toISOString()
  });

  alert(`Bon de Réception ${brNumber} validé.`);
  closePO();
};
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  height: 8px;
  width: 6px;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(16, 185, 129, 0.1);
  border-radius: 10px;
}

::-webkit-calendar-picker-indicator {
  filter: invert(1);
  cursor: pointer;
}
</style>
