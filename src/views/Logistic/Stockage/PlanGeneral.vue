<template>
  <div class="p-4 space-y-4 animate-in fade-in duration-500 pb-10 font-inter">
    <div class="flex items-center justify-between mb-4">
      <div>
        <h1 class="text-xl font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none">Plan <span class="text-amani-primary">Général</span></h1>
        <p class="text-[9px] text-slate-400 uppercase font-black tracking-[0.3em] mt-1 font-poppins">Conditions, capacité & provisions</p>
      </div>
      <button @click="openCreateModal" class="px-4 py-2.5 bg-amani-primary text-white rounded-lg text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all active:scale-95 flex items-center gap-2 font-poppins">
        <PlusCircle class="w-4 h-4" /> Nouveau Plan
      </button>
    </div>

    <table class="w-full text-left border-collapse bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
      <thead>
        <tr class="text-slate-400 text-[9px] font-black uppercase tracking-widest bg-slate-50/50 dark:bg-slate-950/50 border-b border-slate-100 dark:border-slate-800 font-poppins">
          <th class="p-3">Nom & Réf.</th>
          <th class="p-3">Produit</th>
          <th class="p-3">Conditions</th>
          <th class="p-3">Projet</th>
          <th class="p-3 text-right">Capacité</th>
          <th class="p-3 text-right">Besoin</th>
          <th class="p-3 text-right">Actions</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
        <tr v-for="plan in plansGeneraux" :key="plan.id" class="group hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-all">
          <td class="p-3">
            <p class="text-xs font-black text-slate-900 dark:text-white font-poppins leading-none group-hover:text-amani-primary transition-colors">{{ plan.nom }}</p>
            <p class="text-[9px] text-amani-primary/60 font-black uppercase tracking-wider mt-0.5">{{ plan.id }}</p>
          </td>
          <td class="p-3">
            <span class="text-[10px] font-bold text-slate-600 dark:text-slate-300">{{ plan.produit_ref }}</span>
            <span class="text-[8px] text-slate-400 block mt-0.5">{{ plan.articles_lies.length }} article{{ plan.articles_lies.length > 1 ? 's' : '' }}</span>
          </td>
          <td class="p-3">
            <span v-if="plan.conditions.temperature_min != null" class="text-[9px] text-slate-400 font-black">🌡 {{ plan.conditions.temperature_min }}~{{ plan.conditions.temperature_max }}°C</span>
            <span v-if="plan.conditions.humidite_max != null" class="text-[9px] text-slate-400 font-black ml-2">💧 ≤{{ plan.conditions.humidite_max }}%</span>
            <span v-if="plan.conditions.danger.length" class="text-[9px] text-rose-500 font-black ml-2">⚠ {{ plan.conditions.danger.length }}</span>
            <span v-if="plan.conditions_par_article && Object.keys(plan.conditions_par_article).length" class="text-[8px] text-blue-500 block mt-0.5 font-bold">{{ Object.keys(plan.conditions_par_article).length }} spécifique{{ Object.keys(plan.conditions_par_article).length > 1 ? 's' : '' }}</span>
          </td>
          <td class="p-3">
            <span class="text-[9px] font-bold text-slate-600 dark:text-slate-300">{{ plan.projet || '—' }}</span>
          </td>
          <td class="p-3 text-right"><span class="text-sm font-black font-poppins text-slate-700 dark:text-white">{{ plan.capacite_estimee.toLocaleString() }}</span></td>
          <td class="p-3 text-right"><span class="text-sm font-black font-poppins text-amani-primary">{{ plan.besoin_genere.toLocaleString() }}</span></td>
          <td class="p-3 text-right">
            <div class="flex items-center justify-end gap-1">
              <button @click="openEditModal(plan)" class="px-2.5 py-1.5 bg-white dark:bg-slate-800 text-slate-400 hover:text-amani-primary rounded border border-slate-100 dark:border-slate-700 text-[8px] font-black uppercase tracking-widest transition-all"><Edit3 class="w-3 h-3" /></button>
            </div>
          </td>
        </tr>
        <tr v-if="plansGeneraux.length === 0">
          <td colspan="7" class="p-8 text-center">
            <p class="text-[10px] text-slate-300 font-black uppercase tracking-widest font-poppins">Aucun plan général. Créez-en un.</p>
          </td>
        </tr>
      </tbody>
    </table>

    <Modal v-if="showModal" @close="closeModal">
      <template #body>
        <div class="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-2xl shadow-xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-300 max-h-[90vh]">
          <header class="p-4 bg-slate-950 text-white flex justify-between items-center shrink-0">
            <h3 class="text-sm font-black uppercase tracking-tighter font-poppins">{{ editMode ? 'Éditer' : 'Nouveau' }} <span class="text-amani-primary">Plan Général</span></h3>
            <button @click="closeModal" class="p-1.5 hover:bg-white/10 rounded-lg transition-all"><X class="w-4 h-4" /></button>
          </header>
          <div class="p-4 space-y-4 overflow-y-auto">
            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-1">
                <label class="text-[9px] font-black uppercase text-slate-400 tracking-widest font-poppins">Nom du Plan</label>
                <input v-model="form.nom" placeholder="Ex: Produits Frais" class="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-transparent focus:border-amani-primary rounded-lg text-[10px] font-black uppercase tracking-widest outline-none transition-all dark:text-white" />
              </div>
              <div class="space-y-1">
                <label class="text-[9px] font-black uppercase text-slate-400 tracking-widest font-poppins">Produit de Référence</label>
                <select @change="onProductChange" v-model="form.produit_ref" class="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-transparent focus:border-amani-primary rounded-lg text-[10px] font-black uppercase tracking-widest outline-none dark:text-white appearance-none cursor-pointer">
                  <option value="">Sélectionner...</option>
                  <option v-for="p in stockStore.stockLevels.value" :key="p.ref" :value="p.ref">{{ p.ref }} — {{ p.name }}</option>
                </select>
              </div>
            </div>

            <div class="space-y-1">
              <label class="text-[9px] font-black uppercase text-slate-400 tracking-widest font-poppins">Projet de Stockage</label>
              <input v-model="form.projet" placeholder="Ex: Distribution Alimentaire 2026" class="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-transparent focus:border-amani-primary rounded-lg text-[10px] font-black uppercase tracking-tighter outline-none transition-all dark:text-white" />
            </div>

            <div v-if="selectedCategory" class="bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 overflow-hidden">
              <div class="p-3 border-b border-slate-100 dark:border-slate-700 flex items-center gap-2">
                <Package class="w-3 h-3 text-amani-primary" />
                <span class="text-[9px] font-black uppercase text-slate-400 tracking-widest font-poppins">Articles <span class="text-amani-primary">{{ stockCategoryLabels[selectedCategory] || selectedCategory }}</span></span>
                <span class="text-[8px] text-slate-400 font-bold ml-auto">{{ selectedArticles.length }}/{{ categoryArticles.length }} sélectionné{{ selectedArticles.length > 1 ? 's' : '' }}</span>
              </div>
              <table class="w-full text-left border-collapse bg-white/50 dark:bg-slate-900/50">
                <thead>
                  <tr class="text-[8px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-100 dark:border-slate-700">
                    <th class="p-2 w-8"><input type="checkbox" :checked="allSelected" @change="toggleAll" class="rounded text-amani-primary" /></th>
                    <th class="p-2">Réf.</th>
                    <th class="p-2">Nom</th>
                    <th class="p-2 text-right w-24">Qté Provision</th>
                    <th class="p-2">Unité</th>
                    <th class="p-2 w-24 text-center">Conditions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
                  <tr v-for="art in categoryArticles" :key="art.ref" class="group hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-all">
                    <td class="p-2"><input type="checkbox" :checked="selectedArticles.includes(art.ref)" @change="toggleArticle(art.ref)" class="rounded text-amani-primary" /></td>
                    <td class="p-2 text-[9px] font-bold text-slate-600 dark:text-slate-300">{{ art.ref }}</td>
                    <td class="p-2 text-[9px] text-slate-700 dark:text-white">{{ art.name }}</td>
                    <td class="p-2 text-right">
                      <input v-if="selectedArticles.includes(art.ref)" type="number" v-model.number="quantitesProvision[art.ref]" @input="recalculeCapacite" min="0" class="w-20 px-2 py-1 bg-white dark:bg-slate-900 border border-transparent focus:border-amani-primary rounded text-[9px] font-black text-right outline-none dark:text-white" />
                      <span v-else class="text-[9px] text-slate-300">—</span>
                    </td>
                    <td class="p-2 text-[8px] text-slate-400 uppercase">{{ art.unit }}</td>
                    <td class="p-2 text-center">
                      <div v-if="selectedArticles.includes(art.ref)" class="flex items-center justify-center gap-1">
                        <button @click.stop="editArticleConditions(art.ref)" class="px-2 py-0.5 text-[7px] font-black uppercase tracking-widest rounded border transition-all"
                          :class="hasSpecificConditions(art.ref) ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' : 'bg-slate-100 dark:bg-slate-700 text-slate-400 border-slate-200 dark:border-slate-600'">
                          {{ hasSpecificConditions(art.ref) ? 'Modif.' : 'Ajouter' }}
                        </button>
                        <button v-if="hasSpecificConditions(art.ref)" @click.stop="supprimerConditionsArticle(art.ref)" class="p-0.5 text-rose-400 hover:text-rose-500 transition-colors"><X class="w-2.5 h-2.5" /></button>
                      </div>
                      <span v-else class="text-[8px] text-slate-300">—</span>
                    </td>
                  </tr>
                </tbody>
              </table>
              <div v-if="selectedArticles.length" class="p-3 bg-white/80 dark:bg-slate-900/80 border-t border-slate-100 dark:border-slate-700 flex items-center gap-4">
                <span class="text-[10px] font-black text-slate-500 font-poppins">Capacité estimée : <span class="text-amani-primary text-sm">{{ computedCapacity.toLocaleString() }}</span> unités</span>
                <span class="text-[8px] text-slate-400">(somme des qtés provision)</span>
              </div>
            </div>

            <div v-if="editingArticleConditionsRef" class="bg-blue-50 dark:bg-blue-950/30 p-4 rounded-xl border border-blue-200 dark:border-blue-800 space-y-3">
              <div class="flex items-center justify-between">
                <p class="text-[9px] font-black uppercase text-blue-600 dark:text-blue-400 tracking-widest font-poppins">Conditions spécifiques — <span class="underline">{{ editingArticleConditionsRef }}</span></p>
                <button @click="editingArticleConditionsRef = null" class="p-1 hover:bg-blue-500/10 rounded transition-all"><X class="w-3 h-3 text-blue-500" /></button>
              </div>
              <div class="space-y-2">
                <div v-for="(c, idx) in articleConditionsKV" :key="idx" class="flex items-center gap-2">
                  <input v-model="c.key" placeholder="Clé" class="flex-[3] px-3 py-2 bg-white dark:bg-slate-900 border border-blue-200 focus:border-blue-500 rounded-lg text-[9px] font-black uppercase tracking-widest outline-none dark:text-white" />
                  <input v-model="c.value" placeholder="Valeur" class="flex-[3] px-3 py-2 bg-white dark:bg-slate-900 border border-blue-200 focus:border-blue-500 rounded-lg text-[9px] font-black uppercase tracking-widest outline-none dark:text-white" />
                  <button @click="removeArticleCond(idx)" class="p-1.5 text-rose-400 hover:text-rose-500 transition-colors"><X class="w-3 h-3" /></button>
                </div>
                <button @click="addArticleCond" class="text-[8px] font-black uppercase tracking-widest text-blue-500 hover:text-blue-600 transition-colors flex items-center gap-1">
                  <PlusCircle class="w-3 h-3" /> Ajouter une condition
                </button>
              </div>
              <div class="space-y-1 mt-3 pt-3 border-t border-blue-200 dark:border-blue-700">
                <label class="text-[8px] font-black uppercase text-blue-500 tracking-widest font-poppins">Dangers spécifiques</label>
                <div class="flex flex-wrap gap-1.5">
                  <span v-for="(d, idx) in articleCondDangers" :key="idx" class="px-2 py-1 bg-rose-500/10 text-rose-500 rounded text-[8px] font-black uppercase tracking-widest flex items-center gap-1 border border-rose-500/20">
                    {{ d }}
                    <button @click="articleCondDangers.splice(idx, 1)" class="hover:text-white transition-colors"><X class="w-2.5 h-2.5" /></button>
                  </span>
                </div>
                <div class="flex gap-1.5">
                  <input v-model="articleDangerInput" @keydown.enter.prevent="ajouterArticleDanger" placeholder="Ajouter un danger..." class="flex-1 px-3 py-2 bg-white dark:bg-slate-900 border border-blue-200 focus:border-blue-500 rounded-lg text-[9px] font-black uppercase tracking-widest outline-none transition-all dark:text-white" />
                  <button @click="ajouterArticleDanger" class="px-3 py-2 bg-blue-500 text-white rounded-lg text-[8px] font-black uppercase tracking-widest hover:scale-105 transition-all">+</button>
                </div>
              </div>
              <div class="flex justify-end gap-2 pt-1">
                <button @click="editingArticleConditionsRef = null" class="px-3 py-1.5 bg-white dark:bg-slate-800 text-slate-400 rounded-lg text-[8px] font-black uppercase tracking-widest hover:text-rose-500 transition-all">Annuler</button>
                <button @click="saveArticleConditions" class="px-4 py-1.5 bg-blue-500 text-white rounded-lg text-[8px] font-black uppercase tracking-widest hover:scale-105 transition-all">Enregistrer</button>
              </div>
            </div>

            <div class="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700 space-y-3">
              <p class="text-[9px] font-black uppercase text-slate-400 tracking-widest font-poppins flex items-center gap-2">
                <Thermometer class="w-3 h-3" /> Conditions Générales <span class="text-[8px] text-slate-400 font-normal">(appliquées à tous les articles du plan)</span>
              </p>
              <div class="space-y-2">
                <div v-for="(c, idx) in generalConditionsKV" :key="idx" class="flex items-center gap-2">
                  <input v-model="c.key" placeholder="Clé" class="flex-[3] px-3 py-2 bg-white dark:bg-slate-900 border border-transparent focus:border-amani-primary rounded-lg text-[9px] font-black uppercase tracking-widest outline-none dark:text-white" />
                  <input v-model="c.value" placeholder="Valeur" class="flex-[3] px-3 py-2 bg-white dark:bg-slate-900 border border-transparent focus:border-amani-primary rounded-lg text-[9px] font-black uppercase tracking-widest outline-none dark:text-white" />
                  <button @click="removeGeneralCond(idx)" class="p-1.5 text-rose-400 hover:text-rose-500 transition-colors"><X class="w-3 h-3" /></button>
                </div>
                <button @click="addGeneralCond" class="text-[8px] font-black uppercase tracking-widest text-amani-primary hover:text-blue-600 transition-colors flex items-center gap-1">
                  <PlusCircle class="w-3 h-3" /> Ajouter une condition
                </button>
              </div>
              <div class="space-y-1 mt-3 pt-3 border-t border-slate-200 dark:border-slate-600">
                <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest font-poppins">Dangers généraux</label>
                <div class="flex flex-wrap gap-1.5">
                  <span v-for="(d, idx) in generalDangers" :key="idx" class="px-2 py-1 bg-rose-500/10 text-rose-500 rounded text-[8px] font-black uppercase tracking-widest flex items-center gap-1 border border-rose-500/20">
                    {{ d }}
                    <button @click="generalDangers.splice(idx, 1)" class="hover:text-white transition-colors"><X class="w-2.5 h-2.5" /></button>
                  </span>
                </div>
                <div class="flex gap-1.5">
                  <input v-model="newDanger" @keydown.enter.prevent="ajouterDanger" placeholder="Ajouter un danger général..." class="flex-1 px-3 py-2 bg-white dark:bg-slate-900 border border-transparent focus:border-rose-500 rounded-lg text-[9px] font-black uppercase tracking-widest outline-none transition-all dark:text-white" />
                  <button @click="ajouterDanger" class="px-3 py-2 bg-rose-500 text-white rounded-lg text-[8px] font-black uppercase tracking-widest hover:scale-105 transition-all">+</button>
                </div>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-1">
                <label class="text-[9px] font-black uppercase text-slate-400 tracking-widest font-poppins">Capacité Estimée</label>
                <input type="number" v-model.number="form.capacite_estimee" class="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-transparent focus:border-amani-primary rounded-lg text-sm font-black font-poppins text-amani-primary outline-none transition-all" />
              </div>
              <div class="space-y-1">
                <label class="text-[9px] font-black uppercase text-slate-400 tracking-widest font-poppins">Besoin Généré</label>
                <input type="number" v-model.number="form.besoin_genere" class="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-transparent focus:border-amani-primary rounded-lg text-sm font-black font-poppins text-amani-primary outline-none transition-all" />
              </div>
            </div>
          </div>
          <footer class="p-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-3 shrink-0">
            <button @click="closeModal" class="px-4 py-2.5 bg-white dark:bg-slate-800 text-slate-400 rounded-lg text-[9px] font-black uppercase tracking-widest hover:text-rose-500 transition-all font-poppins">Annuler</button>
            <button @click="savePlan" :disabled="!form.nom || !form.produit_ref" class="px-6 py-2.5 bg-amani-primary text-white rounded-lg text-[10px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all font-poppins flex items-center gap-2 disabled:opacity-30">
              <Save class="w-3.5 h-3.5" /> {{ editMode ? 'Sauvegarder' : 'Créer le Plan' }}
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
import { useStockageStore, type PlanStockageGeneral, type ConditionStockage, stockCategoryLabels } from '@/composables/useStockageStore'
import { useStockStore } from '@/composables/useStockStore'
import { PlusCircle, Edit3, Save, X, Thermometer, Package } from 'lucide-vue-next'

