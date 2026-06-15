<template>
  <div class="p-5 space-y-8">
    <!-- LISTE DES INVARIABLES -->
    <div v-if="!selectedInvariable">
      <h2 class="text-2xl font-semibold mb-4">Invariables</h2>
      <div class="space-y-3">
        <div
          v-for="(invar, index) in invariables"
          :key="index"
          class="flex items-center justify-between p-4 border rounded-xl hover:bg-gray-50 cursor-pointer"
          @click="openQuestionnaire(invar)"
        >
          <div>
            <h4 class="font-medium text-gray-800">{{ invar.nom }}</h4>
            <p class="text-sm text-gray-500">{{ invar.description }}</p>
          </div>
          <div class="flex gap-2">
            <button
              @click.stop="openEditInvariable(invar, index)"
              class="text-blue-500 hover:underline text-sm"
            >
              Modifier
            </button>
            <button
              @click.stop="removeInvariable(index)"
              class="text-red-500 hover:underline text-sm"
            >
              Supprimer
            </button>
          </div>
        </div>
      </div>
      <button
        @click="openAddInvariable"
        class="mt-4 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
      >
        Ajouter une invariable
      </button>
    </div>

    <!-- QUESTIONNAIRES + CONTENU -->
    <div v-if="selectedInvariable">
      <button
        @click="selectedInvariable = null"
        class="mb-4 px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
      >
        ← Retour aux invariables
      </button>

      <h2 class="text-2xl font-semibold mb-4">
        Questionnaires pour : {{ selectedInvariable.nom }}
      </h2>
      <button @click="openAddQuestionnaire()" class="p-2 rounded bg-green-600 text-white mb-3">
        Ajouter un questionnaire
      </button>

      <div
        v-for="(q, index) in selectedInvariable.questionnaires"
        :key="index"
        class="mb-6 p-4 border rounded-xl"
      >
        <div class="flex justify-between items-center mb-2">
          <div>
            <h4 class="font-medium text-gray-800">{{ q.nom }}</h4>
            <p class="text-sm text-gray-500">{{ q.description }}</p>
          </div>
          <div class="flex gap-2">
            <button
              @click.stop="openEditQuestionnaire(q, index)"
              class="text-blue-500 hover:underline text-sm"
            >
              Modifier
            </button>
            <button
              @click.stop="removeQuestionnaire(index)"
              class="text-red-500 hover:underline text-sm"
            >
              Supprimer
            </button>
          </div>
        </div>

        <!-- FORMULAIRE AVEC ASSERTIONS -->
        <div v-for="(question, qIdx) in q.questions" :key="qIdx" class="mb-3">
          <label class="font-semibold">{{ question.text }}</label>
          <div class="flex flex-col ml-4 mt-1">
            <div
              v-for="(assertion, aIdx) in question.assertions"
              :key="aIdx"
              class="flex items-center gap-2 mb-1"
            >
              <input type="checkbox" v-model="assertion.checked" />
              <span>{{ assertion.text }}</span>
              <button
                @click="removeAssertionInForm(qIdx, aIdx, q)"
                class="px-1 py-0.5 bg-red-500 text-white rounded text-xs"
              >
                X
              </button>
            </div>
            <div class="flex gap-2 mt-1">
              <input
                v-model="newAssertion[qIdx]"
                placeholder="Nouvelle assertion"
                class="px-2 py-1 border rounded flex-1"
              />
              <button
                @click="addAssertionInForm(qIdx, q)"
                class="px-2 py-1 bg-green-500 text-white rounded"
              >
                Ajouter
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- MODAL INVARIABLE -->
    <Modal v-if="addInvariableModal" @close="closeAddInvariable">
      <template #body>
        <div
          class="no-scrollbar relative w-full max-w-[700px] overflow-y-auto rounded-xl bg-white p-4 dark:bg-gray-900 lg:p-6"
        >
          <h3 class="text-xl font-semibold mb-4">
            {{ isEditInvariable ? 'Modifier Invariable' : 'Ajouter Invariable' }}
          </h3>

          <input
            v-model="currentInvariable.nom"
            placeholder="Nom de l'invariable"
            class="w-full px-2 py-1 border rounded mb-2"
          />
          <textarea
            v-model="currentInvariable.description"
            placeholder="Description"
            class="w-full px-2 py-1 border rounded mb-3"
          />

          <!-- Sélections -->
          <div class="grid grid-cols-2 gap-3 mb-3">
            <div>
              <label>Produit</label>
              <select v-model="currentInvariable.produit" class="w-full px-2 py-1 border rounded">
                <option disabled value="">Sélectionner produit</option>
                <option v-for="p in produits" :key="p.id" :value="p">{{ p.nom }}</option>
              </select>
            </div>
            <div>
              <label>Domaine</label>
              <select v-model="currentInvariable.domaine" class="w-full px-2 py-1 border rounded">
                <option disabled value="">Sélectionner domaine</option>
                <option v-for="d in domaines" :key="d.id" :value="d">{{ d.nom }}</option>
              </select>
            </div>
            <div>
              <label>Entreprise</label>
              <select
                v-model="currentInvariable.entreprise"
                class="w-full px-2 py-1 border rounded"
              >
                <option disabled value="">Sélectionner entreprise</option>
                <option v-for="e in entreprises" :key="e.id" :value="e">{{ e.nom }}</option>
              </select>
            </div>
            <div>
              <label>Univers concurrentiel</label>
              <select v-model="currentInvariable.univers" class="w-full px-2 py-1 border rounded">
                <option disabled value="">Sélectionner univers</option>
                <option v-for="u in univers" :key="u.id" :value="u">{{ u.nom }}</option>
              </select>
            </div>
          </div>

          <!-- Cotes -->
          <div class="mb-3">
            <h4 class="font-semibold mb-2">Cotes</h4>
            <div
              v-for="(c, idx) in currentInvariable.cotes"
              :key="idx"
              class="flex gap-2 items-center mb-1"
            >
              <input
                v-model="c.nom"
                placeholder="Nom cote"
                class="flex-1 px-2 py-1 border rounded"
              />
              <input
                v-model="c.pourcentage"
                type="number"
                placeholder="%"
                class="w-16 px-2 py-1 border rounded"
              />
              <select v-model="c.signe" class="w-16 px-2 py-1 border rounded">
                <option value="+">+</option>
                <option value="-">-</option>
              </select>
              <input
                v-model="c.max"
                type="number"
                placeholder="Max"
                class="w-20 px-2 py-1 border rounded"
              />
              <button @click="removeCote(idx)" class="px-2 py-1 bg-red-500 text-white rounded">
                X
              </button>
            </div>
            <button @click="addCote" class="px-3 py-1 bg-green-500 text-white rounded mt-1">
              Ajouter une cote
            </button>
          </div>

          <div class="flex justify-end gap-2 mt-4">
            <button @click="closeAddInvariable" class="px-4 py-2 border rounded hover:bg-gray-100">
              Annuler
            </button>
            <button
              @click="saveInvariable"
              class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Enregistrer
            </button>
          </div>
        </div>
      </template>
    </Modal>

    <!-- MODAL QUESTIONNAIRE -->
    <Modal v-if="addQuestionnaireModal" @close="closeAddQuestionnaire">
      <template #body>
        <div
          class="no-scrollbar relative w-full max-w-[700px] overflow-y-auto rounded-xl bg-white p-4 dark:bg-gray-900 lg:p-6"
        >
          <h3 class="text-xl font-semibold mb-4">
            {{ isEditQuestionnaire ? 'Modifier Questionnaire' : 'Ajouter Questionnaire' }}
          </h3>

          <input
            v-model="currentQuestionnaire.nom"
            placeholder="Nom questionnaire"
            class="w-full px-2 py-1 border rounded mb-2"
          />
          <textarea
            v-model="currentQuestionnaire.description"
            placeholder="Description"
            class="w-full px-2 py-1 border rounded mb-3"
          />

          <div
            v-for="(q, qIdx) in currentQuestionnaire.questions"
            :key="qIdx"
            class="mb-2 p-2 border rounded"
          >
            <input
              v-model="q.text"
              placeholder="Question"
              class="w-full px-2 py-1 border rounded mb-1"
            />
            <label>Critère segmentation</label>
            <select v-model="q.critereSeg" class="w-full px-2 py-1 border rounded mb-1">
              <option disabled value="">Sélectionner critère</option>
              <option v-for="c in criteresSeg" :key="c.id" :value="c">{{ c.nom }}</option>
            </select>
            <div v-for="(a, aIdx) in q.assertions" :key="aIdx" class="flex gap-2 mb-1">
              <input
                v-model="a.text"
                placeholder="Assertion"
                class="flex-1 px-2 py-1 border rounded"
              />
              <button
                @click="removeAssertion(qIdx, aIdx)"
                class="px-2 py-1 bg-red-500 text-white rounded"
              >
                X
              </button>
            </div>
            <button @click="addAssertion(qIdx)" class="px-3 py-1 bg-green-500 text-white rounded">
              Ajouter assertion
            </button>
            <button
              @click="removeQuestion(qIdx)"
              class="px-3 py-1 bg-red-500 text-white rounded mt-1"
            >
              Supprimer question
            </button>
          </div>

          <button @click="addQuestion" class="px-3 py-1 bg-green-500 text-white rounded mt-2">
            Ajouter une question
          </button>

          <div class="flex justify-end gap-2 mt-3">
            <button
              @click="closeAddQuestionnaire"
              class="px-4 py-2 border rounded hover:bg-gray-100"
            >
              Annuler
            </button>
            <button
              @click="saveQuestionnaire"
              class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Enregistrer
            </button>
          </div>
        </div>
      </template>
    </Modal>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import Modal from './../../profile/Modal.vue'

