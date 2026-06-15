<template>
    <div class="p-8 space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
        
        <!-- Header -->
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
            <div>
                <h1 class="text-4xl font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none">
                    Mouvements <span class="text-amani-primary">de Stock</span>
                </h1>
                <p class="text-[11px] text-slate-400 uppercase font-black tracking-[0.4em] mt-3 font-poppins flex items-center gap-3">
                    <span class="w-2 h-2 bg-amani-primary rounded-full animate-pulse shadow-[0_0_8px_#3F5EB5]"></span>
                    Réception, Expédition & Transferts intra-dépôts
                </p>
            </div>
            <div class="flex items-center gap-4">
                <button @click="showVirtualDepots = !showVirtualDepots"
                    class="px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 flex items-center gap-3 border shadow-xl font-poppins"
                    :class="showVirtualDepots 
                        ? 'bg-amani-primary border-amani-primary text-white shadow-amani-primary/20' 
                        : 'bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700 text-slate-500'">
                    <Database class="w-5 h-5" />
                    {{ showVirtualDepots ? 'Masquer Dépôts Virtuels' : 'Explorer Dépôts Virtuels' }}
                </button>
            </div>
        </div>

        <!-- Transaction Type Selection -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <button v-for="type in transactionTypes" :key="type.id" @click="selectTransactionType(type.id)"
                :class="[
                    'group relative overflow-hidden p-8 rounded-3xl border-2 transition-all duration-500 text-left shadow-2xl',
                    selectedType === type.id
                        ? 'bg-' + type.color + '-50 dark:bg-' + type.color + '-900/10 border-' + type.color + '-500 shadow-' + type.color + '-500/10 scale-[1.02]'
                        : 'bg-white dark:bg-slate-900 border-white dark:border-slate-800 hover:border-amani-primary/30'
                ]">
                <div class="absolute -right-10 -bottom-10 w-32 h-32 opacity-5 group-hover:scale-150 transition-transform duration-700" :class="'text-' + type.color + '-500 shadow-inner'">
                    <component :is="type.icon" class="w-full h-full" />
                </div>
                <div class="flex items-center gap-6 relative z-10">
                    <div :class="[
                        'w-14 h-14 flex items-center justify-center rounded-2xl transition-all duration-500 shadow-lg',
                        selectedType === type.id ? ('bg-' + type.color + '-500 text-white') : 'bg-slate-100 dark:bg-slate-800 text-slate-400 group-hover:bg-amani-primary/10 group-hover:text-amani-primary'
                    ]">
                        <component :is="type.icon" class="w-7 h-7" />
                    </div>
                    <div>
                        <h3 class="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter font-poppins">{{ type.label }}</h3>
                        <p class="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">{{ type.desc }}</p>
                    </div>
                </div>
            </button>
        </div>

        <template v-if="selectedType">
            <div class="grid grid-cols-1 xl:grid-cols-12 gap-10 items-start">
                
                <!-- Virtual Depots (Left Column) -->
                <Transition 
                    enter-active-class="transition duration-500 ease-out" 
                    enter-from-class="-translate-x-10 opacity-0" 
                    enter-to-class="translate-x-0 opacity-100"
                >
                    <div v-if="showVirtualDepots" class="xl:col-span-3 space-y-8">
                        <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-8 rounded-3xl border border-white dark:border-slate-800 shadow-3xl sticky top-32">
                            <h4 class="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] mb-8 flex items-center gap-3 font-poppins">
                                <Receipt class="w-5 h-5 text-amani-primary" /> Stock sur Factures
                            </h4>
                            
                            <div class="space-y-4">
                                <div v-for="depot in virtualDepots" :key="depot.id"
                                    class="p-5 rounded-2xl border-2 transition-all duration-500 cursor-pointer group relative overflow-hidden"
                                    :class="selectedDepotId === depot.id ? 'bg-amani-primary/5 border-amani-primary' : 'bg-slate-50 dark:bg-slate-800 border-transparent hover:border-slate-200'"
                                    @click="selectedDepotId = depot.id">
                                    
                                    <div class="flex items-center justify-between relative z-10">
                                        <div class="flex items-center gap-4">
                                            <div class="w-10 h-10 rounded-xl bg-white dark:bg-slate-900 flex items-center justify-center shadow-sm text-amani-primary group-hover:scale-110 transition-transform">
                                                <FileText class="w-5 h-5" />
                                            </div>
                                            <div class="min-w-0">
                                                <p class="text-[10px] font-black text-amani-primary uppercase tracking-tighter truncate">{{ depot.id }}</p>
                                                <p class="text-[11px] font-bold text-slate-500 dark:text-slate-400 truncate mt-0.5 leading-none">{{ depot.name }}</p>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div v-if="selectedDepotId === depot.id" class="mt-6 pt-6 border-t border-amani-primary/10 space-y-4 animate-in slide-in-from-top-4 duration-500">
                                        <div v-for="item in depot.items" :key="item.ref" class="flex items-center justify-between">
                                            <div class="flex items-center gap-3">
                                                <div class="w-1.5 h-1.5 rounded-full bg-amani-primary animate-pulse"></div>
                                                <span class="text-[11px] font-black text-slate-700 dark:text-slate-300 font-poppins">{{ item.ref }}</span>
                                            </div>
                                            <span class="text-[11px] font-black text-amani-primary font-poppins">{{ item.qty }} {{ item.unit }}</span>
                                        </div>
                                        <button @click.stop="importItems(depot)" 
                                            class="w-full py-4 bg-amani-primary text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-amani-primary/20 mt-4">
                                            Injecter les articles
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </Transition>

                <!-- Transaction Form (Middle Column) -->
                <div :class="[showVirtualDepots ? 'xl:col-span-6' : 'xl:col-span-8', 'space-y-10 transition-all duration-500']">
                    <!-- General Info -->
                    <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-10 rounded-3xl border border-white dark:border-slate-800 shadow-3xl">
                        <h4 class="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] mb-10 flex items-center gap-3 font-poppins">
                            <Info class="w-5 h-5 text-amani-primary" /> Configuration du Flux
                        </h4>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div class="space-y-3">
                                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Référence Externe</label>
                                <div class="relative group">
                                    <Hash class="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-amani-primary transition-colors" />
                                    <input type="text" v-model="transactionForm.external_ref" placeholder="Ex: PO-2026-X1"
                                        class="w-full bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl pl-16 pr-6 py-5 text-xs font-black uppercase tracking-widest outline-none transition-all shadow-inner dark:text-white" />
                                </div>
                            </div>
                            <div class="space-y-3">
                                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Date de Mouvement</label>
                                <div class="relative group">
                                    <Calendar class="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-amani-primary transition-colors" />
                                    <input type="date" v-model="transactionForm.date"
                                        class="w-full bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl pl-16 pr-6 py-5 text-xs font-black uppercase tracking-widest outline-none transition-all shadow-inner dark:text-white" />
                                </div>
                            </div>
                            
                            <div v-if="selectedType !== 'Réception'" class="space-y-3">
                                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Provenance (Source)</label>
                                <div class="relative group">
                                    <ArrowUpRight class="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-rose-500 opacity-50" />
                                    <select v-model="transactionForm.from_immobilier"
                                        class="w-full bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-rose-500 rounded-2xl pl-16 pr-6 py-5 text-xs font-black uppercase tracking-widest outline-none transition-all shadow-inner dark:text-white appearance-none cursor-pointer">
                                        <optgroup label="Dépôts Physiques" class="bg-white dark:bg-slate-900">
                                            <option v-for="immo in availableImmobiliers" :key="immo" :value="immo">{{ immo }}</option>
                                        </optgroup>
                                        <optgroup label="Dépôts Virtuels" class="bg-white dark:bg-slate-900">
                                            <option v-for="depot in virtualDepots" :key="depot.id" :value="depot.id">{{ depot.id }}</option>
                                        </optgroup>
                                    </select>
                                </div>
                            </div>
                            
                            <div v-if="selectedType !== 'Livraison'" class="space-y-3">
                                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Destination (Cible)</label>
                                <div class="relative group">
                                    <ArrowDownLeft class="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-500 opacity-50" />
                                    <select v-model="transactionForm.to_immobilier"
                                        class="w-full bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-emerald-500 rounded-2xl pl-16 pr-6 py-5 text-xs font-black uppercase tracking-widest outline-none transition-all shadow-inner dark:text-white appearance-none cursor-pointer">
                                        <option v-for="immo in availableImmobiliers" :key="immo" :value="immo">{{ immo }}</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Product Table -->
                    <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-3xl border border-white dark:border-slate-800 shadow-3xl overflow-hidden relative">
                        <div class="absolute inset-0 bg-gradient-to-br from-amani-primary/[0.02] to-transparent pointer-events-none"></div>
                        <div class="p-8 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between relative z-10">
                            <div class="flex items-center gap-4">
                                <div class="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center text-amani-primary">
                                    <ListFilter class="w-6 h-6" />
                                </div>
                                <h4 class="text-lg font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins">Catalogue de Sélection</h4>
                            </div>
                            <div class="relative group w-80">
                                <Search class="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-amani-primary transition-colors" />
                                <input type="text" v-model="searchQuery" placeholder="Rechercher..."
                                    class="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl pl-12 pr-6 py-3 text-[11px] font-black uppercase tracking-widest outline-none shadow-inner dark:text-white" />
                            </div>
                        </div>

                        <div class="overflow-x-auto custom-scrollbar relative z-10 max-h-[600px]">
                            <table class="w-full text-left border-collapse">
                                <thead class="sticky top-0 z-20 bg-slate-50/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800 font-poppins">
                                    <tr class="text-[10px] font-black uppercase tracking-widest text-slate-400">
                                        <th class="p-8 text-center w-24">
                                            <input type="checkbox" @change="toggleAllProducts" :checked="isAllSelected"
                                                class="w-6 h-6 rounded-lg border-slate-200 text-amani-primary focus:ring-amani-primary transition-all cursor-pointer" />
                                        </th>
                                        <th class="p-8">Référence & Nom</th>
                                        <th class="p-8 text-right">Physique</th>
                                        <th class="p-8 text-right">Virtuel</th>
                                        <th class="p-8 text-center">Unité</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
                                    <tr v-for="prod in filteredProducts" :key="prod.ref"
                                        :class="['group transition-all duration-300', isProductSelected(prod.ref) ? 'bg-amani-primary/[0.03]' : 'hover:bg-slate-50/50 dark:hover:bg-slate-800/30']">
                                        <td class="p-8 text-center">
                                            <input type="checkbox" v-model="selectedProductRefs" :value="prod.ref"
                                                class="w-6 h-6 rounded-lg border-slate-200 text-amani-primary focus:ring-amani-primary transition-all cursor-pointer" />
                                        </td>
                                        <td class="p-8">
                                            <p class="text-base font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins group-hover:text-amani-primary transition-colors leading-none">{{ prod.name }}</p>
                                            <p class="text-[10px] text-amani-primary/60 font-black uppercase tracking-widest mt-2">{{ prod.ref }}</p>
                                        </td>
                                        <td class="p-8 text-right">
                                            <span class="text-sm font-black font-poppins text-slate-400">{{ prod.qty.toLocaleString() }}</span>
                                        </td>
                                        <td class="p-8 text-right">
                                            <span class="text-sm font-black font-poppins text-amani-primary/40">{{ getVirtualStock(prod.ref).toLocaleString() }}</span>
                                        </td>
                                        <td class="p-8 text-center">
                                            <span class="px-4 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-400 rounded-lg text-[9px] font-black uppercase tracking-widest font-poppins">{{ prod.unit }}</span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <!-- Selected Items List (The "Cart") -->
                <div class="xl:col-span-3 sticky top-32">
                    <div class="bg-slate-950 p-8 rounded-3xl shadow-4xl relative overflow-hidden border border-white/5">
                        <div class="absolute -top-10 -right-10 w-40 h-40 bg-amani-primary/10 rounded-full blur-[100px]"></div>
                        
                        <div class="relative z-10">
                            <div class="flex justify-between items-center mb-10">
                                <h4 class="text-[11px] font-black text-white/30 uppercase tracking-[0.4em] font-poppins">Lignes du Bon</h4>
                                <span class="bg-amani-primary text-white px-4 py-1.5 rounded-xl text-[10px] font-black font-poppins shadow-lg shadow-amani-primary/20">{{ transactionForm.lines.length }}</span>
                            </div>

                            <div v-if="transactionForm.lines.length === 0" class="py-20 text-center space-y-6">
                                <div class="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center mx-auto text-white/10 border border-white/5">
                                    <ShoppingBag class="w-10 h-10" />
                                </div>
                                <p class="text-[10px] text-white/30 font-black uppercase tracking-[0.3em] font-poppins">Aucun article sélectionné</p>
                            </div>

                            <div v-else class="space-y-4 max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar">
                                <div v-for="(line, index) in transactionForm.lines" :key="line.ref"
                                    class="bg-white/5 p-6 rounded-2xl border-2 transition-all duration-300 group"
                                    :class="getLineError(line) ? 'border-rose-500/50 bg-rose-500/5' : 'border-white/5 hover:border-white/10'">
                                    
                                    <div class="flex items-start justify-between mb-4">
                                        <div>
                                            <p class="text-[9px] font-black text-amani-primary uppercase tracking-widest font-poppins mb-1">{{ line.ref }}</p>
                                            <p class="text-sm font-black text-white truncate max-w-[150px] font-poppins leading-none group-hover:text-amani-primary transition-colors">{{ getProductName(line.ref) }}</p>
                                        </div>
                                        <button @click="removeSelectedRef(line.ref)" class="text-white/10 hover:text-rose-500 transition-colors">
                                            <XCircle class="w-6 h-6" />
                                        </button>
                                    </div>

                                    <div v-if="getLineError(line)" class="mb-4 px-4 py-2 rounded-xl bg-rose-500/10 text-[9px] font-black text-rose-500 uppercase flex items-center gap-2 border border-rose-500/20 animate-pulse font-poppins">
                                        <AlertTriangle class="w-4 h-4" /> {{ getLineError(line) }}
                                    </div>

                                    <div class="grid grid-cols-2 gap-4">
                                        <div class="space-y-2">
                                            <label class="text-[8px] font-black text-white/20 uppercase tracking-widest font-poppins">Quantité</label>
                                            <input type="number" v-model.number="line.quantity" min="1"
                                                class="w-full bg-white/5 border-none rounded-xl px-4 py-3 text-lg font-black text-white font-poppins outline-none focus:bg-white/10 transition-all shadow-inner" />
                                        </div>
                                        <div class="space-y-2">
                                            <label class="text-[8px] font-black text-white/20 uppercase tracking-widest font-poppins">Loc. Cible</label>
                                            <input type="text" v-model="line.location_code" placeholder="Loc."
                                                class="w-full bg-white/5 border-none rounded-xl px-4 py-3 text-lg font-black text-white font-poppins outline-none focus:bg-white/10 transition-all shadow-inner uppercase placeholder:text-[10px]" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div class="mt-10 pt-10 border-t border-white/5">
                                <button @click="processTransaction" :disabled="!isTransactionValid"
                                    class="w-full py-6 rounded-2xl text-white text-[11px] font-black uppercase tracking-[0.5em] shadow-3xl transition-all duration-500 disabled:opacity-10 font-poppins flex items-center justify-center gap-4 active:scale-95"
                                    :class="getValidationGradient()">
                                    <Save class="w-6 h-6" /> Valider
                                </button>
                                <p v-if="!isTransactionValid && transactionForm.lines.length > 0"
                                    class="text-center text-[9px] text-rose-500 font-black mt-4 uppercase tracking-widest font-poppins animate-pulse">
                                    {{ validationErrorMessage }}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </template>

        <!-- History Section -->
        <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-3xl border border-white dark:border-slate-800 shadow-3xl overflow-hidden relative">
            <div class="p-8 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-950/50">
                <div class="flex items-center gap-4">
                    <div class="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center shadow-lg shadow-slate-900/20">
                        <History class="w-6 h-6" />
                    </div>
                    <div>
                        <h2 class="text-xl font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins leading-none">Journal des Activités</h2>
                        <p class="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-2 font-poppins">Mouvements récents certifiés</p>
                    </div>
                </div>
            </div>

            <div class="overflow-x-auto custom-scrollbar">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="text-slate-400 text-[10px] font-black uppercase tracking-widest bg-slate-50/20 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-800 font-poppins">
                            <th class="p-8">Référence / Doc.</th>
                            <th class="p-8">Type Flux</th>
                            <th class="p-8">Date</th>
                            <th class="p-8">Trajet Logistique</th>
                            <th class="p-8 text-right">Volume</th>
                            <th class="p-8 text-center">État</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
                        <tr v-for="tr in transactionHistory" :key="tr.bon_ref" class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all duration-300">
                            <td class="p-8">
                                <p class="text-sm font-black text-slate-900 dark:text-white font-poppins leading-none tracking-tighter">{{ tr.bon_ref }}</p>
                                <p class="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-2">Ext: {{ tr.external_ref }}</p>
                            </td>
                            <td class="p-8">
                                <span :class="getHistoryBadgeClass(tr.type)" class="px-5 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest font-poppins border shadow-sm transition-all group-hover:scale-105">
                                    {{ tr.type }}
                                </span>
                            </td>
                            <td class="p-8 text-sm font-black text-slate-400 font-poppins">{{ tr.date }}</td>
                            <td class="p-8">
                                <div class="flex items-center gap-4 text-[11px] font-black font-poppins text-slate-500 uppercase tracking-tighter">
                                    <span v-if="tr.from_immobilier" class="flex items-center gap-2">
                                        <Warehouse class="w-4 h-4 text-slate-300" /> {{ tr.from_immobilier }}
                                    </span>
                                    <ArrowRight class="w-4 h-4 text-amani-primary opacity-30" v-if="tr.from_immobilier && tr.to_immobilier" />
                                    <span v-if="tr.to_immobilier" class="flex items-center gap-2">
                                        <MapPin class="w-4 h-4 text-amani-primary" /> {{ tr.to_immobilier }}
                                    </span>
                                </div>
                            </td>
                            <td class="p-8 text-right">
                                <div class="inline-flex items-end gap-2">
                                    <span class="text-xl font-black text-slate-900 dark:text-white font-poppins tracking-tighter leading-none">{{ tr.lines_count }}</span>
                                    <span class="text-[9px] font-black text-slate-400 uppercase font-poppins">Lignes</span>
                                </div>
                            </td>
                            <td class="p-8 text-center">
                                <div class="w-10 h-10 bg-emerald-500/10 text-emerald-500 rounded-xl flex items-center justify-center mx-auto shadow-sm">
                                    <BadgeCheck class="w-6 h-6" />
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import { useStockStore } from '@/composables/useStockStore';
import { 
    Truck, ArrowDownToLine, ArrowUpFromLine, ArrowRightLeft, 
    ArrowUpRight, ArrowDownLeft, FileText, Database, Receipt, 
    Hash, Calendar, Search, ListFilter, Save, History, 
    Warehouse, MapPin, ArrowRight, BadgeCheck, XCircle, 
    ShoppingBag, AlertTriangle, Info, PlusCircle, MinusCircle 
} from 'lucide-vue-next';

