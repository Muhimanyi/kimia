<template>
  <div class="p-6 bg-gray-50 dark:bg-gray-900 min-h-screen space-y-8">
    <h1 class="text-2xl font-bold text-center text-gray-800 dark:text-gray-100">
      Analyse du Marché & Concurrence — {{ currentSectionLabel }}
    </h1>

    <div class="space-y-10 animate-fade-in">
      <!-- Premium Strategic Navigation Sub-Header -->
      <div
        class="flex flex-wrap items-center gap-3 bg-white dark:bg-amani-dark-surface p-4 rounded-xl border border-slate-100 dark:border-amani-dark-border shadow-xl shadow-amani-primary/5 sticky top-4 z-50 backdrop-blur-xl bg-white/90">
        <button v-for="s in navSections" :key="s.key" @click="currentSection = s.key" :class="btnClass(s.key)"
          class="px-6 py-3 rounded-xl text-[10px] font-black uppercase  tracking-widest transition-all duration-500 relative group overflow-hidden">
          <div v-if="currentSection === s.key"
            class="absolute inset-0 bg-gradient-to-r from-amani-primary to-blue-600 opacity-20 group-hover:opacity-30 transition-opacity">
          </div>
          <span class="relative z-10">{{ s.label }}</span>
        </button>

        <div class="flex-1"></div>

        <button @click="saveAll"
          class="px-6 py-3 bg-amani-accent text-white rounded-xl text-[10px] font-black uppercase  tracking-widest shadow-xl shadow-amani-accent/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-2">
          <Save class="w-4 h-4" /> Enregistrer
        </button>
      </div>

      <!-- Active Indicator Bar -->
      <div class="flex items-center gap-4 px-6">
        <div class="h-1 flex-1 bg-slate-100 dark:bg-amani-dark-border rounded-full overflow-hidden">
          <div class="h-full bg-amani-primary transition-all duration-700"
            :style="{ width: `${((navSections.findIndex(s => s.key === currentSection) + 1) / navSections.length) * 100}%` }">
          </div>
        </div>
        <span class="text-[9px] font-black uppercase  text-slate-400 tracking-[0.2em]">{{ currentSectionLabel
        }}</span>
      </div>

      <!-- ========== SECTION RENDERING ENGINE ========== -->
      <transition name="fade-scale" mode="out-in">
        <div :key="currentSection" class="min-h-[600px]">

          <!-- Integrated Comparison Matrix -->
          <div v-show="currentSection === 'comparaison'">
            <TableauComparatif :data="univers" />
          </div>

          <!-- Dynamic Data Sections -->
          <div v-for="section in sections" :key="section.key" v-show="currentSection === section.key">
            <div
              class="rounded-xl border border-slate-100 dark:border-amani-dark-border bg-white dark:bg-amani-dark-surface shadow-2xl overflow-hidden">
              <div
                class="p-6 border-b border-slate-100 dark:border-amani-dark-border flex justify-between items-center bg-slate-50/50 dark:bg-amani-dark-bg/30">
                <div class="flex items-center gap-4">
                  <div
                    class="w-10 h-10 bg-amani-primary text-white rounded-xl flex items-center justify-center font-black  shadow-lg shadow-amani-primary/20">
                    {{ section.label[0] }}
                  </div>
                  <h3 class="text-sm font-black uppercase  tracking-widest text-amani-primary dark:text-white">{{
                    section.label }}</h3>
                </div>
              </div>

              <div class="p-6 lg:p-6">
                <ProblemesSolutions v-if="section.type === 'probleme'" :section="section" />
                <CoutsDirects v-if="section.type === 'costs'" :section="section" />

                <!-- Legacy / Invariable Table Handler -->
                <div v-if="section.type === 'invariable'"
                  class="overflow-x-auto mb-8 border border-slate-100 dark:border-amani-dark-border rounded-xl shadow-inner bg-slate-50/30">
                  <table class="min-w-full border-collapse">
                    <thead>
                      <tr class="bg-slate-100 dark:bg-amani-dark-bg/50">
                        <th
                          class="px-8 py-6 text-left text-[10px] font-black uppercase  text-slate-400 tracking-widest border-b border-white">
                          Désignation</th>
                        <th v-for="(c, ci) in section.columns" :key="ci"
                          class="px-8 py-6 text-center text-[10px] font-black uppercase  text-amani-primary border-b border-white">
                          {{ c }}</th>
                        <th
                          class="px-8 py-6 text-center text-[10px] font-black uppercase  text-slate-400 border-b border-white">
                          Actions</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-50">
                      <tr v-for="(r, ri) in section.rows" :key="ri" class="group hover:bg-white transition-colors">
                        <td class="px-8 py-5">
                          <input v-model="r.name"
                            class="w-full h-11 bg-white border border-slate-100 rounded-xl px-4 text-xs font-bold  outline-none focus:ring-4 focus:ring-amani-accent/5" />
                        </td>
                        <td v-for="(col, ci) in section.columns" :key="ci" class="px-8 py-5">
                          <input v-model="r.values[ci]"
                            class="w-full h-11 bg-white border border-slate-100 rounded-xl px-4 text-xs font-bold  text-center outline-none focus:ring-4 focus:ring-amani-accent/5" />
                        </td>
                        <td class="px-8 py-5 text-center">
                          <button @click="removeRow(section.key, ri)"
                            class="p-3 text-slate-100 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all opacity-0 group-hover:opacity-100">
                            <Trash2 class="w-5 h-5" />
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <div class="p-6">
                    <button @click="addRowSection(section.key)"
                      class="w-full h-12 border-2 border-dashed border-slate-200 rounded-xl text-[10px] font-black uppercase  text-slate-400 hover:border-amani-primary hover:text-amani-primary transition-all flex items-center justify-center gap-2">
                      <Plus class="w-4 h-4" /> Ajouter un élément invariable
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Strategic External Modules -->
          <div v-show="currentSection === 'distribution'"> <circuit-de-distribution /> </div>
          <div v-show="currentSection === 'budget'"> <Budget-de-vente /> </div>
          <div v-show="currentSection === 'marche'">
            <Marche />
          </div>
          <div v-show="currentSection === 'demande'">
            <Demande />
          </div>
          <div v-show="currentSection === 'invariables'">
            <Invariables />
          </div>
          <div v-show="currentSection === 'objectives'">
            <Objectifs />
          </div>
          <div v-show="currentSection === 'ffom'">
            <div class="rounded-xl border border-slate-100 dark:border-amani-dark-border bg-white dark:bg-amani-dark-surface shadow-2xl overflow-hidden">
              <AnalyseFFOM />
            </div>
          </div>

        </div>
      </transition>
    </div>
  </div>
  <!-- Modals for add column/variable/step -->
  <transition name="fade-scale">
    <div v-if="openModal" class="fixed inset-0 backdrop-blur-sm bg-black/30 flex items-center justify-center z-50"
      @click.self="openModal = false">
      <div class="bg-white/90 dark:bg-gray-800/80 rounded-xl shadow p-6 w-80">
        <h3 class="text-lg font-semibold mb-3">Nouvelle étape</h3>
        <input v-model="nouvelleEtape" @keyup.enter="ajouterEtape" placeholder="Nom de l'étape"
          class="w-full px-3 py-2 mb-3 border rounded" />
        <div class="flex gap-2 mb-3">
          <input v-model.number="nouvelleMarge" type="number" placeholder="Marge (%)"
            class="w-1/2 px-3 py-2 border rounded" />
          <input v-model.number="nouveauDelai" type="number" placeholder="Délai (j)"
            class="w-1/2 px-3 py-2 border rounded" />
        </div>
        <div class="flex justify-end gap-2">
          <button @click="openModal = false" class="px-3 py-2 bg-gray-200 rounded">
            Annuler
          </button>
          <button @click="ajouterEtape" class="px-3 py-2 bg-indigo-600 text-white rounded">
            Ajouter
          </button>
        </div>
      </div>
    </div>
  </transition>

  <transition name="fade-scale">
    <div v-if="openModalColonne"
      class="fixed inset-0 backdrop-blur-sm bg-black/30 flex items-center justify-center z-50"
      @click.self="openModalColonne = false">
      <div class="bg-white/90 dark:bg-gray-800/80 rounded-xl shadow p-6 w-80">
        <h3 class="text-lg font-semibold mb-3">Nouvelle colonne</h3>
        <input v-model="nouvelleColonne" @keyup.enter="ajouterColonne" placeholder="Nom colonne"
          class="w-full px-3 py-2 mb-3 border rounded" />
        <div class="flex justify-end gap-2">
          <button @click="openModalColonne = false" class="px-3 py-2 bg-gray-200 rounded">
            Annuler
          </button>
          <button @click="ajouterColonne" class="px-3 py-2 bg-indigo-600 text-white rounded">
            Ajouter
          </button>
        </div>
      </div>
    </div>
  </transition>

  <transition name="fade-scale">
    <div v-if="openModalVariable"
      class="fixed inset-0 backdrop-blur-sm bg-black/30 flex items-center justify-center z-50"
      @click.self="openModalVariable = false">
      <div class="bg-white/90 dark:bg-gray-800/80 rounded-xl shadow p-6 w-80">
        <h3 class="text-lg font-semibold mb-3">Nouvelle variable</h3>
        <input v-model="nouvelleVariable" @keyup.enter="ajouterColonneComp" placeholder="Nom variable"
          class="w-full px-3 py-2 mb-3 border rounded" />
        <div class="flex justify-end gap-2">
          <button @click="openModalVariable = false" class="px-3 py-2 bg-gray-200 rounded">
            Annuler
          </button>
          <button @click="ajouterColonneComp" class="px-3 py-2 bg-indigo-600 text-white rounded">
            Ajouter
          </button>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { Plus, Trash2, X } from 'lucide-vue-next'
