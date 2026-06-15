<template>
   <AdminLayout>
      <div class="min-h-screen w-full bg-slate-50 dark:bg-slate-950 flex flex-col font-inter transition-colors duration-500">
         <header class="h-24 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-b border-white dark:border-slate-800 flex items-center justify-between px-8 shrink-0 z-20 shadow-xl relative">
            <div class="absolute inset-0 bg-gradient-to-r from-amani-primary/5 to-transparent pointer-events-none"></div>
            <div class="flex items-center gap-5 relative z-10">
               <div class="w-14 h-14 bg-gradient-to-br from-amani-primary to-blue-600 rounded-xl flex items-center justify-center shadow-2xl shadow-amani-primary/20">
                  <Building2 class="w-7 h-7 text-white" />
               </div>
               <div>
                  <div class="flex items-center gap-3 mb-1">
                     <router-link to="/Simm/IntelligenceCollecte" class="px-3 py-1 bg-amani-primary/10 text-amani-primary rounded-xl text-[9px] font-black uppercase border border-amani-primary/20 hover:bg-amani-primary/20 transition-all">Collecte</router-link>
                     <router-link to="/Simm/collecte/entreprises" class="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-xl text-[9px] font-black uppercase border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">Entreprises</router-link>
                     <span class="text-[9px] text-slate-400 font-black uppercase tracking-[0.2em]">Détail</span>
                  </div>
                  <h1 class="text-2xl font-black font-poppins uppercase tracking-tighter leading-none text-amani-primary dark:text-white">
                     {{ entreprise?.nom || 'Entreprise' }}
                  </h1>
               </div>
            </div>
         </header>

         <main class="flex-1 overflow-y-auto custom-scrollbar relative" v-if="entreprise">
            <div class="p-8">
               <div class="max-w-[1600px] mx-auto space-y-6 pb-20">
                  <!-- Infos -->
                  <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl p-6">
                     <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
                        <div>
                           <p class="text-[8px] font-black uppercase text-slate-400 tracking-wider mb-1">Siège</p>
                           <p class="text-[11px] font-bold text-slate-800 dark:text-white">{{ entreprise.siege }}</p>
                        </div>
                        <div>
                           <p class="text-[8px] font-black uppercase text-slate-400 tracking-wider mb-1">Contacts</p>
                           <p class="text-[11px] font-bold text-slate-800 dark:text-white">{{ entreprise.contacts?.join(', ') }}</p>
                        </div>
                        <div>
                           <p class="text-[8px] font-black uppercase text-slate-400 tracking-wider mb-1">Domaines liés</p>
                           <div class="flex flex-wrap gap-1">
                              <span v-for="d in getDomaines(entreprise.id)" :key="d.id"
                                 class="px-2 py-0.5 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded text-[8px] font-bold">{{ d.nom }}</span>
                              <span v-if="!getDomaines(entreprise.id).length" class="text-[10px] text-slate-400">Aucun</span>
                           </div>
                        </div>
                        <div>
                           <p class="text-[8px] font-black uppercase text-slate-400 tracking-wider mb-1">ID</p>
                           <p class="text-[11px] font-mono text-slate-500">{{ entreprise.id }}</p>
                        </div>
                     </div>
                  </div>

                  <!-- Immobilier -->
                  <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl p-6">
                     <div class="flex items-center justify-between mb-4">
                        <h3 class="text-[11px] font-black uppercase tracking-wider text-slate-800 dark:text-white">Immobilier</h3>
                        <button @click="openImmobilier"
                           class="px-3 py-1.5 bg-cyan-500 text-white rounded-xl text-[8px] font-black uppercase tracking-wider hover:bg-cyan-500/90 transition-all flex items-center gap-1.5 shadow-lg shadow-cyan-500/20">
                           <Plus class="w-3 h-3" /> Ajouter
                        </button>
                     </div>
                     <table class="w-full" v-if="getImmobilier(entreprise.id).length">
                        <thead>
                           <tr class="border-b border-slate-200 dark:border-slate-700">
                              <th class="text-left px-3 py-2 text-[8px] font-black uppercase text-slate-400">Libellé</th>
                              <th class="text-left px-3 py-2 text-[8px] font-black uppercase text-slate-400">Immatriculation</th>
                              <th class="text-right px-3 py-2 text-[8px] font-black uppercase text-slate-400">Valeur</th>
                              <th class="text-right px-3 py-2 text-[8px] font-black uppercase text-slate-400">Actions</th>
                           </tr>
                        </thead>
                        <tbody>
                           <tr v-for="im in getImmobilier(entreprise.id)" :key="im.id"
                              class="border-b border-slate-100 dark:border-slate-800">
                              <td class="px-3 py-2 text-[10px] font-bold text-slate-800 dark:text-white">{{ im.libelle }}</td>
                              <td class="px-3 py-2 text-[10px] text-slate-500">{{ im.immatriculation }}</td>
                              <td class="px-3 py-2 text-[10px] text-right text-slate-600 dark:text-slate-300">{{ im.valeurAcquisition?.toLocaleString() }} XAF</td>
                              <td class="px-3 py-2 text-right">
                                 <button @click="retirerImmo(im.id)" class="p-1 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-red-500 transition-all">
                                    <Trash2 class="w-3 h-3" />
                                 </button>
                              </td>
                           </tr>
                        </tbody>
                     </table>
                     <p v-else class="text-[10px] text-slate-400">Aucun bien immobilier</p>
                  </div>

                  <!-- Invariables -->
                  <Invariables :entity-id="entreprise.id" :entity-name="entreprise.nom" />
               </div>
            </div>
         </main>

         <main v-else class="flex-1 flex items-center justify-center">
            <div class="text-center">
               <Building2 class="w-16 h-16 mx-auto text-slate-300 dark:text-slate-600 mb-4" />
               <p class="text-[13px] font-bold text-slate-400">Entreprise introuvable</p>
               <router-link to="/Simm/collecte/entreprises" class="text-[10px] text-amani-primary font-bold mt-2 inline-block hover:underline">Retour à la liste</router-link>
            </div>
         </main>
      </div>

      <!-- Modal Immobilier (detail) -->
      <Modal v-if="modals.immobilier" :visible="modals.immobilier" @close="modals.immobilier = false">
         <template #body>
            <div class="no-scrollbar relative w-full max-w-[800px] overflow-y-auto rounded-xl bg-white/95 backdrop-blur-3xl p-6 dark:bg-gray-900/95 lg:p-6 shadow-2xl transition-all duration-300 animate-slide-up ring-1 ring-gray-200 dark:ring-gray-800">
               <div class="flex items-center gap-3 mb-4">
                  <div class="w-10 h-10 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-xl flex items-center justify-center">
                     <Building2 class="w-5 h-5 text-cyan-500" />
                  </div>
                  <h3 class="text-[13px] font-black uppercase tracking-wider text-slate-800 dark:text-white">Ajouter un bien immobilier</h3>
               </div>
               <input v-model="formImmo.libelle" type="text" placeholder="Libellé du bien"
                  class="w-full mb-3 px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all" />
               <input v-model="formImmo.immatriculation" type="text" placeholder="Immatriculation"
                  class="w-full mb-3 px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all" />
               <input v-model.number="formImmo.valeurAcquisition" type="number" placeholder="Valeur d'acquisition (XAF)"
                  class="w-full mb-3 px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all" />
               <button @click="ajouterImmoDetail"
                  class="w-full py-2.5 bg-cyan-500 text-white rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-cyan-500/90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20">
                  <Plus class="w-3.5 h-3.5" /> Ajouter
               </button>
               <button @click="modals.immobilier = false" class="mt-2 w-full py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">Fermer</button>
            </div>
         </template>
      </Modal>

      <div v-if="toast.show"
         class="fixed bottom-6 right-6 px-5 py-3 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-[10px] font-black uppercase tracking-wider shadow-2xl z-50 animate-in fade-in slide-in-from-bottom-4 duration-300 flex items-center gap-2.5">
         <CheckCircle class="w-4 h-4 text-emerald-400 dark:text-emerald-600" />{{ toast.message }}
      </div>
   </AdminLayout>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useRoute } from 'vue-router'
