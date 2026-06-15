<template>
   <AdminLayout>
      <div class="min-h-screen w-full bg-slate-50 dark:bg-slate-950 flex flex-col font-inter transition-colors duration-500">
         <header class="h-24 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-b border-white dark:border-slate-800 flex items-center justify-between px-8 shrink-0 z-20 shadow-xl relative">
            <div class="absolute inset-0 bg-gradient-to-r from-amani-primary/5 to-transparent pointer-events-none"></div>
            <div class="flex items-center gap-5 relative z-10">
               <div class="w-14 h-14 bg-gradient-to-br from-orange-500 to-rose-600 rounded-xl flex items-center justify-center shadow-2xl shadow-orange-500/20">
                  <Box class="w-7 h-7 text-white" />
               </div>
               <div>
                  <div class="flex items-center gap-3 mb-1">
                     <router-link to="/Simm/IntelligenceCollecte" class="px-3 py-1 bg-amani-primary/10 text-amani-primary rounded-xl text-[9px] font-black uppercase border border-amani-primary/20 hover:bg-amani-primary/20 transition-all">Collecte</router-link>
                     <span class="text-[9px] text-slate-400 font-black uppercase tracking-[0.2em]">Liste des Produits</span>
                  </div>
                  <h1 class="text-2xl font-black font-poppins uppercase tracking-tighter leading-none text-amani-primary dark:text-white">
                     Gestion des <span class="text-orange-500">Produits</span>
                  </h1>
               </div>
            </div>
            <button @click="openModal()"
               class="px-5 py-2.5 bg-amani-primary text-white rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-amani-primary/90 transition-all flex items-center gap-2 shadow-lg shadow-amani-primary/20">
               <Plus class="w-4 h-4" /> Nouveau produit
            </button>
         </header>

         <main class="flex-1 overflow-y-auto custom-scrollbar relative">
            <div class="absolute top-0 right-0 w-1/3 h-1/3 bg-orange-500/5 blur-[120px] rounded-xl pointer-events-none"></div>
            <div class="p-8">
               <div class="max-w-[1600px] mx-auto">
                  <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl overflow-hidden">
                     <div class="overflow-x-auto">
                        <table class="w-full">
                           <thead>
                              <tr class="border-b border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50">
                                 <th class="text-left px-4 py-3 text-[8px] font-black uppercase text-slate-400 tracking-wider">Nom</th>
                                 <th class="text-left px-4 py-3 text-[8px] font-black uppercase text-slate-400 tracking-wider">Type</th>
                                 <th class="text-left px-4 py-3 text-[8px] font-black uppercase text-slate-400 tracking-wider">Domaine</th>
                                 <th class="text-left px-4 py-3 text-[8px] font-black uppercase text-slate-400 tracking-wider">Invariables</th>
                                 <th class="text-right px-4 py-3 text-[8px] font-black uppercase text-slate-400 tracking-wider">Actions</th>
                              </tr>
                           </thead>
                           <tbody>
                              <tr v-for="prod in store.produits.value" :key="prod.id"
                                 class="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                                 <td class="px-4 py-3">
                                    <router-link :to="`/Simm/collecte/produits/${prod.id}`"
                                       class="text-[11px] font-bold text-amani-primary hover:text-amani-accent transition-colors" v-if="false">{{ prod.nom }}</router-link>
                                    <span class="text-[11px] font-bold text-slate-800 dark:text-white">{{ prod.nom }}</span>
                                 </td>
                                 <td class="px-4 py-3"><span class="text-[10px] text-slate-600 dark:text-slate-300">{{ prod.type }}</span></td>
                                 <td class="px-4 py-3">
                                    <span v-if="prod.domaineId" class="px-2 py-0.5 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded text-[7px] font-bold">{{ getDomaineName(prod.domaineId) }}</span>
                                    <span v-else class="text-[10px] text-slate-400">—</span>
                                 </td>
                                 <td class="px-4 py-3">
                                    <div class="flex flex-wrap gap-1">
                                       <span v-for="inv in getInvars(prod.id)" :key="inv.id"
                                          class="px-1.5 py-0.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded text-[7px] font-bold whitespace-nowrap">
                                          {{ inv.nom }}{{ inv.cote !== undefined ? `:${inv.cote}` : inv.coteText ? `:${inv.coteText}` : '' }}
                                       </span>
                                    </div>
                                 </td>
                                 <td class="px-4 py-3 text-right">
                                    <div class="flex items-center justify-end gap-1">
                                       <button @click="openModal(prod)" title="Modifier"
                                          class="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-orange-500 transition-all"><Edit class="w-3.5 h-3.5" /></button>
                                       <button @click="openLierDomaine(prod)" title="Lier domaine"
                                          class="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-indigo-500 transition-all"><Link2 class="w-3.5 h-3.5" /></button>
                                       <button @click="openInvariable(prod)" title="Invariables"
                                          class="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-amber-500 transition-all"><SlidersHorizontal class="w-3.5 h-3.5" /></button>
                                       <button @click="remove(prod.id)" title="Supprimer"
                                          class="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-red-500 transition-all"><Trash2 class="w-3.5 h-3.5" /></button>
                                    </div>
                                 </td>
                              </tr>
                              <tr v-if="!store.produits.value.length">
                                 <td colspan="5" class="px-4 py-12 text-center">
                                    <Box class="w-10 h-10 mx-auto text-slate-300 dark:text-slate-600 mb-3" />
                                    <p class="text-[11px] font-bold text-slate-400">Aucun produit</p>
                                    <p class="text-[8px] text-slate-400 mt-1">Cliquez sur "Nouveau produit" pour commencer</p>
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

      <!-- Modal CRUD Produit -->
      <Modal v-if="modals.produit" :visible="modals.produit" @close="modals.produit = false">
         <template #body>
            <div class="no-scrollbar relative w-full max-w-[800px] overflow-y-auto rounded-xl bg-white/95 backdrop-blur-3xl p-6 dark:bg-gray-900/95 lg:p-6 shadow-2xl transition-all duration-300 animate-slide-up ring-1 ring-gray-200 dark:ring-gray-800">
               <div class="flex items-center gap-3 mb-4">
                  <div class="w-10 h-10 bg-gradient-to-br from-orange-500/10 to-rose-500/10 rounded-xl flex items-center justify-center"><Box class="w-5 h-5 text-orange-500" /></div>
                  <h3 class="text-[13px] font-black uppercase tracking-wider text-slate-800 dark:text-white">{{ editTarget ? 'Modifier' : 'Nouveau' }} produit</h3>
               </div>
               <div class="space-y-3">
                  <input v-model="form.nom" type="text" placeholder="Nom du produit"
                     class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all" />
                  <input v-model="form.type" type="text" placeholder="Type (Produit Finis, Service...)"
                     class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all" />
                  <div v-if="store.domaines.value.length">
                     <select v-model="form.domaineId"
                        class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all">
                        <option value="">Sélectionner un domaine</option>
                        <option v-for="d in store.domaines.value" :key="d.id" :value="d.id">{{ d.nom }}</option>
                     </select>
                  </div>
               </div>
               <div class="flex gap-3 pt-3">
                  <button @click="modals.produit = false" class="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">Annuler</button>
                  <button @click="save" class="flex-1 py-2.5 bg-amani-primary text-white rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-amani-primary/90 transition-all shadow-lg shadow-amani-primary/20">{{ editTarget ? 'Modifier' : 'Créer' }}</button>
               </div>
            </div>
         </template>
      </Modal>

      <!-- Modal Lier Domaine -->
      <Modal v-if="modals.lierDomaine" :visible="modals.lierDomaine" @close="modals.lierDomaine = false">
         <template #body>
            <div class="no-scrollbar relative w-full max-w-[800px] overflow-y-auto rounded-xl bg-white/95 backdrop-blur-3xl p-6 dark:bg-gray-900/95 lg:p-6 shadow-2xl transition-all duration-300 animate-slide-up ring-1 ring-gray-200 dark:ring-gray-800">
               <div class="flex items-center gap-3 mb-4">
                  <div class="w-10 h-10 bg-gradient-to-br from-orange-500/10 to-rose-500/10 rounded-xl flex items-center justify-center"><Link2 class="w-5 h-5 text-orange-500" /></div>
                  <h3 class="text-[13px] font-black uppercase tracking-wider text-slate-800 dark:text-white">Lier un domaine à <span class="text-orange-500">{{ lierTarget?.nom }}</span></h3>
               </div>
               <select v-model="lierSelection"
                  class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all">
                  <option value="">Sélectionner un domaine</option>
                  <option v-for="d in store.domaines.value" :key="d.id" :value="d.id">{{ d.nom }}</option>
               </select>
               <div class="flex gap-3 pt-3">
                  <button @click="modals.lierDomaine = false" class="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">Annuler</button>
                  <button @click="lier" class="flex-1 py-2.5 bg-orange-500 text-white rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-orange-500/90 transition-all shadow-lg shadow-orange-500/20">Lier</button>
               </div>
            </div>
         </template>
      </Modal>

      <CollecteInvariableModal :open="modals.invariable" entity-type="produit" :entity-id="invEntityId"
         :entity-name="invEntityName" @close="modals.invariable = false" @toast="showToast" />

      <div v-if="toast.show"
         class="fixed bottom-6 right-6 px-5 py-3 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-[10px] font-black uppercase tracking-wider shadow-2xl z-50 animate-in fade-in slide-in-from-bottom-4 duration-300 flex items-center gap-2.5">
         <CheckCircle class="w-4 h-4 text-emerald-400 dark:text-emerald-600" />{{ toast.message }}
      </div>
   </AdminLayout>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import AdminLayout from "@/components/layout/AdminLayout.vue"
