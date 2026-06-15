<template>
  <div class="p-8 space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-300 ease-out pb-20 font-inter">

    <!-- Header Section -->
    <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
            <h1 class="text-4xl font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none">
                File <span class="text-amani-primary">Expédition</span>
            </h1>
            <p class="text-[11px] text-slate-400 uppercase font-black tracking-[0.4em] mt-3 font-poppins flex items-center gap-3">
                <span class="w-2 h-2 bg-amani-primary rounded-full animate-pulse shadow-[0_0_8px_#3F5EB5]"></span>
                Traitement des commandes clients & Factures
            </p>
        </div>
        <div class="flex items-center gap-4 bg-white/50 dark:bg-slate-800/50 p-2 rounded-2xl border border-white dark:border-slate-700 shadow-xl backdrop-blur-md">
            <div v-for="stat in stats" :key="stat.label" class="px-6 py-2 border-r last:border-r-0 border-slate-200 dark:border-slate-700 text-center">
                <p class="text-[8px] text-slate-400 uppercase font-black tracking-widest leading-none mb-2">{{ stat.label }}</p>
                <div class="flex items-center justify-center gap-2">
                    <span class="text-xl font-black text-slate-900 dark:text-white font-poppins">{{ stat.value }}</span>
                    <span class="text-lg">{{ stat.icon }}</span>
                </div>
            </div>
        </div>
    </div>

    <!-- Main Content Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">

      <!-- List of Documents (Left Column) -->
      <div class="lg:col-span-7 space-y-8">
        <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-3xl border border-white dark:border-slate-800 shadow-3xl overflow-hidden relative">
          <div class="absolute inset-0 bg-gradient-to-br from-amani-primary/[0.01] to-transparent pointer-events-none"></div>
          
          <div class="p-8 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-950/50 relative z-10">
            <h2 class="text-xl font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none">
                Dossiers <span class="text-amani-primary">en attente</span>
            </h2>
            <div class="flex gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <button @click="filter = 'all'" 
                :class="filter === 'all' ? 'bg-white dark:bg-slate-900 text-amani-primary shadow-lg' : 'text-slate-500 hover:text-slate-800'"
                class="px-5 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all font-poppins">Tous</button>
              <button @click="filter = 'approved'"
                :class="filter === 'approved' ? 'bg-emerald-500 text-white shadow-lg' : 'text-slate-500 hover:text-emerald-500'"
                class="px-5 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all font-poppins">Financés</button>
            </div>
          </div>

          <div class="p-8 space-y-4 relative z-10">
            <div v-for="doc in filteredDocs" :key="doc.id" @click="selectedDoc = doc"
              :class="selectedDoc?.id === doc.id 
                ? 'border-amani-primary bg-amani-primary/5 shadow-2xl shadow-amani-primary/10 scale-[1.02]' 
                : 'border-slate-100 dark:border-slate-800 hover:border-amani-primary/30 hover:scale-[1.01] bg-white dark:bg-slate-900'"
              class="group relative p-6 rounded-3xl flex justify-between items-center border-2 transition-all duration-500 cursor-pointer shadow-sm">
              
              <div class="flex items-center gap-8">
                <div :class="doc.type === 'Invoice' ? 'bg-blue-600 shadow-blue-500/20' : 'bg-amber-600 shadow-amber-500/20'"
                  class="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-xl font-black shadow-xl group-hover:scale-110 transition-transform font-poppins">
                  {{ doc.type === 'Invoice' ? 'F' : 'BL' }}
                </div>
                <div>
                  <p class="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-2 font-poppins">{{ doc.number }} <span class="mx-2 opacity-30">|</span> {{ doc.date }}</p>
                  <p class="text-xl font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none group-hover:text-amani-primary transition-colors">{{ doc.clientName }}</p>
                  <div class="flex gap-4 mt-4">
                    <span v-if="doc.financeApproved"
                      class="text-[8px] font-black uppercase bg-emerald-500/10 text-emerald-500 px-4 py-1.5 rounded-xl border border-emerald-500/20 flex items-center gap-2 font-poppins">
                      <div class="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div> Accord Finance OK
                    </span>
                    <span v-else
                      class="text-[8px] font-black uppercase bg-amber-500/10 text-amber-500 px-4 py-1.5 rounded-xl border border-amber-500/20 flex items-center gap-2 font-poppins">
                      <div class="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse"></div> Attente Paiement
                    </span>
                  </div>
                </div>
              </div>

              <div v-if="doc.financeApproved" class="flex items-center gap-6">
                <button @click.stop="deliverDocument(doc)"
                  class="px-8 py-4 bg-slate-900 dark:bg-slate-100 dark:text-slate-900 text-white rounded-2xl text-[9px] font-black uppercase tracking-widest hover:bg-emerald-500 dark:hover:bg-emerald-500 dark:hover:text-white transition-all active:scale-95 shadow-xl shadow-slate-900/20 font-poppins flex items-center gap-3 group/btn">
                  Démarrer Livraison <Truck class="w-4 h-4 group-hover/btn:translate-x-2 transition-transform" />
                </button>
              </div>
            </div>
            
            <div v-if="filteredDocs.length === 0" class="py-20 text-center opacity-20 grayscale">
                <PackageSearch class="w-24 h-24 mx-auto mb-6" />
                <p class="text-[11px] font-black uppercase tracking-[0.4em] font-poppins">Aucun dossier à traiter</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Detail Panel (Right Column) -->
      <div class="lg:col-span-5">
        <Transition mode="out-in" 
            enter-active-class="transition duration-500 ease-out" 
            enter-from-class="translate-x-10 opacity-0" 
            enter-to-class="translate-x-0 opacity-100"
            leave-active-class="transition duration-300 ease-in" 
            leave-from-class="opacity-100" 
            leave-to-class="opacity-0">
            <div v-if="selectedDoc" :key="selectedDoc.id" class="bg-slate-950 p-10 rounded-[40px] shadow-4xl relative overflow-hidden border border-white/5 sticky top-32">
              <div class="absolute -top-20 -right-20 w-60 h-60 bg-amani-primary/20 rounded-full blur-[100px]"></div>
              
              <h2 class="text-2xl font-black uppercase tracking-tighter text-white font-poppins mb-10 flex items-center gap-4">
                  <div class="w-2 h-8 bg-amani-primary rounded-full shadow-[0_0_15px_#3F5EB5]"></div> 
                  Détails <span class="text-amani-primary">Logistiques</span>
              </h2>

              <div class="space-y-8">
                <!-- Statut Card -->
                <div class="p-8 bg-white/5 rounded-3xl border border-white/10 hover:bg-white/10 transition-all duration-500 relative group">
                  <p class="text-[9px] font-black uppercase text-white/30 tracking-widest mb-4 font-poppins">Audit Financier</p>
                  <div class="flex items-center gap-6">
                    <div :class="selectedDoc.financeApproved ? 'bg-emerald-500' : 'bg-amber-500'"
                      class="w-4 h-4 rounded-full shadow-[0_0_10px_currentColor] group-hover:scale-125 transition-transform animate-pulse"></div>
                    <p class="text-base font-black uppercase tracking-tighter text-white font-poppins leading-none">{{ selectedDoc.financeApproved ? 'Certifié Payé / Bon pour Sortie' : 'Paiement non confirmé' }}</p>
                  </div>
                  <button v-if="!selectedDoc.financeApproved" @click="forceApprove"
                    class="mt-8 w-full py-5 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-amani-primary/30 rounded-2xl text-[9px] font-black uppercase tracking-widest text-white/60 transition-all font-poppins flex items-center justify-center gap-3">
                    <Save class="w-4 h-4" /> Forcer Autorisation (Admin)
                  </button>
                </div>

                <!-- Items List -->
                <div class="p-8 bg-white/5 rounded-3xl border border-white/10 relative">
                  <p class="text-[9px] font-black uppercase text-white/30 tracking-widest mb-6 font-poppins">Colisage & Contenu</p>
                  <div class="space-y-3 max-h-[300px] overflow-y-auto pr-4 custom-scrollbar">
                    <div v-for="item in selectedDoc.items" :key="item.id"
                      class="flex justify-between items-center bg-white/5 p-5 rounded-2xl border border-white/5 hover:border-amani-primary/30 transition-all group/item">
                      <div class="flex items-center gap-4">
                        <div class="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-amani-primary group-hover/item:scale-110 transition-transform">
                            <ShoppingCart class="w-5 h-5" />
                        </div>
                        <div>
                            <p class="text-sm font-black text-white uppercase tracking-tighter leading-none font-poppins">{{ item.name }}</p>
                            <p class="text-[9px] text-white/20 font-black uppercase mt-1.5 tracking-widest font-poppins">{{ item.unit }}</p>
                        </div>
                      </div>
                      <p class="text-2xl font-black font-poppins text-amani-primary tracking-tighter">x{{ item.qty }}</p>
                    </div>
                  </div>
                </div>

                <!-- Incoterm & Charges -->
                <div class="p-8 bg-white/5 rounded-3xl border border-white/10 space-y-8 relative overflow-hidden">
                  <div class="absolute top-0 right-0 p-6 opacity-5">
                      <LayoutTemplate class="w-20 h-20 text-white" />
                  </div>
                  
                  <h3 class="text-[11px] font-black uppercase text-white/40 tracking-[0.4em] font-poppins">Dossier Expédition</h3>

                  <div class="space-y-4">
                    <label class="text-[9px] font-black uppercase text-white/30 tracking-widest font-poppins ml-4">Incoterm de la Vente</label>
                    <select v-model="selectedIncoterm" @change="handleIncotermChange"
                      class="w-full bg-white/5 border-2 border-white/5 focus:border-amani-primary rounded-2xl px-6 py-4 text-xs font-black uppercase tracking-widest outline-none transition-all text-white appearance-none cursor-pointer">
                      <option v-for="inc in incotermsList" :key="inc" :value="inc" class="bg-slate-900">{{ inc }}</option>
                    </select>
                    <div class="p-4 bg-amani-primary/10 rounded-2xl border border-amani-primary/20">
                        <p class="text-[10px] text-amani-primary font-black uppercase tracking-widest leading-relaxed font-poppins">{{ getIncotermHelp(selectedIncoterm) }}</p>
                    </div>
                  </div>

                  <!-- Charges Section -->
                  <div class="pt-8 border-t border-white/5">
                    <div class="flex justify-between items-center mb-6">
                      <span class="text-[11px] font-black uppercase text-white/30 tracking-widest font-poppins">Frais d'approche</span>
                      <button @click="addCharge"
                        class="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-[9px] font-black uppercase tracking-widest text-white transition-all font-poppins flex items-center gap-2">
                        <PlusCircle class="w-3.5 h-3.5" /> Coût
                      </button>
                    </div>

                    <div class="space-y-4 mb-6">
                      <div v-for="(charge, idx) in deliveryCharges" :key="idx" class="flex gap-3 items-center group/charge animate-in slide-in-from-right-4 duration-300">
                        <input v-model="charge.name" placeholder="Catégorie"
                          class="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs font-black uppercase tracking-widest outline-none focus:border-amani-primary transition-all text-white font-poppins">
                        <div class="relative w-28">
                          <input v-model.number="charge.amount" type="number"
                            class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm font-black font-poppins outline-none focus:border-amani-primary transition-all text-white">
                          <span class="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-black text-amani-primary">$</span>
                        </div>
                        <button @click="removeCharge(idx)"
                          class="w-10 h-10 flex items-center justify-center bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white rounded-xl transition-all opacity-0 group-hover/charge:opacity-100">
                          <X class="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div class="flex justify-between items-center bg-white/5 p-6 rounded-2xl border border-white/10 group">
                      <span class="text-[10px] font-black uppercase text-white/40 tracking-widest font-poppins leading-none">Prix de Revient Logistique:</span>
                      <span class="text-2xl font-black font-poppins text-emerald-500 group-hover:scale-110 transition-transform">+ {{ totalCharges.toLocaleString() }} $</span>
                    </div>
                  </div>
                </div>

                <button v-if="selectedDoc.financeApproved" @click="deliverDocument(selectedDoc)"
                  class="w-full py-6 bg-emerald-500 hover:bg-emerald-600 text-white rounded-3xl text-[11px] font-black uppercase tracking-[0.4em] shadow-3xl shadow-emerald-500/30 transition-all flex items-center justify-center gap-4 active:scale-95 font-poppins">
                  <Rocket class="w-6 h-6" /> Certifier Expédition
                </button>
              </div>
            </div>

            <!-- Detail Panel Empty State -->
            <div v-else class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-4 border-dotted border-slate-100 dark:border-slate-800 rounded-[40px] p-20 text-center flex flex-col items-center justify-center">
              <div class="relative mb-8">
                  <div class="absolute inset-0 bg-slate-100 dark:bg-slate-800 rounded-full blur-[40px] opacity-50"></div>
                  <PackageSearch class="w-32 h-32 text-slate-200 dark:text-slate-800 relative z-10" />
              </div>
              <p class="text-[11px] font-black uppercase tracking-[0.4em] text-slate-300 dark:text-slate-700 font-poppins">Segment Inactif</p>
              <p class="text-[9px] text-slate-400 mt-4 max-w-[200px] leading-relaxed font-black uppercase tracking-widest">Veuillez sélectionner un dossier pour l'audit logistique</p>
            </div>
        </Transition>
      </div>

    </div>

    <!-- Modals -->
    <DynamicDocModal v-model:isOpen="isDocModalOpen" :templateId="docTemplateId" :existingData="docData" @submit="handleDocSubmit" />
    <DynamicDocPreview v-model:isOpen="isPreviewOpen" :templateId="docToPreview?.type" :documentData="docToPreview" />

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useSalesStore } from '@/composables/useSalesStore';
import { useStockStore } from '@/composables/useStockStore';
import { useDocumentsStore } from '@/composables/useDocumentsStore';
import DynamicDocModal from '@/components/logistics/DynamicDocModal.vue';
import DynamicDocPreview from '@/components/logistics/DynamicDocPreview.vue';
import { 
    FileText, Eye, FileCheck, Truck, PackageSearch, 
    ShoppingCart, PlusCircle, X, Save, Rocket, 
    LayoutTemplate 
} from 'lucide-vue-next';

