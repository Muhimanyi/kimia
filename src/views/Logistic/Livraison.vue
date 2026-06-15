<template>
    <AdminLayout>
        <div class="p-4 lg:p-6 bg-slate-50 dark:bg-slate-950 min-h-full custom-scrollbar">
            <h1 class="text-xl lg:text-2xl font-black text-slate-900 dark:text-white mb-6 uppercase  tracking-tighter">
                Gestion des Livraisons</h1>

            <!-- TABLEAU UNIQUE CONSOLIDE -->
            <div
                class="bg-white dark:bg-slate-900 shadow-sm rounded-xl p-6 border border-slate-100 dark:border-slate-800 mb-10">
                <h2 class="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Tableau des livraisons &
                    transferts</h2>

                <table class="w-full text-left text-[11px]">
                    <thead>
                        <tr
                            class="border-b dark:border-slate-800 text-slate-400 font-black uppercase text-[9px] tracking-widest bg-slate-50/50 dark:bg-slate-950/50">
                            <th class="p-4">Type</th>
                            <th class="p-4">Produit</th>
                            <th class="p-4 text-center">Qté</th>
                            <th class="p-4">Départ</th>
                            <th class="p-4">Destination</th>
                            <th class="p-4">Facture</th>
                            <th class="p-4">Itinéraire</th>
                            <th class="p-4 text-right">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr v-for="(item, index) in allDeliveries" :key="index"
                            class="border-b dark:border-slate-800 hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-all font-bold text-slate-700 dark:text-slate-200 uppercase tracking-tight">
                            <td class="p-4">{{ item.type }}</td>
                            <td class="p-4 ">{{ item.product }}</td>
                            <td class="p-4 text-center font-black">{{ item.quantity }}</td>
                            <td class="p-4 opacity-60">{{ item.from }}</td>
                            <td class="p-4">{{ item.to }}</td>
                            <td class="p-4">{{ item.invoice || 'N/A' }}</td>
                            <td class="p-4  opacity-60">{{ item.route ? item.route.name : 'Local' }}</td>

                            <td class="p-4 flex gap-2 justify-end">
                                <button @click="editDelivery(item)"
                                    class="px-4 py-1.5 rounded-xl bg-emerald-600/10 text-emerald-600 hover:bg-emerald-600 hover:text-white transition-all text-[9px] font-black uppercase">Modifier</button>
                                <button @click="deleteDelivery(index)"
                                    class="px-4 py-1.5 rounded-xl bg-rose-600/10 text-rose-600 hover:bg-rose-600 hover:text-white transition-all text-[9px] font-black uppercase">Supprimer</button>
                            </td>
                        </tr>
                    </tbody>
                </table>

                <div class="mt-8 flex flex-wrap gap-3">
                    <button @click="openModal('local')"
                        class="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-emerald-500/20 transition-all active:scale-95">
                        + Livraison locale
                    </button>

                    <button @click="openModal('long')"
                        class="bg-amber-600 hover:bg-amber-500 text-white px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-amber-500/20 transition-all active:scale-95">
                        + Livraison longue distance
                    </button>

                    <button @click="openModal('transfert')"
                        class="bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 text-white px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg transition-all active:scale-95 border border-slate-700">
                        + Transfert interne
                    </button>
                </div>
            </div>
        </div>

        <Modal v-if="showModal" @close="closeModal">
            <template #body>
                <div
                    class="no-scrollbar relative w-full max-w-[700px] overflow-y-auto rounded-xl bg-white p-4 dark:bg-slate-900 lg:p-6 border border-slate-200 dark:border-slate-800">

                    <h2
                        class="text-xl lg:text-2xl font-black text-slate-900 dark:text-white mb-8  tracking-tighter uppercase">
                        {{ modalTitle }}
                    </h2>

                    <!-- FORMULAIRE -->
                    <form @submit.prevent="saveDelivery">

                        <!-- PRODUIT -->
                        <label class="block mb-2 font-semibold">Produit</label>
                        <input list="products" v-model="form.product"
                            class="w-full p-3 mb-4 bg-gray-100 dark:bg-gray-800 rounded-xl">
                        <datalist id="products">
                            <option v-for="p in products" :key="p">{{ p }}</option>
                        </datalist>

                        <!-- QUANTITE -->
                        <label class="block mb-2 font-semibold">Quantité</label>
                        <input type="number" v-model="form.quantity"
                            class="w-full p-3 mb-4 bg-gray-100 dark:bg-gray-800 rounded-xl">

                        <!-- DEPOTS -->
                        <label class="block mb-2 font-semibold">Dépôt de départ</label>
                        <input list="depots" v-model="form.from"
                            class="w-full p-3 mb-4 bg-gray-100 dark:bg-gray-800 rounded-xl">

                        <label class="block mb-2 font-semibold">Dépôt / Lieu de livraison</label>
                        <input list="depots" v-model="form.to"
                            class="w-full p-3 mb-4 bg-gray-100 dark:bg-gray-800 rounded-xl">

                        <datalist id="depots">
                            <option v-for="d in depots" :key="d">{{ d }}</option>
                        </datalist>

                        <!-- FACTURE SI LIVRAISON NORMALE -->
                        <div v-if="form.type === 'Livraison locale' || form.type === 'Livraison longue distance'">
                            <label class="block mb-2 font-semibold">Facture</label>
                            <input list="factures" v-model="form.invoice"
                                class="w-full p-3 mb-4 bg-gray-100 dark:bg-gray-800 rounded-xl">

                            <datalist id="factures">
                                <option v-for="f in factures" :key="f">{{ f }}</option>
                            </datalist>
                        </div>

                        <!-- ITINERAIRE SI LONGUE DISTANCE / TRANSFERT -->
                        <div v-if="form.type !== 'Livraison locale'">
                            <label class="block mb-2 font-semibold">Itinéraire</label>
                            <select v-model="form.route"
                                class="w-full p-3 mb-4 bg-gray-100 dark:bg-gray-800 rounded-xl">
                                <option disabled value="">Sélectionner</option>
                                <option v-for="r in routes" :key="r.name" :value="r">
                                    {{ r.name }}
                                </option>
                            </select>

                            <!-- POINTS D’ITINERAIRE -->
                            <div v-if="form.route">
                                <h3 class="font-semibold mb-2">Points d’itinéraire</h3>

                                <div v-for="(p, i) in form.route.points" :key="i"
                                    class="p-2 mb-1 rounded bg-gray-200 dark:bg-gray-800">
                                    {{ p }}
                                </div>
                            </div>

                            <!-- CHARGES / FOURNISSEURS -->
                            <label class="block mt-4 mb-2 font-semibold">Fournisseur</label>
                            <input list="fournisseurs" v-model="form.vendor"
                                class="w-full p-3 mb-4 bg-gray-100 dark:bg-gray-800 rounded-xl">

                            <datalist id="fournisseurs">
                                <option v-for="v in vendors" :key="v">{{ v }}</option>
                            </datalist>

                            <label class="block mb-2 font-semibold">Montant total (confirmation)</label>
                            <input type="number" v-model="form.cost"
                                class="w-full p-3 mb-4 bg-gray-100 dark:bg-gray-800 rounded-xl">
                        </div>

                        <!-- SUBMIT -->
                        <button
                            class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl mt-6">
                            Confirmer
                        </button>
                    </form>
                </div>
            </template>
        </Modal>

    </AdminLayout>
