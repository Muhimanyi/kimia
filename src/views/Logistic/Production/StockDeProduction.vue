<template>
    <div class="p-8 space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
        
        <!-- Header -->
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
            <div>
                <h1 class="text-4xl font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none">
                    Stocks <span class="text-amani-primary">& Inventaire</span>
                </h1>
                <p class="text-[11px] text-slate-400 uppercase font-black tracking-[0.4em] mt-3 font-poppins flex items-center gap-3">
                    <span class="w-2 h-2 bg-amani-primary rounded-full animate-pulse shadow-[0_0_8px_#3F5EB5]"></span>
                    Gestion des matières & Produits industriels
                </p>
            </div>
            <div class="flex items-center gap-4">
                <button @click="openModal('create')" 
                    class="px-10 py-5 bg-amani-primary text-white rounded-2xl text-[11px] font-black uppercase tracking-[0.3em] shadow-3xl shadow-amani-primary/20 hover:scale-105 transition-all active:scale-95 flex items-center gap-4 font-poppins">
                    <PlusCircle class="w-5 h-5" /> Référencer un article
                </button>
            </div>
        </div>

        <!-- KPI Cards -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-8 rounded-2xl border border-white dark:border-slate-800 shadow-2xl relative overflow-hidden group">
                <div class="absolute -right-6 -bottom-6 opacity-5 group-hover:scale-125 transition-transform duration-700">
                    <Box class="w-32 h-32" />
                </div>
                <div class="relative z-10">
                    <p class="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-4 font-poppins">Total Références</p>
                    <div class="flex items-end gap-3">
                        <h3 class="text-5xl font-black font-poppins tracking-tighter text-slate-900 dark:text-white leading-none">{{ totalStockItems }}</h3>
                        <span class="text-xs font-black text-slate-400 uppercase mb-1.5">Articles</span>
                    </div>
                </div>
            </div>

            <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-8 rounded-2xl border border-white dark:border-slate-800 shadow-2xl relative overflow-hidden group">
                <div class="absolute -right-6 -bottom-6 opacity-5 group-hover:scale-125 transition-transform duration-700 text-emerald-500">
                    <Coins class="w-32 h-32" />
                </div>
                <div class="relative z-10">
                    <p class="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-4 font-poppins">Valeur Inventoriée</p>
                    <div class="flex items-end gap-3">
                        <h3 class="text-5xl font-black font-poppins tracking-tighter text-emerald-500 leading-none">{{ totalStockValue.toLocaleString() }}</h3>
                        <span class="text-xl font-black text-emerald-500/50 mb-1.5 font-poppins">$</span>
                    </div>
                </div>
            </div>

            <div class="bg-rose-500/5 p-8 rounded-2xl border border-rose-500/10 shadow-xl relative overflow-hidden group">
                <div class="absolute -right-6 -bottom-6 opacity-10 group-hover:rotate-12 transition-transform duration-700 text-rose-500">
                    <AlertTriangle class="w-32 h-32" />
                </div>
                <div class="relative z-10">
                    <p class="text-[10px] text-rose-500 font-black uppercase tracking-widest mb-4 font-poppins">Ruptures & Alertes</p>
                    <div class="flex items-end gap-3">
                        <h3 class="text-5xl font-black font-poppins tracking-tighter text-rose-600 leading-none">{{ lowStockItems }}</h3>
                        <span class="text-xs font-black text-rose-400 uppercase mb-1.5">Points de commande</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- Inventory Sections -->
        <div class="space-y-10">
            <!-- Raw Materials -->
            <div class="space-y-6">
                <div class="flex items-center gap-4 ml-2">
                    <div class="w-10 h-10 bg-amani-primary text-white rounded-xl flex items-center justify-center shadow-lg shadow-amani-primary/20">
                        <Warehouse class="w-6 h-6" />
                    </div>
                    <h2 class="text-xl font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins">Matières Premières & Composants</h2>
                </div>

                <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-white dark:border-slate-800 shadow-3xl overflow-hidden relative">
                    <div class="overflow-x-auto custom-scrollbar">
                        <table class="w-full text-left border-collapse">
                            <thead>
                                <tr class="text-slate-400 text-[10px] font-black uppercase tracking-widest bg-slate-50/50 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-800 font-poppins">
                                    <th class="p-8">Référence / Désignation</th>
                                    <th class="p-8 text-right">Quantité Disponible</th>
                                    <th class="p-8 text-center">Indice Stock</th>
                                    <th class="p-8 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-slate-50 dark:divide-slate-800">
                                <tr v-for="item in rawMaterials" :key="item.ref" class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all duration-300">
                                    <td class="p-8">
                                        <div class="flex items-center gap-6">
                                            <div class="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center border border-slate-100 dark:border-slate-700 group-hover:scale-110 transition-transform shadow-inner">
                                                <Database class="w-6 h-6 text-amani-primary" />
                                            </div>
                                            <div>
                                                <p class="text-base font-black text-slate-800 dark:text-white font-poppins tracking-tighter leading-none">{{ item.description }}</p>
                                                <p class="text-[9px] text-slate-400 font-black uppercase tracking-widest mt-2">{{ item.ref }}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td class="p-8 text-right">
                                        <div class="inline-flex flex-col items-end">
                                            <span class="text-xl font-black font-poppins text-slate-800 dark:text-white leading-none tracking-tighter">{{ item.quantity_on_hand.toLocaleString() }}</span>
                                            <span class="text-[9px] font-black text-slate-400 uppercase mt-1">{{ item.unit }}</span>
                                        </div>
                                    </td>
                                    <td class="p-8 text-center">
                                        <span :class="getStockStatusClass(item)" class="px-5 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest font-poppins border shadow-sm">
                                            {{ getStockStatusLabel(item) }}
                                        </span>
                                    </td>
                                    <td class="p-8 text-right">
                                        <div class="flex items-center justify-end gap-2">
                                            <button @click="openModal('edit', item)" class="w-10 h-10 text-slate-300 hover:text-amani-primary hover:bg-amani-primary/5 rounded-xl transition-all flex items-center justify-center">
                                                <Edit3 class="w-5 h-5" />
                                            </button>
                                            <button @click="deleteItem(item)" class="w-10 h-10 text-slate-300 hover:text-rose-500 hover:bg-rose-500/5 rounded-xl transition-all flex items-center justify-center">
                                                <Trash2 class="w-5 h-5" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <!-- Finished Goods -->
            <div class="space-y-6">
                <div class="flex items-center gap-4 ml-2">
                    <div class="w-10 h-10 bg-emerald-500 text-white rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
                        <Boxes class="w-6 h-6" />
                    </div>
                    <h2 class="text-xl font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins">Produits Finis & WIP</h2>
                </div>

                <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-white dark:border-slate-800 shadow-3xl overflow-hidden relative">
                    <div class="overflow-x-auto custom-scrollbar">
                        <table class="w-full text-left border-collapse">
                            <thead>
                                <tr class="text-slate-400 text-[10px] font-black uppercase tracking-widest bg-slate-50/50 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-800 font-poppins">
                                    <th class="p-8">Produit Fini / Semi-Fini</th>
                                    <th class="p-8 text-right">Stock Disponible</th>
                                    <th class="p-8 text-center">Status Flux</th>
                                    <th class="p-8 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-slate-50 dark:divide-slate-800">
                                <tr v-for="item in finishedGoods" :key="item.ref" class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all duration-300">
                                    <td class="p-8">
                                        <div class="flex items-center gap-6">
                                            <div class="w-12 h-12 bg-emerald-50 dark:bg-slate-800 rounded-xl flex items-center justify-center border border-emerald-100 dark:border-slate-700 group-hover:scale-110 transition-transform shadow-inner">
                                                <Zap class="w-6 h-6 text-emerald-500" />
                                            </div>
                                            <div>
                                                <p class="text-base font-black text-slate-800 dark:text-white font-poppins tracking-tighter leading-none">{{ item.description }}</p>
                                                <p class="text-[9px] text-slate-400 font-black uppercase tracking-widest mt-2">{{ item.ref }}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td class="p-8 text-right">
                                        <div class="inline-flex flex-col items-end">
                                            <span class="text-xl font-black font-poppins text-slate-800 dark:text-white leading-none tracking-tighter">{{ item.quantity_on_hand.toLocaleString() }}</span>
                                            <span class="text-[9px] font-black text-slate-400 uppercase mt-1">{{ item.unit }}</span>
                                        </div>
                                    </td>
                                    <td class="p-8 text-center">
                                        <span :class="getStockStatusClass(item)" class="px-5 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest font-poppins border shadow-sm">
                                            {{ getStockStatusLabel(item) }}
                                        </span>
                                    </td>
                                    <td class="p-8 text-right">
                                        <div class="flex items-center justify-end gap-2">
                                            <button @click="openModal('edit', item)" class="w-10 h-10 text-slate-300 hover:text-amani-primary hover:bg-amani-primary/5 rounded-xl transition-all flex items-center justify-center">
                                                <Edit3 class="w-5 h-5" />
                                            </button>
                                            <button @click="deleteItem(item)" class="w-10 h-10 text-slate-300 hover:text-rose-500 hover:bg-rose-500/5 rounded-xl transition-all flex items-center justify-center">
                                                <Trash2 class="w-5 h-5" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>

        <!-- Inventory Modal -->
        <Modal v-if="showModal" @close="closeModal">
            <template #body>
                <div class="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-3xl shadow-4xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-500 font-inter">
                    <header class="p-8 bg-slate-950 text-white flex justify-between items-center shrink-0">
                        <div class="flex items-center gap-6">
                            <div class="w-14 h-14 bg-amani-primary rounded-2xl flex items-center justify-center shadow-3xl shadow-amani-primary/20">
                                <Database class="w-8 h-8" />
                            </div>
                            <div>
                                <h3 class="text-2xl font-black uppercase tracking-tighter font-poppins leading-none">{{ modalMode === 'create' ? 'Nouvel' : 'Editer' }} <span class="text-amani-primary">Article</span></h3>
                                <p class="text-[10px] text-white/40 font-black uppercase tracking-widest mt-2 font-poppins">{{ modalMode === 'edit' ? 'Référence : ' + form.ref : 'Création d\'une fiche d\'inventaire' }}</p>
                            </div>
                        </div>
                        <button @click="closeModal" class="p-4 hover:bg-white/10 rounded-2xl transition-all">
                            <X class="w-8 h-8" />
                        </button>
                    </header>

                    <div class="p-10 space-y-10">
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div class="space-y-4">
                                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Référence Unique</label>
                                <input type="text" v-model="form.ref" :disabled="modalMode === 'edit'" class="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-xs font-black uppercase tracking-widest outline-none transition-all shadow-inner dark:text-white disabled:opacity-50" />
                            </div>
                            <div class="space-y-4">
                                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Type de Flux</label>
                                <select v-model="form.type" class="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-xs font-black uppercase tracking-widest outline-none transition-all shadow-inner dark:text-white appearance-none cursor-pointer">
                                    <option value="Raw">Matière Première / Composant</option>
                                    <option value="Finished">Produit Fini (Vente)</option>
                                    <option value="WIP">Produit Semi-Fini (Atelier)</option>
                                </select>
                            </div>
                        </div>

                        <div class="space-y-4">
                            <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Désignation Complète</label>
                            <input type="text" v-model="form.description" placeholder="Ex: Acier Inox 304 - 2mm" class="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-sm font-black uppercase tracking-tighter outline-none transition-all shadow-inner dark:text-white" />
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div class="space-y-4">
                                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Quantité en Stock Actuelle</label>
                                <div class="relative group">
                                    <Hash class="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-amani-primary opacity-50 group-focus-within:opacity-100 transition-opacity" />
                                    <input type="number" v-model.number="form.quantity_on_hand" class="w-full pl-16 pr-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-2xl font-black font-poppins outline-none transition-all shadow-inner text-amani-primary" />
                                </div>
                            </div>
                            <div class="space-y-4">
                                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Seuil d'Alerte (Min.)</label>
                                <div class="relative group">
                                    <AlertTriangle class="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-rose-500 opacity-50 group-focus-within:opacity-100 transition-opacity" />
                                    <input type="number" v-model.number="form.min_stock" class="w-full pl-16 pr-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-rose-500 rounded-2xl text-2xl font-black font-poppins outline-none transition-all shadow-inner text-rose-500" />
                                </div>
                            </div>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div class="space-y-4">
                                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Unité de Mesure</label>
                                <input type="text" v-model="form.unit" placeholder="Kg, Pce, m..." class="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-xs font-black uppercase tracking-widest outline-none transition-all shadow-inner dark:text-white" />
                            </div>
                            <div class="space-y-4">
                                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Coût Unitaire ($)</label>
                                <div class="relative group">
                                    <Coins class="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-emerald-500 opacity-50 group-focus-within:opacity-100 transition-opacity" />
                                    <input type="number" v-model.number="form.cost" step="0.01" class="w-full pl-16 pr-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-emerald-500 rounded-2xl text-2xl font-black font-poppins outline-none transition-all shadow-inner text-emerald-600" />
                                </div>
                            </div>
                        </div>
                    </div>

                    <footer class="p-8 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-6 shrink-0">
                        <button @click="closeModal" class="px-10 py-5 bg-white dark:bg-slate-800 text-slate-400 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:text-rose-500 transition-all font-poppins">Annuler</button>
                        <button @click="saveItem" :disabled="!isFormValid" class="px-14 py-5 bg-amani-primary text-white rounded-2xl text-[11px] font-black uppercase tracking-[0.4em] shadow-3xl shadow-amani-primary/40 hover:scale-105 active:scale-95 transition-all font-poppins flex items-center gap-4">
                            <Save class="w-6 h-6" /> {{ modalMode === 'create' ? 'Certifier & Créer' : 'Enregistrer les modifications' }}
                        </button>
                    </footer>
                </div>
            </template>
        </Modal>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import Modal from '@/components/profile/Modal.vue';
