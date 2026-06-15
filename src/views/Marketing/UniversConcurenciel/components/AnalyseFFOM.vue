<template>
  <div class="space-y-6 p-6">
    <!-- En-tête -->
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 bg-gradient-to-br from-amber-500 to-rose-500 text-white rounded-xl flex items-center justify-center shadow-lg">
          <Zap class="w-5 h-5" />
        </div>
        <div>
          <h3 class="text-sm font-black uppercase tracking-widest text-amani-primary dark:text-white">Analyse FFOM</h3>
          <p class="text-[8px] font-bold text-slate-400 uppercase tracking-[0.2em]">{{ items.length }} entrées</p>
        </div>
      </div>
      <button @click="ajouterLigne"
        class="px-5 py-2.5 bg-amani-primary text-white rounded-xl text-[9px] font-black uppercase tracking-widest shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-2">
        <Plus class="w-3.5 h-3.5" /> Ajouter
      </button>
    </div>

    <!-- Filtres -->
    <div class="flex flex-wrap items-center gap-2">
      <span class="text-[8px] font-black uppercase tracking-widest text-slate-400 mr-1">Type</span>
      <button v-for="opt in typeOptions" :key="opt.key"
        @click="filtreType = opt.key"
        :class="filtreType === opt.key ? opt.activeClass : 'bg-slate-100 dark:bg-amani-dark-bg text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'"
        class="px-3.5 py-2 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all flex items-center gap-1.5">
        {{ opt.label }}
        <span v-if="opt.count > 0" class="text-[8px] opacity-60">({{ opt.count }})</span>
      </button>

      <span class="text-[8px] font-black uppercase tracking-widest text-slate-400 ml-4 mr-1">Portée</span>
      <button v-for="opt in scopeOptions" :key="opt.key"
        @click="filtrePortee = opt.key"
        :class="filtrePortee === opt.key ? 'bg-amani-primary text-white shadow-md' : 'bg-slate-100 dark:bg-amani-dark-bg text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'"
        class="px-3.5 py-2 rounded-lg text-[9px] font-bold uppercase tracking-wider transition-all">
        {{ opt.label }}
      </button>
    </div>

    <!-- Tableau principal -->
    <div class="overflow-x-auto border border-slate-100 dark:border-amani-dark-border rounded-xl shadow-inner bg-slate-50/30">
      <table class="min-w-full border-collapse">
        <thead>
          <tr class="bg-slate-100 dark:bg-amani-dark-bg/50">
            <th class="px-4 py-4 text-left text-[9px] font-black uppercase text-slate-400 tracking-widest border-b border-white w-28">Type</th>
            <th class="px-4 py-4 text-left text-[9px] font-black uppercase text-slate-400 tracking-widest border-b border-white w-28">Portée</th>
            <th class="px-4 py-4 text-left text-[9px] font-black uppercase text-slate-400 tracking-widest border-b border-white">Élément</th>
            <th class="px-4 py-4 text-left text-[9px] font-black uppercase text-slate-400 tracking-widest border-b border-white">Variable</th>
            <th class="px-4 py-4 text-left text-[9px] font-black uppercase text-slate-400 tracking-widest border-b border-white">Changement / Évolution</th>
            <th class="px-4 py-4 text-center text-[9px] font-black uppercase text-slate-400 tracking-widest border-b border-white w-16"></th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-50 dark:divide-amani-dark-border">
          <tr v-for="(item, i) in filteredItems" :key="item._key"
            class="group hover:bg-white dark:hover:bg-amani-dark-surface/50 transition-colors"
            :class="rowClass(item.type)">
            <td class="px-4 py-3">
              <select v-model="item.type"
                class="w-full h-9 rounded-lg text-[9px] font-black uppercase tracking-wider outline-none border bg-white dark:bg-amani-dark-bg"
                :class="typeSelectClass(item.type)">
                <option value="force">Force</option>
                <option value="faiblesse">Faiblesse</option>
                <option value="opportunite">Opportunité</option>
                <option value="menace">Menace</option>
              </select>
            </td>
            <td class="px-4 py-3">
              <select v-model="item.portee"
                class="w-full h-9 bg-white dark:bg-amani-dark-bg border border-slate-100 dark:border-amani-dark-border rounded-lg px-2 text-[9px] font-bold uppercase outline-none">
                <option value="univers">Univers</option>
                <option value="produit">Produit</option>
                <option value="concurrent">Concurrent</option>
              </select>
            </td>
            <td class="px-4 py-3">
              <input v-model="item.element"
                class="w-full h-9 bg-white dark:bg-amani-dark-bg border border-slate-100 dark:border-amani-dark-border rounded-lg px-3 text-[10px] font-bold outline-none focus:ring-2 focus:ring-amani-primary/10"
                placeholder="Nom..." />
            </td>
            <td class="px-4 py-3">
              <input v-model="item.variable"
                class="w-full h-9 bg-white dark:bg-amani-dark-bg border border-slate-100 dark:border-amani-dark-border rounded-lg px-3 text-[10px] font-bold outline-none focus:ring-2 focus:ring-amani-primary/10"
                placeholder="Ex: démographie, prix..." />
            </td>
            <td class="px-4 py-3">
              <input v-model="item.changement"
                class="w-full h-9 bg-white dark:bg-amani-dark-bg border border-slate-100 dark:border-amani-dark-border rounded-lg px-3 text-[10px] font-bold outline-none focus:ring-2 focus:ring-amani-primary/10"
                placeholder="Ex: hausse de 15%, nouveau producteur..." />
            </td>
            <td class="px-4 py-3 text-center">
              <button @click="supprimerLigne(getItemIndex(item._key))"
                class="p-2 text-slate-200 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition-all opacity-0 group-hover:opacity-100">
                <Trash2 class="w-4 h-4" />
              </button>
            </td>
          </tr>
          <tr v-if="filteredItems.length === 0">
            <td colspan="6" class="p-12 text-center">
              <Zap class="w-12 h-12 mx-auto mb-4 text-slate-200 dark:text-slate-700" />
              <p class="text-[10px] font-black uppercase tracking-widest text-slate-300">
                {{ items.length === 0 ? 'Aucune entrée FFOM' : 'Aucune entrée ne correspond aux filtres' }}
              </p>
              <p class="text-[8px] text-slate-300 mt-2">
                {{ items.length === 0 ? 'Cliquez sur « Ajouter » pour commencer l\'analyse' : 'Modifiez les filtres pour voir plus de résultats' }}
              </p>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Grille récapitulative FFOM (2x2) -->
    <div v-if="items.length > 0" class="grid grid-cols-2 gap-4 mt-8">
      <div class="p-5 bg-emerald-50 dark:bg-emerald-950/20 rounded-xl border border-emerald-200 dark:border-emerald-900/30">
        <h4 class="text-[9px] font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-3 flex items-center gap-2">
          <ChevronUp class="w-3.5 h-3.5" /> Forces
        </h4>
        <div v-if="forces.length" class="space-y-2">
          <div v-for="(f, fi) in forces" :key="fi" class="text-[10px] font-bold text-emerald-700 dark:text-emerald-300 bg-white dark:bg-amani-dark-surface p-2.5 rounded-lg border border-emerald-100 dark:border-emerald-900/20">
            <span class="text-[8px] text-slate-400 uppercase">[{{ f.portee }}]</span>
            {{ f.variable }} → {{ f.changement }}
          </div>
        </div>
        <p v-else class="text-[9px] text-slate-400 italic">Aucune force identifiée</p>
      </div>

      <div class="p-5 bg-rose-50 dark:bg-rose-950/20 rounded-xl border border-rose-200 dark:border-rose-900/30">
        <h4 class="text-[9px] font-black uppercase tracking-widest text-rose-600 dark:text-rose-400 mb-3 flex items-center gap-2">
          <ChevronDown class="w-3.5 h-3.5" /> Faiblesses
        </h4>
        <div v-if="faiblesses.length" class="space-y-2">
          <div v-for="(f, fi) in faiblesses" :key="fi" class="text-[10px] font-bold text-rose-700 dark:text-rose-300 bg-white dark:bg-amani-dark-surface p-2.5 rounded-lg border border-rose-100 dark:border-rose-900/20">
            <span class="text-[8px] text-slate-400 uppercase">[{{ f.portee }}]</span>
            {{ f.variable }} → {{ f.changement }}
          </div>
        </div>
        <p v-else class="text-[9px] text-slate-400 italic">Aucune faiblesse identifiée</p>
      </div>

      <div class="p-5 bg-blue-50 dark:bg-blue-950/20 rounded-xl border border-blue-200 dark:border-blue-900/30">
        <h4 class="text-[9px] font-black uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-3 flex items-center gap-2">
          <TrendingUp class="w-3.5 h-3.5" /> Opportunités
        </h4>
        <div v-if="opportunites.length" class="space-y-2">
          <div v-for="(o, oi) in opportunites" :key="oi" class="text-[10px] font-bold text-blue-700 dark:text-blue-300 bg-white dark:bg-amani-dark-surface p-2.5 rounded-lg border border-blue-100 dark:border-blue-900/20">
            <span class="text-[8px] text-slate-400 uppercase">[{{ o.portee }}]</span>
            {{ o.variable }} → {{ o.changement }}
          </div>
        </div>
        <p v-else class="text-[9px] text-slate-400 italic">Aucune opportunité identifiée</p>
      </div>

      <div class="p-5 bg-orange-50 dark:bg-orange-950/20 rounded-xl border border-orange-200 dark:border-orange-900/30">
        <h4 class="text-[9px] font-black uppercase tracking-widest text-orange-600 dark:text-orange-400 mb-3 flex items-center gap-2">
          <AlertTriangle class="w-3.5 h-3.5" /> Menaces
        </h4>
        <div v-if="menaces.length" class="space-y-2">
          <div v-for="(m, mi) in menaces" :key="mi" class="text-[10px] font-bold text-orange-700 dark:text-orange-300 bg-white dark:bg-amani-dark-surface p-2.5 rounded-lg border border-orange-100 dark:border-orange-900/20">
            <span class="text-[8px] text-slate-400 uppercase">[{{ m.portee }}]</span>
            {{ m.variable }} → {{ m.changement }}
          </div>
        </div>
        <p v-else class="text-[9px] text-slate-400 italic">Aucune menace identifiée</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Plus, Trash2, Zap, ChevronUp, ChevronDown, TrendingUp, AlertTriangle } from 'lucide-vue-next'

