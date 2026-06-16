<template>
  <div class="p-8 space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
    <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
      <div>
        <h1 class="text-4xl font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none">
          Stock en <span class="text-amani-primary">Livraison</span>
        </h1>
        <p class="text-[11px] text-slate-400 uppercase font-black tracking-[0.4em] mt-3 font-poppins flex items-center gap-3">
          <span class="w-2 h-2 bg-amani-primary rounded-full animate-pulse shadow-[0_0_8px_#3F5EB5]"></span>
          Marchandises, Produits Finis &amp; Immobilier
        </p>
      </div>
      <button @click="openNewLivraison"
        class="px-10 py-5 bg-amani-primary text-white rounded-2xl text-[11px] font-black uppercase tracking-[0.3em] shadow-3xl shadow-amani-primary/20 hover:scale-105 transition-all active:scale-95 flex items-center gap-4 font-poppins">
        <PlusCircle class="w-5 h-5" /> Nouvelle Livraison
      </button>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div v-for="cat in livraisonCategories" :key="cat.key"
        class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-8 rounded-3xl border border-white dark:border-slate-800 shadow-3xl">
        <div class="flex items-center gap-4 mb-6">
          <div class="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg" :class="cat.bg">
            <component :is="cat.icon" class="w-7 h-7" :class="cat.color" />
          </div>
          <div>
            <p class="text-lg font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins">{{ cat.label }}</p>
            <p class="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">{{ itemsParCategorie(cat.key).length }} lignes</p>
          </div>
        </div>
        <p class="text-5xl font-black font-poppins text-slate-900 dark:text-white">{{ totalQteParCategorie(cat.key) }}</p>
      </div>
    </div>

    <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-3xl border border-white dark:border-slate-800 shadow-3xl overflow-hidden">
      <div class="p-8 border-b border-slate-50 dark:border-slate-800 flex items-center gap-4 bg-slate-50/50 dark:bg-slate-950/50">
        <div class="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center shadow-lg"><Truck class="w-6 h-6" /></div>
        <div>
          <h2 class="text-xl font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins">Bons de Livraison</h2>
          <p class="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">{{ livraisons.length }} BL clients</p>
        </div>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="text-slate-400 text-[10px] font-black uppercase tracking-widest bg-slate-50/20 border-b border-slate-100 dark:border-slate-800 font-poppins">
              <th class="p-8">BL</th>
              <th class="p-8">Client</th>
              <th class="p-8">Date</th>
              <th class="p-8">Catégorie</th>
              <th class="p-8">Produit</th>
              <th class="p-8 text-right">Qté</th>
              <th class="p-8 text-center">Doc.</th>
              <th class="p-8 text-center">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
            <tr v-for="liv in livraisons" :key="liv.id" class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all">
              <td class="p-8">
                <p class="text-sm font-black text-slate-900 dark:text-white font-poppins group-hover:text-amani-primary transition-colors">{{ liv.bl_ref }}</p>
              </td>
              <td class="p-8"><span class="text-xs font-black text-slate-500 uppercase">{{ liv.client }}</span></td>
              <td class="p-8"><span class="text-xs font-black text-slate-400">{{ liv.date }}</span></td>
              <td class="p-8">
                <span :class="catClass(liv.categorie)" class="px-4 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest border font-poppins">{{ liv.categorie }}</span>
              </td>
              <td class="p-8"><span class="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-white font-poppins">{{ liv.produit_ref }}</span></td>
              <td class="p-8 text-right"><span class="text-lg font-black font-poppins text-slate-900 dark:text-white">{{ liv.quantite }}</span></td>
              <td class="p-8 text-center">
                <button @click="voirDocuments(liv)" class="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-400 rounded-lg text-[9px] font-black uppercase tracking-widest hover:text-amani-primary transition-all border border-slate-100 dark:border-slate-700 flex items-center gap-2 mx-auto">
                  <FileText class="w-4 h-4" /> {{ (store.documentsStockage.value.filter(d => d.mouvement_id === liv.id).length) }}
                </button>
              </td>
              <td class="p-8 text-center">
                <div class="flex items-center justify-center gap-2">
                  <button @click="annexerDocument(liv)" class="px-4 py-2 bg-emerald-500/10 text-emerald-500 rounded-lg text-[9px] font-black uppercase tracking-widest hover:bg-emerald-500 hover:text-white transition-all border border-emerald-500/20 flex items-center gap-2">
                    <Plus class="w-4 h-4" /> Doc
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <Modal v-if="showModal" @close="closeModal">
      <template #body>
        <div class="relative w-full max-w-3xl bg-white dark:bg-slate-900 rounded-3xl shadow-4xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-500">
          <header class="p-8 bg-slate-950 text-white flex justify-between items-center shrink-0">
            <div class="flex items-center gap-6">
              <div class="w-14 h-14 bg-amani-primary rounded-2xl flex items-center justify-center shadow-3xl"><Truck class="w-8 h-8" /></div>
              <div><h3 class="text-2xl font-black uppercase tracking-tighter font-poppins leading-none">{{ modalMode === 'new' ? 'Nouvelle' : 'Document pour' }} <span class="text-amani-primary">Livraison</span></h3></div>
            </div>
            <button @click="closeModal" class="p-4 hover:bg-white/10 rounded-2xl transition-all"><X class="w-8 h-8" /></button>
          </header>
          <div v-if="modalMode === 'new'" class="p-10 space-y-8">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div class="space-y-3">
                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Réf. BL</label>
                <input v-model="form.bl_ref" class="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-xs font-black uppercase tracking-widest outline-none shadow-inner dark:text-white" />
              </div>
              <div class="space-y-3">
                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Client</label>
                <input v-model="form.client" class="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-xs font-black uppercase tracking-widest outline-none shadow-inner dark:text-white" />
              </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div class="space-y-3">
                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Catégorie</label>
                <select v-model="form.categorie" class="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-xs font-black uppercase tracking-widest outline-none shadow-inner dark:text-white appearance-none cursor-pointer">
                  <option v-for="cat in livraisonCategories" :key="cat.key" :value="cat.key">{{ cat.label }}</option>
                </select>
              </div>
              <div class="space-y-3">
                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Produit</label>
                <select v-model="form.produit_ref" class="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-xs font-black uppercase tracking-widest outline-none shadow-inner dark:text-white appearance-none cursor-pointer">
                  <option v-for="p in stockStore.stockLevels.value" :key="p.ref" :value="p.ref">{{ p.ref }}</option>
                </select>
              </div>
            </div>
            <div class="space-y-3">
              <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Quantité</label>
              <input type="number" v-model.number="form.quantite" class="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-lg font-black font-poppins text-amani-primary outline-none shadow-inner" />
            </div>
          </div>
          <div v-else class="p-10 space-y-6">
            <div class="space-y-3">
              <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Type de Document</label>
              <select v-model="docForm.type" class="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-xs font-black uppercase tracking-widest outline-none shadow-inner dark:text-white appearance-none cursor-pointer">
                <option value="bon_livraison_client">Bon de Livraison Client</option>
                <option value="interchange">Interchange (Tiers)</option>
                <option value="bon_reception">Bon de Réception Tiers</option>
              </select>
            </div>
            <div class="space-y-3">
              <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Référence Document</label>
              <input v-model="docForm.reference" class="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-xs font-black uppercase tracking-widest outline-none shadow-inner dark:text-white" />
            </div>
            <div class="space-y-3">
              <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Tiers (si applicable)</label>
              <input v-model="docForm.tiers" class="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-xs font-black uppercase tracking-widest outline-none shadow-inner dark:text-white" />
            </div>
          </div>
          <footer class="p-8 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-6 shrink-0">
            <button @click="closeModal" class="px-10 py-5 bg-white dark:bg-slate-800 text-slate-400 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:text-rose-500 transition-all font-poppins">Annuler</button>
            <button @click="modalMode === 'new' ? saveLivraison() : saveDocument()" :disabled="modalMode === 'new' ? (!form.bl_ref || !form.client || !form.quantite) : (!docForm.type || !docForm.reference)"
              class="px-14 py-5 bg-amani-primary text-white rounded-2xl text-[11px] font-black uppercase tracking-[0.4em] shadow-3xl shadow-amani-primary/40 hover:scale-105 active:scale-95 transition-all font-poppins flex items-center gap-4 disabled:opacity-30">
              <Save class="w-6 h-6" /> {{ modalMode === 'new' ? 'Créer Livraison' : 'Annexer Document' }}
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
import { useStockageStore, stockCategoryLabels, stockCategoryColors } from '@/composables/useStockageStore'
import { useStockStore } from '@/composables/useStockStore'
import { PlusCircle, Truck, Package, Building2, FileText, Save, X, Plus } from 'lucide-vue-next'

