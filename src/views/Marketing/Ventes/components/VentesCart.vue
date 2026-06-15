<template>
    <div class="flex flex-col gap-6 animate-in slide-up duration-500 font-inter">
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <!-- Items Table -->
            <div class="lg:col-span-2 space-y-6">
                <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-2xl overflow-hidden">
                    <div class="p-6 border-b border-slate-50 dark:border-slate-800 flex justify-between items-center bg-slate-50/30 dark:bg-slate-800/30">
                        <h3 class="text-xs font-black uppercase tracking-widest text-amani-primary dark:text-white flex items-center gap-3 font-poppins">
                            <ShoppingCart class="w-4 h-4 text-amani-accent" /> Votre Panier
                        </h3>
                        <span class="px-4 py-1.5 bg-amani-primary/10 dark:bg-amani-accent/10 text-amani-primary dark:text-amani-accent rounded-xl text-[10px] font-black uppercase border border-amani-primary/5">
                            {{ totalItems }} Articles
                        </span>
                    </div>

                    <div class="overflow-x-auto">
                        <table class="w-full text-left border-collapse">
                            <thead>
                                <tr class="text-[9px] font-black uppercase text-slate-400 tracking-[0.2em] bg-slate-50/10 border-b border-slate-100 dark:border-slate-800 font-poppins">
                                    <th class="p-6">Désignation</th>
                                    <th class="p-6 text-center">Qté</th>
                                    <th class="p-6 text-right">P.U</th>
                                    <th class="p-6 text-right">Total</th>
                                    <th class="p-6 text-center"></th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-slate-50 dark:divide-slate-800 font-black">
                                <!-- Products -->
                                <tr v-for="item in cartItems" :key="'p-'+item.id" class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all">
                                    <td class="p-6 flex items-center gap-4">
                                        <div class="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-1">
                                            <img :src="item.image" class="w-full h-full object-cover rounded-xl" />
                                        </div>
                                        <div>
                                            <p class="text-[11px] font-black uppercase text-amani-primary dark:text-white leading-none font-poppins">{{ item.name }}</p>
                                            <p class="text-[8px] font-black text-slate-400 uppercase tracking-widest mt-2">Produit Physique</p>
                                        </div>
                                    </td>
                                    <td class="p-6 text-center">
                                        <input type="number" v-model.number="item.quantity" class="w-14 h-10 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-center text-xs font-black dark:text-white shadow-inner outline-none focus:ring-1 focus:ring-amani-primary" />
                                    </td>
                                    <td class="p-6 text-right">
                                         <div class="flex flex-col items-end gap-1">
                                             <input 
                                                 type="number" 
                                                 v-model.number="item.priceAjuste"
                                                 class="w-20 h-8 px-2 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl text-[10px] font-black text-right outline-none focus:ring-1 focus:ring-amani-accent dark:text-white"
                                             />
                                             <p class="text-[8px] text-slate-400">Initial: ${{ item.priceInitial }}</p>
                                         </div>
                                     </td>
                                     <td class="p-6 text-right font-black text-amani-primary dark:text-amani-accent text-sm font-poppins">${{ (item.priceAjuste * item.quantity).toLocaleString() }}</td>
                                     <td class="p-6 text-center">
                                         <button @click="$emit('removeItem', item, 'product')" class="p-2 text-slate-300 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-xl transition-all"><Trash2 class="w-4 h-4" /></button>
                                     </td>
                                 </tr>
                                  <!-- Services -->
                                  <tr v-for="s in cartSItems" :key="'s-'+s.id" class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all">
                                      <td class="p-6">
                                          <div class="flex items-center gap-4">
                                              <div class="w-10 h-10 rounded-xl bg-amani-accent/10 border border-amani-accent/10 flex items-center justify-center">
                                                  <Cogs class="w-5 h-5 text-amani-accent" />
                                              </div>
                                              <div>
                                                  <p class="text-[11px] font-black uppercase text-amani-primary dark:text-white leading-none font-poppins">{{ s.libele || s.name }}</p>
                                                  <p class="text-[8px] font-black text-amani-accent uppercase tracking-widest mt-1">{{ s.type || s.category }}</p>
                                              </div>
                                          </div>
                                          <div class="mt-2 flex flex-wrap gap-1.5 text-[8px] text-slate-400">
                                              <span class="px-2 py-0.5 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded font-bold uppercase">{{ s.modeVente === 'produit' ? 'Vente' : 'Alouage' }}</span>
                                              <span v-if="s.agents > 0 && s.modeVente !== 'produit'" class="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded">{{ s.agents }} prest.</span>
                                              <span v-if="s.duree > 0 && s.modeVente !== 'produit'" class="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded">{{ s.duree }} {{ s.dureeUnite }}</span>
                                              <span v-if="s.unite !== 'FORFAIT'" class="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded">/{{ s.unite }}</span>
                                          </div>
                                          <div v-if="s.facteurs?.length" class="mt-1.5 flex flex-wrap gap-1">
                                              <span v-for="f in s.facteurs" :key="f.key"
                                                class="px-2 py-0.5 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded text-[7px] font-bold uppercase">
                                                {{ f.key }}: {{ f.value }}
                                              </span>
                                          </div>
                                      </td>
                                      <td class="p-6 text-center">
                                          <input type="number" v-model.number="s.quantity" class="w-14 h-10 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-center text-xs font-black dark:text-white shadow-inner outline-none focus:ring-1 focus:ring-amani-primary" />
                                      </td>
                                      <td class="p-6 text-right">
                                          <div class="flex flex-col items-end gap-1">
                                              <input 
                                                  type="number" 
                                                  v-model.number="s.priceAjuste"
                                                  class="w-20 h-8 px-2 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl text-[10px] font-black text-right outline-none focus:ring-1 focus:ring-amani-accent dark:text-white"
                                              />
                                              <p class="text-[8px] text-slate-400">Initial: ${{ s.priceInitial }}</p>
                                          </div>
                                      </td>
                                      <td class="p-6 text-right font-black text-amani-primary dark:text-amani-accent text-sm font-poppins">${{
                                        s.modeVente === 'produit'
                                          ? ((s.priceAjuste || 0) * (s.quantity || 1)).toLocaleString()
                                          : ((s.priceAjuste || 0) * (s.quantity || 1) * (s.agents || 1) * (s.duree || 1)).toLocaleString()
                                      }}</td>
                                     <td class="p-6 text-center">
                                         <div class="flex gap-1 justify-center">
                                             <button @click="$emit('configureItem', s)" class="p-2 text-slate-300 hover:text-amani-primary dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all"><Edit class="w-4 h-4" /></button>
                                             <button @click="$emit('removeItem', s, 'service')" class="p-2 text-slate-300 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-xl transition-all"><Trash2 class="w-4 h-4" /></button>
                                         </div>
                                     </td>
                                 </tr>

                                <!-- Assets (Immobilier) -->
                                <tr v-for="a in cartAItems" :key="'a-'+a.id" class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all">
                                    <td class="p-6">
                                        <div class="flex items-center gap-4">
                                            <div class="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-1">
                                                <img :src="a.image" class="w-full h-full object-cover rounded-xl" />
                                            </div>
                                            <div>
                                                <p class="text-[11px] font-black uppercase text-amani-primary dark:text-white leading-none font-poppins">{{ a.name }}</p>
                                                <p class="text-[8px] font-black text-amani-primary uppercase tracking-widest mt-2">Louage d'Actif</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td class="p-6 text-center">
                                        <input type="number" v-model.number="a.quantity" class="w-14 h-10 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-center text-xs font-black dark:text-white shadow-inner outline-none focus:ring-1 focus:ring-amani-primary" />
                                    </td>
                                    <td class="p-6 text-right">
                                        <div class="flex flex-col items-end gap-1">
                                            <input 
                                                type="number" 
                                                v-model.number="a.priceAjuste"
                                                class="w-20 h-8 px-2 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl text-[10px] font-black text-right outline-none focus:ring-1 focus:ring-amani-accent dark:text-white"
                                            />
                                            <p class="text-[8px] text-slate-400">Initial: ${{ a.priceInitial }}/{{ a.unite }}</p>
                                        </div>
                                    </td>
                                    <td class="p-6 text-right font-black text-amani-primary dark:text-amani-accent text-sm font-poppins">${{ (a.priceAjuste * a.quantity).toLocaleString() }}</td>
                                    <td class="p-6 text-center">
                                        <button @click="$emit('removeAsset', a)" class="p-2 text-slate-300 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-xl transition-all"><Trash2 class="w-4 h-4" /></button>
                                    </td>
                                </tr>

                                <tr v-if="totalItems === 0">
                                    <td colspan="5" class="p-12 text-center opacity-20">
                                        <ShoppingCart class="w-16 h-16 mx-auto mb-6 text-slate-400" />
                                        <p class="text-xs font-black uppercase tracking-widest font-poppins">Le panier est désespérément vide</p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <!-- Checkout Summary -->
            <div class="space-y-6">
                <!-- Client Card -->
                <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl p-6 border border-white dark:border-slate-800 shadow-2xl">
                    <h3 class="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-3 font-poppins">
                        <User class="w-4 h-4" /> Client du Dossier
                    </h3>
                    
                    <div v-if="client.nom" class="p-5 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 group relative overflow-hidden">
                        <div class="absolute top-0 right-0 w-24 h-24 bg-amani-primary/5 rounded-full blur-2xl -mr-12 -mt-12"></div>
                        <h4 class="text-lg font-black uppercase tracking-tighter text-amani-primary dark:text-white leading-none mb-2 font-poppins">{{ client.nom }}</h4>
                        <p class="text-[9px] font-bold text-slate-400 uppercase mb-4">{{ client.email }}</p>
                        <div class="grid grid-cols-2 gap-4 text-[9px] font-black uppercase">
                            <div class="text-slate-400">Tel: <span class="text-amani-primary dark:text-white">{{ client.telephone }}</span></div>
                            <div class="text-slate-400">Loc: <span class="text-amani-primary dark:text-white">{{ client.adresse }}</span></div>
                        </div>

                        <!-- Credit Info -->
                        <div v-if="client.creditLimit > 0" class="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700 grid grid-cols-3 gap-3">
                            <div class="text-center p-2 bg-white dark:bg-slate-900 rounded-xl">
                                <p class="text-[7px] font-black uppercase text-slate-400 tracking-widest">Plafond</p>
                                <p class="text-sm font-black text-amani-primary dark:text-white font-poppins">${{ (client.creditLimit || 0).toLocaleString() }}</p>
                            </div>
                            <div class="text-center p-2 bg-white dark:bg-slate-900 rounded-xl">
                                <p class="text-[7px] font-black uppercase text-slate-400 tracking-widest">Utilisé</p>
                                <p class="text-sm font-black text-amber-500 font-poppins">${{ (client.creditBalance || 0).toLocaleString() }}</p>
                            </div>
                            <div class="text-center p-2 bg-white dark:bg-slate-900 rounded-xl">
                                <p class="text-[7px] font-black uppercase text-slate-400 tracking-widest">Disponible</p>
                                <p class="text-sm font-black font-poppins" :class="creditDisponible > 0 ? 'text-emerald-500' : 'text-rose-500'">${{ (creditDisponible || 0).toLocaleString() }}</p>
                            </div>
                        </div>
                    </div>
                    <div v-else class="p-8 text-center border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-xl bg-slate-50/50 dark:bg-slate-800/30">
                        <UserIcon class="w-8 h-8 text-slate-200 dark:text-slate-700 mx-auto mb-3" />
                        <p class="text-[10px] font-black uppercase text-slate-300">Aucun client assigné</p>
                    </div>

                    <!-- Client Edit Inputs -->
                    <div class="mt-6 space-y-3 pt-6 border-t border-slate-100 dark:border-slate-800">
                        <div class="grid grid-cols-2 gap-3">
                            <!-- eslint-disable-next-line vue/no-mutating-props -->
                            <input v-model="client.nom" placeholder="Nom/Entreprise" class="w-full h-10 px-4 bg-slate-50 dark:bg-slate-800 rounded-xl text-[10px] font-black uppercase outline-none dark:text-white focus:ring-1 focus:ring-amani-accent" />
                            <!-- eslint-disable-next-line vue/no-mutating-props -->
                            <input v-model="client.email" placeholder="Email" class="w-full h-10 px-4 bg-slate-50 dark:bg-slate-800 rounded-xl text-[10px] font-black uppercase outline-none dark:text-white focus:ring-1 focus:ring-amani-accent" />
                            <!-- eslint-disable-next-line vue/no-mutating-props -->
                            <input v-model="client.telephone" placeholder="Téléphone" class="w-full h-10 px-4 bg-slate-50 dark:bg-slate-800 rounded-xl text-[10px] font-black uppercase outline-none dark:text-white focus:ring-1 focus:ring-amani-accent" />
                            <!-- eslint-disable-next-line vue/no-mutating-props -->
                            <input v-model="client.adresse" placeholder="Adresse" class="w-full h-10 px-4 bg-slate-50 dark:bg-slate-800 rounded-xl text-[10px] font-black uppercase outline-none dark:text-white focus:ring-1 focus:ring-amani-accent" />
                        </div>
                    </div>
                </div>

                <!-- Payment Summary -->
                <div class="bg-amani-primary p-6 rounded-xl shadow-2xl shadow-amani-primary/30 relative overflow-hidden group">
                    <div class="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000"></div>
                    
                    <div class="space-y-6 relative z-10">
                        <div class="flex justify-between items-center border-b border-white/10 pb-4">
                            <p class="text-[10px] font-black uppercase text-white/40 tracking-widest">Sous-total HT</p>
                            <p class="text-xl font-black font-poppins text-white">${{ grandTotal.toLocaleString() }}</p>
                        </div>

                        <div class="space-y-4">
                            <p class="text-[10px] font-black uppercase text-white/40 tracking-widest text-center">Type de Règlement</p>
                            <div class="grid grid-cols-2 gap-3">
                                <button 
                                    @click="$emit('setCredit', 'total')"
                                    :disabled="creditExceeded"
                                    :class="creditTotal ? 'bg-amani-accent text-white shadow-xl scale-105 border-transparent' : 'bg-white/5 text-white/40 hover:bg-white/10 border-white/10'"
                                    class="py-4 rounded-xl text-[9px] font-black uppercase transition-all border flex items-center justify-center gap-2 font-poppins disabled:opacity-20 disabled:cursor-not-allowed"
                                >
                                    <CreditCard class="w-4 h-4" /> Crédit Total
                                </button>
                                <button 
                                    @click="$emit('setCredit', 'partiel')"
                                    :disabled="creditExceeded"
                                    :class="creditPartiel ? 'bg-amani-accent text-white shadow-xl scale-105 border-transparent' : 'bg-white/5 text-white/40 hover:bg-white/10 border-white/10'"
                                    class="py-4 rounded-xl text-[9px] font-black uppercase transition-all border flex items-center justify-center gap-2 font-poppins disabled:opacity-20 disabled:cursor-not-allowed"
                                >
                                    <Zap class="w-4 h-4" /> Partiel
                                </button>
                            </div>
                            <div v-if="creditExceeded && (creditTotal || creditPartiel)" 
                                 class="p-3 bg-rose-500/20 border border-rose-500/30 rounded-xl text-center">
                                <p class="text-[9px] font-black uppercase text-rose-300">
                                    ⚠ Le montant dépasse le crédit disponible (${{ creditDisponible.toLocaleString() }})
                                </p>
                            </div>
                        </div>

                        <div v-if="creditPartiel" class="space-y-2 animate-in zoom-in duration-300">
                            <label class="text-[10px] font-black uppercase text-white/40 ml-4 tracking-widest">Dette Partielle ($)</label>
                            <input 
                                type="number" 
                                :value="dettePartielle"
                                @input="$emit('update:dettePartielle', ($event.target as HTMLInputElement).value)"
                                class="w-full h-12 bg-white/5 border border-white/10 rounded-xl px-6 text-sm font-black outline-none focus:bg-white/10 transition-all text-white" 
                            />
                        </div>

                        <div class="space-y-2">
                             <label class="text-[10px] font-black uppercase text-white/40 ml-4 tracking-widest">Montant Reçu ($)</label>
                             <input 
                                type="number" 
                                :value="montantRecu"
                                @input="$emit('update:montantRecu', ($event.target as HTMLInputElement).value)"
                                :disabled="creditTotal"
                                class="w-full h-16 bg-white/[0.1] border-2 border-transparent focus:border-amani-accent rounded-xl px-6 text-2xl font-black outline-none transition-all text-white disabled:opacity-20 font-poppins" 
                            />
                        </div>

                        <div class="pt-6 mt-6 border-t border-white/10 space-y-4">
                            <div v-if="resteAPayer > 0" class="flex justify-between items-center text-rose-300">
                                <p class="text-[10px] font-black uppercase tracking-widest">Reste à payer</p>
                                <p class="text-xl font-black font-poppins">${{ resteAPayer.toLocaleString() }}</p>
                            </div>
                            <div v-if="remboursement > 0" class="flex justify-between items-center text-emerald-300">
                                <p class="text-[10px] font-black uppercase tracking-widest">Remboursement</p>
                                <p class="text-xl font-black font-poppins">${{ remboursement.toLocaleString() }}</p>
                            </div>
                            
                            <div class="flex flex-col gap-4 pt-4">
                                <div class="flex justify-between items-end">
                                    <div>
                                        <p class="text-[10px] font-black uppercase text-white/40 tracking-widest leading-none mb-2">Total Net Dû</p>
                                        <p class="text-4xl font-black tracking-tighter leading-none font-poppins text-white">${{ totalAPayer.toLocaleString() }}</p>
                                    </div>
                                </div>
                                <button 
                                    @click="$emit('generate')"
                                    :disabled="!canGenerate || resteAPayer > 0"
                                    class="w-full py-6 bg-white text-amani-primary rounded-xl text-xs font-black uppercase shadow-2xl hover:bg-slate-50 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-20 flex items-center justify-center gap-3 font-poppins"
                                >
                                    <FileCheck class="w-6 h-6" /> Valider l'Encaissement
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue';
import { 
    ShoppingCart, Trash2, Edit, User, User as UserIcon, 
    CreditCard, Zap, FileCheck, Settings as Cogs
} from 'lucide-vue-next';

