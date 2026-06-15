<template>
  <div class="space-y-4 h-full flex flex-col animate-in slide-in-from-left duration-700">
    <!-- Toggle: Commandes / Panier -->
    <div class="bg-white dark:bg-amani-dark-surface rounded-xl p-1.5 shadow-2xl border border-slate-100 dark:border-amani-dark-border flex gap-1 shrink-0 relative overflow-hidden">
      <div class="absolute top-0 left-0 w-32 h-32 bg-[#3F5EB5]/5 rounded-full blur-2xl -ml-16 -mt-16"></div>
      <button
        @click="sidebarMode = 'orders'"
        :class="sidebarMode === 'orders' ? 'bg-white dark:bg-amani-dark-surface shadow-md text-[#3F5EB5] dark:text-white' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'"
        class="flex-1 py-3 px-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 relative z-10"
      >
        <History class="w-4 h-4" /> Commandes
      </button>
      <button
        @click="sidebarMode = 'cart'"
        :class="sidebarMode === 'cart' ? 'bg-white dark:bg-amani-dark-surface shadow-md text-[#f67043] dark:text-white' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'"
        class="flex-1 py-3 px-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 relative z-10"
      >
        <ShoppingCart class="w-4 h-4" /> Panier
        <span v-if="allItemsCount > 0" class="px-2 py-0.5 bg-[#f67043] text-white rounded-full text-[8px] font-black ml-1">{{ allItemsCount }}</span>
      </button>
    </div>

    <!-- Block 1: Recent Orders -->
    <div v-show="sidebarMode === 'orders'" class="bg-white dark:bg-amani-dark-surface rounded-xl p-8 shadow-2xl border border-slate-100 dark:border-amani-dark-border flex-1 overflow-hidden flex flex-col relative">
      <!-- Aesthetic background -->
      <div class="absolute top-0 right-0 w-32 h-32 bg-[#3F5EB5]/5 rounded-full blur-2xl -mr-10 -mt-10"></div>
      
      <h3 class="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 mb-8 flex items-center gap-3 relative z-10">
        <div class="w-8 h-8 bg-[#3F5EB5]/10 rounded-xl flex items-center justify-center text-[#3F5EB5]">
          <History class="w-4 h-4" />
        </div>
        Commandes Récentes
      </h3>
      
      <div class="flex-1 overflow-y-auto custom-scrollbar space-y-4 pr-1 relative z-10">
        <div v-for="order in orders" :key="order.id" @click="$emit('select-order', order)"
          class="p-5 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-transparent hover:border-[#3F5EB5]/30 hover:bg-white dark:hover:bg-slate-900 transition-all cursor-pointer group shadow-sm">
          <div class="flex justify-between items-start mb-3">
            <p class="text-[11px] font-black text-[#3F5EB5] tracking-tight group-hover:text-[#f67043] transition-colors">{{ order.number }}</p>
            <span class="px-2.5 py-1 bg-emerald-500/10 text-emerald-500 rounded-lg text-[8px] font-black uppercase tracking-widest">{{ order.status }}</span>
          </div>
          <p class="text-[11px] font-black text-slate-800 dark:text-white uppercase truncate">{{ order.label }}</p>
          <div class="flex justify-between items-center mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/50">
             <p class="text-[9px] font-bold text-slate-400">{{ order.date }}</p>
             <p class="text-sm font-black text-slate-900 dark:text-white">{{ order.total?.toLocaleString() }}$</p>
          </div>
        </div>
        <div v-if="orders.length === 0" class="py-20 text-center opacity-20">
          <History class="w-12 h-12 mx-auto mb-4" />
          <p class="text-[10px] font-black uppercase tracking-widest">Historique Vide</p>
        </div>
      </div>
    </div>

    <!-- Block 2: Mini-Cart (Current Session) -->
    <div v-show="sidebarMode === 'cart'" class="bg-white dark:bg-amani-dark-surface rounded-xl p-8 shadow-2xl border border-slate-100 dark:border-amani-dark-border flex-1 flex flex-col relative overflow-hidden">
      <!-- Aesthetic background -->
      <div class="absolute bottom-0 left-0 w-32 h-32 bg-[#f67043]/5 rounded-full blur-2xl -ml-10 -mb-10"></div>

      <div class="flex items-center justify-between mb-8 relative z-10">
        <h3 class="text-[11px] font-black uppercase tracking-[0.2em] text-[#f67043] flex items-center gap-3">
          <div class="w-8 h-8 bg-[#f67043]/10 rounded-xl flex items-center justify-center">
            <ShoppingCart class="w-4 h-4" />
          </div>
          Panier Actuel
        </h3>
        <span class="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-[9px] font-black uppercase">{{ allItemsCount }} Items</span>
      </div>

      <div class="flex-1 overflow-y-auto custom-scrollbar space-y-3 pr-1 relative z-10">
         <!-- Products -->
         <div v-for="item in cartItems" :key="item.id" class="flex items-center gap-4 p-3 bg-slate-50 dark:bg-slate-900/40 rounded-xl group border border-transparent hover:border-[#f67043]/20 transition-all">
            <div class="w-10 h-10 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center shrink-0 shadow-sm">
               <Package class="w-5 h-5 text-slate-400 group-hover:text-[#f67043] transition-colors" />
            </div>
            <div class="flex-1 min-w-0">
               <p class="text-[11px] font-black uppercase truncate text-slate-800 dark:text-white">{{ item.name }}</p>
               <p class="text-[9px] font-bold text-slate-400 mt-1">
                 <span class="text-[#3F5EB5]">{{ item.quantity }}</span> x {{ item.priceAjuste }}$
               </p>
            </div>
            <button @click="$emit('remove-item', item, 'product')" class="w-8 h-8 rounded-lg flex items-center justify-center text-slate-300 hover:text-rose-500 hover:bg-rose-50 transition-all opacity-0 group-hover:opacity-100">
               <Trash2 class="w-4 h-4" />
            </button>
         </div>

         <!-- Services -->
         <div v-for="item in cartSItems" :key="item.id" class="flex items-center gap-4 p-3 bg-[#3F5EB5]/5 rounded-xl group border border-transparent hover:border-[#3F5EB5]/20 transition-all">
            <div class="w-10 h-10 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center shrink-0 shadow-sm">
               <Settings class="w-5 h-5 text-[#3F5EB5]" />
            </div>
            <div class="flex-1 min-w-0">
               <p class="text-[11px] font-black uppercase truncate text-slate-800 dark:text-white">{{ item.libele }}</p>
               <p class="text-[9px] font-bold text-slate-400 mt-1">Service • {{ item.priceAjuste }}$</p>
            </div>
            <button @click="$emit('remove-item', item, 'service')" class="w-8 h-8 rounded-lg flex items-center justify-center text-slate-300 hover:text-rose-500 hover:bg-rose-50 transition-all opacity-0 group-hover:opacity-100">
               <Trash2 class="w-4 h-4" />
            </button>
         </div>

         <div v-if="allItemsCount === 0" class="py-20 text-center opacity-20">
            <ShoppingCart class="w-12 h-12 mx-auto mb-4" />
            <p class="text-[10px] font-black uppercase tracking-widest">Le Panier est Vide</p>
         </div>
      </div>

      <div class="pt-6 border-t border-slate-100 dark:border-slate-800 mt-6 relative z-10">
         <div class="flex justify-between items-end">
            <div>
              <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Sous-total</p>
              <p class="text-3xl font-black text-[#3F5EB5] dark:text-white tracking-tighter">{{ grandTotal?.toLocaleString() }}<span class="text-sm ml-1">$</span></p>
            </div>
            <button v-if="allItemsCount > 0" @click="$emit('view-cart')" class="px-6 py-3 bg-[#f67043] text-white rounded-xl text-[10px] font-black uppercase shadow-lg shadow-[#f67043]/20 hover:scale-105 active:scale-95 transition-all">
               Régler
            </button>
         </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { History, ShoppingCart, Trash2, Package, Settings, X } from 'lucide-vue-next';

const props = defineProps({
  orders: Array,
  cartItems: Array,
  cartSItems: Array,
  cartAItems: Array,
  grandTotal: Number
});

const sidebarMode = ref('cart');

const allItemsCount = computed(() => {
  return (props.cartItems?.length || 0) + (props.cartSItems?.length || 0) + (props.cartAItems?.length || 0);
});

defineEmits(['remove-item', 'view-cart', 'select-order']);
</script>