const store = useStockageStore()
const stockStore = useStockStore()
const { plansGeneraux, addPlanGeneral, updatePlanGeneral } = store

const showModal = ref(false)
const editMode = ref(false)
const editId = ref('')
const newDanger = ref('')
const selectedArticles = ref<string[]>([])
const selectedCategory = ref<string | null>(null)
const editingArticleConditionsRef = ref<string | null>(null)
const articleDangerInput = ref('')
const conditionsParArticle = ref<Record<string, ConditionStockage>>({})
const quantitesProvision = ref<Record<string, number>>({})

const generalConditionsKV = ref<{ key: string; value: string }[]>([])
const generalDangers = ref<string[]>([])
const articleConditionsKV = ref<{ key: string; value: string }[]>([])
const articleCondDangers = ref<string[]>([])

const defaultForm = () => ({
  id: '', nom: '', produit_ref: '', projet: '',
  conditions: { temperature_min: null, temperature_max: null, humidite_max: null, ventilation: false, danger: [] as string[] },
  conditions_par_article: {} as Record<string, ConditionStockage>,
  articles_lies: [] as string[],
  quantites_provision: {} as Record<string, number>,
  capacite_estimee: 0, besoin_genere: 0
})
const form = ref<PlanStockageGeneral>(defaultForm() as PlanStockageGeneral)

