<template>
  <div class="space-y-5 animate-in fade-in duration-700 font-inter text-slate-800 dark:text-slate-100 pb-20">

    <!-- HEADER -->
    <div class="relative group">
      <div
        class="absolute -inset-1 bg-gradient-to-r from-amani-primary to-amani-accent rounded-xl blur opacity-10 group-hover:opacity-20 transition duration-1000">
      </div>
      <div
        class="relative flex flex-col md:flex-row justify-between items-center bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl p-4 rounded-xl border border-white dark:border-slate-800 shadow-2xl overflow-hidden">
        <div class="absolute top-0 right-0 w-64 h-64 bg-amani-primary/5 rounded-bl-[200px] -mr-32 -mt-32"></div>

        <div class="flex items-center gap-6 relative z-10">
          <div
            class="w-16 h-16 bg-amani-primary text-white rounded-xl flex items-center justify-center shadow-xl rotate-3 group-hover:rotate-0 transition-transform">
            <Building2 class="w-8 h-8" />
          </div>
          <div class="text-left">
            <h1 class="text-3xl font-black font-poppins text-amani-primary dark:text-white uppercase tracking-tighter  leading-none">
              Parc <span class="text-amani-accent">Immobilier</span>
            </h1>
            <p class="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-3  flex items-center gap-2">
              <span class="w-2 h-2 bg-amani-accent rounded-xl animate-pulse"></span>
              Management des Actifs & Assets Physiques
            </p>
          </div>
        </div>

        <button @click="openCreate"
          class="px-8 py-4 bg-amani-primary text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-amani-primary/20 hover:bg-amani-primary/90 transition-all flex items-center gap-3 active:scale-95 group/btn relative overflow-hidden mt-6 md:mt-0 z-10">
          <div
            class="absolute inset-0 bg-amani-accent translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 -z-10">
          </div>
          <Plus class="w-5 h-5" /> Nouvel Immobilier
        </button>
      </div>
    </div>

    <!-- TABLE CARD -->
    <div
      class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-2xl overflow-hidden animate-in slide-in-from-bottom-6 duration-1000 delay-200">
      <div
        class="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/30 dark:bg-slate-800/30">
        <h3
          class="text-xl font-black font-poppins text-amani-primary dark:text-white uppercase tracking-tighter  flex items-center gap-4">
          <div class="w-8 h-1 bg-amani-accent rounded-xl"></div>
          Inventaire <span class="text-amani-accent">Consolidé</span>
        </h3>
        <div
          class="px-5 py-2 bg-white dark:bg-slate-800 rounded-xl text-[9px] font-black uppercase text-slate-400 tracking-[0.3em] border border-slate-100 dark:border-slate-700 shadow-sm ">
          {{ immobiliers.length }} Unités Répertoriées
        </div>
      </div>

      <div class="overflow-x-auto scrollbar-hide">
        <table class="w-full text-left border-separate border-spacing-0 text-[10px] ">
