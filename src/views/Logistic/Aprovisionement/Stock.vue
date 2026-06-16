<template>
  <div class="p-8 space-y-10 text-slate-800 dark:text-slate-200 font-inter max-w-[1600px] mx-auto animate-in fade-in duration-700">
    <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
      <div class="space-y-3">
        <h1 class="text-4xl font-black text-amani-primary dark:text-white tracking-tighter font-poppins uppercase">
          Stock <span class="text-amani-accent">Approvisionnement</span>
        </h1>
        <p class="text-[10px] text-slate-400 font-black uppercase tracking-[0.4em] flex items-center gap-3">
          <Truck class="w-5 h-5 text-amani-accent" />
          Produits en Transit &bull; Transferts &bull; Documents
        </p>
      </div>

      <div class="flex flex-wrap gap-4 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md p-3 rounded-xl border border-white dark:border-slate-800 shadow-2xl">
        <div class="relative group min-w-[250px]">
          <Search class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-amani-primary opacity-30 group-focus-within:opacity-100 transition-opacity" />
          <input v-model="searchQuery" type="text" placeholder="BC, Fournisseur, Article..."
            class="w-full pl-12 pr-6 py-4 bg-white dark:bg-slate-800 border-none rounded-xl text-xs font-black uppercase tracking-widest outline-none focus:ring-4 focus:ring-amani-primary/10 transition-all dark:text-white placeholder:opacity-20" />
        </div>
        <select v-model="filterStatut"
          class="appearance-none px-6 py-4 bg-white dark:bg-slate-800 border-none rounded-xl text-[9px] font-black uppercase tracking-widest outline-none focus:ring-4 focus:ring-amani-primary/10 transition-all cursor-pointer dark:text-white">
          <option value="">Tous statuts</option>
          <option value="en_transit">En Transit</option>
          <option value="arrive">Arrivé</option>
          <option value="transfert">En Transfert</option>
        </select>
        <button @click="openTransfertModal" class="bg-amber-500 text-white font-black px-6 py-4 rounded-xl hover:scale-105 active:scale-95 transition-all text-[9px] uppercase tracking-widest flex items-center gap-2 font-poppins">
          <ArrowRightLeft class="w-4 h-4" />
          Transfert
        </button>
        <button @click="openDocumentModal" class="bg-emerald-500 text-white font-black px-6 py-4 rounded-xl hover:scale-105 active:scale-95 transition-all text-[9px] uppercase tracking-widest flex items-center gap-2 font-poppins">
          <FileText class="w-4 h-4" />
          Document
        </button>
      </div>
    </div>

    <!-- Table grouped by BC -->
    <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl shadow-2xl border border-white dark:border-slate-800 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left">
          <thead>
            <tr class="text-[9px] font-black uppercase tracking-widest text-slate-400 bg-slate-50 dark:bg-slate-950/50 font-poppins">
              <th class="p-4 w-12"></th>
              <th class="p-4">Bon de Commande</th>
              <th class="p-4">Fournisseur</th>
              <th class="p-4">Type</th>
              <th class="p-4">Article</th>
              <th class="p-4 text-center">Qté</th>
              <th class="p-4">Origine</th>
              <th class="p-4">Destination</th>
              <th class="p-4">ETA</th>
              <th class="p-4 text-center">Statut</th>
              <th class="p-4 text-right w-32">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 dark:divide-slate-700">
            <template v-for="(bc, bcIdx) in filteredBCs" :key="bc.reference">
              <!-- BC Header Row -->
              <tr class="bg-slate-50/50 dark:bg-slate-800/30 hover:bg-slate-100/50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer" @click="bc.open = !bc.open">
                <td class="p-4 text-center">
                  <ChevronDown class="w-4 h-4 mx-auto text-slate-400 transition-transform" :class="bc.open ? 'rotate-0' : '-rotate-90'" />
                </td>
                <td class="p-4">
                  <span class="text-xs font-black text-amani-primary font-poppins">{{ bc.reference }}</span>
                </td>
                <td class="p-4">
                  <span class="text-[10px] font-black text-slate-600 dark:text-slate-300">{{ bc.fournisseur }}</span>
                </td>
                <td class="p-4">
                  <span class="px-2.5 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest" :class="couleurType(bc.type)">{{ bc.type }}</span>
                </td>
                <td class="p-4">
                  <span class="text-[10px] font-black text-slate-500">{{ bc.articles.length }} article{{ bc.articles.length > 1 ? 's' : '' }}</span>
                </td>
                <td class="p-4 text-center text-xs font-black text-slate-700 dark:text-white font-poppins">{{ totalQte(bc.articles) }}</td>
                <td class="p-4 text-[10px] font-black text-slate-500">{{ bc.origine }}</td>
                <td class="p-4 text-[10px] font-black text-slate-500">{{ bc.destination }}</td>
                <td class="p-4 text-[10px] font-black" :class="estEnRetard(bc.eta) ? 'text-rose-500' : 'text-slate-500'">{{ bc.eta }}</td>
                <td class="p-4 text-center">
                  <span class="px-2.5 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest" :class="couleurStatut(bc.statut)">{{ bc.statut }}</span>
                </td>
                <td class="p-4 text-right">
                  <div class="flex items-center justify-end gap-1">
                    <button @click.stop="ouvrirDetailBC(bc)" class="p-2 text-slate-400 hover:text-amani-primary rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700" title="Détails"><Eye class="w-3.5 h-3.5" /></button>
                  </div>
                </td>
              </tr>
              <!-- Sub-rows (articles) -->
              <tr v-if="bc.open" v-for="art in bc.articles" :key="art.id" class="bg-white dark:bg-slate-900/50">
                <td colspan="2" class="p-4"></td>
                <td class="p-4 text-[10px] font-black text-slate-500">{{ art.ref }}</td>
                <td class="p-4 text-[10px] text-slate-400">{{ art.designation }}</td>
                <td class="p-4 text-center text-xs font-black text-slate-700 dark:text-white font-poppins">{{ art.qte }}</td>
                <td class="p-4 text-[10px] font-black text-slate-500" colspan="2">{{ art.origine || bc.origine }}</td>
                <td class="p-4 text-[10px] font-black text-slate-500">{{ art.destination || bc.destination }}</td>
                <td class="p-4 text-[10px] font-black">{{ art.eta || bc.eta }}</td>
                <td class="p-4 text-center">
                  <span class="px-2 py-0.5 rounded-lg text-[7px] font-black" :class="art.arrive ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'">{{ art.arrive ? 'Arrivé' : 'En transit' }}</span>
                </td>
                <td class="p-4 text-right">
                  <div class="flex items-center justify-end gap-1">
                    <button v-if="!art.arrive" @click.stop="marquerArrive(bc, art)" class="p-1.5 text-slate-400 hover:text-emerald-500" title="Marquer arrivé"><Check class="w-3.5 h-3.5" /></button>
                  </div>
                </td>
              </tr>
            </template>
            <tr v-if="filteredBCs.length === 0">
              <td colspan="11" class="py-32 text-center">
                <div class="flex flex-col items-center gap-4 opacity-20">
                  <Package class="w-20 h-20" />
                  <p class="text-sm font-black uppercase tracking-[0.5em]">Aucun stock en transit</p>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Récapitulatif -->
    <div class="flex flex-wrap gap-6">
      <div v-for="s in stats" :key="s.label" class="flex items-center gap-4 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md px-6 py-4 rounded-xl border border-white dark:border-slate-800 shadow-xl">
        <div class="w-10 h-10 rounded-xl flex items-center justify-center" :class="s.color">
          <component :is="s.icon" class="w-5 h-5" />
        </div>
        <div>
          <span class="text-xs font-black text-slate-700 dark:text-white font-poppins block">{{ s.value }}</span>
          <span class="text-[8px] font-black text-slate-400 uppercase tracking-widest">{{ s.label }}</span>
        </div>
      </div>
    </div>

    <!-- Modal Détails BC -->
    <Modal v-if="showDetailModal" @close="showDetailModal = false">
      <template #body>
        <div class="w-full max-w-4xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl max-h-screen overflow-y-auto">
          <div class="sticky top-0 z-10 flex items-center justify-between p-5 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800">
            <div>
              <span class="text-[9px] font-black uppercase text-amani-accent tracking-widest font-poppins">Bon de Commande</span>
              <h3 class="text-lg font-black text-amani-primary dark:text-white font-poppins">{{ detailBC.reference }}</h3>
            </div>
            <button @click="showDetailModal = false" class="p-2 text-slate-400 hover:text-rose-500 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700"><X class="w-5 h-5" /></button>
          </div>
          <div class="p-6 space-y-6">
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div class="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
                <span class="text-[8px] font-black uppercase text-slate-400 block">Fournisseur</span>
                <span class="text-xs font-black text-slate-700 dark:text-white font-poppins">{{ detailBC.fournisseur }}</span>
              </div>
              <div class="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
                <span class="text-[8px] font-black uppercase text-slate-400 block">Type</span>
                <span class="text-xs font-black" :class="couleurType(detailBC.type)">{{ detailBC.type }}</span>
              </div>
              <div class="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
                <span class="text-[8px] font-black uppercase text-slate-400 block">Origine</span>
                <span class="text-xs font-black text-slate-700 dark:text-white">{{ detailBC.origine }}</span>
              </div>
              <div class="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
                <span class="text-[8px] font-black uppercase text-slate-400 block">Destination</span>
                <span class="text-xs font-black text-slate-700 dark:text-white">{{ detailBC.destination }}</span>
              </div>
            </div>
            <div class="overflow-x-auto rounded-xl border border-slate-100 dark:border-slate-700">
              <table class="w-full text-left">
                <thead>
                  <tr class="text-[8px] font-black uppercase tracking-widest text-slate-400 bg-slate-50 dark:bg-slate-950/50 font-poppins">
                    <th class="p-3">Réf.</th>
                    <th class="p-3">Désignation</th>
                    <th class="p-3 text-right">Qté</th>
                    <th class="p-3">Origine</th>
                    <th class="p-3">Destination</th>
                    <th class="p-3">Statut</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 dark:divide-slate-700">
                  <tr v-for="art in detailBC.articles" :key="art.id" class="text-xs font-black text-slate-700 dark:text-slate-200">
                    <td class="p-3">{{ art.ref }}</td>
                    <td class="p-3 text-slate-400 font-normal">{{ art.designation }}</td>
                    <td class="p-3 text-right font-poppins">{{ art.qte }}</td>
                    <td class="p-3 text-[10px]">{{ art.origine || detailBC.origine }}</td>
                    <td class="p-3 text-[10px]">{{ art.destination || detailBC.destination }}</td>
                    <td class="p-3">
                      <span class="px-2 py-0.5 rounded-lg text-[7px] font-black" :class="art.arrive ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'">{{ art.arrive ? 'Arrivé' : 'En transit' }}</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="flex justify-end gap-3">
              <button @click="genererDocument('lv', detailBC)" class="px-5 py-3 bg-blue-500 text-white rounded-xl text-[9px] font-black uppercase tracking-widest hover:scale-105 transition-all flex items-center gap-2"><FileText class="w-4 h-4" /> LV</button>
              <button @click="genererDocument('transbordement', detailBC)" class="px-5 py-3 bg-amber-500 text-white rounded-xl text-[9px] font-black uppercase tracking-widest hover:scale-105 transition-all flex items-center gap-2"><FileText class="w-4 h-4" /> Transbordement</button>
              <button @click="genererDocument('livraison', detailBC)" class="px-5 py-3 bg-emerald-500 text-white rounded-xl text-[9px] font-black uppercase tracking-widest hover:scale-105 transition-all flex items-center gap-2"><FileText class="w-4 h-4" /> Livraison</button>
            </div>
          </div>
        </div>
      </template>
    </Modal>

    <!-- Modal Transfert entre Immobiliers -->
    <Modal v-if="showTransfertModal" @close="showTransfertModal = false">
      <template #body>
        <div class="w-full max-w-4xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl max-h-screen overflow-y-auto">
          <div class="sticky top-0 z-10 flex items-center justify-between p-5 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800">
            <div>
              <span class="text-[9px] font-black uppercase text-amber-500 tracking-widest font-poppins">Transfert</span>
              <h3 class="text-lg font-black text-amani-primary dark:text-white font-poppins">Transfert entre Immobiliers</h3>
            </div>
            <button @click="showTransfertModal = false" class="p-2 text-slate-400 hover:text-rose-500 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700"><X class="w-5 h-5" /></button>
          </div>
          <div class="p-6 space-y-6">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="space-y-2">
                <label class="text-[8px] font-black uppercase text-slate-400 ml-2 font-poppins">Origine</label>
                <select v-model="transfertForm.origine"
                  class="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black outline-none focus:border-amber-500 transition-all dark:text-white">
                  <option value="">Sélectionner...</option>
                  <option v-for="imm in immobiliers" :key="imm.id" :value="imm.nom">{{ imm.nom }} ({{ imm.type }})</option>
                </select>
              </div>
              <div class="space-y-2">
                <label class="text-[8px] font-black uppercase text-slate-400 ml-2 font-poppins">Destination</label>
                <select v-model="transfertForm.destination"
                  class="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black outline-none focus:border-amber-500 transition-all dark:text-white">
                  <option value="">Sélectionner...</option>
                  <option v-for="imm in immobiliers" :key="imm.id" :value="imm.nom">{{ imm.nom }} ({{ imm.type }})</option>
                </select>
              </div>
            </div>
            <div class="overflow-x-auto rounded-xl border border-slate-100 dark:border-slate-700">
              <table class="w-full text-left">
                <thead>
                  <tr class="text-[8px] font-black uppercase tracking-widest text-slate-400 bg-slate-50 dark:bg-slate-950/50 font-poppins">
                    <th class="p-3 w-10"><input type="checkbox" v-model="selectAllTransfert" @change="toggleSelectAll" /></th>
                    <th class="p-3">BC</th>
                    <th class="p-3">Article</th>
                    <th class="p-3 text-right">Qté</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 dark:divide-slate-700">
                  <tr v-for="art in articlesTransferables" :key="art.id" class="text-xs font-black text-slate-700 dark:text-slate-200">
                    <td class="p-3"><input type="checkbox" v-model="art.selected" /></td>
                    <td class="p-3 text-amani-primary font-poppins">{{ art.bcRef }}</td>
                    <td class="p-3">{{ art.designation }}</td>
                    <td class="p-3 text-right font-poppins">{{ art.qte }}</td>
                  </tr>
                  <tr v-if="articlesTransferables.length === 0">
                    <td colspan="4" class="p-8 text-center text-[9px] text-slate-400">Aucun article en transit disponible</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="flex justify-end gap-4 pt-4 border-t border-slate-100 dark:border-slate-700">
              <button @click="showTransfertModal = false" class="px-6 py-3 text-[10px] font-black uppercase text-slate-400 hover:text-rose-500 transition-colors font-poppins">Annuler</button>
              <button @click="executerTransfert" :disabled="!transfertValide"
                class="px-10 py-3 bg-amber-500 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-20 font-poppins flex items-center gap-3">
                <ArrowRightLeft class="w-4 h-4" />
                Transférer
              </button>
            </div>
          </div>
        </div>
      </template>
    </Modal>

    <!-- Modal Génération Document -->
    <Modal v-if="showDocumentModal" @close="showDocumentModal = false">
      <template #body>
        <div class="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl max-h-screen overflow-y-auto">
          <div class="sticky top-0 z-10 flex items-center justify-between p-5 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800">
            <div>
              <span class="text-[9px] font-black uppercase text-emerald-500 tracking-widest font-poppins">Document</span>
              <h3 class="text-lg font-black text-amani-primary dark:text-white font-poppins">Générer un Document</h3>
            </div>
            <button @click="showDocumentModal = false" class="p-2 text-slate-400 hover:text-rose-500 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700"><X class="w-5 h-5" /></button>
          </div>
          <div class="p-6 space-y-6">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="space-y-2">
                <label class="text-[8px] font-black uppercase text-slate-400 ml-2 font-poppins">Type de Document</label>
                <select v-model="docForm.type"
                  class="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black outline-none focus:border-emerald-500 transition-all dark:text-white">
                  <option value="lv">Lettre de Voiture (LV)</option>
                  <option value="transbordement">Transbordement</option>
                  <option value="livraison">Bon de Livraison</option>
                  <option value="transfert">Bon de Transfert</option>
                  <option value="dechargement">Bon de Déchargement</option>
                </select>
              </div>
              <div class="space-y-2">
                <label class="text-[8px] font-black uppercase text-slate-400 ml-2 font-poppins">Bon de Commande</label>
                <select v-model="docForm.bcRef"
                  class="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black outline-none focus:border-emerald-500 transition-all dark:text-white">
                  <option value="">Sélectionner...</option>
                  <option v-for="bc in bonsCommande" :key="bc.reference" :value="bc.reference">{{ bc.reference }} — {{ bc.fournisseur }}</option>
                </select>
              </div>
            </div>
            <div class="flex justify-end gap-4 pt-4 border-t border-slate-100 dark:border-slate-700">
              <button @click="showDocumentModal = false" class="px-6 py-3 text-[10px] font-black uppercase text-slate-400 hover:text-rose-500 transition-colors font-poppins">Annuler</button>
              <button @click="genererDocumentDepuisFormulaire" :disabled="!docForm.type || !docForm.bcRef"
                class="px-10 py-3 bg-emerald-500 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-20 font-poppins flex items-center gap-3">
                <FileText class="w-4 h-4" />
                Générer
              </button>
            </div>
          </div>
        </div>
      </template>
    </Modal>

    <!-- Preview Modal for generated documents -->
    <DynamicDocPreview :isOpen="showPreview" :templateId="previewTemplateId" :documentData="previewData" @update:isOpen="showPreview = false" />
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue';
import {
  Truck, Search, Package, Eye, X, Check, FileText,
  ArrowRightLeft, ChevronDown, MapPin
} from 'lucide-vue-next';
import Modal from '@/components/profile/Modal.vue';
import DynamicDocPreview from '@/components/logistics/DynamicDocPreview.vue';

