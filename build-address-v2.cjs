const fs = require('fs');

const fileContent = `<template>
  <div class="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
    <!-- Adresse du siège -->
    <div class="relative overflow-hidden p-6 rounded-xl border border-brand-100 bg-gradient-to-br from-brand-50/50 to-white dark:border-brand-500/20 dark:from-brand-900/10 dark:to-gray-900/50 shadow-sm hover:shadow-md transition-shadow">
      <div class="absolute top-0 right-0 w-32 h-32 bg-brand-500/5 rounded-bl-full -mr-8 -mt-8 pointer-events-none"></div>
      
      <div class="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between relative z-10">
        <div class="flex-1">
          <div class="flex items-center gap-3 mb-6">
             <div class="p-2 bg-brand-100 text-brand-600 rounded-lg dark:bg-brand-500/20 dark:text-brand-400">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>
             </div>
             <h4 class="text-lg font-bold text-gray-800 dark:text-white/90">
               Adresse du siège central
             </h4>
          </div>

          <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div class="group">
              <p class="mb-1 text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">Pays</p>
              <p class="text-sm font-medium text-gray-800 dark:text-gray-200 group-hover:text-brand-600 transition-colors">
                {{ addresse.country }}
              </p>
            </div>
            <div class="group">
              <p class="mb-1 text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">Ville / Province</p>
              <p class="text-sm font-medium text-gray-800 dark:text-gray-200 group-hover:text-brand-600 transition-colors">
                {{ addresse.city }} <span class="text-gray-400 mx-1">/</span> {{ addresse.state }}
              </p>
            </div>
            <div class="group">
              <p class="mb-1 text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">Code Postal</p>
              <p class="text-sm font-medium text-gray-800 dark:text-gray-200 group-hover:text-brand-600 transition-colors">
                {{ addresse.postal || 'N/A' }}
              </p>
            </div>
            <div class="group">
              <p class="mb-1 text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">ID Fiscale (TAX)</p>
              <p class="text-sm font-medium text-gray-800 dark:text-gray-200 group-hover:text-brand-600 transition-colors">
                {{ addresse.taxId }}
              </p>
            </div>
          </div>
        </div>

        <button @click="openModal('siege')" class="shrink-0 flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200/80 dark:border-gray-700 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-brand-600 dark:hover:text-brand-400 hover:border-brand-200 dark:hover:border-brand-700 hover:bg-brand-50 dark:hover:bg-brand-500/10 transition-all shadow-sm active:scale-95">
          <svg class="w-4 h-4" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M15.0911 2.78206C14.2125 1.90338 12.7878 1.90338 11.9092 2.78206L4.57524 10.116C4.26682 10.4244 4.0547 10.8158 3.96468 11.2426L3.31231 14.3352C3.25997 14.5833 3.33653 14.841 3.51583 15.0203C3.69512 15.1996 3.95286 15.2761 4.20096 15.2238L7.29355 14.5714C7.72031 14.4814 8.11172 14.2693 8.42013 13.9609L15.7541 6.62695C16.6327 5.74827 16.6327 4.32365 15.7541 3.44497L15.0911 2.78206ZM12.9698 3.84272C13.2627 3.54982 13.7376 3.54982 14.0305 3.84272L14.6934 4.50563C14.9863 4.79852 14.9863 5.2734 14.6934 5.56629L14.044 6.21573L12.3204 4.49215L12.9698 3.84272ZM11.2597 5.55281L5.6359 11.1766C5.53309 11.2794 5.46238 11.4099 5.43238 11.5522L5.01758 13.5185L6.98394 13.1037C7.1262 13.0737 7.25666 13.003 7.35947 12.9002L12.9833 7.27639L11.2597 5.55281Z" fill="currentColor"/>
          </svg>
          Éditer
        </button>
      </div>
    </div>

    <!-- Succursales -->
    <div class="grid grid-cols-1 xl:grid-cols-2 gap-6">
      <div v-for="(suc, index) in succursales" :key="index"
        class="relative p-6 rounded-xl border border-gray-200/80 bg-white/60 backdrop-blur-md dark:border-gray-700/50 dark:bg-gray-800/40 hover:bg-white dark:hover:bg-gray-800 transition-all shadow-sm group">
        
        <div class="flex justify-between items-start mb-6">
           <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-full bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400 flex items-center justify-center font-bold text-sm">
                 {{ index + 1 }}
              </div>
              <h4 class="text-base font-bold text-gray-800 dark:text-white/90">
                Succursale
              </h4>
           </div>
           <button @click="openModal('succursale', index)" class="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-500/20 dark:hover:text-blue-400 rounded-lg transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100">
             <svg class="w-4 h-4" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M15.0911 2.78206C14.2125 1.90338 12.7878 1.90338 11.9092 2.78206L4.57524 10.116C4.26682 10.4244 4.0547 10.8158 3.96468 11.2426L3.31231 14.3352C3.25997 14.5833 3.33653 14.841 3.51583 15.0203C3.69512 15.1996 3.95286 15.2761 4.20096 15.2238L7.29355 14.5714C7.72031 14.4814 8.11172 14.2693 8.42013 13.9609L15.7541 6.62695C16.6327 5.74827 16.6327 4.32365 15.7541 3.44497L15.0911 2.78206ZM12.9698 3.84272C13.2627 3.54982 13.7376 3.54982 14.0305 3.84272L14.6934 4.50563C14.9863 4.79852 14.9863 5.2734 14.6934 5.56629L14.044 6.21573L12.3204 4.49215L12.9698 3.84272ZM11.2597 5.55281L5.6359 11.1766C5.53309 11.2794 5.46238 11.4099 5.43238 11.5522L5.01758 13.5185L6.98394 13.1037C7.1262 13.0737 7.25666 13.003 7.35947 12.9002L12.9833 7.27639L11.2597 5.55281Z" fill="currentColor"/>
             </svg>
           </button>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <p class="mb-1 text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-gray-400">Localisation</p>
            <p class="text-sm font-medium text-gray-800 dark:text-gray-200">
              {{ suc.city }}, {{ suc.country }}
            </p>
          </div>
          <div>
             <p class="mb-1 text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-gray-400">Province / État</p>
             <p class="text-sm font-medium text-gray-800 dark:text-gray-200">
               {{ suc.state }}
             </p>
          </div>
          <div>
            <p class="mb-1 text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-gray-400">Code Postal</p>
            <p class="text-sm font-medium text-gray-800 dark:text-gray-200">
              {{ suc.postal || 'N/A' }}
            </p>
          </div>
          <div>
            <p class="mb-1 text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-gray-400">ID Fiscale</p>
            <p class="text-sm font-medium text-gray-800 dark:text-gray-200">
              {{ suc.taxId }}
            </p>
          </div>
          <div class="col-span-2 mt-2" v-if="suc.domaines && suc.domaines.length > 0">
             <p class="mb-2 text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-gray-400">Domaines d'activité</p>
             <div class="flex flex-wrap gap-1.5">
               <span v-for="d in suc.domaines" :key="d" class="px-2 py-0.5 bg-gray-100 text-gray-600 dark:bg-gray-700/50 dark:text-gray-300 text-xs rounded border border-gray-200/50 dark:border-gray-600 shadow-sm">
                 {{ d }}
               </span>
             </div>
          </div>
        </div>
      </div>
      
      <!-- Carte Ajout Rapide -->
      <button @click="openModal('succursale', null, true)" class="relative p-6 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/10 hover:bg-brand-50 hover:border-brand-300 dark:hover:bg-brand-900/10 dark:hover:border-brand-500/50 transition-all group flex flex-col items-center justify-center min-h-[220px]">
         <div class="w-12 h-12 rounded-full bg-white dark:bg-gray-800 shadow-sm flex items-center justify-center text-gray-400 group-hover:text-brand-500 group-hover:scale-110 transition-all mb-3 group-hover:shadow-md ring-1 ring-gray-100 dark:ring-gray-700">
           <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
         </div>
         <span class="font-semibold text-gray-500 dark:text-gray-400 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">Ajouter une nouvelle succursale</span>
      </button>

    </div>

    <!-- Modal de formulaire -->
    <Modal v-if="isProfileAddressModal" @close="isProfileAddressModal = false">
      <template #body>
        <div class="relative w-full max-w-[650px] overflow-hidden rounded-xl bg-white/95 backdrop-blur-xl dark:bg-gray-900/95 shadow-2xl ring-1 ring-gray-200/50 dark:ring-gray-800">
          
          <div class="px-6 py-5 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
             <h4 class="text-xl font-bold text-gray-800 dark:text-white/90">
                {{ modalTitle }}
             </h4>
             <button @click="isProfileAddressModal = false" class="p-2 -mr-2 text-gray-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-lg transition-colors">
               <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
             </button>
          </div>

          <form @submit.prevent="saveProfile" class="p-6">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5 max-h-[60vh] overflow-y-auto px-1 custom-scrollbar">
              <div class="space-y-1">
                <label class="text-[13px] font-semibold text-gray-600 dark:text-gray-400">Pays / Country</label>
                <input type="text" v-model="tempAddress.country" placeholder="Pays"
                  class="h-10 w-full rounded-lg border border-gray-200/80 bg-gray-50/50 px-3 text-sm text-gray-800 placeholder:text-gray-400 focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-800/50 dark:text-white/90 transition-all dark:focus:bg-gray-900" />
              </div>
              <div class="space-y-1">
                <label class="text-[13px] font-semibold text-gray-600 dark:text-gray-400">Ville / City</label>
                <input type="text" v-model="tempAddress.city" placeholder="Ville"
                  class="h-10 w-full rounded-lg border border-gray-200/80 bg-gray-50/50 px-3 text-sm text-gray-800 placeholder:text-gray-400 focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-800/50 dark:text-white/90 transition-all dark:focus:bg-gray-900" />
              </div>
              <div class="space-y-1">
                <label class="text-[13px] font-semibold text-gray-600 dark:text-gray-400">État ou Province / State</label>
                <input type="text" v-model="tempAddress.state" placeholder="État / Province"
                  class="h-10 w-full rounded-lg border border-gray-200/80 bg-gray-50/50 px-3 text-sm text-gray-800 placeholder:text-gray-400 focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-800/50 dark:text-white/90 transition-all dark:focus:bg-gray-900" />
              </div>
              <div class="space-y-1">
                <label class="text-[13px] font-semibold text-gray-600 dark:text-gray-400">Code Postal / Postal Code</label>
                <input type="text" v-model="tempAddress.postal" placeholder="Code Postal"
                  class="h-10 w-full rounded-lg border border-gray-200/80 bg-gray-50/50 px-3 text-sm text-gray-800 placeholder:text-gray-400 focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-800/50 dark:text-white/90 transition-all dark:focus:bg-gray-900" />
              </div>
              <div class="col-span-1 sm:col-span-2 space-y-1">
                <label class="text-[13px] font-semibold text-gray-600 dark:text-gray-400">ID Fiscale / TAX ID</label>
                <input type="text" v-model="tempAddress.taxId" placeholder="TAX ID"
                  class="h-10 w-full rounded-lg border border-gray-200/80 bg-gray-50/50 px-3 text-sm text-gray-800 placeholder:text-gray-400 focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-800/50 dark:text-white/90 transition-all dark:focus:bg-gray-900" />
              </div>

              <!-- Domaine d'activité (Uniquement pour succursale) -->
              <div v-if="isSuccursale" class="col-span-1 sm:col-span-2 space-y-3 mt-2 pt-4 border-t border-gray-100 dark:border-gray-800">
                <label class="text-[13px] font-semibold text-gray-600 dark:text-gray-400">Domaines d'activité couverts</label>
                <div class="flex items-center ring-1 ring-gray-200/80 dark:ring-gray-700 rounded-lg overflow-hidden bg-gray-50/50 dark:bg-gray-800/50 focus-within:ring-2 focus-within:ring-brand-500 transition-all">
                  <select v-model="newDC" class="h-10 flex-1 bg-transparent px-3 text-sm text-gray-800 dark:text-white/90 focus:outline-none focus:ring-0 border-0 appearance-none">
                    <option value="" disabled selected>Sélectionner un domaine</option>
                    <option v-for="d in domaines" :key="d" :value="d">{{ d }}</option>
                  </select>
                  <div class="w-[1px] h-6 bg-gray-200 dark:bg-gray-700"></div>
                  <button @click.prevent="() => { if(newDC && !tempAddress.domaines.includes(newDC)) tempAddress.domaines.push(newDC); newDC='' }" class="h-10 px-4 text-brand-600 hover:bg-brand-50 dark:text-brand-400 dark:hover:bg-brand-500/20 font-bold text-lg focus:outline-none transition-colors">+</button>
                </div>
                
                <div v-if="tempAddress.domaines && tempAddress.domaines.length > 0" class="flex flex-wrap gap-2 mt-3 p-3 bg-gray-50/50 dark:bg-gray-800/30 rounded-lg border border-gray-100 dark:border-gray-800">
                  <div v-for="domai in tempAddress.domaines" :key="domai" class="pl-2.5 pr-1 py-1 bg-white dark:bg-gray-700 shadow-sm border border-gray-100 dark:border-gray-600 rounded flex items-center gap-1.5 text-xs font-medium text-gray-700 dark:text-gray-200">
                    {{ domai }}
                    <button @click.prevent="deletedomaineInSuccursle(domai)" class="p-1 text-gray-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/20 rounded transition-colors"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="w-3.5 h-3.5"><path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" /></svg></button>
                  </div>
                </div>
              </div>
            </div>

            <div class="flex justify-end gap-3 mt-6 pt-5 border-t border-gray-100 dark:border-gray-800">
              <button type="button" @click="isProfileAddressModal = false" class="px-5 py-2.5 bg-gray-100 text-gray-600 rounded-lg text-sm font-semibold hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 transition-colors">
                Annuler
              </button>
              <button type="submit" class="px-5 py-2.5 bg-brand-500 text-white rounded-lg text-sm font-semibold hover:bg-brand-600 shadow-sm shadow-brand-500/20 transition-all active:scale-95 flex items-center gap-2">
                Sauvegarder les modifications
              </button>
            </div>
          </form>
        </div>
      </template>
    </Modal>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Modal from './Modal.vue'

const isProfileAddressModal = ref(false)
const modalTitle = ref('')
const isSuccursale = ref(false)
const editIndex = ref(null)
const isNew = ref(false)
const newDC = ref('')
const domaines = ref(['domaine 1', 'domaine 2', 'domaine 3'])

const addresse = ref({
  country: 'DRC',
  city: 'Goma',
  state: 'Nord-kivu',
  postal: '61011',
  taxId: 'AS45683878',
})

const succursales = ref([
  {
    country: 'DRC',
    city: 'Kinshasa',
    state: 'Lemba',
    postal: '12345',
    taxId: 'TX12345',
    domaines: ['domaine 1', 'domaine 2'],
  },
])

const tempAddress = ref({})

const openModal = (type, index = null, addNew = false) => {
  isProfileAddressModal.value = true
  isSuccursale.value = type === 'succursale'
  editIndex.value = index
  isNew.value = addNew
  modalTitle.value = addNew
    ? 'Ajouter une succursale'
    : type === 'siege'
    ? 'Modifier le siège'
    : \`Modifier la succursale \${index + 1}\`

  tempAddress.value = addNew
    ? { country: '', city: '', state: '', postal: '', taxId: '', domaines: [] }
    : type === 'siege'
    ? { ...addresse.value }
    : { ...succursales.value[index] }
}

const saveProfile = () => {
  if (isSuccursale.value) {
    if (isNew.value) {
      succursales.value.push({ ...tempAddress.value })
    } else {
      succursales.value[editIndex.value] = { ...tempAddress.value }
    }
  } else {
    addresse.value = { ...tempAddress.value }
  }

  isProfileAddressModal.value = false
}

function deletedomaineInSuccursle(d) {
  tempAddress.value.domaines = tempAddress.value.domaines.filter((c) => c !== d)
}
</script>
<style scoped>
.animate-in { animation-fill-mode: forwards; }
@keyframes slide-in-from-bottom-2 {
  0% { transform: translateY(10px); opacity: 0; }
  100% { transform: translateY(0); opacity: 1; }
}
.slide-in-from-bottom-2 { animation: slide-in-from-bottom-2 0.4s ease-out; }
</style>
`

fs.writeFileSync('src/components/profile/EntrepriseAddressCard.vue', fileContent, 'utf8');
console.log('SUCCESS');