const stockStore = useStockStore();

const transactionTypes = [
    { id: 'Réception', label: 'Réception', desc: 'Flux Entrant / Achat', icon: ArrowDownToLine, color: 'emerald' },
    { id: 'Livraison', label: 'Livraison', desc: 'Flux Sortant / Vente', icon: ArrowUpFromLine, color: 'rose' },
    { id: 'Transfert', label: 'Transfert', desc: 'Mouvement Interne', icon: ArrowRightLeft, color: 'amani-primary' }
];

const availableImmobiliers = ref(['DEP-PRIN', 'STOCK-PROD', 'MAG-VENTE', 'TRANSIT']);
const selectedType = ref(null);
const searchQuery = ref('');
const selectedProductRefs = ref([]);
const showVirtualDepots = ref(true);
const selectedDepotId = ref(null);

const virtualDepots = ref([
    { id: 'FAC-2026-001', name: 'Achat Composants Electroniques', items: [{ ref: 'COMP-62', qty: 500, unit: 'Pce' }, { ref: 'P-FIN-Z', qty: 100, unit: 'Pce' }] },
    { id: 'FAC-2026-002', name: 'Fourniture Matières Premières', items: [{ ref: 'PLAS-G', qty: 1500, unit: 'Kg' }] }
]);

const transactionForm = ref({ external_ref: '', date: new Date().toISOString().slice(0, 10), from_immobilier: '', to_immobilier: '', lines: [] });

