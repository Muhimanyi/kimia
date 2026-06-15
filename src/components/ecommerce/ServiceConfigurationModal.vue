<template>
  <Modal @close="$emit('close')">
    <template #body>
      <div class="no-scrollbar relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl bg-white/95 backdrop-blur-3xl p-6 dark:bg-gray-900/95 lg:p-6 shadow-2xl ring-1 ring-gray-200 dark:ring-gray-800">

        <header class="flex justify-between items-start mb-6 shrink-0">
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
              <Settings class="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 class="text-lg font-black uppercase tracking-tighter text-indigo-600 dark:text-white leading-none">
                {{ isEditing ? 'Modifier' : 'Configurer' }} {{ isAsset ? "l'Actif" : 'le Service' }}
              </h2>
              <p class="text-[9px] font-black uppercase text-slate-400 mt-1 tracking-widest">{{ config.type || config.category }} — {{ config.libele || config.name }}</p>
            </div>
          </div>
          <button @click="$emit('close')" class="p-2 text-slate-400 hover:text-red-500 transition-colors">
            <X class="w-6 h-6" />
          </button>
        </header>

        <div class="space-y-5">

          <!-- Mode Vente : Alouage / Produit -->
          <div class="bg-indigo-50 dark:bg-indigo-900/10 rounded-xl p-1.5 flex border border-indigo-100 dark:border-indigo-800/30">
            <button v-for="mode in venteModes" :key="mode.key" @click="config.modeVente = mode.key"
              :class="config.modeVente === mode.key
                ? 'bg-white dark:bg-indigo-600 text-indigo-700 dark:text-white shadow-md'
                : 'text-slate-500 dark:text-slate-400 hover:text-indigo-600'"
              class="flex-1 py-3 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2">
              <component :is="mode.icon" class="w-4 h-4" />
              {{ mode.label }}
            </button>
          </div>

          <!-- Produit Associé (si applicable) -->
          <div v-if="availableProducts?.length" class="bg-amber-50 dark:bg-amber-900/10 p-4 rounded-xl border border-amber-200 dark:border-amber-800">
            <h3 class="font-black text-[10px] uppercase text-amber-600 dark:text-amber-400 mb-3 flex items-center gap-2">
              <Package class="w-3.5 h-3.5" /> Produit Associé
            </h3>
            <div class="flex flex-wrap gap-2">
              <button v-for="prod in availableProducts" :key="prod.id" @click="config.selectedProductId = prod.id"
                :class="config.selectedProductId === prod.id ? 'bg-amber-500 text-white shadow-lg scale-105' : 'bg-white dark:bg-amber-900/30 text-slate-600 dark:text-amber-200 hover:border-amber-300'"
                class="px-4 py-2 rounded-lg text-[9px] font-black uppercase transition-all border flex items-center gap-2">
                <CheckCircle v-if="config.selectedProductId === prod.id" class="w-3 h-3" />
                {{ prod.name }}
              </button>
            </div>
            <div v-if="calculatedPrice > 0" class="mt-3 text-[9px] font-bold text-amber-600 dark:text-amber-400">
              Prix calculé: ${{ calculatedPrice.toLocaleString() }}
            </div>
          </div>

          <!-- Bloc Alouage -->
          <div v-if="config.modeVente === 'alouage'" class="bg-white dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 p-5 space-y-5">
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div class="space-y-1.5">
                <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest">Prestateurs</label>
                <div class="flex items-center gap-2 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-700 px-3 h-10">
                  <Users class="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <input v-model.number="config.agents" type="number" min="1" class="w-full bg-transparent border-none p-0 text-xs font-black outline-none dark:text-white" />
                </div>
              </div>
              <div class="space-y-1.5">
                <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest">Prix Unit. ($)</label>
                <div class="flex items-center gap-2 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-700 px-3 h-10">
                  <DollarSign class="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <input v-model.number="config.priceAjuste" type="number" min="0" step="0.01" class="w-full bg-transparent border-none p-0 text-xs font-black outline-none dark:text-white" />
                </div>
              </div>
              <div class="space-y-1.5">
                <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest">Quantité</label>
                <div class="flex items-center gap-2 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-700 px-3 h-10">
                  <Package class="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <input v-model.number="config.quantity" type="number" min="1" class="w-full bg-transparent border-none p-0 text-xs font-black outline-none dark:text-white" />
                </div>
              </div>
              <div class="space-y-1.5">
                <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest">Unité</label>
                <select v-model="config.unite" class="w-full h-10 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-3 text-[9px] font-black uppercase outline-none dark:text-white appearance-none">
                  <option v-for="opt in uniteOptions" :key="opt" :value="opt">{{ opt }}</option>
                </select>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-1.5">
                <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest">Durée</label>
                <div class="flex items-center gap-2 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-700 px-3 h-10">
                  <Clock class="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <input v-model.number="config.duree" type="number" min="0" step="0.5" class="w-full bg-transparent border-none p-0 text-xs font-black outline-none dark:text-white" />
                </div>
              </div>
              <div class="space-y-1.5">
                <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest">Unité de Durée</label>
                <select v-model="config.dureeUnite" class="w-full h-10 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-3 text-[9px] font-black uppercase outline-none dark:text-white appearance-none">
                  <option v-for="opt in dureeOptions" :key="opt" :value="opt">{{ opt }}</option>
                </select>
              </div>
            </div>

            <div class="bg-indigo-50 dark:bg-indigo-900/10 rounded-lg px-4 py-3 border border-indigo-100 dark:border-indigo-800/30">
              <div class="flex items-center justify-between">
                <span class="text-[8px] font-black uppercase text-slate-400 tracking-widest">Coût estimé</span>
                <span class="text-lg font-black text-indigo-600 dark:text-indigo-400">${{ formatTotalAlouage }}</span>
              </div>
              <p class="text-[7px] text-slate-400 mt-1">
                {{ config.agents || 1 }} prest. × ${{ config.priceAjuste || 0 }} × {{ config.quantity || 1 }} {{ config.unite }}
                <span v-if="config.duree"> × {{ config.duree }} {{ config.dureeUnite }}</span>
              </p>
            </div>
          </div>

          <!-- Bloc Produit (Vente Directe) -->
          <div v-if="config.modeVente === 'produit'" class="bg-white dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 p-5 space-y-5">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div class="space-y-1.5">
                <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest">Prix de Vente ($)</label>
                <div class="flex items-center gap-2 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-700 px-3 h-10">
                  <DollarSign class="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <input v-model.number="config.priceAjuste" type="number" min="0" step="0.01" class="w-full bg-transparent border-none p-0 text-xs font-black outline-none dark:text-white" />
                </div>
              </div>
              <div class="space-y-1.5">
                <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest">Quantité</label>
                <div class="flex items-center gap-2 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-700 px-3 h-10">
                  <Package class="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <input v-model.number="config.quantity" type="number" min="1" class="w-full bg-transparent border-none p-0 text-xs font-black outline-none dark:text-white" />
                </div>
              </div>
              <div class="space-y-1.5">
                <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest">Unité</label>
                <select v-model="config.unite" class="w-full h-10 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-3 text-[9px] font-black uppercase outline-none dark:text-white appearance-none">
                  <option v-for="opt in uniteOptions" :key="opt" :value="opt">{{ opt }}</option>
                </select>
              </div>
            </div>
            <div class="bg-indigo-50 dark:bg-indigo-900/10 rounded-lg px-4 py-3 border border-indigo-100 dark:border-indigo-800/30">
              <div class="flex items-center justify-between">
                <span class="text-[8px] font-black uppercase text-slate-400 tracking-widest">Total Vente</span>
                <span class="text-lg font-black text-indigo-600 dark:text-indigo-400">${{ formatTotalProduit }}</span>
              </div>
              <p class="text-[7px] text-slate-400 mt-1">${{ config.priceAjuste || 0 }} × {{ config.quantity || 1 }} {{ config.unite }}</p>
            </div>
          </div>

          <!-- Facteurs Dynamiques -->
          <div class="bg-white dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700 p-5 space-y-4">
            <div class="flex items-center justify-between">
              <h3 class="text-[9px] font-black uppercase text-slate-500 tracking-widest flex items-center gap-2">
                <Sliders class="w-3.5 h-3.5" /> Facteurs Additionnels
              </h3>
              <button @click="addFactor" class="text-[9px] font-black uppercase text-indigo-600 hover:text-indigo-700 transition-all flex items-center gap-1.5">
                <PlusIcon class="w-3 h-3" /> Ajouter
              </button>
            </div>
            <div v-for="(f, fIdx) in config.facteurs" :key="fIdx" class="flex items-center gap-3">
              <input v-model="f.key" placeholder="Nom du facteur" class="flex-1 h-9 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-3 text-[9px] font-bold uppercase outline-none placeholder:text-slate-300 dark:text-white" />
              <span class="text-slate-300 text-[9px] font-black">:</span>
              <input v-model="f.value" placeholder="Valeur" class="flex-1 h-9 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-3 text-[9px] font-bold outline-none placeholder:text-slate-300 dark:text-white" />
              <button @click="removeFactor(fIdx)" class="p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all">
                <X class="w-3.5 h-3.5" />
              </button>
            </div>
            <p v-if="!config.facteurs.length" class="text-[8px] text-slate-400 italic text-center py-2">Aucun facteur additionnel. Cliquez sur "Ajouter" pour en créer un.</p>
          </div>

          <!-- Bouton Valider -->
          <button @click="saveConfiguration"
            class="w-full h-14 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-black uppercase text-[10px] tracking-widest rounded-xl hover:shadow-lg hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-3">
            <ShoppingCart class="w-4 h-4" />
            {{ isEditing ? 'Mettre à Jour' : 'Ajouter au Panier' }}
          </button>
        </div>
      </div>
    </template>
  </Modal>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import type { PropType } from 'vue';
