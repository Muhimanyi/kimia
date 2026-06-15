<template>
    <div class="p-8 space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
        
        <!-- Header -->
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
            <div>
                <h1 class="text-4xl font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none">
                    Performance <span class="text-amani-primary">Entrepôt</span>
                </h1>
                <p class="text-[11px] text-slate-400 uppercase font-black tracking-[0.4em] mt-3 font-poppins flex items-center gap-3">
                    <span class="w-2 h-2 bg-amani-primary rounded-full animate-pulse shadow-[0_0_8px_#3F5EB5]"></span>
                    Pilotage logistique & Optimisation d'espace
                </p>
            </div>
            <div class="flex items-center gap-4 bg-white/50 dark:bg-slate-800/50 p-2 rounded-2xl border border-white dark:border-slate-700 shadow-xl backdrop-blur-md">
                <div class="px-6 py-2 border-r border-slate-200 dark:border-slate-700">
                    <p class="text-[8px] text-slate-400 uppercase font-black tracking-widest leading-none mb-1">Status Global</p>
                    <p class="text-lg font-black text-emerald-500 font-poppins leading-none tracking-tighter uppercase">Fluide</p>
                </div>
                <div class="px-6 py-2 text-right">
                    <p class="text-[8px] text-slate-400 uppercase font-black tracking-widest leading-none mb-1">Mouvements/H</p>
                    <p class="text-[18px] font-black text-slate-900 dark:text-white font-poppins leading-none uppercase">{{ internalMovesPerHour }}</p>
                </div>
            </div>
        </div>

        <!-- KPI Cards -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-8 rounded-2xl border border-white dark:border-slate-800 shadow-2xl relative overflow-hidden group">
                <div class="absolute -right-6 -bottom-6 opacity-5 group-hover:scale-125 transition-transform duration-700 text-amani-primary">
                    <ArrowDownLeft class="w-32 h-32" />
                </div>
                <div class="relative z-10">
                    <p class="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-4 font-poppins">Réceptions en Attente</p>
                    <div class="flex items-end gap-3">
                        <h3 class="text-5xl font-black font-poppins tracking-tighter text-slate-900 dark:text-white leading-none">{{ totalReceivingTasks }}</h3>
                        <span class="text-xs font-black text-amani-primary uppercase mb-1.5 font-poppins">Flux</span>
                    </div>
                    <p class="text-[10px] text-slate-400 font-black uppercase mt-4 tracking-widest">{{ articlesToPutAway }} unités à stocker</p>
                </div>
            </div>

            <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-8 rounded-2xl border border-white dark:border-slate-800 shadow-2xl relative overflow-hidden group">
                <div class="absolute -right-6 -bottom-6 opacity-5 group-hover:scale-125 transition-transform duration-700 text-blue-500">
                    <ArrowUpRight class="w-32 h-32" />
                </div>
                <div class="relative z-10">
                    <p class="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-4 font-poppins">Commandes à Préparer</p>
                    <div class="flex items-end gap-3">
                        <h3 class="text-5xl font-black font-poppins tracking-tighter text-slate-900 dark:text-white leading-none">{{ totalPickingTasks }}</h3>
                        <span class="text-xs font-black text-blue-500 uppercase mb-1.5 font-poppins">Picking</span>
                    </div>
                    <p class="text-[10px] text-slate-400 font-black uppercase mt-4 tracking-widest">{{ totalPickingLines }} lignes de commande</p>
                </div>
            </div>

            <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-8 rounded-2xl border border-white dark:border-slate-800 shadow-2xl relative overflow-hidden group">
                <div class="absolute -right-6 -bottom-6 opacity-5 group-hover:scale-125 transition-transform duration-700 text-indigo-500">
                    <Warehouse class="w-32 h-32" />
                </div>
                <div class="relative z-10">
                    <p class="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-4 font-poppins">Occupation Espace</p>
                    <div class="flex items-end gap-3">
                        <h3 class="text-5xl font-black font-poppins tracking-tighter text-slate-900 dark:text-white leading-none">{{ warehouseOccupancy }}%</h3>
                        <span class="text-xs font-black text-indigo-500 uppercase mb-1.5 font-poppins">Capacité</span>
                    </div>
                    <p class="text-[10px] text-slate-400 font-black uppercase mt-4 tracking-widest">{{ freeLocations }} emplacements libres</p>
                </div>
            </div>

            <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-8 rounded-2xl border border-white dark:border-slate-800 shadow-2xl relative overflow-hidden group">
                <div class="absolute -right-6 -bottom-6 opacity-5 group-hover:scale-125 transition-transform duration-700 text-emerald-500">
                    <TrendingUp class="w-32 h-32" />
                </div>
                <div class="relative z-10">
                    <p class="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-4 font-poppins">Productivité Mouvement</p>
                    <div class="flex items-end gap-3">
                        <h3 class="text-5xl font-black font-poppins tracking-tighter text-slate-900 dark:text-white leading-none">{{ internalMovesPerHour }}</h3>
                        <span class="text-xs font-black text-emerald-500 uppercase mb-1.5 font-poppins">Moves/H</span>
                    </div>
                    <p class="text-[10px] text-slate-400 font-black uppercase mt-4 tracking-widest">Efficacité logistique</p>
                </div>
            </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <!-- Critical Locations Table -->
            <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-white dark:border-slate-800 shadow-3xl overflow-hidden relative">
                <div class="absolute inset-0 bg-gradient-to-br from-rose-500/[0.03] to-transparent pointer-events-none"></div>
                <div class="p-8 border-b border-slate-50 dark:border-slate-800 flex items-center gap-4 bg-slate-50/50 dark:bg-slate-950/50 relative z-10">
                    <div class="w-10 h-10 bg-rose-500 text-white rounded-xl flex items-center justify-center shadow-lg shadow-rose-500/20">
                        <MapPinned class="w-6 h-6" />
                    </div>
                    <div>
                        <h2 class="text-lg font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins leading-none">Emplacements Critiques</h2>
                        <p class="text-[9px] text-slate-400 font-black uppercase tracking-widest mt-2 font-poppins">Surcharge ou Sous-utilisation</p>
                    </div>
                </div>
                <div class="overflow-x-auto custom-scrollbar relative z-10">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr class="text-slate-400 text-[10px] font-black uppercase tracking-widest bg-slate-50/20 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-800 font-poppins">
                                <th class="p-8">Adresse</th>
                                <th class="p-8">Zone</th>
                                <th class="p-8 text-right">Taux</th>
                                <th class="p-8 text-center">Indice</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-50 dark:divide-slate-800">
                            <tr v-for="location in criticalLocations" :key="location.ref" class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all duration-300">
                                <td class="p-8">
                                    <p class="text-sm font-black text-slate-800 dark:text-white font-poppins tracking-tighter group-hover:text-amani-primary transition-colors">{{ location.ref }}</p>
                                    <p class="text-[9px] text-slate-400 font-black uppercase tracking-[0.2em] mt-2">{{ location.article_ref }}</p>
                                </td>
                                <td class="p-8">
                                    <span class="px-4 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-[9px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 font-poppins">{{ location.zone }}</span>
                                </td>
                                <td class="p-8 text-right font-black font-poppins text-slate-700 dark:text-slate-300">
                                    {{ location.occupancy_rate }}%
                                </td>
                                <td class="p-8 text-center">
                                    <span :class="getLocationAlertClass(location)" class="px-5 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest font-poppins border shadow-sm">
                                        {{ getLocationAlertLabel(location) }}
                                    </span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Receiving Tasks Table -->
            <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-white dark:border-slate-800 shadow-3xl overflow-hidden relative">
                <div class="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.03] to-transparent pointer-events-none"></div>
                <div class="p-8 border-b border-slate-50 dark:border-slate-800 flex items-center gap-4 bg-slate-50/50 dark:bg-slate-950/50 relative z-10">
                    <div class="w-10 h-10 bg-emerald-500 text-white rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
                        <Truck class="w-6 h-6" />
                    </div>
                    <div>
                        <h2 class="text-lg font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins leading-none">Réceptions (Put-Away)</h2>
                        <p class="text-[9px] text-slate-400 font-black uppercase tracking-widest mt-2 font-poppins">Tâches de mise en stock entrantes</p>
                    </div>
                </div>
                <div class="overflow-x-auto custom-scrollbar relative z-10">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr class="text-slate-400 text-[10px] font-black uppercase tracking-widest bg-slate-50/20 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-800 font-poppins">
                                <th class="p-8">Commande</th>
                                <th class="p-8">Article</th>
                                <th class="p-8 text-right">Qté</th>
                                <th class="p-8 text-center">Priorité</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-50 dark:divide-slate-800">
                            <tr v-for="task in receivingTasks" :key="task.po_ref + task.article" class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all duration-300">
                                <td class="p-8">
                                    <p class="text-sm font-black text-slate-800 dark:text-white font-poppins tracking-tighter leading-none group-hover:text-emerald-500 transition-colors">{{ task.po_ref }}</p>
                                    <p class="text-[9px] text-slate-400 font-black uppercase tracking-widest mt-2">{{ task.reception_date }}</p>
                                </td>
                                <td class="p-8">
                                    <p class="text-xs font-black uppercase tracking-widest text-slate-600 dark:text-slate-300 font-poppins">{{ task.article }}</p>
                                    <p class="text-[9px] text-slate-400 font-bold uppercase mt-1">Loc: {{ task.suggested_location }}</p>
                                </td>
                                <td class="p-8 text-right">
                                    <div class="inline-flex flex-col items-end px-5 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700">
                                        <span class="text-lg font-black font-poppins text-slate-700 dark:text-slate-300">{{ task.qty_to_store }}</span>
                                        <span class="text-[8px] font-black uppercase opacity-40">Units</span>
                                    </div>
                                </td>
                                <td class="p-8 text-center">
                                    <span :class="getPriorityClass(task.priority)" class="px-5 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest font-poppins border shadow-sm">
                                        {{ task.priority }}
                                    </span>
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
    MapPinned, Truck, ArrowDownLeft, ArrowUpRight, 
    Warehouse, TrendingUp, AlertTriangle, Clock 
} from 'lucide-vue-next';

