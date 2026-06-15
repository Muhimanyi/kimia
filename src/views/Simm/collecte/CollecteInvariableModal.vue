<template>
   <Modal v-if="open" :visible="open" @close="$emit('close')">
      <template #body>
         <div class="no-scrollbar relative w-full max-w-[800px] overflow-y-auto rounded-xl bg-white/95 backdrop-blur-3xl p-6 dark:bg-gray-900/95 lg:p-6 shadow-2xl transition-all duration-300 animate-slide-up ring-1 ring-gray-200 dark:ring-gray-800">
            <div class="flex items-center gap-3">
               <div class="w-10 h-10 bg-gradient-to-br from-amber-500/10 to-yellow-500/10 rounded-xl flex items-center justify-center">
                  <SlidersHorizontal class="w-5 h-5 text-amber-500" />
               </div>
               <h3 class="text-[13px] font-black uppercase tracking-wider text-slate-800 dark:text-white">
                  Invariables de <span class="text-amber-500">{{ entityName }}</span>
               </h3>
            </div>

            <div v-if="currentInvariables.length" class="space-y-2">
               <label class="text-[8px] font-black uppercase text-slate-400 tracking-wider block mb-1">Variables</label>
               <div v-for="inv in currentInvariables" :key="inv.id"
                  class="flex items-center justify-between px-3 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl">
                  <div class="flex-1">
                     <div class="flex items-center gap-2">
                        <p class="text-[10px] font-bold text-slate-800 dark:text-white">{{ inv.nom }}</p>
                        <span class="px-1.5 py-0.5 rounded text-[6px] font-black uppercase"
                           :class="inv.cotation.type === 'chiffre' ? 'bg-blue-500/10 text-blue-500' : inv.cotation.type === 'selection' ? 'bg-purple-500/10 text-purple-500' : inv.cotation.type === 'pourcentage' ? 'bg-green-500/10 text-green-500' : 'bg-rose-500/10 text-rose-500'">
                           {{ inv.cotation.type }}
                        </span>
                     </div>
                     <p class="text-[8px] text-slate-400 mt-0.5">
                        <template v-if="inv.cote !== undefined">Cote: {{ inv.cote }}</template>
                        <template v-else-if="inv.coteText">Texte: {{ inv.coteText }}</template>
                     </p>
                  </div>
                  <div class="flex items-center gap-1">
                     <button @click="editInvariable(inv)"
                        class="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-amber-500 transition-all">
                        <Edit class="w-3 h-3" />
                     </button>
                     <button @click="retirerInvariable(inv.id)"
                        class="p-1 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-red-500 transition-all">
                        <Trash2 class="w-3 h-3" />
                     </button>
                  </div>
               </div>
            </div>

            <div class="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
               <label class="text-[8px] font-black uppercase text-slate-400 tracking-wider block mb-1">
                  {{ editTarget ? 'Modifier' : 'Insérer' }} une variable
               </label>
               <div>
                  <input v-model="form.nom" type="text" placeholder="Nom de la variable"
                     class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all" />
               </div>
               <div>
                  <label class="text-[8px] font-black uppercase text-slate-400 tracking-wider block mb-1">Type de cotation</label>
                  <select v-model="form.cotationType"
                     class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all">
                     <option value="chiffre">Chiffre (note sur 10)</option>
                     <option value="pourcentage">Pourcentage</option>
                     <option value="signe">Signe (+ / - / =)</option>
                     <option value="selection">Sélection</option>
                  </select>
               </div>
               <div v-if="form.cotationType === 'chiffre' || form.cotationType === 'pourcentage'">
                  <label class="text-[8px] font-black uppercase text-slate-400 tracking-wider block mb-1">Cote maximum</label>
                  <input v-model.number="form.coteMaximum" type="number" placeholder="10"
                     class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all" />
               </div>
               <div v-if="form.cotationType === 'selection'">
                  <label class="text-[8px] font-black uppercase text-slate-400 tracking-wider block mb-1">Options (séparées par des virgules)</label>
                  <input v-model="form.optionsStr" type="text" placeholder="Option A, Option B, Option C"
                     class="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all" />
               </div>
               <div>
                  <label class="text-[8px] font-black uppercase text-slate-400 tracking-wider block mb-1">Valeur</label>
                  <div class="flex gap-2">
                     <input v-if="form.cotationType !== 'selection'" v-model="form.coteText"
                        type="text" placeholder="Texte ou cote"
                        class="flex-1 px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all" />
                     <select v-else v-model="form.coteText"
                        class="flex-1 px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all">
                        <option value="">Sélectionner</option>
                        <option v-for="opt in parsedOptions" :key="opt" :value="opt">{{ opt }}</option>
                     </select>
                     <input v-model.number="form.cote" type="number" placeholder="Note"
                        class="w-24 px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-[11px] text-slate-800 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-amani-primary/20 focus:border-amani-primary outline-none transition-all" />
                  </div>
               </div>
               <button @click="save"
                  class="w-full py-2.5 bg-amber-500 text-white rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-amber-500/90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20">
                  {{ editTarget ? 'Modifier' : 'Ajouter' }}
               </button>
            </div>

            <div class="flex pt-2">
               <button @click="$emit('close')"
                  class="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-xl text-[9px] font-black uppercase tracking-wider hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">
                  Fermer
               </button>
            </div>
         </div>
      </template>
   </Modal>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch } from 'vue'
