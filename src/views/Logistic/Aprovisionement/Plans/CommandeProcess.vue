<template>
  <div class="space-y-8 animate-in fade-in duration-700 pb-20">
    <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-2xl p-10 shadow-2xl border border-white dark:border-slate-800">
      <div class="flex items-start justify-between mb-10">
        <div>
          <span class="text-[9px] font-black uppercase text-amani-accent tracking-[0.3em] font-poppins">Processus 3</span>
          <h3 class="text-2xl font-black text-amani-primary dark:text-white uppercase tracking-tighter font-poppins mt-2">
            Cycle de <span class="text-amani-accent">Commande</span>
          </h3>
          <p class="text-[10px] text-slate-400 font-black mt-1">Commencez à n'importe quelle étape</p>
        </div>
      </div>

      <!-- Timeline -->
      <div class="flex items-center gap-2 mb-12 overflow-x-auto pb-4 no-scrollbar">
        <div v-for="(etape, i) in etapes" :key="i"
          class="flex items-center gap-2 shrink-0 cursor-pointer"
          @click="currentStep = i; currentDocEdit = null">
          <div class="flex items-center gap-3 px-6 py-4 rounded-xl transition-all border-2"
            :class="currentStep >= i ? 'bg-amani-primary/10 border-amani-primary text-amani-primary' : 'bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700 text-slate-400'">
            <div class="w-8 h-8 rounded-full flex items-center justify-center text-xs font-black font-poppins"
              :class="currentStep >= i ? 'bg-amani-primary text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-400'">{{ i + 1 }}</div>
            <div>
              <span class="text-[9px] font-black uppercase tracking-widest whitespace-nowrap">{{ etape.label }}</span>
              <span class="text-[7px] uppercase tracking-widest block" :class="etape.type === 'emit' ? 'text-amani-accent' : 'text-amber-500'">
                {{ etape.type === 'emit' ? 'Nous générons' : 'Fournisseur fournit' }}
              </span>
            </div>
          </div>
          <div v-if="i < etapes.length - 1" class="w-16 h-px bg-slate-200 dark:bg-slate-700 shrink-0"></div>
        </div>
      </div>

      <!-- Step content -->
      <div v-for="(etape, ei) in etapes" :key="ei">
        <div v-if="currentStep === ei">
          <div class="flex items-center justify-between mb-6">
            <div>
              <h4 class="text-lg font-black font-poppins uppercase tracking-tight text-slate-800 dark:text-white">{{ etape.label }}</h4>
              <p class="text-[9px] text-slate-400 font-black uppercase tracking-widest mt-1">{{ documentsParEtape[ei].length }} document{{ documentsParEtape[ei].length > 1 ? 's' : '' }}</p>
            </div>
            <button @click="ajouterDocument(ei)" class="flex items-center gap-2 px-5 py-3 text-white rounded-xl text-[9px] font-black uppercase tracking-widest shadow-lg hover:scale-105 active:scale-95 transition-all font-poppins" :class="couleurEtape(ei, 'btn')">
              <Plus class="w-3.5 h-3.5" /> Nouveau Document
            </button>
          </div>

          <div class="overflow-x-auto rounded-xl border border-slate-100 dark:border-slate-700">
            <table class="w-full text-left">
              <thead>
                <tr class="text-[9px] font-black uppercase tracking-widest text-slate-400 bg-slate-50 dark:bg-slate-950/50 font-poppins">
                  <th class="p-4 w-14">N°</th>
                  <th class="p-4">Réf.</th>
                  <th class="p-4" v-if="ei === 0">Type</th>
                  <th class="p-4">Fournisseur</th>
                  <th class="p-4">Incoterm</th>
                  <th class="p-4 text-center">Articles</th>
                  <th class="p-4 text-center">Liens</th>
                  <th class="p-4 text-center">Statut</th>
                  <th class="p-4 text-right w-48">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 dark:divide-slate-700">
                <tr v-for="(doc, di) in documentsParEtape[ei]" :key="doc.id" class="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group">
                  <td class="p-4">
                    <div class="w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-black text-white" :class="couleurEtape(ei, 'badge')">{{ String(di + 1).padStart(2, '0') }}</div>
                  </td>
                  <td class="p-4 font-black text-xs font-poppins">{{ doc.reference }}</td>
                  <td class="p-4 text-[10px] font-black" v-if="ei === 0">
                    <span class="px-2 py-1 rounded-lg text-[8px] font-black uppercase" :class="doc.type === 'appel-offre' ? 'bg-amani-primary/10 text-amani-primary' : 'bg-amber-100 text-amber-600'">
                      {{ doc.type === 'appel-offre' ? "Appel d'Offre" : 'DP' }}
                    </span>
                  </td>
                  <td class="p-4 text-[10px] font-black text-slate-500">{{ doc.fournisseur || '—' }}</td>
                  <td class="p-4 text-[10px] font-black text-slate-500">{{ doc.incoterm || '—' }}</td>
                  <td class="p-4 text-center font-black font-poppins text-xs">{{ doc.articles.length }}</td>
                  <td class="p-4 text-center">
                    <span v-if="doc.linkedDocIds.length" class="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[8px] font-black uppercase" :class="couleurDocLien(getDocById(doc.linkedDocIds[0])?.etapeIndex ?? ei)">
                      <Link class="w-2.5 h-2.5" /> {{ doc.linkedDocIds.length }}
                    </span>
                    <span v-else class="text-[9px] text-slate-300">—</span>
                  </td>
                  <td class="p-4 text-center">
                    <span class="px-3 py-1.5 rounded-lg text-[8px] font-black uppercase tracking-widest inline-block min-w-[70px]"
                      :class="doc.valide ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950/20' : 'bg-slate-100 text-slate-400 dark:bg-slate-800'">{{ doc.valide ? 'Validé' : 'Brouillon' }}</span>
                  </td>
                  <td class="p-4 text-right">
                    <div class="flex items-center justify-end gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
                      <button @click="ouvrirDocument(ei, di)" class="p-2 text-slate-400 hover:text-amani-primary rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700" title="Ouvrir"><Eye class="w-3.5 h-3.5" /></button>
                      <button v-if="!doc.valide" @click="validerDocument(ei, doc)" class="p-2 text-slate-400 hover:text-emerald-500 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700" title="Valider"><Check class="w-3.5 h-3.5" /></button>
                      <button v-if="ei < etapes.length - 1" @click="duplicateDocument(ei, di)" class="p-2 text-slate-400 hover:text-amani-accent rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700" title="Passer à l'étape suivante"><ArrowRight class="w-3.5 h-3.5" /></button>
                      <button @click="previewDocument(doc)" class="p-2 text-slate-400 hover:text-indigo-500 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700" title="Aperçu PDF"><FileText class="w-3.5 h-3.5" /></button>
                      <button @click="supprimerDocument(ei, di)" class="p-2 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700" title="Supprimer"><Trash2 class="w-3.5 h-3.5" /></button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div v-if="documentsParEtape[ei].length === 0" class="py-20 text-center opacity-30">
            <FileText class="w-16 h-16 mx-auto mb-4" />
            <p class="text-sm font-black uppercase tracking-widest">Aucun document dans cette étape</p>
          </div>
        </div>
      </div>

      <!-- Final summary -->
      <div v-if="tousValides" class="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white rounded-2xl p-10 text-center mt-8">
        <CheckCircle class="w-16 h-16 mx-auto mb-6 opacity-80" />
        <h4 class="text-2xl font-black font-poppins uppercase tracking-tight mb-2">Cycle de Commande Complété</h4>
        <p class="text-sm text-white/60 font-black">{{ totalDocuments }} documents générés</p>
        <div class="flex flex-wrap items-center justify-center gap-3 mt-8">
          <template v-for="(docs, ei) in documentsParEtape" :key="ei">
            <div class="flex flex-wrap items-center gap-2">
              <span v-for="d in docs.slice(0, 3)" :key="d.id" class="px-4 py-2.5 rounded-xl text-[8px] font-black uppercase tracking-widest" :class="couleurDocLien(ei)">{{ d.reference }}</span>
              <span v-if="docs.length > 3" class="px-3 py-2 text-[9px] text-white/60">+{{ docs.length - 3 }}</span>
            </div>
            <ArrowRight v-if="ei < etapes.length - 1" class="w-4 h-4 opacity-40" />
          </template>
        </div>
      </div>
    </div>

    <!-- Document Edit Modal -->
    <Modal v-if="currentDocEdit !== null" @close="currentDocEdit = null">
      <template #body>
        <div class="w-full max-w-4xl bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-h-screen overflow-y-auto m-4">
          <div class="sticky top-0 z-10 flex items-center justify-between p-6 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
            <div v-if="currentEditDoc" class="flex items-center gap-3">
              <span class="text-[9px] font-black uppercase tracking-widest" :class="couleurEtape(currentEditDoc.etapeIndex, 'text')">{{ etapes[currentEditDoc.etapeIndex].label }}</span>
              <span class="text-[10px] text-slate-400">•</span>
              <span class="text-sm font-black font-poppins text-slate-700 dark:text-white">{{ currentEditDoc.reference }}</span>
              <span v-if="currentEditDoc.valide" class="px-3 py-1.5 bg-emerald-100 text-emerald-600 dark:bg-emerald-950/20 rounded-lg text-[8px] font-black uppercase tracking-widest">Validé</span>
            </div>
            <button @click="currentDocEdit = null" class="p-2 text-slate-400 hover:text-rose-500 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-all"><X class="w-5 h-5" /></button>
          </div>
          <div class="p-6 space-y-6">
            <template v-if="currentEditDoc">
              <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div class="space-y-2">
                  <label class="text-[9px] font-black uppercase text-slate-400 ml-1">Type</label>
                  <select v-if="currentEditDoc.etapeIndex === 0" v-model="currentEditDoc.type" class="w-full p-3.5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black outline-none focus:border-amani-primary transition-all dark:text-white">
                    <option value="appel-offre">Appel d'Offre</option>
                    <option value="dp">Demande de Prix (DP)</option>
                  </select>
                  <input v-else v-model="currentEditDoc.reference" class="w-full p-3.5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black outline-none focus:border-amani-primary transition-all dark:text-white" />
                </div>
                <div class="space-y-2">
                  <label class="text-[9px] font-black uppercase text-slate-400 ml-1">Fournisseur</label>
                  <input v-model="currentEditDoc.fournisseur" class="w-full p-3.5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black outline-none focus:border-amani-primary transition-all dark:text-white" placeholder="Nom du fournisseur" />
                </div>
                <div class="space-y-2">
                  <label class="text-[9px] font-black uppercase text-slate-400 ml-1">Incoterm</label>
                  <select v-model="currentEditDoc.incoterm" class="w-full p-3.5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black outline-none focus:border-amani-primary transition-all dark:text-white">
                    <option value="">-- Sélectionner --</option>
                    <option v-for="inc in incoterms" :key="inc" :value="inc">{{ inc }}</option>
                  </select>
                </div>
              </div>

              <div v-if="currentEditDoc.etapeIndex === 2" class="space-y-2">
                <label class="text-[9px] font-black uppercase text-slate-400 ml-1">Conditions Paiement</label>
                <input v-model="currentEditDoc.conditionsPaiement" class="w-full p-3.5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black outline-none focus:border-amani-primary transition-all dark:text-white" placeholder="Net 30 jours" />
              </div>

              <div>
                <h4 class="text-[10px] font-black uppercase text-slate-400 tracking-[0.3em] font-poppins mb-4">Articles ({{ currentEditDoc.articles.length }})</h4>
                <div class="overflow-x-auto rounded-xl border border-slate-100 dark:border-slate-700">
                  <table class="w-full text-left">
                    <thead>
                      <tr class="text-[9px] font-black uppercase tracking-widest text-slate-400 bg-slate-50 dark:bg-slate-950/50 font-poppins">
                        <th class="p-3">Réf.</th>
                        <th class="p-3">Désignation</th>
                        <th class="p-3 text-right">Quantité</th>
                        <th class="p-3 text-right" v-if="currentEditDoc.etapeIndex !== 4">P.U. ($)</th>
                        <th class="p-3 text-right" v-if="currentEditDoc.etapeIndex !== 4">Total</th>
                        <th class="p-3 text-right" v-if="currentEditDoc.etapeIndex === 4">Qté Commandée</th>
                        <th class="p-3 text-right" v-if="currentEditDoc.etapeIndex === 4">Qté Reçue</th>
                        <th class="p-3 text-right" v-if="currentEditDoc.etapeIndex === 4">Écart</th>
                        <th class="p-3 w-10"></th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 dark:divide-slate-700">
                      <tr v-for="(art, ai) in currentEditDoc.articles" :key="ai">
                        <td class="p-2"><input v-model="art.ref" class="w-24 bg-transparent text-xs font-black outline-none dark:text-white" placeholder="REF-001" /></td>
                        <td class="p-2"><input v-model="art.designation" class="w-full bg-transparent text-xs font-black outline-none dark:text-white" placeholder="Désignation" /></td>
                        <td class="p-2"><input type="number" v-model.number="art.qte" class="w-20 bg-transparent text-right text-xs font-black outline-none dark:text-white" /></td>
                        <td class="p-2" v-if="currentEditDoc.etapeIndex !== 4"><input type="number" v-model.number="art.pu" class="w-24 bg-transparent text-right text-xs font-black outline-none dark:text-white" /></td>
                        <td class="p-2 text-right text-xs font-black font-poppins" v-if="currentEditDoc.etapeIndex !== 4" :class="couleurEtape(currentEditDoc.etapeIndex, 'total')">{{ ((art.qte || 0) * (art.pu || 0)).toLocaleString() }}</td>
                        <td class="p-2" v-if="currentEditDoc.etapeIndex === 4"><input type="number" v-model.number="art.qteCommandee" class="w-20 bg-transparent text-right text-xs font-black outline-none dark:text-white" /></td>
                        <td class="p-2" v-if="currentEditDoc.etapeIndex === 4"><input type="number" v-model.number="art.qteRecue" class="w-20 bg-transparent text-right text-xs font-black outline-none dark:text-white" /></td>
                        <td class="p-2 text-right text-xs font-black font-poppins" v-if="currentEditDoc.etapeIndex === 4" :class="(art.qteCommandee - art.qteRecue) !== 0 ? 'text-rose-500' : 'text-emerald-500'">{{ ((art.qteCommandee || 0) - (art.qteRecue || 0)).toLocaleString() }}</td>
                        <td class="p-2 text-right"><button @click="currentEditDoc.articles.splice(ai, 1)" class="p-1 text-slate-300 hover:text-rose-500"><Trash2 class="w-3.5 h-3.5" /></button></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div class="flex items-center gap-3 mt-3 flex-wrap">
                  <button @click="currentEditDoc.articles.push(articleVide(currentEditDoc.etapeIndex))" class="text-[9px] font-black uppercase tracking-widest transition-all flex items-center gap-2" :class="couleurEtape(currentEditDoc.etapeIndex, 'addArticle')">
                    <Plus class="w-3.5 h-3.5" /> Ajouter un article
                  </button>
                  <button v-if="currentEditDoc.etapeIndex > 0 && getDocumentsLienables(currentEditDoc.etapeIndex).length > 0" @click="importerDepuisLien(currentEditDoc.etapeIndex, currentEditDoc)" class="text-[9px] font-black uppercase tracking-widest text-slate-400 hover:text-amani-primary transition-all flex items-center gap-2">
                    <FileText class="w-3.5 h-3.5" /> Importer articles depuis document lié
                  </button>
                </div>
              </div>

              <div>
                <h4 class="text-[10px] font-black uppercase text-slate-400 tracking-[0.3em] font-poppins mb-3">Documents Liés</h4>
                <div class="flex flex-wrap gap-2 mb-3">
                  <span v-for="(linkedId, li) in currentEditDoc.linkedDocIds" :key="linkedId" class="px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest flex items-center gap-2" :class="couleurDocLien(getDocById(linkedId)?.etapeIndex ?? currentEditDoc.etapeIndex)">
                    {{ getDocById(linkedId)?.reference || linkedId }}
                    <button @click="currentEditDoc.linkedDocIds.splice(li, 1)" class="hover:text-rose-500"><X class="w-3 h-3" /></button>
                  </span>
                </div>
                <div v-if="getDocumentsLienables(currentEditDoc.etapeIndex).length > 0" class="flex gap-2">
                  <select v-model="selectedDocLien" class="flex-1 p-3 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black outline-none focus:border-amani-primary dark:text-white">
                    <option value="">-- Sélectionner document précédent --</option>
                    <option v-for="ld in getDocumentsLienables(currentEditDoc.etapeIndex)" :key="ld.id" :value="ld.id">[{{ etapes[ld.etapeIndex].label }}] {{ ld.reference }} — {{ ld.fournisseur }}</option>
                  </select>
                  <button @click="ajouterLien(currentEditDoc.etapeIndex, currentEditDoc)" class="p-3 bg-slate-100 dark:bg-slate-800 rounded-xl text-slate-400 hover:text-amani-primary transition-all"><Link class="w-4 h-4" /></button>
                </div>
                <p v-else class="text-[9px] text-slate-400 italic">Aucun document disponible des étapes précédentes.</p>
              </div>

              <div>
                <h4 class="text-[10px] font-black uppercase text-slate-400 tracking-[0.3em] font-poppins mb-3">Partie Réservée</h4>
                <textarea v-model="currentEditDoc.reserve" rows="2" class="w-full p-4 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black outline-none focus:border-amani-primary transition-all dark:text-white resize-none" placeholder="Notes internes..."></textarea>
              </div>

              <div class="flex justify-end gap-4 pt-4 border-t border-slate-100 dark:border-slate-700">
                <button @click="previewDocument(currentEditDoc)" class="px-6 py-3.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 rounded-xl text-[9px] font-black uppercase tracking-widest hover:border-amani-primary transition-all font-poppins flex items-center gap-2"><Eye class="w-4 h-4" /> Aperçu</button>
                <button v-if="currentEditDoc.etapeIndex < etapes.length - 1" @click="duplicateDocument(currentEditDoc.etapeIndex, currentEditDocIndex); currentDocEdit = null" class="px-6 py-3.5 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 rounded-xl text-[9px] font-black uppercase tracking-widest hover:border-amani-accent hover:text-amani-accent transition-all font-poppins flex items-center gap-2"><ArrowRight class="w-4 h-4" /> Passer à l'étape suivante</button>
                <button v-if="!currentEditDoc.valide" @click="validerDocument(currentEditDoc.etapeIndex, currentEditDoc)" class="px-6 py-3.5 text-white rounded-xl text-[9px] font-black uppercase tracking-widest shadow-lg hover:scale-105 active:scale-95 transition-all font-poppins flex items-center gap-2" :class="couleurEtape(currentEditDoc.etapeIndex, 'btn')"><Check class="w-4 h-4" /> Valider</button>
              </div>
            </template>
          </div>
        </div>
      </template>
    </Modal>

    <!-- Preview Modal (DynamicDocPreview handles its own overlay) -->
    <DynamicDocPreview :isOpen="showPreview" templateId="bon_commande" :documentData="previewData" @update:isOpen="showPreview = false" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { CheckCircle, ArrowRight, Eye, Plus, X, Trash2, Check, FileText, Link } from 'lucide-vue-next';
