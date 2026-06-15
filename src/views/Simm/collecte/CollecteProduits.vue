<template>
   <div class="space-y-6">
      <div class="flex items-center justify-between">
         <span class="text-[11px] font-black uppercase text-slate-500 dark:text-slate-400 tracking-wider">
            {{ store.produits.value.length }} produit(s)
         </span>
         <button @click="openModal()"
            class="px-4 py-2 bg-amani-primary text-white rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-amani-primary/90 transition-all duration-200 flex items-center gap-2 shadow-lg shadow-amani-primary/20">
            <Plus class="w-3.5 h-3.5" />
            Créer un produit
         </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
         <div v-for="prod in store.produits.value" :key="prod.id"
            class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl p-4 group hover:scale-[1.01] transition-all duration-200">
            <div class="flex items-start justify-between">
               <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500/10 to-rose-500/10 flex items-center justify-center">
                     <Box class="w-5 h-5 text-orange-500" />
                  </div>
                  <div>
                     <h3 class="text-[11px] font-black text-slate-800 dark:text-white uppercase tracking-wider">{{ prod.nom }}</h3>
                     <p class="text-[8px] text-slate-400 font-bold mt-0.5">{{ prod.type }}</p>
                  </div>
               </div>
               <div class="flex items-center gap-1">
                  <button @click="openModal(prod)"
                     class="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-orange-500 transition-all">
                     <Edit class="w-3.5 h-3.5" />
                  </button>
                  <button @click="remove(prod.id)"
                     class="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-red-500 transition-all">
                     <Trash2 class="w-3.5 h-3.5" />
                  </button>
               </div>
            </div>

            <div class="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-1.5">
               <button @click="openLierDomaine(prod)"
                  class="px-2.5 py-1 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-lg text-[7px] font-black uppercase tracking-wider hover:bg-indigo-500/20 transition-all flex items-center gap-1">
                  <Layers class="w-2.5 h-2.5" /> Lier domaine
               </button>
               <button @click="openInvariable(prod)"
                  class="px-2.5 py-1 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-lg text-[7px] font-black uppercase tracking-wider hover:bg-amber-500/20 transition-all flex items-center gap-1">
                  <SlidersHorizontal class="w-2.5 h-2.5" /> Invariables
               </button>
            </div>

            <div v-if="prod.domaineId" class="mt-2">
               <span class="px-2 py-0.5 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded text-[7px] font-bold">
                  {{ getDomaineName(prod.domaineId) }}
               </span>
            </div>
            <div v-if="getInvars(prod.id).length" class="mt-1 space-y-0.5">
               <span v-for="inv in getInvars(prod.id)" :key="inv.id"
                  class="inline-block mr-1 px-2 py-0.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded text-[7px] font-bold">
                  {{ inv.nom }}{{ inv.cote !== undefined ? `: ${inv.cote}` : inv.coteText ? `: ${inv.coteText}` : '' }}
               </span>
            </div>
         </div>
      </div>

      <!-- Modal CRUD Produit -->
      <Modal v-if="modals.produit" :visible="modals.produit" @close="modals.produit = false">
         <template #body>
            <div class="no-scrollbar relative w-full max-w-[800px] overflow-y-auto rounded-xl bg-white/95 backdrop-blur-3xl p-6 dark:bg-gray-900/95 lg:p-6 shadow-2xl transition-all duration-300 animate-slide-up ring-1 ring-gray-200 dark:ring-gray-800">
               <div class="flex items-center gap-3">
                  <div class="w-10 h-10 bg-gradient-to-br from-orange-500/10 to-rose-500/10 rounded-xl flex items-center justify-center">
                     <Box class="w-5 h-5 text-orange-500" />
                  </div>
                  <h3 class="text-[13px] font-black uppercase tracking-wider text-slate-800 dark:text-white">
                     {{ editTarget ? 'Modifier' : 'Créer' }} un produit
                  </h3>
               </div>
               <div class="space-y-3">
                  <div>
                     <label class="text-[8px] font-black uppercase text-slate-400 tracking-wider block mb-1">Nom</label>
                     <input v-model="form.nom" type="text" placeholder="Nom du produit"
                        class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all" />
                  </div>
                  <div>
                     <label class="text-[8px] font-black uppercase text-slate-400 tracking-wider block mb-1">Type</label>
                     <input v-model="form.type" type="text" placeholder="Produit Finis, Service..."
                        class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all" />
                  </div>
                  <div v-if="store.domaines.value.length">
                     <label class="text-[8px] font-black uppercase text-slate-400 tracking-wider block mb-1">Domaine d'activité</label>
                     <select v-model="form.domaineId"
                        class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all">
                        <option value="">Sélectionner un domaine</option>
                        <option v-for="d in store.domaines.value" :key="d.id" :value="d.id">{{ d.nom }}</option>
                     </select>
                  </div>
               </div>
               <div class="flex gap-3 pt-2">
                  <button @click="modals.produit = false"
                     class="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">Annuler</button>
                  <button @click="save"
                     class="flex-1 py-2.5 bg-amani-primary text-white rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-amani-primary/90 transition-all shadow-lg shadow-amani-primary/20">
                     {{ editTarget ? 'Modifier' : 'Créer' }}
                  </button>
               </div>
            </div>
         </template>
      </Modal>

      <!-- Modal Lier Domaine -->
      <Modal v-if="modals.lierDomaine" :visible="modals.lierDomaine" @close="modals.lierDomaine = false">
         <template #body>
            <div class="no-scrollbar relative w-full max-w-[800px] overflow-y-auto rounded-xl bg-white/95 backdrop-blur-3xl p-6 dark:bg-gray-900/95 lg:p-6 shadow-2xl transition-all duration-300 animate-slide-up ring-1 ring-gray-200 dark:ring-gray-800">
               <div class="flex items-center gap-3">
                  <div class="w-10 h-10 bg-gradient-to-br from-orange-500/10 to-rose-500/10 rounded-xl flex items-center justify-center">
                     <Link2 class="w-5 h-5 text-orange-500" />
                  </div>
                  <h3 class="text-[13px] font-black uppercase tracking-wider text-slate-800 dark:text-white">
                     Lier un domaine à <span class="text-orange-500">{{ lierTarget?.nom }}</span>
                  </h3>
               </div>
               <select v-model="lierSelection"
                  class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all">
                  <option value="">Sélectionner un domaine</option>
                  <option v-for="d in store.domaines.value" :key="d.id" :value="d.id">{{ d.nom }}</option>
               </select>
               <div class="flex gap-3 pt-2">
                  <button @click="modals.lierDomaine = false"
                     class="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">Annuler</button>
                  <button @click="lier"
                     class="flex-1 py-2.5 bg-orange-500 text-white rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-orange-500/90 transition-all shadow-lg shadow-orange-500/20">Lier</button>
               </div>
            </div>
         </template>
      </Modal>

      <!-- Invariable Modal -->
      <CollecteInvariableModal :open="modals.invariable" :entity-type="'produit'" :entity-id="invEntityId"
         :entity-name="invEntityName" @close="modals.invariable = false" @toast="(m:string) => emit('toast', m)" />
   </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import Modal from "@/components/profile/Modal.vue"
