<template>
  <div class="p-8 space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
    <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
      <div>
        <h1 class="text-4xl font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none">
          Besoins <span class="text-amani-primary">Stockage</span>
        </h1>
        <p class="text-[11px] text-slate-400 uppercase font-black tracking-[0.4em] mt-3 font-poppins flex items-center gap-3">
          <span class="w-2 h-2 bg-amani-primary rounded-full animate-pulse shadow-[0_0_8px_#3F5EB5]"></span>
          Approvisionnement & Livraison par plan et point géographique
        </p>
      </div>
      <button @click="openModal"
        class="px-10 py-5 bg-amani-primary text-white rounded-2xl text-[11px] font-black uppercase tracking-[0.3em] shadow-3xl shadow-amani-primary/20 hover:scale-105 transition-all active:scale-95 flex items-center gap-4 font-poppins">
        <PlusCircle class="w-5 h-5" /> Nouveau Besoin
      </button>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
      <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-8 rounded-3xl border border-white dark:border-slate-800 shadow-3xl">
        <p class="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-3 font-poppins">Total Besoins</p>
        <p class="text-5xl font-black font-poppins text-slate-900 dark:text-white">{{ besoinsStockage.length }}</p>
      </div>
      <div class="bg-emerald-500/5 p-8 rounded-3xl border border-emerald-500/20 shadow-3xl">
        <p class="text-[10px] font-black uppercase text-emerald-500 tracking-widest mb-3 font-poppins">Approvisionnement</p>
        <p class="text-5xl font-black font-poppins text-emerald-500">{{ besoinsParType('approvisionnement').length }}</p>
      </div>
      <div class="bg-amani-primary/5 p-8 rounded-3xl border border-amani-primary/20 shadow-3xl">
        <p class="text-[10px] font-black uppercase text-amani-primary tracking-widest mb-3 font-poppins">Livraison</p>
        <p class="text-5xl font-black font-poppins text-amani-primary">{{ besoinsParType('livraison').length }}</p>
      </div>
    </div>

    <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-3xl border border-white dark:border-slate-800 shadow-3xl overflow-hidden">
      <div class="p-8 border-b border-slate-50 dark:border-slate-800 flex items-center gap-4 bg-slate-50/50 dark:bg-slate-950/50">
        <div class="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center shadow-lg"><ClipboardList class="w-6 h-6" /></div>
        <div>
          <h2 class="text-xl font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins">Liste des Besoins</h2>
          <p class="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">Plan → Point → Besoin → Projet</p>
        </div>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="text-slate-400 text-[10px] font-black uppercase tracking-widest bg-slate-50/20 border-b border-slate-100 dark:border-slate-800 font-poppins">
              <th class="p-8">Plan</th>
              <th class="p-8">Point Géo.</th>
              <th class="p-8">Type</th>
              <th class="p-8">Produit</th>
              <th class="p-8 text-right">Quantité</th>
              <th class="p-8">Projet</th>
              <th class="p-8 text-center">Statut</th>
              <th class="p-8 text-center">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
            <tr v-for="b in besoinsStockage" :key="b.id" class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all">
              <td class="p-8"><span class="text-xs font-black text-slate-700 dark:text-slate-300">{{ planNom(b.plan_id) }}</span></td>
              <td class="p-8"><span class="text-xs font-black text-slate-500">{{ b.point_id || '—' }}</span></td>
              <td class="p-8">
                <span :class="b.type === 'approvisionnement' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-amani-primary/10 text-amani-primary border-amani-primary/20'"
                  class="px-4 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest border font-poppins">
                  {{ b.type === 'approvisionnement' ? 'Approvisionnement' : 'Livraison' }}
                </span>
              </td>
              <td class="p-8"><span class="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-white font-poppins">{{ b.produit_ref }}</span></td>
              <td class="p-8 text-right"><span class="text-lg font-black font-poppins text-slate-900 dark:text-white">{{ b.quantite.toLocaleString() }}</span></td>
              <td class="p-8"><span class="text-xs font-black text-slate-500">{{ b.projet }}</span></td>
              <td class="p-8 text-center">
                <span :class="b.statut === 'ouvert' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' : b.statut === 'en_cours' ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'"
                  class="px-4 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest border font-poppins">
                  {{ b.statut }}
                </span>
              </td>
              <td class="p-8 text-center">
                <div class="flex items-center justify-center gap-2">
                  <button @click="changerStatut(b)" class="px-4 py-2 bg-amani-primary/10 text-amani-primary rounded-lg text-[9px] font-black uppercase tracking-widest hover:bg-amani-primary hover:text-white transition-all border border-amani-primary/20">
                    Avancer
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
              <div class="w-14 h-14 bg-amani-primary rounded-2xl flex items-center justify-center shadow-3xl"><ClipboardList class="w-8 h-8" /></div>
              <div><h3 class="text-2xl font-black uppercase tracking-tighter font-poppins leading-none">Nouveau <span class="text-amani-primary">Besoin</span></h3></div>
            </div>
            <button @click="closeModal" class="p-4 hover:bg-white/10 rounded-2xl transition-all"><X class="w-8 h-8" /></button>
          </header>
          <div class="p-10 space-y-8">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div class="space-y-3">
                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Plan de Stockage</label>
                <select v-model="form.plan_id" class="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-xs font-black uppercase tracking-widest outline-none shadow-inner dark:text-white appearance-none cursor-pointer">
                  <option value="">Sélectionner un plan...</option>
                  <option v-for="p in plansStockage" :key="p.id" :value="p.id">{{ p.nom }}</option>
                  <option v-for="p in plansGeneraux" :key="p.id" :value="p.id">{{ p.nom }}</option>
                </select>
              </div>
              <div class="space-y-3">
                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Point Géographique</label>
                <select v-model="form.point_id" class="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-xs font-black uppercase tracking-widest outline-none shadow-inner dark:text-white appearance-none cursor-pointer">
                  <option value="">Optionnel...</option>
                  <option v-for="it in itineraires" :key="it.id" :value="it.id">{{ it.nom }}</option>
                </select>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div class="space-y-3">
                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Type</label>
                <select v-model="form.type" class="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-xs font-black uppercase tracking-widest outline-none shadow-inner dark:text-white appearance-none cursor-pointer">
                  <option value="approvisionnement">Approvisionnement</option>
                  <option value="livraison">Livraison</option>
                </select>
              </div>
              <div class="space-y-3">
                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Produit</label>
                <select v-model="form.produit_ref" class="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-xs font-black uppercase tracking-widest outline-none shadow-inner dark:text-white appearance-none cursor-pointer">
                  <option value="">Sélectionner...</option>
                  <option v-for="p in stockStore.stockLevels.value" :key="p.ref" :value="p.ref">{{ p.ref }} — {{ p.name }}</option>
                </select>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div class="space-y-3">
                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Quantité</label>
                <input type="number" v-model.number="form.quantite" class="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-lg font-black font-poppins text-amani-primary outline-none shadow-inner" />
              </div>
              <div class="space-y-3">
                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Projet</label>
                <input v-model="form.projet" placeholder="Ex: PROJ-2026-001" class="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-xs font-black uppercase tracking-widest outline-none shadow-inner dark:text-white" />
              </div>
            </div>
          </div>
          <footer class="p-8 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-6 shrink-0">
            <button @click="closeModal" class="px-10 py-5 bg-white dark:bg-slate-800 text-slate-400 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:text-rose-500 transition-all font-poppins">Annuler</button>
            <button @click="saveBesoin" :disabled="!form.plan_id || !form.produit_ref || !form.quantite"
              class="px-14 py-5 bg-amani-primary text-white rounded-2xl text-[11px] font-black uppercase tracking-[0.4em] shadow-3xl shadow-amani-primary/40 hover:scale-105 active:scale-95 transition-all font-poppins flex items-center gap-4 disabled:opacity-30">
              <Save class="w-6 h-6" /> Créer le Besoin
            </button>
          </footer>
        </div>
      </template>
    </Modal>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Modal from '@/components/profile/Modal.vue'
