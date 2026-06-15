<template>
    <div class="p-8 space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
        
        <!-- Header -->
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
            <div>
                <h1 class="text-4xl font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none">
                    Hub <span class="text-amani-primary">Production</span>
                </h1>
                <p class="text-[11px] text-slate-400 uppercase font-black tracking-[0.4em] mt-3 font-poppins flex items-center gap-3">
                    <span class="w-2 h-2 bg-amani-primary rounded-full animate-pulse shadow-[0_0_8px_#3F5EB5]"></span>
                    Pilotage industriel & Suivi de performance
                </p>
            </div>
            <div class="flex items-center gap-4 bg-white/50 dark:bg-slate-800/50 p-2 rounded-2xl border border-white dark:border-slate-700 shadow-xl backdrop-blur-md">
                <div class="px-6 py-2 border-r border-slate-200 dark:border-slate-700">
                    <p class="text-[8px] text-slate-400 uppercase font-black tracking-widest leading-none mb-1">Efficacité Globale</p>
                    <p class="text-lg font-black text-emerald-500 font-poppins leading-none tracking-tighter">94.2%</p>
                </div>
                <div class="px-6 py-2">
                    <p class="text-[8px] text-slate-400 uppercase font-black tracking-widest leading-none mb-1">Dernier Sync</p>
                    <p class="text-[10px] font-black text-slate-600 dark:text-slate-300 font-poppins leading-none uppercase">A l'instant</p>
                </div>
            </div>
        </div>

        <!-- KPI Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div v-for="(kpi, idx) in kpis" :key="idx" 
                class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-8 rounded-2xl border border-white dark:border-slate-800 shadow-2xl relative overflow-hidden group hover:scale-[1.02] transition-all">
                <div class="absolute -right-6 -bottom-6 opacity-5 group-hover:scale-125 transition-transform">
                    <component :is="kpi.icon" class="w-32 h-32" />
                </div>
                <div class="relative z-10">
                    <div :class="kpi.colorClass" class="w-12 h-12 rounded-xl flex items-center justify-center mb-6 shadow-lg">
                        <component :is="kpi.icon" class="w-6 h-6 text-white" />
                    </div>
                    <p class="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-2 font-poppins">{{ kpi.label }}</p>
                    <div class="flex items-baseline gap-2">
                        <h3 class="text-4xl font-black font-poppins tracking-tighter text-slate-900 dark:text-white leading-none">{{ kpi.value }}</h3>
                        <span class="text-xs font-black text-slate-400 uppercase">{{ kpi.unit }}</span>
                    </div>
                </div>
            </div>
        </div>

        <div class="grid grid-cols-1 xl:grid-cols-3 gap-10">
            <!-- Active Orders Table -->
            <div class="xl:col-span-2 space-y-6">
                <div class="flex items-center justify-between">
                    <div class="flex items-center gap-4">
                        <div class="w-10 h-10 bg-amani-primary text-white rounded-xl flex items-center justify-center shadow-lg shadow-amani-primary/20">
                            <ClipboardList class="w-6 h-6" />
                        </div>
                        <h2 class="text-xl font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins">Suivi des Ordres de Fabrication (OF)</h2>
                    </div>
                    <button @click="goToOrderList" class="px-6 py-3 bg-white dark:bg-slate-800 text-[10px] font-black uppercase tracking-widest rounded-xl border border-slate-200 dark:border-slate-700 shadow-xl hover:bg-amani-primary hover:text-white transition-all flex items-center gap-3 group font-poppins">
                        Voir tous les flux <ArrowRight class="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>

                <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-white dark:border-slate-800 shadow-2xl overflow-hidden">
                    <div class="overflow-x-auto custom-scrollbar">
                        <table class="w-full text-left border-collapse">
                            <thead>
                                <tr class="bg-slate-50 dark:bg-slate-950/50 border-b border-slate-100 dark:border-slate-800">
                                    <th class="p-6 text-[10px] font-black uppercase tracking-widest text-slate-400 font-poppins">Réf. OF</th>
                                    <th class="p-6 text-[10px] font-black uppercase tracking-widest text-slate-400 font-poppins">Produit Stratégique</th>
                                    <th class="p-6 text-center text-[10px] font-black uppercase tracking-widest text-slate-400 font-poppins">Qté</th>
                                    <th class="p-6 text-center text-[10px] font-black uppercase tracking-widest text-slate-400 font-poppins">Progression</th>
                                    <th class="p-6 text-center text-[10px] font-black uppercase tracking-widest text-slate-400 font-poppins">Priorité</th>
                                    <th class="p-6 text-[10px] font-black uppercase tracking-widest text-slate-400 font-poppins text-right">Statut</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-slate-50 dark:divide-slate-800">
                                <tr v-for="order in topOrders" :key="order.id" class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all">
                                    <td class="p-6">
                                        <p class="text-sm font-black text-amani-primary font-poppins tracking-tighter leading-none">{{ order.id }}</p>
                                        <p class="text-[9px] text-slate-400 font-black uppercase tracking-widest mt-2">{{ order.scheduled_end }}</p>
                                    </td>
                                    <td class="p-6">
                                        <p class="text-sm font-black text-slate-800 dark:text-white font-poppins tracking-tighter leading-none">{{ order.product }}</p>
                                    </td>
                                    <td class="p-6 text-center">
                                        <span class="px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl font-black font-poppins text-xs text-slate-600 dark:text-slate-300 shadow-inner">
                                            {{ order.qte }}
                                        </span>
                                    </td>
                                    <td class="p-6">
                                        <div class="w-full max-w-[120px] mx-auto">
                                            <div class="flex justify-between items-center mb-2">
                                                <span class="text-[9px] font-black uppercase text-slate-400 font-poppins">Avancement</span>
                                                <span class="text-[10px] font-black text-amani-primary font-poppins">{{ order.progress }}%</span>
                                            </div>
                                            <div class="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-200 dark:border-slate-700">
                                                <div class="h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_8px_#3F5EB5]" 
                                                    :class="getProgressBarClass(order.progress)" 
                                                    :style="{ width: order.progress + '%' }"></div>
                                            </div>
                                        </div>
                                    </td>
                                    <td class="p-6 text-center">
                                        <span :class="getPriorityBadge(order.priority)" class="px-4 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest font-poppins border shadow-sm">
                                            {{ order.priority }}
                                        </span>
                                    </td>
                                    <td class="p-6 text-right">
                                        <div class="flex items-center justify-end gap-3">
                                            <div class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" v-if="order.status === 'EN_COURS'"></div>
                                            <p class="text-[10px] font-black text-slate-600 dark:text-slate-400 font-poppins uppercase tracking-widest leading-none">{{ order.status.replace('_', ' ') }}</p>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <!-- Resource Status & Load -->
            <div class="space-y-10">
                <!-- Charge Hebdo -->
                <div class="space-y-6">
                    <div class="flex items-center gap-4">
                        <div class="w-10 h-10 bg-emerald-500 text-white rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
                            <BarChart3 class="w-6 h-6" />
                        </div>
                        <h2 class="text-xl font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins">Charge Hebdomadaire</h2>
                    </div>
                    
                    <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-8 rounded-2xl border border-white dark:border-slate-800 shadow-2xl space-y-8">
                        <div v-for="centre in workCenterLoad" :key="centre.name" class="space-y-3">
                            <div class="flex justify-between items-end">
                                <span class="text-[10px] font-black uppercase tracking-widest text-slate-500 font-poppins">{{ centre.name }}</span>
                                <span class="text-sm font-black font-poppins" :class="getLoadColor(centre.load)">{{ centre.load }}%</span>
                            </div>
                            <div class="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-200 dark:border-slate-700">
                                <div class="h-full rounded-full transition-all duration-1000 ease-out"
                                    :class="getLoadBarClass(centre.load)"
                                    :style="{ width: centre.load + '%' }">
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Disponibilité -->
                <div class="space-y-6">
                    <div class="flex items-center gap-4">
                        <div class="w-10 h-10 bg-amani-accent text-white rounded-xl flex items-center justify-center shadow-lg shadow-amani-accent/20">
                            <Zap class="w-6 h-6" />
                        </div>
                        <h2 class="text-xl font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins">État des Ressources</h2>
                    </div>
                    
                    <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-8 rounded-2xl border border-white dark:border-slate-800 shadow-2xl space-y-6">
                         <div v-for="resource in resourcesStatus" :key="resource.id" 
                            class="flex justify-between items-center p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800 group hover:border-amani-primary transition-all">
                             <span class="text-[11px] font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins group-hover:text-amani-primary transition-colors">{{ resource.name }}</span>
                             <span :class="getResourceStatusClass(resource.status)" class="px-4 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest font-poppins border flex items-center gap-2">
                                <component :is="getResourceIcon(resource.status)" class="w-3.5 h-3.5" /> {{ resource.statusLabel }}
                             </span>
                         </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { 
    Boxes, Percent, Hourglass, TriangleAlert, ClipboardList, ArrowRight, 
    BarChart3, CheckCircle, Wrench, Flame, Info, Zap, LayoutDashboard 
} from 'lucide-vue-next';

