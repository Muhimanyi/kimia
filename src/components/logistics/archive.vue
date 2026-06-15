<template>
  <div v-if="isOpen"
    class="fixed inset-0 z-[999999] flex items-start justify-center overflow-y-auto bg-gray-900/60 backdrop-blur-sm p-4 sm:p-6 no-print">

    <!-- Action Bar (Sticky Top) -->
    <div class="fixed top-4 right-4 sm:right-10 flex flex-col gap-3 z-[1000] no-print">
      <button @click="handlePrint"
        class="w-12 h-12 flex items-center justify-center bg-brand-500 hover:bg-brand-600 text-white rounded-full shadow-lg transition-transform hover:scale-105"
        title="Imprimer le document">
        <Printer class="w-5 h-5" />
      </button>
      <button @click="closePreview"
        class="w-12 h-12 flex items-center justify-center bg-white text-gray-700 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 shadow-lg rounded-full transition-transform hover:scale-105"
        title="Fermer l'aperçu">
        <X class="w-5 h-5" />
      </button>
    </div>

    <!-- Paper Container -->
    <div
      class="printable-document w-full max-w-[210mm] min-h-[297mm] bg-white text-black shadow-2xl pt-10 origin-top mx-auto  flex flex-col relative">
      <div id="header" class="flex justify-between w-full pr-30 ">
        <div id="colors" class="flex items-center">
          <div class="w-40 h-8 bg-indigo-900 "></div>
          <div class="w-8 h-8 bg-amani-primary"></div>
          <div class="w-8 h-8 bg-amani-secondary"></div>
          <div class="w-8 h-8 bg-slate-200"></div>
        </div>
        <div class="flex items-center gap-2">
          <div id="logo"
            class="w-12 h-12 bg-indigo-800 rounded-full flex items-center justify-center text-white font-bold">
            Logo
          </div>
          <div>
            <p class="text-xl font-bold">COMPANY NAME</p>
            <p class="text-sm text-gray-600">Company brand identity</p>
          </div>
        </div>
        <div id="contacts" class="text-[10px] text-right">
          <div class="flex gap-2 mb-1 justify-between">
            <Phone class="w-4 h-4" />
            <div>
              <p>+243000000000</p>
              <p>+243000000000</p>
            </div>
          </div>
          <div class="flex gap-2 mb-1 justify-between">
            <Globe class="w-4 h-4" />
            <div>
              <p>company@gmil.com</p>
              <p>email@company.com</p>
            </div>
          </div>

        </div>
      </div>
      <div id="doctitle" class="bg-amani-primary text-white uppercase text-xl text-center p-2 font-bold">
        BON DE TRANSPORT
      </div>

      <!-- Corps du document : Mappage dynamique -->
      <div class="flex-1 px-30">

        <!-- Champs classiques (text, date, select...) -> Disposition en blocs -->
        <div class="grid grid-cols-2 gap-x-8 gap-y-6 mb-10">
          <template v-for="field in classicFields" :key="field.name">
            <div :class="{ 'col-span-2': field.type === 'textarea' }"
              class="border-b border-dotted border-gray-300 pb-2">
              <span class="block text-xs font-semibold uppercase text-gray-500 mb-1">{{ field.label }}</span>
              <span class="text-sm font-medium whitespace-pre-wrap">{{ getFieldValue(field.name) }}</span>
            </div>
          </template>
        </div>

        <!-- Tableaux Dynamiques -->
        <template v-for="tableField in tableFields" :key="tableField.name">
          <div class="mb-10">
            <h3 class="text-sm font-bold uppercase mb-3 border-l-4 border-gray-800 pl-2">{{ tableField.label }}</h3>
            <table class="w-full text-sm border-collapse border border-gray-800">
              <thead>
                <tr class="bg-gray-100">
                  <th v-for="col in tableField.columns" :key="col.name"
                    class="border border-gray-800 px-3 py-2 text-left font-bold uppercase text-xs">
                    {{ col.label }}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(row, rIndex) in getTableRows(tableField.name)" :key="rIndex">
                  <td v-for="col in tableField.columns" :key="col.name"
                    class="border border-gray-800 px-3 py-1.5 text-xs text-gray-900">
                    {{ row[col.name] || '-' }}
                  </td>
                </tr>
                <tr v-if="getTableRows(tableField.name).length === 0">
                  <td :colspan="tableField.columns.length"
                    class="border border-gray-800 px-3 py-4 text-center  text-gray-500">
                    Aucun élément
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </template>

      </div>

      <!-- Bas de page & Signatures -->
      <div class="mt-12 pt-8 border-t border-gray-300 flex justify-between px-10">
        <div class="text-center">
          <p class="text-xs font-bold uppercase mb-16">L'Émetteur</p>
          <p class="text-xs  text-gray-500">Cachet et Signature</p>
        </div>
        <div class="text-center">
          <p class="text-xs font-bold uppercase mb-16">Le Destinataire / Transporteur</p>
          <p class="text-xs  text-gray-500">Cachet, Date et Signature</p>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { Globe, Mail, MapPin, Phone, Printer, WholeWord, WholeWordIcon, X } from 'lucide-vue-next'
import { useDocumentTemplates } from '@/composables/useDocumentTemplates'

const props = defineProps({
  isOpen: Boolean,
  templateId: String,
  documentData: Object // Contains the raw data of the form + generated reference/date
})

const emit = defineEmits(['update:isOpen', 'printed'])

const { getTemplateById } = useDocumentTemplates()
const template = ref(null)

watch(() => props.isOpen, (newVal) => {
  if (newVal && props.templateId) {
    template.value = getTemplateById(props.templateId)
    // Add print class to body when modal is open to ensure clean printing
    document.body.classList.add('is-previewing')
  } else {
    document.body.classList.remove('is-previewing')
  }
})

const classicFields = computed(() => {
  return template.value?.fields.filter(f => f.type !== 'table') || []
})

const tableFields = computed(() => {
  return template.value?.fields.filter(f => f.type === 'table') || []
})

const getFieldValue = (fieldName) => {
  // Check in `rawData` which is inside `documentData.rawData` if passed during creation
  // Or directly in `documentData`
  const data = props.documentData?.rawData || props.documentData || {}
  return data[fieldName] || 'N/A'
}

const getTableRows = (tableName) => {
  const data = props.documentData?.rawData || props.documentData || {}
  return Array.isArray(data[tableName]) ? data[tableName] : []
}

const closePreview = () => {
  emit('update:isOpen', false)
}

const handlePrint = () => {
  window.print()
  emit('printed', props.documentData)
}
</script>

<style>
/* 
  Global CSS overrides for printing. 
  It takes the `.printable-document` and makes it the ONLY visible element.
*/
@media print {
  body * {
    visibility: hidden;
  }

  /* The class '.is-previewing' indicates preview modal is active */
  body.is-previewing {
    background-color: white !important;
  }

  .printable-document,
  .printable-document * {
    visibility: visible;
  }

  .printable-document {
    position: absolute;
    left: 0;
    top: 0;
    width: 100% !important;
    max-width: none !important;
    box-shadow: none !important;
    margin: 0 !important;
    padding: 0 !important;
    page-break-after: always;
  }

  .no-print {
    display: none !important;
  }
}
</style>
