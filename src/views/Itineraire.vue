<template>
  <AdminLayout>
    <PageBreadcrumb :pageTitle="currentPageTitle" />

    <div class="space-y-8">

      <!-- Tableau des itinéraires -->
      <ComponentCard title="Itineraires">
        <div class="max-w-full overflow-x-auto custom-scrollbar">
          <table class="min-w-full">
            <thead>
              <tr class="border-b border-gray-200 dark:border-gray-700">
                <th class="px-5 py-3 text-left">Nomination</th>
                <th class="px-5 py-3 text-left">Fournisseur</th>
                <th class="px-5 py-3 text-left">Depart</th>
                <th class="px-5 py-3 text-left">Arrivée</th>
                <th class="px-5 py-3 text-left">Delais</th>
                <th class="px-5 py-3 text-left">Cout Total</th>
                <th class="px-5 py-3 text-left">Action</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
              <tr v-for="(it, index) in Itineraires" :key="index" class="border-t border-gray-100 dark:border-gray-800">
                <td class="px-5 py-4">{{ it.nomination }}</td>
                <td class="px-5 py-4">{{ it.fournisseur }}</td>
                <td class="px-5 py-4">{{ it.depart }}</td>
                <td class="px-5 py-4">{{ it.arrivee }}</td>
                <td class="px-5 py-4">{{ it.delai }}</td>
                <td class="px-5 py-4">{{ calculCoutTotal(it) }} $</td>
                <td class="px-5 py-4">
                  <button class="bg-blue-400 rounded text-slate-800 p-1" @click="editItineraire(index)">Voir Schéma</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </ComponentCard>

      <!-- Schéma des étapes -->
      <ComponentCard title="Schéma des étapes">
        <div class="flex items-start space-x-12 overflow-x-auto p-2 relative">

          <draggable v-model="selectedItineraire.etapes" class="flex space-x-12" item-key="port">
            <template #item="{ element: etape, index }">
              <div class="flex flex-col items-center min-w-[220px] p-4 bg-blue-100 dark:bg-blue-900 rounded shadow hover:bg-blue-200 dark:hover:bg-blue-700 cursor-pointer relative"
                   style="height:auto;"
                   @click="popupIndex = popupIndex === index ? null : index">

                <!-- Bloc étape -->
                <p class="font-semibold text-gray-800 dark:text-gray-200">{{ etape.port }}</p>
                <p class="text-sm text-gray-600 dark:text-gray-300">Distance: {{ etape.distance }} km</p>
                <p class="text-sm text-gray-600 dark:text-gray-300">Distance cumulée: {{ distanceCumulative(index) }} km</p>
                <p class="text-sm text-gray-600 dark:text-gray-300">Coût: {{ calculCoutEtape(etape) }} $</p>

                <!-- Popup inline -->
                <div v-if="popupIndex === index" class="mt-2 w-full bg-white dark:bg-gray-800 border p-3 rounded shadow-lg z-10">
                  <h4 class="font-semibold text-sm mb-1 text-gray-700 dark:text-gray-200">Éditer Etape</h4>
                  <input v-model="etape.port" placeholder="Nom du port" class="border p-1 rounded w-full mb-2 text-xs"/>
                  <input v-model="etape.coordonnees" placeholder="Coordonnées" class="border p-1 rounded w-full mb-2 text-xs"/>
                  <input v-model.number="etape.distance" type="number" placeholder="Distance (km)" class="border p-1 rounded w-full mb-2 text-xs"/>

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

                <!-- Flèche courbée SVG vers la prochaine étape -->
                <svg v-if="index < selectedItineraire.etapes.length - 1"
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

          <!-- Bouton Ajouter étape -->
          <div class="flex items-center justify-center min-w-[150px] p-4 bg-gray-200 dark:bg-gray-700 rounded cursor-pointer hover:bg-gray-300 dark:hover:bg-gray-600"
               @click="addEtape()">
            <p class="font-semibold text-gray-700 dark:text-gray-200">+ Ajouter Etape</p>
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

const currentPageTitle = ref('Itineraires')

const Itineraires = ref([
  {
    nomination: 'Faribio',
    fournisseur: 'Mulose',
    depart: 'Mombasa, Kenya',
    arrivee: 'Goma, RDC',
    delai: '12 Jours',
    etapes: [
      { port: 'Mombasa, Kenya', coordonnees: '-4.0435,39.6682', distance: 0, dossiers: ['Facture commerciale'], charges: [{ name: 'Fret maritime', value: 500 }, { name: 'Port fees', value: 50 }] },
      { port: 'Dar es Salaam, Tanzanie', coordonnees: '-6.7924,39.2083', distance: 800, dossiers: ['Déclaration douanière'], charges: [{ name: 'Fret terrestre', value: 200 }, { name: 'Taxes portuaires', value: 30 }] },
      { port: 'Kigali, Rwanda', coordonnees: '-1.9579,30.1127', distance: 1600, dossiers: ['Certificat sanitaire'], charges: [{ name: 'Fret routier', value: 300 }] },
      { port: 'Goma, RDC', coordonnees: '-1.6709,29.2233', distance: 2200, dossiers: ['Inspection finale'], charges: [{ name: 'Déchargement', value: 100 }] }
    ]
  }
])

const selectedItineraire = ref(Itineraires.value[0])
const popupIndex = ref(null)

function editItineraire(index) {
  selectedItineraire.value = Itineraires.value[index]
}

function addEtape() {
  selectedItineraire.value.etapes.push({
    port: 'Nouvelle étape',
    coordonnees: '',
    distance: 0,
    dossiers: [],
    charges: []
  })
}

function addDossier(index) {
  selectedItineraire.value.etapes[index].dossiers.push('Nouveau dossier')
}
function removeDossier(index, dIndex) {
  selectedItineraire.value.etapes[index].dossiers.splice(dIndex, 1)
}

function addCharge(index) {
  selectedItineraire.value.etapes[index].charges.push({ name: 'Nouvelle charge', value: 0 })
}
function removeCharge(index, cIndex) {
  selectedItineraire.value.etapes[index].charges.splice(cIndex, 1)
}

function calculCoutEtape(etape) {
  return etape.charges.reduce((sum, c) => sum + Number(c.value || 0), 0)
}
function calculCoutTotal(itineraire) {
  return itineraire.etapes.reduce((total, e) => total + calculCoutEtape(e), 0)
}
function distanceCumulative(index) {
  return selectedItineraire.value.etapes.slice(0, index + 1).reduce((sum, e) => sum + Number(e.distance || 0), 0)
}
</script>
