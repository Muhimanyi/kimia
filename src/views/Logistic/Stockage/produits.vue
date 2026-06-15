<template>
    <div class="h-screen w-full bg-slate-50 dark:bg-slate-950 flex flex-col overflow-hidden animate-in fade-in duration-700">

        <!-- Header -->
        <header class="h-28 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-10 z-20 shrink-0">
            <div class="flex items-center gap-6">
                <div class="w-14 h-14 bg-amani-primary text-white rounded-2xl flex items-center justify-center shadow-3xl shadow-amani-primary/20">
                    <Package class="w-8 h-8" />
                </div>
                <div>
                    <h1 class="text-3xl font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none">
                        Gestion <span class="text-amani-primary">des Stocks</span>
                    </h1>
                    <p class="text-[10px] text-slate-400 uppercase tracking-[0.3em] font-black mt-2 font-poppins">Analyse granulaire & Traçabilité unitaire</p>
                </div>
            </div>
            
            <div class="flex items-center gap-6">
                <div class="relative group">
                    <Search class="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-amani-primary transition-colors" />
                    <input v-model="filters.ref" type="text" placeholder="Rechercher une référence..."
                        class="pl-14 pr-6 py-4 bg-slate-100 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-[11px] font-black uppercase tracking-widest outline-none transition-all w-80 shadow-inner dark:text-white" />
                </div>
                <button class="w-14 h-14 bg-amani-accent text-white rounded-2xl flex items-center justify-center shadow-lg shadow-amani-accent/20 hover:scale-110 active:scale-95 transition-all">
                    <Plus class="w-6 h-6" />
                </button>
            </div>
        </header>

        <main class="flex-1 overflow-hidden p-8">
            <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-3xl border border-white dark:border-slate-800 h-full flex flex-col overflow-hidden shadow-4xl relative">
                <div class="absolute inset-0 bg-gradient-to-br from-amani-primary/[0.02] to-transparent pointer-events-none"></div>
                
                <div class="overflow-y-auto custom-scrollbar flex-1 relative z-10">
                    <table class="w-full text-left border-collapse">
                        <thead class="sticky top-0 z-20 bg-slate-50/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800">
                            <tr class="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 font-poppins">
                                <th class="p-8">Référence & Désignation</th>
                                <th class="p-8">Catégorie Flux</th>
                                <th class="p-8">Localisation</th>
                                <th class="p-8 text-right">Solde Actuel</th>
                                <th class="p-8 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
                            <tr v-for="item in filteredStock" :key="item.ref" @click="openFiche(item)"
                                class="hover:bg-amani-primary/[0.03] cursor-pointer transition-all duration-300 group">
                                <td class="p-8">
                                    <div class="flex items-center gap-6">
                                        <div class="w-12 h-12 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center shadow-xl border border-slate-100 dark:border-slate-700 group-hover:scale-110 transition-transform">
                                            <component :is="item.qty < 50 ? AlertTriangle : Box" class="w-6 h-6" :class="item.qty < 50 ? 'text-rose-500' : 'text-amani-primary'" />
                                        </div>
                                        <div>
                                            <p class="text-base font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins group-hover:text-amani-primary transition-colors">{{ item.name }}</p>
                                            <p class="text-[10px] text-amani-primary/60 font-black uppercase tracking-widest mt-1">{{ item.ref }}</p>
                                        </div>
                                    </div>
                                </td>
                                <td class="p-8">
                                    <span class="px-5 py-2 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded-xl text-[9px] font-black uppercase tracking-widest font-poppins">
                                        {{ item.category }}
                                    </span>
                                </td>
                                <td class="p-8">
                                    <div class="flex items-center gap-3">
                                        <MapPin class="w-4 h-4 text-slate-300" />
                                        <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest font-poppins">{{ item.location }}</p>
                                    </div>
                                </td>
                                <td class="p-8 text-right">
                                    <div class="inline-flex flex-col items-end px-6 py-3 rounded-2xl transition-all"
                                        :class="item.qty < 50 ? 'bg-rose-500/10 text-rose-500 border border-rose-500/20' : 'bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white'">
                                        <span class="text-2xl font-black font-poppins tracking-tighter leading-none">{{ item.qty.toLocaleString() }}</span>
                                        <span class="text-[9px] font-black uppercase opacity-40 mt-1">{{ item.unit }}</span>
                                    </div>
                                </td>
                                <td class="p-8 text-right">
                                    <button class="px-8 py-3 bg-slate-900 text-white rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-amani-primary transition-all shadow-xl shadow-slate-900/20 active:scale-95 font-poppins">
                                        Détails flux
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </main>

        <!-- FICHE DE STOCK: SIDE PANEL -->
        <Transition 
            enter-active-class="transition duration-500 ease-out" 
            enter-from-class="translate-x-full" 
            enter-to-class="translate-x-0"
            leave-active-class="transition duration-400 ease-in"
            leave-from-class="translate-x-0"
            leave-to-class="translate-x-full"
        >
            <div v-if="selectedProduct" class="fixed inset-0 z-[100] flex justify-end">
                <div @click="selectedProduct = null" class="absolute inset-0 bg-slate-950/40 backdrop-blur-sm transition-opacity duration-500"></div>

                <div class="w-full max-w-2xl bg-white dark:bg-slate-900 h-full shadow-[-20px_0_100px_rgba(0,0,0,0.3)] flex flex-col relative z-10 border-l border-white/10">
                    
                    <header class="p-10 bg-slate-950 text-white flex justify-between items-center shrink-0">
                        <div class="flex items-center gap-8">
                            <div class="w-16 h-16 bg-amani-primary text-white rounded-2xl flex items-center justify-center shadow-3xl shadow-amani-primary/20">
                                <ClipboardList class="w-8 h-8" />
                            </div>
                            <div>
                                <h2 class="text-3xl font-black uppercase tracking-tighter font-poppins leading-none">Fiche <span class="text-amani-primary">Traçabilité</span></h2>
                                <p class="text-[10px] text-white/40 font-black uppercase tracking-widest mt-2 font-poppins">{{ selectedProduct.name }} • {{ selectedProduct.ref }}</p>
                            </div>
                        </div>
                        <button @click="selectedProduct = null" class="w-14 h-14 flex items-center justify-center bg-white/5 rounded-2xl text-white/40 hover:text-rose-500 hover:bg-white/10 transition-all">
                            <X class="w-8 h-8" />
                        </button>
                    </header>

                    <div class="flex-1 overflow-y-auto p-10 space-y-12 custom-scrollbar">

                        <!-- Stats / Overview -->
                        <div class="grid grid-cols-2 gap-8">
                            <div class="bg-amani-primary p-10 rounded-3xl text-white shadow-3xl shadow-amani-primary/30 relative overflow-hidden group">
                                <div class="absolute -right-6 -bottom-6 opacity-10 group-hover:scale-125 transition-transform duration-700">
                                    <Box class="w-32 h-32" />
                                </div>
                                <p class="text-[11px] font-black uppercase opacity-50 mb-4 tracking-[0.3em] font-poppins">Solde Actuel</p>
                                <div class="flex items-end gap-3 relative z-10">
                                    <h3 class="text-6xl font-black font-poppins tracking-tighter leading-none">{{ selectedProduct.qty.toLocaleString() }}</h3>
                                    <span class="text-2xl font-black opacity-30 mb-2 font-poppins">{{ selectedProduct.unit }}</span>
                                </div>
                            </div>
                            
                            <div class="bg-slate-50 dark:bg-slate-800 p-10 rounded-3xl border border-slate-100 dark:border-slate-800 flex flex-col justify-center">
                                <p class="text-[11px] font-black uppercase text-slate-400 mb-4 tracking-[0.3em] font-poppins">Emplacement Primaire</p>
                                <div class="flex items-center gap-4">
                                    <div class="w-12 h-12 bg-white dark:bg-slate-900 rounded-2xl flex items-center justify-center shadow-xl border border-slate-100 dark:border-slate-700">
                                        <MapPin class="w-6 h-6 text-amani-accent" />
                                    </div>
                                    <p class="text-2xl font-black text-slate-900 dark:text-white uppercase font-poppins tracking-tighter">{{ selectedProduct.location }}</p>
                                </div>
                            </div>
                        </div>

                        <!-- Transactions Journal -->
                        <div class="space-y-8">
                            <div class="flex items-center gap-4">
                                <div class="w-8 h-8 bg-amani-primary/10 rounded-lg flex items-center justify-center">
                                    <History class="w-4 h-4 text-amani-primary" />
                                </div>
                                <h3 class="text-[11px] font-black uppercase tracking-[0.4em] text-slate-400 font-poppins">Journal des Mouvements</h3>
                            </div>

                            <div class="space-y-4">
                                <div v-for="tr in productTransactions" :key="tr.id"
                                    class="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between group hover:border-amani-primary transition-all duration-300">
                                    <div class="flex items-center gap-6">
                                        <div :class="tr.type === 'ENTREE' ? 'bg-emerald-500 text-white shadow-emerald-500/20' : tr.type === 'SORTIE' ? 'bg-amani-accent text-white shadow-amani-accent/20' : 'bg-slate-700 text-white'"
                                            class="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg">
                                            <component :is="tr.type === 'ENTREE' ? ArrowDownRight : ArrowUpRight" class="w-6 h-6" />
                                        </div>
                                        <div>
                                            <p class="text-xs font-black uppercase text-slate-700 dark:text-white font-poppins tracking-tighter group-hover:text-amani-primary transition-colors">{{ tr.observations }}</p>
                                            <p class="text-[9px] text-slate-400 mt-2 uppercase font-black tracking-widest font-poppins flex items-center gap-2">
                                                <Calendar class="w-3 h-3" /> {{ tr.date }} <span class="w-1 h-1 bg-slate-300 rounded-full"></span> <User class="w-3 h-3" /> {{ tr.user }}
                                            </p>
                                        </div>
                                    </div>
                                    <div class="text-right">
                                        <p :class="tr.type === 'ENTREE' ? 'text-emerald-500' : 'text-amani-accent'"
                                            class="text-2xl font-black font-poppins tracking-tighter leading-none">
                                            {{ tr.type === 'ENTREE' ? '+' : '-' }}{{ tr.qty.toLocaleString() }}
                                        </p>
                                        <p class="text-[8px] text-slate-300 uppercase font-black tracking-widest mt-1">{{ selectedProduct.unit }}</p>
                                    </div>
                                </div>

                                <div v-if="productTransactions.length === 0" class="py-20 text-center bg-slate-50 dark:bg-slate-800/50 rounded-3xl border-4 border-dashed border-slate-100 dark:border-slate-700">
                                    <Activity class="w-16 h-16 mx-auto text-slate-200 mb-6" />
                                    <p class="text-[10px] font-black uppercase tracking-[0.5em] text-slate-300 font-poppins">Aucun mouvement historique</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <footer class="p-10 bg-slate-950 border-t border-white/5 flex gap-6 shrink-0">
                        <button @click="simulateStockIn" class="flex-1 py-6 bg-emerald-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] shadow-3xl shadow-emerald-600/30 hover:scale-105 active:scale-95 transition-all font-poppins flex items-center justify-center gap-3">
                            <PlusCircle class="w-5 h-5" /> Simuler Entrée
                        </button>
                        <button @click="simulateStockOut" class="flex-1 py-6 bg-amani-accent text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] shadow-3xl shadow-amani-accent/30 hover:scale-105 active:scale-95 transition-all font-poppins flex items-center justify-center gap-3">
                            <MinusCircle class="w-5 h-5" /> Simuler Sortie
                        </button>
                    </footer>
                </div>
            </div>
        </Transition>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useStockStore } from '@/composables/useStockStore';