</template>

<script setup>
import { ref } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import Modal from '@/components/profile/Modal.vue'

/* ----------------------- MOCK DATA ------------------------ */
const products = ['Ciment 50kg', 'Acier 8mm', 'Acier 12mm', 'Gasoil', 'Carreaux 60x60']
const depots = ['Dépôt Central', 'Dépôt Ville', 'Entrepôt Nord', 'Entrepôt Sud']
const factures = ['FAC-001', 'FAC-002', 'FAC-003']
const vendors = ['AMG Transport', 'Fret Congo Logistics', 'Mombasa Express']

const routes = [
    { name: 'Mombasa → Goma', points: ['Mombasa', 'Nairobi', 'Kampala', 'Kasindi', 'Goma'] },
    { name: 'Dar es Salaam → Goma', points: ['Dar', 'Dodoma', 'Kigoma', 'Goma'] }
]

/* ----------------------- STATE ------------------------ */
const showModal = ref(false)
const modalTitle = ref("")

const form = ref({
    type: '',
    product: '',
    quantity: null,
    from: '',
    to: '',
    invoice: '',
    route: null,
    vendor: '',
    cost: '',
})

const allDeliveries = ref([])

/* ----------------------- LOGIC ------------------------ */
function openModal(type) {
    showModal.value = true
    form.value = {
        type: type === 'local' ? 'Livraison locale'
            : type === 'long' ? 'Livraison longue distance'
                : 'Transfert interne',
        product: '',
        quantity: '',
        from: '',
        to: '',
        invoice: '',
        route: null,
        vendor: '',
        cost: '',
    }

    modalTitle.value =
        form.value.type === 'Livraison locale' ? 'Nouvelle livraison locale'
            : form.value.type === 'Livraison longue distance' ? 'Nouvelle livraison longue distance'
                : 'Nouveau transfert interne'
}

function closeModal() {
    showModal.value = false
}

function saveDelivery() {
    allDeliveries.value.push({ ...form.value })
    closeModal()
}

function editDelivery(item) {
    form.value = { ...item }
    modalTitle.value = "Modifier"
    showModal.value = true
}

function deleteDelivery(i) {
    allDeliveries.value.splice(i, 1)
}
</script>

<style scoped>
table th,
table td {
    font-size: 0.9rem;
}
</style>