const immobiliers = [
  { id: 'IMM-001', nom: 'Dépôt Central Goma', type: 'Dépôt' },
  { id: 'IMM-002', nom: 'Entrepôt Bukavu', type: 'Dépôt' },
  { id: 'IMM-003', nom: 'Zone de Transit Kisangani', type: 'Zone de Stockage' },
  { id: 'IMM-004', nom: 'Quai de Déchargement Matadi', type: 'Quai de Chargement' },
];

const bonsCommande = ref([
  {
    reference: 'BC-2026-001', fournisseur: 'Alpha Fourniture SARL', type: 'Matière Première',
    origine: 'Port de Matadi', destination: 'Dépôt Central Goma', eta: '2026-07-15',
    statut: 'en_transit', open: false,
    articles: [
      { id: 'ART-001', ref: 'MP-001', designation: 'Ciment Portland 42.5', qte: 5000, arrive: false },
      { id: 'ART-002', ref: 'MP-002', designation: 'Fer à Béton D12', qte: 2000, arrive: false },
    ]
  },
  {
    reference: 'BC-2026-002', fournisseur: 'Beta Composants S.A.', type: 'Marchandise',
    origine: 'Port de Mombasa', destination: 'Entrepôt Bukavu', eta: '2026-07-28',
    statut: 'en_transit', open: false,
    articles: [
      { id: 'ART-003', ref: 'MCH-001', designation: 'Panneaux Solaires 450W', qte: 500, arrive: false },
      { id: 'ART-004', ref: 'MCH-002', designation: 'Groupes Électrogènes 250KVA', qte: 10, arrive: false, destination: 'Dépôt Central Goma' },
    ]
  },
  {
    reference: 'BC-2026-003', fournisseur: 'Gamma Emballage', type: 'Fourniture',
    origine: 'Kinshasa', destination: 'Dépôt Central Goma', eta: '2026-06-30',
    statut: 'arrive', open: false,
    articles: [
      { id: 'ART-005', ref: 'FRS-001', designation: 'Sacs Emballage 50kg', qte: 10000, arrive: true },
      { id: 'ART-006', ref: 'FRS-002', designation: 'Film Étirable', qte: 500, arrive: true },
    ]
  },
  {
    reference: 'BC-2026-004', fournisseur: 'Delta Supply RDC', type: 'Matière Première',
    origine: 'Lubumbashi', destination: 'Zone de Transit Kisangani', eta: '2026-08-10',
    statut: 'en_transit', open: false,
    articles: [
      { id: 'ART-007', ref: 'MP-003', designation: 'Cuivre Cathode', qte: 1000, arrive: false },
    ]
  },
  {
    reference: 'BC-2026-005', fournisseur: 'Alpha Fourniture SARL', type: 'Services',
    origine: 'Port de Dar Es Salaam', destination: 'Quai de Déchargement Matadi', eta: '2026-07-05',
    statut: 'transfert', open: false,
    articles: [
      { id: 'ART-008', ref: 'SVC-001', designation: 'Conteneur 40\' Equipment', qte: 5, arrive: false, origine: 'Port de Dar Es Salaam', destination: 'Entrepôt Bukavu' },
    ]
  },
]);