import CollecteInvariableModal from './CollecteInvariableModal.vue'
import { useSimmStore } from '@/composables/useSimmStore'
import type { ProduitData } from '@/types/simm'
import { Box, Layers, Plus, Edit, Trash2, SlidersHorizontal, Link2 } from 'lucide-vue-next'

defineOptions({ name: 'CollecteProduits' })
const emit = defineEmits<{ toast: [message: string] }>()
const store = useSimmStore()

// CRUD
const modals = reactive({ produit: false, lierDomaine: false, invariable: false })
const editTarget = ref<ProduitData | null>(null)
const form = reactive({ nom: '', type: '', domaineId: '' })

function openModal(prod?: ProduitData) {
   editTarget.value = prod || null
   form.nom = prod?.nom || ''; form.type = prod?.type || ''; form.domaineId = prod?.domaineId || ''
   modals.produit = true
}

function save() {
   if (!form.nom.trim()) return
   const data = { nom: form.nom, type: form.type, domaineId: form.domaineId || undefined, entreprises: editTarget.value?.entreprises || [] }
   if (editTarget.value) {
      store.updateProduit(editTarget.value.id, data); emit('toast', 'Produit modifié')
   } else {
      store.addProduit(data); emit('toast', 'Produit créé')
   }
   modals.produit = false
}

function remove(id: string) { store.removeProduit(id); emit('toast', 'Produit supprimé') }

// Lier domaine
const lierTarget = ref<{ id: string; nom: string } | null>(null)
const lierSelection = ref('')

function openLierDomaine(prod: ProduitData) {
   lierTarget.value = { id: prod.id, nom: prod.nom }; lierSelection.value = ''; modals.lierDomaine = true
}

function lier() {
   if (!lierSelection.value || !lierTarget.value) return
   store.lierProduitDomaine(lierTarget.value.id, lierSelection.value)
   emit('toast', 'Produit lié au domaine'); modals.lierDomaine = false
}

// Invariable
const invEntityId = ref('')
const invEntityName = ref('')

function openInvariable(prod: ProduitData) {
   invEntityId.value = prod.id; invEntityName.value = prod.nom; modals.invariable = true
}

// Helpers
function getDomaineName(id: string) { return store.getDomaine(id)?.nom || id }
function getInvars(id: string) { return store.getInvariablesByEntite('produit', id) }
</script>