function condToKV(c: ConditionStockage): { key: string; value: string }[] {
  const r: { key: string; value: string }[] = []
  if (c.temperature_min != null) r.push({ key: 'Température Min', value: `${c.temperature_min} °C` })
  if (c.temperature_max != null) r.push({ key: 'Température Max', value: `${c.temperature_max} °C` })
  if (c.humidite_max != null) r.push({ key: 'Humidité Max', value: `${c.humidite_max} %` })
  if (c.ventilation) r.push({ key: 'Ventilation', value: 'Requise' })
  return r
}

function kvToCond(kv: { key: string; value: string }[]): ConditionStockage {
  const c: ConditionStockage = { temperature_min: null, temperature_max: null, humidite_max: null, ventilation: false, danger: [] }
  for (const entry of kv) {
    const k = entry.key.trim().toLowerCase()
    const v = entry.value.trim()
    if (k === 'température min' || k === 'temperature min') c.temperature_min = parseFloat(v) || null
    else if (k === 'température max' || k === 'temperature max') c.temperature_max = parseFloat(v) || null
    else if (k === 'humidité max' || k === 'humidite max') c.humidite_max = parseFloat(v) || null
    else if (k === 'ventilation' && v.toLowerCase() === 'requise') c.ventilation = true
  }
  return c
}

