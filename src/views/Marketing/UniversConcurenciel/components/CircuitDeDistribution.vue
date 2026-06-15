<template>
  <div class="p-6 lg:p-6 bg-[#f8fafc] dark:bg-amani-dark-bg min-h-screen space-y-12 transition-colors duration-500">

    <!--  Header -->
    <div
      class="flex flex-col md:flex-row justify-between items-center bg-white dark:bg-amani-dark-surface p-6 rounded-xl border border-slate-100 dark:border-amani-dark-border shadow-xl shadow-amani-primary/5">
      <div class="flex items-center gap-6">
        <div
          class="w-16 h-16 bg-amani-primary text-white rounded-xl flex items-center justify-center shadow-2xl shadow-amani-primary/20">
          <GitBranch class="w-8 h-8" />
        </div>
        <div>
          <h1 class="text-2xl font-black uppercase  tracking-tighter text-amani-primary dark:text-white leading-none">
            Architecture de Distribution</h1>
          <p class="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] mt-2">Cartographie des flux de
            valeur</p>
        </div>
      </div>

      <!-- Live Ledgends -->
      <div class="flex flex-wrap gap-6 mt-6 md:mt-0">
        <div v-for="role in rolesDisponibles" :key="role"
          class="flex items-center gap-3 px-4 py-2 bg-slate-50 dark:bg-amani-dark-bg rounded-xl border border-slate-100 dark:border-amani-dark-border">
          <span class="w-3 h-3 rounded-full shadow-sm" :style="{ backgroundColor: roleColors[role] || '#888' }"></span>
          <span class="text-[10px] font-black uppercase  text-slate-500 tracking-widest">{{ role }}</span>
        </div>
      </div>
    </div>

    <!-- The Visual Flow -->
    <div
      class="relative min-h-[500px] bg-white/50 dark:bg-amani-dark-surface/30 p-6 rounded-xl border border-white dark:border-amani-dark-border shadow-2xl overflow-x-auto no-scrollbar">

      <!-- Flow SVG Layer -->
      <svg class="absolute top-0 left-0 w-full h-full pointer-events-none z-10 opacity-70">
        <defs>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <marker id="arrowhead-premium" markerWidth="10" markerHeight="7" refX="8" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="currentColor" />
          </marker>
        </defs>
        <path v-for="(arrow, i) in arrows" :key="i"
          :d="`M${arrow.x1},${arrow.y1} C${arrow.cx},${arrow.cy} ${arrow.cx2},${arrow.cy2} ${arrow.x2},${arrow.y2}`"
          stroke-width="2.5" fill="none" :stroke="roleColors[arrow.role] || '#CBD5E1'" stroke-dasharray="8,5"
          class="animate-flow" marker-end="url(#arrowhead-premium)" />
      </svg>

      <!-- Steps Columns -->
      <div class="flex gap-6 relative z-20">
        <div v-for="(step, idx) in circuit" :key="step.id" class="flex flex-col items-center group/step min-w-[280px]"
          draggable="true" @dragstart="dragIndex = idx" @dragover.prevent @drop="onDropAt(idx)"
          :ref="(el) => (stepRefs[idx] = el)">

          <!-- Step Title Badge -->
          <div
            class="mb-8 px-6 py-2 bg-amani-primary text-white text-[9px] font-black uppercase  tracking-[0.4em] rounded-full shadow-lg opacity-80 group-hover/step:opacity-100 transition-opacity">
            {{ step.nom }}
          </div>

          <!-- Actants Container -->
          <div class="w-full space-y-6">
            <div v-for="(f, fi) in step.fulgurants" :key="fi"
              class="bg-white dark:bg-amani-dark-surface p-6 rounded-xl border border-slate-100 dark:border-amani-dark-border shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all relative group/actant">

              <div class="flex justify-between items-start mb-6">
                <div>
                  <h4 class="text-xs font-black uppercase  text-amani-primary dark:text-white leading-tight">{{
                    f.nom }}</h4>
                  <p class="text-[9px] font-bold text-slate-400 mt-1 ">{{ f.adresse || 'Loc. non définie' }}</p>
                </div>
                <button @click="supprimerFulgurant(idx, fi)"
                  class="p-2 text-slate-100 hover:text-red-500 transition-colors">
                  <Trash2 class="w-4 h-4" />
                </button>
              </div>

              <!-- Roles Connectors Selection -->
              <div class="flex gap-2 flex-wrap pt-4 border-t border-slate-50 dark:border-amani-dark-border">
                <label v-for="r in rolesDisponibles" :key="r"
                  class="cursor-pointer group/role relative overflow-hidden px-3 py-1.5 rounded-xl border border-slate-100 dark:border-amani-dark-border transition-all flex items-center gap-2"
                  :class="f.roles.includes(r) ? 'bg-amani-primary/5 border-amani-primary/30' : 'bg-transparent hover:bg-slate-50'">
                  <input type="checkbox" v-model="f.roles" :value="r" class="hidden"
                    @change="updateConnections(idx, fi)" />
                  <div class="w-2 h-2 rounded-full" :style="{ backgroundColor: roleColors[r] }"></div>
                  <span
                    class="text-[8px] font-black uppercase  tracking-widest text-slate-400 group-hover/role:text-amani-primary"
                    :class="{ 'text-amani-primary': f.roles.includes(r) }">{{ r }}</span>
                </label>
              </div>
            </div>

            <!-- Add Actant Trigger -->
            <div
              class="bg-slate-50/50 dark:bg-amani-dark-bg/20 border-2 border-dashed border-slate-200 dark:border-amani-dark-border rounded-xl p-4 flex gap-2">
              <input v-model="step.newFulgurant" @keyup.enter="ajouterFulgurantDirect(idx)"
                placeholder="NOUVEL ACTEUR..."
                class="flex-1 h-10 bg-white dark:bg-amani-dark-surface border border-slate-100 dark:border-amani-dark-border rounded-xl px-4 text-[9px] font-black  outline-none focus:ring-2 focus:ring-amani-accent" />
              <button @click="ajouterFulgurantDirect(idx)"
                class="w-10 h-10 bg-amani-accent text-white rounded-xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-lg shadow-amani-accent/20">
                <Plus class="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <!-- Add Step Global -->
        <button @click="openModalStep = true"
          class="flex flex-col items-center justify-center min-w-[280px] h-[400px] border-4 border-dashed border-slate-100 dark:border-amani-dark-border rounded-xl hover:border-amani-primary hover:bg-white/50 transition-all group">
          <div
            class="w-16 h-16 bg-slate-100 dark:bg-amani-dark-bg text-slate-300 rounded-xl flex items-center justify-center group-hover:bg-amani-primary group-hover:text-white transition-all mb-4">
            <Plus class="w-8 h-8" />
          </div>
          <span
            class="text-[10px] font-black uppercase  tracking-[0.3em] text-slate-300 group-hover:text-amani-primary transition-all">Ajouter
            une étape au flux</span>
        </button>
      </div>
    </div>

    <!-- Data Analytics Table -->
    <div
      class="bg-white dark:bg-amani-dark-surface rounded-xl border border-slate-100 dark:border-amani-dark-border shadow-2xl overflow-hidden">
      <div
        class="p-6 border-b border-slate-100 dark:border-amani-dark-border bg-slate-50/50 dark:bg-amani-dark-bg/30 flex justify-between items-center">
        <div class="flex items-center gap-3">
          <LayoutList class="w-5 h-5 text-amani-primary" />
          <h2 class="text-xs font-black uppercase  tracking-widest text-amani-primary dark:text-white">
            Récapitulatif Logistique & Prix</h2>
        </div>
        <div
          class="px-6 py-2 bg-amani-accent text-white rounded-full text-[9px] font-black uppercase  tracking-[0.2em] shadow-lg shadow-amani-accent/20">
          Marue : Bière Primus
        </div>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full border-collapse">
          <thead>
            <tr class="bg-slate-50 dark:bg-amani-dark-bg/50">
              <th class="px-8 py-5 text-left text-[9px] font-black uppercase tracking-widest  text-slate-400">
                Point de Vente / Acteur</th>
              <th class="px-8 py-5 text-left text-[9px] font-black uppercase tracking-widest  text-slate-400">
                Coordonnées / Adresse</th>
              <th class="px-8 py-5 text-center text-[9px] font-black uppercase tracking-widest  text-slate-400">
                Min. Commande</th>
              <th class="px-8 py-5 text-right text-[9px] font-black uppercase tracking-widest  text-slate-400">PV
                Unitaire ($)</th>
            </tr>
          </thead>
          <tbody>
            <template v-for="(step, sIdx) in circuit" :key="step.id">
              <!-- Tier Row -->
              <tr class="bg-amani-primary/5">
                <td colspan="4" class="px-8 py-3">
                  <div class="flex items-center gap-2">
                    <div class="w-1 h-1 bg-amani-primary rounded-full"></div>
                    <span class="text-[10px] font-black uppercase  text-amani-primary tracking-widest">{{ step.nom
                    }}</span>
                  </div>
                </td>
              </tr>

              <!-- Items Rows -->
              <tr v-for="(f, fi) in step.fulgurants" :key="fi" class="group/row hover:bg-slate-50 transition-colors">
                <td class="px-8 py-4 border-b border-slate-50 dark:border-amani-dark-border">
                  <span
                    class="text-xs font-bold text-slate-600 dark:text-slate-300  pl-4 border-l-2 border-slate-100">{{
                      f.nom }}</span>
                </td>
                <td class="px-8 py-4 border-b border-slate-50 dark:border-amani-dark-border">
                  <span class="text-[10px] font-medium text-slate-400 tracking-tight">{{ f.adresse || '—' }}</span>
                </td>
                <td class="px-8 py-4 border-b border-slate-50 dark:border-amani-dark-border text-center">
                  <span class="text-xs font-black text-amani-primary">{{ f.minOrder }}</span>
                </td>
                <td class="px-8 py-4 border-b border-slate-50 dark:border-amani-dark-border text-right">
                  <span class="text-xs font-black text-amani-accent ">{{ f.pv }}$</span>
                </td>
              </tr>

              <!-- Summary Tier Row -->
              <tr v-if="step.fulgurants.length > 0" class="bg-slate-50/80 dark:bg-amani-dark-bg/40 font-black">
                <td class="px-8 py-4 text-[9px] text-slate-400 uppercase ">SYNTHÈSE {{ step.nom }}</td>
                <td class="px-8 py-4">—</td>
                <td class="px-8 py-4 text-center text-xs text-amani-primary">
                  {{step.fulgurants.reduce((total, f) => total + (f.minOrder || 0), 0)}}
                </td>
                <td class="px-8 py-4 text-right text-xs text-amani-accent ">
                  {{(step.fulgurants.reduce((sum, f) => sum + (f.pv || 0), 0) / (step.fulgurants.length ||
                    1)).toFixed(2)}}$
                </td>
              </tr>
            </template>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modals -->
    <transition name="fade-scale">
      <div v-if="openModalStep"
        class="fixed inset-0 backdrop-blur-md bg-amani-primary/20 flex items-center justify-center z-[100]"
        @click.self="openModalStep = false">
        <div
          class="bg-white dark:bg-amani-dark-surface rounded-xl p-6 w-full max-w-md shadow-2xl border border-white dark:border-amani-dark-border">
          <h3 class="text-xl font-black uppercase  tracking-tighter text-amani-primary dark:text-white mb-6">
            Nouvelle
            Étape</h3>
          <input v-model="newStep.nom" @keyup.enter="creerEtape"
            placeholder="NOM DE L'ÉTAPE (Ex: Distributeur Régional)"
            class="h-14 w-full bg-slate-50 dark:bg-amani-dark-bg border border-slate-100 dark:border-amani-dark-border rounded-xl px-6 text-sm font-black  outline-none focus:ring-4 focus:ring-amani-accent/10 focus:border-amani-accent mb-6" />
          <div class="flex gap-4">
            <button @click="openModalStep = false"
              class="flex-1 h-14 bg-slate-100 text-slate-400 rounded-xl font-black uppercase  text-[10px] tracking-widest active:scale-95 transition-all">Annuler</button>
            <button @click="creerEtape"
              class="flex-1 h-14 bg-amani-primary text-white rounded-xl font-black uppercase  text-[10px] tracking-widest shadow-xl shadow-amani-primary/20 active:scale-95 transition-all">Créer
              Étape</button>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { reactive, ref, nextTick, onMounted } from 'vue'
