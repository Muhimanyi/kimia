<template>
   <AdminLayout>
      <div class="min-h-screen w-full bg-slate-50 dark:bg-slate-950 flex flex-col font-inter transition-colors duration-500">
         <header class="h-24 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-b border-white dark:border-slate-800 flex items-center justify-between px-8 shrink-0 z-20 shadow-xl relative">
            <div class="absolute inset-0 bg-gradient-to-r from-amani-primary/5 to-transparent pointer-events-none"></div>
            <div class="flex items-center gap-5 relative z-10">
               <div class="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-2xl shadow-indigo-500/20">
                  <Layers class="w-7 h-7 text-white" />
               </div>
               <div>
                  <div class="flex items-center gap-3 mb-1">
                     <router-link to="/Simm/IntelligenceCollecte" class="px-3 py-1 bg-amani-primary/10 text-amani-primary rounded-xl text-[9px] font-black uppercase border border-amani-primary/20 hover:bg-amani-primary/20 transition-all">Collecte</router-link>
                     <span class="text-[9px] text-slate-400 font-black uppercase tracking-[0.2em]">Liste des Domaines</span>
                  </div>
                  <h1 class="text-2xl font-black font-poppins uppercase tracking-tighter leading-none text-amani-primary dark:text-white">
                     Gestion des <span class="text-indigo-500">Domaines</span>
                  </h1>
               </div>
            </div>
            <button @click="openModal()"
               class="px-5 py-2.5 bg-amani-primary text-white rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-amani-primary/90 transition-all flex items-center gap-2 shadow-lg shadow-amani-primary/20">
               <Plus class="w-4 h-4" /> Nouveau domaine
            </button>
         </header>

         <main class="flex-1 overflow-y-auto custom-scrollbar relative">
            <div class="absolute top-0 right-0 w-1/3 h-1/3 bg-indigo-500/5 blur-[120px] rounded-xl pointer-events-none"></div>
            <div class="p-8">
               <div class="max-w-[1600px] mx-auto">
                  <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl overflow-hidden">
                     <div class="overflow-x-auto">
                        <table class="w-full">
                           <thead>
                              <tr class="border-b border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50">
                                 <th class="text-left px-4 py-3 text-[8px] font-black uppercase text-slate-400 tracking-wider">Nom</th>
                                 <th class="text-left px-4 py-3 text-[8px] font-black uppercase text-slate-400 tracking-wider">Code</th>
                                 <th class="text-left px-4 py-3 text-[8px] font-black uppercase text-slate-400 tracking-wider">Entreprises</th>
                                 <th class="text-left px-4 py-3 text-[8px] font-black uppercase text-slate-400 tracking-wider">Produits</th>
                                 <th class="text-left px-4 py-3 text-[8px] font-black uppercase text-slate-400 tracking-wider">Invariables</th>
                                 <th class="text-right px-4 py-3 text-[8px] font-black uppercase text-slate-400 tracking-wider">Actions</th>
                              </tr>
                           </thead>
                           <tbody>
                              <tr v-for="dom in store.domaines.value" :key="dom.id"
                                 class="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                                 <td class="px-4 py-3">
                                    <router-link :to="`/Simm/collecte/domaines/${dom.id}`"
                                       class="text-[11px] font-bold text-amani-primary hover:text-amani-accent transition-colors" v-if="false">{{ dom.nom }}</router-link>
                                    <span class="text-[11px] font-bold text-slate-800 dark:text-white">{{ dom.nom }}</span>
                                 </td>
                                 <td class="px-4 py-3"><span class="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded text-[8px] font-mono font-bold">{{ dom.code }}</span></td>
                                 <td class="px-4 py-3">
                                    <div class="flex flex-wrap gap-1">
                                       <span v-for="e in getEntreprises(dom.id)" :key="e.id"
                                          class="px-1.5 py-0.5 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded text-[7px] font-bold whitespace-nowrap">{{ e.nom }}</span>
                                    </div>
                                 </td>
                                 <td class="px-4 py-3">
                                    <div class="flex flex-wrap gap-1">
                                       <span v-for="p in getProduits(dom.id)" :key="p.id"
                                          class="px-1.5 py-0.5 bg-orange-500/10 text-orange-600 dark:text-orange-400 rounded text-[7px] font-bold whitespace-nowrap">{{ p.nom }}</span>
                                    </div>
                                 </td>
                                 <td class="px-4 py-3">
                                    <div class="flex flex-wrap gap-1">
                                       <span v-for="inv in getInvars(dom.id)" :key="inv.id"
                                          class="px-1.5 py-0.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded text-[7px] font-bold whitespace-nowrap">
                                          {{ inv.nom }}{{ inv.cote !== undefined ? `:${inv.cote}` : inv.coteText ? `:${inv.coteText}` : '' }}
                                       </span>
                                    </div>
                                 </td>
                                 <td class="px-4 py-3 text-right">
                                    <div class="flex items-center justify-end gap-1">
                                       <button @click="openModal(dom)" title="Modifier"
                                          class="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-indigo-500 transition-all"><Edit class="w-3.5 h-3.5" /></button>
                                       <button @click="openLierEntreprise(dom)" title="Lier entreprise"
                                          class="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-emerald-500 transition-all"><Building2 class="w-3.5 h-3.5" /></button>
                                       <button @click="openProduitDansDomaine(dom)" title="Produits"
                                          class="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-orange-500 transition-all"><Box class="w-3.5 h-3.5" /></button>
                                       <button @click="openInvariable(dom)" title="Invariables"
                                          class="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-amber-500 transition-all"><SlidersHorizontal class="w-3.5 h-3.5" /></button>
                                       <button @click="remove(dom.id)" title="Supprimer"
                                          class="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-red-500 transition-all"><Trash2 class="w-3.5 h-3.5" /></button>
                                    </div>
                                 </td>
                              </tr>
                              <tr v-if="!store.domaines.value.length">
                                 <td colspan="6" class="px-4 py-12 text-center">
                                    <Layers class="w-10 h-10 mx-auto text-slate-300 dark:text-slate-600 mb-3" />
                                    <p class="text-[11px] font-bold text-slate-400">Aucun domaine</p>
                                    <p class="text-[8px] text-slate-400 mt-1">Cliquez sur "Nouveau domaine" pour commencer</p>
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

      <!-- Modal CRUD Domaine -->
      <Modal v-if="modals.domaine" :visible="modals.domaine" @close="modals.domaine = false">
         <template #body>
            <div class="no-scrollbar relative w-full max-w-[800px] overflow-y-auto rounded-xl bg-white/95 backdrop-blur-3xl p-6 dark:bg-gray-900/95 lg:p-6 shadow-2xl transition-all duration-300 animate-slide-up ring-1 ring-gray-200 dark:ring-gray-800">
               <div class="flex items-center gap-3 mb-4">
                  <div class="w-10 h-10 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-xl flex items-center justify-center"><Layers class="w-5 h-5 text-indigo-500" /></div>
                  <h3 class="text-[13px] font-black uppercase tracking-wider text-slate-800 dark:text-white">{{ editTarget ? 'Modifier' : 'Nouveau' }} domaine</h3>
               </div>
               <div class="space-y-3">
                  <input v-model="form.nom" type="text" placeholder="Nom du domaine"
                     class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all" />
                  <input v-model="form.code" type="text" placeholder="CODE"
                     class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all" />
                  <textarea v-model="form.description" rows="2" placeholder="Description"
                     class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all resize-none"></textarea>
               </div>
               <div class="flex gap-3 pt-3">
                  <button @click="modals.domaine = false" class="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">Annuler</button>
                  <button @click="save" class="flex-1 py-2.5 bg-amani-primary text-white rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-amani-primary/90 transition-all shadow-lg shadow-amani-primary/20">{{ editTarget ? 'Modifier' : 'Créer' }}</button>
               </div>
            </div>
         </template>
      </Modal>

      <!-- Modal Lier Entreprise -->
      <Modal v-if="modals.lierEntreprise" :visible="modals.lierEntreprise" @close="modals.lierEntreprise = false">
         <template #body>
            <div class="no-scrollbar relative w-full max-w-[800px] overflow-y-auto rounded-xl bg-white/95 backdrop-blur-3xl p-6 dark:bg-gray-900/95 lg:p-6 shadow-2xl transition-all duration-300 animate-slide-up ring-1 ring-gray-200 dark:ring-gray-800">
               <div class="flex items-center gap-3 mb-4">
                  <div class="w-10 h-10 bg-gradient-to-br from-emerald-500/10 to-green-500/10 rounded-xl flex items-center justify-center"><Link2 class="w-5 h-5 text-emerald-500" /></div>
                  <h3 class="text-[13px] font-black uppercase tracking-wider text-slate-800 dark:text-white">Lier une entreprise à <span class="text-emerald-500">{{ lierTarget?.nom }}</span></h3>
               </div>
               <select v-model="lierSelection"
                  class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all">
                  <option value="">Sélectionner une entreprise</option>
                  <option v-for="e in store.entreprises.value" :key="e.id" :value="e.id">{{ e.nom }}</option>
               </select>
               <div class="flex gap-3 pt-3">
                  <button @click="modals.lierEntreprise = false" class="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">Annuler</button>
                  <button @click="lier" class="flex-1 py-2.5 bg-emerald-500 text-white rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-emerald-500/90 transition-all shadow-lg shadow-emerald-500/20">Lier</button>
               </div>
            </div>
         </template>
      </Modal>

      <!-- Modal Produit dans Domaine -->
      <Modal v-if="modals.produitDansDomaine" :visible="modals.produitDansDomaine" @close="modals.produitDansDomaine = false">
         <template #body>
            <div class="no-scrollbar relative w-full max-w-[800px] overflow-y-auto rounded-xl bg-white/95 backdrop-blur-3xl p-6 dark:bg-gray-900/95 lg:p-6 shadow-2xl transition-all duration-300 animate-slide-up ring-1 ring-gray-200 dark:ring-gray-800">
               <div class="flex items-center gap-3 mb-4">
                  <div class="w-10 h-10 bg-gradient-to-br from-orange-500/10 to-rose-500/10 rounded-xl flex items-center justify-center"><Box class="w-5 h-5 text-orange-500" /></div>
                  <h3 class="text-[13px] font-black uppercase tracking-wider text-slate-800 dark:text-white">Produits dans <span class="text-orange-500">{{ prodTarget?.nom }}</span></h3>
               </div>
               <div v-if="currentProduits.length" class="space-y-2 mb-4">
                  <div v-for="p in currentProduits" :key="p.id"
                     class="flex items-center justify-between px-3 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl">
                     <div><p class="text-[10px] font-bold text-slate-800 dark:text-white">{{ p.nom }}</p><p class="text-[8px] text-slate-400">{{ p.type }}</p></div>
                     <button @click="detacher(p.id)" class="p-1 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-red-500 transition-all"><Trash2 class="w-3 h-3" /></button>
                  </div>
               </div>
               <div class="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <input v-model="formProd.nom" type="text" placeholder="Nom du produit"
                     class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all" />
                  <input v-model="formProd.type" type="text" placeholder="Type"
                     class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all" />
                  <button @click="ajouterProduit"
                     class="w-full py-2.5 bg-orange-500 text-white rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-orange-500/90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20"><Plus class="w-3.5 h-3.5" /> Ajouter le produit</button>
               </div>
               <button @click="modals.produitDansDomaine = false" class="mt-3 w-full py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">Fermer</button>
            </div>
         </template>
      </Modal>

      <CollecteInvariableModal :open="modals.invariable" entity-type="domaine" :entity-id="invEntityId"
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
import type { DomaineData } from '@/types/simm'
import { Layers, Building2, Box, Plus, Edit, Trash2, SlidersHorizontal, Link2, CheckCircle } from 'lucide-vue-next'