function loadGeneralConditions() {
  generalConditionsKV.value = condToKV(form.value.conditions)
  generalDangers.value = [...(form.value.conditions.danger || [])]
}

function loadArticleConditions() {
  if (!editingArticleConditionsRef.value) return
  const stored = conditionsParArticle.value[editingArticleConditionsRef.value]
  if (stored) {
    articleConditionsKV.value = condToKV(stored)
    articleCondDangers.value = [...(stored.danger || [])]
  } else {
    articleConditionsKV.value = []
    articleCondDangers.value = []
  }
}

function syncGeneralConditions() {
  const c = kvToCond(generalConditionsKV.value)
  c.danger = [...generalDangers.value]
  form.value.conditions = c
}

function addGeneralCond() { generalConditionsKV.value.push({ key: '', value: '' }) }
function removeGeneralCond(idx: number) { generalConditionsKV.value.splice(idx, 1); syncGeneralConditions() }

function addArticleCond() { articleConditionsKV.value.push({ key: '', value: '' }) }
function removeArticleCond(idx: number) { articleConditionsKV.value.splice(idx, 1) }

function syncArticleConditionsToStore() {
  if (!editingArticleConditionsRef.value) return
  const c = kvToCond(articleConditionsKV.value)
  c.danger = [...articleCondDangers.value]
  conditionsParArticle.value[editingArticleConditionsRef.value] = c
  form.value.conditions_par_article = { ...conditionsParArticle.value }
}