import { GitBranch, Plus, Trash2, LayoutList, X } from 'lucide-vue-next'

const rolesDisponibles = ref(['producteur', 'grossiste', 'détaillant'])
const roleColors = reactive({
  producteur: '#3F5EB5',
  grossiste: '#10b981',
  détaillant: '#f67043',
})

let dragIndex = null
const stepRefs = ref([])
const arrows = ref([])
const openModalStep = ref(false)
const newStep = reactive({ nom: '' })

const circuit = reactive([
  {
    id: 1, nom: 'Producteur', fulgurants: [
      { nom: 'Bralima', roles: ['grossiste'], adresse: 'Kinshasa - Zone industrielle', minOrder: 5000, pv: 9.5 },
      { nom: 'Brarudi', roles: ['grossiste', 'détaillant'], adresse: 'Bujumbura - Industriel', minOrder: 4000, pv: 10 },
      { nom: 'Brasserie du Rwanda', roles: ['détaillant'], adresse: 'Kigali - Kicukiro', minOrder: 3000, pv: 10.2 }
    ], newFulgurant: ''
  },
  {
    id: 2, nom: 'Grossiste', fulgurants: [
      { nom: 'Grossiste A', roles: ['détaillant'], adresse: 'Goma - Marché central', minOrder: 1000, pv: 12 },
      { nom: 'Grossiste B', roles: ['détaillant'], adresse: 'Bukavu - Avenue du Lac', minOrder: 800, pv: 12.5 }
    ], newFulgurant: ''
  },
  {
    id: 3, nom: 'Détaillant', fulgurants: [
      { nom: 'Détaillant X', roles: [], adresse: 'Kampala - Rue des bières', minOrder: 200, pv: 14 },
      { nom: 'Détaillant Y', roles: [], adresse: 'Gisenyi - Rond point', minOrder: 150, pv: 14.5 }
    ], newFulgurant: ''
  },
  { id: 4, nom: 'Consommateur final', fulgurants: [], newFulgurant: '' }
])