const transactionHistory = ref([
    { bon_ref: 'BR-2026-001', type: 'Réception', date: '2026-04-15', external_ref: 'PO-2026-112', from_immobilier: null, to_immobilier: 'DEP-PRIN', lines_count: 2 },
    { bon_ref: 'BT-2026-002', type: 'Transfert', date: '2026-04-16', external_ref: 'MOVE-01', from_immobilier: 'DEP-PRIN', to_immobilier: 'STOCK-PROD', lines_count: 1 },
    { bon_ref: 'BL-2026-003', type: 'Livraison', date: '2026-04-16', external_ref: 'INV-3004', from_immobilier: 'MAG-VENTE', to_immobilier: null, lines_count: 3 }
]);

const filteredProducts = computed(() => {
    const q = searchQuery.value.toLowerCase();
    return stockStore.stockLevels.value.filter(p => p.name.toLowerCase().includes(q) || p.ref.toLowerCase().includes(q));
});

const isAllSelected = computed(() => filteredProducts.value.length > 0 && filteredProducts.value.every(p => selectedProductRefs.value.includes(p.ref)));

const isTransactionValid = computed(() => {
    if (!selectedType.value || transactionForm.value.lines.length === 0) return false;
    if (selectedType.value !== 'Réception' && !transactionForm.value.from_immobilier) return false;
    if (selectedType.value !== 'Livraison' && !transactionForm.value.to_immobilier) return false;
    if (transactionForm.value.lines.some(l => getLineError(l) !== null)) return false;
    return transactionForm.value.lines.every(line => line.quantity > 0 && line.location_code?.trim() !== '');
});

