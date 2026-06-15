<template>
   <AdminLayout>
      <div class="min-h-screen w-full bg-slate-50 dark:bg-slate-950 flex flex-col font-inter transition-colors duration-500">
         <header class="h-24 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-b border-white dark:border-slate-800 flex items-center justify-between px-8 shrink-0 z-20 shadow-xl relative">
            <div class="absolute inset-0 bg-gradient-to-r from-amani-primary/5 to-transparent pointer-events-none"></div>
            <div class="flex items-center gap-5 relative z-10">
               <div class="w-14 h-14 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-2xl shadow-indigo-500/20">
                  <PieChart class="w-7 h-7 text-white" />
               </div>
               <div>
                  <div class="flex items-center gap-3 mb-1">
                     <span class="text-[9px] text-slate-400 font-black uppercase tracking-[0.2em]">Segmentation</span>
                  </div>
                  <h1 class="text-2xl font-black font-poppins uppercase tracking-tighter leading-none text-amani-primary dark:text-white">
                     Segmentations <span class="text-indigo-500">Stratégiques</span>
                  </h1>
               </div>
            </div>
            <button @click="nouvelleSegmentation"
               class="px-5 py-2.5 bg-indigo-500 text-white rounded-xl text-[9px] font-black uppercase tracking-widest flex items-center gap-2 shadow-xl shadow-indigo-500/20 hover:bg-indigo-500/90 transition-all">
               <Plus class="w-4 h-4" /> Nouvelle segmentation
            </button>
         </header>

         <main class="flex-1 overflow-y-auto custom-scrollbar relative">
            <div class="p-8">
               <div class="max-w-[1600px] mx-auto">
                  <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl overflow-hidden">
                     <div class="overflow-x-auto">
                        <table class="w-full">
                           <thead>
                              <tr class="border-b border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50">
                                 <th class="px-4 py-4 text-left text-[8px] font-black uppercase tracking-widest text-slate-400">Nom</th>
                                 <th class="px-4 py-4 text-center text-[8px] font-black uppercase tracking-widest text-slate-400">Étapes</th>
                                 <th class="px-4 py-4 text-center text-[8px] font-black uppercase tracking-widest text-slate-400">Volume Cible</th>
                                 <th class="px-4 py-4 text-center text-[8px] font-black uppercase tracking-widest text-slate-400">Pénétration</th>
                                 <th class="px-4 py-4 text-right text-[8px] font-black uppercase tracking-widest text-slate-400">Actions</th>
                              </tr>
                           </thead>
                           <tbody>
                              <tr v-for="s in store.segmentations.value" :key="s.id"
                                 class="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                                 <td class="px-4 py-3">
                                    <router-link :to="`/Segmentation/${s.id}`"
                                       class="text-[11px] font-bold text-indigo-600 hover:text-indigo-500 transition-colors flex items-center gap-2">
                                       <PieChart class="w-3.5 h-3.5 text-indigo-400" />
                                       {{ s.nom }}
                                    </router-link>
                                 </td>
                                 <td class="px-4 py-3 text-center">
                                    <span class="px-2 py-0.5 bg-indigo-500/10 text-indigo-600 rounded text-[8px] font-bold">{{ s.steps?.length || 0 }}</span>
                                 </td>
                                 <td class="px-4 py-3 text-center text-[10px] font-bold text-slate-700 dark:text-slate-300">
                                    {{ formatNumber(115000000) }}
                                 </td>
                                 <td class="px-4 py-3 text-center">
                                    <span class="px-2 py-0.5 bg-emerald-500/10 text-emerald-600 rounded text-[8px] font-bold">—</span>
                                 </td>
                                 <td class="px-4 py-3 text-right">
                                    <div class="flex items-center justify-end gap-1.5">
                                       <router-link :to="`/Segmentation/${s.id}`" title="Ouvrir"
                                          class="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-indigo-500 transition-all">
                                          <Edit class="w-3.5 h-3.5" />
                                       </router-link>
                                       <button @click="dupliquer(s)" title="Dupliquer"
                                          class="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-indigo-500 transition-all">
                                          <Copy class="w-3.5 h-3.5" />
                                       </button>
                                       <button @click="remove(s.id)" title="Supprimer"
                                          class="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-red-500 transition-all">
                                          <Trash2 class="w-3.5 h-3.5" />
                                       </button>
                                    </div>
                                 </td>
                              </tr>
                              <tr v-if="!store.segmentations.value.length">
                                 <td colspan="5" class="px-4 py-12 text-center">
                                    <PieChart class="w-12 h-12 mx-auto text-slate-300 dark:text-slate-600 mb-3" />
                                    <p class="text-[12px] font-bold text-slate-400">Aucune segmentation</p>
                                    <p class="text-[9px] text-slate-400 mt-1">Cliquez sur "Nouvelle segmentation" pour commencer</p>
                                 </td>
                              </tr>
                           </tbody>
                        </table>
                     </div>
                  </div>
               </div>
            </div>
         </main>
      </div>

      <!-- Modal Nouveau nom -->
      <Modal v-if="modals.newName" :visible="modals.newName" @close="modals.newName = false">
         <template #body>
            <div class="no-scrollbar relative w-full max-w-[500px] overflow-y-auto rounded-xl bg-white/95 backdrop-blur-3xl p-6 dark:bg-gray-900/95 lg:p-6 shadow-2xl transition-all duration-300 animate-slide-up ring-1 ring-gray-200 dark:ring-gray-800">
               <div class="flex items-center gap-3 mb-4">
                  <div class="w-10 h-10 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-xl flex items-center justify-center">
                     <PieChart class="w-5 h-5 text-indigo-500" />
                  </div>
                  <h3 class="text-[13px] font-black uppercase tracking-wider text-slate-800 dark:text-white">
                     Nouvelle segmentation
                  </h3>
               </div>
               <input v-model="newName" type="text" placeholder="Nom de la segmentation"
                  class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all"
                  @keydown.enter="creer" />
               <div class="flex gap-3 pt-4">
                  <button @click="modals.newName = false"
                     class="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">
                     Annuler
                  </button>
                  <button @click="creer"
                     class="flex-1 py-2.5 bg-indigo-500 text-white rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-indigo-500/90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20">
                     Créer
                  </button>
               </div>
            </div>
         </template>
      </Modal>

      <!-- Toast -->
      <div v-if="toast.show"
         class="fixed bottom-6 right-6 px-5 py-3 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-[10px] font-black uppercase tracking-wider shadow-2xl z-50 animate-in fade-in slide-in-from-bottom-4 duration-300 flex items-center gap-2.5">
         <CheckCircle class="w-4 h-4 text-emerald-400 dark:text-emerald-600" />{{ toast.message }}
      </div>
   </AdminLayout>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import AdminLayout from "@/components/layout/AdminLayout.vue"
