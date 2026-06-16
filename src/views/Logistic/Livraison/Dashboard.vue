<template>
    <div class="p-4 space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300 ease-out font-inter">

        <!-- Header -->
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
                <h1 class="text-2xl font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none">
                    Performance <span class="text-amani-primary">Livraison</span>
                </h1>
                <p class="text-[8px] text-slate-400 uppercase font-black tracking-[0.3em] mt-2 font-poppins flex items-center gap-2">
                    <span class="w-1.5 h-1.5 bg-amani-primary rounded-full animate-pulse"></span>
                    Optimisation des flux sortants & OTIF
                </p>
            </div>
            <div class="flex items-center gap-2 bg-white/50 dark:bg-slate-800/50 p-1.5 rounded-xl border border-white dark:border-slate-700 shadow backdrop-blur-md relative overflow-hidden group">
                <div class="px-3 py-1 border-r border-slate-200 dark:border-slate-700">
                    <p class="text-[7px] text-slate-400 uppercase font-black tracking-widest leading-none mb-0.5">Période</p>
                    <p class="text-[10px] font-black text-slate-900 dark:text-white font-poppins uppercase">Avril 2026</p>
                </div>
                <div class="px-3 py-1">
                    <p class="text-[7px] text-slate-400 uppercase font-black tracking-widest leading-none mb-0.5">Status Global</p>
                    <span class="flex items-center gap-1 text-emerald-500 text-[8px] font-black uppercase font-poppins">
                        <span class="w-1 h-1 bg-emerald-500 rounded-full"></span> Optimal
                    </span>
                </div>
            </div>
        </div>

        <!-- KPIs Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div v-for="kpi in kpiConfigs" :key="kpi.label"
                class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-4 rounded-2xl border border-white dark:border-slate-800 shadow group hover:scale-[1.02] transition-all duration-500 relative overflow-hidden">
                <p class="text-[8px] font-black uppercase text-slate-400 tracking-widest font-poppins mb-3">{{ kpi.label }}</p>
                <div class="flex items-baseline gap-1">
                    <h3 class="text-2xl font-black font-poppins tracking-tighter text-slate-900 dark:text-white">{{ kpi.value }}</h3>
                    <span v-if="kpi.suffix" class="text-[10px] font-black text-slate-400 font-poppins">{{ kpi.suffix }}</span>
                </div>
                <div class="mt-3 flex items-center gap-2">
                    <div class="w-6 h-6 rounded-lg flex items-center justify-center shadow"
                        :class="`bg-${kpi.color}-500 text-white shadow-${kpi.color}-500/20`">
                        <component :is="kpi.subIcon" class="w-3 h-3" />
                    </div>
                    <p class="text-[8px] font-black uppercase tracking-widest font-poppins" :class="`text-${kpi.color}-600`">{{ kpi.subText }}</p>
                </div>
            </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <!-- Alerts & Actions -->
            <div class="lg:col-span-4 space-y-4">
                <div class="bg-slate-900 dark:bg-slate-950 p-4 rounded-2xl shadow relative overflow-hidden border border-white/5">
                    <h2 class="text-sm font-black uppercase tracking-tighter text-white font-poppins mb-4 flex items-center gap-2">
                        <div class="w-1 h-4 bg-rose-500 rounded-full"></div> Alertes Logistiques
                    </h2>
                    <div class="space-y-3">
                        <div v-if="kpis.lateCount > 0"
                            class="flex gap-3 p-3 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors group">
                            <TriangleAlert class="w-4 h-4 text-rose-500 shrink-0 group-hover:animate-bounce" />
                            <div>
                                <p class="text-[9px] font-black text-white uppercase tracking-widest mb-0.5">{{ kpis.lateCount }} Livraisons Critiques</p>
                                <p class="text-[8px] text-white/40 font-black uppercase leading-relaxed">Retard constaté sur le délai contractuel client</p>
                            </div>
                        </div>
                        <div class="flex gap-3 p-3 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors group">
                            <TrendingUp class="w-4 h-4 text-amani-primary shrink-0 group-hover:scale-110 transition-transform" />
                            <div>
                                <p class="text-[9px] font-black text-white uppercase tracking-widest mb-0.5">Optimisation Coûts</p>
                                <p class="text-[8px] text-white/40 font-black uppercase leading-relaxed">2 BLs dépassent le seuil de rentabilité (> 100$)</p>
                            </div>
                        </div>
                    </div>
                    <div class="mt-4 pt-4 border-t border-white/5 grid grid-cols-1 gap-2">
                        <button class="w-full py-3 bg-amani-primary text-white rounded-xl text-[8px] font-black uppercase tracking-widest shadow hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 font-poppins">
                            <Truck class="w-4 h-4" /> Allouer Transport
                        </button>
                        <button class="w-full py-3 bg-white/5 text-white/70 rounded-xl text-[8px] font-black uppercase tracking-widest hover:bg-white/10 transition-all font-poppins">
                            Voir le détail complet
                        </button>
                    </div>
                </div>
            </div>

            <!-- Carriers Performance -->
            <div class="lg:col-span-8 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-4 rounded-2xl border border-white dark:border-slate-800 shadow">
                <div class="flex items-center justify-between mb-4">
                    <div class="flex items-center gap-3">
                        <div class="w-8 h-8 bg-emerald-500 text-white rounded-lg flex items-center justify-center shadow">
                            <Activity class="w-4 h-4" />
                        </div>
                        <div>
                            <h2 class="text-sm font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins leading-none">Ranking Transporteurs</h2>
                            <p class="text-[8px] text-slate-400 font-black uppercase tracking-widest mt-0.5 font-poppins">Performance OTIF consolidée</p>
                        </div>
                    </div>
                    <div class="px-3 py-1 bg-slate-50 dark:bg-slate-800 rounded-lg text-[8px] font-black uppercase text-slate-400 tracking-widest border border-slate-100 dark:border-slate-700">Top 3 Prestataires</div>
                </div>

                <div class="overflow-x-auto custom-scrollbar">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr class="text-slate-400 text-[8px] font-black uppercase tracking-widest bg-slate-50/20 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-800 font-poppins">
                                <th class="p-3">Transporteur & Flotte</th>
                                <th class="p-3 text-right">Flux Traités</th>
                                <th class="p-3 text-right">Indice OTIF</th>
                                <th class="p-3 text-right">Coût Moyen / BL</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
                            <tr v-for="carrier in topCarriers" :key="carrier.name"
                                class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all duration-300">
                                <td class="p-3">
                                    <div class="flex items-center gap-3">
                                        <div class="w-10 h-10 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center shadow border border-slate-100 dark:border-slate-700 group-hover:scale-110 transition-transform">
                                            <Ship class="w-5 h-5 text-amani-primary group-hover:text-amani-accent transition-colors" />
                                        </div>
                                        <div>
                                            <p class="text-xs font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none group-hover:text-amani-primary transition-colors">{{ carrier.name }}</p>
                                            <p class="text-[7px] text-slate-400 font-black uppercase tracking-widest mt-0.5">Partenariat Certifié</p>
                                        </div>
                                    </div>
                                </td>
                                <td class="p-3 text-right">
                                    <span class="text-sm font-black font-poppins text-slate-400 tracking-tighter">{{ carrier.count }}</span>
                                </td>
                                <td class="p-3 text-right">
                                    <div class="inline-flex flex-col items-end">
                                        <span class="text-lg font-black font-poppins text-emerald-500 tracking-tighter leading-none">{{ carrier.otif }}%</span>
                                        <div class="w-16 h-1 bg-slate-100 dark:bg-slate-800 rounded-full mt-1 overflow-hidden">
                                            <div class="h-full bg-emerald-500" :style="{ width: carrier.otif + '%' }"></div>
                                        </div>
                                    </div>
                                </td>
                                <td class="p-3 text-right">
                                    <span class="text-sm font-black font-poppins text-slate-900 dark:text-white tracking-tighter underline decoration-amani-primary/30">{{ carrier.avg_cost.toLocaleString() }} <span class="text-[8px] opacity-30">$</span></span>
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
    LayoutDashboard, TrendingUp, Clock, CheckCircle,
    DollarSign, Gauge, Bell, TriangleAlert, ThumbsUp,
    Zap, Truck, Activity, Ship
} from 'lucide-vue-next';

