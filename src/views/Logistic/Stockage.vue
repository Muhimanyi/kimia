<template>
    <AdminLayout>
        <!-- HEADER PREMIUM -->
        <div
            class="flex justify-between items-center bg-white dark:bg-gray-900 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 mb-8">
            <div>
                <h1 class="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tight">Gestion des
                    Entrepôts</h1>
                <p class="text-[10px] text-slate-500 font-bold uppercase tracking-widest ">Inventaire Temps Réel & Grand
                    Livre de Stock</p>
            </div>
            <div class="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border dark:border-slate-700">
                <button @click="viewMode = 'inventory'"
                    :class="viewMode === 'inventory' ? 'bg-white dark:bg-slate-700 shadow text-indigo-600 dark:text-white' : 'text-slate-500'"
                    class="px-4 py-2 rounded-xl font-black text-[9px] transition-all tracking-widest uppercase">Inventaire</button>
                <button @click="viewMode = 'ledger'"
                    :class="viewMode === 'ledger' ? 'bg-white dark:bg-slate-700 shadow text-emerald-600 dark:text-white' : 'text-slate-500'"
                    class="px-4 py-2 rounded-xl font-black text-[9px] transition-all tracking-widest uppercase">Grand
                    Livre</button>
            </div>
        </div>

        <!-- FILTERS -->
        <div
            class="mb-8 p-6 bg-white dark:bg-gray-900 rounded-xl border border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-4 gap-6">
            <div>
                <label class="block text-[9px] font-black text-slate-400 uppercase mb-2 tracking-widest">Dépôt
                    Ciblé</label>
                <select v-model="selectedDepot"
                    class="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl px-4 py-3 text-xs font-black uppercase text-slate-700 dark:text-white">
                    <option value="all">Tous les Dépôts</option>
                    <option v-for="d in depots" :key="d">{{ d }}</option>
                </select>
            </div>
            <div>
                <label class="block text-[9px] font-black text-slate-400 uppercase mb-2 tracking-widest">Type
                    Produit</label>
                <select v-model="selectedType"
                    class="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl px-4 py-3 text-xs font-black uppercase text-slate-700 dark:text-white">
                    <option value="all">Tous les Types</option>
                    <option v-for="type in availableTypes" :key="type">{{ type }}</option>
                </select>
            </div>
            <div class="md:col-span-2 flex items-end gap-3">
                <button @click="openReception()"
                    class="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl py-3.5 font-black text-[10px] uppercase tracking-widest transition shadow-lg shadow-emerald-100 flex items-center justify-center gap-2">
                    <Plus class="w-4 h-4" /> Réception
                </button>
                <button @click="openTransfer()"
                    class="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl py-3.5 font-black text-[10px] uppercase tracking-widest transition shadow-lg shadow-indigo-100 flex items-center justify-center gap-2">
                    <ArrowRightLeft class="w-4 h-4" /> Transfert
                </button>
                <button @click="printReport"
                    class="flex-1 bg-slate-900 text-white rounded-xl py-3.5 font-black text-[10px] uppercase tracking-widest transition shadow-lg flex items-center justify-center gap-2">
                    <Printer class="w-4 h-4" /> PDF
                </button>
            </div>
        </div>

        <!-- VIEW 1: INVENTORY -->
        <div v-if="viewMode === 'inventory'"
            class="bg-white dark:bg-gray-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm overflow-hidden animate-in fade-in duration-500">
            <div
                class="p-6 border-b dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/20">
                <h2 class="text-xs font-black text-slate-400 uppercase tracking-widest ">État du Stock Disponible</h2>
                <div class="flex gap-2">
                    <span class="px-3 py-1 bg-amber-100 text-amber-600 rounded-xl text-[8px] font-black uppercase">⚠️ {{
                        lowStockCount }} ALERTS MIN</span>
                </div>
            </div>
            <div class="overflow-x-auto">
                <table class="w-full text-[10px] border-separate border-spacing-0">
                    <thead class="bg-slate-50 dark:bg-slate-800 text-slate-400 font-black uppercase ">
                        <tr>
                            <th class="p-6 text-left">Produit (SKU)</th>
                            <th class="p-6 text-left">Emballage / Format</th>
                            <th class="p-6 text-left">Dépôt</th>
                            <th class="p-6 text-center">Position</th>
                            <th class="p-6 text-right">Dispo</th>
                            <th class="p-6 text-right">Min</th>
                            <th class="p-6 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                        <tr v-for="(item, i) in filteredStock" :key="i"
                            class="hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group">
                            <td
                                class="p-6 font-black text-slate-700 dark:text-white uppercase group-hover:text-indigo-600">
                                {{ item.product }}
                                <p class="text-[8px] font-bold text-slate-400 tracking-tighter">{{ item.sku }} | {{
                                    item.type }}</p>
                            </td>
                            <td class="p-6 font-bold text-slate-500 uppercase">{{ item.format }}</td>
                            <td class="p-6 flex items-center gap-2">
                                <div class="w-2 h-2 rounded-full bg-emerald-500"></div>
                                <span class="font-black text-slate-700 dark:text-slate-300 uppercase">{{ item.depot
                                    }}</span>
                            </td>
                            <td class="p-6 text-center  text-slate-400 font-bold uppercase">{{ item.location }}</td>
                            <td class="p-6 text-right">
                                <span
                                    :class="item.qty <= item.min ? 'bg-red-100 text-red-600 dark:bg-red-900/30' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'"
                                    class="px-4 py-2 rounded-xl font-black text-sm ">
                                    {{ item.qty }}
                                </span>
                            </td>
                            <td class="p-6 text-right text-slate-400 font-black">{{ item.min }}</td>
                            <td class="p-6 text-right">
                                <div class="flex justify-end gap-2">
                                    <button @click="openReception(item)"
                                        class="text-emerald-500 hover:text-emerald-700 transition-all">
                                        <PlusCircle class="w-4 h-4" />
                                    </button>
                                    <button @click="openTransfer(item)"
                                        class="text-indigo-500 hover:text-indigo-700 transition-all">
                                        <ArrowRightLeft class="w-4 h-4" />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- VIEW 2: GRAND LIVRE (LEDGER) -->
        <div v-else
            class="bg-white dark:bg-gray-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm overflow-hidden animate-in slide-in-from-right-10 duration-500">
            <div
                class="p-6 border-b dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/20">
                <h2 class="text-xs font-black text-slate-400 uppercase tracking-widest ">Historique Détaillé des
                    Mouvements de Stock</h2>
                <div class="flex gap-2">
                    <input type="date"
                        class="bg-white dark:bg-slate-700 border-none rounded-xl p-2 text-[10px] font-black" />
                    <span class="text-slate-300">→</span>
                    <input type="date"
                        class="bg-white dark:bg-slate-700 border-none rounded-xl p-2 text-[10px] font-black" />
                </div>
            </div>
            <div class="overflow-x-auto">
                <table class="w-full text-[10px] border-separate border-spacing-0">
                    <thead class="bg-slate-50 dark:bg-slate-800 text-slate-400 font-black uppercase ">
                        <tr>
                            <th class="p-6 text-left">Date / Heure</th>
                            <th class="p-6 text-left">Réf. Operation</th>
                            <th class="p-6 text-left">Produit & Dépôt</th>
                            <th class="p-6 text-right text-emerald-600">Entrée (+)</th>
                            <th class="p-6 text-right text-red-500">Sortie (-)</th>
                            <th class="p-6 text-right font-black">SOLDE (Balance)</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                        <tr v-for="log in ledger" :key="log.id"
                            class="hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                            <td class="p-6 border-l-4"
                                :class="log.type === 'IN' ? 'border-emerald-500' : 'border-red-500'">
                                <p class="font-black text-slate-700 dark:text-white">{{ log.date }}</p>
                                <p class="text-[8px] font-bold text-slate-400">{{ log.time }}</p>
                            </td>
                            <td class="p-6">
                                <span
                                    class="bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-xl font-black text-slate-600 dark:text-slate-400 uppercase">{{
                                    log.ref }}</span>
                                <p class="text-[8px] text-slate-400 font-bold uppercase mt-1">{{ log.motive }}</p>
                            </td>
                            <td class="p-6 ">
                                <p class="font-black text-slate-700 dark:text-slate-300 uppercase">{{ log.product }}</p>
                                <p class="text-[9px] font-bold text-slate-400 uppercase">{{ log.depot }}</p>
                            </td>
                            <td class="p-6 text-right font-black text-emerald-600 text-sm">{{ log.type === 'IN' ? '+' +
                                log.qty : '--' }}</td>
                            <td class="p-6 text-right font-black text-red-500 text-sm">{{ log.type === 'OUT' ? '-' +
                                log.qty : '--' }}</td>
                            <td
                                class="p-6 text-right font-black text-slate-900 dark:text-white bg-slate-50/50 dark:bg-slate-800/50 text-base  tracking-tighter">
                                {{ log.balance }}
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- RECEPTION MODAL -->
        <Modal v-if="showReception" @close="closeModal">
            <template #body>
                <div
                    class="relative w-full max-w-2xl bg-white dark:bg-gray-900 rounded-xl shadow-2xl p-6 overflow-y-auto max-h-[90vh]">
                    <h2 class="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tight mb-8">
                        Réception de Marchandises</h2>
                    <form @submit.prevent="saveReception" class="space-y-6">
                        <div
                            class="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
                            <div class="md:col-span-2">
                                <label
                                    class="text-[9px] font-black text-slate-400 uppercase tracking-widest pl-2 mb-1 block">Produit</label>
                                <ProductSelector 
                                    v-model="form.product_id"
                                    :products="productsNormalized"
                                    @created="handleProductCreated"
                                />
                            </div>
                            <div>
                                <label
                                    class="text-[9px] font-black text-slate-400 uppercase tracking-widest pl-2 mb-1 block">Conditionnement
                                    / Format</label>
                                <select v-model="form.format"
                                    class="w-full bg-white dark:bg-gray-800 border-none rounded-xl px-4 py-3 text-xs font-black uppercase">
                                    <option v-for="f in availableFormats" :key="f">{{ f }}</option>
                                </select>
                            </div>
                            <div>
                                <label
                                    class="text-[9px] font-black text-slate-400 uppercase tracking-widest pl-2 mb-1 block">Quantité
                                    de Colis / Unités</label>
                                <input type="number" v-model.number="form.qty"
                                    class="w-full bg-white dark:bg-gray-800 border-none rounded-xl px-4 py-3 text-sm font-black " />
                            </div>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 ">
                            <div>
                                <label
                                    class="text-[9px] font-black text-slate-400 uppercase tracking-widest pl-2 mb-1 block">Dépôt
                                    de Réception</label>
                                <select v-model="form.depot"
                                    class="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl px-4 py-3 text-xs font-black uppercase">
                                    <option v-for="d in depots" :key="d">{{ d }}</option>
                                </select>
                            </div>
                            <div>
                                <label
                                    class="text-[9px] font-black text-slate-400 uppercase tracking-widest pl-2 mb-1 block">Emplacement
                                    Physique</label>
                                <input v-model="form.location" placeholder="Ex: Rack A-5, Zone Froid..."
                                    class="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl px-4 py-3 text-xs font-bold" />
                            </div>
                        </div>

                        <button type="submit"
                            class="w-full py-5 bg-emerald-600 text-white rounded-xl font-black uppercase tracking-[0.2em] text-[10px] shadow-xl hover:bg-emerald-700 transition-all active:scale-95">
                            Valider l'Entrée en Stock
                        </button>
                    </form>
                </div>
            </template>
        </Modal>

        <!-- PRINT MODAL / PREVIEW -->
        <Modal v-if="showPrintPreview" @close="showPrintPreview = false">
            <template #body>
                <div
                    class="relative w-full max-w-5xl bg-white rounded-xl p-6 overflow-y-auto max-h-[90vh] shadow-2xl printable">
                    <div class="flex justify-between items-start border-b-2 border-slate-900 pb-10 mb-10">
                        <div class="space-y-2">
                            <h1 class="text-4xl font-black tracking-tighter uppercase ">Grand Livre de Stock</h1>
                            <p class="text-xs font-bold text-slate-500 uppercase tracking-widest">AMANI VISION ERP -
                                LOGISTIQUE</p>
                        </div>
                        <div class="text-right text-[10px] font-bold text-slate-400 uppercase space-y-1">
                            <p>Date d'Extraction : {{ new Date().toLocaleString() }}</p>
                            <p>Extraction par : Administrateur</p>
                            <p>Période : Du 01/04/24 au 30/04/24</p>
                        </div>
                    </div>

                    <table class="w-full text-[10px] border-collapse mb-10">
                        <thead>
                            <tr class="bg-slate-100 text-slate-600 font-black uppercase border border-slate-200">
                                <th class="p-3 border">Date</th>
                                <th class="p-3 border">Réf</th>
                                <th class="p-3 border text-left">Article</th>
                                <th class="p-3 border text-right">IN</th>
                                <th class="p-3 border text-right">OUT</th>
                                <th class="p-3 border text-right">SOLDE</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="log in ledger" :key="log.id" class="border">
                                <td class="p-3 border text-center">{{ log.date }}</td>
                                <td class="p-3 border text-center font-bold">{{ log.ref }}</td>
                                <td class="p-3 border uppercase font-black">{{ log.product }} ({{ log.depot }})</td>
                                <td class="p-3 border text-right text-emerald-600 font-black">{{ log.type === 'IN' ?
                                    log.qty : '--' }}</td>
                                <td class="p-3 border text-right text-red-500 font-black">{{ log.type === 'OUT' ?
                                    log.qty : '--' }}</td>
                                <td class="p-3 border text-right bg-slate-50 font-black text-sm">{{ log.balance }}</td>
                            </tr>
                        </tbody>
                    </table>

                    <div class="grid grid-cols-2 gap-6 pt-20 border-t border-dashed">
                        <div class="text-center">
                            <p class="text-[9px] font-black uppercase mb-12">VISA RESPONSABLE STOCK</p>
                            <div class="w-48 h-12 border-b-2 border-slate-300 mx-auto"></div>
                        </div>
                        <div class="text-center">
                            <p class="text-[9px] font-black uppercase mb-12">VISA DIRECTION LOGISTIQUE</p>
                            <div class="w-48 h-12 border-b-2 border-slate-300 mx-auto"></div>
                        </div>
                    </div>

                    <div class="mt-10 flex justify-end gap-3 no-print">
                        <button @click="executePrint"
                            class="px-8 py-3 bg-slate-900 text-white rounded-xl font-black text-[10px] uppercase tracking-widest">Imprimer
                            / PDF</button>
                        <button @click="showPrintPreview = false"
                            class="px-8 py-3 bg-slate-100 text-slate-400 rounded-xl font-black text-[10px] uppercase tracking-widest">Fermer</button>
                    </div>
                </div>
            </template>
        </Modal>

        <datalist id="products">
            <option v-for="p in products" :key="p.name">{{ p.name }}</option>
        </datalist>

    </AdminLayout>