import Modal from "@/components/profile/Modal.vue"
import CollecteInvariableModal from './CollecteInvariableModal.vue'
import { useSimmStore } from '@/composables/useSimmStore'
import type { ProduitData } from '@/types/simm'
import { Box, Plus, Edit, Trash2, SlidersHorizontal, Link2, CheckCircle } from 'lucide-vue-next'

defineOptions({ name: 'ProduitsListe' })
const store = useSimmStore()

const toast = reactive({ show: false, message: '', timer: 0 })
function showToast(msg: string) { toast.message = msg; toast.show = true; window.clearTimeout(toast.timer); toast.timer = window.setTimeout(() => { toast.show = false }, 2500) }

const modals = reactive({ produit: false, lierDomaine: false, invariable: false })
const editTarget = ref<ProduitData | null>(null)
const form = reactive({ nom: '', type: '', domaineId: '' })

function openModal(prod?: ProduitData) { editTarget.value = prod || null; form.nom = prod?.nom || ''; form.type = prod?.type || ''; form.domaineId = prod?.domaineId || ''; modals.produit = true }
function save() {
   if (!form.nom.trim()) return
   const data = { nom: form.nom, type: form.type, domaineId: form.domaineId || undefined, entreprises: editTarget.value?.entreprises || [] }
   if (editTarget.value) { store.updateProduit(editTarget.value.id, data); showToast('Produit modifié') }
   else { store.addProduit(data); showToast('Produit créé') }
   modals.produit = false
}
function remove(id: string) { store.removeProduit(id); showToast('Produit supprimé') }

const lierTarget = ref<{ id: string; nom: string } | null>(null); const lierSelection = ref('')
function openLierDomaine(prod: ProduitData) { lierTarget.value = { id: prod.id, nom: prod.nom }; lierSelection.value = ''; modals.lierDomaine = true }
function lier() { if (!lierSelection.value || !lierTarget.value) return; store.lierProduitDomaine(lierTarget.value.id, lierSelection.value); showToast('Produit lié au domaine'); modals.lierDomaine = false }

const invEntityId = ref(''); const invEntityName = ref('')
function openInvariable(prod: ProduitData) { invEntityId.value = prod.id; invEntityName.value = prod.nom; modals.invariable = true }

function getDomaineName(id: string) { return store.getDomaine(id)?.nom || id }
function getInvars(id: string) { return store.getInvariablesByEntite('produit', id) }
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 6px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.1); border-radius: 3px; }
.dark .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); }
</style>