import { Settings, X, Package, DollarSign, Users, Clock, Sliders, Plus as PlusIcon, ShoppingCart, CheckCircle, Home, Calendar } from 'lucide-vue-next';
import Modal from '@/components/profile/Modal.vue';

const props = defineProps({
  serviceBase: { type: Object as PropType<Record<string, any>>, default: () => ({}) },
  isEditing: Boolean,
  availableProducts: { type: Array as PropType<any[]>, default: () => [] }
});

const emit = defineEmits(['close', 'save']);

const uniteOptions = ['H', 'J', 'MOIS', 'AN', 'M²', 'M³', 'KG', 'FORFAIT', 'UNITÉ'];
const dureeOptions = ['HEURE', 'JOUR', 'SEMAINE', 'MOIS', 'AN', 'SANS'];

const venteModes = [
  { key: 'alouage', label: 'Alouage / Location', icon: Calendar },
  { key: 'produit', label: 'Vente Directe', icon: Home },
];

const isAsset = computed(() => !!(props.serviceBase?.category && !props.serviceBase?.type));

const config = ref<Record<string, any>>(initConfig());

function initConfig() {
  const base = props.serviceBase || {};
  return {
    ...base,
    modeVente: base.modeVente || 'alouage',
    agents: base.agents || 1,
    priceAjuste: base.priceAjuste || base.priceInitial || 0,
    quantity: base.quantity || 1,
    unite: base.unite || 'FORFAIT',
    duree: base.duree || 0,
    dureeUnite: base.dureeUnite || 'SANS',
    facteurs: base.facteurs ? base.facteurs.map((f: Record<string, string>) => ({ ...f })) : [],
    configuration: base.configuration || {},
  };
}

