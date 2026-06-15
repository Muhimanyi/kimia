<template>
    <div class="space-y-6">
        <!-- Stats Row -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div v-for="stat in stats" :key="stat.label" 
                class="bg-white/50 dark:bg-slate-900/50 backdrop-blur-xl p-6 rounded-2xl border border-white dark:border-slate-800 shadow-sm group hover:scale-[1.02] transition-all duration-500">
                <div class="flex items-center gap-4">
                    <div :class="stat.color" class="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
                        <component :is="stat.icon" class="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <p class="text-[10px] font-black uppercase text-slate-400 tracking-widest">{{ stat.label }}</p>
                        <p class="text-xl font-black text-amani-primary dark:text-white font-poppins">{{ stat.value }}</p>
                    </div>
                </div>
            </div>
        </div>

        <!-- Archives Table -->
        <div class="bg-white/50 dark:bg-slate-900/50 backdrop-blur-xl rounded-2xl border border-white dark:border-slate-800 shadow-xl overflow-hidden">
            <div class="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/30">
                <div class="flex items-center gap-4">
                    <div class="w-10 h-10 bg-amani-primary rounded-xl flex items-center justify-center shadow-lg">
                        <History class="w-5 h-5 text-white" />
                    </div>
                    <div>
                        <h3 class="text-sm font-black uppercase tracking-tighter text-amani-primary dark:text-white font-poppins">Historique des Ventes</h3>
                        <p class="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Archives des transactions validées</p>
                    </div>
                </div>
                
                <div class="flex items-center gap-3">
                    <div class="relative group">
                        <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-400 group-focus-within:text-amani-accent transition-colors" />
                        <input type="text" v-model="searchQuery" placeholder="Rechercher un dossier..." 
                            class="pl-9 pr-4 py-2 bg-white dark:bg-slate-800 border-none rounded-xl text-[10px] font-black uppercase outline-none focus:ring-1 focus:ring-amani-accent transition-all dark:text-white shadow-inner" />
                    </div>
                    <button class="p-2 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 hover:text-amani-accent transition-colors shadow-sm">
                        <Filter class="w-4 h-4" />
                    </button>
                </div>
            </div>

            <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="text-[9px] font-black uppercase text-slate-400 tracking-[0.2em] border-b border-slate-100 dark:border-slate-800 font-poppins">
                            <th class="p-6">Référence</th>
                            <th class="p-6">Client</th>
                            <th class="p-6 text-center">Articles</th>
                            <th class="p-6 text-right">Montant Total</th>
                            <th class="p-6 text-center">Règlement</th>
                            <th class="p-6 text-right">Date</th>
                            <th class="p-6 text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-50 dark:divide-slate-800 text-xs font-black">
                        <tr v-for="sale in filteredSales" :key="sale.id" class="group hover:bg-white/80 dark:hover:bg-slate-800/50 transition-all duration-300">
                            <td class="p-6">
                                <span class="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-[10px] font-mono text-amani-primary dark:text-amani-accent">{{ sale.id }}</span>
                            </td>
                            <td class="p-6">
                                <div class="flex items-center gap-3">
                                    <div class="w-8 h-8 rounded-full bg-amani-primary/10 flex items-center justify-center text-amani-primary dark:text-white font-black text-[10px]">
                                        {{ sale.client.nom.charAt(0) }}
                                    </div>
                                    <div>
                                        <p class="uppercase text-amani-primary dark:text-white font-poppins leading-none">{{ sale.client.nom }}</p>
                                        <p class="text-[8px] text-slate-400 mt-1 uppercase">{{ sale.client.adresse }}</p>
                                    </div>
                                </div>
                            </td>
                            <td class="p-6 text-center">
                                <div class="flex -space-x-2 justify-center">
                                    <div v-for="(item, idx) in sale.items.slice(0, 3)" :key="idx" 
                                        class="w-7 h-7 rounded-lg border-2 border-white dark:border-slate-900 bg-slate-100 dark:bg-slate-800 flex items-center justify-center shadow-sm overflow-hidden"
                                        v-tooltip="item.name">
                                        <img v-if="item.image" :src="item.image" class="w-full h-full object-cover" />
                                        <Package v-else class="w-3 h-3 text-slate-400" />
                                    </div>
                                    <div v-if="sale.items.length > 3" class="w-7 h-7 rounded-lg border-2 border-white dark:border-slate-900 bg-amani-accent text-white flex items-center justify-center text-[8px] font-black shadow-sm relative z-10">
                                        +{{ sale.items.length - 3 }}
                                    </div>
                                </div>
                            </td>
                            <td class="p-6 text-right font-black text-amani-primary dark:text-amani-accent text-sm font-poppins">
                                ${{ sale.total.toLocaleString() }}
                            </td>
                            <td class="p-6 text-center">
                                <span :class="getStatusClass(sale.status)" class="px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest border">
                                    {{ sale.status }}
                                </span>
                            </td>
                            <td class="p-6 text-right">
                                <div class="flex flex-col items-end">
                                    <p class="text-[10px] text-amani-primary dark:text-white">{{ sale.date }}</p>
                                    <p class="text-[8px] text-slate-400 uppercase tracking-widest">{{ sale.time }}</p>
                                </div>
                            </td>
                            <td class="p-6 text-center">
                                <div class="flex gap-1 justify-center">
                                    <button class="p-2 text-slate-400 hover:text-amani-primary dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all">
                                        <Eye class="w-4 h-4" />
                                    </button>
                                    <button class="p-2 text-slate-400 hover:text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-950/20 rounded-xl transition-all">
                                        <Printer class="w-4 h-4" />
                                    </button>
                                </div>
                            </td>
                        </tr>

                        <tr v-if="filteredSales.length === 0">
                            <td colspan="7" class="p-20 text-center opacity-30">
                                <History class="w-16 h-16 mx-auto mb-6 text-slate-300" />
                                <p class="text-xs font-black uppercase tracking-widest font-poppins">Aucune vente trouvée dans les archives</p>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { 
    History, Search, Filter, Package, Eye, Printer, 
    TrendingUp, CreditCard, Clock, CheckCircle 
} from 'lucide-vue-next';