function ajouterFulgurantDirect(idx) {
  const step = circuit[idx]
  if (!step.newFulgurant.trim()) return
  step.fulgurants.push({ nom: step.newFulgurant.trim(), roles: [], minOrder: 0, pv: 0, adresse: '' })
  step.newFulgurant = ''
  nextTick(() => updateConnections())
}

function supprimerFulgurant(idx, fi) {
  circuit[idx].fulgurants.splice(fi, 1)
  nextTick(() => updateConnections())
}

function onDropAt(idx) {
  if (dragIndex === null || dragIndex === idx) return
  const tmp = circuit[dragIndex]
  circuit.splice(dragIndex, 1)
  circuit.splice(idx, 0, tmp)
  dragIndex = null
  nextTick(updateConnections)
}

function creerEtape() {
  if (!newStep.nom.trim()) return
  const nomEtape = newStep.nom.trim()
  if (circuit.find((s) => s.nom.toLowerCase() === nomEtape.toLowerCase())) {
    newStep.nom = ''
    openModalStep.value = false
    return
  }
  const stepObj = { id: Date.now(), nom: nomEtape, fulgurants: [], newFulgurant: '' }
  circuit.splice(circuit.length - 1, 0, stepObj)
  if (!rolesDisponibles.value.includes(nomEtape)) rolesDisponibles.value.push(nomEtape)
  newStep.nom = ''
  openModalStep.value = false
  nextTick(updateConnections)
}

