<template>
    <div class="p-8 space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20 font-inter">
        
        <!-- Header -->
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
            <div>
                <h1 class="text-4xl font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none">
                    Dépôts <span class="text-amani-primary">& Magasins</span>
                </h1>
                <p class="text-[11px] text-slate-400 uppercase font-black tracking-[0.4em] mt-3 font-poppins flex items-center gap-3">
                    <span class="w-2 h-2 bg-amani-primary rounded-full animate-pulse shadow-[0_0_8px_#3F5EB5]"></span>
                    Gestion des infrastructures de stockage
                </p>
            </div>
            <div class="flex items-center gap-4">
                <button @click="openModal('create')" 
                    class="px-10 py-5 bg-amani-primary text-white rounded-2xl text-[11px] font-black uppercase tracking-[0.3em] shadow-3xl shadow-amani-primary/20 hover:scale-105 transition-all active:scale-95 flex items-center gap-4 font-poppins">
                    <PlusCircle class="w-5 h-5" /> Nouvel Immobilier
                </button>
            </div>
        </div>

        <!-- Inventory List -->
        <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-3xl border border-white dark:border-slate-800 shadow-3xl overflow-hidden relative">
            <div class="absolute inset-0 bg-gradient-to-br from-amani-primary/[0.02] to-transparent pointer-events-none"></div>
            <div class="p-8 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-950/50 relative z-10">
                <div class="flex items-center gap-4">
                    <div class="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center shadow-lg shadow-slate-900/20">
                        <Warehouse class="w-6 h-6" />
                    </div>
                    <div>
                        <h2 class="text-xl font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins leading-none">Actifs Logistiques</h2>
                        <p class="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-2 font-poppins">{{ immobliers.length }} sites opérationnels répertoriés</p>
                    </div>
                </div>
            </div>

            <div class="overflow-x-auto custom-scrollbar relative z-10">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="text-slate-400 text-[10px] font-black uppercase tracking-widest bg-slate-50/20 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-800 font-poppins">
                            <th class="p-8">Code & Identité</th>
                            <th class="p-8 text-center">Type de Structure</th>
                            <th class="p-8 text-right">Volume d'Articles</th>
                            <th class="p-8 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
                        <tr v-for="immo in immobliers" :key="immo.code" class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all duration-300">
                            <td class="p-8">
                                <div class="flex items-center gap-6">
                                    <div class="w-14 h-14 bg-white dark:bg-slate-800 rounded-2xl flex items-center justify-center shadow-xl border border-slate-100 dark:border-slate-700 group-hover:scale-110 transition-transform">
                                        <MapPin class="w-7 h-7 text-amani-primary group-hover:text-amani-accent transition-colors" />
                                    </div>
                                    <div>
                                        <p class="text-lg font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none group-hover:text-amani-primary transition-colors">{{ immo.name }}</p>
                                        <p class="text-[10px] text-amani-primary/60 font-black uppercase tracking-widest mt-2">{{ immo.code }}</p>
                                    </div>
                                </div>
                            </td>
                            <td class="p-8 text-center">
                                <span :class="getTypeClass(immo.type)" class="px-5 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest font-poppins border shadow-sm">
                                    {{ immo.type }}
                                </span>
                            </td>
                            <td class="p-8 text-right">
                                <div class="inline-flex flex-col items-end px-6 py-3 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700">
                                    <span class="text-xl font-black font-poppins text-slate-700 dark:text-white leading-none tracking-tighter">{{ immo.article_count.toLocaleString() }}</span>
                                    <span class="text-[8px] font-black uppercase opacity-40 mt-1">Références</span>
                                </div>
                            </td>
                            <td class="p-8 text-right">
                                <div class="flex items-center justify-end gap-3">
                                    <button @click="openModal('edit', immo)" class="w-11 h-11 bg-white dark:bg-slate-800 text-slate-400 hover:text-amani-primary hover:bg-amani-primary/5 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm transition-all flex items-center justify-center group/btn">
                                        <Edit3 class="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
                                    </button>
                                    <button @click="viewProducts(immo)" class="w-11 h-11 bg-white dark:bg-slate-800 text-slate-400 hover:text-emerald-500 hover:bg-emerald-500/5 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm transition-all flex items-center justify-center group/btn">
                                        <Boxes class="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- CRUD Modal -->
        <Modal v-if="showModal" @close="closeModal">
            <template #body>
                <div class="relative w-full max-w-3xl bg-white dark:bg-slate-900 rounded-3xl shadow-4xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-500 font-inter">
                    <header class="p-8 bg-slate-950 text-white flex justify-between items-center shrink-0">
                        <div class="flex items-center gap-6">
                            <div class="w-14 h-14 bg-amani-primary rounded-2xl flex items-center justify-center shadow-3xl shadow-amani-primary/20">
                                <Warehouse class="w-8 h-8" />
                            </div>
                            <div>
                                <h3 class="text-2xl font-black uppercase tracking-tighter font-poppins leading-none">{{ modalMode === 'create' ? 'Nouvel' : 'Editer' }} <span class="text-amani-primary">Immobilier</span></h3>
                                <p class="text-[10px] text-white/40 font-black uppercase tracking-widest mt-2 font-poppins">{{ modalMode === 'edit' ? 'Code : ' + form.code : 'Configuration d\'une structure de stockage' }}</p>
                            </div>
                        </div>
                        <button @click="closeModal" class="p-4 hover:bg-white/10 rounded-2xl transition-all">
                            <X class="w-8 h-8" />
                        </button>
                    </header>

                    <div class="p-10 space-y-10">
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div class="space-y-4">
                                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Code Unique (ID)</label>
                                <input type="text" v-model="form.code" :disabled="modalMode === 'edit'" placeholder="Ex: DEP-CENTER"
                                    class="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-xs font-black uppercase tracking-widest outline-none transition-all shadow-inner dark:text-white disabled:opacity-50" />
                            </div>
                            <div class="space-y-4">
                                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Type de Structure</label>
                                <select v-model="form.type"
                                    class="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-xs font-black uppercase tracking-widest outline-none transition-all shadow-inner dark:text-white appearance-none cursor-pointer">
                                    <option value="Principal">Dépôt Principal</option>
                                    <option value="Production">Stock Production (WIP)</option>
                                    <option value="Transit">Zone de Transit / Quarantaine</option>
                                    <option value="Magasin">Magasin Vente Détail</option>
                                </select>
                            </div>
                        </div>

                        <div class="space-y-4">
                            <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Désignation du Site</label>
                            <input type="text" v-model="form.name" placeholder="Ex: Dépôt Central de Kinshasa"
                                class="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-sm font-black uppercase tracking-tighter outline-none transition-all shadow-inner dark:text-white" />
                        </div>
                    </div>

                    <footer class="p-8 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-6 shrink-0">
                        <button @click="closeModal" class="px-10 py-5 bg-white dark:bg-slate-800 text-slate-400 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:text-rose-500 transition-all font-poppins">Annuler</button>
                        <button @click="saveImmobilier" :disabled="!isFormValid" 
                            class="px-14 py-5 bg-amani-primary text-white rounded-2xl text-[11px] font-black uppercase tracking-[0.4em] shadow-3xl shadow-amani-primary/40 hover:scale-105 active:scale-95 transition-all font-poppins flex items-center gap-4">
                            <Save class="w-6 h-6" /> {{ modalMode === 'create' ? 'Certifier & Créer' : 'Sauvegarder les modifications' }}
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
import { PlusCircle, Warehouse, MapPin, Edit3, Boxes, Save, X } from 'lucide-vue-next';

