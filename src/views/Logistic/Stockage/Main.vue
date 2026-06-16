<template>
    <AdminLayout>
        <div class="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 sticky top-0 z-30 print:hidden">
            <div class="max-w-7xl mx-auto px-6 py-4">
                <nav class="flex bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl justify-between overflow-x-auto no-scrollbar gap-2 shadow-inner">
                    <button 
                        v-for="(info, key) in menuConfig" 
                        :key="key"
                        @click="currentView = key"
                        :class="[
                            'flex-1 flex items-center justify-center gap-3 px-6 py-3 text-[11px] font-black uppercase tracking-[0.2em] transition-all duration-500 rounded-xl whitespace-nowrap font-poppins',
                            currentView === key 
                                ? 'bg-white dark:bg-slate-700 text-amani-primary shadow-xl transform scale-[1.02] ring-1 ring-slate-200 dark:ring-slate-600' 
                                : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
                        ]"
                    >
                        <component :is="info.icon" class="w-4 h-4" :class="currentView === key ? 'text-amani-primary' : 'text-slate-400'" />
                        {{ info.label }}
                    </button>
                </nav>
            </div>
        </div>

        <div class="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-500">
            <Transition 
                mode="out-in" 
                enter-active-class="transition duration-300 ease-out" 
                enter-from-class="opacity-0 translate-y-4" 
                enter-to-class="opacity-100 translate-y-0"
                leave-active-class="transition duration-200 ease-in"
                leave-from-class="opacity-100 translate-y-0"
                leave-to-class="opacity-0 -translate-y-4"
            >
                <Dashboard v-if="currentView === 'dashboard'" :key="currentView" />
                <Immobiliers v-else-if="currentView === 'immobiliers'" :key="currentView" />
                <Produits v-else-if="currentView === 'produits'" :key="currentView" />
                <ReceptionStockage v-else-if="currentView === 'reception'" :key="currentView" />
                <StockTransit v-else-if="currentView === 'stocktransit'" :key="currentView" />
                <StockInventory v-else-if="currentView === 'stockinventory'" :key="currentView" />
                <PlanGeneral v-else-if="currentView === 'plangeneral'" :key="currentView" />
                <PlanStockage v-else-if="currentView === 'planstockage'" :key="currentView" />
                <Itineraires v-else-if="currentView === 'itineraires'" :key="currentView" />
                <BesoinsStockage v-else-if="currentView === 'besoins'" :key="currentView" />
                <StockLivraison v-else-if="currentView === 'livraison'" :key="currentView" />
                <Agents v-else-if="currentView === 'agents'" :key="currentView" />
                <div v-else class="hidden"></div>
            </Transition>
        </div>
    </AdminLayout>
</template>

<script setup>
import { ref } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue';
import { 
    LayoutDashboard, Warehouse, Package, Truck, ClipboardList,
    FileText, Map, ShoppingCart, Truck as TruckIcon, Users,
    Boxes, MapPin, ArrowDownToLine
} from 'lucide-vue-next';

import Dashboard from './Dashboard.vue'
import Immobiliers from './Immobiliers.vue'
import Produits from './produits.vue'
import ReceptionStockage from './ReceptionStockage.vue'
import StockTransit from './StockTransit.vue'
import StockInventory from './StockInventory.vue'
import PlanGeneral from './PlanGeneral.vue'
import PlanStockage from './PlanStockage.vue'
import Itineraires from './Itineraires.vue'
import BesoinsStockage from './BesoinsStockage.vue'
import StockLivraison from './StockLivraison.vue'
import Agents from './Agents.vue'

const currentView = ref('dashboard')

const menuConfig = {
    dashboard: { label: 'Dashboard', icon: LayoutDashboard },
    immobiliers: { label: 'Immobiliers', icon: Warehouse },
    produits: { label: 'Produits', icon: Package },
    reception: { label: 'Réception', icon: ArrowDownToLine },
    stocktransit: { label: 'En Transit', icon: Truck },
    stockinventory: { label: 'Inventaire', icon: ClipboardList },
    plangeneral: { label: 'Plan Général', icon: FileText },
    planstockage: { label: 'Plan Stockage', icon: Boxes },
    itineraires: { label: 'Itinéraires', icon: Map },
    besoins: { label: 'Besoins', icon: ShoppingCart },
    livraison: { label: 'Livraison', icon: TruckIcon },
    agents: { label: 'Agents', icon: Users },
}
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
</style>
