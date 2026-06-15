<template>
  <div class="space-y-4">
    <!-- Header with Toggle -->
    <div class="flex items-center justify-between bg-slate-50 dark:bg-slate-900/50 p-2 rounded-xl border border-slate-100 dark:border-slate-800">
      <div class="flex gap-1 w-full">
        <button 
          @click="mode = 'select'"
          :class="[
            'flex-1 py-3 px-4 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2',
            mode === 'select' 
              ? 'bg-white dark:bg-slate-800 shadow-lg text-amani-primary dark:text-amani-accent scale-100' 
              : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
          ]"
        >
          <Search class="w-3.5 h-3.5" />
          Sélectionner
        </button>
        <button 
          @click="mode = 'create'"
          :class="[
            'flex-1 py-3 px-4 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2',
            mode === 'create' 
              ? 'bg-white dark:bg-slate-800 shadow-lg text-amani-primary dark:text-amani-accent scale-100' 
              : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
          ]"
        >
          <PlusCircle class="w-3.5 h-3.5" />
          Nouveau Client
        </button>
      </div>
    </div>

    <!-- Selection Mode -->
    <div v-if="mode === 'select'" class="animate-in fade-in slide-in-from-top-2 duration-300 space-y-4">
      <div class="relative group">
        <label class="text-[10px] font-black uppercase text-slate-400 ml-4 mb-2 block group-focus-within:text-amani-primary dark:group-focus-within:text-amani-accent transition-colors">
          Rechercher un Client
        </label>
        <div class="relative">
          <Search class="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 pointer-events-none" />
          <input 
            v-model="searchQuery"
            type="text" 
            placeholder="Nom ou Ville..."
            class="w-full h-14 pl-14 pr-6 bg-slate-50 dark:bg-slate-900 border-2 border-transparent focus:border-amani-primary dark:focus:border-amani-accent focus:bg-white dark:focus:bg-slate-800 rounded-xl text-xs font-black uppercase outline-none transition-all dark:text-white"
          />
        </div>
      </div>

      <div>
        <label class="text-[10px] font-black uppercase text-slate-400 ml-4 mb-3 block">
          Sélectionner dans la liste
        </label>
        <div class="max-h-56 overflow-y-auto custom-scrollbar space-y-1.5">
          <div v-if="filteredClients.length === 0" class="text-center py-8 opacity-30">
            <UserCircle class="w-8 h-8 mx-auto mb-2" />
            <p class="text-[9px] font-black uppercase tracking-widest">Aucun résultat</p>
          </div>
          <button
            v-for="c in filteredClients"
            :key="c.id"
            @click="$emit('update:modelValue', c.id)"
            :class="[
              'w-full text-left p-4 rounded-xl text-xs font-black uppercase transition-all border-2 flex items-center gap-4',
              modelValue == c.id
                ? 'bg-amani-primary/10 dark:bg-amani-accent/10 border-amani-primary dark:border-amani-accent text-amani-primary dark:text-amani-accent'
                : 'bg-slate-50 dark:bg-slate-900 border-transparent hover:border-slate-200 dark:hover:border-slate-700 text-slate-700 dark:text-slate-300'
            ]"
          >
            <div :class="[
              'w-10 h-10 rounded-xl flex items-center justify-center shrink-0',
              modelValue == c.id
                ? 'bg-amani-primary dark:bg-amani-accent text-white'
                : 'bg-slate-200 dark:bg-slate-800 text-slate-400'
            ]">
              <UserCircle class="w-5 h-5" />
            </div>
            <span class="flex-1 truncate">{{ c.name }}</span>
            <span class="text-[9px] text-slate-400 font-bold tracking-normal normal-case shrink-0">{{ c.city || 'N/A' }}</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Creation Mode -->
    <div v-else class="animate-in fade-in slide-in-from-top-2 duration-300 bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-100 dark:border-slate-800 shadow-xl space-y-6">
      <div class="grid grid-cols-1 gap-6">
        <div class="group">
          <label class="text-[10px] font-black uppercase text-slate-400 ml-4 mb-2 block group-focus-within:text-amani-primary dark:group-focus-within:text-amani-accent transition-colors">
            Nom de la Société / Client
          </label>
          <input 
            v-model="newClient.name"
            type="text" 
            placeholder="Ex: Katanga Mining Sarl"
            class="w-full h-14 px-6 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary dark:focus:border-amani-accent focus:bg-white dark:focus:bg-slate-700 rounded-xl text-xs font-black uppercase outline-none transition-all dark:text-white"
          />
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div class="group">
            <label class="text-[10px] font-black uppercase text-slate-400 ml-4 mb-2 block group-focus-within:text-amani-primary dark:group-focus-within:text-amani-accent transition-colors">
              Ville / Siège
            </label>
            <input 
              v-model="newClient.city"
              type="text" 
              placeholder="Ex: Lubumbashi"
              class="w-full h-14 px-6 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary dark:focus:border-amani-accent focus:bg-white dark:focus:bg-slate-700 rounded-xl text-xs font-black uppercase outline-none transition-all dark:text-white"
            />
          </div>
          <div class="group">
            <label class="text-[10px] font-black uppercase text-slate-400 ml-4 mb-2 block group-focus-within:text-amani-primary dark:group-focus-within:text-amani-accent transition-colors">
              Type
            </label>
            <select 
              v-model="newClient.type"
              class="w-full h-14 px-6 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary dark:focus:border-amani-accent focus:bg-white dark:focus:bg-slate-700 rounded-xl text-xs font-black uppercase outline-none transition-all dark:text-white"
            >
              <option value="Entreprise">Entreprise</option>
              <option value="Particulier">Particulier</option>
              <option value="PME">PME</option>
              <option value="ONG">ONG</option>
            </select>
          </div>
        </div>

        <div class="group">
          <label class="text-[10px] font-black uppercase text-slate-400 ml-4 mb-2 block group-focus-within:text-amani-primary dark:group-focus-within:text-amani-accent transition-colors">
            Téléphone / Contact
          </label>
          <input 
            v-model="newClient.phone"
            type="text" 
            placeholder="Ex: +243 81 000 0000"
            class="w-full h-14 px-6 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary dark:focus:border-amani-accent focus:bg-white dark:focus:bg-slate-700 rounded-xl text-xs font-black uppercase outline-none transition-all dark:text-white"
          />
        </div>
      </div>

      <button 
        @click="handleCreate"
        :disabled="!isFormValid"
        class="w-full py-5 bg-amani-primary dark:bg-amani-accent text-white rounded-xl text-[10px] font-black uppercase tracking-[0.2em] hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-amani-primary/20 disabled:opacity-30 flex items-center justify-center gap-3"
      >
        <Save class="w-4 h-4" /> Enregistrer le Client
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { Search, PlusCircle, Save, UserCircle } from 'lucide-vue-next';

const props = defineProps({
  clients: {
    type: Array,
    default: () => []
  },
  modelValue: {
    type: String,
    default: ''
  }
});

const emit = defineEmits(['update:modelValue', 'created']);

const mode = ref('select');
const searchQuery = ref('');
const newClient = ref({
  name: '',
  city: '',
  type: 'Entreprise',
  phone: ''
});

const filteredClients = computed(() => {
  if (!searchQuery.value) return props.clients;
  const q = searchQuery.value.toLowerCase();
  return props.clients.filter(c => 
    c.name.toLowerCase().includes(q) || 
    (c.city && c.city.toLowerCase().includes(q))
  );
});

const isFormValid = computed(() => {
  return newClient.value.name.length > 2 && newClient.value.city.length > 1;
});

const handleCreate = () => {
  if (!isFormValid.value) return;
  
  const id = `CLI-${Math.floor(Math.random() * 9000) + 1000}`;
  const client = {
    id,
    ...newClient.value
  };
  
  emit('created', client);
  emit('update:modelValue', id);
  
  // Reset and switch back
  newClient.value = { name: '', city: '', type: 'Entreprise', phone: '' };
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
</style>
