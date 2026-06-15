<template>
   <AdminLayout>
      <div class="h-screen w-full bg-slate-50 dark:bg-slate-950 flex flex-col overflow-hidden font-inter transition-colors duration-500">
         <!-- Premium Header -->
         <header class="h-32 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-b border-white dark:border-slate-800 flex items-center justify-between px-8 shrink-0 z-20 shadow-xl relative">
            <div class="absolute inset-0 bg-gradient-to-r from-amani-primary/5 to-transparent pointer-events-none"></div>
            <div class="flex items-center gap-6 relative z-10">
               <div class="w-16 h-16 bg-amani-primary rounded-xl flex items-center justify-center shadow-2xl shadow-amani-primary/20 transform rotate-3">
                  <Building2 class="w-8 h-8 text-white" />
               </div>
               <div>
                  <div class="flex items-center gap-3 mb-2">
                     <span class="px-3 py-1 bg-amani-primary/10 text-amani-primary rounded-xl text-[9px] font-black uppercase border border-amani-primary/20">SIMM v2.0</span>
                     <span class="text-[9px] text-slate-400 font-black uppercase tracking-[0.2em]">Gestion Immobilière</span>
                  </div>
                  <h1 class="text-3xl font-black font-poppins uppercase tracking-tighter leading-none text-amani-primary dark:text-white">
                     Parc <span class="text-amani-accent">Immobilier</span>
                  </h1>
               </div>
            </div>
            <div class="flex items-center gap-4 relative z-10">
               <button @click="openCreateModal"
                  class="px-6 py-3 bg-amani-primary text-white rounded-xl text-[10px] font-black uppercase shadow-2xl shadow-amani-primary/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-2">
                  <PlusIcon class="w-4 h-4" />
                  Nouveau Bien
               </button>
            </div>
         </header>

         <!-- Main Surface -->
         <main class="flex-1 overflow-y-auto custom-scrollbar relative">
            <div class="absolute top-0 right-0 w-1/3 h-1/3 bg-amani-primary/5 blur-[120px] rounded-xl pointer-events-none"></div>
            <div class="absolute bottom-0 left-0 w-1/4 h-1/4 bg-amani-accent/5 blur-[100px] rounded-xl pointer-events-none"></div>
            <div class="p-8">
               <div class="max-w-[1600px] mx-auto space-y-8 pb-20">

                  <!-- Stats Cards -->
                  <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                     <div class="p-6 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl flex items-center gap-6 group">
                        <div class="w-14 h-14 bg-amani-primary/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                           <Building2 class="w-7 h-7 text-amani-primary" />
                        </div>
                        <div>
                           <p class="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">Total Biens</p>
                           <h4 class="text-2xl font-black text-amani-primary dark:text-white tracking-tighter">{{ immobilier.length }}</h4>
                        </div>
                     </div>
                     <div class="p-6 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl flex items-center gap-6 group">
                        <div class="w-14 h-14 bg-emerald-500/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                           <DollarSign class="w-7 h-7 text-emerald-500" />
                        </div>
                        <div>
                           <p class="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">Valeur Totale</p>
                           <h4 class="text-2xl font-black text-emerald-600 dark:text-emerald-400 tracking-tighter">{{ formatCurrency(totalValue) }}</h4>
                        </div>
                     </div>
                     <div class="p-6 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl flex items-center gap-6 group">
                        <div class="w-14 h-14 bg-indigo-500/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                           <TrendingUp class="w-7 h-7 text-indigo-500" />
                        </div>
                        <div>
                           <p class="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">Valeur Moyenne</p>
                           <h4 class="text-2xl font-black text-indigo-600 dark:text-indigo-400 tracking-tighter">{{ formatCurrency(avgValue) }}</h4>
                        </div>
                     </div>
                  </div>

                  <!-- Properties Table -->
                  <section class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl overflow-hidden">
                     <div class="flex items-center gap-3 px-6 py-5 border-b border-slate-100 dark:border-slate-800">
                        <div class="w-8 h-8 bg-amani-primary/10 rounded-lg flex items-center justify-center">
                           <ListOrdered class="w-4 h-4 text-amani-primary" />
                        </div>
                        <span class="text-[10px] font-black uppercase text-slate-500 tracking-widest">Liste des Propriétés</span>
                        <span class="text-[9px] font-bold text-slate-400 ml-auto">{{ immobilier.length }} bien(s)</span>
                     </div>

                     <div class="overflow-x-auto">
                        <table class="w-full text-left border-collapse">
                           <thead>
                              <tr class="bg-slate-50/50 dark:bg-slate-800/30">
                                 <th class="px-6 py-4 text-[9px] font-black uppercase text-slate-400 tracking-[0.2em]">Immatriculation</th>
                                 <th class="px-6 py-4 text-[9px] font-black uppercase text-slate-400 tracking-[0.2em]">Libellé</th>
                                 <th class="px-6 py-4 text-[9px] font-black uppercase text-slate-400 tracking-[0.2em]">Valeur d'acquisition</th>
                                 <th class="px-6 py-4 text-[9px] font-black uppercase text-slate-400 tracking-[0.2em]">Date d'acquisition</th>
                                 <th class="px-6 py-4 text-[9px] font-black uppercase text-slate-400 tracking-[0.2em]">Entreprise liée</th>
                                 <th class="px-6 py-4 text-[9px] font-black uppercase text-slate-400 tracking-[0.2em]">Univers lié</th>
                                 <th class="px-6 py-4 text-[9px] font-black uppercase text-slate-400 tracking-[0.2em] text-right">Actions</th>
                              </tr>
                           </thead>
                           <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                              <tr v-for="item in immobilier" :key="item.id"
                                 class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-all">
                                 <td class="px-6 py-4">
                                    <span class="text-[11px] font-bold text-slate-800 dark:text-white font-mono">{{ item.immatriculation }}</span>
                                 </td>
                                 <td class="px-6 py-4">
                                    <span class="text-[11px] font-semibold text-slate-600 dark:text-slate-300">{{ item.libelle }}</span>
                                 </td>
                                 <td class="px-6 py-4">
                                    <span class="text-[11px] font-black text-emerald-600 dark:text-emerald-400">{{ formatCurrency(item.valeurAcquisition) }}</span>
                                 </td>
                                 <td class="px-6 py-4">
                                    <span class="text-[10px] font-semibold text-slate-500 dark:text-slate-400">{{ formatDate(item.dateAcquisition) }}</span>
                                 </td>
                                 <td class="px-6 py-4">
                                    <span class="px-2.5 py-1 rounded-lg text-[8px] font-black uppercase bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                                       {{ getEntrepriseName(item.entrepriseId) }}
                                    </span>
                                 </td>
                                 <td class="px-6 py-4">
                                    <span v-if="item.universId" class="px-2.5 py-1 rounded-lg text-[8px] font-black uppercase bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 border border-purple-200 dark:border-purple-800">
                                       {{ getUniversName(item.universId) }}
                                    </span>
                                    <span v-else class="text-[9px] text-slate-400 italic">—</span>
                                 </td>
                                 <td class="px-6 py-4">
                                    <div class="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all">
                                       <button @click="openEditModal(item)"
                                          class="p-2 text-slate-400 hover:text-amani-primary hover:bg-amani-primary/5 rounded-lg transition-all">
                                          <Pencil class="w-3.5 h-3.5" />
                                       </button>
                                       <button @click="confirmDelete(item)"
                                          class="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all">
                                          <Trash2 class="w-3.5 h-3.5" />
                                       </button>
                                    </div>
                                 </td>
                              </tr>
                              <tr v-if="immobilier.length === 0">
                                 <td colspan="7" class="px-6 py-12 text-center">
                                    <div class="flex flex-col items-center gap-3">
                                       <Building2 class="w-10 h-10 text-slate-300 dark:text-slate-600" />
                                       <span class="text-[10px] font-black text-slate-400 uppercase">Aucun bien immobilier enregistré</span>
                                       <button @click="openCreateModal"
                                          class="px-4 py-2 bg-amani-primary/10 text-amani-primary rounded-xl text-[9px] font-black uppercase hover:bg-amani-primary/20 transition-all">
                                          Ajouter le premier bien
                                       </button>
                                    </div>
                                 </td>
                              </tr>
                           </tbody>
                        </table>
                     </div>
                  </section>
               </div>
            </div>
         </main>

         <!-- Create / Edit Modal -->
         <Modal v-if="showModal" @close="closeModal">
            <template #body>
               <div class="relative w-full max-w-[600px] overflow-y-auto rounded-xl bg-white dark:bg-slate-900 p-6 shadow-2xl ring-1 ring-slate-100 dark:ring-slate-800" style="max-height: 90vh;">
                  <div class="flex justify-between items-center mb-8">
                     <div>
                        <h3 class="text-2xl font-black uppercase text-slate-800 dark:text-white">
                           {{ isEdit ? 'Modifier' : 'Nouveau' }} Bien Immobilier
                        </h3>
                        <p class="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">
                           {{ isEdit ? 'Modifiez les informations du bien' : 'Enregistrez un nouveau bien immobilier' }}
                        </p>
                     </div>
                     <button @click="closeModal"
                        class="p-2 bg-slate-100 dark:bg-slate-800 rounded-xl hover:text-red-500 transition-colors">
                        <XIcon class="w-5 h-5" />
                     </button>
                  </div>

                  <form @submit.prevent="saveImmobilier" class="space-y-6">
                     <div class="flex flex-col gap-2">
                        <label class="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Entreprise liée</label>
                        <select v-model="form.entrepriseId"
                           class="w-full h-12 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-5 text-sm font-bold outline-none focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary transition-all dark:text-white appearance-none cursor-pointer"
                           required>
                           <option value="" disabled>Sélectionnez une entreprise</option>
                           <option v-for="e in entreprises" :key="e.id" :value="e.id">{{ e.nom }}</option>
                        </select>
                     </div>

                     <div class="flex flex-col gap-2">
                        <label class="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Immatriculation</label>
                        <input v-model="form.immatriculation" type="text" placeholder="Ex: PARC-001-2024"
                           class="w-full h-12 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-5 text-sm font-bold outline-none focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary transition-all dark:text-white font-mono"
                           required />
                     </div>

                     <div class="flex flex-col gap-2">
                        <label class="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Libellé</label>
                        <input v-model="form.libelle" type="text" placeholder="Ex: Entrepôt logistique de Goma"
                           class="w-full h-12 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-5 text-sm font-bold outline-none focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary transition-all dark:text-white"
                           required />
                     </div>

                     <div class="grid grid-cols-2 gap-4">
                        <div class="flex flex-col gap-2">
                           <label class="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Valeur d'acquisition</label>
                           <input v-model.number="form.valeurAcquisition" type="number" min="0" step="0.01" placeholder="0.00"
                              class="w-full h-12 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-5 text-sm font-bold outline-none focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary transition-all dark:text-white"
                              required />
                        </div>

                        <div class="flex flex-col gap-2">
                           <label class="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Date d'acquisition</label>
                           <input v-model="form.dateAcquisition" type="date"
                              class="w-full h-12 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-5 text-sm font-bold outline-none focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary transition-all dark:text-white"
                              required />
                        </div>
                     </div>

                     <div class="flex flex-col gap-2">
                        <label class="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Univers concurrentiel (optionnel)</label>
                        <select v-model="form.universId"
                           class="w-full h-12 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-5 text-sm font-bold outline-none focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary transition-all dark:text-white appearance-none cursor-pointer">
                           <option value="">— Aucun univers —</option>
                           <option v-for="u in universList" :key="u.id" :value="u.id">{{ u.nom }}</option>
                        </select>
                     </div>

                     <div class="flex justify-end gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                        <button type="button" @click="closeModal"
                           class="px-6 py-3 text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-slate-600 transition-colors">
                           Annuler
                        </button>
                        <button type="submit"
                           class="px-8 py-3 bg-amani-primary text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-amani-primary/20 hover:bg-amani-primary/90 active:scale-95 transition-all">
                           {{ isEdit ? 'Mettre à jour' : 'Enregistrer' }}
                        </button>
                     </div>
                  </form>
               </div>
            </template>
         </Modal>

         <!-- Delete Confirmation -->
         <Modal v-if="showDeleteModal" @close="showDeleteModal = false">
            <template #body>
               <div class="relative w-full max-w-[480px] overflow-y-auto rounded-xl bg-white dark:bg-slate-900 p-6 shadow-2xl ring-1 ring-slate-100 dark:ring-slate-800">
                  <div class="w-20 h-20 bg-red-50 dark:bg-red-500/10 text-red-500 rounded-xl flex items-center justify-center mx-auto mb-6 border-4 border-white dark:border-slate-800 shadow-lg">
                     <AlertTriangle class="w-10 h-10" />
                  </div>
                  <h3 class="text-xl font-black text-slate-800 dark:text-white uppercase tracking-tight text-center">Supprimer ?</h3>
                  <p class="text-sm text-slate-500 mt-3 text-center leading-relaxed font-medium">
                     Êtes-vous sûr de vouloir supprimer <strong class="text-slate-800 dark:text-white">{{ deleteTarget?.libelle }}</strong> ?<br />
                     Cette action est irréversible.
                  </p>
                  <div class="grid grid-cols-2 gap-4 mt-8">
                     <button @click="showDeleteModal = false"
                        class="py-3.5 bg-slate-100 dark:bg-slate-800 text-slate-500 font-black rounded-xl uppercase text-[10px] tracking-widest hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">
                        Annuler
                     </button>
                     <button @click="executeDelete"
                        class="py-3.5 bg-red-500 text-white font-black rounded-xl uppercase text-[10px] tracking-widest shadow-lg shadow-red-500/20 hover:bg-red-600 active:scale-95 transition-all">
                        Supprimer
                     </button>
                  </div>
               </div>
            </template>
         </Modal>

         <!-- Toast notification -->
         <transition name="toast">
            <div v-if="toast.show"
               class="fixed bottom-8 right-8 px-6 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl shadow-2xl text-[10px] font-black uppercase flex items-center gap-3 z-50">
               <CheckCircle class="w-4 h-4" />
               {{ toast.message }}
            </div>
         </transition>
      </div>
   </AdminLayout>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import AdminLayout from "@/components/layout/AdminLayout.vue"