</template>

<script setup>
import { ref, computed } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import Modal from '@/components/profile/Modal.vue'
import ProductSelector from '@/components/common/ProductSelector.vue'
import { Plus, ArrowRightLeft, Printer, PlusCircle } from 'lucide-vue-next'

const viewMode = ref('inventory') // inventory | ledger
const showReception = ref(false)
const showTransfer = ref(false)
const showPrintPreview = ref(false)

// --- DONNÉES ---
const availableTypes = ref(["Matière Première", "Composant", "Produit Fini", "Fourniture", "Pièce de Rechange"])
const depots = ref(["Dépôt Central", "Entrepôt Froid", "Dépôt Nord", "Dépôt Sud"])
const products = ref([
    { name: "Eau Amani 1.5L", type: "Produit Fini", formats: ["Pack 6 Biles", "Vrac"] },
    { name: "Sacs de Sucre 50kg", type: "Matière Première", formats: ["Sac"] },
    { name: "Filtres Groupe Electrogène", type: "Pièce de Rechange", formats: ["Unité"] }
])

const productsNormalized = computed(() => {
    return products.value.map(p => ({
        id: p.name, // Using name as ID for simplicity in this mock
        name: p.name,
        sku: p.sku || 'N/A',
        price: p.price || 0,
        category: p.type
    }))
})

