<template>
  <div v-if="isOpen"
    class="fixed inset-0 z-[99999] flex items-center justify-center overflow-y-auto overflow-x-hidden bg-gray-900/50 backdrop-blur-sm p-4">
    <!-- Modal Container -->
    <div
      class="relative w-full max-w-4xl max-h-[90vh] bg-white dark:bg-gray-800 rounded-xl shadow-2xl flex flex-col transform transition-all">

      <!-- Header -->
      <div
        class="flex items-center justify-between p-5 border-b border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50 rounded-t-xl">
        <div>
          <h3 class="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <span class="p-1.5 bg-brand-100 dark:bg-brand-500/20 text-brand-600 dark:text-brand-400 rounded-xl">
              <FileEdit class="w-5 h-5" />
            </span>
            Nouveau: {{ template?.name || 'Document' }}
          </h3>
          <p class="text-xs text-gray-500 mt-1">Génération dynamique de document logistique</p>
        </div>
        <button @click="closeModal"
          class="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-colors">
          <X class="w-5 h-5" />
        </button>
      </div>

      <!-- Body -->
      <div class="p-6 overflow-y-auto flex-1 no-scrollbar space-y-6">
        <div v-if="!template" class="text-center py-10 text-gray-500">
          Chargement du modèle...
        </div>
        <form v-else @submit.prevent="submitForm" class="space-y-6">

          <div class="mb-6 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-700">
            <div class="mb-5">
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 flex items-center gap-2">
                <FolderOpen class="w-4 h-4 text-brand-500" />
                Dossier Virtuel (Regroupement)
              </label>
              <input v-model="formData.dossier" type="text" placeholder="Ex: Opération Ciment 2026, Contrat #1234..."
                class="w-full max-w-md px-3 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-brand-500/50 outline-none text-sm dark:text-white transition-all shadow-sm">
              <p class="text-xs text-gray-400 mt-1">Laissez vide si ce document n'appartient à aucun dossier
                particulier.</p>
            </div>

            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Documents Liés (Références)
            </label>
            <div class="flex flex-wrap gap-2 mb-3">
              <span v-for="(refDoc, index) in formData.linked_docs" :key="index"
                class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-brand-100 dark:bg-brand-500/20 text-brand-700 dark:text-brand-400 text-xs font-medium">
                {{ refDoc }}
                <button type="button" @click="formData.linked_docs.splice(index, 1)"
                  class="hover:text-brand-900 dark:hover:text-brand-300 transition-colors">
                  <X class="w-3 h-3" />
                </button>
              </span>
            </div>
            <div class="flex items-center gap-2 max-w-md">
              <input v-model="newLinkedDoc" @keydown.enter.prevent="addLinkedDoc" type="text"
                placeholder="Ex: BC-2026-001 (Appuyez sur Entrée)"
                class="flex-1 px-3 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-brand-500/50 outline-none text-sm dark:text-white transition-all shadow-sm">
              <button type="button" @click="addLinkedDoc"
                class="p-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-xl transition-colors cursor-pointer">
                <Plus class="w-4 h-4" />
              </button>
            </div>
          </div>

          <!-- Classic Fields Generation -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <template v-for="field in classicFields" :key="field.name">
              <div :class="{ 'col-span-full': field.type === 'textarea' }">
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                  {{ field.label }} <span v-if="field.required" class="text-red-500">*</span>
                </label>

                <!-- Inputs Text/Number/Date -->
                <input v-if="['text', 'number', 'date'].includes(field.type)" v-model="formData[field.name]"
                  :type="field.type" :required="field.required"
                  class="w-full px-3 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-brand-500/50 outline-none text-sm dark:text-white transition-all shadow-sm"
                  :placeholder="'Saisir ' + field.label.toLowerCase()">

                <!-- Textarea -->
                <textarea v-else-if="field.type === 'textarea'" v-model="formData[field.name]"
                  :required="field.required" rows="3"
                  class="w-full px-3 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-brand-500/50 outline-none text-sm dark:text-white transition-all shadow-sm resize-none"
                  :placeholder="'Saisir ' + field.label.toLowerCase()"></textarea>

                <!-- Select -->
                <select v-else-if="field.type === 'select'" v-model="formData[field.name]" :required="field.required"
                  class="w-full px-3 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-brand-500/50 outline-none text-sm dark:text-white transition-all shadow-sm">
                  <option value="" disabled selected>Sélectionner...</option>
                  <option v-for="opt in field.options" :key="opt.value" :value="opt.value">
                    {{ opt.label }}
                  </option>
                </select>

              </div>
            </template>
          </div>

          <!-- Dynamic Tables Generation (e.g. Items List) -->
          <div v-for="tableField in tableFields" :key="tableField.name"
            class="mt-8 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden shadow-sm">
            <div
              class="bg-gray-50 dark:bg-gray-800/80 px-4 py-3 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
              <h4 class="font-medium text-gray-800 dark:text-white text-sm flex items-center gap-2">
                <List class="w-4 h-4 text-gray-500" />
                {{ tableField.label }}
              </h4>
              <button type="button" @click="addRow(tableField.name, tableField.columns)"
                class="text-xs flex items-center gap-1 text-brand-600 dark:text-brand-400 hover:text-brand-700 font-medium bg-brand-50 dark:bg-brand-500/10 px-2.5 py-1.5 rounded-xl transition-colors">
                <Plus class="w-3.5 h-3.5" /> Ajouter Ligne
              </button>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr
                    class="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 text-xs text-gray-500 dark:text-gray-400 uppercase">
                    <th v-for="col in tableField.columns" :key="col.name"
                      class="px-4 py-2.5 font-medium whitespace-nowrap">
                      {{ col.label }} <span v-if="col.required" class="text-red-400">*</span>
                    </th>
                    <th class="px-4 py-2.5 w-10"></th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-100 dark:divide-gray-800 bg-white dark:bg-gray-900">
                  <tr v-for="(row, rIndex) in formData[tableField.name]" :key="rIndex">
                    <td v-for="col in tableField.columns" :key="col.name" class="px-2 py-2">
                      <input v-model="row[col.name]" :type="col.type === 'number' ? 'number' : 'text'"
                        :required="col.required"
                        class="w-full px-2 py-1.5 bg-transparent border border-transparent hover:border-gray-200 focus:border-brand-500 dark:hover:border-gray-700 dark:focus:border-brand-500 rounded outline-none text-sm dark:text-white transition-colors"
                        :placeholder="col.label">
                    </td>
                    <td class="px-2 py-2 text-right">
                      <button type="button" @click="removeRow(tableField.name, rIndex)"
                        class="p-1 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors"
                        title="Supprimer la ligne">
                        <Trash2 class="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                  <tr v-if="!formData[tableField.name] || formData[tableField.name].length === 0">
                    <td :colspan="(tableField.columns?.length || 0) + 1"
                      class="px-4 py-6 text-center text-sm text-gray-400  bg-gray-50/50 dark:bg-gray-900/50">
                      Aucune ligne ajoutée. Cliquez sur "Ajouter Ligne" pour commencer.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </form>
      </div>

      <!-- Footer Actions -->
      <div
        class="p-5 border-t border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50 rounded-b-xl flex justify-end gap-3">
        <button @click="closeModal"
          class="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-200 transition-colors shadow-sm">
          Annuler
        </button>
        <button @click="submitForm"
          class="px-5 py-2 inline-flex items-center gap-2 text-sm font-medium text-white bg-brand-500 border border-transparent rounded-xl hover:bg-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition-colors shadow-sm">
          <Save class="w-4 h-4" />
          {{ existingData ? 'Mettre à jour' : 'Générer Document' }}
        </button>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, watch, computed } from 'vue'
