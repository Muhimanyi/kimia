<template>
  <AdminLayout>
    <PageBreadcrumb :pageTitle="currentPageTitle" />

    <div class="space-y-8">

      <!-- Tableau des plans -->
      <ComponentCard title="Plans d'Approvisionnement">
        <div class="max-w-full overflow-x-auto custom-scrollbar">
          <table class="min-w-full">
            <thead>
              <tr class="border-b border-gray-200 dark:border-gray-700">
                <th class="px-5 py-3 text-left">Produit</th>
                <th class="px-5 py-3 text-left">Fournisseur</th>
                <th class="px-5 py-3 text-left">Itinéraire</th>
                <th class="px-5 py-3 text-left">Cout Direct</th>
                <th class="px-5 py-3 text-left">Cout Indirect</th>
                <th class="px-5 py-3 text-left">Cout Total</th>
                <th class="px-5 py-3 text-left">Action</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
              <tr v-for="(plan, index) in plans" :key="index" class="border-t border-gray-100 dark:border-gray-800">
                <td class="px-5 py-4">{{ plan.produit }}</td>
                <td class="px-5 py-4">{{ plan.fournisseur }}</td>
                <td class="px-5 py-4">{{ plan.itineraire.nom }}</td>
                <td class="px-5 py-4">{{ calculCoutDirect(plan) }} $</td>
                <td class="px-5 py-4">{{ plan.coutIndirect || 0 }} $</td>
                <td class="px-5 py-4">{{ calculCoutDirect(plan) + (plan.coutIndirect || 0) }} $</td>
                <td class="px-5 py-4">
                  <button class="bg-blue-400 rounded text-slate-800 p-1" @click="selectPlan(index)">Voir Schéma</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </ComponentCard>

      <!-- Schéma des étapes du plan -->
      <ComponentCard v-if="selectedPlan" title="Schéma des étapes">
        <div class="flex items-start space-x-12 overflow-x-auto p-2 relative">

          <draggable v-model="selectedPlan.itineraire.points" class="flex space-x-12" item-key="nom">
            <template #item="{ element: etape, index }">
              <div class="flex flex-col items-center min-w-[220px] p-4 bg-blue-100 dark:bg-blue-900 rounded shadow hover:bg-blue-200 dark:hover:bg-blue-700 cursor-pointer relative"
                   @click="popupIndex = popupIndex === index ? null : index">

                <p class="font-semibold text-gray-800 dark:text-gray-200">{{ etape.nom }}</p>
                <p class="text-sm text-gray-600 dark:text-gray-300">Distance: {{ etape.distance_vers_suivant }} km</p>
                <p class="text-sm text-gray-600 dark:text-gray-300">Coût: {{ calculCoutEtape(etape) }} $</p>

                <!-- Popup pour l'étape -->
                <div v-if="popupIndex === index" class="mt-2 w-full bg-white dark:bg-gray-800 border p-3 rounded shadow-lg z-10">
                  <h4 class="font-semibold text-sm mb-1 text-gray-700 dark:text-gray-200">Éditer Étape</h4>
                  <input v-model="etape.nom" placeholder="Nom du port" class="border p-1 rounded w-full mb-2 text-xs"/>
                  <input v-model.number="etape.distance_vers_suivant" type="number" placeholder="Distance (km)" class="border p-1 rounded w-full mb-2 text-xs"/>
                  <input v-model.number="etape.charge_fixe_troncon" type="number" placeholder="Charge fixe ($)" class="border p-1 rounded w-full mb-2 text-xs"/>

                  <h4 class="font-semibold text-sm mb-1 text-gray-700 dark:text-gray-200">Dossiers</h4>
                  <div v-for="(dossier, dIndex) in etape.dossiers" :key="dIndex" class="flex gap-1 mb-1">
                    <input v-model="etape.dossiers[dIndex]" placeholder="Nom dossier" class="border p-1 rounded flex-1 text-xs"/>
                    <button @click.stop="removeDossier(index, dIndex)" class="bg-red-500 text-white px-1 rounded text-xs">X</button>
                  </div>
                  <button @click.stop="addDossier(index)" class="bg-green-500 text-white px-2 rounded text-xs mb-2">Ajouter Dossier</button>

                  <h4 class="font-semibold text-sm mb-1 text-gray-700 dark:text-gray-200">Charges</h4>
                  <div v-for="(charge, cIndex) in etape.charges" :key="cIndex" class="flex gap-1 mb-1">
                    <input v-model="charge.name" placeholder="Nom charge" class="border p-1 rounded flex-1 text-xs"/>
                    <input v-model.number="charge.value" type="number" placeholder="$" class="border p-1 rounded w-16 text-xs"/>
                    <button @click.stop="removeCharge(index, cIndex)" class="bg-red-500 text-white px-1 rounded text-xs">X</button>
                  </div>
                  <button @click.stop="addCharge(index)" class="bg-green-500 text-white px-2 rounded text-xs">Ajouter Charge</button>
                </div>

                <!-- Flèche vers la prochaine étape -->
                <svg v-if="index < selectedPlan.itineraire.points.length - 1"
                     class="absolute top-1/2 left-full ml-2 w-12 h-12 text-blue-500 dark:text-blue-300"
                     viewBox="0 0 100 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0,25 Q50,0 100,25" stroke="currentColor" stroke-width="3" fill="none" marker-end="url(#arrowhead)"/>
                  <defs>
                    <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
                      <polygon points="0 0, 10 3.5, 0 7" fill="currentColor"/>
                    </marker>
                  </defs>
                </svg>

              </div>
            </template>
          </draggable>

          <!-- Ajouter étape -->
          <div class="flex items-center justify-center min-w-[150px] p-4 bg-gray-200 dark:bg-gray-700 rounded cursor-pointer hover:bg-gray-300 dark:hover:bg-gray-600"
               @click="addEtape()">
            <p class="font-semibold text-gray-700 dark:text-gray-200">+ Ajouter Étape</p>
          </div>

        </div>
      </ComponentCard>

    </div>
  </AdminLayout>