import AdminLayout from "@/components/layout/AdminLayout.vue"
import Modal from "@/components/profile/Modal.vue"
import Invariables from './Invariables.vue'
import { useSimmStore } from '@/composables/useSimmStore'
import { Building2, Plus, Trash2, CheckCircle } from 'lucide-vue-next'

defineOptions({ name: 'EntreprisesDetails' })
const route = useRoute()
const store = useSimmStore()

const toast = reactive({ show: false, message: '', timer: 0 })
function showToast(msg: string) { toast.message = msg; toast.show = true; window.clearTimeout(toast.timer); toast.timer = window.setTimeout(() => { toast.show = false }, 2500) }

const entreprise = computed(() => store.getEntreprise(route.params.id as string))

// Immobilier
const modals = reactive({ immobilier: false })
const formImmo = reactive({ libelle: '', immatriculation: '', valeurAcquisition: 0 })
function openImmobilier() { formImmo.libelle = ''; formImmo.immatriculation = ''; formImmo.valeurAcquisition = 0; modals.immobilier = true }
function ajouterImmoDetail() {
   if (!formImmo.libelle.trim() || !entreprise.value) return
   store.addImmobilier({ entrepriseId: entreprise.value.id, libelle: formImmo.libelle, immatriculation: formImmo.immatriculation, valeurAcquisition: formImmo.valeurAcquisition || 0, dateAcquisition: new Date().toISOString().split('T')[0] })
   formImmo.libelle = ''; formImmo.immatriculation = ''; formImmo.valeurAcquisition = 0; showToast('Bien immobilier ajouté'); modals.immobilier = false
}
function retirerImmo(id: string) { store.removeImmobilier(id); showToast('Bien retiré') }

// Helpers
function getDomaines(id: string) { return store.getDomainesByEntreprise(id) }
function getImmobilier(id: string) { return store.getImmobilierByEntreprise(id) }
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 6px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.1); border-radius: 3px; }
.dark .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); }
</style>
