<template>
    <div class="space-y-4 animate-in fade-in duration-700 font-inter text-slate-800 dark:text-slate-100">

        <!-- HEADER -->
        <header
            class="flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl p-4 rounded-xl border border-white dark:border-slate-800 shadow-xl">
            <div class="flex items-center gap-5">
                <div
                    class="w-16 h-16 bg-amani-primary text-white rounded-xl flex items-center justify-center shadow-2xl overflow-hidden group">
                    <BarChart3 class="w-8 h-8 group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div class="text-left">
                    <h1
                        class="text-3xl font-black font-poppins uppercase tracking-tighter leading-none text-amani-primary dark:text-white">
                        Dashboard <span class="text-amani-accent">Immobilier</span>
                    </h1>
                    <p
                        class="text-[10px] font-black uppercase text-slate-400 tracking-[0.3em] mt-2 flex items-center gap-2">
                        <span class="w-2 h-2 bg-amani-accent rounded-xl animate-pulse"></span>
                        Vue Synthétique Opérationnelle
                    </p>
                </div>
            </div>

            <div class="flex flex-wrap items-center gap-3">
                <div class="relative group">
                    <Search
                        class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-amani-primary transition-colors" />
                    <input v-model="q" @input="applyFilter" placeholder="Rechercher un actif..."
                        class="pl-11 pr-6 py-4 bg-white/50 dark:bg-slate-800/50 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black uppercase tracking-widest outline-none focus:border-amani-primary focus:ring-4 focus:ring-amani-primary/5 transition-all w-64 shadow-inner" />
                </div>
                <button @click="refresh"
                    class="p-4 bg-white dark:bg-slate-800 text-amani-primary dark:text-white rounded-xl border border-slate-100 dark:border-slate-700 shadow-lg hover:-translate-y-1 transition-all active:scale-95">
                    <RefreshCw class="w-5 h-5" />
                </button>
                <button @click="exportPdf"
                    class="px-6 py-4 bg-white dark:bg-slate-800 text-amani-primary dark:text-white rounded-xl border border-slate-100 dark:border-slate-700 font-black text-[10px] uppercase tracking-widest shadow-lg hover:-translate-y-1 transition-all flex items-center gap-3">
                    <Download class="w-4 h-4" /> PDF
                </button>
            </div>
        </header>

        <!-- KPI Row -->
        <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div @click="currentView = 'Liste'"
                class="group cursor-pointer bg-white/80 dark:bg-slate-900/80 backdrop-blur-md p-4 rounded-xl border border-white dark:border-slate-800 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 relative overflow-hidden">
                <div
                    class="absolute -right-4 -top-4 w-24 h-24 bg-amani-primary/5 rounded-full group-hover:scale-150 transition-transform duration-700">
                </div>
                <div class="flex justify-between items-start mb-4 relative z-10">
                    <div class="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-xl text-blue-600">
                        <Building2 class="w-6 h-6" />
                    </div>
                    <ArrowUpRight
                        class="w-5 h-5 text-slate-300 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </div>
                <div class="text-3xl font-black text-amani-primary dark:text-white tabular-nums tracking-tighter">{{
                    stats.total }}</div>
            </div>

            <div
                class="group bg-white/80 dark:bg-slate-900/80 backdrop-blur-md p-4 rounded-xl border border-white dark:border-slate-800 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 relative overflow-hidden">
                <div
                    class="absolute -right-4 -top-4 w-24 h-24 bg-emerald-500/5 rounded-full group-hover:scale-150 transition-transform duration-700">
                </div>
                <div class="flex justify-between items-start mb-4 relative z-10">
                    <div class="p-3 bg-emerald-50 dark:bg-emerald-950/30 rounded-xl text-emerald-600">
                        <CheckCircle2 class="w-6 h-6" />
                    </div>
                </div>
                <div class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Actifs Disponibles
                </div>
                <div class="text-3xl font-black text-emerald-600 tabular-nums tracking-tighter">{{ stats.available }}
                </div>
            </div>

            <div
                class="group bg-white/80 dark:bg-slate-900/80 backdrop-blur-md p-4 rounded-xl border border-white dark:border-slate-800 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 relative overflow-hidden">
                <div
                    class="absolute -right-4 -top-4 w-24 h-24 bg-amber-500/5 rounded-full group-hover:scale-150 transition-transform duration-700">
                </div>
                <div class="flex justify-between items-start mb-4 relative z-10">
                    <div class="p-3 bg-amber-50 dark:bg-amber-950/30 rounded-xl text-amber-600">
                        <Wrench class="w-6 h-6" />
                    </div>
                </div>
                <div class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">En Maintenance</div>
                <div class="text-3xl font-black text-amber-600 tabular-nums tracking-tighter">{{ stats.inMaintenance }}
                </div>
            </div>

            <div
                class="group bg-white/80 dark:bg-slate-900/80 backdrop-blur-md p-4 rounded-xl border border-white dark:border-slate-800 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 relative overflow-hidden">
                <div
                    class="absolute -right-4 -top-4 w-24 h-24 bg-[#f67043]/5 rounded-full group-hover:scale-150 transition-transform duration-700">
                </div>
                <div class="flex justify-between items-start mb-4 relative z-10">
                    <div class="p-3 bg-[#f67043]/10 rounded-xl text-[#f67043]">
                        <DollarSign class="w-6 h-6" />
                    </div>
                </div>
                <div class="text-3xl font-black text-amani-accent tabular-nums tracking-tighter">{{
                    formatCurrency(stats.maintenanceCost30d) }}</div>
            </div>
        </section>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <!-- Left: List of assets -->
            <section
                class="lg:col-span-2 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-2xl overflow-hidden shadow-amani-primary/5">
                <div class="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <h2 class="text-xl font-black font-poppins text-amani-primary dark:text-white uppercase tracking-tighter">
                        Inventaire <span class="text-slate-300 dark:text-slate-600">Dynamique</span></h2>
                    <div
                        class="px-4 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-xl text-[9px] font-black uppercase text-slate-500 tracking-widest border border-slate-200/50">
                        {{ filtered.length }} Unités Ciblées
                    </div>
                </div>

                <div class="overflow-x-auto scrollbar-hide">
                    <table class="w-full text-left border-separate border-spacing-0">
                        <thead>
                            <tr class="bg-slate-50/50 dark:bg-slate-800/50">
                                <th class="px-8 py-6 text-[10px] font-black uppercase text-slate-400 tracking-widest">
                                    Actif / ID</th>
                                <th
                                    class="px-8 py-6 text-[10px] font-black uppercase text-slate-400 tracking-widest text-center">
                                    Catégorie</th>
                                <th
                                    class="px-8 py-6 text-[10px] font-black uppercase text-slate-400 tracking-widest text-center">
                                    Statut</th>
                                <th class="px-8 py-6 text-[10px] font-black uppercase text-slate-400 tracking-widest">
                                    Dernière Maint.</th>
                                <th
                                    class="px-8 py-6 text-[10px] font-black uppercase text-slate-400 tracking-widest text-right">
                                    Actions</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                            <tr v-for="item in paginated" :key="item.id"
                                class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-all duration-300">
                                <td class="px-8 py-6">
                                    <div class="font-black text-slate-800 dark:text-white uppercase text-sm">{{
                                        item.nom }}</div>
                                    <div
                                        class="font-mono text-[9px] font-black text-amani-primary dark:text-blue-400 tracking-widest uppercase mt-1">
                                        {{ item.immatriculation || '-' }}</div>
                                </td>
                                <td class="px-8 py-6 text-center">
                                    <span
                                        class="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded-xl text-[9px] font-black uppercase border border-slate-200/50">
                                        {{ item.categorie }}
                                    </span>
                                </td>
                                <td class="px-8 py-6 text-center">
                                    <span :class="statusStyle(item.statut)"
                                        class="px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest border border-current shadow-sm">
                                        {{ item.statut === 'en_maintenance' ? 'Maint' : item.statut === 'en_mission' ?
                                            'Mission' : 'Libre' }}
                                    </span>
                                </td>
                                <td class="px-8 py-6">
                                    <div class="flex items-center gap-2">
                                        <Calendar class="w-3.5 h-3.5 text-slate-300" />
                                        <span class="text-xs font-black text-slate-500 tabular-nums">{{
                                            item.date_derniere_maintenance ? formatDate(item.date_derniere_maintenance)
                                                : '-' }}</span>
                                    </div>
                                </td>
                                <td class="px-8 py-6 text-right">
                                    <button
                                        class="p-3 bg-white dark:bg-slate-800 shadow-lg border border-slate-100 dark:border-slate-700 rounded-xl text-slate-400 hover:text-amani-primary dark:hover:text-blue-400 transition-all transform hover:rotate-12 opacity-0 group-hover:opacity-100">
                                        <ArrowRight class="w-4 h-4" />
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <!-- Pagination -->
                <div class="p-4 bg-slate-50/50 dark:bg-slate-800/50 flex items-center justify-between">
                    <div class="text-[10px] font-black uppercase text-slate-400 tracking-widest">Page {{ page }}
                        <span class="text-slate-200 dark:text-slate-700 mx-2">|</span> Total {{ totalPages }} Pages
                    </div>
                    <div class="flex items-center gap-3">
                        <button @click="prevPage" :disabled="page === 1"
                            class="p-3 bg-white dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-700 rounded-xl disabled:opacity-30 hover:-translate-x-1 transition-all">
                            <ChevronLeft class="w-5 h-5" />
                        </button>
                        <button @click="nextPage" :disabled="page === totalPages"
                            class="p-3 bg-white dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-700 rounded-xl disabled:opacity-30 hover:translate-x-1 transition-all">
                            <ChevronRight class="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </section>

            <!-- Right: Summary cards -->
            <aside class="space-y-8">
                <!-- Entretiens -->
                <div
                    class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-2xl p-4 relative overflow-hidden group">
                    <div
                        class="absolute -right-4 -bottom-4 w-24 h-24 bg-blue-500/5 rounded-full group-hover:scale-150 transition-all duration-700">
                    </div>
                    <h3
                        class="text-sm font-black font-poppins text-amani-primary dark:text-white uppercase tracking-[0.2em] mb-8 flex items-center gap-3">
                        <span class="w-2 h-2 bg-blue-500 rounded-xl"></span> Entretiens Prévus
                    </h3>
                    <div class="space-y-4">
                        <div v-for="m in upcomingMaintenances" :key="m.id"
                            class="p-5 bg-blue-50/50 dark:bg-blue-900/20 border border-blue-100/50 dark:border-blue-800/50 rounded-xl flex flex-col gap-2 relative z-10">
                            <div class="flex justify-between items-start">
                                <span class="text-[11px] font-black text-amani-primary dark:text-blue-300 uppercase">{{
                                    m.nomImmo }}</span>
                                <span
                                    class="text-[8px] font-black bg-amani-primary text-white px-2 py-0.5 rounded-xl shadow-sm">J-{{
                                        calculateCountdown(m.date_due) }}</span>
                            </div>
                            <div class="text-[10px] font-bold text-slate-500 dark:text-slate-400 tracking-tight">{{
                                m.libelle }}</div>
                            <div class="flex items-center gap-2 mt-2 pt-2 border-t border-blue-200/30">
                                <Calendar class="w-3.5 h-3.5 text-blue-300" />
                                <span class="text-[10px] font-black text-blue-600 tabular-nums uppercase">{{
                                    formatDate(m.date_due) }}</span>
                            </div>
                        </div>
                        <div v-if="upcomingMaintenances.length === 0" class="py-12 text-center">
                            <CheckCircle2 class="w-12 h-12 text-slate-100 dark:text-slate-800 mx-auto mb-4" />
                            <p class="text-[10px] font-black text-slate-300 uppercase tracking-widest">
                                Maintenance à jour</p>
                        </div>
                    </div>
                </div>

                <!-- Missions -->
                <div
                    class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-2xl p-4 relative overflow-hidden group">
                    <div
                        class="absolute -right-4 -bottom-4 w-24 h-24 bg-emerald-500/5 rounded-full group-hover:scale-150 transition-all duration-700">
                    </div>
                    <h3
                        class="text-sm font-black font-poppins text-amani-primary dark:text-white uppercase tracking-[0.2em] mb-8 flex items-center gap-3">
                        <span class="w-2 h-2 bg-emerald-500 rounded-xl"></span> Missions Récentes
                    </h3>
                    <div class="space-y-4">
                        <div v-for="ms in recentMissions" :key="ms.id"
                            class="p-5 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl shadow-sm relative z-10 transition-all hover:translate-x-2">
                            <div class="font-black text-[11px] text-amani-primary dark:text-white uppercase mb-2">{{
                                ms.nomImmo }}</div>
                            <div class="flex items-center gap-2 text-[9px] font-bold text-slate-500">
                                <MapPin class="w-3 h-3 text-amani-accent" />
                                <span class="truncate">{{ ms.point_depart }} → {{ ms.point_arrivee }}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Alertes Stock -->
                <div
                    class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-2xl p-4 relative overflow-hidden group">
                    <div
                        class="absolute -right-4 -bottom-4 w-24 h-24 bg-red-500/5 rounded-full group-hover:scale-150 transition-all duration-700">
                    </div>
                    <h3 class="text-sm font-black text-red-600 uppercase tracking-[0.2em] mb-8 flex items-center gap-3">
                        <AlertTriangle class="w-4 h-4" /> Alerte Stocks
                    </h3>
                    <div class="space-y-3">
                        <div v-for="a in lowStockAlerts" :key="a.part_code"
                            class="flex items-center justify-between p-4 bg-red-50/50 dark:bg-red-950/20 border border-red-100/50 dark:border-red-900/50 rounded-xl relative z-10">
                            <div
                                class="text-[10px] font-black text-slate-700 dark:text-slate-300 uppercase tracking-tight">
                                {{ a.part_name }}</div>
                            <div
                                class="text-[10px] font-black text-red-600 bg-white dark:bg-slate-900 px-3 py-1 rounded-xl border border-red-100 shadow-sm">
                                {{ a.qty }} Units</div>
                        </div>
                    </div>
                </div>
            </aside>
        </div>

        <!-- Float Actions -->
        <div class="fixed bottom-12 right-12 flex flex-col gap-4 group/floating">
            <button @click="openMaintenancePlan"
                class="w-16 h-16 bg-white dark:bg-slate-800 text-amani-primary dark:text-white rounded-full shadow-2xl border-4 border-white dark:border-slate-800 flex items-center justify-center hover:scale-110 hover:-translate-y-2 transition-all group-hover/floating:translate-y-0 opacity-0 group-hover/floating:opacity-100 delay-75 shadow-blue-500/10">
                <CalendarPlus class="w-6 h-6" />
            </button>
            <button @click="openCreate"
                class="w-20 h-20 bg-amani-primary text-white rounded-xl shadow-3xl shadow-amani-primary/30 flex items-center justify-center hover:rotate-12 transition-all active:scale-90 relative overflow-hidden group/btn">
                <div
                    class="absolute inset-0 bg-amani-accent translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 -z-10">
                </div>
                <Plus class="w-8 h-8" />
            </button>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import {
    Search, RefreshCw, BarChart3, Building2, CheckCircle2, Wrench, DollarSign,
    Calendar, ArrowRight, ChevronLeft, ChevronRight, MapPin, AlertTriangle,
    Plus, CalendarPlus, ArrowUpRight, Download
} from 'lucide-vue-next'