const validationErrorMessage = computed(() => {
    if (transactionForm.value.lines.some(l => getLineError(l))) return 'Alerte : Stock insuffisant';
    if (transactionForm.value.lines.length > 0) return 'Veuillez configurer toutes les lignes';
    return '';
});

watch(selectedProductRefs, (newRefs) => {
    const currentLinesRefs = transactionForm.value.lines.map(l => l.ref);
    newRefs.forEach(refCode => {
        if (!currentLinesRefs.includes(refCode)) {
            transactionForm.value.lines.push({ ref: refCode, quantity: 1, location_code: 'A-01' });
        }
    });
    transactionForm.value.lines = transactionForm.value.lines.filter(l => newRefs.includes(l.ref));
}, { deep: true });

function selectTransactionType(type) {
    selectedType.value = type;
    transactionForm.value.from_immobilier = type === 'Réception' ? '' : 'DEP-PRIN';
    transactionForm.value.to_immobilier = type === 'Livraison' ? '' : 'DEP-PRIN';
}

function toggleAllProducts() { selectedProductRefs.value = isAllSelected.value ? [] : filteredProducts.value.map(p => p.ref); }
function isProductSelected(refCode) { return selectedProductRefs.value.includes(refCode); }
function removeSelectedRef(refCode) { selectedProductRefs.value = selectedProductRefs.value.filter(r => r !== refCode); }
function getProductName(refCode) { return stockStore.stockLevels.value.find(p => p.ref === refCode)?.name || 'Ref. Inconnue'; }
function getVirtualStock(refCode) { return virtualDepots.value.reduce((acc, depot) => acc + (depot.items.find(i => i.ref === refCode)?.qty || 0), 0); }

