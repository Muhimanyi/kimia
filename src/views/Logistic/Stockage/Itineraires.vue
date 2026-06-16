<template>
  <div class="p-4 space-y-4 animate-in fade-in duration-500 pb-10 font-inter">
    <div class="flex items-center justify-between mb-4">
      <div>
        <h1 class="text-xl font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none">Plans <span class="text-amani-primary">d'Itinéraires</span></h1>
        <p class="text-[9px] text-slate-400 uppercase font-black tracking-[0.3em] mt-1 font-poppins">Points, segments & coefficients</p>
      </div>
      <button @click="openCreateModal" class="px-4 py-2.5 bg-amani-primary text-white rounded-lg text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all active:scale-95 flex items-center gap-2 font-poppins">
        <PlusCircle class="w-4 h-4" /> Nouvel Itinéraire
      </button>
    </div>

    <table class="w-full text-left border-collapse bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
      <thead>
        <tr class="text-slate-400 text-[9px] font-black uppercase tracking-widest bg-slate-50/50 dark:bg-slate-950/50 border-b border-slate-100 dark:border-slate-800 font-poppins">
          <th class="p-3">Nom & Réf.</th>
          <th class="p-3">Points</th>
          <th class="p-3">Segments</th>
          <th class="p-3 text-right">Distance</th>
          <th class="p-3 text-right">Actions</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
        <tr v-for="it in itineraires" :key="it.id"
          class="group hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-all cursor-pointer"
          :class="selectedItineraire?.id === it.id ? 'bg-amani-primary/5 ring-1 ring-amani-primary/20' : ''"
          @click="showItineraireMap(it)">
          <td class="p-3">
            <p class="text-xs font-black text-slate-900 dark:text-white font-poppins leading-none group-hover:text-amani-primary transition-colors">{{ it.nom }}</p>
            <p class="text-[9px] text-amani-primary/60 font-black uppercase tracking-wider mt-0.5">{{ it.id }}</p>
          </td>
          <td class="p-3">
            <div class="flex flex-wrap gap-1">
              <span v-for="pt in it.points" :key="pt.id" class="text-[8px] px-1.5 py-0.5 rounded font-bold"
                :class="pt.type === 'reception' ? 'bg-emerald-500/10 text-emerald-500' : pt.type === 'transfert' ? 'bg-amber-500/10 text-amber-500' : 'bg-blue-500/10 text-blue-500'">
                {{ pt.nom }}
              </span>
            </div>
          </td>
          <td class="p-3"><span class="text-[9px] font-bold text-slate-600 dark:text-slate-300">{{ it.segments.length }}</span></td>
          <td class="p-3 text-right"><span class="text-sm font-black font-poppins text-slate-700 dark:text-white">{{ totalDistance(it) }} <span class="text-[8px] text-slate-400">km</span></span></td>
          <td class="p-3 text-right" @click.stop>
            <div class="flex items-center justify-end gap-1">
              <button @click="showItineraireMap(it)" class="px-2 py-1 bg-emerald-500/10 text-emerald-500 rounded text-[7px] font-black uppercase tracking-widest hover:bg-emerald-500 hover:text-white transition-all border border-emerald-500/20 flex items-center gap-1">
                <Map class="w-2.5 h-2.5" /> Carte
              </button>
              <button @click="editItineraire(it)" class="px-2.5 py-1.5 bg-white dark:bg-slate-800 text-slate-400 hover:text-amani-primary rounded border border-slate-100 dark:border-slate-700 text-[8px] font-black uppercase tracking-widest transition-all"><Edit3 class="w-3 h-3" /></button>
            </div>
          </td>
        </tr>
        <tr v-if="itineraires.length === 0">
          <td colspan="5" class="p-8 text-center">
            <p class="text-[10px] text-slate-300 font-black uppercase tracking-widest font-poppins">Aucun itinéraire. Créez-en un.</p>
          </td>
        </tr>
      </tbody>
    </table>

    <div v-if="selectedItineraire" class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
      <div class="p-3 bg-slate-50/50 dark:bg-slate-950/50 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <div class="flex items-center gap-2">
          <Map class="w-3.5 h-3.5 text-amani-primary" />
          <span class="text-[10px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-300 font-poppins">{{ selectedItineraire.nom }}</span>
          <span class="text-[8px] text-slate-400">{{ selectedItineraire.points.length }} points — {{ totalDistance(selectedItineraire) }} km</span>
        </div>
        <div class="flex items-center gap-2">
          <span class="text-[7px] text-slate-400 font-black uppercase tracking-widest">Cliquez sur la carte pour ajouter un point • Glissez pour déplacer</span>
          <button @click="selectedItineraire = null" class="p-1 text-slate-400 hover:text-rose-500 transition-colors"><X class="w-3.5 h-3.5" /></button>
        </div>
      </div>
      <div ref="mapContainer" class="h-[400px] w-full z-0"></div>
      <div class="p-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
        <div class="flex flex-wrap gap-2">
          <div v-for="(pt, idx) in selectedItineraire.points" :key="pt.id"
            class="flex items-center gap-1.5 text-[8px] font-black uppercase tracking-widest px-2 py-1 rounded-full cursor-pointer hover:ring-1"
            :class="pt.type === 'reception' ? 'bg-emerald-500/10 text-emerald-500 hover:ring-emerald-500' : pt.type === 'transfert' ? 'bg-amber-500/10 text-amber-500 hover:ring-amber-500' : 'bg-blue-500/10 text-blue-500 hover:ring-blue-500'"
            @click="cyclePointType(pt)">
            <span class="w-2 h-2 rounded-full" :class="pt.type === 'reception' ? 'bg-emerald-500' : pt.type === 'transfert' ? 'bg-amber-500' : 'bg-blue-500'"></span>
            <span>{{ idx + 1 }}.</span>
            <span>{{ pt.nom }}</span>
            <button @click.stop="removePoint(pt.id)" class="ml-1 text-rose-400 hover:text-rose-500">✕</button>
          </div>
        </div>
        <div v-if="selectedItineraire.points.some(p => p.charges && Object.keys(p.charges).length)" class="border-t border-slate-100 dark:border-slate-700 pt-2">
          <p class="text-[7px] font-black uppercase tracking-widest text-slate-400 mb-1">Charges par point</p>
          <div class="flex flex-wrap gap-x-4 gap-y-1">
            <div v-for="pt in selectedItineraire.points" :key="'c-'+pt.id">
              <div v-for="(val, key) in pt.charges" :key="key" class="text-[8px] text-slate-500">
                <span class="font-bold text-slate-600 dark:text-slate-300">{{ pt.nom }}</span> — {{ key }}: {{ val }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <Modal v-if="showModal" @close="closeModal">
      <template #body>
        <div class="relative w-full max-w-5xl mx-auto bg-white dark:bg-slate-900 rounded-2xl shadow-xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-300 max-h-[90vh]">
          <header class="p-4 bg-slate-950 text-white flex justify-between items-center shrink-0">
            <h3 class="text-sm font-black uppercase tracking-tighter font-poppins">{{ editId ? 'Éditer' : 'Nouvel' }} <span class="text-amani-primary">Itinéraire</span></h3>
            <button @click="closeModal" class="p-1.5 hover:bg-white/10 rounded-lg transition-all"><X class="w-4 h-4" /></button>
          </header>
          <div class="flex flex-col lg:flex-row gap-4 p-4 overflow-y-auto">
            <div class="flex-1 space-y-4 min-w-0">
              <div class="space-y-1">
                <label class="text-[9px] font-black uppercase text-slate-400 tracking-widest font-poppins">Nom de l'Itinéraire</label>
                <input v-model="form.nom" placeholder="Ex: Goma → Bukavu" class="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-transparent focus:border-amani-primary rounded-lg text-[10px] font-black uppercase tracking-widest outline-none transition-all dark:text-white" />
              </div>

              <div class="bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 overflow-hidden">
                <div class="p-3 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
                  <p class="text-[9px] font-black uppercase text-slate-400 tracking-widest font-poppins flex items-center gap-2">
                    <MapPin class="w-3 h-3 text-amani-primary" /> Points <span class="text-[8px] text-slate-400 font-normal">(cliquer sur la carte pour positionner)</span>
                  </p>
                  <button @click="ajouterPoint" class="px-3 py-1.5 bg-amani-primary text-white rounded-lg text-[8px] font-black uppercase tracking-widest hover:scale-105 transition-all flex items-center gap-1">
                    <PlusCircle class="w-3 h-3" /> Point
                  </button>
                </div>
                <div v-for="(pt, idx) in form.points" :key="pt.id"
                  class="border-b border-slate-100 dark:border-slate-700 last:border-none cursor-pointer transition-all"
                  :class="selectedPointId === pt.id ? 'bg-amani-primary/10 ring-1 ring-inset ring-amani-primary/30' : 'hover:bg-slate-100/50 dark:hover:bg-slate-700/30'"
                  @click="selectedPointId = pt.id">
                  <div class="flex items-center gap-2 p-2">
                    <span class="w-5 h-5 rounded-full flex items-center justify-center text-[8px] font-black text-white shrink-0"
                      :class="pt.type === 'reception' ? 'bg-emerald-500' : pt.type === 'transfert' ? 'bg-amber-500' : 'bg-blue-500'">{{ idx + 1 }}</span>
                    <input v-model="pt.nom" @click.stop placeholder="Nom" class="flex-[2] px-2 py-1.5 bg-white dark:bg-slate-900 border border-transparent focus:border-amani-primary rounded text-[9px] font-black uppercase tracking-wider outline-none dark:text-white" />
                    <select v-model="pt.type" @click.stop class="flex-1 px-2 py-1.5 bg-white dark:bg-slate-900 border border-transparent focus:border-amani-primary rounded text-[8px] font-black uppercase tracking-widest outline-none dark:text-white appearance-none cursor-pointer">
                      <option value="reception">Récep.</option>
                      <option value="transfert">Transfert</option>
                      <option value="livraison">Livrais.</option>
                    </select>
                    <input type="number" v-model.number="pt.quantite" @click.stop placeholder="Qté" class="w-16 px-2 py-1.5 bg-white dark:bg-slate-900 border border-transparent focus:border-amani-primary rounded text-[9px] font-black text-right outline-none dark:text-white" />
                    <span v-if="pt.lat" class="text-[6px] text-slate-400 font-bold whitespace-nowrap">✓ placé</span>
                    <button @click.stop="form.points.splice(idx, 1); recalcSegments()" class="p-1 text-rose-400 hover:text-rose-500 transition-colors"><X class="w-3 h-3" /></button>
                  </div>
                  <div class="px-2 pb-2 pl-10 space-y-1">
                    <div v-for="(ch, ci) in getPointCharges(pt)" :key="ci" class="flex items-center gap-2">
                      <input v-model="ch.key" @click.stop placeholder="Charge" class="flex-1 px-2 py-1 bg-white dark:bg-slate-900 border border-amber-200 focus:border-amber-500 rounded text-[7px] font-black uppercase tracking-wider outline-none dark:text-white" />
                      <input v-model="ch.value" @click.stop placeholder="Prix" class="w-20 px-2 py-1 bg-white dark:bg-slate-900 border border-amber-200 focus:border-amber-500 rounded text-[7px] font-black uppercase tracking-wider outline-none dark:text-white" />
                      <button @click.stop="removePointCharge(pt, ci)" class="p-0.5 text-rose-400 hover:text-rose-500"><X class="w-2.5 h-2.5" /></button>
                    </div>
                    <button @click.stop="addPointCharge(pt)" class="text-[7px] font-black uppercase tracking-widest text-amber-500 hover:text-amber-600 transition-colors flex items-center gap-1">
                      <PlusCircle class="w-2.5 h-2.5" /> Ajouter charge
                    </button>
                  </div>
                </div>
              </div>

              <div v-if="form.points.length >= 2" class="bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 overflow-hidden">
                <div class="p-3 border-b border-slate-100 dark:border-slate-700">
                  <p class="text-[9px] font-black uppercase text-slate-400 tracking-widest font-poppins flex items-center gap-2">
                    <Route class="w-3 h-3 text-amani-primary" /> Segments & Coefficients
                  </p>
                </div>
                <div v-for="(seg, idx) in form.segments" :key="idx" class="p-3 border-b border-slate-100 dark:border-slate-700 last:border-none space-y-2">
                  <div class="flex items-center gap-2 text-[9px] font-black text-slate-600 dark:text-slate-300 font-poppins">
                    <select v-model="seg.from_id" class="flex-1 px-2 py-1.5 bg-white dark:bg-slate-900 border border-transparent focus:border-amani-primary rounded text-[8px] font-black uppercase tracking-widest outline-none dark:text-white">
                      <option v-for="pt in form.points" :key="pt.id" :value="pt.id">{{ pt.nom }}</option>
                    </select>
                    <ArrowRight class="w-3 h-3 text-amani-primary shrink-0" />
                    <select v-model="seg.to_id" class="flex-1 px-2 py-1.5 bg-white dark:bg-slate-900 border border-transparent focus:border-amani-primary rounded text-[8px] font-black uppercase tracking-widest outline-none dark:text-white">
                      <option v-for="pt in form.points" :key="pt.id" :value="pt.id">{{ pt.nom }}</option>
                    </select>
                    <input type="number" v-model.number="seg.distance_km" placeholder="km" class="w-16 px-2 py-1.5 bg-white dark:bg-slate-900 border border-transparent focus:border-amani-primary rounded text-[9px] font-black text-right outline-none dark:text-white" />
                  </div>
                  <div class="flex items-center gap-2">
                    <input v-model="seg.commentaire" placeholder="Commentaire" class="flex-1 px-2 py-1.5 bg-white dark:bg-slate-900 border border-transparent focus:border-amani-primary rounded text-[8px] font-black uppercase tracking-wider outline-none dark:text-white" />
                  </div>
                  <div class="space-y-1">
                    <div v-for="(coef, ci) in seg._coeffs" :key="ci" class="flex items-center gap-2">
                      <input v-model="coef.key" placeholder="Clé" class="flex-1 px-2 py-1 bg-white dark:bg-slate-900 border border-blue-200 focus:border-blue-500 rounded text-[8px] font-black uppercase tracking-wider outline-none dark:text-white" />
                      <input v-model="coef.value" placeholder="Valeur" class="flex-1 px-2 py-1 bg-white dark:bg-slate-900 border border-blue-200 focus:border-blue-500 rounded text-[8px] font-black uppercase tracking-wider outline-none dark:text-white" />
                      <button @click="seg._coeffs.splice(ci, 1)" class="p-1 text-rose-400 hover:text-rose-500 transition-colors"><X class="w-2.5 h-2.5" /></button>
                    </div>
                    <button @click="seg._coeffs.push({ key: '', value: '' })" class="text-[7px] font-black uppercase tracking-widest text-blue-500 hover:text-blue-600 transition-colors flex items-center gap-1">
                      <PlusCircle class="w-2.5 h-2.5" /> Ajouter coefficient
                    </button>
                  </div>
                </div>
              </div>

              <div v-if="showPointProduits && selectedItineraire" class="bg-indigo-50 dark:bg-indigo-950/30 rounded-xl border border-indigo-200 dark:border-indigo-800 overflow-hidden">
                <div class="p-3 border-b border-indigo-200 dark:border-indigo-800">
                  <p class="text-[9px] font-black uppercase text-indigo-600 dark:text-indigo-400 tracking-widest font-poppins flex items-center gap-2">
                    <Package class="w-3 h-3" /> Produits par point — {{ selectedItineraire.nom }}
                  </p>
                </div>
                <div class="p-3 space-y-3">
                  <div v-for="pt in selectedItineraire.points" :key="pt.id" class="bg-white dark:bg-slate-900 rounded-lg border border-indigo-100 dark:border-indigo-700 p-3 space-y-2">
                    <p class="text-[9px] font-black uppercase text-indigo-600 dark:text-indigo-400 font-poppins">{{ pt.nom }} <span class="text-[8px] text-slate-400 font-normal">({{ pt.type }})</span></p>
                    <div v-for="(prod, pi) in getPointProduits(pt.id)" :key="pi" class="flex items-center gap-2">
                      <select v-model="prod.ref" class="flex-[2] px-2 py-1.5 bg-slate-50 dark:bg-slate-800 border border-transparent focus:border-indigo-500 rounded text-[8px] font-black uppercase tracking-wider outline-none dark:text-white">
                        <option value="">Sélectionner</option>
                        <option v-for="p in stockStore.stockLevels.value" :key="p.ref" :value="p.ref">{{ p.ref }} — {{ p.name }}</option>
                      </select>
                      <input type="number" v-model.number="prod.qte" placeholder="Qté" class="w-20 px-2 py-1.5 bg-slate-50 dark:bg-slate-800 border border-transparent focus:border-indigo-500 rounded text-[9px] font-black text-right outline-none dark:text-white" />
                      <span class="text-[8px] text-slate-400 w-10">{{ getUnit(prod.ref) }}</span>
                      <button @click="removePointProduit(pt.id, pi)" class="p-1 text-rose-400 hover:text-rose-500 transition-colors"><X class="w-2.5 h-2.5" /></button>
                    </div>
                    <button @click="addPointProduit(pt.id)" class="text-[7px] font-black uppercase tracking-widest text-indigo-500 hover:text-indigo-600 transition-colors flex items-center gap-1">
                      <PlusCircle class="w-2.5 h-2.5" /> Ajouter produit
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div class="lg:w-[350px] xl:w-[400px] shrink-0">
              <div class="bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 overflow-hidden sticky top-4">
                <div class="p-2 border-b border-slate-100 dark:border-slate-700">
                  <p class="text-[8px] font-black uppercase text-slate-400 tracking-widest font-poppins flex items-center gap-2">
                    <Map class="w-3 h-3 text-amani-primary" /> Positionner les points
                  </p>
                </div>
                <div ref="modalMapContainer" class="h-[300px] w-full z-0"></div>
                <div class="p-2 text-[7px] text-slate-400 font-black uppercase tracking-widest text-center">
                  {{ selectedPointId ? 'Cliquez sur la carte pour placer le point sélectionné' : 'Sélectionnez un point dans la liste' }}
                </div>
              </div>
            </div>
          </div>
          <footer class="p-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-3 shrink-0">
            <button @click="closeModal" class="px-4 py-2.5 bg-white dark:bg-slate-800 text-slate-400 rounded-lg text-[9px] font-black uppercase tracking-widest hover:text-rose-500 transition-all font-poppins">Annuler</button>
            <button @click="saveItineraire" :disabled="!form.nom || form.points.length < 2" class="px-6 py-2.5 bg-amani-primary text-white rounded-lg text-[10px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all font-poppins flex items-center gap-2 disabled:opacity-30">
              <Save class="w-3.5 h-3.5" /> {{ editId ? 'Sauvegarder' : 'Créer' }}
            </button>
          </footer>
        </div>
      </template>
    </Modal>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, nextTick, onUnmounted } from 'vue'
