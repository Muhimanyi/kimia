<template>
    <div class="flex flex-col gap-6 animate-in fade-in duration-500">
        <!-- Search & Toggle Bar -->
        <div
            class="bg-white dark:bg-amani-dark-surface p-4 rounded-xl shadow-sm border border-slate-100 dark:border-amani-dark-border flex flex-col md:flex-row justify-between items-center gap-4">
            <div class="flex items-center gap-3 w-full md:w-auto">
                <div
                    class="flex p-1 bg-slate-50 dark:bg-amani-dark-bg rounded-xl border border-slate-200 dark:border-amani-dark-border">
                    <button @click="$emit('update:catalogueMode', 'products')"
                        :class="catalogueMode === 'products' ? 'bg-white dark:bg-amani-dark-surface shadow-sm text-amani-primary dark:text-white' : 'text-slate-400'"
                        class="px-4 py-2 rounded-xl text-[10px] font-black uppercase transition-all flex items-center gap-2">
                        <Package class="w-4 h-4" /> Produits
                    </button>
                    <button @click="$emit('update:catalogueMode', 'services')"
                        :class="catalogueMode === 'services' ? 'bg-white dark:bg-amani-dark-surface shadow-sm text-amani-primary dark:text-white' : 'text-slate-400'"
                        class="px-4 py-2 rounded-xl text-[10px] font-black uppercase transition-all flex items-center gap-2">
                        <Briefcase class="w-4 h-4" /> Services & Immobilier
                    </button>
                </div>
            </div>

            <div class="relative w-full md:max-w-md group flex gap-3">
                <div class="relative flex-1 group">
                    <Search
                        class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-amani-accent transition-colors" />
                    <input type="text" :value="searchQuery" @input="$emit('update:searchQuery', ($event.target as HTMLInputElement).value)"
                        :placeholder="catalogueMode === 'products' ? 'Rechercher un produit...' : 'Rechercher un service ou actif...'"
                        class="w-full h-12 pl-12 pr-4 bg-slate-50 dark:bg-amani-dark-bg border-none rounded-xl text-xs font-black uppercase outline-none focus:ring-2 focus:ring-amani-accent/50 transition-all text-amani-primary dark:text-white placeholder:text-slate-300 font-inter" />
                </div>
                <button v-if="catalogueMode === 'products'" @click="showAddProductModal = true"
                    class="h-12 px-6 bg-amani-primary text-white rounded-xl shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-2 text-[10px] font-black uppercase whitespace-nowrap">
                    <PackagePlus class="w-4 h-4" /> Nouveau
                </button>
            </div>
        </div>

        <!-- Quick Add Product Modal -->
        <Modal v-if="showAddProductModal" @close="showAddProductModal = false">
            <template #body>
                <div class="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[-1]"></div>
                <div
                    class="relative w-full max-w-lg bg-white dark:bg-amani-dark-surface rounded-xl p-10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.3)] border border-white/20 dark:border-white/5 animate-in zoom-in-95 duration-300">
                    <button @click="showAddProductModal = false"
                        class="absolute right-8 top-8 p-3 bg-slate-50 dark:bg-amani-dark-bg hover:bg-slate-100 rounded-xl transition-all">
                        <X class="w-5 h-5 text-slate-400" />
                    </button>
                    <div class="mb-10">
                        <h3 class="text-3xl font-black uppercase tracking-tighter text-amani-primary dark:text-white leading-none">
                            Catalogue</h3>
                        <p class="text-[10px] font-black text-amani-accent uppercase tracking-widest mt-3">Nouvel Article Rapide</p>
                    </div>
                    <ProductSelector v-model="quickProductId" :products="products"
                        @created="handleQuickProductCreated" />
                </div>
            </template>
        </Modal>

        <!-- Products View -->
        <div v-if="catalogueMode === 'products'"
            class="bg-white dark:bg-amani-dark-surface rounded-xl border border-slate-100 dark:border-amani-dark-border shadow-sm overflow-hidden animate-in slide-up duration-500 font-inter">
            <table class="w-full text-left border-collapse">
                <thead>
                    <tr
                        class="bg-slate-50/50 dark:bg-amani-dark-bg/50 border-b border-slate-100 dark:border-amani-dark-border text-[10px] font-black uppercase text-slate-400 tracking-widest">
                        <th class="p-6">Produit</th>
                        <th class="p-6">Unité</th>
                        <th class="p-6 text-right">Prix Réel (Initial)</th>
                        <th class="p-6 text-right">Prix Négocié</th>
                        <th class="p-6 text-center">Quantité</th>
                        <th class="p-6 text-right">Sous-total</th>
                        <th class="p-6 text-center">Action</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-slate-50 dark:divide-amani-dark-border text-sm font-black">
                    <tr v-for="p in products" :key="p.id"
                        class="group hover:bg-slate-50/50 dark:hover:bg-amani-dark-bg/30 transition-all">
                        <td class="p-6">
                            <div class="flex items-center gap-4">
                                <div
                                    class="w-12 h-12 rounded-xl border border-slate-100 dark:border-amani-dark-border overflow-hidden shadow-sm">
                                    <img :src="p.image"
                                        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                </div>
                                <div class="font-black uppercase text-amani-primary dark:text-white">{{ p.name }}</div>
                            </div>
                        </td>
                        <td class="p-6">
                            <span class="text-[10px] font-black uppercase text-slate-400 tracking-widest">{{ p.unite }}</span>
                        </td>
                        <td class="p-6 text-right font-bold text-slate-400 line-through">
                            ${{ p.priceInitial.toLocaleString() }}
                        </td>
                        <td class="p-6 text-right">
                            <div class="relative group/price inline-block">
                                <input type="number" v-model.number="p.priceAjuste" @input="$emit('updateTotal', p)"
                                    class="w-24 h-10 px-3 bg-slate-50 dark:bg-amani-dark-bg border-2 border-transparent focus:border-amani-accent rounded-xl text-center text-xs font-black outline-none transition-all dark:text-white" />
                                <span v-if="p.priceAjuste < p.priceInitial"
                                    class="absolute -top-2 -right-2 bg-red-500 text-white text-[8px] px-1.5 py-0.5 rounded-full font-black animate-bounce">↓</span>
                            </div>
                        </td>
                        <td class="p-6 text-center">
                            <div
                                class="flex items-center justify-center gap-2 bg-slate-50/50 dark:bg-amani-dark-bg/50 p-1 rounded-xl border border-slate-100 dark:border-amani-dark-border inline-flex">
                                <button @click="updateQty(p, -1)"
                                    class="w-8 h-8 flex items-center justify-center hover:bg-white dark:hover:bg-amani-dark-surface rounded-xl transition-all text-slate-400 hover:text-amani-accent">
                                    <Minus class="w-3 h-3" />
                                </button>
                                <input type="number" v-model.number="p.quantity" @input="updateQty(p, 0)"
                                    class="w-10 text-center bg-transparent border-none text-[10px] font-black outline-none dark:text-white" />
                                <button @click="updateQty(p, 1)"
                                    class="w-8 h-8 flex items-center justify-center hover:bg-white dark:hover:bg-amani-dark-surface rounded-xl transition-all text-slate-400 hover:text-amani-accent">
                                    <Plus class="w-3 h-3" />
                                </button>
                            </div>
                        </td>
                        <td class="p-6 text-right font-black text-amani-primary dark:text-amani-accent text-lg">
                            ${{ (p.priceAjuste * p.quantity).toLocaleString() }}
                        </td>
                        <td class="p-6 text-center">
                            <button @click="$emit('toggleCart', p)"
                                :class="inCart(p) ? 'bg-rose-50 text-rose-500 border-rose-100' : 'bg-amani-primary text-white border-amani-primary shadow-lg shadow-amani-primary/10'"
                                class="px-6 py-3 rounded-xl text-[9px] font-black uppercase transition-all border flex items-center gap-2 hover:scale-105 active:scale-95 mx-auto">
                                <Check v-if="inCart(p)" class="w-3 h-3" />
                                <ShoppingCart v-else class="w-3 h-3" />
                                {{ inCart(p) ? 'Retirer' : 'Ajouter' }}
                            </button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>

        <!-- Services & Immobilier unifiés -->
        <div v-else-if="catalogueMode === 'services'"
            class="bg-white dark:bg-amani-dark-surface rounded-xl border border-slate-100 dark:border-amani-dark-border shadow-sm overflow-hidden animate-in slide-up duration-500 font-inter">
            <div class="p-4 border-b border-slate-100 dark:border-amani-dark-border bg-slate-50/30 dark:bg-slate-800/20 flex items-center justify-between">
                <p class="text-[9px] font-black uppercase text-slate-400 tracking-widest flex items-center gap-2">
                    <Briefcase class="w-3.5 h-3.5" /> {{ serviceAssets.length }} article(s) — Services & Actifs
                </p>
            </div>
            <table class="w-full text-left border-collapse">
                <thead>
                    <tr
                        class="bg-slate-50/50 dark:bg-amani-dark-bg/50 border-b border-slate-100 dark:border-amani-dark-border text-[10px] font-black uppercase text-slate-400 tracking-widest">
                        <th class="p-6">Désignation</th>
                        <th class="p-6">Type</th>
                        <th class="p-6 text-right">Prix Base</th>
                        <th class="p-6 text-center">Action</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-slate-50 dark:divide-amani-dark-border text-sm font-black">
                    <tr v-for="item in serviceAssets" :key="'sa-' + item.id"
                        class="group hover:bg-slate-50/50 dark:hover:bg-amani-dark-bg/30 transition-all">
                        <td class="p-6">
                            <div class="flex items-center gap-4">
                                <div v-if="item.image"
                                    class="w-10 h-10 rounded-xl border border-slate-100 dark:border-amani-dark-border overflow-hidden shadow-sm shrink-0">
                                    <img :src="item.image"
                                        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                </div>
                                <div v-else
                                    class="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shrink-0 shadow-sm">
                                    <Briefcase class="w-4 h-4 text-white" />
                                </div>
                                <div>
                                    <div class="font-black uppercase text-amani-primary dark:text-white leading-tight">
                                        {{ item.libele || item.name }}
                                    </div>
                                    <div class="flex gap-1.5 mt-1">
                                        <span v-if="item.type"
                                            class="px-2 py-0.5 bg-amani-accent/10 text-amani-accent rounded text-[7px] font-black uppercase border border-amani-accent/5">
                                            {{ item.type }}
                                        </span>
                                        <span v-if="item.category"
                                            class="px-2 py-0.5 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded text-[7px] font-black uppercase">
                                            {{ item.category }}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </td>
                        <td class="p-6">
                            <span
                                class="px-2.5 py-1 rounded-lg text-[8px] font-black uppercase border"
                                :class="item.category
                                    ? 'bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800'
                                    : 'bg-sky-50 text-sky-600 border-sky-200 dark:bg-sky-900/20 dark:text-sky-400 dark:border-sky-800'">
                                {{ item.category ? 'Actif' : 'Service' }}
                            </span>
                        </td>
                        <td class="p-6 text-right font-black text-slate-500 dark:text-slate-400">
                            ${{ (item.priceInitial || 0).toLocaleString() }}
                        </td>
                        <td class="p-6 text-center">
                            <button @click="emitConfig(item)"
                                class="px-5 py-2.5 bg-amani-primary text-white rounded-xl text-[9px] font-black uppercase shadow-lg shadow-amani-primary/10 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 mx-auto">
                                <Settings class="w-3 h-3" /> Configurer
                            </button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { PropType } from 'vue';