function getLineError(line) {
    if (selectedType.value === 'Réception') return null;
    const isVirtual = virtualDepots.value.some(d => d.id === transactionForm.value.from_immobilier);
    const available = isVirtual ? (virtualDepots.value.find(d => d.id === transactionForm.value.from_immobilier)?.items.find(i => i.ref === line.ref)?.qty || 0) : (stockStore.stockLevels.value.find(p => p.ref === line.ref)?.qty || 0);
    return line.quantity > available ? `Limite: ${available}` : null;
}

function getValidationGradient() {
    if (selectedType.value === 'Réception') return 'bg-emerald-500 shadow-emerald-500/20 hover:bg-emerald-600';
    if (selectedType.value === 'Livraison') return 'bg-rose-500 shadow-rose-500/20 hover:bg-rose-600';
    return 'bg-amani-primary shadow-amani-primary/20 hover:bg-amani-primary/90';
}

function getHistoryBadgeClass(type) {
    if (type === 'Réception') return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
    if (type === 'Livraison') return 'bg-rose-500/10 text-rose-500 border-rose-500/20';
    return 'bg-amani-primary/10 text-amani-primary border-amani-primary/20';
}

function importItems(depot) {
    depot.items.forEach(item => {
        if (!selectedProductRefs.value.includes(item.ref)) selectedProductRefs.value.push(item.ref);
        const line = transactionForm.value.lines.find(l => l.ref === item.ref);
        if (line) line.quantity = item.qty;
    });
    if (selectedType.value === 'Transfert') transactionForm.value.from_immobilier = depot.id;
    alert(`Flux importé de la facture ${depot.id}`);
}