function updateConnections() {
  arrows.value = []
  nextTick(() => {
    circuit.forEach((step, sIdx) => {
      step.fulgurants.forEach((f, fIdx) => {
        (f.roles || []).forEach((role) => {
          const targetIdx = circuit.findIndex((s) => s.nom.toLowerCase() === role.toLowerCase())
          if (targetIdx === -1) return

          const fromEl = stepRefs.value[sIdx]
          const toEl = stepRefs.value[targetIdx]
          if (!fromEl || !toEl) return

          const fromRect = fromEl.getBoundingClientRect()
          const toRect = toEl.getBoundingClientRect()
          const containerEl = fromEl.offsetParent || document.body
          const container = containerEl.getBoundingClientRect()

          const x1 = fromRect.right - container.left
          const y1 = fromRect.top + (fromRect.height / (step.fulgurants.length + 2)) * (fIdx + 1.5) - container.top

          const x2 = toRect.left - container.left
          const y2 = toRect.top + toRect.height / 2 - container.top

          const cx = x1 + (x2 - x1) / 2
          const cy = y1
          const cx2 = x1 + (x2 - x1) / 2
          const cy2 = y2

          arrows.value.push({ x1, y1, x2, y2, cx, cy, cx2, cy2, role })
        })
      })
    })
  })
}

onMounted(() => {
  window.addEventListener('resize', updateConnections)
  nextTick(updateConnections)
})
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}

.animate-flow {
  stroke-dashoffset: 100;
  animation: dash 10s linear infinite;
}

@keyframes dash {
  from {
    stroke-dashoffset: 100;
  }

  to {
    stroke-dashoffset: 0;
  }
}

.fade-scale-enter-active,
.fade-scale-leave-active {
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.fade-scale-enter-from,
.fade-scale-leave-to {
  opacity: 0;
  transform: scale(0.9);
}
</style>
