<template>
  <div class="p-8 space-y-10 text-slate-800 dark:text-slate-200 font-inter max-w-[1600px] mx-auto animate-in fade-in duration-700">
    
    <!-- Header Section -->
    <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
      <div class="space-y-3">
        <h1 class="text-4xl font-black text-amani-primary dark:text-white tracking-tighter font-poppins uppercase">
          Stock <span class="text-amani-accent">Approvisionnement</span>
        </h1>
        <p class="text-[10px] text-slate-400 font-black uppercase tracking-[0.4em] flex items-center gap-3">
           <Truck class="w-5 h-5 text-amani-accent" />
           Suivi des Commandes & Flux Entrants
        </p>
      </div>

      <div class="flex flex-wrap gap-4 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md p-3 rounded-xl border border-white dark:border-slate-800 shadow-2xl">
        <div class="relative group min-w-[300px]">
          <Search class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-amani-primary opacity-30 group-focus-within:opacity-100 transition-opacity" />
          <input v-model="searchCommand" type="text" placeholder="Réf. Commande ou Fournisseur..."
            class="w-full pl-12 pr-6 py-4 bg-white dark:bg-slate-800 border-none rounded-xl text-xs font-black uppercase tracking-widest outline-none focus:ring-4 focus:ring-amani-primary/10 transition-all dark:text-white placeholder:opacity-20" />
        </div>
        
        <div class="relative group">
          <select v-model="filterStatus"
            class="appearance-none pl-10 pr-12 py-4 bg-white dark:bg-slate-800 border-none rounded-xl text-[10px] font-black uppercase tracking-widest outline-none focus:ring-4 focus:ring-amani-primary/10 transition-all cursor-pointer dark:text-white">
            <option value="">Tous les Statuts</option>
            <option value="EN_COURS">En Cours</option>
            <option value="EN_RETARD">En Retard</option>
            <option value="PARTIEL">Partiellement Livré</option>
          </select>
          <Filter class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-amani-primary opacity-40" />
          <ChevronDown class="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 pointer-events-none" />
        </div>
      </div>
    </div>

    <!-- Table Section -->
    <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl shadow-3xl border border-white dark:border-slate-800 overflow-hidden group">
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-slate-50/50 dark:bg-slate-800/50 font-poppins border-b border-slate-100 dark:border-slate-800">
              <th class="py-8 px-8 text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">Réf. Commande</th>
              <th class="py-8 px-8 text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">Fournisseur</th>
              <th class="py-8 px-8 text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">Désignation</th>
              <th class="py-8 px-8 text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] text-center">Engagement</th>
              <th class="py-8 px-8 text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] text-center">Réception</th>
              <th class="py-8 px-8 text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] text-center">Appro. Restant</th>
              <th class="py-8 px-8 text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">DLP Prévue</th>
              <th class="py-8 px-8 text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">Statut</th>
              <th class="py-8 px-8 text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="font-black text-xs text-slate-700 dark:text-slate-300">
            <tr v-for="order in filteredOrders" :key="order.reference"
              class="border-b border-slate-50 dark:border-slate-800 hover:bg-amani-primary/[0.03] transition-all duration-300 group/row">
              
              <td class="py-6 px-8">
                <span class="text-amani-primary dark:text-white font-poppins tracking-tighter">{{ order.reference }}</span>
              </td>
              <td class="py-6 px-8 uppercase text-[10px] tracking-widest text-slate-500">{{ order.fournisseur }}</td>
              <td class="py-6 px-8">
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center">
                    <Package class="w-4 h-4 text-amani-primary" />
                  </div>
                  <span>{{ order.article_nom }}</span>
                </div>
              </td>
              <td class="py-6 px-8 text-center">{{ order.quantite_commandee }} <span class="text-[9px] opacity-40">{{ order.unite }}</span></td>
              <td class="py-6 px-8 text-center text-emerald-500">{{ order.quantite_recue }} <span class="text-[9px] opacity-40">{{ order.unite }}</span></td>
              
              <td class="py-6 px-8 text-center">
                <div :class="getRemainingQuantityClass(order.quantite_restante)" 
                  class="px-4 py-2 rounded-xl border-2 border-transparent font-poppins text-lg group-hover/row:border-current transition-all">
                  {{ order.quantite_restante }} <span class="text-[9px] opacity-50">{{ order.unite }}</span>
                </div>
              </td>

              <td class="py-6 px-8">
                <div class="flex items-center gap-2 text-[10px] uppercase">
                  <Calendar class="w-3 h-3 text-slate-400" />
                  {{ order.dlp_prevue }}
                </div>
              </td>
              
              <td class="py-6 px-8">
                <span :class="getStatusBadge(order.statut)" class="px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest border shadow-sm">
                  {{ getStatusLabel(order.statut) }}
                </span>
              </td>
              
              <td class="py-6 px-8 text-right">
                <button v-if="order.quantite_restante > 0"
                  @click="openReceptionModal(order)"
                  class="bg-amani-primary text-white p-3 rounded-xl hover:scale-110 active:scale-90 transition-all shadow-xl shadow-amani-primary/20 flex items-center justify-center ml-auto group/btn overflow-hidden relative">
                  <div class="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform"></div>
                  <BoxSelect class="w-5 h-5 relative z-10" />
                </button>
              </td>
            </tr>
            <tr v-if="filteredOrders.length === 0">
              <td colspan="9" class="py-32 text-center">
                <div class="flex flex-col items-center gap-4 opacity-20">
                  <Inbox class="w-20 h-20" />
                  <p class="text-sm font-black uppercase tracking-[0.5em]">Aucune commande active</p>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    
    <!-- Modal de Réception -->
    <Transition name="fade">
      <div v-if="showReceptionModal" class="fixed inset-0 bg-slate-950/90 backdrop-blur-2xl z-[100] flex items-center justify-center p-6">
        <div class="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-xl shadow-3xl p-12 border border-white dark:border-slate-800 animate-in zoom-in-95 duration-300 font-inter">
          <div class="flex justify-between items-start mb-10">
            <div class="space-y-2">
              <span class="text-[10px] font-black uppercase text-amani-accent tracking-widest font-poppins">Bon de Réception (BR)</span>
              <h3 class="text-4xl font-black text-amani-primary dark:text-white tracking-tighter font-poppins uppercase">
                Enregistrer la <span class="text-amani-accent">Livraison</span>
              </h3>
            </div>
            <button @click="closeReceptionModal" class="p-4 hover:bg-rose-50 text-slate-400 hover:text-rose-500 rounded-xl transition-all">
              <X class="w-8 h-8" />
            </button>
          </div>

          <div class="p-8 bg-slate-50 dark:bg-slate-800 rounded-xl border-2 border-dashed border-slate-100 dark:border-slate-700 mb-10">
            <div class="flex items-center justify-between mb-6">
              <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Détails Commande</span>
              <span class="px-4 py-1.5 bg-amani-primary text-white text-[10px] font-black rounded-xl font-poppins">{{ currentReception.reference }}</span>
            </div>
            <p class="text-xl font-black text-slate-800 dark:text-white font-poppins">"{{ currentReception.article_nom }}"</p>
            <div class="mt-4 flex items-center gap-6">
               <div class="text-[11px] font-black uppercase text-slate-500">Stock attendu : <span class="text-amani-primary">{{ currentReception.quantite_restante }} {{ currentReception.unite }}</span></div>
            </div>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div class="space-y-3">
              <label class="text-[10px] font-black uppercase text-slate-400 ml-4 font-poppins">Quantité Livrée Réelle</label>
              <div class="relative">
                <input v-model.number="receptionForm.quantite_livree" type="number" min="1" :max="currentReception.quantite_restante"
                  class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl font-black text-sm outline-none focus:border-amani-primary transition-all dark:text-white" />
                <div class="absolute right-5 top-1/2 -translate-y-1/2 text-[10px] font-black text-slate-400 uppercase">{{ currentReception.unite }}</div>
              </div>
              <p class="text-[9px] text-rose-500 font-black uppercase ml-4" v-if="receptionForm.quantite_livree > currentReception.quantite_restante">
                Attention : dépassement du restant !
              </p>
            </div>

            <div class="space-y-3">
              <label class="text-[10px] font-black uppercase text-slate-400 ml-4 font-poppins">Référence BR / Facture</label>
              <input v-model="receptionForm.ref_br" type="text" placeholder="Ex: BR-2026-001"
                class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl font-black text-sm outline-none focus:border-amani-primary transition-all dark:text-white uppercase" />
            </div>
            
            <div class="md:col-span-2 space-y-3">
              <label class="text-[10px] font-black uppercase text-slate-400 ml-4 font-poppins">Emplacement de Stockage Cible</label>
              <div class="relative">
                <input v-model="receptionForm.emplacement" type="text" placeholder="Dépôt principal / Rack / Bin..."
                  class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl font-black text-sm outline-none focus:border-amani-primary transition-all dark:text-white uppercase pl-12" />
                <MapPin class="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-amani-primary" />
              </div>
            </div>
          </div>

          <div class="mt-12 flex justify-end gap-6 pt-10 border-t border-slate-50 dark:border-slate-800">
            <button @click="closeReceptionModal"
              class="px-8 py-5 text-[11px] font-black uppercase text-slate-400 hover:text-rose-500 transition-colors font-poppins">Annuler</button>
            <button @click="confirmReception"
              :disabled="!isReceptionValid"
              class="px-16 py-5 rounded-xl bg-amani-primary text-white font-black text-[11px] uppercase tracking-widest shadow-3xl shadow-amani-primary/40 hover:scale-105 active:scale-95 transition-all disabled:opacity-30 font-poppins flex items-center gap-4">
              <Check class="w-5 h-5" />
              Valider la Réception
            </button>
          </div>
        </div>
      </div>
    </Transition>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { 
  Truck, 
  Search, 
  Filter, 
  ChevronDown, 
  Calendar, 
  Package, 
  BoxSelect, 
  MapPin, 
  X, 
  Check, 
  Inbox 
} from 'lucide-vue-next';