const searchQuery = ref('');
const filterStatut = ref('');
const showDetailModal = ref(false);
const showTransfertModal = ref(false);
const showDocumentModal = ref(false);
const showPreview = ref(false);
const previewTemplateId = ref('');
const previewData = ref(null);
const selectAllTransfert = ref(false);
const detailBC = ref({ reference: '', fournisseur: '', type: '', origine: '', destination: '', eta: '', articles: [] });

const transfertForm = reactive({ origine: '', destination: '' });
const docForm = reactive({ type: 'lv', bcRef: '' });

const filteredBCs = computed(() => {
  return bonsCommande.value.filter(bc => {
    const q = searchQuery.value.toLowerCase();
    const matchSearch = !q || bc.reference.toLowerCase().includes(q) || bc.fournisseur.toLowerCase().includes(q) || bc.articles.some(a => a.designation.toLowerCase().includes(q));
    const matchStatut = !filterStatut.value || bc.statut === filterStatut.value;
    return matchSearch && matchStatut;
  });
});

const articlesTransferables = computed(() => {
  const arts = [];
  bonsCommande.value.forEach(bc => {
    bc.articles.forEach(a => {
      if (!a.arrive) arts.push({ ...a, bcRef: bc.reference, selected: false, origine: a.origine || bc.origine, destination: a.destination || bc.destination });
    });
  });
  return arts;
});