const today = new Date().toISOString().slice(0, 10);

// --- Simulation Data ---
const allDeliveries = ref([
    { ref: 'BL-001', date: '2026-04-10', required_date: '2026-04-12', actual_delivery_date: '2026-04-12', carrier: 'DHL Express', cost: 85.50, status: 'Livré' },
    { ref: 'BL-002', date: today, required_date: today, actual_delivery_date: null, carrier: '', cost: 0, status: 'Prêt à charger' },
    { ref: 'BL-003', date: '2026-04-10', required_date: '2026-04-11', actual_delivery_date: '2026-04-15', carrier: 'Transport Local S.A.', cost: 30.00, status: 'Livré' },
    { ref: 'BL-004', date: today, required_date: '2026-04-18', actual_delivery_date: null, carrier: 'FedEx Logistics', cost: 110.00, status: 'En Transit' },
    { ref: 'BL-005', date: '2026-04-14', required_date: '2026-04-16', actual_delivery_date: '2026-04-16', carrier: 'DHL Express', cost: 75.00, status: 'Livré' },
    { ref: 'BL-006', date: today, required_date: today, actual_delivery_date: null, carrier: '', cost: 0, status: 'Prêt à charger' },
    { ref: 'BL-007', date: '2026-04-15', required_date: '2026-04-20', actual_delivery_date: null, carrier: 'Transport Local S.A.', cost: 25.00, status: 'En Transit' },
]);