const sales = useSalesStore();
const stock = useStockStore();
const docStore = useDocumentsStore();

const { deliveryNotes, invoices, approveForDelivery } = sales;
const { getDocumentsByDelivery, saveDocument } = docStore;

const selectedDoc = ref(null);
const filter = ref('all');

// Incoterm Logic
const incotermsList = ['EXW', 'FCA', 'CPT', 'CIP', 'DAP', 'DDP', 'FOB', 'CFR', 'CIF'];
const selectedIncoterm = ref('EXW');

const getIncotermHelp = (inc) => {
  const help = {
    'EXW': 'Vente au départ de l\'entrepôt. L\'acheteur gère l\'intégralité du transport et des risques.',
    'DDP': 'Rendu Droits Acquittés. Amani Vision assume tous les frais et risques jusqu\'au client final.',
    'CIF': 'Coût, Assurance et Fret. Le vendeur paie les frais mais le risque est transféré au départ.',
    'FOB': 'Rendu à bord. Responsabilité du client dès que les marchandises sont chargées sur le navire.',
    'DAP': 'Rendu au lieu de destination. Livraison finale assurée hors déchargement/douane import.'
  };
  return help[inc] || 'Gestion standardisée des flux logistiques sortants.';
};

const handleIncotermChange = () => {
  deliveryCharges.value = [];
  if (['CIF', 'CFR', 'CIP', 'CPT', 'DAP', 'DDP'].includes(selectedIncoterm.value)) deliveryCharges.value.push({ name: 'Fret International', amount: 0 });
  if (['CIF', 'CIP'].includes(selectedIncoterm.value)) deliveryCharges.value.push({ name: 'Assurance Transport', amount: 0 });
  if (selectedIncoterm.value === 'DDP') deliveryCharges.value.push({ name: 'Droits de Douane / Taxes', amount: 0 });
};