// --- Simulation de la Base de Données WMS/Logistique ---
const totalReceivingTasks = ref(8);
const articlesToPutAway = ref(210);
const totalPickingTasks = ref(15);
const totalPickingLines = ref(45);
const internalMovesPerHour = ref(55);

const totalLocations = 500;
const occupiedLocations = 380;
const warehouseOccupancy = computed(() => ((occupiedLocations / totalLocations) * 100).toFixed(1));
const freeLocations = computed(() => totalLocations - occupiedLocations);

const criticalLocations = ref([
    { ref: 'A-01-01-01', zone: 'Picking Rapide', occupancy_rate: 105, article_ref: 'P-FIN-Z', alert: 'Surcharge' },
    { ref: 'B-05-02-10', zone: 'Stock Long Terme', occupancy_rate: 10, article_ref: 'MAT-001', alert: 'Vide' },
    { ref: 'C-10-03-05', zone: 'Réception Temporaire', occupancy_rate: 95, article_ref: 'PLAS-G', alert: 'Haute' },
]);

const receivingTasks = ref([
    { po_ref: 'PO-2025-112', article: 'PLAS-G', qty_to_store: 75, suggested_location: 'C-10-03-05', reception_date: '2025-12-16', priority: 'Urgent' },
    { po_ref: 'PO-2025-113', article: 'COMP-62', qty_to_store: 500, suggested_location: 'B-05-02-11', reception_date: '2025-12-16', priority: 'Normale' },
    { po_ref: 'PO-2025-110', article: 'MAT-001', qty_to_store: 100, suggested_location: 'A-01-02-05', reception_date: '2025-12-15', priority: 'Bas' },
]);