defineOptions({ name: 'DomainesListe' })
const store = useSimmStore()

const toast = reactive({ show: false, message: '', timer: 0 })
function showToast(msg: string) { toast.message = msg; toast.show = true; window.clearTimeout(toast.timer); toast.timer = window.setTimeout(() => { toast.show = false }, 2500) }

const modals = reactive({ domaine: false, lierEntreprise: false, produitDansDomaine: false, invariable: false })
const editTarget = ref<DomaineData | null>(null)
const form = reactive({ nom: '', code: '', description: '' })

function openModal(dom?: DomaineData) { editTarget.value = dom || null; form.nom = dom?.nom || ''; form.code = dom?.code || ''; form.description = dom?.description || ''; modals.domaine = true }
function save() {
   if (!form.nom.trim()) return
   if (editTarget.value) { store.updateDomaine(editTarget.value.id, { nom: form.nom, code: form.code, description: form.description }); showToast('Domaine modifié') }
   else { store.addDomaine({ nom: form.nom, code: form.code, description: form.description, entrepriseIds: [], produitIds: [] }); showToast('Domaine créé') }
   modals.domaine = false
}
function remove(id: string) {
   const d = store.getDomaine(id)
   if (d) { d.entrepriseIds.slice().forEach((eid: string) => store.detacherDomaineEntreprise(id, eid)); d.produitIds.slice().forEach((pid: string) => { const p = store.getProduit(pid); if (p) store.updateProduit(pid, { domaineId: undefined }) }) }
   store.removeDomaine(id); showToast('Domaine supprimé')
}

