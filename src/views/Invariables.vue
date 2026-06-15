<template>
  <AdminLayout>
    <div class="space-y-6 p-4 md:p-6 bg-gray-50 min-h-screen">

      <!-- ======================== -->
      <!-- 1. Invariables de base -->
      <!-- ======================== -->
      <section class="bg-white p-6 rounded-xl shadow border-l-4 border-indigo-400">
        <h2 class="text-2xl font-semibold text-indigo-600 mb-4">1. Invariables de base</h2>

        <ul class="space-y-1">
          <InvariableItem
            v-for="(inv, idx) in invariables"
            :key="idx"
            :invariable="inv"
            :index="idx"
            @remove="removeInvariable"
          />
        </ul>

        <div class="mt-4 flex space-x-2">
          <input v-model="newInvariable.nom" placeholder="Nouvelle invariable" class="border px-2 py-1 rounded flex-1"/>
          <button @click="addInvariable" class="bg-indigo-600 text-white px-4 py-1 rounded hover:bg-indigo-700">+ Ajouter</button>
        </div>
      </section>

      <!-- ======================== -->
      <!-- 2a. Création de questionnaire -->
      <!-- ======================== -->
      <section class="bg-white p-6 rounded-xl shadow border-l-4 border-pink-400">
        <h2 class="text-2xl font-semibold text-pink-600 mb-4">Créer un questionnaire</h2>

        <div v-for="(q, idx) in questionnaires" :key="idx" class="flex flex-col md:flex-row md:items-center justify-between bg-pink-50 px-4 py-2 rounded-xl mb-2">
          <input v-model="q.name" placeholder="Nom du questionnaire" class="flex-1 h-11 rounded-xl border border-gray-300 px-4 py-2 text-sm focus:ring-2 focus:ring-pink-300"/>
          <button @click="openQuestionnaireCreationModal(idx)" class="mt-2 md:mt-0 bg-pink-500 text-white px-3 py-1 rounded hover:bg-pink-600">Modifier</button>
        </div>

        <button @click="addQuestionnaire" class="mt-2 bg-pink-600 text-white px-4 py-2 rounded hover:bg-pink-700">+ Ajouter Questionnaire</button>
      </section>

      <!-- ======================== -->
      <!-- 2b. Répondre au questionnaire -->
      <!-- ======================== -->
      <section class="bg-white p-6 rounded-xl shadow border-l-4 border-purple-400">
        <h2 class="text-2xl font-semibold text-purple-600 mb-4">Répondre à un questionnaire</h2>

        <div v-for="(q, idx) in questionnaires" :key="idx" class="flex flex-col md:flex-row md:items-center justify-between bg-purple-50 px-4 py-2 rounded-xl mb-2">
          <span class="flex-1 h-11 flex items-center px-4">{{ q.name }}</span>
          <button @click="openQuestionnaireResponseModal(idx)" class="mt-2 md:mt-0 bg-purple-500 text-white px-3 py-1 rounded hover:bg-purple-600">Répondre</button>
        </div>
      </section>

      <!-- ======================== -->
      <!-- 3. Tableaux comparatifs -->
      <!-- ======================== -->
      <section class="bg-white p-6 rounded-xl shadow border-l-4 border-teal-400">
        <h2 class="text-2xl font-semibold text-teal-600 mb-4">3. Tableaux comparatifs</h2>

        <div v-for="(t, tidx) in tableaux" :key="tidx" class="flex flex-col md:flex-row md:items-center justify-between bg-teal-50 px-4 py-2 rounded-xl mb-2">
          <input v-model="t.name" placeholder="Nom du tableau" class="flex-1 h-11 rounded-xl border border-gray-300 px-4 py-2 text-sm focus:ring-2 focus:ring-teal-300"/>
          <button @click="openTableauModal(tidx)" class="mt-2 md:mt-0 bg-teal-500 text-white px-3 py-1 rounded hover:bg-teal-600">Voir / Modifier</button>
        </div>

        <button @click="addTableau" class="mt-2 bg-teal-600 text-white px-4 py-2 rounded hover:bg-teal-700">+ Ajouter Tableau</button>
      </section>

      <!-- Bouton global -->
      <div class="text-center pt-6">
        <button class="bg-indigo-700 text-white px-8 py-3 rounded-xl hover:bg-indigo-800 shadow-lg">Enregistrer tout</button>
      </div>
    </div>

    <!-- ======================== -->
    <!-- Modals de création questionnaire -->
    <!-- ======================== -->
    <Modal v-if="showQuestionnaireCreationModal">
      <template #body>
        <div class="no-scrollbar relative w-full max-w-[700px] overflow-y-auto rounded-xl bg-white p-4 lg:p-6">
          <h3 class="text-xl font-bold mb-4">Modifier Questionnaire</h3>

          <input v-model="currentQuestionnaire.name" placeholder="Nom du questionnaire" class="w-full h-11 rounded-xl border border-gray-300 px-4 py-2.5 text-sm mb-4 focus:ring-2 focus:ring-pink-300"/>

          <div v-for="(question, qidx) in currentQuestionnaire.questions" :key="qidx" class="space-y-3 mb-3 border-b pb-3">
            <div class="flex flex-col md:flex-row md:items-center md:space-x-2">
              <input v-model="question.text" placeholder="Question" class="flex-1 h-11 rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:ring-2 focus:ring-pink-300"/>
              <button @click="removeQuestion(qidx)" class="mt-2 md:mt-0 bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600">X</button>
            </div>

            <!-- Sélection Univers / UC de référence -->
            <select v-model="question.univers" class="w-full border px-2 py-1 rounded">
              <option value="">Sélectionner univers / UC référence</option>
              <option v-for="u in univers" :key="u" :value="u">{{ u }}</option>
            </select>

            <div v-for="(assertion, aidx) in question.assertions" :key="aidx" class="flex flex-col md:flex-row md:items-center md:space-x-2 space-y-2 md:space-y-0">
              <input v-model="question.assertions[aidx]" placeholder="Assertion" class="flex-1 h-10 rounded-xl border border-gray-300 px-3 py-2"/>
              <button @click="removeAssertion(qidx, aidx)" class="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600">X</button>
            </div>
            <button @click="addAssertion(qidx)" class="mt-1 bg-pink-500 text-white px-3 py-1 rounded hover:bg-pink-600">+ Ajouter Assertion</button>
          </div>

          <button @click="addQuestion(currentQuestionnaireIndex)" class="mt-2 bg-pink-600 text-white px-4 py-2 rounded-xl hover:bg-pink-700">+ Ajouter Question</button>

          <div class="text-right mt-4 flex justify-end gap-2">
            <button @click="saveQuestionnaire" class="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">💾 Enregistrer</button>
            <button @click="closeQuestionnaireCreationModal" class="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400">Fermer</button>
          </div>
        </div>
      </template>
    </Modal>

    <!-- ======================== -->
    <!-- Modals de réponse questionnaire -->
    <!-- ======================== -->
    <Modal v-if="showQuestionnaireResponseModal">
      <template #body>
        <div class="no-scrollbar relative w-full max-w-[700px] overflow-y-auto rounded-xl bg-white p-4 lg:p-6">
          <h3 class="text-xl font-bold mb-4">Répondre au questionnaire</h3>

          <div class="space-y-3">
            <p class="font-semibold">Identité du répondant</p>
            <input v-model="currentResponse.nom" placeholder="Nom" class="w-full border px-2 py-1 rounded"/>
            <input v-model="currentResponse.entreprise" placeholder="Nom de l’entreprise" class="w-full border px-2 py-1 rounded"/>
            <input v-model="currentResponse.telephone" placeholder="Téléphone" class="w-full border px-2 py-1 rounded"/>
            <input v-model="currentResponse.id" placeholder="Numéro d'identité" class="w-full border px-2 py-1 rounded"/>
          </div>

          <div v-for="(question, qidx) in currentQuestionnaire.questions" :key="qidx" class="mt-4 space-y-2 border-b pb-2">
            <p class="font-semibold">{{ question.text }}</p>
            <div v-for="(assertion, aidx) in question.assertions" :key="aidx">
              <label class="inline-flex items-center space-x-2">
                <input type="checkbox" v-model="currentResponse.answers[qidx]" :value="assertion" class="form-checkbox"/>
                <span>{{ assertion }}</span>
              </label>
            </div>
          </div>

          <div class="text-right mt-4 flex gap-2">
            <button @click="saveResponse" class="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">💾 Enregistrer Réponse</button>
            <button @click="closeQuestionnaireResponseModal" class="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400">Fermer</button>
          </div>
        </div>
      </template>
    </Modal>

    <!-- ======================== -->
    <!-- Modal tableau -->
    <!-- ======================== -->
    <Modal v-if="showTableauModal">
      <template #body>
        <div class="no-scrollbar relative w-full max-w-[700px] overflow-y-auto rounded-xl bg-white p-4 lg:p-6">
          <h3 class="text-xl font-bold mb-4">Modifier Tableau</h3>
          <table class="table-auto w-full border border-gray-300 border-collapse">
            <thead>
              <tr>
                <th v-for="(col, cidx) in currentTableau.columns" :key="cidx" class="border px-2 py-1">
                  <input v-model="currentTableau.columns[cidx]" class="w-full border px-1 py-1 rounded"/>
                </th>
                <th class="border px-2 py-1">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(row, ridx) in currentTableau.rows" :key="ridx">
                <td v-for="(col, cidx) in currentTableau.columns" :key="cidx" class="border px-2 py-1">
                  <input v-model="row[cidx]" class="w-full border px-1 py-1 rounded"/>
                </td>
                <td class="border px-2 py-1">
                  <button @click="removeRow(ridx)" class="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600">X</button>
                </td>
              </tr>
            </tbody>
          </table>
          <div class="flex flex-col md:flex-row justify-between mt-4 gap-2">
            <button @click="addRow" class="bg-teal-600 text-white px-4 py-2 rounded hover:bg-teal-700">+ Ajouter Ligne</button>
            <button @click="addColumn" class="bg-teal-600 text-white px-4 py-2 rounded hover:bg-teal-700">+ Ajouter Colonne</button>
          </div>
          <div class="text-right mt-4">
            <button @click="closeTableauModal" class="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400">Fermer</button>
          </div>
        </div>
      </template>
    </Modal>
  </AdminLayout>
