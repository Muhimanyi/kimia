<template>
  <AdminLayout>
    <div class="p-4 lg:p-6 h-full flex flex-col space-y-6 bg-slate-50 dark:bg-slate-950 custom-scrollbar">

      <!-- En-tête -->
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2
            class="text-xl lg:text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2 uppercase  tracking-tighter">
            <RefreshCw class="w-6 h-6 text-emerald-600" />
            Transferts & Travail
          </h2>
          <p class="text-[10px] lg:text-xs font-bold text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wide">
            Gérez les documents internes : Mouvements, transbordements et fabrication.
          </p>
        </div>

        <div class="flex flex-wrap gap-2">
          <button v-for="tpl in travailTemplates" :key="tpl.id" @click="openCreateModal(tpl.id)"
            class="inline-flex items-center px-4 py-2 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800 text-[10px] font-black uppercase rounded-xl transition-all shadow-sm active:scale-95">
            <Plus class="w-4 h-4 text-emerald-600 mr-2" />
            {{ tpl.name }}
          </button>
        </div>
      </div>

      <!-- Main Layout: Sidebar & Content -->
      <div class="flex flex-col lg:flex-row gap-6 flex-1 min-h-[500px]">

        <!-- Types de documents (Menu gauche) -->
        <div class="w-full lg:w-64 flex-shrink-0">
          <div
            class="bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
            <div class="p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
              <h3 class="text-[9px] font-black uppercase tracking-widest text-slate-400">Catégories
              </h3>
            </div>
            <ul class="flex flex-col p-2 space-y-1">
              <li v-for="cat in categories" :key="cat.id">
                <button @click="activeCategory = cat.id" :class="[
                  'w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-[11px] font-black uppercase transition-all group  tracking-tighter',
                  activeCategory === cat.id
                    ? 'bg-emerald-600/10 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400'
                    : 'text-slate-500 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800/40'
                ]">
                  <div class="flex items-center gap-2.5">
                    <component :is="cat.icon" :class="[
                      'w-4 h-4 transition-colors',
                      activeCategory === cat.id ? 'text-emerald-500' : 'text-slate-400 group-hover:text-slate-500'
                    ]" />
                    {{ cat.name }}
                  </div>
                  <span v-if="cat.count" :class="[
                    'px-2 py-0.5 rounded-full text-[9px] font-black  shadow-inner',
                    activeCategory === cat.id
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 text-slate-500 dark:bg-slate-800'
                  ]">
                    {{ cat.count }}
                  </span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        <!-- Listing des documents -->
        <div
          class="flex-1 bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col">
          <!-- Toolbar -->
          <div
            class="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-950/50">
            <h3
              class="text-[11px] font-black uppercase  tracking-widest text-slate-900 dark:text-white flex items-center gap-2">
              <component :is="activeCategoryData.icon" class="w-4 h-4 text-emerald-600" />
              {{ activeCategoryData.name }}
            </h3>
            <div class="relative w-64">
              <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input v-model="searchQuery" type="text" placeholder="Rechercher..."
                class="w-full pl-9 pr-4 py-1.5 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-950 focus:ring-2 focus:ring-emerald-500/50 outline-none text-[11px] font-bold dark:text-white transition-all">
            </div>
          </div>

          <!-- Table -->
          <div class="overflow-x-auto flex-1">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr
                  class="bg-slate-50 dark:bg-slate-950/50 text-slate-400 text-[9px] font-black uppercase tracking-widest">
                  <th class="px-5 py-3">Référence</th>
                  <th class="px-5 py-3">Type</th>
                  <th class="px-5 py-3">Origine</th>
                  <th class="px-5 py-3">Destination</th>
                  <th class="px-5 py-3">Date</th>
                  <th class="px-5 py-3">État</th>
                  <th class="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                <tr v-for="doc in filteredDocuments" :key="doc.id"
                  class="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors group">
                  <td class="px-5 py-4">
                    <div class="font-black text-slate-900 dark:text-white text-sm  tracking-tight uppercase">{{ doc.reference }}</div>
                  </td>
                  <td class="px-5 py-4">
                    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-[9px] font-black uppercase"
                      :class="getTypeColor(doc.type)">
                      {{ getTypeName(doc.type) }}
                    </span>
                  </td>
                  <td class="px-5 py-4 text-[11px] font-bold text-slate-600 dark:text-slate-300">
                    <div class="flex items-center gap-1.5 uppercase ">
                      <MapPin class="w-3 h-3 text-slate-400" />
                      {{ doc.origine }}
                    </div>
                  </td>
                  <td class="px-5 py-4 text-[11px] font-bold text-slate-900 dark:text-white">
                    <div class="flex items-center gap-1.5 uppercase ">
                      <Navigation class="w-3 h-3 text-emerald-600" />
                      {{ doc.destination }}
                    </div>
                  </td>
                  <td class="px-5 py-4 text-xs font-bold text-slate-500 dark:text-slate-400">
                    {{ doc.date }}
                  </td>
                  <td class="px-5 py-4">
                    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-black uppercase"
                      :class="getStatusColor(doc.statut)">
                      <span class="w-1.5 h-1.5 rounded-full" :class="getStatusDotColor(doc.statut)"></span>
                      {{ doc.statut }}
                    </span>
                  </td>
                  <td class="px-5 py-4 text-right">
                    <div
                      class="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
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
                        class="p-1.5 text-white bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 rounded-xl transition-all shadow-sm active:scale-95"
                        title="Impression">
                        <Printer class="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
                <tr v-if="filteredDocuments.length === 0">
                  <td colspan="7" class="px-5 py-12 text-center">
                    <div class="flex flex-col items-center justify-center text-gray-400">
                      <Files class="w-10 h-10 mb-3 opacity-20" />
                      <p>Aucun document dans cette catégorie.</p>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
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
  RefreshCw, Plus, ArrowRightLeft, Split, Search,
  Box, Boxes, ArrowDownUp, Hammer, Printer,
  MapPin, Navigation, Files, FileEdit, Eye
} from 'lucide-vue-next'

