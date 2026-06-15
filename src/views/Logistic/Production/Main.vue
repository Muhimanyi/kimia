<template>
    <AdminLayout>
        <div class="h-screen w-full bg-slate-50 dark:bg-slate-950 flex flex-col font-inter transition-colors duration-500 overflow-hidden">
            
            <!-- Amani Glass Navigation Bar -->
            <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-b border-white dark:border-slate-800 sticky top-0 z-50 print:hidden shadow-xl">
                <div class="max-w-[1600px] mx-auto px-6 py-4 flex items-center justify-between gap-6">
                    
                    <nav class="flex bg-slate-100/50 dark:bg-slate-800/50 p-1.5 rounded-xl flex-1 overflow-x-auto no-scrollbar border border-white/20">
                        <button v-for="(info, key) in menuConfig" :key="key" @click="currentView = key" 
                            :class="[
                                'flex items-center gap-3 px-6 py-3 text-[10px] font-black uppercase tracking-widest transition-all duration-500 rounded-xl whitespace-nowrap font-poppins relative overflow-hidden group',
                                currentView === key
                                    ? 'bg-white dark:bg-amani-primary text-amani-primary dark:text-white shadow-2xl scale-105 border border-white/10'
                                    : 'text-slate-500 hover:text-amani-primary dark:hover:text-slate-300'
                            ]">
                            <component :is="info.icon" class="w-4 h-4 group-hover:scale-125 transition-transform duration-500" />
                            {{ info.label }}
                            <div v-if="currentView === key" class="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-amani-accent rounded-full mb-1"></div>
                        </button>
                    </nav>

                    <div class="hidden lg:flex items-center gap-4 px-6 py-3 bg-white/50 dark:bg-slate-800/50 rounded-xl border border-white/20 shadow-inner">
                        <div class="text-right">
                            <p class="text-[8px] text-slate-400 uppercase font-black tracking-widest leading-none mb-1">Status</p>
                            <p class="text-[10px] font-black text-emerald-500 uppercase leading-none tracking-tighter">Production Active</p>
                        </div>
                        <div class="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_#10b981]"></div>
                    </div>
                </div>
            </div>

            <!-- Content Area with Transition -->
            <div class="flex-1 overflow-y-auto custom-scrollbar relative">
                <div class="absolute inset-0 bg-gradient-to-br from-amani-primary/[0.02] to-transparent pointer-events-none"></div>
                
                <Transition mode="out-in" 
                    enter-active-class="transition duration-500 ease-out"
                    enter-from-class="opacity-0 translate-y-8" 
                    enter-to-class="opacity-100 translate-y-0"
                    leave-active-class="transition duration-300 ease-in" 
                    leave-from-class="opacity-100 translate-y-0"
                    leave-to-class="opacity-0 -translate-y-8">
                    <component :is="views[currentView]" class="animate-in fade-in duration-700" />
                </Transition>
            </div>
        </div>
    </AdminLayout>
</template>

<script setup>
import { ref } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue';
import { 
  LayoutDashboard, ClipboardList, Factory, PlayCircle, 
  Database, CalendarRange, ShoppingCart 
} from 'lucide-vue-next';

// Imports des vues
import Dashboard from './Dashboard.vue'
import Nomenclature from './Nomenclature.vue';
import OrdreFabrication from './OrdreFabrication.vue';
import ProductionExecution from './ProductionExecution.vue';
import StockDeProduction from './StockDeProduction.vue';
import PlanProduction from './PlanProduction.vue';
import Besoins from '../../Besoin/production.vue';

const currentView = ref('dashboard')

// Configuration des libellés et icônes
const menuConfig = {
    dashboard: { label: 'Dashboard', icon: LayoutDashboard },
    Nomenclature: { label: 'Nomenclature', icon: ClipboardList },
    OrdreFabrication: { label: 'Ordres Fab.', icon: Factory },
    ProductionExecution: { label: 'Exécution', icon: PlayCircle },
    StockDeProduction: { label: 'Stocks Prod.', icon: Database },
    PlanProduction: { label: 'Plan Prod.', icon: CalendarRange },
    Besoins: { label: 'Besoins', icon: ShoppingCart }
}

// Mapping technique des vues
const views = {
    dashboard: Dashboard,
    Nomenclature: Nomenclature,
    OrdreFabrication: OrdreFabrication,
    ProductionExecution: ProductionExecution,
    StockDeProduction: StockDeProduction,
    PlanProduction: PlanProduction,
    Besoins: Besoins
}
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
    display: none;
}
.no-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
}
.custom-scrollbar::-webkit-scrollbar {
    width: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
    background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
    background: rgba(63, 94, 181, 0.1);
    border-radius: 12px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
    background: rgba(63, 94, 181, 0.2);
}
</style>