import Modal from '@/components/profile/Modal.vue'
import { useStockageStore, type Itineraire, type PointGeographique } from '@/composables/useStockageStore'
import { useStockStore } from '@/composables/useStockStore'
import { PlusCircle, Map, MapPin, Route, Edit3, Save, X, ArrowRight, Package } from 'lucide-vue-next'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const store = useStockageStore()
const stockStore = useStockStore()
const { itineraires, addItineraire, updateItineraire } = store

const showModal = ref(false)
const editId = ref('')
const mapContainer = ref<HTMLDivElement | null>(null)
const modalMapContainer = ref<HTMLDivElement | null>(null)
const selectedItineraire = ref<Itineraire | null>(null)
const showPointProduits = ref(false)
const selectedPointId = ref<string | null>(null)
let map: L.Map | null = null
let modalMap: L.Map | null = null
let markers: L.Marker[] = []
let modalMarkers: L.Marker[] = []
let polyline: L.Polyline | null = null
let modalPolyline: L.Polyline | null = null

const pointProduits = ref<Record<string, { ref: string; qte: number }[]>>({})

const defaultForm = (): Itineraire => ({
  id: `IT-${Date.now()}`, nom: '', points: [
    { id: genId(), nom: 'Point départ', type: 'reception', quantite: 0 },
    { id: genId(), nom: 'Point arrivée', type: 'livraison', quantite: 0 },
  ], segments: [], plan_id: ''
})
const form = ref<Itineraire>(defaultForm())

