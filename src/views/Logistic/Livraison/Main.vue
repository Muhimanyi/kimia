<template>
    <AdminLayout>
        <!-- Premium Glassmorphic Navigation Bar -->
        <div class="sticky top-0 z-50 px-6 py-4 print:hidden">
            <div class="max-w-7xl mx-auto">
                <nav class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-2 rounded-2xl border border-white/20 dark:border-slate-800/50 shadow-2xl flex items-center justify-between gap-2 overflow-x-auto no-scrollbar">
                    <button v-for="(info, key) in menuItems" :key="key" @click="currentView = key" :class="[
                        'flex-1 flex items-center justify-center gap-3 px-6 py-3 text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-500 rounded-xl whitespace-nowrap relative group overflow-hidden',
                        currentView === key
                            ? 'bg-amani-primary text-white shadow-lg shadow-amani-primary/20 scale-[1.02]'
                            : 'text-slate-500 hover:text-amani-primary hover:bg-amani-primary/5'
                    ]">
                        <component :is="info.icon" class="w-4 h-4 transition-transform group-hover:scale-110" />
                        <span class="relative z-10">{{ info.label }}</span>
                        
                        <!-- Active Indicator Glow -->
                        <div v-if="currentView === key" class="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-shimmer"></div>
                    </button>
                </nav>
            </div>
        </div>

        <!-- Dynamic Content Area -->
        <div class="p-6 min-h-[calc(100vh-100px)] animate-in fade-in duration-300 ease-out">
            <Transition mode="out-in" 
                enter-active-class="transition duration-300 ease-out" 
                enter-from-class="translate-y-4 opacity-0" 
                enter-to-class="translate-y-0 opacity-100"
                leave-active-class="transition duration-200 ease-in" 
                leave-from-class="opacity-100" 
                leave-to-class="opacity-0">
                <component v-if="views[currentView]" :is="views[currentView]" />
                <div v-else class="flex flex-col items-center justify-center py-20 text-slate-300 dark:text-slate-700">
                    <AlertTriangle class="w-16 h-16 mb-4 opacity-20" />
                    <p class="text-[11px] font-black uppercase tracking-[0.5em] font-poppins">Segment non localisé</p>
                </div>
            </Transition>
        </div>
    </AdminLayout>
</template>

<script setup>
import { ref, defineAsyncComponent } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import { 
    LayoutDashboard, 
    Truck, 
    PackageSearch, 
    ShoppingCart,
    AlertTriangle 
} from 'lucide-vue-next'

// Lazy load components for performance
const Dashboard = defineAsyncComponent(() => import('./Dashboard.vue'))
const DeliveryOrderProcessing = defineAsyncComponent(() => import('./DeliveryOrderProcessing.vue'))
const ExpeditionClient = defineAsyncComponent(() => import('./ExpeditionClient.vue'))
const Besoins = defineAsyncComponent(() => import('../../Besoin/Livraison.vue'))

const currentView = ref('dashboard')

const menuItems = {
    dashboard: { label: 'Dashboard', icon: LayoutDashboard },
    deliveryOrderProcessing: { label: 'Logistique Expédition', icon: Truck },
    expeditionClient: { label: 'Commandes Clients', icon: PackageSearch },
    Besoins: { label: 'Planification Besoins', icon: ShoppingCart }
}

const views = {
    dashboard: Dashboard,
    deliveryOrderProcessing: DeliveryOrderProcessing,
    expeditionClient: ExpeditionClient,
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

@keyframes shimmer {
    100% { transform: translateX(100%); }
}
.animate-shimmer {
    animation: shimmer 2s infinite;
}
</style>