// KPI Data for display
const kpis = computed(() => [
    { label: 'OF Actifs', value: kpiData.value.activeOrders, unit: 'Unités', icon: Boxes, colorClass: 'bg-amani-primary' },
    { label: 'Taux Qualité', value: kpiData.value.qualityRate, unit: '%', icon: Percent, colorClass: 'bg-emerald-500' },
    { label: 'Délai Moyen', value: kpiData.value.avgLeadTime, unit: 'Jours', icon: Hourglass, colorClass: 'bg-amani-accent' },
    { label: 'OF en Retard', value: kpiData.value.lateOrders, unit: 'Alertes', icon: TriangleAlert, colorClass: 'bg-rose-500' }
]);

const kpiData = ref({
    activeOrders: 18,
    qualityRate: 98.5, 
    avgLeadTime: 2.5,  
    lateOrders: 4,
});

const topOrders = ref([
    { id: 'OF-2025-104', product: 'P-FIN-Z', qte: 500, scheduled_end: '2025-12-20', progress: 85, status: 'EN_COURS', priority: 'Haute' },
    { id: 'OF-2025-103', product: 'P-FIN-A', qte: 1200, scheduled_end: '2025-12-18', progress: 40, status: 'EN_COURS', priority: 'Moyenne' },
    { id: 'OF-2025-101', product: 'P-FIN-B', qte: 200, scheduled_end: '2025-12-15', progress: 100, status: 'RETARD_CLOTURE', priority: 'Haute' },
]);