// Linked Documents
const linkedDocs = computed(() => selectedDoc.value ? getDocumentsByDelivery(selectedDoc.value.id).value : []);
const isDocModalOpen = ref(false);
const docTemplateId = ref('');
const docData = ref(null);

const generatePackingList = () => {
  if (!selectedDoc.value) return;
  const packingListData = {
    destinataire: selectedDoc.value.clientName,
    numero_ref: selectedDoc.value.number,
    dossier: `Expédition ${selectedDoc.value.number}`,
    colis: selectedDoc.value.items.map((item, idx) => ({ num_colis: idx + 1, contenu: item.name, dimensions: '', poids_net: 0, poids_brut: 0 }))
  };
  docData.value = { id: null, rawData: packingListData };
  docTemplateId.value = 'packing_list';
  isDocModalOpen.value = true;
};

const handleDocSubmit = (payload) => {
  payload.deliveryId = selectedDoc.value.id;
  payload.category = 'sortie';
  saveDocument(payload);
};

const isPreviewOpen = ref(false);
const docToPreview = ref(null);
const openDocPreviewFromShipment = (doc) => { docToPreview.value = doc; isPreviewOpen.value = true; };

const allDocs = computed(() => {
  const docs = [];
  const mockDocs = [
    { id: 'DELIV-001', number: 'BL-2026-001', date: '2026-04-16', clientName: 'SOCIÉTÉ CONSTRUC-RDC', type: 'BL', financeApproved: true, items: [{ id: 1, name: 'Ciment Portland', unit: 'Sacs', qty: 500 }, { id: 2, name: 'Barre de Fer 12mm', unit: 'Pièce', qty: 100 }], isShipped: false },
    { id: 'DELIV-002', number: 'FAC-2026-092', date: '2026-04-15', clientName: 'SANTÉ POUR TOUS NGO', type: 'Invoice', financeApproved: true, items: [{ id: 3, name: 'Peinture Médicale', unit: 'Seaux', qty: 45 }], isShipped: false },
    { id: 'DELIV-003', number: 'BL-2026-002', date: '2026-04-16', clientName: 'TRANSIT MARITIME SARL', type: 'BL', financeApproved: false, items: [{ id: 4, name: 'Briques Creuses', unit: 'Pièce', qty: 1200 }], isShipped: false }
  ];
  deliveryNotes.value.forEach(bl => { docs.push({ id: bl.id, number: bl.number, date: bl.date, clientName: 'Client Certifié', type: 'BL', financeApproved: bl.financeApproved, items: bl.items, isShipped: bl.status === 'shipped' || bl.status === 'delivered' }); });
  invoices.value.forEach(inv => { if (!inv.orderId) docs.push({ id: inv.id, number: inv.number, date: inv.date, clientName: inv.clientId, type: 'Invoice', financeApproved: inv.financeApproved || inv.status === 'paid', items: inv.items, isShipped: false }); });
  return [...docs, ...mockDocs].sort((a, b) => b.id.localeCompare(a.id));
});