// --- KPI Computations ---
const kpis = computed(() => {
    const delivered = allDeliveries.value.filter(d => d.status === 'Livré');
    const pending = allDeliveries.value.filter(d => d.status === 'Prêt à charger');
    const shippedToday = allDeliveries.value.filter(d => d.date === today && d.carrier);
    const totalMonthlyCost = delivered.reduce((sum, d) => sum + d.cost, 0) + allDeliveries.value.filter(d => d.status === 'En Transit').reduce((sum, d) => sum + d.cost, 0);
    const onTimeDeliveries = delivered.filter(d => d.actual_delivery_date <= d.required_date).length;
    const lateDeliveries = delivered.filter(d => d.actual_delivery_date > d.required_date).length;
    const totalProcessed = delivered.length;
    const onTimeRate = totalProcessed > 0 ? ((onTimeDeliveries / totalProcessed) * 100).toFixed(0) : 100;

    return { pendingCount: pending.length, shippedTodayCount: shippedToday.length, totalMonthlyCost, onTimeRate, lateCount: lateDeliveries };
});

const kpiConfigs = computed(() => [
    { label: 'Flux à Charger', value: kpis.value.pendingCount, color: 'amber', icon: Clock, subIcon: Zap, subText: 'Priorité Immédiate' },
    { label: 'Expéditions Jour', value: kpis.value.shippedTodayCount, color: 'emerald', icon: CheckCircle, subIcon: ThumbsUp, subText: 'Réussite Quotidienne' },
    { label: 'Coût Mensuel', value: kpis.value.totalMonthlyCost.toLocaleString(), suffix: '$', color: 'amani-primary', icon: DollarSign, subIcon: Activity, subText: 'Valorisation Logistique' },
    { label: 'Indice OTIF', value: kpis.value.onTimeRate, suffix: '%', color: 'rose', icon: Gauge, subIcon: TriangleAlert, subText: 'Performance Critique' }
]);

const topCarriers = computed(() => {
    const carrierData = allDeliveries.value.reduce((acc, d) => {
        if (!d.carrier) return acc;
        const key = d.carrier;
        if (!acc[key]) acc[key] = { name: key, count: 0, total_cost: 0, otif_count: 0, total_delivered: 0 };
        acc[key].count++;
        acc[key].total_cost += d.cost;
        if (d.status === 'Livré') {
            acc[key].total_delivered++;
            if (d.actual_delivery_date <= d.required_date) acc[key].otif_count++;
        }
        return acc;
    }, {});

    return Object.values(carrierData)
        .map(c => ({ ...c, avg_cost: c.total_cost / c.count, otif: c.total_delivered > 0 ? ((c.otif_count / c.total_delivered) * 100).toFixed(0) : 0 }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 3);
});
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
    width: 6px;
    height: 6px;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
    background: rgba(63, 94, 181, 0.1);
    border-radius: 10px;
}

</style>