</template>

<script setup>
import AdminLayout from '@/components/layout/AdminLayout.vue'
import Modal from '@/components/profile/Modal.vue'
import InvariableItem from '../components/layout/InvariableItem.vue'
import { ref, reactive } from 'vue'

// ========================
// Univers
// ========================
const univers = ref(['Technologie', 'Énergie', 'Agroalimentaire'])

// ========================
// Invariables
// ========================
const invariables = ref([
  { nom: 'Demande du marché', values:[{description:'',descriptionText:'',selection:''}], children:[] },
  { nom: 'Prévision du marché', values:[{description:'',descriptionText:'',selection:''}], children:[] },
  { nom: 'Marché potentiel', values:[{description:'',descriptionText:'',selection:''}], children:[] },
  { nom: 'Marché disponible', values:[{description:'',descriptionText:'',selection:''}], children:[] },
  { nom: 'Marché visé', values:[{description:'',descriptionText:'',selection:''}], children:[] },
  { nom: 'Marché touché', values:[{description:'',descriptionText:'',selection:''}], children:[] },
  { nom: 'Part du marché', values:[{description:'',descriptionText:'',selection:''}], children:[] },
  { nom: 'Demande de l’entreprise', values:[{description:'',descriptionText:'',selection:''}], children:[] },
  { nom: 'Marché minimal', values:[{description:'',descriptionText:'',selection:''}], children:[] },
  { nom: 'Établir les budgets de vente', values:[{description:'',descriptionText:'',selection:''}], children:[] },
  { nom: 'Établir les circuits de distribution des produits', values:[{description:'',descriptionText:'',selection:''}], children:[] },
  { nom: 'Créer des tableaux comparatifs', values:[{description:'',descriptionText:'',selection:''}], children:[] },
])