import { useStockageStore, type BesoinStockage } from '@/composables/useStockageStore'
import { useStockStore } from '@/composables/useStockStore'
import { PlusCircle, ClipboardList, Save, X } from 'lucide-vue-next'

const store = useStockageStore()
const stockStore = useStockStore()
const { plansGeneraux, plansStockage, itineraires, besoinsStockage, addBesoin, updateBesoin } = store

const showModal = ref(false)
const form = ref<BesoinStockage>({ id: '', plan_id: '', point_id: '', type: 'approvisionnement', produit_ref: '', quantite: 0, projet: '', statut: 'ouvert' })

const planNom = (id) => {
  const p = plansGeneraux.value.find(pg => pg.id === id) || plansStockage.value.find(ps => ps.id === id)
  return p?.nom || id
}

const besoinsParType = (type) => besoinsStockage.value.filter(b => b.type === type)

function openModal() {
  form.value = { id: `B-${Date.now()}`, plan_id: '', point_id: '', type: 'approvisionnement', produit_ref: '', quantite: 0, projet: '', statut: 'ouvert' }
  showModal.value = true
}

function closeModal() { showModal.value = false }

function saveBesoin() {
  addBesoin({ ...form.value })
  closeModal()
}

function changerStatut(b) {
  const next = { ouvert: 'en_cours', en_cours: 'satisfait', satisfait: 'ouvert' }
  updateBesoin(b.id, { statut: next[b.statut] as 'ouvert' | 'en_cours' | 'satisfait' })
}
</script>

<style scoped>
.shadow-3xl { box-shadow: 0 35px 60px -15px rgba(0, 0, 0, 0.3); }
.shadow-4xl { box-shadow: 0 50px 100px -20px rgba(0, 0, 0, 0.4); }
</style>