const initialOrders = ref([
    {
        reference: 'CDE-F001', fournisseur: 'Alpha Fourniture', article_ref: 'MAT-001', article_nom: 'Matière X Granulée', unite: 'KG',
        quantite_commandee: 5000, quantite_recue: 0, dlp_prevue: '2025-12-20', statut: 'EN_COURS',
        quantite_restante: 5000,
    },
    {
        reference: 'CDE-F002', fournisseur: 'Beta Composants', article_ref: 'COMP-62', article_nom: 'Vis M8 Acier', unite: 'Pièce',
        quantite_commandee: 10000, quantite_recue: 4000, dlp_prevue: '2025-11-25', statut: 'EN_RETARD',
        quantite_restante: 6000,
    },
    {
        reference: 'CDE-F003', fournisseur: 'Gamma Emballage', article_ref: 'EMB-55', article_nom: 'Sacs 50kg', unite: 'Pièce',
        quantite_commandee: 2000, quantite_recue: 2000, dlp_prevue: '2025-12-01', statut: 'COMPLET',
        quantite_restante: 0,
    },
]);

const searchCommand = ref('');
const filterStatus = ref('');
const showReceptionModal = ref(false);
const currentReception = ref({});
const receptionForm = ref({
    quantite_livree: 1,
    ref_br: '',
    emplacement: '',
});