function genId() { return `PT-${Date.now()}-${Math.random().toString(36).slice(2, 6)}` }

function totalDistance(it: Itineraire) { return it.segments.reduce((s, seg) => s + (seg.distance_km || 0), 0) }

function ajouterPoint() {
  const pt: PointGeographique = { id: genId(), nom: '', type: 'transfert', quantite: 0 }
  form.value.points.push(pt)
  selectedPointId.value = pt.id
  recalcSegments()
  nextTick(() => renderModalMap())
}

function recalcSegments() {
  const pts = form.value.points
  const kept: Itineraire['segments'] = []
  for (let i = 0; i < pts.length - 1; i++) {
    const existing = form.value.segments.find(s => s.from_id === pts[i].id && s.to_id === pts[i + 1].id)
    kept.push(existing || {
      from_id: pts[i].id, to_id: pts[i + 1].id, distance_km: 0, coefficient_route: 1, commentaire: '',
      coefficients: {}, _coeffs: []
    })
  }
  form.value.segments = kept
}

function initCoeffs(it: Itineraire) {
  for (const seg of it.segments) {
    if (!seg._coeffs && seg.coefficients) {
      seg._coeffs = Object.entries(seg.coefficients).map(([key, value]) => ({ key, value }))
    }
    if (!seg._coeffs) seg._coeffs = []
  }
}