</template>

<script setup>
import { ref } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import PageBreadcrumb from '@/components/common/PageBreadcrumb.vue'
import ComponentCard from '@/components/common/ComponentCard.vue'
import draggable from 'vuedraggable'

const currentPageTitle = ref('Plan d’Approvisionnement')

const plans = ref([
  {
    produit: 'Produit A',
    fournisseur: 'Fournisseur X',
    coutIndirect: 100,
    itineraire: {
      nom: 'Mombasa → Goma',
      points: [
        { nom: 'Mombasa', distance_vers_suivant: 400, charge_fixe_troncon: 50, dossiers: ['Facture'], charges: [{ name: 'Fret maritime', value: 500 }] },
        { nom: 'Nairobi', distance_vers_suivant: 480, charge_fixe_troncon: 20, dossiers: ['Douane'], charges: [{ name: 'Transport', value: 200 }] },
        { nom: 'Goma', distance_vers_suivant: 0, charge_fixe_troncon: 0, dossiers: ['Inspection'], charges: [{ name: 'Déchargement', value: 100 }] }
      ]
    }
  }
])

const selectedPlan = ref(plans.value[0])
const popupIndex = ref(null)

function selectPlan(index) {
  selectedPlan.value = plans.value[index]
  popupIndex.value = null
}

function addEtape() {
  selectedPlan.value.itineraire.points.push({
    nom: 'Nouvelle étape',
    distance_vers_suivant: 0,
    charge_fixe_troncon: 0,
    dossiers: [],
    charges: []
  })
}

function addDossier(index) {
  selectedPlan.value.itineraire.points[index].dossiers.push('Nouveau dossier')
}
function removeDossier(index, dIndex) {
  selectedPlan.value.itineraire.points[index].dossiers.splice(dIndex, 1)
}

function addCharge(index) {
  selectedPlan.value.itineraire.points[index].charges.push({ name: 'Nouvelle charge', value: 0 })
}
function removeCharge(index, cIndex) {
  selectedPlan.value.itineraire.points[index].charges.splice(cIndex, 1)
}

function calculCoutEtape(etape) {
  return etape.charges.reduce((sum, c) => sum + Number(c.value || 0), 0) + (etape.charge_fixe_troncon || 0)
}

function calculCoutDirect(plan) {
  return plan.itineraire.points.reduce((total, e) => total + calculCoutEtape(e), 0)
}
</script>