import Modal from "@/components/profile/Modal.vue"
import { useSimmStore } from '@/composables/useSimmStore'
import { PieChart, Plus, Edit, Copy, Trash2, CheckCircle } from 'lucide-vue-next'

defineOptions({ name: 'SegmentationList' })
const store = useSimmStore()
const router = useRouter()

const toast = reactive({ show: false, message: '', timer: 0 })
function showToast(msg: string) { toast.message = msg; toast.show = true; window.clearTimeout(toast.timer); toast.timer = window.setTimeout(() => { toast.show = false }, 2500) }

const modals = reactive({ newName: false })
const newName = ref('')

function nouvelleSegmentation() {
   newName.value = ''
   modals.newName = true
}

function creer() {
   if (!newName.value.trim()) return
   const item = store.addSegmentation({
      nom: newName.value.trim(),
      steps: [
         { id: 's_geo', title: 'Échelon Géographique', items: [
            { id: 'i_rdc', name: 'RDC Entière', ratio: 1.0 },
            { id: 'i_nk', name: 'Nord-Kivu', ratio: 0.08 },
         ]},
         { id: 's_demo', title: 'Démographie', items: [
            { id: 'i_h', name: 'Hommes', ratio: 0.505 },
            { id: 'i_f', name: 'Femmes', ratio: 0.495 },
         ]},
      ],
      selections: {}
   })
   modals.newName = false
   showToast('Segmentation créée')
   router.push(`/Segmentation/${item.id}`)
}

function dupliquer(s: any) {
   store.addSegmentation({
      nom: s.nom + ' (copie)',
      steps: s.steps.map((st: any) => ({ ...st, items: st.items.map((i: any) => ({ ...i })) })),
      selections: { ...s.selections }
   })
   showToast('Segmentation dupliquée')
}

function remove(id: string) { store.removeSegmentation(id); showToast('Segmentation supprimée') }

function formatNumber(n: number) { return Math.round(n).toLocaleString('fr-FR') }
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 6px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.1); border-radius: 3px; }
.dark .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); }
</style>