const newInvariable = reactive({ nom:'' })
const addInvariable = () => { if(!newInvariable.nom) return; invariables.value.push({nom:newInvariable.nom,values:[{description:'',descriptionText:'',selection:''}],children:[]}); newInvariable.nom='' }
const removeInvariable = (idx) => invariables.value.splice(idx,1)

// ========================
// Tableaux
// ========================
const tableaux = ref([{ name:'Tableau 1', columns:['Colonne 1'], rows:[['']] }])
const currentTableauIndex = ref(0)
const currentTableau = reactive({ name:'', columns:[], rows:[] })
const showTableauModal = ref(false)
const addTableau = () => tableaux.value.push({ name:'', columns:['Colonne 1'], rows:[['']] })
const openTableauModal = (idx) => { currentTableauIndex.value=idx; Object.assign(currentTableau, JSON.parse(JSON.stringify(tableaux.value[idx]))); showTableauModal.value=true }
const closeTableauModal = () => { Object.assign(tableaux.value[currentTableauIndex.value], JSON.parse(JSON.stringify(currentTableau))); showTableauModal.value=false }
const addRow = () => currentTableau.rows.push(currentTableau.columns.map(()=>'')) 
const addColumn = () => { currentTableau.columns.push('Nouvelle Colonne'); currentTableau.rows.forEach(r=>r.push('')) }
const removeRow = (ridx) => currentTableau.rows.splice(ridx,1)