import {
    Package, Search, ShoppingCart,
    Plus, Minus, Check, Settings, PackagePlus, X, Briefcase
} from 'lucide-vue-next';
import ProductSelector from '@/components/common/ProductSelector.vue';
import Modal from '@/components/profile/Modal.vue';

interface CatProductItem {
    id: number;
    name: string;
    image: string;
    priceInitial: number;
    priceAjuste: number;
    unite: string;
    quantity: number;
}

interface CatServiceAssetItem {
    _type?: string;
    id: number;
    libele?: string;
    name?: string;
    type?: string;
    category?: string;
    image?: string;
    priceInitial: number;
    priceAjuste?: number;
    unite?: string;
    quantity?: number;
}

const props = defineProps({
    products: { type: Array as PropType<CatProductItem[]>, default: () => [] },
    services: Array,
    assets: Array,
    serviceAssets: { type: Array as PropType<CatServiceAssetItem[]>, default: () => [] },
    catalogueMode: String,
    searchQuery: String,
    cartItems: Array,
});
const emit = defineEmits(['update:catalogueMode', 'update:searchQuery', 'toggleCart', 'configureService', 'configureAsset', 'updateTotal', 'productCreated']);

const showAddProductModal = ref(false);
const quickProductId = ref('');

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const handleQuickProductCreated = (newProd: any) => {
    emit('productCreated', newProd);
    showAddProductModal.value = false;
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const inCart = (item: any) => props.cartItems?.some((i: any) => i.id === item.id);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const updateQty = (p: any, delta: number) => {
    p.quantity = Math.max(1, (p.quantity || 1) + delta);
    emit('updateTotal', p);
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function emitConfig(item: any) {
    if (item.category) {
        emit('configureAsset', item);
    } else {
        emit('configureService', item);
    }
}
</script>
