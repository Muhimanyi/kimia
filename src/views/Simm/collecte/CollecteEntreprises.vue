<template>
   <div class="space-y-6">
      <div class="flex items-center justify-between">
         <span class="text-[11px] font-black uppercase text-slate-500 dark:text-slate-400 tracking-wider">
            {{ store.entreprises.value.length }} entreprise(s)
         </span>
         <button @click="openModal()"
            class="px-4 py-2 bg-amani-primary text-white rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-amani-primary/90 transition-all duration-200 flex items-center gap-2 shadow-lg shadow-amani-primary/20">
            <Plus class="w-3.5 h-3.5" />
            Créer une entreprise
         </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
         <div v-for="ent in store.entreprises.value" :key="ent.id"
            class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl p-4 group hover:scale-[1.01] transition-all duration-200">
            <div class="flex items-start justify-between">
               <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-amani-primary/10 to-blue-500/10 flex items-center justify-center">
                     <Building2 class="w-5 h-5 text-amani-primary" />
                  </div>
                  <div>
                     <h3 class="text-[11px] font-black text-slate-800 dark:text-white uppercase tracking-wider">{{ ent.nom }}</h3>
                     <p class="text-[8px] text-slate-400 font-bold mt-0.5">{{ ent.siege }} &middot; {{ ent.contacts?.join(', ') }}</p>
                  </div>
               </div>
               <div class="flex items-center gap-1">
                  <button @click="openModal(ent)"
                     class="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-amani-primary transition-all">
                     <Edit class="w-3.5 h-3.5" />
                  </button>
                  <button @click="remove(ent.id)"
                     class="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-red-500 transition-all">
                     <Trash2 class="w-3.5 h-3.5" />
                  </button>
               </div>
            </div>

            <div class="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-1.5">
               <button @click="openImmobilier(ent)"
                  class="px-2.5 py-1 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 rounded-lg text-[7px] font-black uppercase tracking-wider hover:bg-cyan-500/20 transition-all flex items-center gap-1">
                  <Building2 class="w-2.5 h-2.5" />
                  Immobilier
               </button>
               <button @click="openLierDomaine(ent)"
                  class="px-2.5 py-1 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-lg text-[7px] font-black uppercase tracking-wider hover:bg-indigo-500/20 transition-all flex items-center gap-1">
                  <Layers class="w-2.5 h-2.5" />
                  Domaine
               </button>
               <button @click="openInvariable(ent)"
                  class="px-2.5 py-1 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-lg text-[7px] font-black uppercase tracking-wider hover:bg-amber-500/20 transition-all flex items-center gap-1">
                  <SlidersHorizontal class="w-2.5 h-2.5" />
                  Invariables
               </button>
            </div>

            <div v-if="getDomaines(ent.id).length" class="mt-2 flex flex-wrap gap-1">
               <span v-for="dom in getDomaines(ent.id)" :key="dom.id"
                  class="px-2 py-0.5 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded text-[7px] font-bold">
                  {{ dom.nom }}
               </span>
            </div>
            <div v-if="getImmobilier(ent.id).length" class="mt-1 flex flex-wrap gap-1">
               <span v-for="immo in getImmobilier(ent.id)" :key="immo.id"
                  class="px-2 py-0.5 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 rounded text-[7px] font-bold">
                  {{ immo.libelle }}
               </span>
            </div>
            <div v-if="getInvars(ent.id).length" class="mt-1 space-y-0.5">
               <span v-for="inv in getInvars(ent.id)" :key="inv.id"
                  class="inline-block mr-1 px-2 py-0.5 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded text-[7px] font-bold">
                  {{ inv.nom }}{{ inv.cote !== undefined ? `: ${inv.cote}` : inv.coteText ? `: ${inv.coteText}` : '' }}
               </span>
            </div>
         </div>
      </div>

      <!-- Modal CRUD Entreprise -->
      <Modal v-if="modals.entreprise" :visible="modals.entreprise" @close="modals.entreprise = false">
         <template #body>
            <div class="no-scrollbar relative w-full max-w-[800px] overflow-y-auto rounded-xl bg-white/95 backdrop-blur-3xl p-6 dark:bg-gray-900/95 lg:p-6 shadow-2xl transition-all duration-300 animate-slide-up ring-1 ring-gray-200 dark:ring-gray-800">
               <div class="flex items-center gap-3">
                  <div class="w-10 h-10 bg-gradient-to-br from-amani-primary/10 to-blue-500/10 rounded-xl flex items-center justify-center">
                     <Building2 class="w-5 h-5 text-amani-primary" />
                  </div>
                  <h3 class="text-[13px] font-black uppercase tracking-wider text-slate-800 dark:text-white">
                     {{ editTarget ? 'Modifier' : 'Créer' }} une entreprise
                  </h3>
               </div>
               <div class="space-y-3">
                  <div>
                     <label class="text-[8px] font-black uppercase text-slate-400 tracking-wider block mb-1">Nom</label>
                     <input v-model="form.nom" type="text" placeholder="Nom de l'entreprise"
                        class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all" />
                  </div>
                  <div>
                     <label class="text-[8px] font-black uppercase text-slate-400 tracking-wider block mb-1">Siège</label>
                     <input v-model="form.siege" type="text" placeholder="Ville du siège"
                        class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all" />
                  </div>
                  <div>
                     <label class="text-[8px] font-black uppercase text-slate-400 tracking-wider block mb-1">Contacts (séparés par des virgules)</label>
                     <input v-model="form.contactsStr" type="text" placeholder="email, téléphone"
                        class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all" />
                  </div>
               </div>
               <div class="flex gap-3 pt-2">
                  <button @click="modals.entreprise = false"
                     class="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">Annuler</button>
                  <button @click="save"
                     class="flex-1 py-2.5 bg-amani-primary text-white rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-amani-primary/90 transition-all shadow-lg shadow-amani-primary/20">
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
               <div class="flex items-center gap-3">
                  <div class="w-10 h-10 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-xl flex items-center justify-center">
                     <Building2 class="w-5 h-5 text-cyan-500" />
                  </div>
                  <h3 class="text-[13px] font-black uppercase tracking-wider text-slate-800 dark:text-white">
                     Gérer l'immobilier de <span class="text-amani-primary">{{ immoTarget?.nom }}</span>
                  </h3>
               </div>
               <div v-if="currentImmo.length" class="space-y-2">
                  <label class="text-[8px] font-black uppercase text-slate-400 tracking-wider block mb-1">Immobilier lié</label>
                  <div v-for="immo in currentImmo" :key="immo.id"
                     class="flex items-center justify-between px-3 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl">
                     <div>
                        <p class="text-[10px] font-bold text-slate-800 dark:text-white">{{ immo.libelle }}</p>
                        <p class="text-[8px] text-slate-400">{{ immo.immatriculation }} &middot; {{ immo.valeurAcquisition?.toLocaleString() }} XAF</p>
                     </div>
                     <button @click="retirerImmo(immo.id)"
                        class="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-red-500 transition-all">
                        <Trash2 class="w-3.5 h-3.5" />
                     </button>
                  </div>
               </div>
               <div class="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <label class="text-[8px] font-black uppercase text-slate-400 tracking-wider block mb-1">Ajouter un bien</label>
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
               <button @click="modals.immobilier = false"
                  class="mt-3 w-full py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">Fermer</button>
            </div>
         </template>
      </Modal>

      <!-- Modal Lier Domaine -->
      <Modal v-if="modals.lierDomaine" :visible="modals.lierDomaine" @close="modals.lierDomaine = false">
         <template #body>
            <div class="no-scrollbar relative w-full max-w-[800px] overflow-y-auto rounded-xl bg-white/95 backdrop-blur-3xl p-6 dark:bg-gray-900/95 lg:p-6 shadow-2xl transition-all duration-300 animate-slide-up ring-1 ring-gray-200 dark:ring-gray-800">
               <div class="flex items-center gap-3">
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
               <div class="flex gap-3 pt-2">
                  <button @click="modals.lierDomaine = false"
                     class="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">Annuler</button>
                  <button @click="lier"
                     class="flex-1 py-2.5 bg-indigo-500 text-white rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-indigo-500/90 transition-all shadow-lg shadow-indigo-500/20">Lier</button>
               </div>
            </div>
         </template>
      </Modal>

      <!-- Invariable Modal -->
      <CollecteInvariableModal :open="modals.invariable" :entity-type="'entreprise'" :entity-id="invEntityId"
         :entity-name="invEntityName" @close="modals.invariable = false" @toast="(m:string) => emit('toast', m)" />
   </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import Modal from "@/components/profile/Modal.vue"