import DynamicDocPreview from '@/components/logistics/DynamicDocPreview.vue';
import Modal from '@/components/profile/Modal.vue';

interface Article {
  ref: string
  designation: string
  qte: number
  pu?: number
  qteCommandee?: number
  qteRecue?: number
}

interface DocumentCommande {
  id: string
  type: string
  reference: string
  etapeIndex: number
  fournisseur: string
  incoterm: string
  articles: Article[]
  linkedDocIds: string[]
  conditionsPaiement: string
  reserve: string
  valide: boolean
}

const currentStep = ref(0);
const currentDocEdit = ref<number | null>(null);
const currentEditEtape = ref<number>(0);
const showPreview = ref(false);
const previewData = ref<any>(null);
const selectedDocLien = ref('');

const currentEditDoc = computed(() => {
  if (currentDocEdit.value === null) return null;
  return documentsParEtape.value[currentEditEtape.value]?.[currentDocEdit.value] ?? null;
});

const currentEditDocIndex = computed(() => currentDocEdit.value ?? 0);

const incoterms = ['EXW', 'FCA', 'CPT', 'CIP', 'DAP', 'DDP', 'FOB', 'CIF'];

const etapes = [
  { label: "Appel d'Offre / DP", type: 'emit' },
  { label: 'Facture Proforma', type: 'receive' },
  { label: 'Bon de Commande', type: 'emit' },
  { label: 'Facture + Bon de Sortie', type: 'receive' },
  { label: 'Bon de Réception', type: 'emit' },
];

