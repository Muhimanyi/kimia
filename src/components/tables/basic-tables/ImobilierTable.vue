<template>
  <div class="space-y-6 p-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
    <h1 class="text-3xl font-bold text-center text-indigo-700 dark:text-indigo-400 mb-8">
      Gestion des Immobiliers
    </h1>

    <!-- ========================================================== -->
    <!-- Liste des entreprises avec résumé -->
    <!-- ========================================================== -->
    <div v-for="entreprise in entreprises" :key="entreprise.id" class="space-y-2">
      <button
        @click="toggleEntreprise(entreprise.id)"
        class="w-full text-left bg-white dark:bg-gray-800 p-4 rounded-xl shadow border-l-4 border-indigo-400 hover:bg-indigo-50 dark:hover:bg-gray-700 flex justify-between items-center"
      >
        <div>
          <span class="font-semibold text-indigo-600 dark:text-indigo-400">{{
            entreprise.nom
          }}</span>
          <div class="text-sm text-gray-500 dark:text-gray-300 mt-1">
            {{ entreprise.immobiliers?.length || 0 }} immobiliers | Valeur totale:
            <span class="text-green-600 font-semibold">{{ totalValeur(entreprise) }}</span>
          </div>
          <div class="text-sm text-gray-500 dark:text-gray-300 mt-1">
            Répartition par type:
            <span v-for="(count, type) in countByType(entreprise)" :key="type" class="mr-2">
              {{ type }}: {{ count }}
            </span>
          </div>
        </div>
        <span class="text-gray-600 dark:text-gray-300">{{
          openEntrepriseId === entreprise.id ? '-' : '+'
        }}</span>
      </button>

      <!-- Section immobiliers ouverte -->
      <div v-if="openEntrepriseId === entreprise.id" class="space-y-4 mt-2">
        <section
          class="bg-white dark:bg-gray-800 p-6 rounded-xl shadow border-l-4 border-indigo-300 space-y-4"
        >
          <h3 class="text-xl font-semibold text-indigo-600 dark:text-indigo-400">Immobiliers</h3>

          <!-- Liste existante -->
          <div v-if="entreprise.immobiliers?.length" class="space-y-2">
            <div
              v-for="(i, idx) in entreprise.immobiliers"
              :key="idx"
              class="flex justify-between items-start border p-3 rounded dark:border-gray-700 dark:text-gray-400"
            >
              <div class="space-y-1">
                <div><strong>Type:</strong> {{ i.type }}</div>
                <div><strong>Immatriculation:</strong> {{ i.immatriculation }}</div>
                <div><strong>Libellé:</strong> {{ i.libelle }}</div>
                <div><strong>Valeur:</strong> {{ i.valeur }}</div>
                <div><strong>Date:</strong> {{ i.date }}</div>
              </div>
              <div class="space-x-2">
                <button
                  @click="editImmobilier(entreprise, i)"
                  class="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 dark:bg-blue-700 dark:hover:bg-blue-600"
                >
                  Modifier
                </button>
                <button
                  @click="removeImmobilier(entreprise, idx)"
                  class="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 dark:bg-red-700 dark:hover:bg-red-600"
                >
                  Supprimer
                </button>
              </div>
            </div>
          </div>

          <!-- Ajouter un ou plusieurs nouveaux immobiliers -->
          <button
            @click="openAddModal(entreprise)"
            class="mt-2 bg-indigo-600 text-white px-4 py-2 rounded-xl hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600"
          >
            + Ajouter Immobiliers
          </button>
        </section>
      </div>
    </div>

    <!-- ========================================================== -->
    <!-- Modale Ajout / Edition immobiliers -->
    <!-- ========================================================== -->
    <Modal v-if="showModal" @close="closeModal">
      <template #body>
        <div
          class="no-scrollbar relative w-full max-w-[700px] overflow-y-auto rounded-xl bg-white dark:bg-gray-900 p-4 lg:p-6"
        >
          <h3 class="text-xl font-bold mb-4 text-gray-800 dark:text-gray-200">
            {{ editing ? 'Modifier Immobiliers' : 'Ajouter Immobiliers' }}
          </h3>

          <div
            v-for="(i, idx) in currentImmobiliers"
            :key="idx"
            class="space-y-2 border-b pb-2 mb-2 dark:border-gray-700"
          >
            <input
              v-model="i.type"
              placeholder="Type (Bureau, Villa, Entrepôt)"
              class="h-11 w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-transparent px-4 py-2.5 text-gray-800 dark:text-gray-200 focus:ring-3 focus:ring-indigo-200 focus:border-indigo-400"
            />
            <input
              v-model="i.immatriculation"
              placeholder="Immatriculation"
              class="h-11 w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-transparent px-4 py-2.5 text-gray-800 dark:text-gray-200 focus:ring-3 focus:ring-indigo-200 focus:border-indigo-400"
            />
            <input
              v-model="i.libelle"
              placeholder="Libellé"
              class="h-11 w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-transparent px-4 py-2.5 text-gray-800 dark:text-gray-200 focus:ring-3 focus:ring-indigo-200 focus:border-indigo-400"
            />
            <input
              v-model.number="i.valeur"
              type="number"
              placeholder="Valeur d'acquisition"
              class="h-11 w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-transparent px-4 py-2.5 text-gray-800 dark:text-gray-200 focus:ring-3 focus:ring-indigo-200 focus:border-indigo-400"
            />
            <input
              v-model="i.date"
              type="date"
              class="h-11 w-full rounded-xl border border-gray-300 dark:border-gray-600 bg-transparent px-4 py-2.5 text-gray-800 dark:text-gray-200 focus:ring-3 focus:ring-indigo-200 focus:border-indigo-400"
            />
            <button
              v-if="!editing"
              @click="removeNewImmobilier(idx)"
              class="mt-1 px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 dark:bg-red-700 dark:hover:bg-red-600"
            >
              Supprimer
            </button>
          </div>

          <button
            v-if="!editing"
            @click="addNewImmobilier"
            class="mt-2 bg-indigo-600 text-white px-4 py-2 rounded-xl hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600"
          >
            + Ajouter un autre
          </button>

          <div class="text-right mt-4 flex justify-end gap-2">
            <button
              @click="saveModal"
              class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
            >
              💾 Enregistrer
            </button>
            <button
              @click="closeModal"
              class="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400 dark:bg-gray-700 dark:hover:bg-gray-600"
            >
              Fermer
            </button>
          </div>
        </div>
      </template>
    </Modal>

    <!-- ========================================================== -->
    <!-- Bouton global -->
    <!-- ========================================================== -->
    <div class="text-center pt-6">
      <button
        class="bg-indigo-700 text-white px-8 py-3 rounded-xl hover:bg-indigo-800 dark:bg-indigo-600 dark:hover:bg-indigo-700 shadow-lg"
      >
        💾 Enregistrer tout
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import Modal from '@/components/profile/Modal.vue'