// --- Data ---
const immobliers = ref([
    { code: 'DEP-PRIN', name: 'Dépôt Central Principal', type: 'Principal', article_count: 520 },
    { code: 'STOCK-PROD', name: 'Stock Ligne d\'Assemblage A', type: 'Production', article_count: 15 },
    { code: 'MAG-VENTE', name: 'Magasin de Vente Détaillée', type: 'Magasin', article_count: 85 },
    { code: 'TRANSIT', name: 'Zone de Quarantaine / Transit', type: 'Transit', article_count: 5 },
]);

// --- Modal State ---
const showModal = ref(false);
const modalMode = ref('create'); 
const defaultForm = { code: '', name: '', type: 'Principal', article_count: 0 };
const form = ref({...defaultForm});

const isFormValid = computed(() => form.value.code && form.value.name && form.value.type);

function getTypeClass(type) {
    switch (type) {
        case 'Principal': return 'bg-amani-primary/10 text-amani-primary border-amani-primary/20';
        case 'Production': return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
        case 'Transit': return 'bg-amani-accent/10 text-amani-accent border-amani-accent/20';
        case 'Magasin': return 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20';
        default: return 'bg-slate-100 text-slate-400 border-slate-200';
    }
}

function openModal(mode, item = null) {
    modalMode.value = mode;
    form.value = mode === 'create' ? {...defaultForm} : JSON.parse(JSON.stringify(item));
    showModal.value = true;
}

function closeModal() { showModal.value = false; }

function saveImmobilier() {
    if (!isFormValid.value) return;
    if (modalMode.value === 'create') {
        if (immobliers.value.some(immo => immo.code === form.value.code)) { alert(`Code ${form.value.code} déjà utilisé.`); return; }
        immobliers.value.push({...form.value});
    } else {
        const index = immobliers.value.findIndex(immo => immo.code === form.value.code);
        if (index !== -1) immobliers.value[index] = {...form.value};
    }
    closeModal();
}

function viewProducts(immobilier) { alert(`Inventaire détaillé du site ${immobilier.code} : ${immobilier.article_count} références actives.`); }
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(63, 94, 181, 0.1); border-radius: 10px; }
.shadow-3xl { shadow: 0 35px 60px -15px rgba(0, 0, 0, 0.3); }
.shadow-4xl { shadow: 0 50px 100px -20px rgba(0, 0, 0, 0.4); }
</style>
