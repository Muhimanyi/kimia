<template>
  <div class="p-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
    <h1 class="text-2xl font-bold mb-6 text-center text-indigo-700 dark:text-indigo-400">
      Gestion des Univers Concurrentiels
    </h1>

    <div class="mt-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-auto">
      <table class="min-w-full table-auto border-collapse text-center">
        <thead class="bg-gray-100 dark:bg-gray-700">
          <tr class="text-gray-700 dark:text-gray-200 uppercase text-sm">
            <th class="px-4 py-3">Univers</th>
            <th class="px-4 py-3">UCR</th>
            <th class="px-4 py-3">Concurrent</th>
            <th class="px-4 py-3">Variables</th>
            <th class="px-4 py-3">Actions</th>
          </tr>
        </thead>

        <tbody>
          <template v-for="(u, i) in univers" :key="i">
            <template v-for="(ucr, j) in u.UCR" :key="j">
              <template v-for="(conc, k) in ucr.concurents" :key="k">
                <tr class="hover:bg-gray-50 dark:hover:bg-gray-700 transition text-center align-middle">

                  <!-- Univers fusionné -->
                  <template v-if="j === 0 && k === 0">
                    <td :rowspan="u.UCR.reduce((sum, ucrItem) => sum + ucrItem.concurents.length, 0) + 1"
                        class="px-4 py-3 font-semibold text-gray-800 dark:text-gray-100 align-middle bg-purple-100 dark:bg-purple-900">
                      {{ u.univerConcurentiel }}
                      <button @click="removeUnivers(i)"
                              class="ml-2 text-red-500 hover:text-red-700 text-xs">🗑️</button>
                    </td>
                  </template>

                  <!-- UCR fusionné -->
                  <template v-if="k === 0">
                    <td :rowspan="ucr.concurents.length + 1"
                        class="px-4 py-3 text-gray-700 dark:text-gray-200 align-middle bg-indigo-100 dark:bg-indigo-900">
                      {{ ucr.nominamtion }}
                      <button @click="removeUCR(u, j)"
                              class="ml-2 text-red-500 hover:text-red-700 text-xs">🗑️</button>
                    </td>
                  </template>

                  <!-- Concurrent -->
                  <td class="px-4 py-3 text-gray-700 dark:text-gray-200 bg-blue-50 dark:bg-blue-900 align-middle">
                    {{ conc.nomination }}
                    <button @click="removeConcurrent(ucr, k)"
                            class="ml-2 text-red-500 hover:text-red-700 text-xs">🗑️</button>
                  </td>

                  <!-- Variables -->
                  <td class="px-4 py-3 bg-green-50 dark:bg-green-900 align-middle">
                    <table class="w-full border border-gray-200 dark:border-gray-700 rounded-xl text-center">
                      <thead class="bg-green-100 dark:bg-green-800">
                        <tr>
                          <th class="px-2 py-1 text-xs font-semibold text-gray-600 dark:text-gray-200 border-b">Nom</th>
                          <th class="px-2 py-1 text-xs font-semibold text-gray-600 dark:text-gray-200 border-b">Description</th>
                          <th class="px-2 py-1 text-xs font-semibold text-gray-600 dark:text-gray-200 border-b">Cote</th>
                          <th class="px-2 py-1 text-xs font-semibold text-gray-600 dark:text-gray-200 border-b"></th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr v-for="(val, varName) in conc.variables" :key="varName"
                            class="border-t hover:bg-gray-50 dark:hover:bg-gray-700">
                          <td class="px-2 py-1 text-gray-800 dark:text-gray-100 text-center">{{ varName }}</td>
                          <td class="px-2 py-1 text-gray-700 dark:text-gray-200 text-center">{{ val.description }}</td>
                          <td class="px-2 py-1 text-gray-700 dark:text-gray-200 text-center">{{ val.cote }}</td>
                          <td>
                            <button @click="removeVariable(conc, varName)"
                                    class="text-red-500 hover:text-red-700 text-xs">🗑️</button>
                          </td>
                        </tr>
                      </tbody>
                    </table>

                    <!-- Formulaire ajout variable -->
                    <div class="mt-2 bg-green-100 dark:bg-green-800 rounded-xl p-2 border border-green-300 dark:border-green-700 flex w-full items-center justify-between gap-2">
                      <input v-model="newVariableName[conc.nomination]"
                             placeholder="Nom variable"
                             class="dark:bg-gray-900 h-11 w-1/3 rounded-xl border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 dark:text-white placeholder:text-gray-400 dark:placeholder:text-white/30 focus:ring-3 focus:ring-green-500/20 focus:border-green-400"/>
                      <input v-model="newVariableDescription[conc.nomination]"
                             placeholder="Description"
                             class="dark:bg-gray-900 h-11 w-1/3 rounded-xl border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 dark:text-white placeholder:text-gray-400 dark:placeholder:text-white/30 focus:ring-3 focus:ring-green-500/20 focus:border-green-400"/>
                      <input v-model.number="newVariableCote[conc.nomination]"
                             type="number"
                             placeholder="Cote"
                             class="dark:bg-gray-900 h-11 w-1/6 rounded-xl border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 dark:text-white placeholder:text-gray-400 dark:placeholder:text-white/30 focus:ring-3 focus:ring-green-500/20 focus:border-green-400"/>
                      <button @click="addVariable(conc)"
                              class="bg-green-500 w-40 p-3 text-white text-xs rounded hover:bg-green-600 transition">
                        + Variable
                      </button>
                    </div>
                  </td>

                  <!-- Actions -->
                  <td class="px-4 py-3 align-middle">
                    <router-link to="/Univers/1"
                                 class="text-blue-600 hover:underline"
                                 @click="alert('Détails de ' + conc.nomination)">
                      Voir
                    </router-link>
                  </td>
                </tr>
              </template>

              <!-- Ajout concurrent -->
              <tr>
                <td colspan="5" class="bg-blue-50 dark:bg-blue-900 py-3 align-middle">
                  <div class="flex w-full items-center justify-between gap-2">
                    <input v-model="newConcurrentName" placeholder="Nouveau concurrent"
                           class="dark:bg-gray-900 h-11 w-full rounded-xl border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 dark:text-white placeholder:text-gray-400 dark:placeholder:text-white/30 focus:ring-3 focus:ring-blue-500/20 focus:border-blue-400"/>
                    <button @click="addConcurrent(u, ucr)"
                            class="bg-blue-500 w-40 p-3 text-white text-xs rounded hover:bg-blue-600 transition">
                      + Ajouter Concurrent
                    </button>
                  </div>
                </td>
              </tr>

              <!-- Ajout UCR -->
              <tr>
                <td class="bg-purple-100 dark:bg-purple-900"></td>
                <td colspan="5" class="bg-indigo-100 dark:bg-indigo-900 py-3 align-middle">
                  <div class="flex w-full items-center justify-between gap-2">
                    <input v-model="newUcrNames[u.id]" placeholder="Nouveau UCR"
                           class="dark:bg-gray-900 h-11 w-full rounded-xl border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 dark:text-white placeholder:text-gray-400 dark:placeholder:text-white/30 focus:ring-3 focus:ring-indigo-500/20 focus:border-indigo-400"/>
                    <button @click="addUCR(u)"
                            class="bg-indigo-500 w-40 p-3 text-white text-xs rounded hover:bg-indigo-600 transition">
                      + Ajouter UCR
                    </button>
                  </div>
                </td>
              </tr>
            </template>
          </template>

          <!-- Ajout Univers -->
          <tr>
            <td colspan="5" class="bg-purple-100 dark:bg-purple-900 py-4 text-center align-middle">
              <div class="flex w-full items-center justify-between gap-2">
                <input v-model="newUniversName" placeholder="Nom nouvel univers concurrentiel"
                       class="dark:bg-gray-900 h-11 w-full rounded-xl border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 dark:text-white placeholder:text-gray-400 dark:placeholder:text-white/30 focus:ring-3 focus:ring-purple-500/20 focus:border-purple-400"/>
                <button @click="addUnivers"
                        class="bg-purple-600 text-white text-sm px-3 py-1 rounded hover:bg-purple-700 transition">
                  + Ajouter Univers
                </button>
              </div>
            </td>
          </tr>

          <!-- Bouton Enregistrer -->
          <tr>
            <td colspan="5" class="py-4 text-center">
              <button @click="saveAll"
                      class="bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 transition">
                💾 Enregistrer tout
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// --- Données initiales ---
const univers = ref([
  {
    id: 1,
    univerConcurentiel: 'Énergie',
    UCR: [
      {
        nominamtion: 'Hydroélectrique',
        concurents: [
          {
            nomination: 'Virunga SARL',
            variables: {
              qualité: { description: 'Qualité du service', cote: 10 },
              notoriété: { description: 'Notoriété sur le marché', cote: 8 },
            },
          },
        ],
      },
    ],
  },
  {
    id: 2,
    univerConcurentiel: 'Transport',
    UCR: [
      {
        nominamtion: 'Terrestre',
        concurents: [
          {
            nomination: 'Mapasa Car',
            variables: {
              qualité: { description: 'Qualité des véhicules', cote: 10 },
              notoriété: { description: 'Popularité', cote: 8 },
            },
          },
        ],
      },
    ],
  },
])