const categoryArticles = computed(() => {
  if (!selectedCategory.value) return []
  return stockStore.stockLevels.value.filter(a => a.category === selectedCategory.value)
})

const computedCapacity = computed(() => {
  return selectedArticles.value.reduce((sum, ref) => sum + (quantitesProvision.value[ref] || 0), 0)
})

const allSelected = computed(() => categoryArticles.value.length > 0 && selectedArticles.value.length === categoryArticles.value.length)

function hasSpecificConditions(ref: string) {
  return !!conditionsParArticle.value[ref]
}

function editArticleConditions(ref: string) {
  editingArticleConditionsRef.value = ref
  loadArticleConditions()
}

function saveArticleConditions() {
  syncArticleConditionsToStore()
  editingArticleConditionsRef.value = null
}

function supprimerConditionsArticle(ref: string) {
  delete conditionsParArticle.value[ref]
  form.value.conditions_par_article = { ...conditionsParArticle.value }
}

function ajouterArticleDanger() {
  const v = articleDangerInput.value.trim()
  if (v && !articleCondDangers.value.includes(v)) { articleCondDangers.value.push(v); articleDangerInput.value = '' }
}

function toggleAll() {
  if (allSelected.value) {
    selectedArticles.value = []
  } else {
    selectedArticles.value = categoryArticles.value.map(a => a.ref)
    for (const art of categoryArticles.value) {
      if (quantitesProvision.value[art.ref] === undefined) quantitesProvision.value[art.ref] = art.qty
    }
  }
  syncForm()
}