import { useDocumentTemplates } from '@/composables/useDocumentTemplates'
import { FileEdit, X, Save, Plus, List, Trash2, FolderOpen } from 'lucide-vue-next'

const props = defineProps({
  isOpen: Boolean,
  templateId: String,
  existingData: Object // Si on modifie un document existant
})

const emit = defineEmits(['update:isOpen', 'submit'])

const { getTemplateById } = useDocumentTemplates()
const template = ref(null)
const formData = ref({})
const newLinkedDoc = ref('')

// Watch for modal open/close and templateId changes
watch(() => props.isOpen, (newVal) => {
  if (newVal && props.templateId) {
    loadTemplate()
  }
})

const loadTemplate = () => {
  template.value = getTemplateById(props.templateId)
  if (template.value) {
    if (props.existingData) {
      // Deep clone to avoid mutating the prop directly
      formData.value = JSON.parse(JSON.stringify(props.existingData.rawData))
    } else {
      // Initialiser les champs vides
      const initialData = { linked_docs: [], dossier: '' }
      template.value.fields.forEach(field => {
        if (field.type === 'table') {
          initialData[field.name] = []
        } else {
          initialData[field.name] = ''
        }
      })
      formData.value = initialData
    }
  }
}

// Compute Classic Fields vs Table Fields for layout splitting
const classicFields = computed(() => {
  return template.value?.fields.filter(f => f.type !== 'table') || []
})
const tableFields = computed(() => {
  return template.value?.fields.filter(f => f.type === 'table') || []
})

const addLinkedDoc = () => {
  const val = newLinkedDoc.value.trim()
  if (val) {
    if (!formData.value.linked_docs) formData.value.linked_docs = []
    if (!formData.value.linked_docs.includes(val)) {
      formData.value.linked_docs.push(val)
    }
    newLinkedDoc.value = ''
  }
}

// Add row to dynamic table
const addRow = (tableName, columns) => {
  if (!formData.value[tableName]) {
    formData.value[tableName] = []
  }
  const newRow = {}
  columns.forEach(col => {
    newRow[col.name] = ''
  })
  formData.value[tableName].push(newRow)
}

// Remove row from dynamic table
const removeRow = (tableName, index) => {
  if (formData.value[tableName]) {
    formData.value[tableName].splice(index, 1)
  }
}

const closeModal = () => {
  emit('update:isOpen', false)
  // Reset form
  setTimeout(() => {
    formData.value = {}
    template.value = null
  }, 300)
}

const submitForm = () => {
  emit('submit', {
    id: props.existingData?.id || null,
    templateId: props.templateId,
    data: formData.value
  })
  closeModal()
}
</script>