<thead>
              <tr class="bg-slate-50/50 dark:bg-slate-800/50">
                <th class="px-10 py-6 font-black uppercase text-slate-400 tracking-widest ">Désignation</th>
                <th class="px-10 py-6 font-black uppercase text-slate-400 tracking-widest ">Catégorie</th>
                <th class="px-10 py-6 font-black uppercase text-slate-400 tracking-widest ">Type</th>
                <th class="px-10 py-6 font-black uppercase text-slate-400 tracking-widest ">Immatriculation</th>
                <th class="px-10 py-6 font-black uppercase text-slate-400 tracking-widest ">Valorisation</th>
                <th class="px-10 py-6 font-black uppercase text-slate-400 tracking-widest ">Capacité Flux</th>
                <th class="px-10 py-6 font-black uppercase text-slate-400 tracking-widest ">Position GPS</th>
                <th class="px-10 py-6 font-black uppercase text-slate-400 tracking-widest  text-right">Actions</th>
              </tr>
            </thead>

          <tbody class="divide-y divide-slate-50 dark:divide-slate-800 font-black">
            <tr v-for="i in immobiliers" :key="i.id"
              class="group hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-all duration-300">
              <td class="px-10 py-8 rounded-l-xl">
                <p
                  class="text-[13px] font-black text-amani-primary dark:text-white uppercase  group-hover:text-amani-accent transition-colors leading-none mb-1">
                  {{ i.nom }}</p>
                <p class="text-[8px] font-black text-slate-300 uppercase tracking-widest opacity-60">REF-{{ i.id }}-AMI
                </p>
              </td>
              <td class="px-10 py-8">
                <span
                  class="px-4 py-1.5 bg-amani-primary/5 dark:bg-amani-primary/20 text-amani-primary dark:text-blue-400 border border-amani-primary/10 rounded-xl text-[9px] font-black uppercase tracking-widest ">
                  {{ i.categorie }}
                </span>
              </td>
              <td class="px-10 py-8">
                <span :class="i.type === 'louable' ? 'bg-green-100 text-green-600 dark:bg-green-900/20 border-green-200 dark:border-green-800' : 'bg-blue-100 text-blue-600 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800'"
                  class="px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest border">
                  <span v-if="i.type === 'louable'">💰 Louable</span>
                  <span v-else>🏢 Interne</span>
                </span>
              </td>
              <td class="px-10 py-8">
                <div
                  class="flex items-center gap-2 font-mono text-xs text-slate-500 tracking-tighter tabular-nums uppercase underline decoration-amani-accent/30">
                  {{ i.immatriculation }}
                </div>
              </td>
              <td class="px-10 py-8">
                <div class="space-y-1">
                  <p class="text-[9px] text-slate-300 uppercase">Acq: <span
                      class="text-slate-600 dark:text-slate-400 tabular-nums ">{{ i.acquisition }}</span></p>
                  <p class="text-[10px] text-amani-accent uppercase ">NOW: <span
                      class="tabular-nums underline decoration-orange-100">{{ i.actuelle }}</span></p>
                </div>
              </td>
              <td class="px-10 py-8">
                <div class="flex items-center gap-2">
                  <span class="text-xl font-black text-amani-primary dark:text-white tabular-nums tracking-tighter ">{{
                    i.capacite }}</span>
                  <span class="text-[8px] text-slate-400 uppercase tracking-widest opacity-60">{{ i.unite }}</span>
                </div>
              </td>
              <td class="px-10 py-8">
                <div class="flex items-center gap-2 text-[9px] text-slate-400 uppercase tracking-tighter">
                  <MapPin class="w-4 h-4 text-amani-accent animate-bounce" />
                  <span class="font-mono tabular-nums">{{ i.lat.toFixed(3) }}°, {{ i.lng.toFixed(3) }}°</span>
                </div>
              </td>
              <td class="px-10 py-8 text-right rounded-r-xl">
                <div
                  class="flex items-center justify-end gap-3 translate-x-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                  <button @click="edit(i)"
                    class="p-3 bg-white dark:bg-slate-800 shadow-lg border border-slate-100 dark:border-slate-700 rounded-xl text-amani-primary dark:text-white hover:bg-amani-primary hover:text-white transition-all transform hover:-rotate-12">
                    <Pencil class="w-4 h-4" />
                  </button>
                  <button @click="remove(i.id)"
                    class="p-3 bg-white dark:bg-slate-800 shadow-lg border border-slate-100 dark:border-slate-800 rounded-xl text-red-500 hover:bg-red-500 hover:text-white transition-all transform hover:rotate-12">
                    <Trash2 class="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>

            <tr v-if="!immobiliers.length">
              <td colspan="8" class="p-6 text-center">
                <div class="flex flex-col items-center gap-6 opacity-20">
                  <Building2 class="w-20 h-20" />
                  <p class="text-[11px] font-black uppercase tracking-[0.5em] ">Désertion du Parc Immobilier
                    Detectée</p>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- FORMULAIRE MODAL -->
    <Modal v-if="showForm" @close="cancel">
      <template #body>
        <div
          class="relative w-full max-w-[850px] bg-white dark:bg-slate-900 rounded-xl shadow-3xl p-6 lg:p-6 overflow-y-auto max-h-[92vh] border border-white/20 text-left">
          <div class="absolute top-0 right-0 w-32 h-32 bg-amani-primary/5 rounded-bl-[100px] -mr-10 -mt-10"></div>

          <header class="mb-12 relative z-10 border-b border-slate-50 dark:border-slate-800 pb-10">
            <div class="w-16 h-1 bg-amani-accent mb-8 rounded-xl"></div>
            <h2 class="text-4xl font-black font-poppins text-amani-primary dark:text-white uppercase tracking-tighter  leading-none">
              {{ isEdit ? 'Mutation' : 'Enregistrement' }} <span class="text-amani-accent">Asset</span>
            </h2>
            <p class="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mt-4">Périmètre d'acquisition et
              de déploiement</p>
          </header>

          <div class="space-y-12 relative z-10 font-black ">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="space-y-3">
                <label class="text-[10px] uppercase text-slate-400 tracking-[0.3em] ml-2  font-black">Nom de
                  l'immobilier *</label>
                <input v-model="form.nom" placeholder="Ex: ENTREPÔT GOURMAND"
                  class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl outline-none focus:border-amani-primary transition-all text-xs uppercase  drop-shadow-sm shadow-inner" />
              </div>

              <div class="space-y-3">
                <label class="text-[10px] uppercase text-slate-400 tracking-[0.3em] ml-2">Catégorie Stratégique
                  *</label>
                <select v-model="form.categorie"
                  class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl text-xs font-black uppercase  shadow-sm focus:border-amani-primary outline-none">
                  <option value="">Cibler Catégorie...</option>
                  <option v-for="c in categories" :key="c" :value="c">{{ c }}</option>
                </select>
              </div>

              <div class="space-y-3">
                <label class="text-[10px] uppercase text-slate-400 tracking-[0.3em] ml-2">Type d'Usage *</label>
                <div class="grid grid-cols-2 gap-3">
                  <button type="button" @click="form.type = 'louable'" :class="form.type === 'louable' ? 'bg-green-500 text-white border-green-500' : 'bg-slate-50 dark:bg-slate-800 text-slate-500 border-transparent'" class="p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2">
                    <DollarSign class="w-5 h-5" />
                    <span class="text-[10px] font-black uppercase">Louable</span>
                  </button>
                  <button type="button" @click="form.type = 'interne'" :class="form.type === 'interne' ? 'bg-blue-500 text-white border-blue-500' : 'bg-slate-50 dark:bg-slate-800 text-slate-500 border-transparent'" class="p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2">
                    <Building2 class="w-5 h-5" />
                    <span class="text-[10px] font-black uppercase">Interne</span>
                  </button>
                </div>
              </div>

              <div class="space-y-3">
                <label class="text-[10px] uppercase text-slate-400 tracking-[0.3em] ml-2">Identifiant Unique / QR
                  *</label>
                <input v-model="form.immatriculation" placeholder="Ex: PK-450-MB"
                  class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl text-xs font-black uppercase  shadow-sm focus:border-amani-primary" />
              </div>

              <div class="grid grid-cols-2 gap-4">
                <div class="space-y-3">
                  <label class="text-[10px] uppercase text-slate-400 tracking-[0.3em] ml-2">Capacité *</label>
                  <input v-model.number="form.capacite" type="number" placeholder="Volume"
                    class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl text-sm font-black tabular-nums transition-all focus:border-amani-primary" />
                </div>
                <div class="space-y-3">
                  <label class="text-[10px] uppercase text-slate-400 tracking-[0.3em] ml-2">Unité *</label>
                  <input type="text" v-model="form.unite" list="uniteList" placeholder="..."
                    class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl text-xs uppercase " />
                </div>
              </div>

              <div class="space-y-3">
                <label class="text-[10px] uppercase text-slate-400 tracking-[0.3em] ml-2">Valeur d'Acquisition ($)
                  *</label>
                <input v-model="form.acquisition" placeholder="0.00"
                  class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl text-sm font-black  tabular-nums focus:border-amani-primary shadow-sm" />
              </div>

              <div class="space-y-3">
                <label class="text-[10px] uppercase text-slate-400 tracking-[0.3em] ml-2 text-amani-accent">Valeur
                  Actuelle
                  ($) *</label>
                <input v-model="form.actuelle" placeholder="0.00"
                  class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-amani-accent/10 dark:border-amani-accent/20 rounded-xl text-sm font-black  tabular-nums focus:border-amani-accent shadow-sm" />
              </div>
            </div>

            <!-- MAP SECTION -->
            <div
              class="p-4 bg-slate-50/50 dark:bg-slate-800/20 rounded-xl border-2 border-white dark:border-slate-800 shadow-inner space-y-6 relative overflow-hidden">
              <div class="absolute -top-6 -left-10 w-40 h-40 bg-amani-primary/5 rounded-xl blur-3xl"></div>
              <div class="flex items-center justify-between relative z-10">
                <h3
                  class="text-[11px] font-black text-amani-primary dark:text-blue-300 uppercase tracking-[0.3em]  flex items-center gap-3">
                  <MapPin class="w-5 h-5 text-amani-accent" />
                  Ancrage Cartographique GPS
                </h3>
                <div v-if="form.lat"
                  class="px-5 py-2 bg-amani-primary text-white rounded-xl text-[10px] font-black  tabular-nums shadow-xl shadow-amani-primary/20">
                  {{ form.lat.toFixed(6) }}°, {{ form.lng.toFixed(6) }}°
                </div>
              </div>
              <div id="map"
                class="h-96 rounded-xl border-4 border-white dark:border-slate-800 shadow-2xl relative overflow-hidden group">
                <div
                  class="absolute inset-0 bg-amani-primary/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-[500]">
                </div>
              </div>
              <p class="text-[10px] text-slate-400  text-center leading-relaxed">Injection de coordonnées :
                Veuillez pointer avec précision sur le terminal cartographique<br>pour valider la position physique de
                l'actif immobilier.</p>
            </div>

            <div
              class="flex flex-col md:flex-row justify-end gap-6 pt-10 border-t border-slate-50 dark:border-slate-800">
              <button @click="cancel"
                class="px-10 py-5 text-amani-primary dark:text-slate-400 font-black uppercase text-[11px] tracking-widest hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all">
                Annuler
              </button>
              <button @click="save"
                class="px-12 py-6 bg-amani-primary text-white rounded-xl font-black uppercase text-[11px] tracking-[0.4em] shadow-3xl shadow-amani-primary/30 transition-all hover:bg-amani-primary/90 active:scale-95 group/save relative overflow-hidden">
                <div
                  class="absolute inset-0 bg-amani-accent translate-y-full group-hover/save:translate-y-0 transition-transform duration-300 -z-10">
                </div>
                Certifier l'Asset
              </button>
            </div>
          </div>
        </div>
      </template>
    </Modal>

    <datalist id="uniteList">
      <option value="Tonnes">Tonnes</option>
      <option value="m3">m³ Volume</option>
      <option value="Litres">Litres Flux</option>
      <option value="Sacs">Conditionnement</option>
    </datalist>

  </div>