import TableauComparatif from './TableauComparatif.vue'
import ProblemesSolutions from './ProblemesSolutions.vue'
import CoutsDirects from './CoutsDirects.vue'
import CircuitDeDistribution from './CircuitDeDistribution.vue'
import Marche from './Marche.vue'
import Demande from './Demande.vue'
import BudgetDeVente from './BudgetDeVente.vue'
import Invariables from './Invariables.vue'
import Objectifs from './Objectifs.vue'
import AnalyseFFOM from './AnalyseFFOM.vue'

/* ---------- Navigation ---------- */
const currentSection = ref('comparaison')
const navSections = [
  { key: 'comparaison', label: 'Tableau comparatif' },
  { key: 'budget', label: 'Produit & Budget' },
  { key: 'probleme', label: 'Problèmes & Solutions' },
  { key: 'objectives', label: 'Objectifs & Stratégies' },
  { key: 'ffom', label: 'Forces & Menaces' },
  { key: 'invariables', label: 'Invariables' },
  { key: 'distribution', label: 'Circuit de Distribution' },
  { key: 'marche', label: 'Analyse Marché' },
  { key: 'demande', label: 'Analyse Demande' },
]

const currentSectionLabel = computed(() => {
  if (currentSection.value === 'comparaison') return 'Comparaison'
  if (currentSection.value === 'distribution') return 'Circuit de distribution'
  const s = navSections.find((x) => x.key === currentSection.value)
  return s ? s.label : 'Section'
})