import { 
    PlusCircle, Warehouse, Boxes, Save, Database, Coins, 
    AlertTriangle, Box, Edit3, Trash2, X, Hash, Zap 
} from 'lucide-vue-next';

const inventoryData = ref([
    { ref: 'MAT-001', description: 'Matière X (Acier)', type: 'Raw', unit: 'Kg', quantity_on_hand: 500, min_stock: 100, cost: 2.50 },
    { ref: 'COMP-62', description: 'Vis M8', type: 'Raw', unit: 'Pce', quantity_on_hand: 1200, min_stock: 500, cost: 0.15 },
    { ref: 'PLAS-G', description: 'Granulés Plastiques', type: 'Raw', unit: 'Kg', quantity_on_hand: 50, min_stock: 75, cost: 1.80 },
    { ref: 'ETIQ-05', description: 'Étiquette', type: 'Raw', unit: 'Pce', quantity_on_hand: 3000, min_stock: 2000, cost: 0.05 },
    { ref: 'P-FIN-Z', description: 'Produit Fini Z Deluxe', type: 'Finished', unit: 'Pièce', quantity_on_hand: 150, min_stock: 50, cost: 55.00 },
    { ref: 'P-FIN-A', description: 'Produit Fini A Standard', type: 'Finished', unit: 'Pièce', quantity_on_hand: 25, min_stock: 100, cost: 35.00 },
    { ref: 'WIP-2-Z', description: 'Semi-fini Châssis Assemblé', type: 'WIP', unit: 'Pièce', quantity_on_hand: 120, min_stock: 10, cost: 30.00 },
]);