function getLocationAlertLabel(location) {
    if (location.occupancy_rate > 100) return 'Surchargé';
    if (location.occupancy_rate <= 15) return 'Sous-utilisé';
    if (location.occupancy_rate >= 90) return 'Plein';
    return 'Optimal';
}

function getLocationAlertClass(location) {
    const label = getLocationAlertLabel(location);
    switch (label) {
        case 'Surchargé': return 'bg-rose-500/10 text-rose-500 border-rose-500/20';
        case 'Sous-utilisé': return 'bg-slate-100 text-slate-400 border-slate-200';
        case 'Plein': return 'bg-amani-accent/10 text-amani-accent border-amani-accent/20';
        default: return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
    }
}

function getPriorityClass(priority) {
    switch (priority) {
        case 'Urgent': return 'bg-rose-500 text-white shadow-rose-500/20';
        case 'Normale': return 'bg-amani-primary text-white shadow-amani-primary/20';
        case 'Bas': return 'bg-slate-100 text-slate-400 border-slate-200';
        default: return 'bg-slate-100 text-slate-400 border-slate-200';
    }
}
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(63, 94, 181, 0.1); border-radius: 10px; }
.shadow-3xl { shadow: 0 35px 60px -15px rgba(0, 0, 0, 0.3); }
</style>