const store = useStockageStore()
const stockStore = useStockStore()

const livraisonCategories = [
  { key: 'marchandises', label: 'Marchandises', icon: Package, bg: 'bg-blue-500/10', color: 'text-blue-500' },
  { key: 'produit_fini', label: 'Produits Finis', icon: Package, bg: 'bg-emerald-500/10', color: 'text-emerald-500' },
  { key: 'immobilier', label: 'Immobilier', icon: Building2, bg: 'bg-rose-500/10', color: 'text-rose-500' },
]

interface Livraison {
  id: string; bl_ref: string; client: string; date: string
  categorie: string; produit_ref: string; quantite: number
}

const livraisons = ref<Livraison[]>([
  { id: 'LIV-001', bl_ref: 'BL-2026-001', client: 'Client A', date: '2026-06-15', categorie: 'marchandises', produit_ref: 'COMP-102', quantite: 200 },
  { id: 'LIV-002', bl_ref: 'BL-2026-002', client: 'Client B', date: '2026-06-16', categorie: 'produit_fini', produit_ref: 'P-FIN-Z', quantite: 75 },
])

const showModal = ref(false)
const modalMode = ref<'new' | 'doc'>('new')
const currentLivId = ref('')
const form = ref({ bl_ref: '', client: '', categorie: 'marchandises', produit_ref: '', quantite: 0, date: new Date().toISOString().slice(0, 10) })
const docForm = ref({ type: 'bon_livraison_client', reference: '', tiers: '', date: new Date().toISOString().slice(0, 10) })

