<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 z-[999999] flex items-start justify-center overflow-y-auto bg-gray-900/60 backdrop-blur-sm p-4 sm:p-6 no-print"
  >
    <div class="fixed top-4 right-4 sm:right-10 flex flex-col gap-3 z-[1000] no-print">
      <button
        @click="handlePrint"
        class="w-12 h-12 flex items-center justify-center bg-brand-500 hover:bg-brand-600 text-white rounded-full shadow-lg transition-transform hover:scale-105"
        title="Imprimer le document"
      >
        <Printer class="w-5 h-5" />
      </button>
      <button
        @click="closePreview"
        class="w-12 h-12 flex items-center justify-center bg-white text-gray-700 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 shadow-lg rounded-full transition-transform hover:scale-105"
        title="Fermer l'aperçu"
      >
        <X class="w-5 h-5" />
      </button>
    </div>

    <div
      class="printable-document w-full max-w-[210mm] min-h-[297mm] bg-white text-black shadow-2xl origin-top mx-auto py-[10mm] flex flex-col relative"
    >
      <div class="w-full flex items-center justify-between">
        <div class="flex gap-2 items-center">
          <img src="/top-elements.png" alt="" class="bg-red-500 w- h-6" />
          <div class="flex gap-2 items-center">
            <div class="w-12 h-12 bg-amani-primary rounded-full flex items-center justify-center">
              <h1 class="text-3xl font-black tracking-tighter uppercase text-white">AV</h1>
            </div>
            <div class="flex flex-col">
              <h1 class="text-2xl font-black tracking-tighter uppercase text-amani-primary">
                Kimia System
              </h1>
              <p class="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-1">
                Enterprise Resource Planning • Logistics
              </p>
            </div>
          </div>
        </div>
        <div class="text-[10px] text-gray-600 space-y-0.5 text-right font-black uppercase tracking-wider pr-4">
          <p>Tel: +243 000 000 000</p>
          <p>contact@amanivision.com</p>
          <p>RCCM: CD/KIN/RCCM/12-B-0000</p>
        </div>
      </div>
      <div class="bg-amani-primary text-white p-4 mt-5">
        <h1
          class="text-2xl font-bold uppercase text-center font-poppins"
          style="letter-spacing: 0.2px"
        >
          {{ template?.name || 'DOCUMENT' }}
        </h1>
      </div>
      <div class="px-[20mm] py-5">
        <div class="text-[10px] flex justify-between w-full bg-rd-500">
          <div class="mt-2 p-2text-left w-64 inline-block">
            <p class="font-bold m-0">
              <span class="text-gray-500 font-normal">Réf. :</span>
              {{ documentData?.reference || 'N/A' }}
            </p>
            <p class="font-bold m-0 mt-1">
              <span class="text-gray-500 font-normal">Date :</span>
              {{ documentData?.date || new Date().toLocaleDateString('fr-FR') }}
            </p>
          </div>
          <div class="mt-2 p-2 text-left w-64 inline-block">
            <p v-if="documentData?.incoterm" class="font-bold m-0 mt-1">
              <span class="text-gray-500 font-normal">Incoterm :</span> {{ documentData.incoterm }}
            </p>
            <p
              v-if="documentData?.rawData?.linked_docs?.length"
              class="text-sm font-bold m-0 mt-2 pt-2"
            >
              <span class="text-gray-500 font-normal">Liée(s) :</span>
              <span class="text-xs">{{ documentData.rawData.linked_docs.join(', ') }}</span>
            </p>
          </div>
        </div>

        <div
          v-if="getFieldValue('fournisseur') && getFieldValue('fournisseur') !== 'N/A'"
          class="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-lg"
        >
          <h3 class="text-sm font-bold uppercase text-gray-700 mb-2 border-b pb-1">Fournisseur</h3>
          <div class="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p class="font-semibold text-gray-900">{{ getFieldValue('fournisseur') }}</p>
              <p
                v-if="
                  getFieldValue('fournisseur_adresse') &&
                  getFieldValue('fournisseur_adresse') !== 'N/A'
                "
                class="text-gray-600 mt-1"
              >
                {{ getFieldValue('fournisseur_adresse') }}
              </p>
            </div>
            <div
              v-if="getFieldValue('fournisseur_telephone') || getFieldValue('fournisseur_email')"
              class="text-gray-600"
            >
              <p
                v-if="
                  getFieldValue('fournisseur_telephone') &&
                  getFieldValue('fournisseur_telephone') !== 'N/A'
                "
                class="flex items-center gap-2"
              >
                <Phone class="w-3 h-3" /> {{ getFieldValue('fournisseur_telephone') }}
              </p>
              <p
                v-if="
                  getFieldValue('fournisseur_email') && getFieldValue('fournisseur_email') !== 'N/A'
                "
                class="flex items-center gap-2 mt-1"
              >
                <Mail class="w-3 h-3" /> {{ getFieldValue('fournisseur_email') }}
              </p>
            </div>
          </div>
        </div>

        <div v-if="hasClientInfo" class="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-lg">
          <h3 class="text-sm font-bold uppercase text-gray-700 mb-2 border-b pb-1">
            {{ clientLabel }}
          </h3>
          <div class="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p class="font-semibold text-gray-900">{{ clientMainValue }}</p>
              <p
                v-if="clientAdresseValue && clientAdresseValue !== 'N/A'"
                class="text-gray-600 mt-1"
              >
                {{ clientAdresseValue }}
              </p>
            </div>
            <div v-if="clientContactValue" class="text-gray-600">
              <p class="flex items-center gap-2">
                <Phone class="w-3 h-3" /> {{ clientContactValue }}
              </p>
            </div>
          </div>
        </div>

        <div class="flex-1 pb-24">
          <div class="grid grid-cols-2 gap-x-8 gap-y-6 my-10">
            <template v-for="field in classicFields" :key="field.name">
              <div
                :class="{ 'col-span-2': field.type === 'textarea' }"
                class="border-b border-dotted border-gray-300 pb-2"
              >
                <span class="block text-xs font-semibold uppercase text-gray-500 mb-1">{{
                  field.label
                }}</span>
                <span class="text-sm font-medium whitespace-pre-wrap">{{
                  getFieldValue(field.name)
                }}</span>
              </div>
            </template>
          </div>

          <template v-for="tableField in tableFields" :key="tableField.name">
            <div class="mb-10">
              <h3 class="text-sm font-bold uppercase mb-3 border-l-4 border-gray-800 pl-2">
                {{ tableField.label }}
              </h3>
              <table class="w-full text-sm border-collapse border border-gray-800">
                <thead>
                  <tr class="bg-gray-100">
                    <th
                      v-for="col in tableField.columns"
                      :key="col.name"
                      class="border border-gray-800 px-3 py-2 text-left font-bold uppercase text-xs"
                    >
                      {{ col.label }}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(row, rIndex) in getTableRows(tableField.name)" :key="rIndex">
                    <td
                      v-for="col in tableField.columns"
                      :key="col.name"
                      class="border border-gray-800 px-3 py-1.5 text-xs text-gray-900"
                    >
                      {{ row[col.name] || '-' }}
                    </td>
                  </tr>
                  <tr v-if="getTableRows(tableField.name).length === 0">
                    <td
                      :colspan="tableField.columns.length"
                      class="border border-gray-800 px-3 py-4 text-center text-gray-500"
                    >
                      Aucun élément
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </template>
        </div>
      </div>

      <div id="docFooter" class="absolute bottom-[10mm] left-0 w-full z-10 px-[20mm]">
        <img src="/Bottom-Elements.png" class="w-full h-8 object-cover rounded-lg" alt="" />
        <div class="mt-4 text-center text-[8px] font-black uppercase text-slate-300 tracking-[1em]">Kimia System Operational Document • Sync v4</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { Globe, MapPin, Phone, Printer, User, X, Mail } from 'lucide-vue-next'
