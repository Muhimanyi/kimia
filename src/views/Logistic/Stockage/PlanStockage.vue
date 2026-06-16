<template>
  <div class="p-8 space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
    <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
      <div>
        <h1 class="text-4xl font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none">
          Plans de <span class="text-amani-primary">Stockage</span>
        </h1>
        <p class="text-[11px] text-slate-400 uppercase font-black tracking-[0.4em] mt-3 font-poppins flex items-center gap-3">
          <span class="w-2 h-2 bg-amani-primary rounded-full animate-pulse shadow-[0_0_8px_#3F5EB5]"></span>
          Capacité géographique, catégorisation & itinéraires
        </p>
      </div>
      <button @click="openModal"
        class="px-10 py-5 bg-amani-primary text-white rounded-2xl text-[11px] font-black uppercase tracking-[0.3em] shadow-3xl shadow-amani-primary/20 hover:scale-105 transition-all active:scale-95 flex items-center gap-4 font-poppins">
        <PlusCircle class="w-5 h-5" /> Nouveau Plan
      </button>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-10">
      <div v-for="zone in zonesGeographiques" :key="zone.id"
        class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-3xl border border-white dark:border-slate-800 shadow-3xl overflow-hidden relative">
        <div class="absolute inset-0 bg-gradient-to-br from-amani-primary/[0.02] to-transparent pointer-events-none"></div>
        <div class="p-8 border-b border-slate-50 dark:border-slate-800 relative z-10">
          <div class="flex items-center gap-4">
            <div class="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center shadow-lg">
              <MapPin class="w-6 h-6" />
            </div>
            <div>
              <h2 class="text-lg font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins">{{ zone.nom }}</h2>
              <p class="text-[10px] text-amani-primary/60 font-black uppercase tracking-widest mt-1">{{ zone.id }}</p>
            </div>
          </div>
        </div>

        <div class="p-8 space-y-6 relative z-10">
          <div class="grid grid-cols-2 gap-6">
            <div class="bg-slate-50 dark:bg-slate-800 p-5 rounded-2xl">
              <p class="text-[9px] font-black uppercase text-slate-400 tracking-widest mb-2">Volume</p>
              <div class="flex items-end gap-2">
                <p class="text-2xl font-black font-poppins text-slate-900 dark:text-white">{{ zone.volume_utilise.toLocaleString() }} / {{ zone.capacite_volume.toLocaleString() }}</p>
                <span class="text-[9px] font-black text-slate-400 mb-1">m³</span>
              </div>
              <div class="mt-3 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                <div class="h-full bg-amani-primary rounded-full transition-all" :style="{ width: Math.min(100, (zone.volume_utilise / zone.capacite_volume) * 100) + '%' }"></div>
              </div>
            </div>
            <div class="bg-slate-50 dark:bg-slate-800 p-5 rounded-2xl">
              <p class="text-[9px] font-black uppercase text-slate-400 tracking-widest mb-2">Poids</p>
              <div class="flex items-end gap-2">
                <p class="text-2xl font-black font-poppins text-slate-900 dark:text-white">{{ zone.poids_utilise.toLocaleString() }} / {{ zone.capacite_poids.toLocaleString() }}</p>
                <span class="text-[9px] font-black text-slate-400 mb-1">kg</span>
              </div>
              <div class="mt-3 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                <div class="h-full bg-amani-accent rounded-full transition-all" :style="{ width: Math.min(100, (zone.poids_utilise / zone.capacite_poids) * 100) + '%' }"></div>
              </div>
            </div>
          </div>

          <div v-if="plansParZone(zone.id).length" class="space-y-3">
            <p class="text-[9px] font-black uppercase text-slate-400 tracking-widest font-poppins">Plans associés</p>
            <div v-for="p in plansParZone(zone.id)" :key="p.id"
              class="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700 flex items-center justify-between">
              <div>
                <p class="text-xs font-black text-slate-800 dark:text-white font-poppins">{{ p.nom }}</p>
                <p class="text-[9px] text-slate-400 font-black uppercase tracking-widest mt-1">{{ p.produits.length }} produits • Vol: {{ p.volume_total }} m³ • Pds: {{ p.poids_total }} kg</p>
              </div>
              <span v-if="p.itineraire_id" class="text-[9px] font-black text-emerald-500 uppercase tracking-widest">Itinéraire lié</span>
            </div>
          </div>
          <p v-else class="text-[11px] text-slate-400 font-black uppercase tracking-widest text-center py-4">Aucun plan pour cette zone</p>
        </div>
      </div>
    </div>

    <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-3xl border border-white dark:border-slate-800 shadow-3xl overflow-hidden">
      <div class="p-8 border-b border-slate-50 dark:border-slate-800 flex items-center gap-4 bg-slate-50/50 dark:bg-slate-950/50">
        <div class="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center shadow-lg shadow-slate-900/20">
          <ClipboardList class="w-6 h-6" />
        </div>
        <div>
          <h2 class="text-xl font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins">Plans Configurés</h2>
          <p class="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">{{ plansStockage.length }} plans enregistrés</p>
        </div>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="text-slate-400 text-[10px] font-black uppercase tracking-widest bg-slate-50/20 border-b border-slate-100 dark:border-slate-800 font-poppins">
              <th class="p-8">Plan</th>
              <th class="p-8">Zone</th>
              <th class="p-8 text-right">Produits</th>
              <th class="p-8 text-right">Volume</th>
              <th class="p-8 text-right">Poids</th>
              <th class="p-8 text-center">Itinéraire</th>
              <th class="p-8 text-right">Besoin</th>
              <th class="p-8 text-center">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
            <tr v-for="p in plansStockage" :key="p.id" class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all">
              <td class="p-8">
                <p class="text-sm font-black text-slate-900 dark:text-white font-poppins group-hover:text-amani-primary transition-colors">{{ p.nom }}</p>
                <p class="text-[10px] text-amani-primary/60 font-black uppercase tracking-widest mt-1">{{ p.id }}</p>
              </td>
              <td class="p-8"><span class="text-xs font-black text-slate-500">{{ zoneNom(p.zone_id) }}</span></td>
              <td class="p-8 text-right"><span class="text-sm font-black font-poppins">{{ p.produits.length }}</span></td>
              <td class="p-8 text-right"><span class="text-sm font-black font-poppins text-slate-500">{{ p.volume_total.toLocaleString() }} m³</span></td>
              <td class="p-8 text-right"><span class="text-sm font-black font-poppins text-slate-500">{{ p.poids_total.toLocaleString() }} kg</span></td>
              <td class="p-8 text-center">
                <span v-if="p.itineraire_id" class="px-4 py-1.5 bg-emerald-500/10 text-emerald-500 rounded-lg text-[9px] font-black uppercase tracking-widest border border-emerald-500/20">
                  {{ p.itineraire_id }}
                </span>
                <span v-else class="text-[9px] text-slate-300 font-black uppercase">—</span>
              </td>
              <td class="p-8 text-right"><span class="text-lg font-black font-poppins text-amani-primary">{{ p.besoin_genere.toLocaleString() }}</span></td>
              <td class="p-8 text-center">
                <button @click="editPlan(p)" class="px-5 py-2 bg-white dark:bg-slate-800 text-slate-400 hover:text-amani-primary rounded-xl border border-slate-100 dark:border-slate-700 text-[9px] font-black uppercase tracking-widest transition-all"><Edit3 class="w-4 h-4 inline" /></button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <Modal v-if="showModal" @close="closeModal">
      <template #body>
        <div class="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-3xl shadow-4xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-500">
          <header class="p-8 bg-slate-950 text-white flex justify-between items-center shrink-0">
            <div class="flex items-center gap-6">
              <div class="w-14 h-14 bg-amani-primary rounded-2xl flex items-center justify-center shadow-3xl shadow-amani-primary/20"><ClipboardList class="w-8 h-8" /></div>
              <div><h3 class="text-2xl font-black uppercase tracking-tighter font-poppins leading-none">{{ editId ? 'Éditer' : 'Nouveau' }} <span class="text-amani-primary">Plan de Stockage</span></h3></div>
            </div>
            <button @click="closeModal" class="p-4 hover:bg-white/10 rounded-2xl transition-all"><X class="w-8 h-8" /></button>
          </header>
          <div class="p-10 space-y-8">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div class="space-y-3">
                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Nom</label>
                <input v-model="form.nom" class="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-xs font-black uppercase tracking-widest outline-none shadow-inner dark:text-white" />
              </div>
              <div class="space-y-3">
                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Zone Géographique</label>
                <select v-model="form.zone_id" class="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-xs font-black uppercase tracking-widest outline-none shadow-inner dark:text-white appearance-none cursor-pointer">
                  <option value="">Sélectionner...</option>
                  <option v-for="z in zonesGeographiques" :key="z.id" :value="z.id">{{ z.nom }}</option>
                </select>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div class="space-y-3">
                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Volume Total (m³)</label>
                <input type="number" v-model.number="form.volume_total" class="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-lg font-black font-poppins text-amani-primary outline-none shadow-inner" />
              </div>
              <div class="space-y-3">
                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Poids Total (kg)</label>
                <input type="number" v-model.number="form.poids_total" class="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-lg font-black font-poppins text-amani-primary outline-none shadow-inner" />
              </div>
            </div>

            <div class="space-y-3">
              <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Produits à stocker</label>
              <div class="flex flex-wrap gap-3">
                <span v-for="(pr, idx) in form.produits" :key="idx"
                  class="px-4 py-2 bg-amani-primary/10 text-amani-primary rounded-lg text-[9px] font-black uppercase tracking-widest flex items-center gap-2 border border-amani-primary/20">
                  {{ pr }}
                  <button @click="form.produits.splice(idx, 1)" class="hover:text-white transition-colors"><X class="w-3 h-3" /></button>
                </span>
              </div>
              <div class="flex gap-3">
                <select v-model="newProduct" class="flex-1 px-6 py-4 bg-white dark:bg-slate-900 border-2 border-transparent focus:border-amani-primary rounded-xl text-[11px] font-black uppercase tracking-widest outline-none shadow-sm dark:text-white">
                  <option value="">Ajouter un produit...</option>
                  <option v-for="p in stockStore.stockLevels.value" :key="p.ref" :value="p.ref">{{ p.ref }} — {{ p.name }}</option>
                </select>
                <button @click="ajouterProduit" class="px-6 py-4 bg-amani-primary text-white rounded-xl text-[9px] font-black uppercase tracking-widest hover:scale-105 transition-all">+</button>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div class="space-y-3">
                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Itinéraire associé</label>
                <select v-model="form.itineraire_id" class="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-xs font-black uppercase tracking-widest outline-none shadow-inner dark:text-white appearance-none cursor-pointer">
                  <option value="">Aucun</option>
                  <option v-for="it in itineraires" :key="it.id" :value="it.id">{{ it.nom }}</option>
                </select>
              </div>
              <div class="space-y-3">
                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Besoin Généré</label>
                <input type="number" v-model.number="form.besoin_genere" class="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-lg font-black font-poppins text-amani-primary outline-none shadow-inner" />
              </div>
            </div>
          </div>
          <footer class="p-8 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-6 shrink-0">
            <button @click="closeModal" class="px-10 py-5 bg-white dark:bg-slate-800 text-slate-400 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:text-rose-500 transition-all font-poppins">Annuler</button>
            <button @click="savePlan" :disabled="!form.nom || !form.zone_id" class="px-14 py-5 bg-amani-primary text-white rounded-2xl text-[11px] font-black uppercase tracking-[0.4em] shadow-3xl shadow-amani-primary/40 hover:scale-105 active:scale-95 transition-all font-poppins flex items-center gap-4 disabled:opacity-30">
              <Save class="w-6 h-6" /> {{ editId ? 'Sauvegarder' : 'Créer' }}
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
import { useStockageStore } from '@/composables/useStockageStore'
import { useStockStore } from '@/composables/useStockStore'
import { PlusCircle, MapPin, ClipboardList, Edit3, Save, X } from 'lucide-vue-next'