const produits = ref([
  { id: 1, nom: 'Produit A' },
  { id: 2, nom: 'Produit B' },
])
const domaines = ref([
  { id: 1, nom: 'Domaine 1' },
  { id: 2, nom: 'Domaine 2' },
])
const entreprises = ref([
  { id: 1, nom: 'Entreprise 1' },
  { id: 2, nom: 'Entreprise 2' },
])
const univers = ref([
  { id: 1, nom: 'Univers 1' },
  { id: 2, nom: 'Univers 2' },
])
const criteresSeg = ref([
  { id: 1, nom: 'Critère 1' },
  { id: 2, nom: 'Critère 2' },
])

// Invariables par défaut
const invariables = ref([
  {
    nom: 'Invariable par défaut',
    description: 'Ceci est une invariable par défaut pour démonstration',
    produit: produits.value[0],
    domaine: domaines.value[0],
    entreprise: entreprises.value[0],
    univers: univers.value[0],
    cotes: [{ nom: 'Cote 1', pourcentage: 50, signe: '+', max: 100 }],
    questionnaires: [
      {
        nom: 'Questionnaire par défaut',
        description: 'Description du questionnaire par défaut',
        questions: [
          {
            text: 'Question 1',
            assertions: [{ text: 'Assertion 1', checked: false }],
            critereSeg: criteresSeg.value[0],
          },
        ],
      },
    ],
    demandeMarche: '',
    previsionMarche: '',
    marchePotentiel: '',
    marcheDisponible: '',
    marcheVise: '',
    marcheTouche: '',
    partMarche: '',
    demandeEntreprise: '',
    marcheMinimal: '',
    budgetVente: '',
    circuitsDistribution: '',
  },
])