const searchQuery = ref('');
const salesHistory = ref([]);

// --- STATS DYNAMIQUES ---
const stats = computed(() => [
    { label: 'Chiffre d\'Affaires', value: '$' + salesHistory.value.reduce((sum, s) => sum + s.total, 0).toLocaleString(), icon: TrendingUp, color: 'bg-amani-primary' },
    { label: 'Ventes Crédit', value: salesHistory.value.filter(s => s.status === 'Crédit').length, icon: CreditCard, color: 'bg-rose-500' },
    { label: 'Transactions', value: salesHistory.value.length, icon: CheckCircle, color: 'bg-emerald-500' },
    { label: 'En Attente', value: 0, icon: Clock, color: 'bg-amber-500' }
]);

// --- MOCK DATA ---
const defaultSales = [
    {
        id: 'FAC-88291',
        client: { nom: 'Amani Corporate', adresse: 'Goma / Karisimbi' },
        items: [
            { name: 'Macbook Pro 14"', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=300' },
            { name: 'Service Logistique', image: null }
        ],
        total: 2500,
        status: 'Comptant',
        date: '28 Avr 2026',
        time: '14:20'
    },
    {
        id: 'FAC-77102',
        client: { nom: 'Jean Dupont', adresse: 'Kinshasa / Gombe' },
        items: [
            { name: 'Ciment Sacs 50kg', image: 'https://images.unsplash.com/photo-1518709594023-6eab9d7ae86f?auto=format&fit=crop&q=80&w=300' },
            { name: 'Transport Lufu', image: null }
        ],
        total: 12450,
        status: 'Crédit',
        date: '27 Avr 2026',
        time: '09:15'
    },
    {
        id: 'FAC-66512',
        client: { nom: 'Marie Kabila', adresse: 'Lubumbashi / Golf' },
        items: [
            { name: 'Louage Grue Liebherr', image: 'https://images.unsplash.com/photo-1541804193655-f2d159074b88?auto=format&fit=crop&q=80&w=300' }
        ],
        total: 4500,
        status: 'Partiel',
        date: '25 Avr 2026',
        time: '16:45'
    }
];

onMounted(() => {
    const saved = localStorage.getItem('amani_sales_history');
    if (saved) {
        salesHistory.value = JSON.parse(saved);
    } else {
        salesHistory.value = defaultSales;
    }
});

const filteredSales = computed(() => {
    if (!searchQuery.value) return salesHistory.value;
    const q = searchQuery.value.toLowerCase();
    return salesHistory.value.filter(s => 
        s.id.toLowerCase().includes(q) || 
        s.client.nom.toLowerCase().includes(q)
    );
});

function getStatusClass(status) {
    switch (status) {
        case 'Comptant': return 'bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-950/20';
        case 'Crédit': return 'bg-rose-50 text-rose-600 border-rose-100 dark:bg-rose-950/20';
        case 'Partiel': return 'bg-amber-50 text-amber-600 border-amber-100 dark:bg-amber-950/20';
        default: return 'bg-slate-50 text-slate-600 border-slate-100';
    }
}
</script>

<style scoped>
.font-poppins { font-family: 'Poppins', sans-serif; }
.font-inter { font-family: 'Inter', sans-serif; }
</style>