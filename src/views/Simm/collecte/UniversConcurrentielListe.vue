<template>
   <AdminLayout>
      <div class="min-h-screen w-full bg-slate-50 dark:bg-slate-950 flex flex-col font-inter transition-colors duration-500">
         <header class="h-24 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-b border-white dark:border-slate-800 flex items-center justify-between px-8 shrink-0 z-20 shadow-xl relative">
            <div class="absolute inset-0 bg-gradient-to-r from-amani-primary/5 to-transparent pointer-events-none"></div>
            <div class="flex items-center gap-5 relative z-10">
               <div class="w-14 h-14 bg-gradient-to-br from-violet-600 to-purple-600 rounded-xl flex items-center justify-center shadow-2xl shadow-violet-500/20">
                  <PackageSearch class="w-7 h-7 text-white" />
               </div>
               <div>
                  <div class="flex items-center gap-3 mb-1">
                     <router-link to="/Simm/IntelligenceCollecte" class="px-3 py-1 bg-amani-primary/10 text-amani-primary rounded-xl text-[9px] font-black uppercase border border-amani-primary/20 hover:bg-amani-primary/20 transition-all">Collecte</router-link>
                     <span class="text-[9px] text-slate-400 font-black uppercase tracking-[0.2em]">Univers Concurrentiel</span>
                  </div>
                  <h1 class="text-2xl font-black font-poppins uppercase tracking-tighter leading-none text-amani-primary dark:text-white">
                     Gestion des <span class="text-violet-500">Univers Concurrentiel</span>
                  </h1>
               </div>
            </div>
            <button @click="openModal()"
               class="px-5 py-2.5 bg-violet-500 text-white rounded-xl text-[9px] font-black uppercase tracking-widest flex items-center gap-2 shadow-xl shadow-violet-500/20 hover:bg-violet-500/90 transition-all">
               <Plus class="w-4 h-4" /> Nouvel univers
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
                                 <th class="px-4 py-4 text-left text-[8px] font-black uppercase tracking-widest text-slate-400">Description</th>
                                 <th class="px-4 py-4 text-center text-[8px] font-black uppercase tracking-widest text-slate-400">Segments</th>
                                 <th class="px-4 py-4 text-center text-[8px] font-black uppercase tracking-widest text-slate-400">UCR</th>
                                 <th class="px-4 py-4 text-center text-[8px] font-black uppercase tracking-widest text-slate-400">Invariables</th>
                                 <th class="px-4 py-4 text-right text-[8px] font-black uppercase tracking-widest text-slate-400">Actions</th>
                              </tr>
                           </thead>
                           <tbody>
                              <tr v-for="u in store.universConcurrentiel.value" :key="u.id"
                                 class="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                                 <td class="px-4 py-3">
                                    <router-link :to="`/Simm/collecte/univers/${u.id}`"
                                       class="text-[11px] font-bold text-violet-600 hover:text-violet-500 transition-colors">
                                       {{ u.nom }}
                                    </router-link>
                                 </td>
                                 <td class="px-4 py-3 text-[10px] text-slate-500 dark:text-slate-400 max-w-[200px] truncate">{{ u.description }}</td>
                                 <td class="px-4 py-3 text-center">
                                    <div class="inline-flex flex-wrap gap-1 justify-center">
                                       <span v-for="c in u.criteresSegmentation" :key="c.nom"
                                          class="px-1.5 py-0.5 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 rounded text-[7px] font-bold">{{ c.nom }}</span>
                                       <span v-if="!u.criteresSegmentation?.length" class="text-[8px] text-slate-400">—</span>
                                    </div>
                                 </td>
                                 <td class="px-4 py-3 text-center">
                                    <span class="inline-flex items-center justify-center w-7 h-7 bg-violet-500/10 rounded-lg text-[9px] font-black text-violet-600">
                                       {{ getUcrCount(u.id) }}
                                    </span>
                                 </td>
                                 <td class="px-4 py-3 text-center">
                                    <span v-for="inv in getInvars(u.id)" :key="inv.id"
                                       class="inline-block px-1.5 py-0.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded text-[7px] font-bold mr-1">
                                       {{ inv.nom }}{{ inv.cote !== undefined ? `:${inv.cote}` : inv.coteText ? `:${inv.coteText}` : '' }}
                                    </span>
                                    <span v-if="!getInvars(u.id).length" class="text-[8px] text-slate-400">—</span>
                                 </td>
                                 <td class="px-4 py-3 text-right">
                                    <div class="flex items-center justify-end gap-1.5">
                                       <button @click="openModal(u)" title="Modifier"
                                          class="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-violet-500 transition-all">
                                          <Edit class="w-3.5 h-3.5" />
                                       </button>
                                       <button @click="openInvariable(u)" title="Invariables"
                                          class="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-amber-500 transition-all">
                                          <SlidersHorizontal class="w-3.5 h-3.5" />
                                       </button>
                                       <button @click="remove(u.id)" title="Supprimer"
                                          class="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-red-500 transition-all">
                                          <Trash2 class="w-3.5 h-3.5" />
                                       </button>
                                    </div>
                                 </td>
                              </tr>
                              <tr v-if="!store.universConcurrentiel.value.length">
                                 <td colspan="6" class="px-4 py-12 text-center">
                                    <PackageSearch class="w-12 h-12 mx-auto text-slate-300 dark:text-slate-600 mb-3" />
                                    <p class="text-[12px] font-bold text-slate-400">Aucun univers concurrentiel</p>
                                    <p class="text-[9px] text-slate-400 mt-1">Cliquez sur "Nouvel univers" pour créer le premier</p>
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

      <!-- Modal CRUD Univers -->
      <Modal v-if="modals.univers" :visible="modals.univers" @close="modals.univers = false">
         <template #body>
            <div class="no-scrollbar relative w-full max-w-[800px] overflow-y-auto rounded-xl bg-white/95 backdrop-blur-3xl p-6 dark:bg-gray-900/95 lg:p-6 shadow-2xl transition-all duration-300 animate-slide-up ring-1 ring-gray-200 dark:ring-gray-800">
               <div class="flex items-center gap-3 mb-4">
                  <div class="w-10 h-10 bg-gradient-to-br from-violet-500/10 to-purple-500/10 rounded-xl flex items-center justify-center">
                     <PackageSearch class="w-5 h-5 text-violet-500" />
                  </div>
                  <h3 class="text-[13px] font-black uppercase tracking-wider text-slate-800 dark:text-white">
                     {{ editTarget ? 'Modifier' : 'Nouvel' }} univers concurrentiel
                  </h3>
               </div>
               <div class="space-y-3">
                  <div>
                     <label class="text-[8px] font-black uppercase text-slate-400 tracking-wider block mb-1">Nom</label>
                     <input v-model="form.nom" type="text" placeholder="Nom de l'univers"
                        class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 outline-none transition-all" />
                  </div>
                  <div>
                     <label class="text-[8px] font-black uppercase text-slate-400 tracking-wider block mb-1">Description</label>
                     <textarea v-model="form.description" placeholder="Description de l'univers concurrentiel" rows="2"
                        class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 outline-none transition-all resize-none"></textarea>
                  </div>
                  <div>
                     <label class="text-[8px] font-black uppercase text-slate-400 tracking-wider block mb-1">Critères de segmentation</label>
                     <div class="flex gap-2 mb-2">
                        <input v-model="newCriter" placeholder="Ex: Taille, Prix, Localisation..."
                           class="flex-1 h-9 px-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[9px] font-bold outline-none focus:ring-2 focus:ring-violet-500/10"
                           @keydown.enter="addCritere" />
                        <button @click="addCritere"
                           class="h-9 px-3 bg-violet-500 text-white rounded-xl text-[8px] font-black uppercase tracking-wider hover:bg-violet-500/90 transition-all flex items-center gap-1">
                           <Plus class="w-3 h-3" /> Ajouter
                        </button>
                     </div>
                     <div v-if="form.criteresSegmentation.length" class="flex flex-wrap gap-1">
                        <span v-for="(c, ci) in form.criteresSegmentation" :key="ci"
                           class="inline-flex items-center gap-1 px-2 py-1 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 rounded-lg text-[8px] font-bold">
                           {{ c.nom }}
                           <button @click="form.criteresSegmentation.splice(ci, 1)" class="hover:text-red-500 transition-colors">
                              <X class="w-2.5 h-2.5" />
                           </button>
                        </span>
                     </div>
                  </div>
               </div>
               <div class="flex gap-3 pt-4 border-t border-slate-100 dark:border-slate-800 mt-4">
                  <button @click="modals.univers = false"
                     class="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">
                     Annuler
                  </button>
                  <button @click="saveUnivers"
                     class="flex-1 py-2.5 bg-violet-500 text-white rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-violet-500/90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-violet-500/20">
                     {{ editTarget ? 'Modifier' : 'Créer' }}
                  </button>
               </div>
            </div>
         </template>
      </Modal>

      <!-- Modal Invariables -->
      <CollecteInvariableModal :open="modals.invariable" entity-type="universConcurrentiel"
         :entity-id="invEntityId" :entity-name="invEntityName"
         @close="modals.invariable = false" @toast="showToast" />

      <!-- Toast -->
      <div v-if="toast.show"
         class="fixed bottom-6 right-6 px-5 py-3 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-[10px] font-black uppercase tracking-wider shadow-2xl z-50 animate-in fade-in slide-in-from-bottom-4 duration-300 flex items-center gap-2.5">
         <CheckCircle class="w-4 h-4 text-emerald-400 dark:text-emerald-600" />{{ toast.message }}
      </div>
   </AdminLayout>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import AdminLayout from "@/components/layout/AdminLayout.vue"
