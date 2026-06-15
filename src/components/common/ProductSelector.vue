<template>
  <div class="space-y-6 font-inter animate-in fade-in duration-500">
    <!-- Mode Toggle -->
    <div class="flex bg-slate-100 dark:bg-amani-dark-bg p-1.5 rounded-2xl border border-slate-200 dark:border-amani-dark-border shadow-inner">
      <button 
        type="button"
        @click="mode = 'select'"
        :class="mode === 'select' ? 'bg-white dark:bg-amani-dark-surface shadow-xl text-amani-primary dark:text-amani-accent scale-[1.02]' : 'text-slate-400 hover:text-slate-600'"
        class="flex-1 py-3.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-3"
      >
        <List class="w-4 h-4" /> Sélectionner
      </button>
      <button 
        type="button"
        @click="mode = 'create'"
        :class="mode === 'create' ? 'bg-white dark:bg-amani-dark-surface shadow-xl text-amani-primary dark:text-amani-accent scale-[1.02]' : 'text-slate-400 hover:text-slate-600'"
        class="flex-1 py-3.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-3"
      >
        <PackagePlus class="w-4 h-4" /> Nouveau Produit
      </button>
    </div>

    <!-- Selection Mode -->
    <div v-if="mode === 'select'" class="animate-in fade-in slide-in-from-top-2 duration-300 space-y-4">
      <div class="relative group">
        <label class="text-[10px] font-black uppercase text-slate-400 ml-4 mb-2 block group-focus-within:text-amani-primary dark:group-focus-within:text-amani-accent transition-colors">
          Rechercher un Article
        </label>
        <div class="relative">
          <Search class="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 pointer-events-none" />
          <input 
            v-model="searchQuery"
            type="text" 
            placeholder="Nom, SKU ou Catégorie..."
            class="w-full h-14 pl-14 pr-6 bg-slate-50 dark:bg-slate-900 border-2 border-transparent focus:border-amani-primary dark:focus:border-amani-accent focus:bg-white dark:focus:bg-slate-800 rounded-xl text-xs font-black uppercase outline-none transition-all dark:text-white"
          />
        </div>
      </div>

      <div class="relative group">
        <label class="text-[10px] font-black uppercase text-slate-400 ml-4 mb-2 block group-focus-within:text-amani-primary dark:group-focus-within:text-amani-accent transition-colors">
          Choisir dans le catalogue
        </label>
        <div class="relative">
          <select 
            :value="modelValue"
            @change="$emit('update:modelValue', $event.target.value)"
            class="w-full h-16 pl-6 pr-12 bg-slate-50 dark:bg-slate-900 border-2 border-transparent focus:border-amani-primary dark:focus:border-amani-accent focus:bg-white dark:focus:bg-slate-800 rounded-xl text-xs font-black uppercase outline-none transition-all appearance-none cursor-pointer dark:text-white"
          >
            <option value="">{{ filteredProducts.length ? 'Sélectionner l\'article...' : 'Aucun produit trouvé' }}</option>
            <option v-for="p in filteredProducts" :key="p.id" :value="p.id">
              {{ p.name }} ({{ p.sku || p.id }}) - {{ p.price }}$
            </option>
          </select>
          <ChevronDown class="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 pointer-events-none" />
        </div>
      </div>
    </div>

    <!-- Create Mode -->
    <div v-else class="animate-in fade-in slide-in-from-bottom-2 duration-300 space-y-6">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="relative group col-span-2">
          <label class="text-[10px] font-black uppercase text-slate-400 ml-4 mb-2 block">Désignation du Produit</label>
          <div class="relative">
            <Package class="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
            <input 
              v-model="newProduct.name"
              type="text" 
              placeholder="Ex: Panneau Solaire 400W"
              class="w-full h-14 pl-12 pr-6 bg-slate-50 dark:bg-slate-900 border-2 border-transparent focus:border-amani-primary dark:focus:border-amani-accent rounded-xl text-xs font-black uppercase outline-none transition-all dark:text-white"
            />
          </div>
        </div>

        <div class="relative group">
          <label class="text-[10px] font-black uppercase text-slate-400 ml-4 mb-2 block">Code SKU / Réf</label>
          <div class="relative">
            <Barcode class="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
            <input 
              v-model="newProduct.sku"
              type="text" 
              placeholder="Ex: SOL-PAN-400"
              class="w-full h-14 pl-12 pr-6 bg-slate-50 dark:bg-slate-900 border-2 border-transparent focus:border-amani-primary dark:focus:border-amani-accent rounded-xl text-xs font-black uppercase outline-none transition-all dark:text-white"
            />
          </div>
        </div>

        <div class="relative group">
          <label class="text-[10px] font-black uppercase text-slate-400 ml-4 mb-2 block">Catégorie</label>
          <div class="relative">
            <Tag class="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
            <select 
              v-model="newProduct.category"
              class="w-full h-14 pl-12 pr-12 bg-slate-50 dark:bg-slate-900 border-2 border-transparent focus:border-amani-primary dark:focus:border-amani-accent rounded-xl text-xs font-black uppercase outline-none transition-all appearance-none cursor-pointer dark:text-white"
            >
              <option value="Matière Première">Matière Première</option>
              <option value="Produit Fini">Produit Fini</option>
              <option value="Composant">Composant</option>
              <option value="Service">Service</option>
            </select>
            <ChevronDown class="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 pointer-events-none" />
          </div>
        </div>

        <div class="relative group">
          <label class="text-[10px] font-black uppercase text-slate-400 ml-4 mb-2 block">Prix Unitaire ($)</label>
          <div class="relative">
            <DollarSign class="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
            <input 
              v-model.number="newProduct.price"
              type="number" 
              placeholder="0.00"
              class="w-full h-14 pl-12 pr-6 bg-slate-50 dark:bg-slate-900 border-2 border-transparent focus:border-amani-primary dark:focus:border-amani-accent rounded-xl text-xs font-black uppercase outline-none transition-all dark:text-white"
            />
          </div>
        </div>

        <div class="relative group">
          <label class="text-[10px] font-black uppercase text-slate-400 ml-4 mb-2 block">Unité de Mesure</label>
          <div class="relative">
            <Layers class="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
            <input 
              v-model="newProduct.unit"
              type="text" 
              placeholder="Ex: Pièce, Kg, Litre"
              class="w-full h-14 pl-12 pr-6 bg-slate-50 dark:bg-slate-900 border-2 border-transparent focus:border-amani-primary dark:focus:border-amani-accent rounded-xl text-xs font-black uppercase outline-none transition-all dark:text-white"
            />
          </div>
        </div>
      </div>

      <button 
        type="button"
        @click="handleCreate"
        :disabled="!isFormValid"
        class="w-full py-5 bg-amani-primary dark:bg-amani-accent text-white rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] shadow-2xl shadow-amani-primary/20 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-20 flex items-center justify-center gap-4"
      >
        <Check class="w-5 h-5" /> Enregistrer & Sélectionner
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { 
  List, PackagePlus, Search, ChevronDown, 
  Package, Tag, DollarSign, Layers, Barcode, Check 
} from 'lucide-vue-next';