import Modal from "@/components/profile/Modal.vue"
import { useSimmStore } from '@/composables/useSimmStore'
import type { Invariable, CotationConfig } from '@/types/simm'
import { SlidersHorizontal, Edit, Trash2 } from 'lucide-vue-next'

defineOptions({ name: 'CollecteInvariableModal' })

const props = defineProps<{
   open: boolean
   entityType: string
   entityId: string
   entityName: string
}>()

const emit = defineEmits<{ close: []; toast: [message: string] }>()

const store = useSimmStore()

const editTarget = ref<Invariable | null>(null)
const form = reactive({
   nom: '', cotationType: 'chiffre' as CotationConfig['type'],
   coteMaximum: 10, optionsStr: '', cote: undefined as number | undefined,
   coteText: ''
})

const parsedOptions = computed(() =>
   form.optionsStr.split(',').map((s: string) => s.trim()).filter(Boolean)
)

function resetForm() {
   form.nom = ''; form.cotationType = 'chiffre'
   form.coteMaximum = 10; form.optionsStr = ''
   form.cote = undefined; form.coteText = ''
   editTarget.value = null
}

const currentInvariables = computed(() =>
   store.getInvariablesByEntite(props.entityType, props.entityId)
)

function editInvariable(inv: Invariable) {
   editTarget.value = inv
   form.nom = inv.nom
   form.cotationType = inv.cotation.type
   form.coteMaximum = inv.cotation.coteMaximum || 10
   form.optionsStr = (inv.cotation.options || []).join(', ')
   form.cote = inv.cote
   form.coteText = inv.coteText || ''
}

function save() {
   if (!form.nom.trim()) return
   const cotation: CotationConfig = {
      type: form.cotationType,
      ...(form.cotationType === 'selection' ? { options: form.optionsStr.split(',').map((s: string) => s.trim()).filter(Boolean) } : {}),
      ...(form.cotationType === 'chiffre' || form.cotationType === 'pourcentage' ? { coteMaximum: form.coteMaximum || 10 } : {})
   }
   const data = {
      nom: form.nom,
      entiteType: props.entityType as 'entreprise' | 'domaine' | 'produit',
      entiteId: props.entityId,
      cotation,
      cote: form.cote,
      coteText: form.coteText || undefined
   }
   if (editTarget.value) {
      store.updateInvariable(editTarget.value.id, data)
      emit('toast', 'Variable modifiée')
   } else {
      store.addInvariable(data)
      emit('toast', 'Variable ajoutée')
   }
   editTarget.value = null
   resetForm()
}

function retirerInvariable(id: string) {
   store.removeInvariable(id)
   emit('toast', 'Variable retirée')
}

watch(() => props.open, (val) => { if (val) resetForm() })
</script>