const mockAssets = [
    { id: 1, nom: 'Camion Alpha Transit', immatriculation: 'KG-001-KNS', categorie: 'Camion', statut: 'disponible', localisation: 'Dépôt Central', date_derniere_maintenance: '2025-11-08' },
    { id: 2, nom: 'Entrepôt Nord Logistique', immatriculation: null, categorie: 'Entrepôt', statut: 'en_maintenance', localisation: 'Route de Kisangani', date_derniere_maintenance: '2025-10-12' },
    { id: 3, nom: 'Fourgon Brave Delivery', immatriculation: 'KG-045-GOM', categorie: 'Fourgon', statut: 'en_mission', localisation: 'Itinéraire B', date_derniere_maintenance: '2025-09-01' },
    { id: 4, nom: 'Générateur Industriel H', immatriculation: 'GEN-882', categorie: 'Groupe', statut: 'disponible', localisation: 'Site Alpha', date_derniere_maintenance: '2025-11-15' },
]

const mockStats = { total: 4, available: 2, inMaintenance: 1, maintenanceCost30d: 4520 }
const mockUpcoming = [{ id: 1, nomImmo: 'Camion Alpha', libelle: 'Vidange & Filtres Hydrauliques', date_due: '2025-12-28' }]
const mockMissions = [{ id: 1, nomImmo: 'Fourgon Brave', point_depart: 'Dépôt A', point_arrivee: 'Client X Kin', status: 'terminée' }]
const mockLowStock = [{ part_code: 'P-001', part_name: 'Filtre Huile Haute Pression', qty: 2 }]