const calculatedPrice = computed(() => {
  if (!config.value.selectedProductId) return 0;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const product = props.availableProducts?.find((p: any) => p.id === config.value.selectedProductId);
  if (!product) return 0;
  const c = product.caracteristiques || {};
  let prixBase = props.serviceBase?.priceInitial || 0;
  const serviceType = props.serviceBase?.type || '';
  if (serviceType === 'Logistique') {
    if (c.fragile) prixBase *= 1.15;
    if (c.valeur > 1000) prixBase *= 1.20;
    if (c.risque === 'eleve') prixBase *= 1.25;
  }
  if (serviceType === 'Douane') {
    prixBase += (c.valeur || 0) * 0.02;
    if (c.risque === 'eleve') prixBase += 200;
  }
  if (serviceType === 'Transit') {
    if (c.fragile) prixBase *= 1.30;
    if (!c.etanche) prixBase *= 1.10;
  }
  if ((props.serviceBase?.libele || '').includes('Assurance')) {
    prixBase = (c.valeur || 0) * 0.015;
  }
  if ((props.serviceBase?.libele || '').includes('Emballage')) {
    if (c.fragile) prixBase = 150;
    else if (c.etanche) prixBase = 50;
    else prixBase = 30;
  }
  return Math.round(prixBase);
});

const formatTotalAlouage = computed(() => {
  const agents = config.value.agents || 1;
  const price = config.value.priceAjuste || 0;
  const qty = config.value.quantity || 1;
  const duree = config.value.duree || 1;
  return Math.round(agents * price * qty * duree).toLocaleString('fr-FR');
});

const formatTotalProduit = computed(() => {
  const price = config.value.priceAjuste || 0;
  const qty = config.value.quantity || 1;
  return Math.round(price * qty).toLocaleString('fr-FR');
});

function addFactor() {
  config.value.facteurs.push({ key: '', value: '' });
}

function removeFactor(idx: number) {
  config.value.facteurs.splice(idx, 1);
}

function saveConfiguration() {
  if (config.value.priceAjuste <= 0 && !config.value.selectedProductId) {
    config.value.priceAjuste = props.serviceBase?.priceInitial || 0;
  }
  emit('save', { ...config.value });
}
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
</style>
