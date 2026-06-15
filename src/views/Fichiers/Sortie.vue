<template>
  <AdminLayout>
    <div class="p-4 lg:p-6 h-full flex flex-col space-y-6 bg-slate-50 dark:bg-slate-950 custom-scrollbar">

      <!-- En-tête -->
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2
            class="text-xl lg:text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2 uppercase  tracking-tighter">
            <FileUp class="w-6 h-6 text-emerald-600" />
            Documents de Sortie
          </h2>
          <p class="text-[10px] lg:text-xs font-bold text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wide">
            Expédiez avec précision : Préparation, livraisons, factures et étiquettes.
          </p>
        </div>

        <div class="flex flex-wrap gap-2">
          <button v-for="tpl in sortieTemplates" :key="tpl.id" @click="openCreateModal(tpl.id)"
            class="inline-flex items-center px-4 py-2 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800 text-[10px] font-black uppercase rounded-xl transition-all shadow-sm active:scale-95">
            <Plus class="w-4 h-4 text-emerald-600 mr-2" />
            {{ tpl.name }}
          </button>
        </div>
      </div>

      <!-- Statistiques / Raccourcis -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div v-for="stat in stats" :key="stat.label"
          class="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between">
          <div>
            <p class="text-[9px] font-black uppercase text-slate-400 tracking-widest">{{ stat.label }}</p>
            <p class="text-2xl font-black text-slate-900 dark:text-white mt-1  tracking-tight">{{ stat.value }}</p>
          </div>
          <div :class="`p-3 rounded-xl ${stat.colorClass.replace('blue', 'emerald')}`">
            <component :is="stat.icon" class="w-4 h-4" />
          </div>
        </div>
      </div>

      <!-- Filtres -->
      <div
        class="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-wrap gap-4 items-center">
        <div class="relative flex-1 min-w-[200px]">
          <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input v-model="searchQuery" type="text" placeholder="Rechercher..."
            class="w-full pl-9 pr-4 py-2 border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50 dark:bg-slate-950 focus:ring-2 focus:ring-emerald-500/50 outline-none transition-all dark:text-white text-[11px] font-bold">
        </div>
        <select v-model="filterType"
          class="py-2 px-3 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-950 focus:ring-2 focus:ring-emerald-500/50 outline-none dark:text-white text-[11px] font-bold">
          <option value="all">Tous types</option>
          <option value="preparation">Bon de Préparation</option>
          <option value="livraison">Bon de Livraison</option>
          <option value="facture">Facture Commerciale</option>
          <option value="etiquette">Étiquette Expé.</option>
        </select>
        <select v-model="filterIncoterm"
          class="py-2 px-3 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-950 focus:ring-2 focus:ring-emerald-500/50 outline-none dark:text-white text-[11px] font-bold">
          <option value="all">Tous Incoterms</option>
          <option value="EXW">EXW (Ex Works)</option>
          <option value="FCA">FCA (Free Carrier)</option>
          <option value="CPT">CPT (Carriage Paid To)</option>
          <option value="CIP">CIP</option>
          <option value="DAP">DAP</option>
          <option value="DDP">DDP (Duty Paid)</option>
          <option value="FOB">FOB</option>
          <option value="CIF">CIF</option>
        </select>
      </div>

      <!-- Liste -->
      <div
        class="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 flex-1 overflow-visible pb-12">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr
                class="bg-slate-50 dark:bg-slate-950/50 text-slate-400 text-[10px] font-black uppercase tracking-widest border-b border-slate-100 dark:border-slate-800">
                <th class="px-6 py-4">Document</th>
                <th class="px-6 py-4">Destinataire</th>
                <th class="px-6 py-4">Détails (Incoterm)</th>
                <th class="px-6 py-4">Date</th>
                <th class="px-6 py-4">Impression</th>
                <th class="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-50 dark:divide-slate-800">
              <tr v-for="doc in filteredDocuments" :key="doc.id"
                class="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors group">
                <td class="px-6 py-4">
                  <div
                    class="font-black text-slate-900 dark:text-white flex items-center gap-2 text-sm  tracking-tight uppercase">
                    <component :is="getDocIcon(doc.type)" class="w-4 h-4 text-emerald-600" />
                    {{ doc.reference }}
                  </div>
                  <div class="text-[9px] text-slate-400 font-bold uppercase mt-1 tracking-tight">{{
                    getTypeName(doc.type) }}</div>
                </td>
                <td class="px-6 py-4">
                  <div class="text-xs font-black uppercase text-slate-700 dark:text-slate-200 tracking-tight">{{
                    doc.client }}</div>
                  <div class="text-[9px] text-slate-400 font-bold truncate max-w-[200px] uppercase">{{ doc.destination
                    }}</div>
                </td>
                <td class="px-6 py-4">
                  <span v-if="doc.incoterm"
                    class="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[9px] font-black uppercase border border-slate-100 dark:border-slate-700"
                    :title="'Incoterm: ' + doc.incoterm">
                    <Globe class="w-3 h-3 text-emerald-600" />
                    {{ doc.incoterm }}
                  </span>
                  <span v-else class="text-[9px] text-slate-400 font-black uppercase ">Interne</span>
                </td>
                <td class="px-6 py-4 text-xs font-bold text-slate-500 dark:text-slate-400">
                  {{ doc.date }}
                </td>
                <td class="px-6 py-4">
                  <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-black uppercase"
                    :class="getPrintStatusColor(doc.imprime)">
                    <component :is="doc.imprime ? CheckCircle2 : Clock" class="w-3 h-3" />
                    {{ doc.imprime ? 'Imprimé' : 'Attente' }}
                  </span>
                </td>
                <td class="px-6 py-4 text-right">
                  <div class="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button @click="openEditModal(doc)"
                      class="p-1.5 text-slate-400 hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-slate-800 rounded-xl transition-colors"
                      title="Modifier">
                      <FileEdit class="w-4 h-4" />
                    </button>
                    <button @click="openPreview(doc)"
                      class="p-1.5 text-slate-400 hover:text-emerald-500 hover:bg-emerald-50 dark:hover:bg-slate-800 rounded-xl transition-colors"
                      title="Aperçu">
                      <Eye class="w-4 h-4" />
                    </button>
                    <button @click="openPreview(doc)"
                      class="p-1.5 text-white bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 rounded-xl transition-all shadow-sm active:scale-95"
                      title="Imprimer">
                      <Printer class="w-4 h-4" />
                    </button>
                    <button
                      class="p-1.5 text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors"
                      title="Export PDF">
                      <FileText class="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Modal Dynamique Formulaire -->
      <DynamicDocModal v-model:isOpen="isModalOpen" :templateId="selectedTemplateId" :existingData="docToEdit"
        @submit="handleDocCreation" />

      <!-- Modal Prévisualisation / Impression -->
      <DynamicDocPreview v-model:isOpen="isPreviewOpen" :templateId="selectedDocToPreview?.type"
        :documentData="selectedDocToPreview" @printed="markAsPrinted" />
    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, computed } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import DynamicDocModal from '@/components/logistics/DynamicDocModal.vue'