const filteredOrders = computed(() => {
    return initialOrders.value.filter(order => {
        const matchesSearch = order.reference.toLowerCase().includes(searchCommand.value.toLowerCase()) ||
                              order.fournisseur.toLowerCase().includes(searchCommand.value.toLowerCase());
        const matchesStatus = !filterStatus.value || order.statut === filterStatus.value;
        return matchesSearch && matchesStatus;
    });
});

const isReceptionValid = computed(() => {
    const f = receptionForm.value;
    return f.quantite_livree > 0 && f.quantite_livree <= currentReception.value.quantite_restante && f.ref_br.trim() !== '' && f.emplacement.trim() !== '';
});

function getStatusBadge(status) {
    switch (status) {
        case 'EN_COURS': return 'bg-blue-50 text-blue-600 border-blue-100 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-900/30';
        case 'EN_RETARD': return 'bg-rose-50 text-rose-600 border-rose-100 dark:bg-rose-900/20 dark:text-rose-400 dark:border-rose-900/30';
        case 'PARTIEL': return 'bg-amber-50 text-amber-600 border-amber-100 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-900/30';
        case 'COMPLET': return 'bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-900/30';
        default: return 'bg-slate-50 text-slate-600 border-slate-100';
    }
}

function getStatusLabel(status) {
    switch (status) {
        case 'EN_COURS': return 'En Cours';
        case 'EN_RETARD': return 'En Retard';
        case 'PARTIEL': return 'Partiel';
        case 'COMPLET': return 'Complet';
        default: return 'Inconnu';
    }
}

function getRemainingQuantityClass(qte) {
    if (qte === 0) return 'text-emerald-500 bg-emerald-50 dark:bg-emerald-900/10 border-emerald-100';
    if (qte > 0 && qte < 1000) return 'text-amber-500 bg-amber-50 dark:bg-amber-900/10 border-amber-100';
    return 'text-amani-primary bg-amani-primary/5 border-amani-primary/10 dark:text-white';
}

function openReceptionModal(order) {
    currentReception.value = order;
    receptionForm.value = {
        quantite_livree: order.quantite_restante,
        ref_br: '',
        emplacement: order.article_ref === 'MAT-001' ? 'AILE 1 / BIN 3' : '',
    };
    showReceptionModal.value = true;
}

function closeReceptionModal() {
    showReceptionModal.value = false;
    currentReception.value = {};
}

function confirmReception() {
    const qte_livree = receptionForm.value.quantite_livree;
    const order = initialOrders.value.find(o => o.reference === currentReception.value.reference);
    if (!order) return;
    order.quantite_recue += qte_livree;
    order.quantite_restante -= qte_livree;
    if (order.quantite_restante === 0) order.statut = 'COMPLET';
    else if (order.quantite_recue > 0) order.statut = 'PARTIEL';
    closeReceptionModal();
}
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.4s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
