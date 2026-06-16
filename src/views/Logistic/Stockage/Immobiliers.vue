<template>
  <div class="p-4 space-y-4 animate-in fade-in duration-500 pb-10 font-inter">
    <div class="flex items-center justify-between mb-4">
      <div>
        <h1 class="text-xl font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none">Dépôts <span class="text-amani-primary">& Magasins</span></h1>
        <p class="text-[9px] text-slate-400 uppercase font-black tracking-[0.3em] mt-1 font-poppins">Cycle de vie — Location, Allocation & Disponibilité</p>
      </div>
      <button @click="openModal('create')" class="px-4 py-2.5 bg-amani-primary text-white rounded-lg text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all active:scale-95 flex items-center gap-2 font-poppins">
        <PlusCircle class="w-4 h-4" /> Nouvel Immobilier
      </button>
    </div>

    <table class="w-full text-left border-collapse bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
      <thead>
        <tr class="text-slate-400 text-[9px] font-black uppercase tracking-widest bg-slate-50/50 dark:bg-slate-950/50 border-b border-slate-100 dark:border-slate-800 font-poppins">
          <th class="p-3">Code & Nom</th>
          <th class="p-3 text-center">Type</th>
          <th class="p-3 text-center">Statut</th>
          <th class="p-3 text-right">Articles</th>
          <th class="p-3 text-center">Cycle</th>
          <th class="p-3 text-right">Actions</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
        <template v-for="s in statutCards" :key="s.key">
          <tr class="bg-slate-50/30 dark:bg-slate-800/20">
            <td colspan="6" class="p-2">
              <span class="flex items-center gap-2">
                <span class="w-2 h-2 rounded-full" :class="s.dot"></span>
                <span class="text-[10px] font-black uppercase tracking-widest font-poppins" :class="s.text">{{ s.label }} ({{ immosParStatut(s.key).length }})</span>
              </span>
            </td>
          </tr>
          <tr v-for="immo in immosParStatut(s.key)" :key="immo.code" class="group hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-all">
          <td class="p-3">
            <p class="text-xs font-black text-slate-900 dark:text-white font-poppins leading-none group-hover:text-amani-primary transition-colors">{{ immo.name }}</p>
            <p class="text-[9px] text-amani-primary/60 font-black uppercase tracking-wider mt-0.5">{{ immo.code }}</p>
          </td>
          <td class="p-3 text-center"><span :class="getTypeClass(immo.type)" class="px-2 py-1 rounded text-[8px] font-black uppercase tracking-widest font-poppins border">{{ immo.type }}</span></td>
          <td class="p-3 text-center">
            <span :class="statutClass(immo.statut)" class="px-2 py-1 rounded text-[8px] font-black uppercase tracking-widest font-poppins border inline-flex items-center gap-1">
              <span class="w-1.5 h-1.5 rounded-full" :class="statutDot(immo.statut)"></span>
              {{ statutLabel(immo.statut) }}
            </span>
            <p v-if="immo.statut === 'loue'" class="text-[7px] text-slate-400 font-black uppercase tracking-wider mt-0.5 leading-tight">{{ immo.facture_liee }} • {{ immo.loue_jusque }}</p>
            <p v-if="immo.statut === 'alloue'" class="text-[7px] text-slate-400 font-black uppercase tracking-wider mt-0.5 leading-tight">{{ immo.alloue_a }}</p>
          </td>
          <td class="p-3 text-right"><span class="text-sm font-black font-poppins text-slate-700 dark:text-white">{{ immo.article_count.toLocaleString() }}</span></td>
          <td class="p-3 text-center">
            <span v-if="immo.statut === 'disponible'" class="flex items-center justify-center gap-1">
              <button @click="louer(immo)" class="px-2 py-1 bg-amber-500/10 text-amber-500 rounded text-[7px] font-black uppercase tracking-widest hover:bg-amber-500 hover:text-white transition-all border border-amber-500/20">Louer</button>
              <button @click="allouer(immo)" class="px-2 py-1 bg-blue-500/10 text-blue-500 rounded text-[7px] font-black uppercase tracking-widest hover:bg-blue-500 hover:text-white transition-all border border-blue-500/20">Allouer</button>
            </span>
            <button v-else-if="immo.statut === 'loue'" @click="indisponibiliser(immo)" class="px-2 py-1 bg-rose-500/10 text-rose-500 rounded text-[7px] font-black uppercase tracking-widest hover:bg-rose-500 hover:text-white transition-all border border-rose-500/20">Indisponibiliser</button>
            <button v-else-if="immo.statut === 'alloue'" @click="disponibiliser(immo)" class="px-2 py-1 bg-emerald-500/10 text-emerald-500 rounded text-[7px] font-black uppercase tracking-widest hover:bg-emerald-500 hover:text-white transition-all border border-emerald-500/20">Disponibiliser</button>
            <span v-else class="text-[8px] text-slate-300 font-black uppercase">—</span>
          </td>
          <td class="p-3 text-right">
            <button @click="openModal('edit', immo)" class="px-2.5 py-1.5 bg-white dark:bg-slate-800 text-slate-400 hover:text-amani-primary rounded border border-slate-100 dark:border-slate-700 text-[8px] font-black uppercase tracking-widest transition-all"><Edit3 class="w-3 h-3" /></button>
          </td>
        </tr>
        </template>
      </tbody>
    </table>

    <Modal v-if="showModal" @close="closeModal">
      <template #body>
        <div class="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-300">
          <header class="p-4 bg-slate-950 text-white flex justify-between items-center shrink-0">
            <h3 class="text-sm font-black uppercase tracking-tighter font-poppins">{{ modalMode === 'create' ? 'Nouvel' : 'Éditer' }} <span class="text-amani-primary">Immobilier</span></h3>
            <button @click="closeModal" class="p-1.5 hover:bg-white/10 rounded-lg transition-all"><X class="w-4 h-4" /></button>
          </header>
          <div class="p-4 space-y-4">
            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-1">
                <label class="text-[9px] font-black uppercase text-slate-400 tracking-widest font-poppins">Code</label>
                <input v-model="form.code" :disabled="modalMode === 'edit'" class="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-transparent focus:border-amani-primary rounded-lg text-[10px] font-black uppercase tracking-widest outline-none transition-all dark:text-white disabled:opacity-50" />
              </div>
              <div class="space-y-1">
                <label class="text-[9px] font-black uppercase text-slate-400 tracking-widest font-poppins">Type</label>
                <select v-model="form.type" class="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-transparent focus:border-amani-primary rounded-lg text-[10px] font-black uppercase tracking-widest outline-none dark:text-white appearance-none cursor-pointer">
                  <option value="Principal">Dépôt Principal</option>
                  <option value="Production">Stock Production</option>
                  <option value="Transit">Zone Transit</option>
                  <option value="Magasin">Magasin Vente</option>
                </select>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-1">
                <label class="text-[9px] font-black uppercase text-slate-400 tracking-widest font-poppins">Désignation</label>
                <input v-model="form.name" class="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-transparent focus:border-amani-primary rounded-lg text-[10px] font-black uppercase tracking-tighter outline-none dark:text-white" />
              </div>
              <div class="space-y-1">
                <label class="text-[9px] font-black uppercase text-slate-400 tracking-widest font-poppins">Statut</label>
                <select v-model="form.statut" class="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-transparent focus:border-amani-primary rounded-lg text-[10px] font-black uppercase tracking-widest outline-none dark:text-white appearance-none cursor-pointer">
                  <option value="disponible">Disponible</option>
                  <option value="loue">Loué</option>
                  <option value="alloue">Alloué</option>
                  <option value="indisponible">Indisponible</option>
                </select>
              </div>
            </div>
          </div>
          <footer class="p-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-3 shrink-0">
            <button @click="closeModal" class="px-4 py-2.5 bg-white dark:bg-slate-800 text-slate-400 rounded-lg text-[9px] font-black uppercase tracking-widest hover:text-rose-500 transition-all font-poppins">Annuler</button>
            <button @click="saveImmobilier" :disabled="!form.code || !form.name" class="px-6 py-2.5 bg-amani-primary text-white rounded-lg text-[10px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all font-poppins flex items-center gap-2 disabled:opacity-30">
              <Save class="w-3.5 h-3.5" /> {{ modalMode === 'create' ? 'Créer' : 'Sauvegarder' }}
            </button>
          </footer>
        </div>
      </template>
    </Modal>

    <Modal v-if="showLifecycleModal" @close="showLifecycleModal = false">
      <template #body>
        <div class="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-300">
          <header class="p-4" :class="lifecycleAction === 'louer' ? 'bg-amber-500' : lifecycleAction === 'allouer' ? 'bg-blue-500' : lifecycleAction === 'indisponibiliser' ? 'bg-rose-500' : 'bg-emerald-500'">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-black uppercase tracking-tighter font-poppins text-white">{{ lifecycleAction === 'louer' ? 'Location' : lifecycleAction === 'allouer' ? 'Allocation' : lifecycleAction === 'indisponibiliser' ? 'Indisponibiliser' : 'Disponibiliser' }}</h3>
              <button @click="showLifecycleModal = false" class="p-1.5 bg-white/10 rounded-lg transition-all"><X class="w-4 h-4 text-white" /></button>
            </div>
          </header>
          <div class="p-4 space-y-4">
            <div class="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-100 dark:border-slate-700">
              <p class="text-xs font-black text-slate-900 dark:text-white font-poppins">{{ lifecycleImmo?.name }}</p>
              <p class="text-[9px] text-amani-primary/60 font-black uppercase tracking-wider mt-0.5">{{ lifecycleImmo?.code }}</p>
            </div>
            <div v-if="lifecycleAction === 'louer'" class="space-y-3">
              <div class="space-y-1">
                <label class="text-[9px] font-black uppercase text-slate-400 tracking-widest font-poppins">Facture de Location</label>
                <input v-model="lifecycleForm.facture" class="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-transparent focus:border-amber-500 rounded-lg text-[10px] font-black uppercase tracking-widest outline-none dark:text-white" />
              </div>
              <div class="space-y-1">
                <label class="text-[9px] font-black uppercase text-slate-400 tracking-widest font-poppins">Loué Jusqu'au</label>
                <input type="date" v-model="lifecycleForm.date_fin" class="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-transparent focus:border-amber-500 rounded-lg text-[10px] font-black uppercase tracking-widest outline-none dark:text-white" />
              </div>
            </div>
            <div v-if="lifecycleAction === 'allouer'" class="space-y-1">
              <label class="text-[9px] font-black uppercase text-slate-400 tracking-widest font-poppins">Alloué à (Fournisseur)</label>
              <input v-model="lifecycleForm.alloue_a" class="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-transparent focus:border-blue-500 rounded-lg text-[10px] font-black uppercase tracking-widest outline-none dark:text-white" />
            </div>
            <div v-if="lifecycleAction === 'indisponibiliser'" class="p-3 bg-rose-500/5 rounded-lg border border-rose-500/20">
              <p class="text-[10px] font-black uppercase text-rose-500 font-poppins">Marquer indisponible après la location.</p>
            </div>
            <div v-if="lifecycleAction === 'disponibiliser'" class="p-3 bg-emerald-500/5 rounded-lg border border-emerald-500/20">
              <p class="text-[10px] font-black uppercase text-emerald-500 font-poppins">Libérer après livraison fournisseur.</p>
            </div>
          </div>
          <footer class="p-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-3 shrink-0">
            <button @click="showLifecycleModal = false" class="px-4 py-2.5 bg-white dark:bg-slate-800 text-slate-400 rounded-lg text-[9px] font-black uppercase tracking-widest hover:text-rose-500 transition-all font-poppins">Annuler</button>
            <button @click="confirmLifecycle" class="px-6 py-2.5 rounded-lg text-[10px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all font-poppins flex items-center gap-2 disabled:opacity-30"
              :class="lifecycleAction === 'louer' ? 'bg-amber-500 text-white' : lifecycleAction === 'allouer' ? 'bg-blue-500 text-white' : lifecycleAction === 'indisponibiliser' ? 'bg-rose-500 text-white' : 'bg-emerald-500 text-white'">
              <Save class="w-3.5 h-3.5" /> Confirmer
            </button>
          </footer>
        </div>
      </template>
    </Modal>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import Modal from '@/components/profile/Modal.vue'
