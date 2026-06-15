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
                     <span class="text-[9px] text-slate-400 font-black uppercase tracking-[0.2em]">Liste des Entreprises</span>
                  </div>
                  <h1 class="text-2xl font-black font-poppins uppercase tracking-tighter leading-none text-amani-primary dark:text-white">
                     Gestion des <span class="text-amani-accent">Entreprises</span>
                  </h1>
               </div>
            </div>
            <button @click="openModal()"
               class="px-5 py-2.5 bg-amani-primary text-white rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-amani-primary/90 transition-all flex items-center gap-2 shadow-lg shadow-amani-primary/20">
               <Plus class="w-4 h-4" /> Nouvelle entreprise
            </button>
         </header>

         <main class="flex-1 overflow-y-auto custom-scrollbar relative">
            <div class="absolute top-0 right-0 w-1/3 h-1/3 bg-amani-primary/5 blur-[120px] rounded-xl pointer-events-none"></div>
            <div class="p-8">
               <div class="max-w-[1600px] mx-auto">
                  <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl overflow-hidden">
                     <div class="overflow-x-auto">
                        <table class="w-full">
                           <thead>
                              <tr class="border-b border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50">
                                 <th class="text-left px-4 py-3 text-[8px] font-black uppercase text-slate-400 tracking-wider">Nom</th>
                                 <th class="text-left px-4 py-3 text-[8px] font-black uppercase text-slate-400 tracking-wider">Siège</th>
                                 <th class="text-left px-4 py-3 text-[8px] font-black uppercase text-slate-400 tracking-wider">Contacts</th>
                                 <th class="text-left px-4 py-3 text-[8px] font-black uppercase text-slate-400 tracking-wider">Domaines</th>
                                 <th class="text-left px-4 py-3 text-[8px] font-black uppercase text-slate-400 tracking-wider">Immobilier</th>
                                 <th class="text-left px-4 py-3 text-[8px] font-black uppercase text-slate-400 tracking-wider">Invariables</th>
                                 <th class="text-right px-4 py-3 text-[8px] font-black uppercase text-slate-400 tracking-wider">Actions</th>
                              </tr>
                           </thead>
                           <tbody>
                              <tr v-for="ent in store.entreprises.value" :key="ent.id"
                                 class="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                                 <td class="px-4 py-3">
                                    <router-link :to="`/Simm/collecte/entreprise/${ent.id}`"
                                       class="text-[11px] font-bold text-amani-primary hover:text-amani-accent transition-colors">
                                       {{ ent.nom }}
                                    </router-link>
                                 </td>
                                 <td class="px-4 py-3 text-[10px] text-slate-600 dark:text-slate-300">{{ ent.siege }}</td>
                                 <td class="px-4 py-3 text-[10px] text-slate-500">{{ ent.contacts?.join(', ') }}</td>
                                 <td class="px-4 py-3">
                                    <div class="flex flex-wrap gap-1">
                                       <span v-for="d in getDomaines(ent.id)" :key="d.id"
                                          class="px-1.5 py-0.5 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded text-[7px] font-bold whitespace-nowrap">{{ d.nom }}</span>
                                    </div>
                                 </td>
                                 <td class="px-4 py-3">
                                    <div class="flex flex-wrap gap-1">
                                       <span v-for="im in getImmobilier(ent.id)" :key="im.id"
                                          class="px-1.5 py-0.5 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 rounded text-[7px] font-bold whitespace-nowrap">{{ im.libelle }}</span>
                                    </div>
                                 </td>
                                 <td class="px-4 py-3">
                                    <div class="flex flex-wrap gap-1">
                                       <span v-for="inv in getInvars(ent.id)" :key="inv.id"
                                          class="px-1.5 py-0.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded text-[7px] font-bold whitespace-nowrap">
                                          {{ inv.nom }}{{ inv.cote !== undefined ? `:${inv.cote}` : inv.coteText ? `:${inv.coteText}` : '' }}
                                       </span>
                                    </div>
                                 </td>
                                 <td class="px-4 py-3 text-right">
                                    <div class="flex items-center justify-end gap-1">
                                       <button @click="openModal(ent)" title="Modifier"
                                          class="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-amani-primary transition-all">
                                          <Edit class="w-3.5 h-3.5" />
                                       </button>
                                       <button @click="openImmobilier(ent)" title="Immobilier"
                                          class="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-cyan-500 transition-all">
                                          <Building2 class="w-3.5 h-3.5" />
                                       </button>
                                       <button @click="openLierDomaine(ent)" title="Lier domaine"
                                          class="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-indigo-500 transition-all">
                                          <Link2 class="w-3.5 h-3.5" />
                                       </button>
                                       <button @click="openInvariable(ent)" title="Invariables"
                                          class="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-amber-500 transition-all">
                                          <SlidersHorizontal class="w-3.5 h-3.5" />
                                       </button>
                                       <button @click="remove(ent.id)" title="Supprimer"
                                          class="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-red-500 transition-all">
                                          <Trash2 class="w-3.5 h-3.5" />
                                       </button>
                                    </div>
                                 </td>
                              </tr>
                              <tr v-if="!store.entreprises.value.length">
                                 <td colspan="7" class="px-4 py-12 text-center">
                                    <Building2 class="w-10 h-10 mx-auto text-slate-300 dark:text-slate-600 mb-3" />
                                    <p class="text-[11px] font-bold text-slate-400">Aucune entreprise</p>
                                    <p class="text-[8px] text-slate-400 mt-1">Cliquez sur "Nouvelle entreprise" pour commencer</p>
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

      <!-- Modal CRUD Entreprise -->
      <Modal v-if="modals.entreprise" :visible="modals.entreprise" @close="modals.entreprise = false">
         <template #body>
            <div class="no-scrollbar relative w-full max-w-[800px] overflow-y-auto rounded-xl bg-white/95 backdrop-blur-3xl p-6 dark:bg-gray-900/95 lg:p-6 shadow-2xl transition-all duration-300 animate-slide-up ring-1 ring-gray-200 dark:ring-gray-800">
               <div class="flex items-center gap-3 mb-4">
                  <div class="w-10 h-10 bg-gradient-to-br from-amani-primary/10 to-blue-500/10 rounded-xl flex items-center justify-center">
                     <Building2 class="w-5 h-5 text-amani-primary" />
                  </div>
                  <h3 class="text-[13px] font-black uppercase tracking-wider text-slate-800 dark:text-white">
                     {{ editTarget ? 'Modifier' : 'Nouvelle' }} entreprise
                  </h3>
               </div>
               <div class="space-y-3">
                  <input v-model="form.nom" type="text" placeholder="Nom de l'entreprise"
                     class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all" />
                  <input v-model="form.siege" type="text" placeholder="Siège (ville)"
                     class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all" />
                  <input v-model="form.contactsStr" type="text" placeholder="Contacts (email, téléphone)"
                     class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all" />
               </div>
               <div class="flex gap-3 pt-3">
                  <button @click="modals.entreprise = false" class="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">Annuler</button>
                  <button @click="saveEntreprise" class="flex-1 py-2.5 bg-amani-primary text-white rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-amani-primary/90 transition-all shadow-lg shadow-amani-primary/20">
                     {{ editTarget ? 'Modifier' : 'Créer' }}
                  </button>
               </div>
            </div>
         </template>
      </Modal>

      <!-- Modal Immobilier -->
      <Modal v-if="modals.immobilier" :visible="modals.immobilier" @close="modals.immobilier = false">
         <template #body>
            <div class="no-scrollbar relative w-full max-w-[800px] overflow-y-auto rounded-xl bg-white/95 backdrop-blur-3xl p-6 dark:bg-gray-900/95 lg:p-6 shadow-2xl transition-all duration-300 animate-slide-up ring-1 ring-gray-200 dark:ring-gray-800">
               <div class="flex items-center gap-3 mb-4">
                  <div class="w-10 h-10 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-xl flex items-center justify-center">
                     <Building2 class="w-5 h-5 text-cyan-500" />
                  </div>
                  <h3 class="text-[13px] font-black uppercase tracking-wider text-slate-800 dark:text-white">
                     Immobilier de <span class="text-amani-primary">{{ immoTarget?.nom }}</span>
                  </h3>
               </div>
               <div v-if="currentImmo.length" class="space-y-2 mb-4">
                  <div v-for="immo in currentImmo" :key="immo.id"
                     class="flex items-center justify-between px-3 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl">
                     <div>
                        <p class="text-[10px] font-bold text-slate-800 dark:text-white">{{ immo.libelle }}</p>
                        <p class="text-[8px] text-slate-400">{{ immo.immatriculation }} &middot; {{ immo.valeurAcquisition?.toLocaleString() }} XAF</p>
                     </div>
                     <button @click="retirerImmo(immo.id)" class="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-red-500 transition-all">
                        <Trash2 class="w-3.5 h-3.5" />
                     </button>
                  </div>
               </div>
               <div class="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <input v-model="formImmo.libelle" type="text" placeholder="Libellé du bien"
                     class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all" />
                  <input v-model="formImmo.immatriculation" type="text" placeholder="Immatriculation"
                     class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all" />
                  <input v-model.number="formImmo.valeurAcquisition" type="number" placeholder="Valeur d'acquisition (XAF)"
                     class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all" />
                  <button @click="ajouterImmo"
                     class="w-full py-2.5 bg-cyan-500 text-white rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-cyan-500/90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20">
                     <Plus class="w-3.5 h-3.5" /> Ajouter
                  </button>
               </div>
               <button @click="modals.immobilier = false" class="mt-3 w-full py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">Fermer</button>
            </div>
         </template>
      </Modal>

      <!-- Modal Lier Domaine -->
      <Modal v-if="modals.lierDomaine" :visible="modals.lierDomaine" @close="modals.lierDomaine = false">
         <template #body>
            <div class="no-scrollbar relative w-full max-w-[800px] overflow-y-auto rounded-xl bg-white/95 backdrop-blur-3xl p-6 dark:bg-gray-900/95 lg:p-6 shadow-2xl transition-all duration-300 animate-slide-up ring-1 ring-gray-200 dark:ring-gray-800">
               <div class="flex items-center gap-3 mb-4">
                  <div class="w-10 h-10 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-xl flex items-center justify-center">
                     <Link2 class="w-5 h-5 text-indigo-500" />
                  </div>
                  <h3 class="text-[13px] font-black uppercase tracking-wider text-slate-800 dark:text-white">
                     Lier un domaine à <span class="text-amani-primary">{{ lierTarget?.nom }}</span>
                  </h3>
               </div>
               <select v-model="lierSelection"
                  class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all">
                  <option value="">Sélectionner un domaine</option>
                  <option v-for="d in store.domaines.value" :key="d.id" :value="d.id">{{ d.nom }} ({{ d.code }})</option>
               </select>
               <div class="flex gap-3 pt-3">
                  <button @click="modals.lierDomaine = false" class="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">Annuler</button>
                  <button @click="lierDomaine" class="flex-1 py-2.5 bg-indigo-500 text-white rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-indigo-500/90 transition-all shadow-lg shadow-indigo-500/20">Lier</button>
               </div>
            </div>
         </template>
      </Modal>

      <CollecteInvariableModal :open="modals.invariable" entity-type="entreprise" :entity-id="invEntityId"
         :entity-name="invEntityName" @close="modals.invariable = false" @toast="showToast" />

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
import type { EntrepriseData } from '@/types/simm'
import { Building2, Plus, Edit, Trash2, SlidersHorizontal, Link2, CheckCircle } from 'lucide-vue-next'