let keyCounter = 0
function nextKey() { return '_k' + (++keyCounter) }

const items = ref([
  { _key: nextKey(), type: 'force', portee: 'univers', element: 'Énergie Solaire', variable: 'Technologie', changement: 'Innovation panneaux bifaciaux' },
  { _key: nextKey(), type: 'force', portee: 'produit', element: 'Kit Solaire Pro', variable: 'Qualité', changement: 'Certification ISO garantie' },
  { _key: nextKey(), type: 'faiblesse', portee: 'univers', element: 'Énergie Solaire', variable: 'Couverture', changement: 'Réseau SAV limité en zones rurales' },
  { _key: nextKey(), type: 'opportunite', portee: 'univers', element: 'Énergie Solaire', variable: 'Démographie', changement: 'Hausse de 15% population urbaine' },
  { _key: nextKey(), type: 'opportunite', portee: 'concurrent', element: 'Virunga SARL', variable: 'Prix', changement: 'Hausse de 20% de leurs tarifs' },
  { _key: nextKey(), type: 'menace', portee: 'concurrent', element: 'SNEL', variable: 'Nouvel entrant', changement: 'Lancement d\'une offre solaire low-cost' },
  { _key: nextKey(), type: 'menace', portee: 'univers', element: 'Énergie Solaire', variable: 'Régulation', changement: 'Nouvelle taxe à l\'importation' },
])