import CollecteInvariableModal from './CollecteInvariableModal.vue'
import { useSimmStore } from '@/composables/useSimmStore'
import type { EntrepriseData } from '@/types/simm'
import { Building2, Layers, Plus, Edit, Trash2, SlidersHorizontal, Link2 } from 'lucide-vue-next'

defineOptions({ name: 'CollecteEntreprises' })
const emit = defineEmits<{ toast: [message: string] }>()
const store = useSimmStore()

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

function save() {
   if (!form.nom.trim()) return
   const contacts = form.contactsStr.split(',').map(s => s.trim()).filter(Boolean)
   if (editTarget.value) {
      store.updateEntreprise(editTarget.value.id, { nom: form.nom, siege: form.siege, contacts })
      emit('toast', 'Entreprise modifiée')
   } else {
      store.addEntreprise({ nom: form.nom, siege: form.siege, contacts, domaineIds: [] })
      emit('toast', 'Entreprise créée')
   }
   modals.entreprise = false
}

function remove(id: string) {
   store.removeEntreprise(id)
   store.domaines.value.forEach(d => {
      if (d.entrepriseIds.includes(id)) store.detacherDomaineEntreprise(d.id, id)
   })
   emit('toast', 'Entreprise supprimée')
}

// Immobilier
const immoTarget = ref<{ id: string; nom: string } | null>(null)
const formImmo = reactive({ libelle: '', immatriculation: '', valeurAcquisition: 0 })

