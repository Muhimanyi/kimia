<template>
  <AdminLayout>
    <div class="p-6 space-y-6">

      <h1 class="text-2xl font-bold mb-4">Plan de Production</h1>

      <!-- Liste des étapes -->
      <draggable v-model="plan.etapes" group="etapes" item-key="_id">
        <template #item="{element, index}">
          <div class="border rounded p-4 mb-4 bg-gray-50">
            <div class="flex justify-between items-center mb-2">
              <h2 class="text-xl font-semibold">{{ element.titre }}</h2>
              <button @click="removeEtape(index)" class="text-red-500">Supprimer</button>
            </div>

            <!-- Champs de l'étape -->
            <div class="grid grid-cols-2 gap-4 mb-4">
              <input v-model="element.duree" type="number" placeholder="Durée (min)" class="border p-2 rounded"/>
              <input v-model="element.cout" type="number" placeholder="Coût (€)" class="border p-2 rounded"/>
              <input v-model="element.inputs" placeholder="Inputs (matières)" class="border p-2 rounded col-span-2"/>
              <input v-model="element.outputs" placeholder="Outputs" class="border p-2 rounded col-span-2"/>
              <input v-model="element.groupeParallele" placeholder="Groupe parallèle (optionnel)" class="border p-2 rounded col-span-2"/>
            </div>

            <!-- Liste des tâches -->
            <draggable v-model="element.taches" group="taches" item-key="_id" class="pl-4">
              <template #item="{element: tache, index: tIndex}">
                <div class="flex justify-between items-center mb-2 bg-white p-2 rounded shadow">
                  <span>{{ tache.nom }}</span>
                  <button @click="removeTache(index, tIndex)" class="text-red-500">x</button>
                </div>
              </template>
            </draggable>

            <!-- Ajouter une tâche -->
            <div class="flex mt-2">
              <input v-model="newTache[index]" placeholder="Nouvelle tâche" class="border p-2 rounded flex-1"/>
              <button @click="addTache(index)" class="ml-2 px-4 py-2 bg-blue-500 text-white rounded">Ajouter</button>
            </div>
          </div>
        </template>
      </draggable>

      <!-- Ajouter une étape -->
      <div class="flex mt-4">
        <input v-model="newEtape" placeholder="Nouvelle étape" class="border p-2 rounded flex-1"/>
        <button @click="addEtape" class="ml-2 px-4 py-2 bg-green-500 text-white rounded">Ajouter Étape</button>
      </div>

      <!-- Résumé -->
      <div class="mt-6 p-4 bg-gray-100 rounded">
        <h3 class="text-lg font-bold mb-2">Résumé de production</h3>
        <p>Durée totale estimée : {{ totalDuree }} minutes</p>
        <p>Coût total estimé : {{ totalCout }} €</p>
      </div>

    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, computed } from 'vue'
import draggable from 'vuedraggable'

const plan = ref({
  etapes: []
})

const newEtape = ref('')
const newTache = ref({})

function addEtape() {
  if(!newEtape.value) return
  plan.value.etapes.push({
    _id: Date.now().toString(),
    titre: newEtape.value,
    duree: 0,
    cout: 0,
    inputs: '',
    outputs: '',
    groupeParallele: '',
    taches: []
  })
  newEtape.value = ''
}

function removeEtape(index) {
  plan.value.etapes.splice(index, 1)
}

function addTache(etapeIndex) {
  const name = newTache.value[etapeIndex]
  if(!name) return
  plan.value.etapes[etapeIndex].taches.push({
    _id: Date.now().toString(),
    nom: name
  })
  newTache.value[etapeIndex] = ''
}

function removeTache(etapeIndex, tIndex) {
  plan.value.etapes[etapeIndex].taches.splice(tIndex, 1)
}

// Calculs du résumé
const totalDuree = computed(() => {
  // On gère ici un calcul simple, sans parallèles
  return plan.value.etapes.reduce((acc, e) => acc + Number(e.duree || 0), 0)
})

const totalCout = computed(() => {
  return plan.value.etapes.reduce((acc, e) => acc + Number(e.cout || 0), 0)
})
</script>

<style scoped>
/* Pour un peu de style drag & drop */
</style>