const resourcesStatus = ref([
    { id: 1, name: "Ligne d'Assemblage A", status: 'OK', statusLabel: 'Opérationnel' },
    { id: 2, name: 'Machine de Coupe M3', status: 'MAINTENANCE', statusLabel: 'Maintenance' },
    { id: 3, name: 'Poste de Finition F1', status: 'OK', statusLabel: 'Opérationnel' },
    { id: 4, name: "Ligne d'Assemblage B", status: 'ALERTE_CHARGE', statusLabel: 'Surchargé' },
]);

const workCenterLoad = ref([
    { name: 'Centre de Découpe', load: 85 },
    { name: 'Centre de Soudure', load: 60 },
    { name: "Ligne d'Assemblage 1", load: 95 },
    { name: 'Poste de Contrôle Qualité', load: 45 },
]);

function goToOrderList() {
    alert('Navigation vers la liste complète des Ordres de Fabrication (OF)...');
}

function getResourceStatusClass(status) {
    switch (status) {
        case 'OK': return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
        case 'MAINTENANCE': return 'bg-rose-500/10 text-rose-500 border-rose-500/20';
        case 'ALERTE_CHARGE': return 'bg-amani-accent/10 text-amani-accent border-amani-accent/20';
        default: return 'bg-slate-100 text-slate-500 border-slate-200';
    }
}

function getResourceIcon(status) {
     switch (status) {
        case 'OK': return CheckCircle;
        case 'MAINTENANCE': return Wrench;
        case 'ALERTE_CHARGE': return Flame;
        default: return Info;
    }
}

function getProgressBarClass(progress) {
    if (progress >= 80) return 'bg-emerald-500';
    if (progress >= 40) return 'bg-amani-accent';
    return 'bg-amani-primary';
}

function getPriorityBadge(priority) {
    switch (priority) {
        case 'Haute': return 'bg-rose-500/10 text-rose-500 border-rose-500/20';
        case 'Moyenne': return 'bg-amani-accent/10 text-amani-accent border-amani-accent/20';
        default: return 'bg-slate-50 text-slate-400 border-slate-100';
    }
}

function getLoadColor(load) {
    if (load > 90) return 'text-rose-500';
    if (load > 75) return 'text-amani-accent';
    return 'text-emerald-500';
}

function getLoadBarClass(load) {
    if (load > 90) return 'bg-rose-500 shadow-[0_0_8px_#f43f5e]';
    if (load > 75) return 'bg-amani-accent shadow-[0_0_8px_#F67043]';
    return 'bg-emerald-500 shadow-[0_0_8px_#10b981]';
}
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(63, 94, 181, 0.1); border-radius: 10px; }
</style>