const lierTarget = ref<{ id: string; nom: string } | null>(null); const lierSelection = ref('')
function openLierEntreprise(dom: DomaineData) { lierTarget.value = { id: dom.id, nom: dom.nom }; lierSelection.value = ''; modals.lierEntreprise = true }
function lier() { if (!lierSelection.value || !lierTarget.value) return; store.lierDomaineEntreprise(lierTarget.value.id, lierSelection.value); showToast('Entreprise liée'); modals.lierEntreprise = false }

const prodTarget = ref<{ id: string; nom: string } | null>(null); const formProd = reactive({ nom: '', type: '' })
function openProduitDansDomaine(dom: DomaineData) { prodTarget.value = { id: dom.id, nom: dom.nom }; formProd.nom = ''; formProd.type = ''; modals.produitDansDomaine = true }
const currentProduits = computed(() => prodTarget.value ? store.getProduitsByDomaine(prodTarget.value.id) : [])
function ajouterProduit() { if (!formProd.nom.trim() || !prodTarget.value) return; store.addProduit({ nom: formProd.nom, type: formProd.type, domaineId: prodTarget.value.id, entreprises: [] }); formProd.nom = ''; formProd.type = ''; showToast('Produit ajouté') }
function detacher(produitId: string) { store.updateProduit(produitId, { domaineId: undefined }); if (prodTarget.value) { const d = store.getDomaine(prodTarget.value.id); if (d) { d.produitIds = d.produitIds.filter(id => id !== produitId); store.updateDomaine(prodTarget.value.id, { produitIds: d.produitIds }) } } showToast('Produit détaché') }

const invEntityId = ref(''); const invEntityName = ref('')
function openInvariable(dom: DomaineData) { invEntityId.value = dom.id; invEntityName.value = dom.nom; modals.invariable = true }
function getEntreprises(id: string) { const d = store.getDomaine(id); if (!d) return []; return store.entreprises.value.filter(e => d.entrepriseIds.includes(e.id)) }
function getProduits(id: string) { return store.getProduitsByDomaine(id) }
function getInvars(id: string) { return store.getInvariablesByEntite('domaine', id) }
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 6px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.1); border-radius: 3px; }
.dark .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); }
</style>