defineOptions({ name: 'EntreprisesListe' })
const store = useSimmStore()

const toast = reactive({ show: false, message: '', timer: 0 })
function showToast(msg: string) { toast.message = msg; toast.show = true; window.clearTimeout(toast.timer); toast.timer = window.setTimeout(() => { toast.show = false }, 2500) }

// CRUD
const modals = reactive({ entreprise: false, immobilier: false, lierDomaine: false, invariable: false })
const editTarget = ref<EntrepriseData | null>(null)
const form = reactive({ nom: '', siege: '', contactsStr: '' })

function openModal(ent?: EntrepriseData) {
   editTarget.value = ent || null
   form.nom = ent?.nom || ''; form.siege = ent?.siege || ''
   form.contactsStr = (ent?.contacts || []).join(', ')
   modals.entreprise = true
}

function saveEntreprise() {
   if (!form.nom.trim()) return
   const contacts = form.contactsStr.split(',').map(s => s.trim()).filter(Boolean)
   if (editTarget.value) { store.updateEntreprise(editTarget.value.id, { nom: form.nom, siege: form.siege, contacts }); showToast('Entreprise modifiée') }
   else { store.addEntreprise({ nom: form.nom, siege: form.siege, contacts, domaineIds: [] }); showToast('Entreprise créée') }
   modals.entreprise = false
}