import DynamicDocPreview from '@/components/logistics/DynamicDocPreview.vue'
import { useDocumentTemplates } from '@/composables/useDocumentTemplates'
import { useDocumentsStore } from '@/composables/useDocumentsStore'
import {
  FileUp, Plus, Search, Eye, Printer, FileText, FileEdit,
  ClipboardList, PackageSearch, FileDigit, QrCode,
  Globe, CheckCircle2, Clock
} from 'lucide-vue-next'

const { getTemplatesByCategory } = useDocumentTemplates()
const { getDocumentsByCategory, saveDocument, markAsPrinted: storeMarkAsPrinted } = useDocumentsStore()
const sortieTemplates = getTemplatesByCategory('sortie')
const documents = getDocumentsByCategory('sortie')

const isModalOpen = ref(false)
const selectedTemplateId = ref('')
const docToEdit = ref(null)

const isPreviewOpen = ref(false)
const selectedDocToPreview = ref(null)

const searchQuery = ref('')
const filterType = ref('all')
const filterIncoterm = ref('all')

const stats = [
  { label: 'À Imprimer (Urgent)', value: '12', icon: Printer, colorClass: 'bg-red-50 text-red-500' },
  { label: 'BL Émis (Ce mois)', value: '143', icon: PackageSearch, colorClass: 'bg-blue-50 text-blue-500' },
  { label: 'Factures Générées', value: '89', icon: FileDigit, colorClass: 'bg-emerald-50 text-emerald-500' },
  { label: 'Exportations (Incoterms)', value: '34', icon: Globe, colorClass: 'bg-purple-50 text-purple-500' },
]

const filteredDocuments = computed(() => {
  let filtered = documents.value

  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    filtered = filtered.filter(doc =>
      doc.reference.toLowerCase().includes(q) ||
      doc.client.toLowerCase().includes(q) ||
      doc.destination.toLowerCase().includes(q) ||
      doc.rawData?.dossier?.toLowerCase().includes(q)
    )
  }

  return filtered.filter(doc => {
    const matchesType = filterType.value === 'all' || doc.type === filterType.value
    const matchesIncoterm = filterIncoterm.value === 'all' || doc.incoterm === filterIncoterm.value
    return matchesType && matchesIncoterm
  })
})

const getDocIcon = (type) => {
  switch (type) {
    case 'preparation': return ClipboardList
    case 'livraison': return PackageSearch
    case 'facture': return FileDigit
    case 'etiquette': return QrCode
    default: return FileText
  }
}

const getTypeName = (type) => {
  const map = {
    'preparation': 'Bon de Préparation (Picking)',
    'livraison': 'Bon de Livraison (BL)',
    'facture': 'Facture Commerciale',
    'etiquette': 'Étiquette de Transport'
  }
  return map[type] || type
}

const getPrintStatusColor = (isPrinted) => {
  return isPrinted
    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
    : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 animate-pulse-slow'
}

const openCreateModal = (type) => {
  docToEdit.value = null
  selectedTemplateId.value = type
  isModalOpen.value = true
}

const openEditModal = (doc) => {
  docToEdit.value = doc
  selectedTemplateId.value = doc.type
  isModalOpen.value = true
}

const handleDocCreation = (payload) => {
  payload.category = 'sortie'
  saveDocument(payload)
}

const openPreview = (doc) => {
  selectedDocToPreview.value = doc
  isPreviewOpen.value = true
}

const markAsPrinted = (doc) => {
  if (doc) storeMarkAsPrinted(doc.id)
}
</script>

<style scoped>
.border-collapse {
  border-collapse: separate;
  border-spacing: 0;
}
</style>
