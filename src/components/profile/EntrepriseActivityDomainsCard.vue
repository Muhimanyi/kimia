<template>
  <div class="animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div class="backdrop-blur-xl bg-white/60 dark:bg-gray-900/60 border border-gray-200/50 dark:border-gray-700/50 rounded-2xl shadow-xl p-8 transition-all duration-300">
      <div class="flex items-center justify-between mb-8">
        <div>
          <h3 class="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
            <LayoutGrid class="w-7 h-7 text-brand-500" />
            Domaines d'Activité
          </h3>
          <p class="text-gray-500 dark:text-gray-400 mt-1">Gérez les secteurs d'intervention de cette entreprise.</p>
        </div>
        
        <button 
          @click="showAddModal = true"
          class="flex items-center gap-2 px-5 py-2.5 bg-brand-500 hover:bg-brand-600 text-white rounded-xl font-semibold shadow-lg shadow-brand-500/30 transition-all hover:scale-105 active:scale-95"
        >
          <Plus class="w-5 h-5" />
          <span>Ajouter un Domaine</span>
        </button>
      </div>

      <!-- Grid des Domaines -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div 
          v-for="(domaine, index) in domaines" 
          :key="index"
          class="group relative p-6 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:border-brand-500 dark:hover:border-brand-500 transition-all hover:shadow-lg"
        >
          <div class="flex items-start justify-between">
            <div class="p-3 bg-brand-50 dark:bg-brand-500/10 text-brand-600 dark:text-brand-400 rounded-xl mb-4 group-hover:scale-110 transition-transform">
              <Activity class="w-6 h-6" />
            </div>
            
            <button 
              @click="removeDomaine(index)"
              class="p-2 text-gray-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-lg transition-all opacity-0 group-hover:opacity-100"
            >
              <Trash2 class="w-5 h-5" />
            </button>
          </div>
          
          <h4 class="text-lg font-bold text-gray-900 dark:text-white mb-2">{{ domaine.name }}</h4>
          <p class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{{ domaine.description }}</p>
          
          <div class="mt-4 flex items-center gap-2">
            <span class="text-[10px] font-bold uppercase tracking-wider text-gray-400">Statut:</span>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
              Actif
            </span>
          </div>
        </div>

        <!-- Empty State -->
        <div 
          v-if="domaines.length === 0"
          class="col-span-full py-12 flex flex-col items-center justify-center text-gray-400 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-3xl"
        >
          <LayoutGrid class="w-12 h-12 mb-4 opacity-20" />
          <p class="text-lg font-medium">Aucun domaine d'activité enregistré</p>
          <button @click="showAddModal = true" class="mt-4 text-brand-500 font-bold hover:underline">
            Commencez par en ajouter un
          </button>
        </div>
      </div>
    </div>

    <!-- Modal d'Ajout -->
    <Modal v-if="showAddModal" @close="showAddModal = false">
      <template #body>
        <div class="p-8 w-full max-w-lg bg-white dark:bg-gray-900 rounded-3xl shadow-2xl relative">
          <button @click="showAddModal = false" class="absolute right-6 top-6 text-gray-400 hover:text-gray-600">
            <X class="w-6 h-6" />
          </button>
          
          <h3 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">Nouveau Domaine</h3>
          
          <form @submit.prevent="addDomaine" class="space-y-6">
            <div class="space-y-2">
              <label class="text-sm font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wide">Nom du Domaine</label>
              <input 
                v-model="newDomaine.name" 
                type="text" 
                placeholder="ex: Construction, Import-Export..."
                class="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-brand-500 outline-none dark:text-white transition-all"
                required
              />
            </div>
            
            <div class="space-y-2">
              <label class="text-sm font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wide">Description</label>
              <textarea 
                v-model="newDomaine.description" 
                rows="4"
                placeholder="Décrivez brièvement les activités..."
                class="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-brand-500 outline-none dark:text-white transition-all resize-none"
              ></textarea>
            </div>
            
            <div class="flex gap-4 pt-4">
              <button 
                type="button" 
                @click="showAddModal = false"
                class="flex-1 px-6 py-3 rounded-xl border border-gray-200 dark:border-gray-700 font-bold text-gray-600 dark:text-gray-400 hover:bg-gray-50 transition-colors"
              >
                Annuler
              </button>
              <button 
                type="submit"
                class="flex-1 px-6 py-3 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold shadow-lg shadow-brand-500/25 transition-all"
              >
                Enregistrer
              </button>
            </div>
          </form>
        </div>
      </template>
    </Modal>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { LayoutGrid, Plus, Activity, Trash2, X } from 'lucide-vue-next'
import Modal from './Modal.vue'

const showAddModal = ref(false)
const domaines = ref([
  { name: 'Génie Civil & BTP', description: 'Construction d\'infrastructures, bâtiments résidentiels et commerciaux.' },
  { name: 'Logistique & Transport', description: 'Fret aérien, maritime et routier à travers toute la zone SADC.' }
])

const newDomaine = ref({
  name: '',
  description: ''
})

const addDomaine = () => {
  if (newDomaine.value.name) {
    domaines.value.push({ ...newDomaine.value })
    newDomaine.value = { name: '', description: '' }
    showAddModal.value = false
  }
}

const removeDomaine = (index: number) => {
  if (confirm('Êtes-vous sûr de vouloir supprimer ce domaine ?')) {
    domaines.value.splice(index, 1)
  }
}
</script>