const handleProductCreated = (newProd) => {
    products.value.push({
        name: newProd.name,
        type: newProd.category,
        formats: ["Unité"],
        sku: newProd.sku,
        price: newProd.price
    })
    form.value.product_id = newProd.name
}

const stock = ref([
    { product: "Eau Amani 1.5L", type: "Produit Fini", format: "Pack 6 Biles", depot: "Dépôt Central", qty: 450, min: 100, sku: "AM-15-P", location: "Halle 1 / A" },
    { product: "Sacs de Sucre 50kg", type: "Matière Première", format: "Sac", depot: "Entrepôt Froid", qty: 25, min: 50, sku: "SU-50-S", location: "Zone Froid B" },
])

const ledger = ref([
    { id: 1, date: "12/04/2024", time: "09:30", ref: "REC-2024-001", type: "IN", qty: 100, product: "Eau Amani 1.5L", depot: "Dépôt Central", balance: 100, motive: "Achat Fournisseur X" },
    { id: 2, date: "14/04/2024", time: "14:15", ref: "TRA-2024-045", type: "OUT", qty: 20, product: "Eau Amani 1.5L", depot: "Dépôt Central", balance: 80, motive: "Transfert vers Dépôt Nord" },
    { id: 3, date: "15/04/2024", time: "11:00", ref: "PROD-102", type: "IN", qty: 370, product: "Eau Amani 1.5L", depot: "Dépôt Central", balance: 450, motive: "Sortie de Production" }
])