function openCreateModal() {
  editId.value = ''
  selectedPointId.value = null
  form.value = { ...defaultForm(), id: `IT-${Date.now()}` }
  recalcSegments()
  showPointProduits.value = false
  showModal.value = true
  nextTick(() => renderModalMap())
}

function editItineraire(it: Itineraire) {
  editId.value = it.id
  form.value = JSON.parse(JSON.stringify(it))
  initCoeffs(form.value)
  selectedItineraire.value = it
  selectedPointId.value = form.value.points[0]?.id || null
  loadPointProduits()
  showModal.value = true
  nextTick(() => renderModalMap())
}

function closeModal() {
  showModal.value = false
  if (modalMap) { modalMap.remove(); modalMap = null }
  modalMarkers = []
  modalPolyline = null
}

function saveItineraire() {
  for (const seg of form.value.segments) {
    const coeffs: Record<string, string> = {}
    for (const c of seg._coeffs || []) { if (c.key.trim()) coeffs[c.key.trim()] = c.value }
    seg.coefficients = coeffs; delete seg._coeffs
  }
  for (const pt of form.value.points) {
    if (pt._charges) {
      const charges: Record<string, string> = {}
      for (const c of pt._charges) { if (c.key.trim()) charges[c.key.trim()] = c.value }
      pt.charges = charges; delete pt._charges
    }
  }
  const payload = JSON.parse(JSON.stringify(form.value))
  if (Object.keys(pointProduits.value).length) payload._produits_points = JSON.parse(JSON.stringify(pointProduits.value))
  if (editId.value) updateItineraire(editId.value, payload)
  else addItineraire(payload)
  showPointProduits.value = false
  closeModal()
}

