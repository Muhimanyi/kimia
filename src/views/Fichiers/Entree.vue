<template>
  <AdminLayout>
    <div class="p-4 lg:p-6 h-full flex flex-col space-y-6 bg-slate-50 dark:bg-slate-950 custom-scrollbar">

      <!-- En-tête de la page -->
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2
            class="text-xl lg:text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2 uppercase  tracking-tighter">
            <FileDown class="w-6 h-6 text-emerald-600" />
            Documents d'Entrée
          </h2>
          <p class="text-[10px] lg:text-xs font-bold text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wide">
            Goutez à la traçabilité : Bons de commande, réception et livraisons.
          </p>
        </div>

        <div class="flex flex-wrap gap-3">
          <button v-for="tpl in entreeTemplates" :key="tpl.id" @click="openCreateModal(tpl.id)"
            class="inline-flex items-center px-4 py-2 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800 text-[10px] font-black uppercase rounded-xl transition-all shadow-sm active:scale-95">
            <Plus class="w-4 h-4 text-emerald-600 mr-2" />
            Nouveau {{ tpl.name }}
          </button>
        </div>
      </div>

      <!-- Filtres et Recherche -->
      <div
        class="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-wrap gap-4 items-center justify-between">
        <div class="flex items-center gap-4 flex-1">
          <div class="relative w-full max-w-md">
            <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input v-model="searchQuery" type="text" placeholder="Rechercher par référence, fournisseur..."
              class="w-full pl-9 pr-4 py-2 border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50 dark:bg-slate-950 focus:ring-2 focus:ring-emerald-500/50 outline-none transition-all dark:text-white text-[11px] font-bold">
          </div>
          <select v-model="filterType"
            class="py-2 px-3 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-950 focus:ring-2 focus:ring-emerald-500/50 outline-none transition-all dark:text-white text-[11px] font-bold">
            <option value="all">Tous les types</option>
            <option value="commande">Bon de Commande</option>
            <option value="livraison">Bon de Livraison Frs</option>
            <option value="reception">Bon de Réception</option>
          </select>
        </div>
        <div class="flex gap-2">
          <button
            class="p-2 border border-slate-200 dark:border-slate-800 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 transition-colors"
            title="Exporter en Excel">
            <FileSpreadsheet class="w-4 h-4" />
          </button>
        </div>
      </div>

      <!-- Liste des documents -->
      <div
        class="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 flex-1 overflow-hidden flex flex-col">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr
                class="bg-slate-50 dark:bg-slate-950/50 text-slate-400 text-[10px] font-black uppercase tracking-widest border-b border-slate-100 dark:border-slate-800">
                <th class="px-6 py-4">Référence</th>
                <th class="px-6 py-4">Type</th>
                <th class="px-6 py-4">Fournisseur</th>
                <th class="px-6 py-4">Date Emis.</th>
                <th class="px-6 py-4">Statut</th>
                <th class="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-50 dark:divide-slate-800">
              <tr v-for="doc in filteredDocuments" :key="doc.id"
                class="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors group">
                <td class="px-6 py-4">
                  <div class="font-black text-slate-900 dark:text-white text-sm  tracking-tight uppercase">{{
                    doc.reference }}</div>
                  <div class="text-[9px] text-slate-400 font-bold uppercase tracking-tight">Ref. Assoc: {{ doc.refLiee
                    || 'N/A' }}</div>
                </td>
                <td class="px-6 py-4">
                  <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-[9px] font-black uppercase"
                    :class="getTypeColor(doc.type)">
                    {{ getTypeName(doc.type) }}
                  </span>
                </td>
                <td class="px-6 py-4">
                  <div class="flex items-center gap-3">
                    <div
                      class="w-7 h-7 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[10px] font-black text-slate-600 dark:text-slate-300 shadow-inner">
                      {{ doc.fournisseur.substring(0, 1) }}
                    </div>
                    <span class="text-xs font-black uppercase  text-slate-700 dark:text-slate-200 tracking-tight">{{
                      doc.fournisseur }}</span>
                  </div>
                </td>
                <td class="px-6 py-4 text-xs font-bold text-slate-500 dark:text-slate-400">
                  {{ doc.date }}
                </td>
                <td class="px-6 py-4">
                  <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-black uppercase"
                    :class="getStatusColor(doc.statut)">
                    <span class="w-1.5 h-1.5 rounded-full" :class="getStatusDotColor(doc.statut)"></span>
                    {{ doc.statut }}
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
                      title="Visualiser">
                      <Eye class="w-4 h-4" />
                    </button>
                    <button @click="openPreview(doc)"
                      class="p-1.5 text-slate-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-slate-800 rounded-xl transition-colors"
                      title="Imprimer">
                      <Printer class="w-4 h-4" />
                    </button>
                    <button
                      class="p-1.5 text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors"
                      title="Télécharger PDF">
                      <Download class="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
              <tr v-if="filteredDocuments.length === 0">
                <td colspan="6" class="px-6 py-12 text-center text-gray-500">
                  Aucun document trouvé pour les filtres actuels.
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
        :documentData="selectedDocToPreview" />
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
  FileDown, Plus, Search, FileSpreadsheet,
  Eye, Printer, Download, FileEdit
} from 'lucide-vue-next'

const { getTemplatesByCategory } = useDocumentTemplates()
const { getDocumentsByCategory, saveDocument } = useDocumentsStore()
const entreeTemplates = getTemplatesByCategory('entree')
const documents = getDocumentsByCategory('entree')

const isModalOpen = ref(false)
const selectedTemplateId = ref('')
const docToEdit = ref(null)

const isPreviewOpen = ref(false)
const selectedDocToPreview = ref(null)

const searchQuery = ref('')
const filterType = ref('all')

const filteredDocuments = computed(() => {
  let filtered = documents.value

  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    filtered = filtered.filter(doc =>
      doc.reference.toLowerCase().includes(q) ||
      doc.fournisseur.toLowerCase().includes(q) ||
      doc.rawData?.dossier?.toLowerCase().includes(q)
    )
  }

  return filtered.filter(doc => {
    const matchesType = filterType.value === 'all' || doc.type === filterType.value
    return matchesType
  })
})

const getTypeName = (type) => {
  const map = {
    'commande': 'Bon de Commande',
    'livraison': 'BL Fournisseur',
    'reception': 'Bon de Réception'
  }
  return map[type] || type
}

const getTypeColor = (type) => {
  const map = {
    'commande': 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    'livraison': 'bg-purple-50 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
    'reception': 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
  }
  return map[type] || 'bg-gray-100 text-gray-700'
}

const getStatusColor = (statut) => {
  switch (statut) {
    case 'Validé': case 'Conforme': case 'Reçu':
      return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400 border border-green-200 dark:border-green-800'
    case 'En attente':
      return 'bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400 border border-amber-200 dark:border-amber-800'
    case 'Aves Réserves':
      return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400 border border-red-200 dark:border-red-800'
    default:
      return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 border border-gray-200'
  }
}

const getStatusDotColor = (statut) => {
  switch (statut) {
    case 'Validé': case 'Conforme': case 'Reçu': return 'bg-green-500'
    case 'En attente': return 'bg-amber-500'
    case 'Aves Réserves': return 'bg-red-500'
    default: return 'bg-gray-500'
  }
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
  payload.category = 'entree'
  saveDocument(payload)
}

const openPreview = (doc) => {
  selectedDocToPreview.value = doc
  isPreviewOpen.value = true
}
</script>
