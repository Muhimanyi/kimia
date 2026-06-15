<template>
   <div class="space-y-6">
      <div class="flex items-center justify-between">
         <span class="text-[11px] font-black uppercase text-slate-500 dark:text-slate-400 tracking-wider">
            {{ store.domaines.value.length }} domaine(s)
         </span>
         <button @click="openModal()"
            class="px-4 py-2 bg-amani-primary text-white rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-amani-primary/90 transition-all duration-200 flex items-center gap-2 shadow-lg shadow-amani-primary/20">
            <Plus class="w-3.5 h-3.5" />
            Créer un domaine
         </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
         <div v-for="dom in store.domaines.value" :key="dom.id"
            class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl p-4 group hover:scale-[1.01] transition-all duration-200">
            <div class="flex items-start justify-between">
               <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 flex items-center justify-center">
                     <Layers class="w-5 h-5 text-indigo-500" />
                  </div>
                  <div>
                     <h3 class="text-[11px] font-black text-slate-800 dark:text-white uppercase tracking-wider">{{ dom.nom }}</h3>
                     <p class="text-[8px] text-slate-400 font-bold mt-0.5">{{ dom.code }}</p>
                  </div>
               </div>
               <div class="flex items-center gap-1">
                  <button @click="openModal(dom)"
                     class="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-indigo-500 transition-all">
                     <Edit class="w-3.5 h-3.5" />
                  </button>
                  <button @click="remove(dom.id)"
                     class="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-red-500 transition-all">
                     <Trash2 class="w-3.5 h-3.5" />
                  </button>
               </div>
            </div>

            <div class="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-1.5">
               <button @click="openLierEntreprise(dom)"
                  class="px-2.5 py-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-lg text-[7px] font-black uppercase tracking-wider hover:bg-emerald-500/20 transition-all flex items-center gap-1">
                  <Building2 class="w-2.5 h-2.5" /> Lier entreprise
               </button>
               <button @click="openProduitDansDomaine(dom)"
                  class="px-2.5 py-1 bg-orange-500/10 text-orange-600 dark:text-orange-400 rounded-lg text-[7px] font-black uppercase tracking-wider hover:bg-orange-500/20 transition-all flex items-center gap-1">
                  <Box class="w-2.5 h-2.5" /> Produit
               </button>
               <button @click="openInvariable(dom)"
                  class="px-2.5 py-1 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-lg text-[7px] font-black uppercase tracking-wider hover:bg-amber-500/20 transition-all flex items-center gap-1">
                  <SlidersHorizontal class="w-2.5 h-2.5" /> Invariables
               </button>
            </div>

            <div v-if="getEntreprises(dom.id).length" class="mt-2 flex flex-wrap gap-1">
               <span v-for="e in getEntreprises(dom.id)" :key="e.id"
                  class="px-2 py-0.5 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded text-[7px] font-bold">{{ e.nom }}</span>
            </div>
            <div v-if="getProduits(dom.id).length" class="mt-1 flex flex-wrap gap-1">
               <span v-for="p in getProduits(dom.id)" :key="p.id"
                  class="px-2 py-0.5 bg-orange-500/10 text-orange-600 dark:text-orange-400 rounded text-[7px] font-bold">{{ p.nom }}</span>
            </div>
            <div v-if="getInvars(dom.id).length" class="mt-1 space-y-0.5">
               <span v-for="inv in getInvars(dom.id)" :key="inv.id"
                  class="inline-block mr-1 px-2 py-0.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded text-[7px] font-bold">
                  {{ inv.nom }}{{ inv.cote !== undefined ? `: ${inv.cote}` : inv.coteText ? `: ${inv.coteText}` : '' }}
               </span>
            </div>
         </div>
      </div>

      <!-- Modal CRUD Domaine -->
      <Modal v-if="modals.domaine" :visible="modals.domaine" @close="modals.domaine = false">
         <template #body>
            <div class="no-scrollbar relative w-full max-w-[800px] overflow-y-auto rounded-xl bg-white/95 backdrop-blur-3xl p-6 dark:bg-gray-900/95 lg:p-6 shadow-2xl transition-all duration-300 animate-slide-up ring-1 ring-gray-200 dark:ring-gray-800">
               <div class="flex items-center gap-3">
                  <div class="w-10 h-10 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-xl flex items-center justify-center">
                     <Layers class="w-5 h-5 text-indigo-500" />
                  </div>
                  <h3 class="text-[13px] font-black uppercase tracking-wider text-slate-800 dark:text-white">
                     {{ editTarget ? 'Modifier' : 'Créer' }} un domaine
                  </h3>
               </div>
               <div class="space-y-3">
                  <div>
                     <label class="text-[8px] font-black uppercase text-slate-400 tracking-wider block mb-1">Nom</label>
                     <input v-model="form.nom" type="text" placeholder="Nom du domaine"
                        class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all" />
                  </div>
                  <div>
                     <label class="text-[8px] font-black uppercase text-slate-400 tracking-wider block mb-1">Code</label>
                     <input v-model="form.code" type="text" placeholder="CODE"
                        class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all" />
                  </div>
                  <div>
                     <label class="text-[8px] font-black uppercase text-slate-400 tracking-wider block mb-1">Description</label>
                     <textarea v-model="form.description" rows="2" placeholder="Description du domaine"
                        class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all resize-none"></textarea>
                  </div>
               </div>
               <div class="flex gap-3 pt-2">
                  <button @click="modals.domaine = false"
                     class="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">Annuler</button>
                  <button @click="save"
                     class="flex-1 py-2.5 bg-amani-primary text-white rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-amani-primary/90 transition-all shadow-lg shadow-amani-primary/20">
                     {{ editTarget ? 'Modifier' : 'Créer' }}
                  </button>
               </div>
            </div>
         </template>
      </Modal>

      <!-- Modal Lier Entreprise -->
      <Modal v-if="modals.lierEntreprise" :visible="modals.lierEntreprise" @close="modals.lierEntreprise = false">
         <template #body>
            <div class="no-scrollbar relative w-full max-w-[800px] overflow-y-auto rounded-xl bg-white/95 backdrop-blur-3xl p-6 dark:bg-gray-900/95 lg:p-6 shadow-2xl transition-all duration-300 animate-slide-up ring-1 ring-gray-200 dark:ring-gray-800">
               <div class="flex items-center gap-3">
                  <div class="w-10 h-10 bg-gradient-to-br from-emerald-500/10 to-green-500/10 rounded-xl flex items-center justify-center">
                     <Link2 class="w-5 h-5 text-emerald-500" />
                  </div>
                  <h3 class="text-[13px] font-black uppercase tracking-wider text-slate-800 dark:text-white">
                     Lier une entreprise à <span class="text-emerald-500">{{ lierTarget?.nom }}</span>
                  </h3>
               </div>
               <select v-model="lierSelection"
                  class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all">
                  <option value="">Sélectionner une entreprise</option>
                  <option v-for="e in store.entreprises.value" :key="e.id" :value="e.id">{{ e.nom }}</option>
               </select>
               <div class="flex gap-3 pt-2">
                  <button @click="modals.lierEntreprise = false"
                     class="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">Annuler</button>
                  <button @click="lier"
                     class="flex-1 py-2.5 bg-emerald-500 text-white rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-emerald-500/90 transition-all shadow-lg shadow-emerald-500/20">Lier</button>
               </div>
            </div>
         </template>
      </Modal>

      <!-- Modal Produit dans Domaine -->
      <Modal v-if="modals.produitDansDomaine" :visible="modals.produitDansDomaine" @close="modals.produitDansDomaine = false">
         <template #body>
            <div class="no-scrollbar relative w-full max-w-[800px] overflow-y-auto rounded-xl bg-white/95 backdrop-blur-3xl p-6 dark:bg-gray-900/95 lg:p-6 shadow-2xl transition-all duration-300 animate-slide-up ring-1 ring-gray-200 dark:ring-gray-800">
               <div class="flex items-center gap-3">
                  <div class="w-10 h-10 bg-gradient-to-br from-orange-500/10 to-rose-500/10 rounded-xl flex items-center justify-center">
                     <Box class="w-5 h-5 text-orange-500" />
                  </div>
                  <h3 class="text-[13px] font-black uppercase tracking-wider text-slate-800 dark:text-white">
                     Produits dans <span class="text-orange-500">{{ prodTarget?.nom }}</span>
                  </h3>
               </div>
               <div v-if="currentProduits.length" class="space-y-2">
                  <label class="text-[8px] font-black uppercase text-slate-400 tracking-wider block mb-1">Produits liés</label>
                  <div v-for="p in currentProduits" :key="p.id"
                     class="flex items-center justify-between px-3 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl">
                     <div>
                        <p class="text-[10px] font-bold text-slate-800 dark:text-white">{{ p.nom }}</p>
                        <p class="text-[8px] text-slate-400">{{ p.type }}</p>
                     </div>
                     <button @click="detacher(p.id)"
                        class="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-red-500 transition-all">
                        <Trash2 class="w-3 h-3" />
                     </button>
                  </div>
               </div>
               <div class="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <label class="text-[8px] font-black uppercase text-slate-400 tracking-wider block mb-1">Nouveau produit</label>
                  <input v-model="formProd.nom" type="text" placeholder="Nom du produit"
                     class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all" />
                  <input v-model="formProd.type" type="text" placeholder="Type"
                     class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all" />
                  <button @click="ajouterProduit"
                     class="w-full py-2.5 bg-orange-500 text-white rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-orange-500/90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20">
                     <Plus class="w-3.5 h-3.5" /> Ajouter le produit
                  </button>
               </div>
               <button @click="modals.produitDansDomaine = false"
                  class="mt-3 w-full py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">Fermer</button>
            </div>
         </template>
      </Modal>

      <!-- Invariable Modal -->
      <CollecteInvariableModal :open="modals.invariable" :entity-type="'domaine'" :entity-id="invEntityId"
         :entity-name="invEntityName" @close="modals.invariable = false" @toast="(m:string) => emit('toast', m)" />
   </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import Modal from "@/components/profile/Modal.vue"