function getPointProduits(ptId: string) {
  if (!pointProduits.value[ptId]) pointProduits.value[ptId] = []
  return pointProduits.value[ptId]
}

function addPointProduit(ptId: string) { if (!pointProduits.value[ptId]) pointProduits.value[ptId] = []; pointProduits.value[ptId].push({ ref: '', qte: 0 }) }
function removePointProduit(ptId: string, idx: number) { pointProduits.value[ptId].splice(idx, 1) }
function getUnit(ref: string) { return stockStore.stockLevels.value.find(p => p.ref === ref)?.unit || '' }

function loadPointProduits() {
  if (selectedItineraire.value && (selectedItineraire.value as any)._produits_points) {
    pointProduits.value = JSON.parse(JSON.stringify((selectedItineraire.value as any)._produits_points))
  } else { pointProduits.value = {} }
}

function getPointCharges(pt: { _charges?: { key: string; value: string }[]; charges?: Record<string, string> }) {
  if (!pt._charges) pt._charges = pt.charges ? Object.entries(pt.charges).map(([key, value]) => ({ key, value })) : []
  return pt._charges
}

function addPointCharge(pt: { _charges?: { key: string; value: string }[] }) { if (!pt._charges) pt._charges = []; pt._charges.push({ key: '', value: '' }) }
function removePointCharge(pt: { _charges?: { key: string; value: string }[]; charges?: Record<string, string> }, idx: number) { if (!pt._charges) return; pt._charges.splice(idx, 1) }