const btnClass = (key) =>
  currentSection.value === key
    ? 'bg-amani-primary text-white shadow-lg shadow-amani-primary/20 scale-105'
    : 'bg-slate-50 dark:bg-amani-dark-bg text-slate-400 hover:text-amani-primary dark:hover:text-white'

/* ---------- Strategic Data (Proprietary Architecture) ---------- */
const univers = reactive({
  UCR: [
    {
      nominamtion: 'Hydroélectrique',
      concurents: [
        {
          nomination: 'Virunga SARL',
          variables: { qualite: 10, notoriete: 8, anciennete: 4, durabilite: 10 },
          legende: { qualite: 'Très bonne', notoriete: 'Bonne réputation', anciennete: 'Moyen', durabilite: 'Très durable' },
        },
        {
          nomination: 'SOCODE',
          variables: { qualite: 8, notoriete: null, anciennete: 3.5, durabilite: 9 },
          legende: { qualite: 'Bonne', notoriete: 'Pas évaluée', anciennete: 'Faible', durabilite: 'Durable' },
        },
        {
          nomination: 'SNEL',
          variables: { qualite: 6, notoriete: 7, anciennete: 10, durabilite: null },
          legende: { qualite: 'Moyenne', notoriete: 'Bonne', anciennete: 'Élevée', durabilite: 'Non évaluée' },
        },
      ],
    },
  ],
})

const sections = reactive([
  {
    key: 'costs',
    label: 'Coûts directs',
    type: 'costs',
    data: { costs: [{ label: 'Matière Première', qty: 100, pu: 2 }] },
  },
  {
    key: 'probleme',
    label: 'Problèmes & Solutions',
    type: 'probleme',
    data: {
      problemes: '',
      solutions: '',
      similarite: [{ nom: 'Standard de Qualité', cote: '8' }],
      differenciation: [{ produit: 'Offre Premium Amani', invariable: 'Haut de Gamme', variable: 'Support 24/7', prixCible: '95', communication: 'Direct B2B' }],
    },
  },
])

/* ---------- Utilities (Legacy support for generic table types if needed) ---------- */
const addRowSection = (key) => {
  const s = sections.find((x) => x.key === key)
  if (s && s.columns) s.rows.push({ name: '', values: s.columns.map(() => '') })
}

const removeRow = (key, ri) => {
  const s = sections.find((x) => x.key === key)
  if (s && ri >= 0 && ri < (s.rows || []).length) s.rows.splice(ri, 1)
}

const saveAll = () => {
  alert('Analyse stratégique enregistrée.')
}
</script>

<style scoped>
.fade-scale-enter-active,
.fade-scale-leave-active {
  transition: all 0.25s ease;
}

.fade-scale-enter-from,
.fade-scale-leave-to {
  opacity: 0;
  transform: scale(0.98);
}
</style>