const showModal = ref(false);
const modalMode = ref('create');
const defaultForm = { ref: '', description: '', type: 'Raw', unit: 'Pce', quantity_on_hand: 0, min_stock: 0, cost: 0.00 };
const form = ref({ ...defaultForm });

const rawMaterials = computed(() => inventoryData.value.filter(item => item.type === 'Raw'));
const finishedGoods = computed(() => inventoryData.value.filter(item => item.type === 'Finished' || item.type === 'WIP'));
const lowStockItems = computed(() => inventoryData.value.filter(item => item.quantity_on_hand < item.min_stock).length);
const totalStockItems = computed(() => inventoryData.value.length);
const totalStockValue = computed(() => inventoryData.value.reduce((total, item) => total + (item.quantity_on_hand * item.cost), 0));
const isFormValid = computed(() => form.value.ref && form.value.description && form.value.unit && form.value.quantity_on_hand >= 0 && form.value.cost >= 0);

function openModal(mode, item = null) {
    modalMode.value = mode;
    form.value = mode === 'create' ? { ...defaultForm } : JSON.parse(JSON.stringify(item));
    showModal.value = true;
}

function closeModal() { showModal.value = false; }

function saveItem() {
    if (modalMode.value === 'create') {
        if (inventoryData.value.some(item => item.ref === form.value.ref)) { alert(`Référence ${form.value.ref} déjà existante.`); return; }
        inventoryData.value.push({ ...form.value });
    } else {
        const idx = inventoryData.value.findIndex(item => item.ref === form.value.ref);
        if (idx !== -1) inventoryData.value[idx] = { ...form.value };
    }
    closeModal();
}

function deleteItem(item) { if (confirm(`Supprimer l'article ${item.ref} ?`)) inventoryData.value = inventoryData.value.filter(i => i.ref !== item.ref); }

function getStockStatusLabel(item) {
    if (item.quantity_on_hand === 0) return 'Rupture';
    if (item.quantity_on_hand < item.min_stock) return 'Alerte Min.';
    if (item.quantity_on_hand < item.min_stock * 1.5) return 'Niveau Bas';
    return 'Optimal';
}

function getStockStatusClass(item) {
    const s = getStockStatusLabel(item);
    if (s === 'Rupture' || s === 'Alerte Min.') return 'bg-rose-500/10 text-rose-500 border-rose-500/20';
    if (s === 'Niveau Bas') return 'bg-amani-accent/10 text-amani-accent border-amani-accent/20';
    return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
}
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(63, 94, 181, 0.1); border-radius: 10px; }
.shadow-3xl { shadow: 0 35px 60px -15px rgba(0, 0, 0, 0.3); }
.shadow-4xl { shadow: 0 50px 100px -20px rgba(0, 0, 0, 0.4); }
</style>