import Modal from "@/components/profile/Modal.vue"
import {
   Building2, Plus as PlusIcon, Trash2, Pencil, ListOrdered,
   CheckCircle, AlertTriangle, DollarSign, TrendingUp, X as XIcon
} from 'lucide-vue-next'
import { useSimmStore } from '@/composables/useSimmStore'
import type { Immobilier } from '@/types/simm'

defineOptions({ name: 'SimmImmobilier' })

const {
   immobilier, addImmobilier, updateImmobilier, removeImmobilier
} = useSimmStore()

const showModal = ref(false)
const showDeleteModal = ref(false)
const isEdit = ref(false)
const editId = ref<string | null>(null)
const deleteTarget = ref<Immobilier | null>(null)

const toast = reactive({ show: false, message: '', timer: 0 })

function showToast(msg: string) {
   toast.message = msg
   toast.show = true
   clearTimeout(toast.timer)
   toast.timer = window.setTimeout(() => { toast.show = false }, 2500)
}

// ---------- Hardcoded reference data ----------

const entreprises = [
   { id: 'ent-001', nom: 'AMANI Corp' },
   { id: 'ent-002', nom: 'Mulose Corp' },
   { id: 'ent-003', nom: 'Global Shippers' },
   { id: 'ent-004', nom: 'TransLog Africa' },
   { id: 'ent-005', nom: 'Béton & Construction SARL' },
   { id: 'ent-006', nom: 'AgriFrais International' },
   { id: 'ent-007', nom: 'Tech Solutions RDC' },
]

