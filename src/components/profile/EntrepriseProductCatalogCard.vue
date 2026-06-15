<template>
  <div class="animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div class="backdrop-blur-xl bg-white/60 dark:bg-gray-900/60 border border-gray-200/50 dark:border-gray-700/50 rounded-2xl shadow-xl overflow-hidden transition-all duration-300">
      
      <!-- Header -->
      <div class="p-8 border-b border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 class="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
            <ShoppingBag class="w-7 h-7 text-blue-500" />
            Catalogue Produits & Services
          </h3>
          <p class="text-gray-500 dark:text-gray-400 mt-1">Liste des articles proposés par cet établissement.</p>
        </div>
        
        <button 
          @click="showAddModal = true"
          class="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold shadow-lg shadow-blue-500/30 transition-all hover:scale-105 active:scale-95"
        >
          <Plus class="w-5 h-5" />
          <span>Ajouter au Catalogue</span>
        </button>
      </div>

      <!-- Search & Filters -->
      <div class="px-8 py-4 bg-gray-50/50 dark:bg-gray-800/50 border-b border-gray-100 dark:border-gray-800 flex gap-4">
        <div class="relative flex-1 max-w-md">
          <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            v-model="searchQuery"
            type="text" 
            placeholder="Rechercher un produit..."
            class="w-full pl-10 pr-4 py-2 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-sm outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>
      </div>

      <!-- Table Content -->
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-gray-50/50 dark:bg-gray-800/50">
              <th class="px-8 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">Produit / Service</th>
              <th class="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">Catégorie</th>
              <th class="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest">Prix Indicatif</th>
              <th class="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100 dark:divide-gray-800">
            <tr v-for="(product, index) in filteredProducts" :key="index" class="hover:bg-blue-50/30 dark:hover:bg-blue-500/5 transition-colors group">
              <td class="px-8 py-4">
                <div class="flex items-center gap-4">
                  <div class="w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-500">
                    <Package class="w-5 h-5" v-if="product.type === 'produit'" />
                    <Wrench class="w-5 h-5" v-else />
                  </div>
                  <div>
                    <p class="font-bold text-gray-900 dark:text-white">{{ product.name }}</p>
                    <p class="text-xs text-gray-500">{{ product.sku || 'SKU: ' + index }}</p>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4">
                <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400">
                  {{ product.category }}
                </span>
              </td>
              <td class="px-6 py-4">
                <p class="font-bold text-gray-900 dark:text-white">{{ product.price }} {{ product.currency }}</p>
                <p class="text-[10px] text-gray-400">par {{ product.unit }}</p>
              </td>
              <td class="px-6 py-4 text-right">
                <div class="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button class="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-500/10 rounded-lg">
                    <Edit2 class="w-4 h-4" />
                  </button>
                  <button @click="removeProduct(index)" class="p-2 text-gray-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-lg">
                    <Trash2 class="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
            
            <!-- Empty State -->
            <tr v-if="filteredProducts.length === 0">
              <td colspan="4" class="px-8 py-12 text-center text-gray-400">
                <Package class="w-12 h-12 mx-auto mb-4 opacity-20" />
                <p class="text-lg font-medium">Aucun produit trouvé</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Add Modal -->
    <Modal v-if="showAddModal" @close="showAddModal = false">
      <template #body>
        <div class="p-8 w-full max-w-2xl bg-white dark:bg-gray-900 rounded-3xl shadow-2xl relative">
          <button @click="showAddModal = false" class="absolute right-6 top-6 text-gray-400 hover:text-gray-600">
            <X class="w-6 h-6" />
          </button>
          
          <h3 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">Ajouter un Article</h3>
          
          <form @submit.prevent="addProduct" class="space-y-6">
            <div class="grid grid-cols-2 gap-6">
              <div class="space-y-2 col-span-2">
                <label class="text-xs font-bold text-gray-400 uppercase tracking-widest">Désignation</label>
                <input v-model="newProduct.name" type="text" class="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 outline-none" required />
              </div>
              
              <div class="space-y-2">
                <label class="text-xs font-bold text-gray-400 uppercase tracking-widest">Catégorie</label>
                <select v-model="newProduct.category" class="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 outline-none">
                  <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
                </select>
              </div>

              <div class="space-y-2">
                <label class="text-xs font-bold text-gray-400 uppercase tracking-widest">Type d'article</label>
                <div class="flex gap-2">
                  <button 
                    type="button" 
                    @click="newProduct.type = 'produit'"
                    :class="['flex-1 py-3 rounded-xl font-bold transition-all', newProduct.type === 'produit' ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-500']"
                  >Produit</button>
                  <button 
                    type="button" 
                    @click="newProduct.type = 'service'"
                    :class="['flex-1 py-3 rounded-xl font-bold transition-all', newProduct.type === 'service' ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-500']"
                  >Service</button>
                </div>
              </div>

              <div class="space-y-2">
                <label class="text-xs font-bold text-gray-400 uppercase tracking-widest">Prix Unitaire</label>
                <input v-model="newProduct.price" type="number" step="0.01" class="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 outline-none" required />
              </div>

              <div class="space-y-2">
                <label class="text-xs font-bold text-gray-400 uppercase tracking-widest">Unité de mesure</label>
                <input v-model="newProduct.unit" type="text" placeholder="ex: Kg, Sac, Heure..." class="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 outline-none" required />
              </div>
            </div>
            
            <div class="flex gap-4 pt-4">
              <button @click="showAddModal = false" type="button" class="flex-1 py-3 rounded-xl border border-gray-200 dark:border-gray-700 font-bold text-gray-500">Annuler</button>
              <button type="submit" class="flex-1 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-lg shadow-blue-500/25 transition-all">Enregistrer l'Article</button>
            </div>
          </form>
        </div>
      </template>
    </Modal>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { ShoppingBag, Plus, Package, Wrench, Search, Edit2, Trash2, X } from 'lucide-vue-next'
import Modal from './Modal.vue'

const showAddModal = ref(false)
const searchQuery = ref('')
const categories = ['Matériaux de construction', 'Outillage', 'Consultance', 'Maintenance']

const products = ref([
  { name: 'Ciment Portland 42.5', category: 'Matériaux de construction', price: 12.50, currency: '$', unit: 'Sac 50Kg', type: 'produit', sku: 'CP-001' },
  { name: 'Audit de Structure', category: 'Consultance', price: 1500, currency: '$', unit: 'Forfait', type: 'service', sku: 'SRV-AUD' },
  { name: 'Briques de parement', category: 'Matériaux de construction', price: 0.85, currency: '$', unit: 'Unité', type: 'produit', sku: 'BRK-09' }
])

const filteredProducts = computed(() => {
  if (!searchQuery.value) return products.value
  return products.value.filter(p => 
    p.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

const newProduct = ref({
  name: '',
  category: 'Matériaux de construction',
  price: 0,
  currency: '$',
  unit: '',
  type: 'produit'
})

const addProduct = () => {
  products.value.push({ ...newProduct.value, sku: 'SKU-' + Math.random().toString(36).substr(2, 5).toUpperCase() })
  newProduct.value = { name: '', category: 'Matériaux de construction', price: 0, currency: '$', unit: '', type: 'produit' }
  showAddModal.value = false
}

const removeProduct = (index: number) => {
  if (confirm('Supprimer cet article du catalogue ?')) {
    products.value.splice(index, 1)
  }
}
</script>