const selectedInvariable = ref(null)
const addInvariableModal = ref(false)
const addQuestionnaireModal = ref(false)

const isEditInvariable = ref(false)
const isEditQuestionnaire = ref(false)

const currentInvariable = ref({})
const currentQuestionnaire = ref({ nom: '', description: '', questions: [] })
let editInvariableIndex = null
let editQuestionnaireIndex = null

const newAssertion = reactive({})

// Invariables
const openQuestionnaire = (invar) => {
  selectedInvariable.value = invar
  for (let i = 0; i < invar.questions?.length; i++) {
    newAssertion[i] = ''
  }
}
const openAddInvariable = () => {
  currentInvariable.value = {
    nom: '',
    description: '',
    produit: null,
    domaine: null,
    entreprise: null,
    univers: null,
    cotes: [],
    questionnaires: [],
    demandeMarche: '',
    previsionMarche: '',
    marchePotentiel: '',
    marcheDisponible: '',
    marcheVise: '',
    marcheTouche: '',
    partMarche: '',
    demandeEntreprise: '',
    marcheMinimal: '',
    budgetVente: '',
    circuitsDistribution: '',
  }
  editInvariableIndex = null
  isEditInvariable.value = false
  addInvariableModal.value = true
}
const openEditInvariable = (invar, index) => {
  currentInvariable.value = { ...invar }
  editInvariableIndex = index
  isEditInvariable.value = true
  addInvariableModal.value = true
}
const closeAddInvariable = () => (addInvariableModal.value = false)
const saveInvariable = () => {
  if (isEditInvariable.value)
    invariables.value[editInvariableIndex] = { ...currentInvariable.value }
  else invariables.value.push({ ...currentInvariable.value })
  addInvariableModal.value = false
}
const removeInvariable = (index) => invariables.value.splice(index, 1)
const addCote = () =>
  currentInvariable.value.cotes.push({ nom: '', pourcentage: 0, signe: '+', max: 0 })