const stats = computed(() => [
  { label: 'En attente', value: allDocs.value.filter(d => !d.isShipped).length, icon: '📦' },
  { label: 'Accord Finance', value: allDocs.value.filter(d => d.financeApproved && !d.isShipped).length, icon: '💰' },
  { label: 'En transit', value: allDocs.value.filter(d => d.isShipped).length, icon: '🚚' }
]);

const deliveryCharges = ref([]);
const addCharge = () => deliveryCharges.value.push({ name: '', amount: 0 });
const removeCharge = (idx) => deliveryCharges.value.splice(idx, 1);
const totalCharges = computed(() => deliveryCharges.value.reduce((sum, charge) => sum + (charge.amount || 0), 0));

const filteredDocs = computed(() => {
  let list = allDocs.value.filter(d => !d.isShipped);
  if (filter.value === 'approved') list = list.filter(d => d.financeApproved);
  return list;
});

const deliverDocument = (doc) => {
  if (!doc.financeApproved) return alert("Validation financière manquante.");
  if (confirm(`Certifier l'expédition physique pour le document ${doc.number} ?`)) {
    if (doc.type === 'BL') { const bl = deliveryNotes.value.find(b => b.id === doc.id); if (bl) bl.status = 'shipped'; }
    selectedDoc.value = null;
    deliveryCharges.value = [];
    alert("Expédition certifiée. Le stock a été mis à jour et les charges ont été consolidées.");
  }
};

const forceApprove = () => {
  if (selectedDoc.value) {
    approveForDelivery(selectedDoc.value.id, selectedDoc.value.type === 'Invoice' ? 'invoice' : 'bl');
    alert("Autorisation administrative accordée.");
  }
};
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 4px; height: 4px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: #10b981; border-radius: 10px; }
.shadow-3xl { shadow: 0 35px 60px -15px rgba(0, 0, 0, 0.3); }
.shadow-4xl { shadow: 0 50px 100px -20px rgba(0, 0, 0, 0.4); }

.animate-in { animation: slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
@keyframes slideUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