function toggleArticle(ref: string) {
  const idx = selectedArticles.value.indexOf(ref)
  if (idx >= 0) {
    selectedArticles.value.splice(idx, 1)
    delete conditionsParArticle.value[ref]
    delete quantitesProvision.value[ref]
  } else {
    selectedArticles.value.push(ref)
    if (quantitesProvision.value[ref] === undefined) quantitesProvision.value[ref] = stockStore.stockLevels.value.find(a => a.ref === ref)?.qty || 0
  }
  syncForm()
}

function recalculeCapacite() {
  form.value.capacite_estimee = computedCapacity.value
}

function syncForm() {
  form.value.articles_lies = [...selectedArticles.value]
  form.value.quantites_provision = { ...quantitesProvision.value }
  form.value.capacite_estimee = computedCapacity.value
}

function onProductChange() {
  const prod = stockStore.stockLevels.value.find(p => p.ref === form.value.produit_ref)
  selectedCategory.value = prod?.category || null
  selectedArticles.value = []
  conditionsParArticle.value = {}
  quantitesProvision.value = {}
  editingArticleConditionsRef.value = null
  form.value.articles_lies = []
  form.value.quantites_provision = {}
  form.value.capacite_estimee = 0
  if (selectedCategory.value) {
    selectedArticles.value = categoryArticles.value.map(a => a.ref)
    for (const art of categoryArticles.value) {
      quantitesProvision.value[art.ref] = art.qty
    }
    syncForm()
  }
}