const removeCote = (idx) => currentInvariable.value.cotes.splice(idx, 1)

// Questionnaires
const openAddQuestionnaire = () => {
  currentQuestionnaire.value = { nom: '', description: '', questions: [] }
  isEditQuestionnaire.value = false
  addQuestionnaireModal.value = true
}
const openEditQuestionnaire = (q, index) => {
  currentQuestionnaire.value = { ...q }
  editQuestionnaireIndex = index
  isEditQuestionnaire.value = true
  addQuestionnaireModal.value = true
}
const closeAddQuestionnaire = () => (addQuestionnaireModal.value = false)
const addQuestion = () =>
  currentQuestionnaire.value.questions.push({ text: '', assertions: [], critereSeg: null })
const removeQuestion = (idx) => currentQuestionnaire.value.questions.splice(idx, 1)
const addAssertion = (qIdx) =>
  currentQuestionnaire.value.questions[qIdx].assertions.push({ text: '' })
const removeAssertion = (qIdx, aIdx) =>
  currentQuestionnaire.value.questions[qIdx].assertions.splice(aIdx, 1)

// Formulaire assertions
const addAssertionInForm = (qIdx, q) => {
  if (newAssertion[qIdx]) {
    q.questions[qIdx].assertions.push({ text: newAssertion[qIdx], checked: false })
    newAssertion[qIdx] = ''
  }
}
const removeAssertionInForm = (qIdx, aIdx, q) => {
  q.questions[qIdx].assertions.splice(aIdx, 1)
}

// Enregistrement questionnaire dans l’invariable sélectionnée
const saveQuestionnaire = () => {
  if (!selectedInvariable.value.questionnaires) selectedInvariable.value.questionnaires = []
  if (isEditQuestionnaire.value)
    selectedInvariable.value.questionnaires[editQuestionnaireIndex] = {
      ...currentQuestionnaire.value,
    }
  else selectedInvariable.value.questionnaires.push({ ...currentQuestionnaire.value })
  addQuestionnaireModal.value = false
}
const removeQuestionnaire = (index) => selectedInvariable.value.questionnaires.splice(index, 1)
</script>