import { useStockageStore, type ImmobilierEtendu, type ImmoStatut } from '@/composables/useStockageStore'
import { PlusCircle, Edit3, Save, X } from 'lucide-vue-next'

const store = useStockageStore()
const { immobiliersEtendus, updateImmoStatut } = store

const statutCards = [
  { key: 'disponible' as ImmoStatut, label: 'Disponibles', dot: 'bg-emerald-500', text: 'text-emerald-500' },
  { key: 'loue' as ImmoStatut, label: 'Loués', dot: 'bg-amber-500', text: 'text-amber-500' },
  { key: 'alloue' as ImmoStatut, label: 'Alloués', dot: 'bg-blue-500', text: 'text-blue-500' },
  { key: 'indisponible' as ImmoStatut, label: 'Indisponibles', dot: 'bg-rose-500', text: 'text-rose-500' },
]

const immosParStatut = (s: ImmoStatut) => immobiliersEtendus.value.filter(i => i.statut === s)

const showModal = ref(false)
const showLifecycleModal = ref(false)
const modalMode = ref<'create' | 'edit'>('create')
const lifecycleAction = ref<'louer' | 'allouer' | 'indisponibiliser' | 'disponibiliser'>('louer')
const lifecycleImmo = ref<ImmobilierEtendu | null>(null)
const lifecycleForm = ref({ facture: '', date_fin: '', alloue_a: '' })