const props = defineProps({
  modelValue: [String, Number],
  products: {
    type: Array,
    default: () => []
  }
});

const emit = defineEmits(['update:modelValue', 'created']);

const mode = ref('select');
const searchQuery = ref('');
const newProduct = ref({
  name: '',
  sku: '',
  category: 'Produit Fini',
  price: 0,
  unit: 'Pièce'
});

const filteredProducts = computed(() => {
  if (!searchQuery.value) return props.products;
  const q = searchQuery.value.toLowerCase();
  return props.products.filter(p => 
    p.name.toLowerCase().includes(q) || 
    (p.sku && p.sku.toLowerCase().includes(q)) ||
    (p.category && p.category.toLowerCase().includes(q))
  );
});

const isFormValid = computed(() => {
  return newProduct.value.name.length > 2 && newProduct.value.price >= 0;
});

const handleCreate = () => {
  if (!isFormValid.value) return;
  
  const id = `PROD-${Math.floor(Math.random() * 9000) + 1000}`;
  const product = {
    id,
    ...newProduct.value
  };
  
  emit('created', product);
  emit('update:modelValue', id);
  
  // Reset and switch back
  newProduct.value = { name: '', sku: '', category: 'Produit Fini', price: 0, unit: 'Pièce' };
  mode.value = 'select';
};
</script>

<style scoped>
.animate-in {
  animation: fadeInScale 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes fadeInScale {
  from {
    opacity: 0;
    transform: scale(0.98) translateY(-10px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

input::-webkit-outer-spin-button,
input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
</style>