import { useDocumentTemplates } from '@/composables/useDocumentTemplates'

const props = defineProps({
  isOpen: Boolean,
  templateId: String,
  documentData: Object,
})

const emit = defineEmits(['update:isOpen', 'printed'])

const { getTemplateById } = useDocumentTemplates()
const template = ref(null)

watch(
  () => props.isOpen,
  (newVal) => {
    if (newVal && props.templateId) {
      template.value = getTemplateById(props.templateId)
      document.body.classList.add('is-previewing')
    } else {
      document.body.classList.remove('is-previewing')
    }
  },
)

const classicFields = computed(() => {
  const supplierFields = [
    'fournisseur',
    'fournisseur_adresse',
    'fournisseur_telephone',
    'fournisseur_email',
  ]
  const clientFields = [
    'client',
    'client_adresse',
    'client_telephone',
    'client_email',
    'expediteur',
    'expediteur_adresse',
    'expediteur_contact',
    'destinataire',
    'destinataire_adresse',
    'destinataire_contact',
    'transporteur',
    'transporteur_contact',
    'shipper',
    'shipper_adresse',
    'consignee',
    'consignee_adresse',
    'exportateur',
    'exportateur_adresse',
    'demandeur',
    'demandeur_adresse',
    'demandeur_contact',
    'commissionnaire',
    'commissionnaire_adresse',
    'commissionnaire_contact',
  ]
  return (
    template.value?.fields.filter(
      (f) =>
        f.type !== 'table' && !supplierFields.includes(f.name) && !clientFields.includes(f.name),
    ) || []
  )
})