const store = useStockageStore()
const stockStore = useStockStore()
const { zonesGeographiques, plansStockage, itineraires, addPlanStockage, updatePlanStockage } = store

const showModal = ref(false)
const editId = ref('')
const newProduct = ref('')
const form = ref({ id: '', nom: '', zone_id: '', produits: [], capacite_volume: 0, capacite_poids: 0, volume_total: 0, poids_total: 0, itineraire_id: '', besoin_genere: 0 })

const zoneNom = (id) => zonesGeographiques.value.find(z => z.id === id)?.nom || id
const plansParZone = (zoneId) => plansStockage.value.filter(p => p.zone_id === zoneId)

function ajouterProduit() {
  const v = newProduct.value
  if (v && !form.value.produits.includes(v)) { form.value.produits.push(v); newProduct.value = '' }
}

function openModal() {
  editId.value = ''
  form.value = { id: `PS-${Date.now()}`, nom: '', zone_id: '', produits: [], capacite_volume: 0, capacite_poids: 0, volume_total: 0, poids_total: 0, itineraire_id: '', besoin_genere: 0 }
  showModal.value = true
}

function editPlan(p) {
  editId.value = p.id
  form.value = JSON.parse(JSON.stringify(p))
  showModal.value = true
}

function closeModal() { showModal.value = false }

function savePlan() {
  const payload = { ...form.value, capacite_volume: form.value.volume_total, capacite_poids: form.value.poids_total }
  if (editId.value) updatePlanStockage(editId.value, payload)
  else addPlanStockage(payload)
  closeModal()
}
</script>

<style scoped>
.shadow-3xl { box-shadow: 0 35px 60px -15px rgba(0, 0, 0, 0.3); }
.shadow-4xl { box-shadow: 0 50px 100px -20px rgba(0, 0, 0, 0.4); }
</style>
