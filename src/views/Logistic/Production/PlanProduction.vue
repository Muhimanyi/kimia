<template>
    <div class="p-8 space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
        
        <!-- Header -->
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
            <div>
                <h1 class="text-4xl font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none">
                    Plan de <span class="text-amani-primary">Production</span>
                </h1>
                <p class="text-[11px] text-slate-400 uppercase font-black tracking-[0.4em] mt-3 font-poppins flex items-center gap-3">
                    <span class="w-2 h-2 bg-amani-primary rounded-full animate-pulse shadow-[0_0_8px_#3F5EB5]"></span>
                    Budget Marketing & Orchestration des flux
                </p>
            </div>
            <div class="flex items-center gap-4">
                <button @click="printPlan" class="w-14 h-14 bg-white dark:bg-slate-800 text-slate-400 rounded-2xl flex items-center justify-center shadow-xl border border-slate-100 dark:border-slate-700 hover:text-amani-primary transition-all active:scale-90">
                    <Printer class="w-6 h-6" />
                </button>
                <button @click="generatePlanFromBudget" 
                    class="px-10 py-5 bg-amani-primary text-white rounded-2xl text-[11px] font-black uppercase tracking-[0.3em] shadow-3xl shadow-amani-primary/20 hover:scale-105 transition-all active:scale-95 flex items-center gap-4 font-poppins">
                    <Calculator class="w-5 h-5" /> Calculer Besoins Stratégiques
                </button>
            </div>
        </div>

        <div class="grid grid-cols-1 xl:grid-cols-3 gap-10">
            <!-- Marketing Budget Input -->
            <div class="xl:col-span-2 space-y-8">
                <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-white dark:border-slate-800 shadow-3xl overflow-hidden relative">
                    <div class="absolute inset-0 bg-gradient-to-br from-amani-primary/[0.03] to-transparent pointer-events-none"></div>
                    
                    <div class="p-8 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-950/50 relative z-10">
                        <div class="flex items-center gap-4">
                            <div class="w-10 h-10 bg-amani-primary text-white rounded-xl flex items-center justify-center shadow-lg shadow-amani-primary/20">
                                <TrendingUp class="w-6 h-6" />
                            </div>
                            <h2 class="text-lg font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins leading-none">Prévisions de Ventes (Budget Marketing)</h2>
                        </div>
                    </div>

                    <div class="overflow-x-auto custom-scrollbar relative z-10">
                        <table class="w-full text-left border-collapse">
                            <thead>
                                <tr class="text-slate-400 text-[10px] font-black uppercase tracking-widest bg-slate-50/20 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-800 font-poppins">
                                    <th class="p-8">Produit Stratégique</th>
                                    <th class="p-8 text-center">Prévisions (Ventes)</th>
                                    <th class="p-8 text-center">Moy. Jour</th>
                                    <th class="p-8 text-center">Sécurité (Jours)</th>
                                    <th class="p-8 text-right">Besoin Brut</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-slate-50 dark:divide-slate-800">
                                <tr v-for="item in marketingBudget" :key="item.product_ref" class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all duration-300">
                                    <td class="p-8">
                                        <p class="text-base font-black text-slate-800 dark:text-white font-poppins tracking-tighter leading-none group-hover:text-amani-primary transition-colors">{{ item.product_name }}</p>
                                        <p class="text-[9px] text-slate-400 font-black uppercase tracking-[0.2em] mt-2">{{ item.product_ref }}</p>
                                    </td>
                                    <td class="p-8 text-center">
                                        <input type="number" v-model.number="item.planned_sales" class="w-24 px-4 py-3 bg-slate-100 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-xl text-center text-sm font-black font-poppins outline-none transition-all shadow-inner dark:text-white" />
                                    </td>
                                    <td class="p-8 text-center text-sm font-black font-poppins text-slate-400">
                                        {{ (item.planned_sales / 30).toFixed(1) }}
                                    </td>
                                    <td class="p-8 text-center">
                                        <input type="number" v-model.number="item.safety_stock_days" class="w-20 px-4 py-3 bg-slate-100 dark:bg-slate-800 border-2 border-transparent focus:border-amani-accent rounded-xl text-center text-sm font-black font-poppins outline-none transition-all shadow-inner dark:text-white" />
                                    </td>
                                    <td class="p-8 text-right">
                                        <div class="inline-flex flex-col items-end px-6 py-3 bg-amani-primary/5 rounded-2xl border border-amani-primary/10">
                                            <span class="text-xl font-black text-amani-primary font-poppins tracking-tighter">{{ calculateTotalNeed(item).toLocaleString() }}</span>
                                            <span class="text-[9px] font-black text-amani-primary uppercase opacity-40">Unités</span>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <!-- Summary & Info -->
            <div class="space-y-10">
                <div class="bg-slate-950 p-10 rounded-2xl shadow-4xl relative overflow-hidden border border-white/5">
                    <div class="absolute top-0 right-0 w-64 h-64 bg-amani-primary/20 rounded-full blur-[100px] -mr-32 -mt-32"></div>
                    <div class="relative z-10 space-y-10">
                        <div>
                            <p class="text-[11px] font-black uppercase text-white/30 tracking-[0.4em] mb-4 font-poppins">Volume Global Production</p>
                            <div class="flex items-end gap-3">
                                <h3 class="text-6xl font-black text-white font-poppins tracking-tighter leading-none">{{ totalProductionVolume.toLocaleString() }}</h3>
                                <span class="text-xl font-black text-amani-primary mb-1.5 font-poppins uppercase">Units</span>
                            </div>
                        </div>

                        <div class="space-y-4">
                            <div class="p-6 bg-white/5 rounded-2xl border border-white/10 flex justify-between items-center backdrop-blur-md">
                                <span class="text-[10px] font-black uppercase text-white/30 tracking-widest font-poppins">Coût Industriel Est.</span>
                                <span class="text-xl font-black text-amani-accent font-poppins tracking-tighter">{{ totalEstimatedCost.toLocaleString() }} <span class="text-xs font-normal opacity-50">$</span></span>
                            </div>
                            <div class="p-6 bg-white/5 rounded-2xl border border-white/10 flex justify-between items-center backdrop-blur-md">
                                <span class="text-[10px] font-black uppercase text-white/30 tracking-widest font-poppins">Portefeuille Réf.</span>
                                <span class="text-xl font-black text-white font-poppins tracking-tighter">{{ marketingBudget.length }}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="bg-amani-primary/5 p-8 rounded-2xl border border-amani-primary/10 relative overflow-hidden">
                    <div class="absolute -right-6 -bottom-6 opacity-5">
                        <Info class="w-32 h-32" />
                    </div>
                    <h3 class="text-[11px] font-black text-amani-primary uppercase mb-4 tracking-[0.2em] flex items-center gap-3 font-poppins">
                        <Zap class="w-5 h-5" /> Intelligence Plan
                    </h3>
                    <p class="text-[11px] text-slate-500 font-bold leading-relaxed font-poppins uppercase">
                        "Le besoin calculé synchronise les flux de vente avec les marges de sécurité opérationnelles pour garantir une continuité de stock sans sur-stockage."
                    </p>
                </div>
            </div>
        </div>

        <!-- Output Plan -->
        <div v-if="productionPlan.length" class="animate-in slide-in-from-bottom-10 duration-1000 space-y-8">
            <div class="flex justify-between items-center px-4">
                <div class="flex items-center gap-6">
                    <div class="w-14 h-14 bg-emerald-500 text-white rounded-2xl flex items-center justify-center shadow-3xl shadow-emerald-500/20">
                        <CalendarRange class="w-8 h-8" />
                    </div>
                    <div>
                        <h2 class="text-2xl font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins leading-none">Planification Chronologique</h2>
                        <p class="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-2 font-poppins">Ordonnancement par période hebdomadaire</p>
                    </div>
                </div>
                <button @click="createOrdersFromPlan" 
                    class="px-10 py-5 bg-emerald-500 text-white rounded-2xl text-[11px] font-black uppercase tracking-[0.5em] shadow-3xl shadow-emerald-500/40 hover:scale-105 active:scale-95 transition-all flex items-center gap-4 font-poppins">
                    <PackagePlus class="w-5 h-5" /> Transformer en Ordres (OF)
                </button>
            </div>

            <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-white dark:border-slate-800 shadow-3xl overflow-hidden relative">
                <div class="overflow-x-auto custom-scrollbar">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr class="text-slate-400 text-[10px] font-black uppercase tracking-widest bg-slate-50/50 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-800 font-poppins">
                                <th class="p-8">Désignation Produit</th>
                                <th class="p-8 text-center">Quantité Distribuée</th>
                                <th class="p-8 text-center">Période Cible</th>
                                <th class="p-8 text-center">Indice Priorité</th>
                                <th class="p-8 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-50 dark:divide-slate-800">
                            <tr v-for="plan in productionPlan" :key="plan.id" class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all duration-300">
                                <td class="p-8">
                                    <div class="flex items-center gap-6">
                                        <div class="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center border border-slate-100 dark:border-slate-700 group-hover:scale-110 transition-transform">
                                            <Package class="w-6 h-6 text-amani-primary" />
                                        </div>
                                        <p class="text-base font-black text-slate-800 dark:text-white font-poppins tracking-tighter leading-none">{{ plan.product_name }}</p>
                                    </div>
                                </td>
                                <td class="p-8 text-center">
                                    <div class="inline-flex px-6 py-2 bg-amani-primary/5 rounded-xl font-black font-poppins text-lg text-amani-primary border border-amani-primary/10">
                                        {{ plan.quantity.toLocaleString() }}
                                    </div>
                                </td>
                                <td class="p-8 text-center">
                                    <div class="px-6 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl font-black uppercase text-[10px] tracking-widest text-slate-500 font-poppins border border-slate-200 dark:border-slate-700">
                                        Semaine {{ plan.week.toString().padStart(2, '0') }}
                                    </div>
                                </td>
                                <td class="p-8 text-center">
                                    <span :class="plan.priority === 'Haute' ? 'bg-rose-500/10 text-rose-500 border-rose-500/20' : 'bg-slate-100 text-slate-400 border-slate-200'"
                                        class="px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest font-poppins border">
                                        {{ plan.priority }}
                                    </span>
                                </td>
                                <td class="p-8 text-right">
                                    <button class="w-12 h-12 text-slate-300 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-2xl transition-all active:scale-90 flex items-center justify-center ml-auto">
                                        <Trash2 class="w-6 h-6" />
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { 
    Printer, ChartLine, Info, Calendar, Trash2, TrendingUp, 
    Calculator, Zap, CalendarRange, PackagePlus, Package, Box 
} from 'lucide-vue-next';