const defaultForm = { code: '', name: '', type: 'Principal', article_count: 0, statut: 'disponible' as ImmoStatut }
const form = ref<ImmobilierEtendu>({ ...defaultForm, capacite_volume: 0, capacite_poids: 0 } as ImmobilierEtendu)

const isFormValid = computed(() => form.value.code && form.value.name)

function getTypeClass(type: string) {
  const map: Record<string, string> = {
    Principal: 'bg-amani-primary/10 text-amani-primary border-amani-primary/20',
    Production: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
    Transit: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
    Magasin: 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20',
  }
  return map[type] || 'bg-slate-100 text-slate-400 border-slate-200'
}

function statutClass(s: ImmoStatut) {
  const map: Record<ImmoStatut, string> = {
    disponible: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
    loue: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
    alloue: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    indisponible: 'bg-rose-500/10 text-rose-500 border-rose-500/20',
  }
  return map[s]
}

function statutDot(s: ImmoStatut) {
  const map: Record<ImmoStatut, string> = { disponible: 'bg-emerald-500', loue: 'bg-amber-500', alloue: 'bg-blue-500', indisponible: 'bg-rose-500' }
  return map[s]
}

function statutLabel(s: ImmoStatut) {
  const map: Record<ImmoStatut, string> = { disponible: 'Disponible', loue: 'Loué', alloue: 'Alloué', indisponible: 'Indisponible' }
  return map[s]
}