import CollecteInvariableModal from './CollecteInvariableModal.vue'
import { useSimmStore } from '@/composables/useSimmStore'
import type { DomaineData } from '@/types/simm'
import { Layers, Building2, Box, Plus, Edit, Trash2, SlidersHorizontal, Link2 } from 'lucide-vue-next'

defineOptions({ name: 'CollecteDomaines' })
const emit = defineEmits<{ toast: [message: string] }>()
const store = useSimmStore()

// CRUD
const modals = reactive({ domaine: false, lierEntreprise: false, produitDansDomaine: false, invariable: false })
const editTarget = ref<DomaineData | null>(null)
const form = reactive({ nom: '', code: '', description: '' })

function openModal(dom?: DomaineData) {
   editTarget.value = dom || null
   form.nom = dom?.nom || ''; form.code = dom?.code || ''; form.description = dom?.description || ''
   modals.domaine = true
}

function save() {
   if (!form.nom.trim()) return
   if (editTarget.value) {
      store.updateDomaine(editTarget.value.id, { nom: form.nom, code: form.code, description: form.description })
      emit('toast', 'Domaine modifié')
   } else {
      store.addDomaine({ nom: form.nom, code: form.code, description: form.description, entrepriseIds: [], produitIds: [] })
      emit('toast', 'Domaine créé')
   }
   modals.domaine = false
}