const filtreType = ref('tout')
const filtrePortee = ref('tout')

const comptes = computed(() => ({
  force: items.value.filter(i => i.type === 'force').length,
  faiblesse: items.value.filter(i => i.type === 'faiblesse').length,
  opportunite: items.value.filter(i => i.type === 'opportunite').length,
  menace: items.value.filter(i => i.type === 'menace').length,
}))

const typeOptions = computed(() => [
  { key: 'tout', label: 'Tout', activeClass: 'bg-slate-800 text-white dark:bg-white dark:text-slate-900', count: items.value.length },
  { key: 'force', label: 'Forces', activeClass: 'bg-emerald-600 text-white', count: comptes.value.force },
  { key: 'faiblesse', label: 'Faiblesses', activeClass: 'bg-rose-600 text-white', count: comptes.value.faiblesse },
  { key: 'opportunite', label: 'Opportunités', activeClass: 'bg-blue-600 text-white', count: comptes.value.opportunite },
  { key: 'menace', label: 'Menaces', activeClass: 'bg-orange-600 text-white', count: comptes.value.menace },
])

const scopeOptions = [
  { key: 'tout', label: 'Tout' },
  { key: 'univers', label: 'Univers' },
  { key: 'produit', label: 'Produit' },
  { key: 'concurrent', label: 'Concurrent' },
]

const filteredItems = computed(() => {
  return items.value.filter(i => {
    if (filtreType.value !== 'tout' && i.type !== filtreType.value) return false
    if (filtrePortee.value !== 'tout' && i.portee !== filtrePortee.value) return false
    return true
  })
})

const forces = computed(() => items.value.filter(i => i.type === 'force'))
const faiblesses = computed(() => items.value.filter(i => i.type === 'faiblesse'))
const opportunites = computed(() => items.value.filter(i => i.type === 'opportunite'))
const menaces = computed(() => items.value.filter(i => i.type === 'menace'))

function rowClass(type) {
  const map = { force: '', faiblesse: '', opportunite: '', menace: '' }
  return map[type] || ''
}

function typeSelectClass(type) {
  const map = {
    force: 'text-emerald-600 border-emerald-200',
    faiblesse: 'text-rose-600 border-rose-200',
    opportunite: 'text-blue-600 border-blue-200',
    menace: 'text-orange-600 border-orange-200',
  }
  return map[type] || ''
}

function ajouterLigne() {
  items.value.push({ _key: nextKey(), type: 'force', portee: 'univers', element: '', variable: '', changement: '' })
}

function supprimerLigne(key) {
  const idx = items.value.findIndex(i => i._key === key)
  if (idx !== -1) items.value.splice(idx, 1)
}

function getItemIndex(key) {
  return items.value.findIndex(i => i._key === key)
}
</script>

<style scoped>
select option {
  color: #1e293b;
}
.dark select option {
  color: #e2e8f0;
  background: #1e293b;
}
</style>