const { getTemplatesByCategory } = useDocumentTemplates()
const { getDocumentsByCategory, saveDocument } = useDocumentsStore()
const travailTemplates = getTemplatesByCategory('travail')
const documents = getDocumentsByCategory('travail')

const isModalOpen = ref(false)
const selectedTemplateId = ref('')
const docToEdit = ref(null)

const isPreviewOpen = ref(false)
const selectedDocToPreview = ref(null)

const activeCategory = ref('transfert')
const searchQuery = ref('')

const categories = [
  { id: 'transfert', name: 'Bons de Transfert', icon: ArrowRightLeft, count: 5 },
  { id: 'transbordement', name: 'Transbordement (Cross-dock)', icon: Split, count: 4 },
  { id: 'decapotage', name: 'Bons de Décapotage', icon: Boxes, count: 4 },
  { id: 'fabrication', name: 'Ordres de Fabrication', icon: Hammer, count: 4 },
]

const activeCategoryData = computed(() => categories.find(c => c.id === activeCategory.value))

const filteredDocuments = computed(() => {
  let filtered = documents.value

  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    filtered = filtered.filter(doc =>
      doc.reference.toLowerCase().includes(q) ||
      doc.origine?.toLowerCase().includes(q) ||
      doc.destination?.toLowerCase().includes(q)
    )
  }

  return filtered.filter(doc => {
    const typeMap = {
      'transfert': 'bon_transfert',
      'transbordement': 'bon_transbordement',
      'decapotage': 'bon_decapotage',
      'fabrication': 'ordre_fabrication'
    }
    const matchesType = doc.type === typeMap[activeCategory.value]
    return matchesType
  })
})

const getTypeName = (type) => {
  const map = {
    'bon_transfert': 'Bon de Transfert',
    'bon_transbordement': 'Transbordement',
    'bon_decapotage': 'Bon de Décapotage',
    'ordre_fabrication': 'Ordre Fabrication'
  }
  return map[type] || type
}

const getTypeColor = (type) => {
  const map = {
    'bon_transfert': 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    'bon_transbordement': 'bg-purple-50 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
    'bon_decapotage': 'bg-orange-50 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
    'ordre_fabrication': 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
  }
  return map[type] || 'bg-gray-100 text-gray-700'
}

const getStatusColor = (statut) => {
  switch (statut) {
    case 'Validé': case 'Livré':
      return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400 border border-green-200 dark:border-green-800'
    case 'En cours':
      return 'bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400 border border-amber-200 dark:border-amber-800'
    case 'Crée':
      return 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400 border border-blue-200'
    default:
      return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 border border-gray-200'
  }
}

const getStatusDotColor = (statut) => {
  switch (statut) {
    case 'Validé': case 'Livré': return 'bg-green-500'
    case 'En cours': return 'bg-amber-500'
    case 'Crée': return 'bg-blue-500'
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
  payload.category = 'travail'
  saveDocument(payload)
  activeCategory.value = payload.templateId
}

const openPreview = (doc) => {
  selectedDocToPreview.value = doc
  isPreviewOpen.value = true
}
</script>