</template>

<script setup>
import { ref, nextTick, onMounted, inject } from 'vue'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import {
  Building2, Plus, Pencil, Trash2, MapPin, X, Boxes, Settings, DollarSign
} from 'lucide-vue-next'

import Modal from '@/components/profile/Modal.vue'

// Try to use shared data, fallback to local if not available
const sharedImmobiliers = inject('immobiliers', null)
const categories = ['Transport', 'Stockage', 'Bureau', 'Logement', 'Terrain', 'Autre']

// Use local data if shared not available
const immobiliers = sharedImmobiliers || ref([
  { id: 1, nom: 'Entrepôt Ngaliema Base', categorie: 'Stockage', type: 'louable', immatriculation: 'STK-001-KNS', acquisition: '150,000 $', actuelle: '185,250 $', capacite: 520, unite: 'm3', lat: -4.32, lng: 15.31 },
  { id: 2, nom: 'Flotte Logistique ACTROS', categorie: 'Transport', type: 'interne', immatriculation: 'TRS-45-B', acquisition: '45,000 $', actuelle: '32,400 $', capacite: 40, unite: 'Tonnes', lat: -4.35, lng: 15.35 },
  { id: 3, nom: 'Bureau Centre Ville', categorie: 'Bureau', type: 'louable', immatriculation: 'BUR-002-KNS', acquisition: '80,000 $', actuelle: '95,000 $', capacite: 150, unite: 'm2', lat: -4.30, lng: 15.30 }
])