function removePoint(ptId: string) {
  const it = selectedItineraire.value
  if (!it) return
  const idx = it.points.findIndex(p => p.id === ptId)
  if (idx >= 0) {
    it.points.splice(idx, 1); it.segments = []
    for (let i = 0; i < it.points.length - 1; i++) it.segments.push({ from_id: it.points[i].id, to_id: it.points[i + 1].id, distance_km: 0, coefficient_route: 1, commentaire: '', coefficients: {}, _coeffs: [] })
    updateMap()
  }
}

function cyclePointType(pt: PointGeographique) {
  const types: PointGeographique['type'][] = ['reception', 'transfert', 'livraison']
  pt.type = types[(types.indexOf(pt.type) + 1) % types.length]
  updateMap()
}

function showItineraireMap(it: Itineraire) {
  if (selectedItineraire.value?.id === it.id) { selectedItineraire.value = null; return }
  selectedItineraire.value = it
  nextTick(() => updateMap())
}

function updateMap() {
  if (!mapContainer.value) return
  if (map) map.remove()
  map = null; markers = [] as L.Marker[]
  const it = selectedItineraire.value
  if (!it || it.points.length === 0) return
  const pts = it.points
  const first = pts.find(p => p.lat != null && p.lng != null)
  const center: [number, number] = first ? [first.lat!, first.lng!] : [-1.6, 29.4]
  map = L.map(mapContainer.value, { zoomControl: true }).setView(center, 8)
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '&copy; OpenStreetMap' }).addTo(map)
  map.on('click', (e: L.LeafletMouseEvent) => {
    const it = selectedItineraire.value; if (!it) return
    const newPt: PointGeographique = { id: genId(), nom: `Point ${it.points.length + 1}`, type: 'transfert', quantite: 0, lat: e.latlng.lat, lng: e.latlng.lng }
    it.points.push(newPt)
    it.segments = []
    for (let i = 0; i < it.points.length - 1; i++) it.segments.push({ from_id: it.points[i].id, to_id: it.points[i + 1].id, distance_km: 0, coefficient_route: 1, commentaire: '', coefficients: {}, _coeffs: [] })
    updateMap()
  })
  const latlngs: L.LatLng[] = []
  for (const pt of pts) {
    if (pt.lat != null && pt.lng != null) {
      const color = pt.type === 'reception' ? '#10b981' : pt.type === 'transfert' ? '#f59e0b' : '#3b82f6'
      const icon = L.divIcon({ className: '', html: `<div style="width:16px;height:16px;border-radius:50%;background:${color};border:2px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.3);"></div>`, iconSize: [16, 16], iconAnchor: [8, 8] })
      const marker = L.marker([pt.lat!, pt.lng!], { icon, draggable: true }).addTo(map!)
      marker.bindPopup(`<b>${pt.nom}</b><br/>Type: ${pt.type}<br/>Qté: ${pt.quantite}`)
      marker.on('dragend', () => { const pos = marker.getLatLng(); pt.lat = parseFloat(pos.lat.toFixed(6)); pt.lng = parseFloat(pos.lng.toFixed(6)); updatePolyline() })
      markers.push(marker)
      latlngs.push(L.latLng(pt.lat!, pt.lng!))
    }
  }
  if (latlngs.length > 1) polyline = L.polyline(latlngs, { color: '#3F5EB5', weight: 3, opacity: 0.7, dashArray: '8 12' }).addTo(map!)
  if (latlngs.length > 0) map.fitBounds(L.latLngBounds(latlngs), { padding: [50, 50], maxZoom: 12 })
}