// Entreprises avec exemples et types
const entreprises = ref([
  {
    id: 1,
    nom: 'Entreprise 1',
    immobiliers: [
      {
        type: 'Bureau',
        immatriculation: 'IMB001',
        libelle: 'Bureau central',
        valeur: 120000,
        date: '2023-01-15',
      },
      {
        type: 'Entrepôt',
        immatriculation: 'IMB002',
        libelle: 'Entrepôt',
        valeur: 80000,
        date: '2022-08-30',
      },
    ],
  },
  {
    id: 2,
    nom: 'Entreprise 2',
    immobiliers: [
      {
        type: 'Villa',
        immatriculation: 'IMB101',
        libelle: 'Villa siège',
        valeur: 150000,
        date: '2023-03-10',
      },
    ],
  },
])

// Accordéon entreprise
const openEntrepriseId = ref(null)
const toggleEntreprise = (id) => {
  openEntrepriseId.value = openEntrepriseId.value === id ? null : id
}

// Calcul valeur totale
const totalValeur = (entreprise) => {
  return entreprise.immobiliers?.reduce((sum, i) => sum + (i.valeur || 0), 0) || 0
}

// Comptage par type
const countByType = (entreprise) => {
  const counts = {}
  entreprise.immobiliers?.forEach((i) => {
    if (!counts[i.type]) counts[i.type] = 0
    counts[i.type]++
  })
  return counts
}

// Modale pour ajout / édition
const showModal = ref(false)
const editing = ref(false)
const currentEntreprise = ref(null)
const currentImmobiliers = ref([])

const openAddModal = (entreprise) => {
  currentEntreprise.value = entreprise
  editing.value = false
  currentImmobiliers.value = [{ type: '', immatriculation: '', libelle: '', valeur: 0, date: '' }]
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
}

const addNewImmobilier = () => {
  currentImmobiliers.value.push({ type: '', immatriculation: '', libelle: '', valeur: 0, date: '' })
}

const removeNewImmobilier = (idx) => {
  currentImmobiliers.value.splice(idx, 1)
}

const saveModal = () => {
  if (!currentEntreprise.value.immobiliers) currentEntreprise.value.immobiliers = []
  currentEntreprise.value.immobiliers.push(...JSON.parse(JSON.stringify(currentImmobiliers.value)))
  closeModal()
}

// Supprimer immobilier existant
const removeImmobilier = (entreprise, idx) => {
  entreprise.immobiliers.splice(idx, 1)
}

// Modifier
const editImmobilier = (entreprise, immobilier) => {
  currentEntreprise.value = entreprise
  currentImmobiliers.value = [JSON.parse(JSON.stringify(immobilier))]
  editing.value = true
  showModal.value = true
}
</script>