const universList = [
   { id: 'uni-001', nom: 'Transport & Logistique' },
   { id: 'uni-002', nom: 'Énergie & Utilities' },
   { id: 'uni-003', nom: 'Agroalimentaire' },
   { id: 'uni-004', nom: 'Industrie Manufacturière' },
   { id: 'uni-005', nom: 'Technologies & Digital' },
   { id: 'uni-006', nom: 'Santé & Pharmaceutique' },
]

function getEntrepriseName(id: string): string {
   return entreprises.find(e => e.id === id)?.nom ?? id
}

function getUniversName(id: string): string {
   return universList.find(u => u.id === id)?.nom ?? id
}

// ---------- Stats ----------

const totalValue = computed(() =>
   immobilier.value.reduce((sum, item) => sum + (Number(item.valeurAcquisition) || 0), 0)
)

const avgValue = computed(() =>
   immobilier.value.length > 0 ? totalValue.value / immobilier.value.length : 0
)

function formatCurrency(val: number): string {
   return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val)
}

function formatDate(iso: string): string {
   try {
      return new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })
   } catch {
      return iso
   }
}

// ---------- Form ----------

interface ImmobilierForm {
   entrepriseId: string
   immatriculation: string
   libelle: string
   valeurAcquisition: number | undefined
   dateAcquisition: string
   universId: string
}