function openImmobilier(ent: EntrepriseData) {
   immoTarget.value = { id: ent.id, nom: ent.nom }
   formImmo.libelle = ''; formImmo.immatriculation = ''; formImmo.valeurAcquisition = 0
   modals.immobilier = true
}

const currentImmo = computed(() =>
   immoTarget.value ? store.getImmobilierByEntreprise(immoTarget.value.id) : []
)

function ajouterImmo() {
   if (!formImmo.libelle.trim() || !immoTarget.value) return
   store.addImmobilier({
      entrepriseId: immoTarget.value.id, libelle: formImmo.libelle,
      immatriculation: formImmo.immatriculation,
      valeurAcquisition: formImmo.valeurAcquisition || 0,
      dateAcquisition: new Date().toISOString().split('T')[0]
   })
   formImmo.libelle = ''; formImmo.immatriculation = ''; formImmo.valeurAcquisition = 0
   emit('toast', 'Bien immobilier ajouté')
}

function retirerImmo(id: string) { store.removeImmobilier(id); emit('toast', 'Bien retiré') }

// Lier domaine
const lierTarget = ref<{ id: string; nom: string } | null>(null)
const lierSelection = ref('')

function openLierDomaine(ent: EntrepriseData) {
   lierTarget.value = { id: ent.id, nom: ent.nom }; lierSelection.value = ''; modals.lierDomaine = true
}

function lier() {
   if (!lierSelection.value || !lierTarget.value) return
   store.lierDomaineEntreprise(lierSelection.value, lierTarget.value.id)
   emit('toast', 'Domaine lié à l\'entreprise'); modals.lierDomaine = false
}

// Invariable
const invEntityId = ref('')
const invEntityName = ref('')

function openInvariable(ent: EntrepriseData) {
   invEntityId.value = ent.id; invEntityName.value = ent.nom; modals.invariable = true
}

// Helpers
function getDomaines(id: string) { return store.getDomainesByEntreprise(id) }
function getImmobilier(id: string) { return store.getImmobilierByEntreprise(id) }
function getInvars(id: string) { return store.getInvariablesByEntite('entreprise', id) }
</script>