function openModal(mode: 'create' | 'edit', item: ImmobilierEtendu | null = null) {
  modalMode.value = mode
  form.value = mode === 'create' ? { code: '', name: '', type: 'Principal', article_count: 0, statut: 'disponible', capacite_volume: 0, capacite_poids: 0 } as ImmobilierEtendu : JSON.parse(JSON.stringify(item))
  showModal.value = true
}

function closeModal() { showModal.value = false }

function saveImmobilier() {
  if (!isFormValid.value) return
  if (modalMode.value === 'create') {
    if (immobiliersEtendus.value.some(im => im.code === form.value.code)) { alert('Code déjà utilisé.'); return }
    immobiliersEtendus.value.push({ ...form.value })
  } else {
    const idx = immobiliersEtendus.value.findIndex(im => im.code === form.value.code)
    if (idx >= 0) immobiliersEtendus.value[idx] = { ...form.value }
  }
  closeModal()
}

function louer(immo: ImmobilierEtendu) {
  lifecycleAction.value = 'louer'; lifecycleImmo.value = immo
  lifecycleForm.value = { facture: `FAC-LOC-${Date.now()}`, date_fin: '2026-12-31', alloue_a: '' }
  showLifecycleModal.value = true
}

function allouer(immo: ImmobilierEtendu) {
  lifecycleAction.value = 'allouer'; lifecycleImmo.value = immo
  lifecycleForm.value = { facture: '', date_fin: '', alloue_a: 'Fournisseur ' }
  showLifecycleModal.value = true
}

function indisponibiliser(immo: ImmobilierEtendu) {
  lifecycleAction.value = 'indisponibiliser'; lifecycleImmo.value = immo
  showLifecycleModal.value = true
}

function disponibiliser(immo: ImmobilierEtendu) {
  lifecycleAction.value = 'disponibiliser'; lifecycleImmo.value = immo
  showLifecycleModal.value = true
}

function confirmLifecycle() {
  if (!lifecycleImmo.value) return
  switch (lifecycleAction.value) {
    case 'louer': updateImmoStatut(lifecycleImmo.value.code, 'loue', { facture_liee: lifecycleForm.value.facture, loue_jusque: lifecycleForm.value.date_fin }); break
    case 'allouer': updateImmoStatut(lifecycleImmo.value.code, 'alloue', { alloue_a: lifecycleForm.value.alloue_a }); break
    case 'indisponibiliser': updateImmoStatut(lifecycleImmo.value.code, 'indisponible'); break
    case 'disponibiliser': updateImmoStatut(lifecycleImmo.value.code, 'disponible', { alloue_a: undefined }); break
  }
  showLifecycleModal.value = false
}
</script>