// ========================
// Questionnaires
// ========================
const questionnaires = ref([{ name:'Questionnaire 1', univers:'', questions:[{text:'',assertions:['']}]}])
const currentQuestionnaireIndex = ref(0)
const currentQuestionnaire = reactive({ name:'', univers:'', questions:[] })
const showQuestionnaireCreationModal = ref(false)
const showQuestionnaireResponseModal = ref(false)
const currentResponse = reactive({ nom:'', entreprise:'', telephone:'', id:'', answers:{} })

// Création
const addQuestionnaire = () => questionnaires.value.push({ name:'', univers:'', questions:[{text:'',assertions:['']}] })
const openQuestionnaireCreationModal = (idx) => { currentQuestionnaireIndex.value=idx; Object.assign(currentQuestionnaire, JSON.parse(JSON.stringify(questionnaires.value[idx]))); showQuestionnaireCreationModal.value=true }
const closeQuestionnaireCreationModal = () => { Object.assign(questionnaires.value[currentQuestionnaireIndex.value], JSON.parse(JSON.stringify(currentQuestionnaire))); showQuestionnaireCreationModal.value=false }
const saveQuestionnaire = closeQuestionnaireCreationModal
const addQuestion = (idx) => currentQuestionnaire.questions.push({text:'',assertions:['']})
const removeQuestion = (qidx) => currentQuestionnaire.questions.splice(qidx,1)
const addAssertion = (qidx) => currentQuestionnaire.questions[qidx].assertions.push('')
const removeAssertion = (qidx,aidx) => currentQuestionnaire.questions[qidx].assertions.splice(aidx,1)

// Réponse
const openQuestionnaireResponseModal = (idx) => { Object.assign(currentQuestionnaire, JSON.parse(JSON.stringify(questionnaires.value[idx]))); Object.assign(currentResponse,{ nom:'', entreprise:'', telephone:'', id:'', answers:{} }); showQuestionnaireResponseModal.value=true }
const closeQuestionnaireResponseModal = () => { showQuestionnaireResponseModal.value=false }
const saveResponse = () => { console.log('Réponse enregistrée :', JSON.parse(JSON.stringify(currentResponse))); closeQuestionnaireResponseModal() }
</script>