function remove(id: string) {
   store.removeEntreprise(id)
   store.domaines.value.forEach(d => { if (d.entrepriseIds.includes(id)) store.detacherDomaineEntreprise(d.id, id) })
   showToast('Entreprise supprimée')
}

// Immobilier
const immoTarget = ref<{ id: string; nom: string } | null>(null)
const formImmo = reactive({ libelle: '', immatriculation: '', valeurAcquisition: 0 })
function openImmobilier(ent: EntrepriseData) { immoTarget.value = { id: ent.id, nom: ent.nom }; formImmo.libelle = ''; formImmo.immatriculation = ''; formImmo.valeurAcquisition = 0; modals.immobilier = true }
const currentImmo = computed(() => immoTarget.value ? store.getImmobilierByEntreprise(immoTarget.value.id) : [])
function ajouterImmo() {
   if (!formImmo.libelle.trim() || !immoTarget.value) return
   store.addImmobilier({ entrepriseId: immoTarget.value.id, libelle: formImmo.libelle, immatriculation: formImmo.immatriculation, valeurAcquisition: formImmo.valeurAcquisition || 0, dateAcquisition: new Date().toISOString().split('T')[0] })
   formImmo.libelle = ''; formImmo.immatriculation = ''; formImmo.valeurAcquisition = 0; showToast('Bien immobilier ajouté')
}
function retirerImmo(id: string) { store.removeImmobilier(id); showToast('Bien retiré') }

// Lier domaine
const lierTarget = ref<{ id: string; nom: string } | null>(null)
const lierSelection = ref('')
function openLierDomaine(ent: EntrepriseData) { lierTarget.value = { id: ent.id, nom: ent.nom }; lierSelection.value = ''; modals.lierDomaine = true }
function lierDomaine() { if (!lierSelection.value || !lierTarget.value) return; store.lierDomaineEntreprise(lierSelection.value, lierTarget.value.id); showToast('Domaine lié'); modals.lierDomaine = false }

// Invariable
const invEntityId = ref(''); const invEntityName = ref('')
function openInvariable(ent: EntrepriseData) { invEntityId.value = ent.id; invEntityName.value = ent.nom; modals.invariable = true }

// Helpers
function getDomaines(id: string) { return store.getDomainesByEntreprise(id) }
function getImmobilier(id: string) { return store.getImmobilierByEntreprise(id) }
function getInvars(id: string) { return store.getInvariablesByEntite('entreprise', id) }
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 6px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.1); border-radius: 3px; }
.dark .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); }
</style>
