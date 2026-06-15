<template>
  <div>
    <!-- Carte Produit -->
    <div class="p-5 mb-6 border border-gray-200 rounded-xl dark:border-gray-800 lg:p-6">
      <div class="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between mb-6">
        <div class="flex flex-col items-center w-full gap-6 xl:flex-row">
          <div class="w-20 h-20 overflow-hidden border border-gray-200 rounded-xl dark:border-gray-800">
            <img src="/images/user/owner.jpg" alt="user" />
          </div>
          <div class="order-3 xl:order-2">
            <h4 class="mb-2 text-lg font-semibold text-center text-gray-800 dark:text-white/90 xl:text-left">
              {{ information.nomination }}
            </h4>
            <div class="flex flex-col items-center gap-1 text-center xl:flex-row xl:gap-3 xl:text-left">
              <p class="text-sm text-gray-500 dark:text-gray-400">{{ information.type }}</p>
              <div class="hidden h-3.5 w-px bg-gray-300 dark:bg-gray-700 xl:block"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Informations Produit -->
      <div class="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <div class="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-6 2xl:gap-x-32">
            <div>
              <p class="mb-2 text-xs text-gray-500 dark:text-gray-400">Nomination</p>
              <p class="text-sm font-medium text-gray-800 dark:text-white/90">{{ information.nomination }}</p>
            </div>
            <div>
              <p class="mb-2 text-xs text-gray-500 dark:text-gray-400">Type de Produit</p>
              <p class="text-sm font-medium text-gray-800 dark:text-white/90">{{ information.type }}</p>
            </div>
            <div>
              <p class="mb-2 text-xs text-gray-500 dark:text-gray-400">Emballages</p>
              <p class="text-sm font-medium text-gray-800 dark:text-white/90">{{ information.emballage.join(', ') }}</p>
            </div>
            <div>
              <p class="mb-2 text-xs text-gray-500 dark:text-gray-400">Domaines</p>
              <div class="flex flex-wrap gap-1">
                <span v-for="dom in information.domaine" :key="dom" class="bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded">{{ dom }}</span>
              </div>
            </div>
            <div>
              <p class="mb-2 text-xs text-gray-500 dark:text-gray-400">Entreprises</p>
              <div class="flex flex-wrap gap-1">
                <span v-for="ent in information.entreprises" :key="ent" class="bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded">{{ ent }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Bouton Edit -->
        <button class="edit-button" @click="isProfileInfoModal = true">
          Edit
        </button>
      </div>
    </div>

    <!-- Modal -->
    <Modal v-if="isProfileInfoModal" @close="isProfileInfoModal = false">
      <template #body>
        <div class="relative w-full max-w-[700px] rounded-xl bg-white p-4 dark:bg-gray-900 lg:p-6">
          <!-- Close button -->
          <button @click="isProfileInfoModal = false" class="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-gray-100 text-gray-400 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-400">✕</button>

          <h4 class="mb-5 text-2xl font-semibold text-gray-800 dark:text-white/90">
            Modifier le Produit: {{ information.nomination }}
          </h4>

          <form class="flex flex-col gap-6">
            <!-- Nom & Type -->
            <div class="grid grid-cols-1 gap-x-6 gap-y-5 lg:grid-cols-2">
              <input type="text" placeholder="Nom du Produit" v-model="information.nomination" class="h-11 w-full rounded-xl border border-gray-300 px-4 text-sm text-gray-800 dark:bg-gray-900 dark:text-white/90 dark:border-gray-700" />
              <select v-model="information.type" class="h-11 w-full rounded-xl border border-gray-300 px-4 text-sm text-gray-800 dark:bg-gray-900 dark:text-white/90 dark:border-gray-700">
                <option value="">Type de Produit / Service</option>
                <option value="Produit Finis">Produit Finis</option>
                <option value="Matiere Premiere">Matière Première</option>
                <option value="Service">Service</option>
              </select>
            </div>

            <!-- Image -->
            <div>
              <label class="mb-1 text-sm font-medium">Image du Produit</label>
              <input type="file" @change="onFileChange" class="h-11 w-full border border-gray-300 rounded-xl dark:bg-gray-900 dark:text-white/90" />
            </div>

            <!-- Domaine -->
            <div>
              <div class="flex">
                <input v-model="NewDomaine" list="listDomaine" type="text" placeholder="Domaines d'activités" class="h-11 w-full rounded-l-lg border border-gray-300 px-4 text-sm text-gray-800 dark:bg-gray-900 dark:text-white/90" />
                <button @click.prevent="addDom" class="h-11 rounded-r-lg border border-gray-300 px-4 text-sm bg-gray-50 dark:bg-gray-700 dark:text-white/90">Add</button>
              </div>
              <datalist id="listDomaine">
                <option v-for="d in domaines" :key="d" :value="d">{{ d }}</option>
              </datalist>
              <div class="flex gap-2 mt-2 flex-wrap">
                <span v-for="d in information.domaine" :key="d" class="bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded flex items-center">
                  {{ d }} <button @click.prevent="deleteD(d)" class="ml-1 text-red-500">x</button>
                </span>
              </div>
            </div>

            <!-- Emballages -->
            <div>
              <label class="mb-1.5 block text-sm font-medium">Type d'emballage</label>
              <select v-model="selectedEmballage" class="h-11 w-full rounded-xl border border-gray-300 px-4 text-sm dark:bg-gray-900 dark:text-white/90 dark:border-gray-700">
                <option value="">Choisir</option>
                <option v-for="e in information.emballage" :key="e" :value="e">{{ e }}</option>
              </select>

              <div v-if="selectedEmballage" class="grid grid-cols-1 gap-x-6 gap-y-5 lg:grid-cols-2 mt-4">
                <input type="number" placeholder="Quantité" v-model.number="emballages[selectedEmballage].qnte" class="h-11 w-full rounded-xl border border-gray-300 px-4 text-sm text-gray-800 dark:bg-gray-900 dark:text-white/90" />
                <input type="number" placeholder="Poids (kg)" v-model.number="emballages[selectedEmballage].poids" :readonly="selectedEmballage !== 'Expedition'" class="h-11 w-full rounded-xl border border-gray-300 px-4 text-sm text-gray-800 dark:bg-gray-900 dark:text-white/90" />
                <input type="number" placeholder="CBM" v-model.number="emballages[selectedEmballage].cbm" :readonly="selectedEmballage !== 'Expedition'" class="h-11 w-full rounded-xl border border-gray-300 px-4 text-sm text-gray-800 dark:bg-gray-900 dark:text-white/90" />
                <input type="text" placeholder="Nature de l'emballage" v-model="emballages[selectedEmballage].nature" class="h-11 w-full rounded-xl border border-gray-300 px-4 text-sm text-gray-800 dark:bg-gray-900 dark:text-white/90" />
              </div>
            </div>

            <!-- Entreprises -->
            <div>
              <label class="mb-1.5 block text-sm font-medium">Lier à une entreprise</label>
              <div class="flex">
                <input v-model="NewEntreprise" list="listEntreprises" type="text" placeholder="Lier à une entreprise" class="h-11 w-full rounded-l-lg border border-gray-300 px-4 text-sm dark:bg-gray-900 dark:text-white/90" />
                <button @click.prevent="addEnt" class="h-11 rounded-r-lg border border-gray-300 px-4 text-sm bg-gray-50 dark:bg-gray-700 dark:text-white/90">Add</button>
              </div>
              <datalist id="listEntreprises">
                <option v-for="e in entreprises" :key="e" :value="e">{{ e }}</option>
              </datalist>
              <div class="flex gap-2 mt-2 flex-wrap">
                <span v-for="e in information.entreprises" :key="e" class="bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded flex items-center">
                  {{ e }} <button @click.prevent="deleteEn(e)" class="ml-1 text-red-500">x</button>
                </span>
              </div>
            </div>
          </form>

          <!-- Actions -->
          <div class="flex items-center gap-3 px-2 mt-6 lg:justify-end">
            <button @click="isProfileInfoModal = false" type="button" class="flex w-full justify-center rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] sm:w-auto">Close</button>
            <button @click="saveProfile" type="button" class="flex w-full justify-center rounded-xl bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600 sm:w-auto">Save Changes</button>
          </div>
        </div>
      </template>
    </Modal>
  </div>
</template>

<script setup>
import { ref, reactive, watch } from 'vue'
import Modal from './Modal.vue'

const isProfileInfoModal = ref(false)

const information = ref({
  nomination: 'Biscuit Parle-G',
  type: 'Produit Finis',
  domaine: ['domaine 2', 'domaine 1'],
  emballage: ['Expedition', 'Primaire', 'Secondaire'],
  entreprises: ['mulose', 'kivucloud', 'droline'],
})

const NewDomaine = ref('')
const NewEntreprise = ref('')
const domaines = ref(['domaine 1', 'domaine 2'])
const entreprises = ref(['mulose', 'kivucloud', 'droline', 'technopoint'])
const selectedEmballage = ref('')

// Emballages réactifs
const emballages = reactive({
  Expedition: { qnte: 100, poids: 200, cbm: 1.5, nature: 'Carton' },
  Primaire: { qnte: 10, poids: 20, cbm: 0.15, nature: 'Paquet' },
  Secondaire: { qnte: 2, poids: 10, cbm: 0.075, nature: 'Sachet' },
})

// Domaine
function addDom() {
  if (NewDomaine.value && !information.value.domaine.includes(NewDomaine.value)) {
    information.value.domaine.push(NewDomaine.value)
    NewDomaine.value = ''
  }
}
function deleteD(d) {
  information.value.domaine = information.value.domaine.filter((x) => x !== d)
}

// Entreprise
function addEnt() {
  if (NewEntreprise.value && !information.value.entreprises.includes(NewEntreprise.value)) {
    information.value.entreprises.push(NewEntreprise.value)
    NewEntreprise.value = ''
  }
}
function deleteEn(e) {
  information.value.entreprises = information.value.entreprises.filter((x) => x !== e)
}

// Image
function onFileChange(e) {
  const file = e.target.files[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = (event) => {
      information.value.image = event.target.result
    }
    reader.readAsDataURL(file)
  }
}

// Save
function saveProfile() {
  console.log('Profile saved', information.value, emballages)
  isProfileInfoModal.value = false
}

// Calcul automatique des emballages (comme deuxième morceau)
watch(() => emballages.Expedition.qnte, calcEmballages)
watch(() => emballages.Expedition.poids, calcEmballages)
watch(() => emballages.Expedition.cbm, calcEmballages)
watch(() => emballages.Primaire.qnte, calcEmballages)

function calcEmballages() {
  const exp = emballages.Expedition
  const pri = emballages.Primaire
  const sec = emballages.Secondaire

  if (exp.qnte > 0) {
    pri.poids = exp.poids / (pri.qnte || 1)
    pri.cbm = exp.cbm / (pri.qnte || 1)
  }
  if (pri.qnte > 0) {
    sec.poids = pri.poids / (sec.qnte || 1)
    sec.cbm = pri.cbm / (sec.qnte || 1)
  }
}
</script>