const marketingBudget = ref([
    { product_ref: 'P-FIN-Z', product_name: 'Produit Fini Z Deluxe', planned_sales: 1500, average_daily_sales: 50, safety_stock_days: 5, unit_cost: 120 },
    { product_ref: 'P-FIN-A', product_name: 'Produit Fini A Standard', planned_sales: 3000, average_daily_sales: 100, safety_stock_days: 7, unit_cost: 85 },
    { product_ref: 'LV-1.5L', product_name: 'Eau LaVie 1.5L', planned_sales: 12000, average_daily_sales: 400, safety_stock_days: 3, unit_cost: 0.25 }
]);

const productionPlan = ref([]);

function calculateTotalNeed(item) {
    const dailySales = item.planned_sales / 30;
    const safetyStockNeed = dailySales * item.safety_stock_days;
    return Math.ceil(item.planned_sales + safetyStockNeed);
}

const totalProductionVolume = computed(() => marketingBudget.value.reduce((acc, item) => acc + calculateTotalNeed(item), 0));
const totalEstimatedCost = computed(() => marketingBudget.value.reduce((acc, item) => acc + (calculateTotalNeed(item) * item.unit_cost), 0));

function generatePlanFromBudget() {
    productionPlan.value = marketingBudget.value.map((item, index) => {
        const totalQty = calculateTotalNeed(item);
        return {
            id: Date.now() + index,
            product_ref: item.product_ref,
            product_name: item.product_name,
            quantity: totalQty,
            week: Math.floor(Math.random() * 4) + 1,
            priority: totalQty > 5000 ? 'Haute' : 'Normale'
        };
    });
    alert("Le plan de production a été recalculé sur la base du budget Marketing.");
}

function createOrdersFromPlan() { alert("Transformer le plan en ordres de fabrication..."); }
function printPlan() { window.print(); }
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(63, 94, 181, 0.1); border-radius: 10px; }
.shadow-3xl { shadow: 0 35px 60px -15px rgba(0, 0, 0, 0.3); }
.shadow-4xl { shadow: 0 50px 100px -20px rgba(0, 0, 0, 0.4); }
@media print { .p-8, button { display: none !important; } }
</style>