const showForm = ref(false)
const isEdit = ref(false)

const form = ref({
  id: null,
  nom: '',
  categorie: '',
  type: 'interne',
  immatriculation: '',
  acquisition: '',
  actuelle: '',
  capacite: null,
  unite: '',
  lat: null,
  lng: null
})

let map = null
let marker = null

/* ================= MAP ================= */
function initMap() {
  if (map) return

  map = L.map('map', { zoomControl: false }).setView([-4.32, 15.31], 12)

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
  }).addTo(map)

  map.on('click', e => {
    form.value.lat = e.latlng.lat
    form.value.lng = e.latlng.lng

    if (marker) marker.remove()
    marker = L.marker(e.latlng, {
      icon: L.divIcon({
        className: 'custom-marker',
        html: '<div class="w-8 h-8 bg-amani-accent rounded-xl border-4 border-white shadow-2xl animate-pulse flex items-center justify-center text-white"><div class="w-2 h-2 bg-white rounded-xl"></div></div>',
        iconSize: [32, 32]
      })
    }).addTo(map)
  })

  setTimeout(() => {
    map.invalidateSize()
  }, 400)
}

/* ================= CRUD ================= */
function openCreate() {
  resetFormState()
  showForm.value = true
  nextTick(initMap)
}

function edit(item) {
  isEdit.value = true
  form.value = { ...item }
  showForm.value = true

  nextTick(() => {
    if (map) {
      map.remove()
      map = null
    }
    initMap()
    if (item.lat && item.lng) {
      marker = L.marker([item.lat, item.lng], {
        icon: L.divIcon({
          className: 'custom-marker',
          html: '<div class="w-8 h-8 bg-amani-primary rounded-xl border-4 border-white shadow-2xl flex items-center justify-center text-white"><div class="w-2 h-2 bg-white rounded-xl"></div></div>',
          iconSize: [32, 32]
        })
      }).addTo(map)
      map.setView([item.lat, item.lng], 14)
    }
  })
}

