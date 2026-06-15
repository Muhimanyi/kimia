<template>
   <AdminLayout>
      <div class="min-h-screen bg-slate-50 dark:bg-amani-dark-bg p-4 lg:p-6 space-y-8 animate-in fade-in duration-500">

    <div class="relative group">
      <div
        class="absolute -inset-1 bg-gradient-to-r from-amani-primary to-amani-accent rounded-xl blur opacity-10 group-hover:opacity-20 transition duration-1000">
      </div>
      <div
        class="relative bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl p-6 rounded-xl border border-white dark:border-slate-800 shadow-2xl space-y-6 overflow-hidden">
        <div class="absolute top-0 right-0 w-64 h-64 bg-amani-primary/5 rounded-xl -mr-32 -mt-32 transition-transform group-hover:scale-110 duration-1000"></div>

        <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 relative z-10">
          <div class="flex items-center gap-6">
            <div
              class="p-5 bg-amani-primary text-white rounded-xl shadow-2xl rotate-3 group-hover:rotate-0 transition-transform duration-500 flex items-center justify-center">
              <ShoppingCart class="w-8 h-8 drop-shadow-lg" />
            </div>
            <div class="text-left">
              <h1
                class="text-4xl font-black uppercase tracking-tighter text-amani-primary dark:text-white leading-none font-poppins">
                Commande <span class="text-amani-accent">Client</span>
              </h1>
              <p class="text-[11px] font-black text-slate-400 uppercase tracking-[0.4em] mt-4 flex items-center gap-2">
                <span class="w-2 h-2 bg-amani-accent rounded-full animate-pulse"></span>
                Logistique & Ventes Directes
              </p>
            </div>
          </div>

          <div class="flex flex-wrap gap-4 items-center">
            <div
              class="bg-white/80 dark:bg-slate-800/80 px-8 py-5 rounded-xl border border-slate-100 dark:border-slate-700 shadow-xl group/stat hover:-translate-y-1 transition-all">
              <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Net HT</p>
              <p class="text-3xl font-black text-amani-primary dark:text-amani-accent tracking-tighter font-poppins">
                {{ orderTotal.toLocaleString() }} <span class="text-sm ml-1">$</span>
              </p>
            </div>
            <button @click="validateOrder" :disabled="!isOrderValid"
              class="px-10 py-6 bg-amani-primary text-white rounded-xl text-[11px] font-black uppercase tracking-[0.2em] hover:bg-amani-primary/90 hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-amani-primary/20 disabled:opacity-20 flex items-center gap-3 font-poppins">
              <FileCheck class="w-5 h-5" /> Confirmer la Commande
            </button>
          </div>
        </div>
      </div>
    </div>

         <div class="grid grid-cols-12 gap-4">

            <div class="col-span-full lg:col-span-4 space-y-8">

               <div
                  class="bg-white dark:bg-amani-dark-surface rounded-xl p-6 shadow-xl border border-slate-100 dark:border-amani-dark-border">
                  <div class="flex items-center gap-2 border-b border-slate-50 dark:border-amani-dark-border pb-6 mb-6">
                     <div class="p-2 bg-blue-50 dark:bg-amani-accent/10 rounded-xl">
                        <User class="w-5 h-5 text-amani-primary dark:text-amani-accent" />
                     </div>
                     <h4 class="text-[11px] font-black uppercase  tracking-widest text-slate-400">Identification
                     </h4>
                  </div>

                  <div class="space-y-6">
                     <ClientSelector 
                        v-model="orderData.clientId" 
                        :clients="clients" 
                        @created="handleClientCreated"
                     />

                     <div class="group">
                        <label
                           class="text-[10px] font-black uppercase  text-slate-400 ml-4 mb-2 block group-focus-within:text-amani-primary dark:group-focus-within:text-amani-accent transition-colors">Référence
                           Commande (PO#)</label>
                        <input type="text" v-model="orderData.customerRef" placeholder="Ex: CMD-2024-001"
                           class="w-full h-16 px-6 bg-slate-50 dark:bg-amani-dark-bg border-2 border-transparent focus:border-amani-primary dark:focus:border-amani-accent focus:bg-white dark:focus:bg-amani-dark-surface rounded-xl text-xs font-black uppercase  outline-none transition-all dark:text-white" />
                     </div>
                  </div>
               </div>

               <div
                  class="bg-amani-primary dark:bg-amani-dark-surface text-white rounded p-6 shadow-2xl relative overflow-hidden">
                  <div class="absolute top-0 right-0 w-32 h-32 bg-amani-accent/10 rounded-full blur-3xl"></div>

                  <div class="flex items-center gap-3 border-b border-white/10 pb-6 mb-8">
                     <Globe class="w-5 h-5 text-blue-400 dark:text-amani-accent" />
                     <h4 class="text-[11px] font-black uppercase  tracking-widest text-white/40">Logistique
                        Internationnale</h4>
                  </div>

                  <div class="space-y-8 relative z-10">
                     <div class="space-y-4">
                        <label class="text-[10px] font-black uppercase  text-white/30 ml-4 tracking-widest">Incoterm
                           Sélectionné</label>
                        <div class="grid grid-cols-3 gap-2">
                           <button v-for="inc in incoterms" :key="inc" @click="orderData.incoterm = inc"
                              :class="[orderData.incoterm === inc ? 'bg-white text-amani-primary dark:text-amani-accent shadow-xl scale-105' : 'bg-white/5 text-white/40 hover:bg-white/10 hover:text-white']"
                              class="py-3 px-1 rounded-xl text-[10px] font-black uppercase  transition-all border border-white/5">
                              {{ inc }}
                           </button>
                        </div>
                     </div>

                     <div class="group">
                        <label class="text-[10px] font-black uppercase  text-white/30 ml-4 mb-2 block">Lieu de
                           Livraison</label>
                        <div class="relative">
                           <MapPin
                              class="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-400 dark:text-amani-accent" />
                           <input type="text" v-model="orderData.deliveryPlace" placeholder="Destination finale..."
                              class="w-full h-14 pl-12 pr-6 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase  outline-none focus:bg-white/10 focus:border-blue-400/50 dark:focus:border-amani-accent/50 transition-all text-white placeholder:text-white/20" />
                        </div>
                     </div>

                     <div class="p-6 bg-white/5 rounded-xl border border-white/10 backdrop-blur-sm">
                        <p
                           class="text-[9px] font-black text-blue-400 dark:text-amani-accent uppercase  mb-2 flex items-center gap-2">
                           <Info class="w-3 h-3" /> Note {{ orderData.incoterm }}
                        </p>
                        <p class="text-[10px] text-white/50 font-medium leading-relaxed ">
                           {{ getIncotermDescription(orderData.incoterm) }}
                        </p>
                     </div>
                  </div>
               </div>
            </div>

            <div class="col-span-full lg:col-span-8 space-y-6">
               <div
                  class="bg-white dark:bg-amani-dark-surface rounded-xl shadow-xl border border-slate-100 dark:border-amani-dark-border overflow-hidden">

                  <div
                     class="p-6 border-b border-slate-50 dark:border-amani-dark-border flex justify-between items-center bg-slate-50/50 dark:bg-amani-dark-bg/50">
                     <h4 class="text-xs font-black uppercase  tracking-[0.2em] text-amani-primary dark:text-white">
                        Détails de l'expédition
                     </h4>
                     <div
                        class="flex items-center gap-2 px-4 py-2 bg-amani-primary/10 dark:bg-amani-accent/10 text-amani-primary dark:text-amani-accent rounded-full">
                        <span class="text-[10px] font-black uppercase tracking-tighter">{{ orderItems.length }}
                           Articles</span>
                     </div>
                  </div>

                  <div class="overflow-x-auto">
                     <table class="w-full text-left border-collapse">
                        <thead>
                           <tr
                              class="text-slate-400 text-[10px] font-black uppercase  tracking-widest bg-slate-50/30 dark:bg-amani-dark-surface-hover/30 border-b border-slate-100 dark:border-amani-dark-border">
                              <th class="p-6">Produit / Service</th>
                              <th class="p-6 text-center">Quantité</th>
                              <th class="p-6 text-right">Prix Unitaire</th>
                              <th class="p-6 text-right">Montant Total</th>
                              <th class="p-6 text-center">
                                 <Trash2 class="w-4 h-4 mx-auto opacity-20" />
                              </th>
                           </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-50 dark:divide-amani-dark-border">

                           <tr class="bg-blue-50/20 dark:bg-amani-dark-surface-hover/20 transition-colors">
                              <td class="p-6">
                                  <ProductSelector 
                                     v-model="newItem.id" 
                                     :products="availableProducts"
                                     @created="handleProductCreated"
                                  />
                              </td>
                              <td class="p-6 text-center">
                                 <input type="number" v-model.number="newItem.qty"
                                    class="w-24 py-4 bg-white dark:bg-amani-dark-bg border-2 border-transparent focus:border-blue-500 dark:focus:border-amani-accent rounded-xl text-center text-sm font-black  outline-none shadow-sm dark:text-white" />
                              </td>
                              <td class="p-6 text-right">
                                 <div class="relative inline-block">
                                    <input type="number" v-model.number="newItem.price"
                                       class="w-32 py-4 px-4 bg-white dark:bg-amani-dark-bg border-2 border-transparent focus:border-blue-500 dark:focus:border-amani-accent rounded-xl text-right text-sm font-black  outline-none shadow-sm dark:text-white" />
                                    <span
                                       class="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-slate-300 font-bold">$</span>
                                 </div>
                              </td>
                              <td class="p-6 text-right">
                                 <button @click="addItem" :disabled="!isItemValid"
                                    class="px-8 py-4 bg-amani-primary dark:bg-amani-accent text-white rounded-xl text-[10px] font-black uppercase  shadow-lg shadow-amani-primary/20 dark:shadow-amani-accent/20 hover:scale-105 active:scale-95 transition-all disabled:opacity-20 flex items-center gap-2 mx-auto">
                                    <Plus class="w-4 h-4" /> Ajouter
                                 </button>
                              </td>
                              <td></td>
                           </tr>

                           <tr v-for="(item, idx) in orderItems" :key="idx"
                              class="group hover:bg-slate-50 dark:hover:bg-amani-dark-surface-hover/40 transition-all">
                              <td class="p-6">
                                 <div>
                                    <p
                                       class="text-[12px] font-black uppercase  text-amani-primary dark:text-white leading-tight mb-1">
                                       {{ item.name }}</p>
                                    <p class="text-[9px] font-black text-slate-400 uppercase  tracking-widest">
                                       SKU: {{ item.id }}</p>
                                 </div>
                              </td>
                              <td class="p-6 text-center">
                                 <span
                                    class="px-5 py-3 bg-slate-100 dark:bg-amani-dark-surface-hover rounded-xl font-black  text-sm text-amani-primary dark:text-amani-accent">
                                    {{ item.qty }} <span class="text-[10px] ml-1 uppercase text-slate-400">{{ item.unit
                                       || 'U' }}</span>
                                 </span>
                              </td>
                              <td class="p-6 text-right font-black  text-slate-500 dark:text-gray-400 text-sm">
                                 {{ item.price.toLocaleString() }} $
                              </td>
                              <td class="p-6 text-right">
                                 <div
                                    class="px-6 py-4 bg-slate-900 dark:bg-amani-dark-bg text-white dark:text-amani-accent rounded-xl text-right font-black  text-xs shadow-xl min-w-[140px] dark:border dark:border-amani-dark-border">
                                    {{ (item.qty * item.price).toLocaleString() }} $
                                 </div>
                              </td>
                              <td class="p-6 text-center">
                                 <button @click="removeItem(idx)"
                                    class="p-3 text-slate-300 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-amani-accent/10 dark:hover:text-amani-accent rounded-xl transition-all">
                                    <X class="w-5 h-5" />
                                 </button>
                              </td>
                           </tr>

                           <tr v-if="orderItems.length === 0">
                              <td colspan="5" class="p-6 text-center">
                                 <div
                                    class="w-24 h-24 bg-slate-50 dark:bg-amani-dark-bg rounded-full flex items-center justify-center mx-auto mb-6 opacity-50 border border-transparent dark:border-amani-dark-border">
                                    <ShoppingCart class="w-10 h-10 text-slate-300" />
                                 </div>
                                 <p class="text-[10px] font-black uppercase  text-slate-300 tracking-[0.4em]">Le
                                    panier est vide</p>
                              </td>
                           </tr>
                        </tbody>
                     </table>
                  </div>

                  <div
                     class="p-6 bg-slate-900 dark:bg-amani-dark-bg text-white flex flex-col md:flex-row justify-between items-center gap-6 relative overflow-hidden">
                     <div
                        class="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/5 dark:bg-amani-accent/5 rounded-full blur-3xl">
                     </div>

                     <div class="flex items-center gap-6 relative z-10">
                        <div>
                           <p class="text-[9px] font-black uppercase  text-white/30 mb-2 tracking-widest">Nombre
                              d'items</p>
                           <p class="text-4xl font-black  leading-none text-blue-400 dark:text-amani-accent">{{
                              orderItems.length }}</p>
                        </div>
                        <div class="h-12 w-[1px] bg-white/10 hidden md:block"></div>
                        <div>
                           <p class="text-[9px] font-black uppercase  text-white/30 mb-2 tracking-widest">Total
                              Global HT</p>
                           <p class="text-5xl font-black  leading-none tracking-tighter dark:text-white">
                              {{ orderTotal.toLocaleString() }} <span
                                 class="text-xl text-blue-500 dark:text-amani-accent">$</span>
                           </p>
                        </div>
                     </div>

                     <button @click="validateOrder" :disabled="!isOrderValid"
                        class="w-full md:w-80 py-7 bg-blue-600 dark:bg-amani-accent hover:bg-blue-500 dark:hover:bg-amani-accent-hover text-white rounded-xl text-[11px] font-black uppercase  shadow-[0_20px_50px_rgba(37,99,235,0.3)] dark:shadow-[0_20px_50px_rgba(246,112,67,0.3)] hover:scale-105 transition-all active:scale-95 flex items-center justify-center gap-4 group disabled:opacity-20 disabled:grayscale">
                        <FileCheck class="w-6 h-6 transition-transform group-hover:rotate-12" /> Finaliser
                        l'enregistrement
                     </button>
                  </div>
               </div>
            </div>

         </div>
      </div>
   </AdminLayout>
</template>

<script setup>
import { ref, computed } from 'vue';
import {
   ShoppingCart, FileCheck, User, Globe, MapPin,
   ChevronDown, Plus, Trash2, X, Info
} from 'lucide-vue-next';
import AdminLayout from '@/components/layout/AdminLayout.vue';
import ClientSelector from '@/components/marketing/ClientSelector.vue';
import ProductSelector from '@/components/common/ProductSelector.vue';

// --- DATA SIMULATION ---
const clients = ref([
   { id: 'C-001', name: 'Katanga Mining Sarl', city: 'Lubumbashi' },
   { id: 'C-002', name: 'Lubumbashi Constructions', city: 'Lubumbashi' },
   { id: 'C-003', name: 'Goma Global Trade', city: 'Goma' },
   { id: 'C-004', name: 'Kolwezi Energy Resources', city: 'Kolwezi' }
]);

const incoterms = ['EXW', 'FCA', 'CPT', 'CIP', 'DAT', 'DAP', 'DDP', 'FAS', 'FOB', 'CFR', 'CIF'];

const availableProducts = ref([
   { id: 'HEA-200', name: 'HEA 200 Steel Beams', price: 420 },
   { id: 'CIM-50', name: 'Portland Cement (50kg)', price: 9.5 },
   { id: 'TOL-0.5', name: 'Corrugated Sheets 0.5mm', price: 28 },
   { id: 'LED-100', name: 'LED Floodlight 100W', price: 18.5 }
]);

// --- STATE MANAGEMENT ---
const orderData = ref({
   clientId: "",
   customerRef: "",
   incoterm: "EXW",
   deliveryPlace: ""
});

const orderItems = ref([]);
const newItem = ref({
   id: "",
   name: "",
   qty: 1,
   price: 0
});

// --- LOGIC ---
const handleClientCreated = (newClient) => {
   clients.value.push(newClient);
   orderData.value.clientId = newClient.id;
};

const onProductSelect = () => {
   const prod = availableProducts.value.find(p => p.id === newItem.value.id);
   if (prod) {
      newItem.value.name = prod.name;
      newItem.value.price = prod.price;
   }
};

const handleProductCreated = (newProd) => {
   availableProducts.value.push(newProd);
   newItem.value.id = newProd.id;
   onProductSelect();
};

const isItemValid = computed(() => {
   return newItem.value.id !== "" && newItem.value.qty > 0 && newItem.value.price > 0;
});

const addItem = () => {
   if (!isItemValid.value) return;
   orderItems.value.push({ ...newItem.value });
   // Reset
   newItem.value = { id: "", name: "", qty: 1, price: 0 };
};

const removeItem = (idx) => {
   orderItems.value.splice(idx, 1);
};

const orderTotal = computed(() => {
   return orderItems.value.reduce((acc, item) => acc + (item.qty * item.price), 0);
});

const isOrderValid = computed(() => {
   return orderData.value.clientId !== "" && orderItems.value.length > 0;
});

const getIncotermDescription = (inc) => {
   const descriptions = {
      'EXW': 'Ex Works : Le vendeur met la marchandise à disposition à son usine. L\'acheteur supporte tous les frais de transport.',
      'FOB': 'Free On Board : Le vendeur livre la marchandise à bord du navire. L\'acheteur gère le fret maritime.',
      'CIF': 'Cost, Insurance and Freight : Le vendeur paie le transport et l\'assurance jusqu\'au port de destination.',
      'DDP': 'Delivered Duty Paid : Le vendeur assume tous les risques et frais, y compris le dédouanement et les taxes à destination.',
      'DAP': 'Delivered At Place : Le vendeur livre à l\'adresse convenue, mais l\'acheteur gère le dédouanement import.'
   };
   return descriptions[inc] || 'Condition internationale de vente régissant la répartition des frais et des risques entre acheteur et vendeur.';
};

const validateOrder = () => {
   if (!isOrderValid.value) return;

   const orderId = `BC-${Math.floor(Math.random() * 89999) + 10000}`;
   const clientName = clients.value.find(c => c.id === orderData.value.clientId)?.name || 'Inconnu';
   alert(`Commande ${orderId} validée en condition ${orderData.value.incoterm} pour le client ${clientName}.`);

   // Reset form
   orderData.value = { clientId: "", customerRef: "", incoterm: "EXW", deliveryPlace: "" };
   orderItems.value = [];
};
</script>

<style scoped>
 .animate-in {
  animation: fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
 
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
 
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