const transfertValide = computed(() => {
  return transfertForm.origine && transfertForm.destination && transfertForm.origine !== transfertForm.destination && articlesTransferables.value.some(a => a.selected);
});

const stats = computed(() => {
  const total = bonsCommande.value.reduce((s, bc) => s + totalQte(bc.articles), 0);
  const enTransit = bonsCommande.value.filter(bc => bc.statut === 'en_transit').length;
  const arrives = bonsCommande.value.filter(bc => bc.statut === 'arrive').length;
  const transferts = bonsCommande.value.filter(bc => bc.statut === 'transfert').length;
  return [
    { label: 'Unités en Transit', value: total.toLocaleString(), icon: Package, color: 'bg-amber-100 text-amber-600' },
    { label: 'BC en Transit', value: enTransit, icon: Truck, color: 'bg-blue-100 text-blue-600' },
    { label: 'BC Arrivés', value: arrives, icon: Check, color: 'bg-emerald-100 text-emerald-600' },
    { label: 'BC en Transfert', value: transferts, icon: ArrowRightLeft, color: 'bg-violet-100 text-violet-600' },
  ];
});

function totalQte(articles) {
  return articles.reduce((s, a) => s + (a.qte || 0), 0);
}

function estEnRetard(eta) {
  return eta && new Date(eta) < new Date();
}