// --- FILTRES ---
const selectedDepot = ref('all')
const selectedType = ref('all')

const filteredStock = computed(() => {
    return stock.value.filter(s => {
        const d = selectedDepot.value === 'all' || s.depot === selectedDepot.value
        const t = selectedType.value === 'all' || s.type === selectedType.value
        return d && t
    })
})

const lowStockCount = computed(() => stock.value.filter(s => s.qty <= s.min).length)

// --- ACTIONS ---
const form = ref({ product_id: '', format: '', qty: 0, depot: '', location: '', from: '' })

const availableFormats = computed(() => {
    const p = products.value.find(x => x.name === form.value.product_id)
    return p ? p.formats : []
})

function openReception(item = null) {
    if (item) form.value = { product: item.product, format: item.format, qty: 0, depot: item.depot, location: item.location }
    else form.value = { product: '', format: '', qty: 0, depot: depots.value[0], location: '' }
    showReception.value = true
}

function openTransfer(item = null) {
    // Similar to reception but with target depot
    openReception(item)
}

function closeModal() { showReception.value = false; showTransfer.value = false; }

function saveReception() {
    // Logic to add to stock and create a ledger entry
    alert("Mouvement enregistré dans le Grand Livre")
    closeModal()
}

function printReport() {
    showPrintPreview.value = true
}

function executePrint() {
    window.print()
}

</script>

<style>
@media print {
    .no-print {
        display: none !important;
    }

    body * {
        visibility: hidden;
    }

    .printable,
    .printable * {
        visibility: visible;
    }

    .printable {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
    }
}
</style>
