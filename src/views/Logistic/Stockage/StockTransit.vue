<template>
  <div class="p-4 space-y-4 animate-in fade-in duration-500 pb-10 font-inter">

    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-xl font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none">Mouvements <span class="text-amani-primary">de Stock</span></h1>
        <p class="text-[9px] text-slate-400 uppercase font-black tracking-[0.3em] mt-1 font-poppins">Réception, Expédition & Transferts</p>
      </div>
      <button @click="showVirtualDepots = !showVirtualDepots"
        class="px-3 py-2 rounded-lg text-[8px] font-black uppercase tracking-widest transition-all flex items-center gap-2 border"
        :class="showVirtualDepots ? 'bg-amani-primary border-amani-primary text-white' : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500'">
        <Database class="w-3.5 h-3.5" /> {{ showVirtualDepots ? 'Masquer' : 'Dépôts Virtuels' }}
      </button>
    </div>

    <div class="flex gap-2">
      <button v-for="type in transactionTypes" :key="type.id" @click="selectTransactionType(type.id)"
        :class="[
          'flex items-center gap-2 px-4 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all border',
          selectedType === type.id
            ? 'bg-' + type.color + '-50 dark:bg-' + type.color + '-900/10 border-' + type.color + '-500 text-' + type.color + '-500'
            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-400 hover:border-amani-primary/30'
        ]">
        <component :is="type.icon" class="w-3.5 h-3.5" /> {{ type.label }}
      </button>
    </div>

    <template v-if="selectedType">
      <div class="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">

        <Transition enter-active-class="transition duration-300 ease-out" enter-from-class="-translate-x-8 opacity-0" enter-to-class="translate-x-0 opacity-100">
          <div v-if="showVirtualDepots" class="xl:col-span-3 space-y-3">
            <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm sticky top-24">
              <h4 class="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 flex items-center gap-2 font-poppins">
                <Receipt class="w-3.5 h-3.5 text-amani-primary" /> Stock sur Factures
              </h4>
              <div v-for="depot in virtualDepots" :key="depot.id"
                class="p-3 rounded-lg border transition-all cursor-pointer group mb-2"
                :class="selectedDepotId === depot.id ? 'bg-amani-primary/5 border-amani-primary' : 'bg-slate-50 dark:bg-slate-800 border-transparent hover:border-slate-200 dark:hover:border-slate-700'"
                @click="selectedDepotId = depot.id">
                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-2">
                    <FileText class="w-3.5 h-3.5 text-amani-primary" />
                    <div>
                      <p class="text-[8px] font-black text-amani-primary uppercase tracking-tighter">{{ depot.id }}</p>
                      <p class="text-[8px] font-bold text-slate-500 dark:text-slate-400 truncate max-w-[120px]">{{ depot.name }}</p>
                    </div>
                  </div>
                </div>
                <div v-if="selectedDepotId === depot.id" class="mt-3 pt-3 border-t border-amani-primary/10 space-y-2 animate-in slide-in-from-top-2 duration-300">
                  <div v-for="item in depot.items" :key="item.ref" class="flex items-center justify-between text-[8px]">
                    <span class="font-black text-slate-600 dark:text-slate-300">{{ item.ref }}</span>
                    <span class="font-black text-amani-primary">{{ item.qty }} {{ item.unit }}</span>
                  </div>
                  <button @click.stop="importItems(depot)" class="w-full py-2 bg-amani-primary text-white rounded-lg text-[8px] font-black uppercase tracking-widest hover:opacity-90 transition-all mt-2">
                    Injecter
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Transition>

        <div :class="[showVirtualDepots ? 'xl:col-span-6' : 'xl:col-span-8', 'space-y-4 transition-all duration-300']">
          <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm">
            <h4 class="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 flex items-center gap-2 font-poppins">
              <Info class="w-3.5 h-3.5 text-amani-primary" /> Configuration
            </h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-3">Référence Externe</label>
                <div class="relative mt-1">
                  <Hash class="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                  <input type="text" v-model="transactionForm.external_ref" placeholder="PO-2026-X1"
                    class="w-full bg-slate-50 dark:bg-slate-800 border border-transparent focus:border-amani-primary rounded-lg pl-9 pr-3 py-2 text-[9px] font-black uppercase tracking-widest outline-none transition-all dark:text-white" />
                </div>
              </div>
              <div>
                <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-3">Date</label>
                <div class="relative mt-1">
                  <Calendar class="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                  <input type="date" v-model="transactionForm.date"
                    class="w-full bg-slate-50 dark:bg-slate-800 border border-transparent focus:border-amani-primary rounded-lg pl-9 pr-3 py-2 text-[9px] font-black uppercase tracking-widest outline-none transition-all dark:text-white" />
                </div>
              </div>
              <div v-if="selectedType !== 'Réception'">
                <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-3">Provenance</label>
                <div class="relative mt-1">
                  <ArrowUpRight class="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-rose-400" />
                  <select v-model="transactionForm.from_immobilier" class="w-full bg-slate-50 dark:bg-slate-800 border border-transparent focus:border-rose-500 rounded-lg pl-9 pr-3 py-2 text-[9px] font-black uppercase tracking-widest outline-none dark:text-white appearance-none cursor-pointer">
                    <optgroup label="Dépôts Physiques"><option v-for="immo in availableImmobiliers" :key="immo" :value="immo">{{ immo }}</option></optgroup>
                    <optgroup label="Dépôts Virtuels"><option v-for="depot in virtualDepots" :key="depot.id" :value="depot.id">{{ depot.id }}</option></optgroup>
                  </select>
                </div>
              </div>
              <div v-if="selectedType !== 'Livraison'">
                <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-3">Destination</label>
                <div class="relative mt-1">
                  <ArrowDownLeft class="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-emerald-400" />
                  <select v-model="transactionForm.to_immobilier" class="w-full bg-slate-50 dark:bg-slate-800 border border-transparent focus:border-emerald-500 rounded-lg pl-9 pr-3 py-2 text-[9px] font-black uppercase tracking-widest outline-none dark:text-white appearance-none cursor-pointer">
                    <option v-for="immo in availableImmobiliers" :key="immo" :value="immo">{{ immo }}</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div class="p-3 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <h4 class="text-[9px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-300 font-poppins flex items-center gap-2">
                <ListFilter class="w-3.5 h-3.5 text-amani-primary" /> Catalogue
              </h4>
              <div class="relative w-56">
                <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-400" />
                <input type="text" v-model="searchQuery" placeholder="Rechercher..."
                  class="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-lg pl-8 pr-3 py-1.5 text-[8px] font-black uppercase tracking-widest outline-none dark:text-white" />
              </div>
            </div>
            <div class="overflow-x-auto max-h-[400px]">
              <table class="w-full text-left border-collapse">
                <thead class="sticky top-0 z-10 bg-slate-50/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800">
                  <tr class="text-[8px] font-black uppercase tracking-widest text-slate-400">
                    <th class="p-2 text-center w-10"><input type="checkbox" @change="toggleAllProducts" :checked="isAllSelected" class="w-3.5 h-3.5 rounded border-slate-200 text-amani-primary focus:ring-amani-primary" /></th>
                    <th class="p-2">Réf & Nom</th>
                    <th class="p-2 text-right w-14">Stock</th>
                    <th class="p-2 text-center w-20">Catégorie</th>
                    <th class="p-2 text-center w-12">Unité</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
                  <tr v-for="prod in filteredProducts" :key="prod.ref"
                    :class="['group transition-all', isProductSelected(prod.ref) ? 'bg-amani-primary/[0.03]' : 'hover:bg-slate-50/50 dark:hover:bg-slate-800/30']">
                    <td class="p-2 text-center"><input type="checkbox" v-model="selectedProductRefs" :value="prod.ref" class="w-3.5 h-3.5 rounded border-slate-200 text-amani-primary focus:ring-amani-primary" /></td>
                    <td class="p-2">
                      <p class="text-[9px] font-black text-slate-800 dark:text-white font-poppins leading-none">{{ prod.name }}</p>
                      <p class="text-[7px] text-amani-primary/60 font-black uppercase mt-0.5">{{ prod.ref }}</p>
                    </td>
                    <td class="p-2 text-right text-[10px] font-black font-poppins text-slate-400">{{ prod.qty.toLocaleString() }}</td>
                    <td class="p-2 text-center">
                      <span :class="stockCategoryColors[prod.category as keyof typeof stockCategoryColors] || 'bg-slate-100 text-slate-400'" class="px-2 py-0.5 rounded text-[7px] font-black uppercase tracking-widest font-poppins">{{ stockCategoryLabels[prod.category as keyof typeof stockCategoryLabels] || prod.category }}</span>
                    </td>
                    <td class="p-2 text-center text-[8px] font-black text-slate-400">{{ prod.unit }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="xl:col-span-3 sticky top-24">
          <div class="bg-slate-950 p-4 rounded-lg shadow-sm border border-white/5">
            <div class="flex justify-between items-center mb-4">
              <h4 class="text-[9px] font-black text-white/30 uppercase tracking-[0.3em] font-poppins">Lignes du Bon</h4>
              <span class="bg-amani-primary text-white px-2 py-0.5 rounded text-[8px] font-black font-poppins">{{ transactionForm.lines.length }}</span>
            </div>
            <div v-if="transactionForm.lines.length === 0" class="py-10 text-center space-y-3">
              <ShoppingBag class="w-8 h-8 text-white/10 mx-auto" />
              <p class="text-[8px] text-white/30 font-black uppercase tracking-widest font-poppins">Aucun article</p>
            </div>
            <div v-else class="space-y-2 max-h-[50vh] overflow-y-auto">
              <div v-for="(line, index) in transactionForm.lines" :key="line.ref"
                class="bg-white/5 p-3 rounded-lg border transition-all"
                :class="getLineError(line) ? 'border-rose-500/50 bg-rose-500/5' : 'border-white/5 hover:border-white/10'">
                <div class="flex items-start justify-between mb-2">
                  <div>
                    <p class="text-[8px] font-black text-amani-primary uppercase tracking-widest font-poppins">{{ line.ref }}</p>
                    <p class="text-[10px] font-black text-white truncate max-w-[120px] font-poppins leading-none">{{ getProductName(line.ref) }}</p>
                  </div>
                  <button @click="removeSelectedRef(line.ref)" class="text-white/20 hover:text-rose-400 transition-colors"><XCircle class="w-3.5 h-3.5" /></button>
                </div>
                <div class="grid grid-cols-2 gap-2 mb-2">
                  <div>
                    <label class="text-[7px] font-black text-white/20 uppercase tracking-widest font-poppins">Qté</label>
                    <input type="number" v-model.number="line.quantity" min="1" class="w-full bg-white/5 border-none rounded px-2 py-1.5 text-sm font-black text-white font-poppins outline-none focus:bg-white/10 transition-all" />
                  </div>
                  <div>
                    <label class="text-[7px] font-black text-white/20 uppercase tracking-widest font-poppins">Loc.</label>
                    <input type="text" v-model="line.location_code" placeholder="A-01" class="w-full bg-white/5 border-none rounded px-2 py-1.5 text-sm font-black text-white font-poppins outline-none focus:bg-white/10 transition-all uppercase placeholder:text-[8px]" />
                  </div>
                </div>
                <div class="flex flex-wrap gap-1 pt-1.5 border-t border-white/5">
                  <button v-for="doc in line.documents" :key="doc.type" @click="voirDocument(line, doc)"
                    class="px-1.5 py-0.5 rounded text-[6px] font-black uppercase tracking-widest border transition-all"
                    :class="doc.checked ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-white/5 text-white/30 border-white/10 hover:text-white/60'">
                    {{ doc.label }}
                  </button>
                </div>
              </div>
            </div>
            <div class="mt-4 pt-4 border-t border-white/5">
              <button @click="processTransaction" :disabled="!isTransactionValid"
                class="w-full py-3 rounded-lg text-white text-[9px] font-black uppercase tracking-widest transition-all disabled:opacity-20 font-poppins flex items-center justify-center gap-2"
                :class="getValidationGradient()">
                <Save class="w-4 h-4" /> Valider
              </button>
              <p v-if="!isTransactionValid && transactionForm.lines.length > 0" class="text-center text-[7px] text-rose-400 font-black mt-2 uppercase tracking-widest">{{ validationErrorMessage }}</p>
            </div>
          </div>
        </div>
      </div>
    </template>

    <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
      <div class="p-3 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-950/50">
        <div class="flex items-center gap-3">
          <History class="w-4 h-4 text-slate-500" />
          <h2 class="text-[10px] font-black uppercase tracking-wider text-slate-700 dark:text-slate-200 font-poppins leading-none">Journal des Activités</h2>
        </div>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="text-[8px] font-black uppercase tracking-widest text-slate-400 bg-slate-50/20 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-800">
              <th class="p-2">Réf.</th>
              <th class="p-2 w-20">Type</th>
              <th class="p-2 w-16">Date</th>
              <th class="p-2">Trajet</th>
              <th class="p-2 text-right w-12">Vol.</th>
              <th class="p-2 text-center w-28">Documents</th>
              <th class="p-2 text-center w-16">État</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
            <tr v-for="tr in transactionHistory" :key="tr.bon_ref" class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all">
              <td class="p-2">
                <p class="text-[9px] font-black text-slate-900 dark:text-white font-poppins leading-none">{{ tr.bon_ref }}</p>
                <p class="text-[7px] text-slate-400 font-black uppercase tracking-widest mt-0.5">{{ tr.external_ref }}</p>
              </td>
              <td class="p-2">
                <span :class="getHistoryBadgeClass(tr.type)" class="px-2 py-0.5 rounded text-[7px] font-black uppercase tracking-widest font-poppins border">{{ tr.type }}</span>
              </td>
              <td class="p-2 text-[9px] font-black text-slate-400 font-poppins">{{ tr.date }}</td>
              <td class="p-2">
                <div class="flex items-center gap-2 text-[8px] font-black font-poppins text-slate-500 uppercase">
                  <span v-if="tr.from_immobilier">{{ tr.from_immobilier }}</span>
                  <ArrowRight class="w-3 h-3 text-amani-primary opacity-40" v-if="tr.from_immobilier && tr.to_immobilier" />
                  <span v-if="tr.to_immobilier" class="text-amani-primary">{{ tr.to_immobilier }}</span>
                </div>
              </td>
              <td class="p-2 text-right text-[10px] font-black text-slate-700 dark:text-slate-200 font-poppins">{{ tr.lines_count }}</td>
              <td class="p-2">
                <div class="flex flex-wrap gap-1 justify-center">
                  <button v-for="doc in mouvementDocs(tr.bon_ref)" :key="doc.id" @click="voirDocument(tr, doc)"
                    class="px-1.5 py-0.5 rounded text-[6px] font-black uppercase tracking-widest border bg-blue-500/10 text-blue-500 border-blue-500/20">
                    {{ docLabels[doc.type as keyof typeof docLabels] || doc.type }}
                  </button>
                  <button @click="annexerDocRapide(tr)" class="px-1 py-0.5 rounded text-[6px] font-black uppercase tracking-widest border border-dashed border-white/20 text-white/30 hover:text-amani-primary hover:border-amani-primary/30">
                    + Doc
                  </button>
                </div>
              </td>
              <td class="p-2 text-center">
                <BadgeCheck class="w-4 h-4 text-emerald-500 mx-auto" />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <Modal v-if="showDocModal" @close="showDocModal = false">
      <template #body>
        <div class="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-xl shadow-lg overflow-hidden">
          <div class="p-4 bg-slate-950 text-white flex justify-between items-center">
            <div class="flex items-center gap-3">
              <FileText class="w-5 h-5 text-amani-primary" />
              <h3 class="text-sm font-black uppercase tracking-tighter font-poppins">Document — {{ docTarget?.bon_ref }}</h3>
            </div>
            <button @click="showDocModal = false" class="p-1 hover:bg-white/10 rounded-lg transition-all"><X class="w-5 h-5" /></button>
          </div>
          <div class="p-4 space-y-4">
            <div v-if="mouvementDocs(docTarget?.bon_ref || '').length" class="space-y-2">
              <div v-for="doc in mouvementDocs(docTarget?.bon_ref || '')" :key="doc.id"
                class="flex items-center justify-between p-2 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-100 dark:border-slate-700">
                <div>
                  <p class="text-[9px] font-black text-slate-800 dark:text-white font-poppins">{{ docLabels[doc.type as keyof typeof docLabels] || doc.type }}</p>
                  <p class="text-[7px] text-slate-400 font-black uppercase tracking-widest mt-0.5">{{ doc.reference }} <span v-if="doc.tiers">• {{ doc.tiers }}</span></p>
                </div>
                <span class="text-[7px] text-slate-400 font-black uppercase">{{ doc.date }}</span>
              </div>
            </div>
            <p v-else class="text-[9px] text-slate-400 font-black uppercase tracking-widest text-center py-6">Aucun document annexé</p>
            <div class="border-t border-slate-200 dark:border-slate-700 pt-4 space-y-3">
              <p class="text-[8px] font-black uppercase text-slate-400 tracking-widest font-poppins">Annexer</p>
              <div class="grid grid-cols-2 gap-3">
                <select v-model="docForm.type" class="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-transparent focus:border-amani-primary rounded-lg text-[8px] font-black uppercase tracking-widest outline-none dark:text-white">
                  <option value="bon_livraison_fournisseur">BL Fournisseur</option>
                  <option value="bon_transfert">Bon Transfert</option>
                  <option value="interchange">Interchange</option>
                  <option value="bon_reception">Bon Réception</option>
                  <option value="cmr">Lettre Voiture</option>
                  <option value="bon_transbordement">Transbordement</option>
                </select>
                <input v-model="docForm.reference" placeholder="Réf." class="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-transparent focus:border-amani-primary rounded-lg text-[8px] font-black uppercase tracking-widest outline-none dark:text-white" />
              </div>
              <input v-model="docForm.tiers" placeholder="Tiers (transporteur…)" class="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-transparent focus:border-amani-primary rounded-lg text-[8px] font-black uppercase tracking-widest outline-none dark:text-white" />
              <button @click="saveDocAnnexe" :disabled="!docForm.reference" class="w-full py-3 bg-amani-primary text-white rounded-lg text-[8px] font-black uppercase tracking-widest hover:opacity-90 transition-all font-poppins flex items-center justify-center gap-2 disabled:opacity-30">
                <Save class="w-4 h-4" /> Annexer
              </button>
            </div>
          </div>
        </div>
      </template>
    </Modal>

    <DynamicDocPreview :isOpen="docPreview.isOpen" :templateId="docPreview.templateId" :documentData="docPreview.doc" @update:isOpen="docPreview.isOpen = $event" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { useStockStore } from '@/composables/useStockStore';
import { useStockageStore, stockCategoryLabels, stockCategoryColors } from '@/composables/useStockageStore';
import Modal from '@/components/profile/Modal.vue';
import DynamicDocPreview from '@/components/logistics/DynamicDocPreview.vue';
import {
  Truck, ArrowDownToLine, ArrowUpFromLine, ArrowRightLeft,
  ArrowUpRight, ArrowDownLeft, FileText, Database, Receipt,
  Hash, Calendar, Search, ListFilter, Save, History,
  Warehouse, MapPin, ArrowRight, BadgeCheck, XCircle,
  ShoppingBag, AlertTriangle, Info, PlusCircle, X
} from 'lucide-vue-next';

const stockStore = useStockStore();
const stockageStore = useStockageStore();

const docLabels: Record<string, string> = {
  bon_livraison_fournisseur: 'BL',
  bon_livraison_client: 'BL Client',
  bon_transfert: 'BT',
  bon_reception: 'BR',
  interchange: 'Inter.',
  cmr: 'LV',
  bon_transbordement: 'Transb.',
}

const docPreview = ref({ isOpen: false, doc: null as any, templateId: '' })

function voirDocument(context: any, doc: any) {
  docPreview.value.templateId = doc.type
  docPreview.value.doc = {
    id: `DOC-${Date.now()}`, type: doc.type,
    reference: doc.reference || `${doc.label}-${Date.now().toString().slice(-4)}`,
    date: new Date().toISOString().slice(0, 10),
    titre: `${docLabels[doc.type as keyof typeof docLabels] || doc.type} - ${context.bon_ref || context.ref}`
  }
  docPreview.value.isOpen = true
}

interface DocRef { type: string; label: string; checked: boolean }
interface CartLine { ref: string; quantity: number; location_code: string; documents: DocRef[] }

const showDocModal = ref(false)
const docTarget = ref<any>(null)
const docForm = ref({ type: 'bon_livraison_fournisseur', reference: '', tiers: '', date: new Date().toISOString().slice(0, 10) })

const mouvementDocs = (bonRef: string) => stockageStore.documentsStockage.value.filter(d => d.mouvement_id === bonRef)

function openDocumentModal(tr: any) {
  docTarget.value = tr
  showDocModal.value = true
}

function annexerDocRapide(tr: any) {
  docTarget.value = tr
  docForm.value = { type: 'bon_livraison_fournisseur', reference: `${tr.bon_ref}-BL`, tiers: '', date: new Date().toISOString().slice(0, 10) }
  showDocModal.value = true
}

function saveDocAnnexe() {
  if (!docForm.value.reference) return
  stockageStore.addDocument({
    id: `DOC-${Date.now()}`,
    type: docForm.value.type as any,
    reference: docForm.value.reference,
    mouvement_id: docTarget.value?.bon_ref || '',
    date: docForm.value.date,
    tiers: docForm.value.tiers || undefined,
  })
  showDocModal.value = false
}

const transactionTypes = [
  { id: 'Réception', label: 'Réception', desc: 'Flux Entrant', icon: ArrowDownToLine, color: 'emerald' },
  { id: 'Livraison', label: 'Livraison', desc: 'Flux Sortant', icon: ArrowUpFromLine, color: 'rose' },
  { id: 'Transfert', label: 'Transfert', desc: 'Mouvement Interne', icon: ArrowRightLeft, color: 'amani-primary' }
];

const availableImmobiliers = ref(['DEP-PRIN', 'STOCK-PROD', 'MAG-VENTE', 'TRANSIT']);
const selectedType = ref<string | null>(null);
const searchQuery = ref('');
const selectedProductRefs = ref<string[]>([]);
const showVirtualDepots = ref(true);
const selectedDepotId = ref<string | null>(null);

const virtualDepots = ref([
  { id: 'FAC-2026-001', name: 'Achat Composants', items: [{ ref: 'COMP-62', qty: 500, unit: 'Pce' }, { ref: 'P-FIN-Z', qty: 100, unit: 'Pce' }] },
  { id: 'FAC-2026-002', name: 'Fourniture MP', items: [{ ref: 'PLAS-G', qty: 1500, unit: 'Kg' }] }
]);

function emptyDocs(): DocRef[] {
  return [
    { type: 'bon_commande', label: 'BC', checked: false },
    { type: 'bon_livraison_fournisseur', label: 'BL', checked: false },
    { type: 'cmr', label: 'LV', checked: false },
    { type: 'interchange', label: 'Inter.', checked: false },
    { type: 'bon_transbordement', label: 'Transb.', checked: false },
  ]
}

const transactionForm = ref({
  external_ref: '', date: new Date().toISOString().slice(0, 10),
  from_immobilier: '', to_immobilier: '',
  lines: [] as CartLine[]
});

const transactionHistory = ref<any[]>([
  { bon_ref: 'BR-2026-001', type: 'Réception', date: '2026-04-15', external_ref: 'PO-2026-112', from_immobilier: null, to_immobilier: 'DEP-PRIN', lines_count: 2 },
  { bon_ref: 'BT-2026-002', type: 'Transfert', date: '2026-04-16', external_ref: 'MOVE-01', from_immobilier: 'DEP-PRIN', to_immobilier: 'STOCK-PROD', lines_count: 1 },
  { bon_ref: 'BL-2026-003', type: 'Livraison', date: '2026-04-16', external_ref: 'INV-3004', from_immobilier: 'MAG-VENTE', to_immobilier: null, lines_count: 3 }
]);

const filteredProducts = computed(() => {
  const q = searchQuery.value.toLowerCase();
  return stockStore.stockLevels.value.filter(p => p.name.toLowerCase().includes(q) || p.ref.toLowerCase().includes(q));
});

const isAllSelected = computed(() => filteredProducts.value.length > 0 && filteredProducts.value.every(p => selectedProductRefs.value.includes(p.ref)));

const isTransactionValid = computed(() => {
  if (!selectedType.value || transactionForm.value.lines.length === 0) return false;
  if (selectedType.value !== 'Réception' && !transactionForm.value.from_immobilier) return false;
  if (selectedType.value !== 'Livraison' && !transactionForm.value.to_immobilier) return false;
  if (transactionForm.value.lines.some(l => getLineError(l) !== null)) return false;
  return transactionForm.value.lines.every(line => line.quantity > 0 && line.location_code?.trim() !== '');
});

const validationErrorMessage = computed(() => {
  if (transactionForm.value.lines.some(l => getLineError(l))) return 'Stock insuffisant';
  if (transactionForm.value.lines.length > 0) return 'Configurez toutes les lignes';
  return '';
});

watch(selectedProductRefs, (newRefs) => {
  const currentLinesRefs = transactionForm.value.lines.map(l => l.ref);
  newRefs.forEach(refCode => {
    if (!currentLinesRefs.includes(refCode)) {
      transactionForm.value.lines.push({ ref: refCode, quantity: 1, location_code: 'A-01', documents: emptyDocs() });
    }
  });
  transactionForm.value.lines = transactionForm.value.lines.filter(l => newRefs.includes(l.ref));
}, { deep: true });

function selectTransactionType(type: string) {
  selectedType.value = type;
  transactionForm.value.from_immobilier = type === 'Réception' ? '' : 'DEP-PRIN';
  transactionForm.value.to_immobilier = type === 'Livraison' ? '' : 'DEP-PRIN';
}

function toggleAllProducts() { selectedProductRefs.value = isAllSelected.value ? [] : filteredProducts.value.map(p => p.ref); }
function isProductSelected(refCode: string) { return selectedProductRefs.value.includes(refCode); }
function removeSelectedRef(refCode: string) { selectedProductRefs.value = selectedProductRefs.value.filter(r => r !== refCode); }
function getProductName(refCode: string) { return stockStore.stockLevels.value.find(p => p.ref === refCode)?.name || 'Ref. Inconnue'; }

function getLineError(line: CartLine) {
  if (selectedType.value === 'Réception') return null;
  const isVirtual = virtualDepots.value.some(d => d.id === transactionForm.value.from_immobilier);
  const available = isVirtual ? (virtualDepots.value.find(d => d.id === transactionForm.value.from_immobilier)?.items.find(i => i.ref === line.ref)?.qty || 0) : (stockStore.stockLevels.value.find(p => p.ref === line.ref)?.qty || 0);
  return line.quantity > available ? `Max: ${available}` : null;
}

function getValidationGradient() {
  if (selectedType.value === 'Réception') return 'bg-emerald-500 hover:bg-emerald-600';
  if (selectedType.value === 'Livraison') return 'bg-rose-500 hover:bg-rose-600';
  return 'bg-amani-primary hover:bg-amani-primary/90';
}

function getHistoryBadgeClass(type: string) {
  if (type === 'Réception') return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
  if (type === 'Livraison') return 'bg-rose-500/10 text-rose-500 border-rose-500/20';
  return 'bg-amani-primary/10 text-amani-primary border-amani-primary/20';
}

function importItems(depot: any) {
  depot.items.forEach((item: any) => {
    if (!selectedProductRefs.value.includes(item.ref)) selectedProductRefs.value.push(item.ref);
    const line = transactionForm.value.lines.find(l => l.ref === item.ref);
    if (line) line.quantity = item.qty;
  });
  if (selectedType.value === 'Transfert') transactionForm.value.from_immobilier = depot.id;
}

function processTransaction() {
  if (!isTransactionValid.value) return;
  const newBonRef = `${selectedType.value!.slice(0, 2).toUpperCase()}-${Math.floor(Math.random() * 9000) + 1000}`;
  transactionForm.value.lines.forEach(line => {
    if (selectedType.value === 'Réception') stockStore.addStock(line.ref, line.quantity, { location: line.location_code });
    else if (selectedType.value === 'Livraison') stockStore.removeStock(line.ref, line.quantity);
    else {
      if (!virtualDepots.value.some(d => d.id === transactionForm.value.from_immobilier)) stockStore.removeStock(line.ref, line.quantity);
      stockStore.addStock(line.ref, line.quantity, { location: line.location_code });
    }
    line.documents.filter(d => d.checked).forEach(doc => {
      stockageStore.addDocument({
        id: `DOC-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        type: doc.type as any,
        reference: `${newBonRef}-${doc.label}`,
        mouvement_id: newBonRef,
        date: transactionForm.value.date,
      })
    })
  });
  transactionHistory.value.unshift({
    bon_ref: newBonRef, type: selectedType.value, date: transactionForm.value.date,
    external_ref: transactionForm.value.external_ref || 'N/A',
    from_immobilier: transactionForm.value.from_immobilier,
    to_immobilier: transactionForm.value.to_immobilier, lines_count: transactionForm.value.lines.length
  });
  stockageStore.addMouvement({
    id: newBonRef, type: selectedType.value.toLowerCase() as any, date: transactionForm.value.date,
    produits: transactionForm.value.lines.map(l => ({ ref: l.ref, qte: l.quantity, categorie: 'marchandises' as any })),
    from_immobilier: transactionForm.value.from_immobilier,
    to_immobilier: transactionForm.value.to_immobilier, statut: 'valide',
  });
  selectedType.value = null;
  selectedProductRefs.value = [];
}
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 4px; height: 4px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(63, 94, 181, 0.15); border-radius: 10px; }
</style>