interface CartProductItem {
    id: number | string;
    image: string;
    name: string;
    quantity: number;
    priceAjuste: number;
    priceInitial: number;
}

interface CartServiceItem {
    id: number | string;
    libele?: string;
    name?: string;
    type?: string;
    category?: string;
    modeVente?: string;
    agents?: number;
    duree?: number;
    dureeUnite?: string;
    unite?: string;
    facteurs?: { key: string; value: string }[];
    quantity: number;
    priceAjuste: number;
    priceInitial?: number;
}

interface CartAssetItem {
    id: number | string;
    image: string;
    name: string;
    quantity: number;
    priceAjuste: number;
    priceInitial: number;
    unite: string;
}

defineProps({
    cartItems: { type: Array as PropType<CartProductItem[]>, default: () => [] },
    cartSItems: { type: Array as PropType<CartServiceItem[]>, default: () => [] },
    cartAItems: { type: Array as PropType<CartAssetItem[]>, default: () => [] },
    totalItems: Number,
    grandTotal: Number,
    totalAPayer: Number,
    resteAPayer: Number,
    remboursement: Number,
    client: Object,
    creditTotal: Boolean,
    creditPartiel: Boolean,
    dettePartielle: Number,
    montantRecu: Number,
    canGenerate: Boolean,
    creditDisponible: { type: Number, default: 0 },
    creditExceeded: { type: Boolean, default: false },
});

defineEmits([
    'removeItem', 'removeAsset', 'configureItem', 'setCredit', 
    'update:dettePartielle', 'update:montantRecu', 'generate'
]);
</script>

<style scoped>
input::-webkit-outer-spin-button,
input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
</style>