// --- reactive state ---
const assets = ref([])
const stats = ref({ total: 0, available: 0, inMaintenance: 0, maintenanceCost30d: 0 })
const upcomingMaintenances = ref([])
const recentMissions = ref([])
const lowStockAlerts = ref([])

const q = ref('')
const page = ref(1)
const perPage = ref(5)

onMounted(() => {
    assets.value = mockAssets
    stats.value = mockStats
    upcomingMaintenances.value = mockUpcoming
    recentMissions.value = mockMissions
    lowStockAlerts.value = mockLowStock
})

// --- computed ---
const filtered = computed(() => {
    if (!q.value) return assets.value
    const term = q.value.toLowerCase()
    return assets.value.filter(a => (a.nom || '').toLowerCase().includes(term) || (a.immatriculation || '').toLowerCase().includes(term))
})

const totalPages = computed(() => Math.max(1, Math.ceil(filtered.value.length / perPage.value)))
const paginated = computed(() => {
    const start = (page.value - 1) * perPage.value
    return filtered.value.slice(start, start + perPage.value)
})

// --- actions ---
function applyFilter() { page.value = 1 }
function refresh() {
    // Animation simuleé
    const btn = document.querySelector('.fa-sync')
    if (btn) btn.classList.add('fa-spin')
    setTimeout(() => { if (btn) btn.classList.remove('fa-spin') }, 1000)
}
function exportPdf() { alert('Génération d\'audit PDF en cours...') }

function openCreate() { alert('Protocol de création actif') }
function openMaintenancePlan() { alert('Planificateur stratégique actif') }

function prevPage() { if (page.value > 1) page.value-- }
function nextPage() { if (page.value < totalPages.value) page.value++ }

// --- helpers ---
function statusStyle(s) {
    if (s === 'en_maintenance') return 'bg-amber-50 text-amber-600 border-amber-100'
    if (s === 'en_mission') return 'bg-blue-50 text-blue-600 border-blue-100'
    return 'bg-emerald-50 text-emerald-600 border-emerald-100 shadow-emerald-500/10'
}
function formatDate(d) {
    try { return new Date(d).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }) } catch (e) { return d }
}
function formatCurrency(n) {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)
}
function calculateCountdown(date) {
    const d = new Date(date)
    const diff = d - new Date()
    return Math.ceil(diff / (1000 * 60 * 60 * 24))
}
</script>

<style scoped>
.scrollbar-hide::-webkit-scrollbar {
    display: none;
}

.shadow-3xl {
    box-shadow: 0 35px 80px -15px rgba(23, 34, 82, 0.15);
}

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