const form = reactive<ImmobilierForm>({
   entrepriseId: '',
   immatriculation: '',
   libelle: '',
   valeurAcquisition: undefined,
   dateAcquisition: '',
   universId: '',
})

function resetForm() {
   form.entrepriseId = ''
   form.immatriculation = ''
   form.libelle = ''
   form.valeurAcquisition = undefined
   form.dateAcquisition = ''
   form.universId = ''
   editId.value = null
   isEdit.value = false
}

function openCreateModal() {
   resetForm()
   showModal.value = true
}

function openEditModal(item: Immobilier) {
   form.entrepriseId = item.entrepriseId
   form.immatriculation = item.immatriculation
   form.libelle = item.libelle
   form.valeurAcquisition = item.valeurAcquisition
   form.dateAcquisition = item.dateAcquisition.split('T')[0] || item.dateAcquisition
   form.universId = item.universId ?? ''
   editId.value = item.id
   isEdit.value = true
   showModal.value = true
}

function closeModal() {
   showModal.value = false
   resetForm()
}

function saveImmobilier() {
   if (!form.entrepriseId || !form.immatriculation || !form.libelle || form.valeurAcquisition === undefined || !form.dateAcquisition) {
      showToast('Veuillez remplir tous les champs obligatoires')
      return
   }

   const data = {
      entrepriseId: form.entrepriseId,
      immatriculation: form.immatriculation.trim(),
      libelle: form.libelle.trim(),
      valeurAcquisition: form.valeurAcquisition,
      dateAcquisition: new Date(form.dateAcquisition).toISOString(),
      universId: form.universId || undefined,
   }

   if (isEdit.value && editId.value) {
      updateImmobilier(editId.value, data)
      showToast('Bien immobilier mis à jour')
   } else {
      addImmobilier(data)
      showToast('Bien immobilier ajouté')
   }

   closeModal()
}

function confirmDelete(item: Immobilier) {
   deleteTarget.value = item
   showDeleteModal.value = true
}

function executeDelete() {
   if (deleteTarget.value) {
      removeImmobilier(deleteTarget.value.id)
      showToast(`"${deleteTarget.value.libelle}" supprimé`)
   }
   showDeleteModal.value = false
   deleteTarget.value = null
}
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 5px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(63, 94, 181, 0.15); border-radius: 12px; }
.custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(246, 112, 67, 0.3); }

.toast-enter-active, .toast-leave-active {
   transition: all 0.3s ease;
}
.toast-enter-from, .toast-leave-to {
   opacity: 0;
   transform: translateY(16px);
}
</style>