import Modal from "@/components/profile/Modal.vue"
import CollecteInvariableModal from './CollecteInvariableModal.vue'
import { useSimmStore } from '@/composables/useSimmStore'
import type { UniversConcurrentielData } from '@/types/simm'
import { PackageSearch, Plus, Edit, Trash2, SlidersHorizontal, CheckCircle, X } from 'lucide-vue-next'

defineOptions({ name: 'UniversConcurrentielListe' })
const store = useSimmStore()

const toast = reactive({ show: false, message: '', timer: 0 })
function showToast(msg: string) { toast.message = msg; toast.show = true; window.clearTimeout(toast.timer); toast.timer = window.setTimeout(() => { toast.show = false }, 2500) }

const modals = reactive({ univers: false, invariable: false })
const editTarget = ref<UniversConcurrentielData | null>(null)
const form = reactive({ nom: '', description: '', criteresSegmentation: [] as { nom: string }[] })
const newCriter = ref('')

function addCritere() {
   const v = newCriter.value.trim()
   if (v && !form.criteresSegmentation.find(c => c.nom === v)) {
      form.criteresSegmentation.push({ nom: v })
      newCriter.value = ''
   }
}

function openModal(u?: UniversConcurrentielData) {
   editTarget.value = u || null
   form.nom = u?.nom || ''
   form.description = u?.description || ''
   form.criteresSegmentation = u ? [...u.criteresSegmentation] : []
   modals.univers = true
}

function saveUnivers() {
   if (!form.nom.trim()) return
   if (editTarget.value) {
      store.updateUniversConcurrentiel(editTarget.value.id, { nom: form.nom, description: form.description, criteresSegmentation: form.criteresSegmentation })
      showToast('Univers modifié')
   } else {
      store.addUniversConcurrentiel({ nom: form.nom, description: form.description, criteresSegmentation: form.criteresSegmentation, ucr: [], invariables: [], entrepriseIds: [] })
      showToast('Univers créé')
   }
   modals.univers = false
}

function remove(id: string) {
   store.removeUniversConcurrentiel(id)
   showToast('Univers supprimé')
}

// Invariable
const invEntityId = ref('')
const invEntityName = ref('')
function openInvariable(u: UniversConcurrentielData) {
   invEntityId.value = u.id
   invEntityName.value = u.nom
   modals.invariable = true
}

function getUcrCount(universId: string) { return store.getReferencesByUnivers(universId).length }
function getInvars(id: string) { return store.getInvariablesByEntite('universConcurrentiel', id) }
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 6px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.1); border-radius: 3px; }
.dark .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); }
</style>