function save() {
  const f = form.value

  if (!f.nom || !f.categorie || !f.immatriculation || !f.acquisition || !f.actuelle || f.capacite === null || !f.unite || f.lat === null) {
    alert('Violation de Protocole : Tous les paramètres critiques (*) doivent être injectés.')
    return
  }

  if (isEdit.value) {
    const index = immobiliers.value.findIndex(i => i.id === f.id)
    if (index !== -1) {
      immobiliers.value[index] = { ...f }
    }
  } else {
    f.id = Date.now()
    immobiliers.value.push({ ...f })
  }

  cancel()
}

function remove(id) {
  if (!confirm('Confirmer la révocation définitive de cet asset immobilier du parc ?')) return
  immobiliers.value = immobiliers.value.filter(i => i.id !== id)
}

function cancel() {
  showForm.value = false
  setTimeout(resetFormState, 300)
}

function resetFormState() {
  isEdit.value = false
  form.value = {
    id: null, nom: '', categorie: '', type: 'interne', immatriculation: '',
    acquisition: '', actuelle: '', capacite: null, unite: '',
    lat: null, lng: null
  }

  if (map) {
    map.remove()
    map = null
    marker = null
  }
}
</script>

<style scoped>
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}

.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.shadow-3xl {
  box-shadow: 0 35px 80px -15px rgba(23, 34, 82, 0.2);
}

.animate-in {
  animation: fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.custom-marker {
  background: transparent !important;
  border: none !important;
}

:deep(.leaflet-control-attribution) {
  display: none !important;
}
</style>