import { 
    Package, Search, Plus, Box, AlertTriangle, MapPin, 
    X, ClipboardList, History, ArrowDownRight, ArrowUpRight,
    Calendar, User, Activity, PlusCircle, MinusCircle
} from 'lucide-vue-next';

const store = useStockStore();
const { stockLevels, transactions, addStock, removeStock } = store;

const filters = ref({ ref: '' });
const selectedProduct = ref(null);

const filteredStock = computed(() => {
    return stockLevels.value.filter(item =>
        !filters.value.ref ||
        item.ref.toLowerCase().includes(filters.value.ref.toLowerCase()) ||
        item.name.toLowerCase().includes(filters.value.ref.toLowerCase())
    );
});

const productTransactions = computed(() => {
    if (!selectedProduct.value) return [];
    return transactions.value.filter(tr => tr.ref === selectedProduct.value.ref);
});

const openFiche = (product) => {
    selectedProduct.value = product;
};

const simulateStockIn = () => {
    if (!selectedProduct.value) return;
    addStock(selectedProduct.value.ref, 10, {}, "Réapprovisionnement simulé");
};

const simulateStockOut = () => {
    if (!selectedProduct.value) return;
    removeStock(selectedProduct.value.ref, 5, "Expédition client simulée");
};
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(63, 94, 181, 0.1); border-radius: 10px; }
.shadow-3xl { shadow: 0 35px 60px -15px rgba(0, 0, 0, 0.3); }
.shadow-4xl { shadow: 0 50px 100px -20px rgba(0, 0, 0, 0.4); }
</style>