function couleurType(type) {
  const map = {
    'Matière Première': 'bg-blue-100 text-blue-600',
    'Marchandise': 'bg-emerald-100 text-emerald-600',
    'Fourniture': 'bg-amber-100 text-amber-600',
    'Services': 'bg-violet-100 text-violet-600',
  };
  return map[type] || 'bg-slate-100 text-slate-600';
}

function couleurStatut(statut) {
  const map = {
    'en_transit': 'bg-amber-100 text-amber-600',
    'arrive': 'bg-emerald-100 text-emerald-600',
    'transfert': 'bg-violet-100 text-violet-600',
  };
  return map[statut] || 'bg-slate-100 text-slate-600';
}

function ouvrirDetailBC(bc) {
  detailBC.value = { ...bc, articles: JSON.parse(JSON.stringify(bc.articles)) };
  showDetailModal.value = true;
}

function marquerArrive(bc, art) {
  art.arrive = true;
  if (bc.articles.every(a => a.arrive)) bc.statut = 'arrive';
}

function openTransfertModal() {
  transfertForm.origine = '';
  transfertForm.destination = '';
  selectAllTransfert.value = false;
  showTransfertModal.value = true;
}

function toggleSelectAll() {
  articlesTransferables.value.forEach(a => a.selected = selectAllTransfert.value);
}