const hasClientInfo = computed(() => {
  const clientNames = [
    'client',
    'expediteur',
    'destinataire',
    'shipper',
    'consignee',
    'exportateur',
    'demandeur',
    'commissionnaire',
  ]
  return clientNames.some((name) => getFieldValue(name) && getFieldValue(name) !== 'N/A')
})

const clientLabel = computed(() => {
  if (getFieldValue('client') && getFieldValue('client') !== 'N/A') return 'Client'
  if (getFieldValue('destinataire') && getFieldValue('destinataire') !== 'N/A')
    return 'Destinataire'
  if (getFieldValue('consignee') && getFieldValue('consignee') !== 'N/A') return 'Consignee'
  if (getFieldValue('expediteur') && getFieldValue('expediteur') !== 'N/A') return 'Expéditeur'
  if (getFieldValue('shipper') && getFieldValue('shipper') !== 'N/A') return 'Shipper'
  if (getFieldValue('exportateur') && getFieldValue('exportateur') !== 'N/A') return 'Exportateur'
  if (getFieldValue('demandeur') && getFieldValue('demandeur') !== 'N/A') return 'Demandeur'
  if (getFieldValue('commissionnaire') && getFieldValue('commissionnaire') !== 'N/A')
    return 'Commissionnaire'
  return 'Partie'
})

const clientMainValue = computed(() => {
  const clientNames = [
    'client',
    'expediteur',
    'destinataire',
    'shipper',
    'consignee',
    'exportateur',
    'demandeur',
    'commissionnaire',
  ]
  for (const name of clientNames) {
    const val = getFieldValue(name)
    if (val && val !== 'N/A') return val
  }
  return 'N/A'
})

const clientAdresseValue = computed(() => {
  const addrNames = [
    'client_adresse',
    'destinataire_adresse',
    'consignee_adresse',
    'expediteur_adresse',
    'shipper_adresse',
    'exportateur_adresse',
    'demandeur_adresse',
    'commissionnaire_adresse',
  ]
  for (const name of addrNames) {
    const val = getFieldValue(name)
    if (val && val !== 'N/A') return val
  }
  return null
})

const clientContactValue = computed(() => {
  const contactNames = [
    'client_telephone',
    'client_email',
    'destinataire_contact',
    'expediteur_contact',
    'transporteur_contact',
    'demandeur_contact',
    'commissionnaire_contact',
  ]
  for (const name of contactNames) {
    const val = getFieldValue(name)
    if (val && val !== 'N/A') return val
  }
  return null
})

const tableFields = computed(() => {
  return template.value?.fields.filter((f) => f.type === 'table') || []
})

const getFieldValue = (fieldName) => {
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
  // L'impression native fonctionne bien mieux avec Tailwind quand le CSS @media print gère le masquage.
  window.print()
  emit('printed', props.documentData)
}
</script>

<style>
/* Forcer les couleurs d'arrière-plan à s'imprimer (crucial pour tes thèmes Tailwind) */
* {
  -webkit-print-color-adjust: exact !important;
  print-color-adjust: exact !important;
}

@media print {
  /* Configuration de la page d'impression (enlève les urls et dates par défaut du navigateur) */
  @page {
    size: A4;
    margin: 0;
  }

  body * {
    visibility: hidden;
  }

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
    width: 210mm !important;
    height: 297mm !important;
    margin: 0 !important;
    padding: 0 !important;
    box-shadow: none !important;
    /* Empêche les éléments de se casser bizarrement sur plusieurs pages si le document est trop long */
    overflow: hidden;
  }

  .no-print {
    display: none !important;
  }
}
</style>
