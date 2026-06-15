<template>
    <div class="space-y-6 animate-fade-in">
        <div class="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
            <h2 class="text-lg font-bold text-gray-900 dark:text-white mb-1 flex items-center gap-2">
                <LayoutGrid :size="20" class="text-indigo-500" />
                Configuration du Modèle Économique
            </h2>
            <p class="text-sm text-gray-500 mb-6 font-medium">Sélectionnez le modèle de revenus approprié selon le business model du projet (Point 2.B du CDC).</p>

            <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                <div v-for="model in models" :key="model.id" 
                    @click="selectedModel = model.id"
                    class="cursor-pointer p-5 rounded-xl border-2 transition-all relative group"
                    :class="selectedModel === model.id ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20' : 'border-gray-200 dark:border-gray-700 hover:border-indigo-300'">
                    
                    <div v-if="selectedModel === model.id" class="absolute top-2 right-2 text-indigo-600">
                        <CheckCircle2 :size="18" />
                    </div>

                    <div class="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 shadow-sm" :class="model.color">
                        <component :is="model.icon" :size="24" stroke-width="2.5" />
                    </div>

                    <h3 class="font-black text-xs uppercase tracking-tight text-gray-900 dark:text-white">{{ model.name }}</h3>
                    <p class="text-[10px] leading-relaxed text-gray-500 mt-2 font-medium">{{ model.desc }}</p>
                </div>
            </div>

            <div class="mt-8 p-6 bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-200 dark:border-gray-700 border-dashed">
                <h3 class="font-bold text-sm text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <Settings2 :size="18" class="text-gray-400" />
                    Paramètres spécifiques : <span class="text-indigo-600 dark:text-indigo-400">{{ getSelectedModelName }}</span>
                </h3>
                
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div class="space-y-1">
                        <label class="block text-[10px] font-black text-gray-400 uppercase tracking-widest">Marge Cible (%)</label>
                        <div class="relative">
                            <input type="number" class="w-full p-3 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-600 dark:text-white font-mono" placeholder="20">
                            <Percent :size="14" class="absolute right-3 top-3.5 text-gray-400" />
                        </div>
                    </div>

                    <div v-if="selectedModel === 'abo'" class="space-y-1">
                        <label class="block text-[10px] font-black text-gray-400 uppercase tracking-widest">Cycle de Facturation</label>
                        <select class="w-full p-3 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-600 dark:text-white text-xs font-bold">
                            <option>Mensuel</option>
                            <option>Trimestriel</option>
                            <option>Annuel</option>
                        </select>
                    </div>

                    <div v-if="['licence', 'loc'].includes(selectedModel)" class="space-y-1">
                        <label class="block text-[10px] font-black text-gray-400 uppercase tracking-widest">Durée du contrat</label>
                        <div class="relative">
                            <input type="number" class="w-full p-3 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-600 dark:text-white font-mono" placeholder="12">
                            <Calendar :size="14" class="absolute right-3 top-3.5 text-gray-400" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue';
// Import des icônes Lucide
import { 
    ShoppingCart, 
    RefreshCcw, 
    Percent, 
    Key, 
    Clock, 
    CheckCircle2, 
    LayoutGrid, 
    Settings2,
    Calendar 
} from 'lucide-vue-next';

const selectedModel = ref('vente');

// On remplace les chaînes de caractères par les composants importés
const models = ref([
    { id: 'vente', name: 'Vente Directe', icon: ShoppingCart, color: 'bg-blue-100 text-blue-600', desc: 'Revenu unique par transaction.' },
    { id: 'abo', name: 'Abonnement', icon: RefreshCcw, color: 'bg-purple-100 text-purple-600', desc: 'Revenus récurrents périodiques.' },
    { id: 'comm', name: 'Commission', icon: Percent, color: 'bg-orange-100 text-orange-600', desc: 'Pourcentage sur volume d\'affaires.' },
    { id: 'licence', name: 'Licence', icon: Key, color: 'bg-emerald-100 text-emerald-600', desc: 'Droit d\'utilisation (Logiciel/IP).' },
    { id: 'loc', name: 'Location', icon: Clock, color: 'bg-indigo-100 text-indigo-600', desc: 'Mise à disposition temporaire.' },
]);

const getSelectedModelName = computed(() => models.value.find(m => m.id === selectedModel.value)?.name);
</script>