function updatePolyline() {
  if (!map || !selectedItineraire.value) return
  if (polyline) { polyline.remove(); polyline = null }
  const pts = selectedItineraire.value.points.filter(p => p.lat != null && p.lng != null)
  if (pts.length < 2) return
  polyline = L.polyline(pts.map(p => L.latLng(p.lat!, p.lng!)), { color: '#3F5EB5', weight: 3, opacity: 0.7, dashArray: '8 12' }).addTo(map)
}

function renderModalMap() {
  if (!modalMapContainer.value) return
  if (modalMap) modalMap.remove()
  modalMap = null; modalMarkers = [] as L.Marker[]
  const pts = form.value.points
  if (pts.length === 0) return
  const first = pts.find(p => p.lat != null && p.lng != null)
  const center: [number, number] = first ? [first.lat!, first.lng!] : [-1.6, 29.4]
  modalMap = L.map(modalMapContainer.value, { zoomControl: true }).setView(center, first ? 10 : 5)
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '&copy; OpenStreetMap' }).addTo(modalMap)
  modalMap.on('click', (e: L.LeafletMouseEvent) => {
    if (!selectedPointId.value) return
    const pt = form.value.points.find(p => p.id === selectedPointId.value)
    if (!pt) return
    pt.lat = parseFloat(e.latlng.lat.toFixed(6))
    pt.lng = parseFloat(e.latlng.lng.toFixed(6))
    renderModalMap()
  })
  const latlngs: L.LatLng[] = []
  for (const pt of pts) {
    const isSelected = pt.id === selectedPointId.value
    if (pt.lat != null && pt.lng != null) {
      const color = isSelected ? '#ef4444' : pt.type === 'reception' ? '#10b981' : pt.type === 'transfert' ? '#f59e0b' : '#3b82f6'
      const size = isSelected ? 20 : 14
      const icon = L.divIcon({ className: '', html: `<div style="width:${size}px;height:${size}px;border-radius:50%;background:${color};border:${isSelected ? '3' : '2'}px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.4);"></div>`, iconSize: [size, size], iconAnchor: [size / 2, size / 2] })
      const marker = L.marker([pt.lat!, pt.lng!], { icon }).addTo(modalMap!)
      marker.bindPopup(`<b>${pt.nom || '(sans nom)'}</b>`)
      marker.on('click', () => { selectedPointId.value = pt.id; renderModalMap() })
      modalMarkers.push(marker)
      latlngs.push(L.latLng(pt.lat!, pt.lng!))
    }
  }
  if (latlngs.length > 1) modalPolyline = L.polyline(latlngs, { color: '#3F5EB5', weight: 2, opacity: 0.5, dashArray: '6 10' }).addTo(modalMap!)
  if (latlngs.length > 0) modalMap.fitBounds(L.latLngBounds(latlngs), { padding: [30, 30], maxZoom: 12 })
}

watch(showModal, (val) => { if (!val && modalMap) { modalMap.remove(); modalMap = null; modalMarkers = []; modalPolyline = null } })

onUnmounted(() => { if (map) map.remove(); if (modalMap) modalMap.remove() })
</script>