// --- Champs temporaires ---
const newUniversName = ref('')
const newConcurrentName = ref('')
const newUcrNames = ref({}) // UCR par univers

// Variables par concurrent
const newVariableName = ref({})
const newVariableDescription = ref({})
const newVariableCote = ref({})

// --- Fonctions d'ajout ---
const addUnivers = () => {
  if (!newUniversName.value) return
  univers.value.push({
    id: Date.now(),
    univerConcurentiel: newUniversName.value,
    UCR: [],
  })
  newUniversName.value = ''
}

const addUCR = (u) => {
  if (!newUcrNames.value[u.id]) return
  u.UCR.push({
    nominamtion: newUcrNames.value[u.id],
    concurents: [],
  })
  newUcrNames.value[u.id] = ''
}

const addConcurrent = (u, ucr) => {
  if (!newConcurrentName.value) return
  ucr.concurents.push({
    nomination: newConcurrentName.value,
    variables: {},
  })
  newConcurrentName.value = ''
}

const addVariable = (conc) => {
  const name = newVariableName.value[conc.nomination]
  const desc = newVariableDescription.value[conc.nomination]
  const cote = newVariableCote.value[conc.nomination]

  if (!name || !desc || cote === undefined || cote === '') return

  conc.variables[name] = { description: desc, cote }

  // Réinitialiser les champs
  newVariableName.value[conc.nomination] = ''
  newVariableDescription.value[conc.nomination] = ''
  newVariableCote.value[conc.nomination] = ''
}

// --- Fonctions de suppression ---
const removeUnivers = (index) => univers.value.splice(index, 1)
const removeUCR = (u, index) => u.UCR.splice(index, 1)
const removeConcurrent = (ucr, index) => ucr.concurents.splice(index, 1)
const removeVariable = (conc, varName) => delete conc.variables[varName]

// --- Fonction Enregistrer ---
const saveAll = () => {
  console.log('Données à sauvegarder :', univers.value)
  alert('Toutes les données ont été enregistrées (voir console).')
}
</script>

