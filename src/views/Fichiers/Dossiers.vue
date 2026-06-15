<template>
  <AdminLayout>
    <div class="p-4 lg:p-6 h-full flex flex-col space-y-6 bg-slate-50 dark:bg-slate-950 custom-scrollbar">
      <!-- En-tête -->
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2
            class="text-xl lg:text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2 uppercase  tracking-tighter">
            <FolderOpen class="w-6 h-6 text-emerald-600" />
            Dossiers Virtuels
          </h2>
          <p class="text-[10px] lg:text-xs font-bold text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wide">
            Regroupement logique de vos documents logistiques.
          </p>
        </div>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        <template v-for="dossier in dossiersList" :key="dossier">
          <div @click="openDossier(dossier)"
            class="group bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-emerald-500 dark:hover:border-emerald-500 cursor-pointer shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center relative active:scale-95">
            <Folder class="w-14 h-14 text-slate-300 group-hover:text-emerald-500 mb-3 transition-colors" />
            <h3 class="text-xs font-black uppercase text-slate-800 dark:text-white line-clamp-1  tracking-tight">
              {{ dossier }}</h3>
            <p class="text-[9px] font-black uppercase text-slate-400 mt-1">{{
              getDocumentsByDossier(dossier).value.length }} FICHIER(S)</p>
          </div>
        </template>
        <div v-if="dossiersList.length === 0" class="col-span-full py-16 text-center text-gray-500">
          <FolderOpen class="w-12 h-12 text-gray-300 mx-auto mb-3" />
          Aucun dossier virtuel. <br>Créez-en un lors de la création d'un document.
        </div>
      </div>

      <!-- Modal Affichage Dossier -->
      <Modal v-if="activeDossier"
        class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4 animate-in">
        <template #body>
          <div
            class="no-scrollbar relative w-full max-w-[700px] overflow-y-auto rounded-xl bg-white p-4 dark:bg-gray-900 lg:p-6">
            <div
              class="p-5 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex justify-between items-center">
              <h3
                class="text-[11px] font-black uppercase  tracking-widest text-slate-900 dark:text-white flex items-center gap-2">
                <Folder class="w-5 h-5 text-emerald-500" />
                Exploration : {{ activeDossier }}
              </h3>
              <button @click="activeDossier = null"
                class="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl text-slate-400 transition-colors">
                <X class="w-5 h-5" />
              </button>
            </div>

            <div class="flex-1 overflow-y-auto p-0">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr
                    class="text-[9px] font-black uppercase text-slate-400 tracking-widest bg-slate-50 dark:bg-slate-950/50 border-b border-slate-100 dark:border-slate-800">
                    <th class="px-6 py-3">Réf.</th>
                    <th class="px-6 py-3">Type</th>
                    <th class="px-6 py-3">Date</th>
                    <th class="px-6 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-50 dark:divide-slate-800">
                  <tr v-for="doc in getDocumentsByDossier(activeDossier).value" :key="doc.id"
                    class="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
                    <td class="px-6 py-4 font-black text-slate-900 dark:text-white text-xs tracking-tight uppercase ">
                      {{
                        doc.reference }}</td>
                    <td class="px-6 py-4">
                      <span
                        class="px-2 py-0.5 rounded-xl bg-emerald-600/10 text-emerald-600 dark:text-emerald-400 text-[9px] font-black uppercase">{{
                          doc.type.replace('_', ' ') }}</span>
                    </td>
                    <td class="px-6 py-4 text-xs font-bold text-slate-500 dark:text-slate-400">{{ doc.date }}</td>
                    <td class="px-6 py-4 text-right">
                      <button @click="openPreview(doc)"
                        class="p-1.5 text-slate-400 hover:text-emerald-500 hover:bg-emerald-50 dark:hover:bg-slate-800 rounded-xl transition-all active:scale-95 shadow-sm bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                        <Eye class="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </template>
      </Modal>

      <!-- Preview inside Dossier -->
      <DynamicDocPreview v-model:isOpen="isPreviewOpen" :templateId="selectedDocToPreview?.type"
        :documentData="selectedDocToPreview" />

    </div>
  </AdminLayout>
</template>

<script setup>
import { ref } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import DynamicDocPreview from '@/components/logistics/DynamicDocPreview.vue'
import { FolderOpen, Folder, X, Eye } from 'lucide-vue-next'
import { useDocumentsStore } from '@/composables/useDocumentsStore'
import Modal from '@/components/profile/Modal.vue'
const { dossiersList, getDocumentsByDossier } = useDocumentsStore()

const activeDossier = ref(null)

const isPreviewOpen = ref(false)
const selectedDocToPreview = ref(null)

const openDossier = (dossierName) => {
  activeDossier.value = dossierName
}

const openPreview = (doc) => {
  selectedDocToPreview.value = doc
  isPreviewOpen.value = true
}
</script>