let docCounters: Record<number, number> = {};

function genId() {
  return `doc-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

function articleVide(etapeIdx: number): Article {
  if (etapeIdx === 4) return { ref: '', designation: '', qte: 0, qteCommandee: 0, qteRecue: 0 };
  return { ref: '', designation: '', qte: 0, pu: 0 };
}

function nouveauDocument(etapeIndex: number): DocumentCommande {
  const refs = ['AO', 'PF', 'BC', 'FAC', 'BR'];
  if (!docCounters[etapeIndex]) docCounters[etapeIndex] = 0;
  docCounters[etapeIndex]++;
  const ref = `${refs[etapeIndex]}-${String(Date.now()).slice(-4)}-${String(docCounters[etapeIndex]).padStart(2, '0')}`;
  return {
    id: genId(),
    type: etapeIndex === 0 ? 'appel-offre' : refs[etapeIndex].toLowerCase(),
    reference: ref,
    etapeIndex,
    fournisseur: '',
    incoterm: '',
    articles: [articleVide(etapeIndex)],
    linkedDocIds: [],
    conditionsPaiement: '',
    reserve: '',
    valide: false,
  };
}

const documentsParEtape = ref<DocumentCommande[][]>([
  [nouveauDocument(0)],
  [nouveauDocument(1)],
  [nouveauDocument(2)],
  [nouveauDocument(3)],
  [],
]);

const tousLesDocuments = computed(() => documentsParEtape.value.flat());

const tousValides = computed(() =>
  documentsParEtape.value.every((docs, ei) => docs.length > 0 && docs.some(d => d.valide))
);

const totalDocuments = computed(() => tousLesDocuments.value.length);

function getDocById(id: string) {
  return tousLesDocuments.value.find(d => d.id === id);
}

function getDocumentsLienables(etapeIndex: number) {
  return tousLesDocuments.value.filter(d => d.etapeIndex < etapeIndex && d.valide);
}

function ouvrirDocument(ei: number, di: number) {
  currentEditEtape.value = ei;
  currentDocEdit.value = di;
}

function ajouterDocument(ei: number) {
  documentsParEtape.value[ei].push(nouveauDocument(ei));
  currentEditEtape.value = ei;
  currentDocEdit.value = documentsParEtape.value[ei].length - 1;
}

function supprimerDocument(ei: number, di: number) {
  const doc = documentsParEtape.value[ei][di];
  tousLesDocuments.value.forEach(d => {
    d.linkedDocIds = d.linkedDocIds.filter(id => id !== doc.id);
  });
  documentsParEtape.value[ei].splice(di, 1);
  if (currentDocEdit.value === di) currentDocEdit.value = null;
  else if (currentDocEdit.value !== null && currentDocEdit.value > di) currentDocEdit.value--;
}

function duplicateDocument(ei: number, di: number) {
  if (ei >= etapes.length - 1) return;
  const source = documentsParEtape.value[ei][di];
  const nextEi = ei + 1;
  const newDoc = nouveauDocument(nextEi);
  newDoc.fournisseur = source.fournisseur;
  newDoc.incoterm = source.incoterm;
  if (nextEi === 4) {
    newDoc.articles = source.articles.map(a => ({ ref: a.ref, designation: a.designation, qte: a.qte, qteCommandee: a.qte, qteRecue: a.qte }));
  } else {
    newDoc.articles = source.articles.map(a => ({ ref: a.ref, designation: a.designation, qte: a.qte, pu: a.pu || 0 }));
  }
  newDoc.linkedDocIds = [source.id];
  documentsParEtape.value[nextEi].push(newDoc);
  currentStep.value = nextEi;
  currentEditEtape.value = nextEi;
  currentDocEdit.value = documentsParEtape.value[nextEi].length - 1;
}

function ajouterLien(ei: number, doc: DocumentCommande) {
  if (!selectedDocLien.value) return;
  if (!doc.linkedDocIds.includes(selectedDocLien.value)) {
    doc.linkedDocIds.push(selectedDocLien.value);
  }
  selectedDocLien.value = '';
}

function importerDepuisLien(ei: number, doc: DocumentCommande) {
  const linkedId = doc.linkedDocIds[0];
  if (!linkedId) return;
  const source = getDocById(linkedId);
  if (!source) return;
  if (ei === 4) {
    doc.articles = source.articles.map(a => ({ ref: a.ref, designation: a.designation, qte: a.qte, qteCommandee: a.qte, qteRecue: a.qte }));
  } else {
    doc.articles = source.articles.map(a => ({ ref: a.ref, designation: a.designation, qte: a.qte, pu: a.pu || 0 }));
  }
}

function validerDocument(ei: number, doc: DocumentCommande) {
  doc.valide = true;
}

function previewDocument(doc: DocumentCommande) {
  previewData.value = {
    reference: doc.reference,
    date: new Date().toLocaleDateString('fr-FR'),
    fournisseur: doc.fournisseur,
    incoterm: doc.incoterm,
    conditions_paiement: doc.conditionsPaiement,
    rawData: {
      linked_docs: doc.linkedDocIds.map(id => getDocById(id)?.reference).filter(Boolean),
      articles: doc.articles.map(a => ({ reference: a.ref, description: a.designation, quantite: a.qteRecue ?? a.qte, unite: 'Pcs' })),
    },
    articles: doc.articles.map(a => ({ reference: a.ref, description: a.designation, quantite: a.qte, unite: 'Pcs' })),
  };
  showPreview.value = true;
}

function couleurEtape(ei: number, element: string): string {
  const palette = [
    { bg: 'bg-slate-50 dark:bg-slate-800/50 border-amani-primary/20', badge: 'bg-amani-primary', text: 'text-amani-primary', total: 'text-amani-primary', btn: 'bg-amani-primary', addArticle: 'text-amani-primary' },
    { bg: 'bg-amber-50 dark:bg-amber-950/10 border-amber-200/50', badge: 'bg-amber-500', text: 'text-amber-600', total: 'text-amber-600', btn: 'bg-amber-500', addArticle: 'text-amber-500' },
    { bg: 'bg-emerald-50 dark:bg-emerald-950/10 border-emerald-200/50', badge: 'bg-emerald-500', text: 'text-emerald-600', total: 'text-emerald-600', btn: 'bg-emerald-500', addArticle: 'text-emerald-500' },
    { bg: 'bg-blue-50 dark:bg-blue-950/10 border-blue-200/50', badge: 'bg-blue-500', text: 'text-blue-600', total: 'text-blue-600', btn: 'bg-blue-500', addArticle: 'text-blue-500' },
    { bg: 'bg-violet-50 dark:bg-violet-950/10 border-violet-200/50', badge: 'bg-violet-500', text: 'text-violet-600', total: 'text-violet-600', btn: 'bg-violet-500', addArticle: 'text-violet-500' },
  ];
  return palette[ei]?.[element as keyof typeof palette[0]] as string || '';
}

function couleurDocLien(ei: number): string {
  const couleurs = [
    'bg-amani-primary/10 text-amani-primary',
    'bg-amber-100 text-amber-700 dark:bg-amber-950/20',
    'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/20',
    'bg-blue-100 text-blue-700 dark:bg-blue-950/20',
    'bg-violet-100 text-violet-700 dark:bg-violet-950/20',
  ];
  return couleurs[ei] || couleurs[0];
}
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
</style>