function ajouterDanger() {
  const v = newDanger.value.trim()
  if (v && !generalDangers.value.includes(v)) { generalDangers.value.push(v); newDanger.value = '' }
}

function openCreateModal() {
  editMode.value = false; editId.value = ''
  form.value = { ...defaultForm(), id: `PG-${Date.now()}` } as PlanStockageGeneral
  selectedCategory.value = null
  selectedArticles.value = []
  conditionsParArticle.value = {}
  quantitesProvision.value = {}
  editingArticleConditionsRef.value = null
  generalConditionsKV.value = []
  generalDangers.value = []
  showModal.value = true
}

function openEditModal(plan: PlanStockageGeneral) {
  editMode.value = true; editId.value = plan.id
  form.value = JSON.parse(JSON.stringify(plan))
  loadGeneralConditions()
  selectedArticles.value = [...(plan.articles_lies || [])]
  conditionsParArticle.value = plan.conditions_par_article ? { ...plan.conditions_par_article } : {}
  quantitesProvision.value = plan.quantites_provision ? { ...plan.quantites_provision } : {}
  const prod = stockStore.stockLevels.value.find(p => p.ref === plan.produit_ref)
  selectedCategory.value = prod?.category || null
  editingArticleConditionsRef.value = null
  showModal.value = true
}

function closeModal() {
  showModal.value = false
  editingArticleConditionsRef.value = null
}

function savePlan() {
  if (editingArticleConditionsRef.value) syncArticleConditionsToStore()
  syncGeneralConditions()
  const payload = { ...form.value, conditions_par_article: { ...conditionsParArticle.value }, quantites_provision: { ...quantitesProvision.value } }
  if (editMode.value) updatePlanGeneral(editId.value, payload)
  else addPlanGeneral(payload)
  closeModal()
}
</script>