function executerTransfert() {
  const selected = articlesTransferables.value.filter(a => a.selected);
  selected.forEach(art => {
    const bc = bonsCommande.value.find(b => b.reference === art.bcRef);
    if (bc) {
      const target = bc.articles.find(a => a.id === art.id);
      if (target) {
        target.origine = transfertForm.destination;
        target.destination = transfertForm.origine;
      }
    }
  });
  showTransfertModal.value = false;
}

function openDocumentModal() {
  docForm.type = 'lv';
  docForm.bcRef = '';
  showDocumentModal.value = true;
}

function genererDocument(type, bc) {
  const data = {
    reference: bc.reference,
    fournisseur: bc.fournisseur,
    date: new Date().toLocaleDateString('fr-FR'),
    articles: bc.articles.map(a => ({ reference: a.ref, description: a.designation, quantite: a.qte, unite: 'Pcs' })),
    rawData: {
      origine: bc.origine,
      destination: bc.destination,
      eta: bc.eta,
      type_document: type,
    }
  };
  previewData.value = data;
  previewTemplateId.value = 'bon_commande';
  showPreview.value = true;
  showDetailModal.value = false;
  showDocumentModal.value = false;
}

function genererDocumentDepuisFormulaire() {
  const bc = bonsCommande.value.find(b => b.reference === docForm.bcRef);
  if (!bc) return;
  genererDocument(docForm.type, bc);
}
</script>