function processTransaction() {
    if (!isTransactionValid.value) return;
    const newBonRef = `${selectedType.value.slice(0, 2).toUpperCase()}-${Math.floor(Math.random() * 9000) + 1000}`;
    transactionForm.value.lines.forEach(line => {
        if (selectedType.value === 'Réception') stockStore.addStock(line.ref, line.quantity, { location: line.location_code }, `Bon ${newBonRef}`);
        else if (selectedType.value === 'Livraison') stockStore.removeStock(line.ref, line.quantity, `Bon ${newBonRef}`);
        else {
            if (!virtualDepots.value.some(d => d.id === transactionForm.value.from_immobilier)) stockStore.removeStock(line.ref, line.quantity, `Transfert de ${transactionForm.value.from_immobilier}`);
            stockStore.addStock(line.ref, line.quantity, { location: line.location_code }, `Réception de ${transactionForm.value.from_immobilier}`);
        }
    });
    transactionHistory.value.unshift({ bon_ref: newBonRef, type: selectedType.value, date: transactionForm.value.date, external_ref: transactionForm.value.external_ref || 'N/A', from_immobilier: transactionForm.value.from_immobilier, to_immobilier: transactionForm.value.to_immobilier, lines_count: transactionForm.value.lines.length });
    alert(`Flux certifié : ${newBonRef}`);
    selectedType.value = null;
    selectedProductRefs.value = [];
}
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(63, 94, 181, 0.1); border-radius: 10px; }
.shadow-3xl { shadow: 0 35px 60px -15px rgba(0, 0, 0, 0.3); }
.shadow-4xl { shadow: 0 50px 100px -20px rgba(0, 0, 0, 0.4); }
</style>