function remove(id: string) {
   const d = store.getDomaine(id)
   if (d) {
      d.entrepriseIds.slice().forEach((eid: string) => store.detacherDomaineEntreprise(id, eid))
      d.produitIds.slice().forEach((pid: string) => {
         const p = store.getProduit(pid)
         if (p) store.updateProduit(pid, { domaineId: undefined })
      })
   }
   store.removeDomaine(id)
   emit('toast', 'Domaine supprimé')
}

// Lier entreprise
const lierTarget = ref<{ id: string; nom: string } | null>(null)
const lierSelection = ref('')

function openLierEntreprise(dom: DomaineData) {
   lierTarget.value = { id: dom.id, nom: dom.nom }; lierSelection.value = ''; modals.lierEntreprise = true
}

function lier() {
   if (!lierSelection.value || !lierTarget.value) return
   store.lierDomaineEntreprise(lierTarget.value.id, lierSelection.value)
   emit('toast', 'Entreprise liée au domaine'); modals.lierEntreprise = false
}

// Produit dans domaine
const prodTarget = ref<{ id: string; nom: string } | null>(null)
const formProd = reactive({ nom: '', type: '' })

function openProduitDansDomaine(dom: DomaineData) {
   prodTarget.value = { id: dom.id, nom: dom.nom }
   formProd.nom = ''; formProd.type = ''; modals.produitDansDomaine = true
}

const currentProduits = computed(() =>
   prodTarget.value ? store.getProduitsByDomaine(prodTarget.value.id) : []
)

function ajouterProduit() {
   if (!formProd.nom.trim() || !prodTarget.value) return
   store.addProduit({ nom: formProd.nom, type: formProd.type, domaineId: prodTarget.value.id, entreprises: [] })
   formProd.nom = ''; formProd.type = ''; emit('toast', 'Produit ajouté au domaine')
}

function detacher(produitId: string) {
   store.updateProduit(produitId, { domaineId: undefined })
   if (prodTarget.value) {
      const d = store.getDomaine(prodTarget.value.id)
      if (d) {
         d.produitIds = d.produitIds.filter(id => id !== produitId)
         store.updateDomaine(prodTarget.value.id, { produitIds: d.produitIds })
      }
   }
   emit('toast', 'Produit détaché du domaine')
}

// Invariable
const invEntityId = ref('')
const invEntityName = ref('')

function openInvariable(dom: DomaineData) {
   invEntityId.value = dom.id; invEntityName.value = dom.nom; modals.invariable = true
}

// Helpers
function getEntreprises(id: string) {
   const d = store.getDomaine(id); if (!d) return []
   return store.entreprises.value.filter(e => d.entrepriseIds.includes(e.id))
}
function getProduits(id: string) { return store.getProduitsByDomaine(id) }
function getInvars(id: string) { return store.getInvariablesByEntite('domaine', id) }
</script>