const itemsParCategorie = (key: string) => livraisons.value.filter(l => l.categorie === key)
const totalQteParCategorie = (key: string) => itemsParCategorie(key).reduce((s, l) => s + l.quantite, 0)
const catClass = (key: string) => stockCategoryColors[key as keyof typeof stockCategoryColors] || 'bg-slate-100 text-slate-400'

function openNewLivraison() {
  modalMode.value = 'new'
  form.value = { bl_ref: 'BL-' + Date.now(), client: '', categorie: 'marchandises', produit_ref: '', quantite: 0, date: new Date().toISOString().slice(0, 10) }
  showModal.value = true
}

function annexerDocument(liv: Livraison) {
  modalMode.value = 'doc'; currentLivId.value = liv.id
  docForm.value = { type: 'bon_livraison_client', reference: '', tiers: '', date: new Date().toISOString().slice(0, 10) }
  showModal.value = true
}

function voirDocuments(liv: Livraison) {
  const docs = store.documentsStockage.value.filter(d => d.mouvement_id === liv.id)
  const msg = docs.length ? docs.map(d => d.type + ': ' + d.reference).join('\n') : 'Aucun document annexe'
  alert(msg)
}

function closeModal() { showModal.value = false }

function saveLivraison() {
  livraisons.value.push({ ...form.value, id: 'LIV-' + Date.now() })
  closeModal()
}

function saveDocument() {
  store.addDocument({ id: 'DOC-' + Date.now(), type: docForm.value.type as any, reference: docForm.value.reference, mouvement_id: currentLivId.value, date: docForm.value.date, tiers: docForm.value.tiers || undefined })
  alert('Document annexé avec succès')
  closeModal()
}
</script>

<style scoped>
.shadow-3xl { box-shadow: 0 35px 60px -15px rgba(0, 0, 0, 0.3); }
.shadow-4xl { box-shadow: 0 50px 100px -20px rgba(0, 0, 0, 0.4); }
</style>
