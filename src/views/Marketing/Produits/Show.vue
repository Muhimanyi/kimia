<template>
    <AdminLayout>
        <div class="space-y-6 text-[#3F5EB5]">

            <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div class="flex items-center gap-4">
                    <router-link to="/Produits"
                        class="p-2.5 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-sm transition-all">
                        <ArrowLeft class="w-5 h-5 text-[#3F5EB5] dark:text-gray-200" />
                    </router-link>
                    <div>
                        <div
                            class="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">
                            <Package class="w-3 h-3 text-[#f67043]" /> Fiche Produit détaillée
                        </div>
                        <h1 class="text-2xl font-black uppercase tracking-tight dark:text-white">{{ product.nom }}</h1>
                    </div>
                </div>

                <div class="flex gap-3 w-full sm:w-auto">
                    <button @click="openEditModal"
                        class="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 bg-white dark:bg-gray-800 border-2 border-[#3F5EB5] rounded-xl font-bold hover:bg-[#3F5EB5] hover:text-white transition-all text-[#3F5EB5] dark:text-white">
                        <Edit3 class="w-4 h-4 text-[#f67043]" /> Modifier
                    </button>
                    <button @click="isDeleteModalOpen = true"
                        class="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 bg-rose-50 dark:bg-rose-500/10 text-rose-600 rounded-xl font-bold hover:bg-rose-100 transition-all">
                        <Trash2 class="w-4 h-4" /> Supprimer
                    </button>
                </div>
            </div>

            <div class="grid grid-cols-12 gap-6">
                <div class="col-span-12 lg:col-span-4 space-y-6">
                    <div
                        class="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-100 dark:border-gray-800 shadow-sm">
                        <div
                            class="aspect-square rounded-xl overflow-hidden border-2 border-gray-100 dark:border-gray-800">
                            <img :src="product.image || '/images/default.png'" class="w-full h-full object-cover" />
                        </div>
                        <div class="mt-6 space-y-4 px-2">
                            <span
                                class="inline-block px-3 py-1 bg-[#3F5EB5] text-white text-[10px] font-black uppercase rounded-xl">
                                {{ product.type || 'Type non défini' }}
                            </span>
                            <div v-for="label in ['Domaines', 'Entreprises']" :key="label">
                                <p class="text-[9px] font-black uppercase text-gray-400 tracking-widest mb-2">{{ label
                                    }}</p>
                                <div class="flex flex-wrap gap-2">
                                    <span v-for="item in (label === 'Domaines' ? product.domaine : product.entreprises)"
                                        :key="item"
                                        class="px-3 py-1.5 bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl text-xs font-bold">
                                        {{ item }}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="col-span-12 lg:col-span-8 space-y-6">
                    <div
                        class="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm">
                        <div class="flex items-center gap-3 mb-6">
                            <div class="p-2 bg-[#3F5EB5] text-white rounded-xl">
                                <Truck class="w-5 h-5 text-[#f67043]" />
                            </div>
                            <h2 class="text-lg font-black uppercase tracking-tight dark:text-white">Logistique &
                                Tarification</h2>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div v-for="(data, type) in product.emballages" :key="type"
                                class="p-5 rounded-xl border-2 border-gray-50 dark:border-gray-800 relative">
                                <div
                                    class="absolute -top-3 left-4 px-3 py-0.5 bg-[#3F5EB5] text-white text-[8px] font-black uppercase rounded-full">
                                    {{ type }}
                                </div>
                                <div class="flex justify-between items-center mb-4">
                                    <span class="text-lg font-black text-[#f67043]">${{ data.prix }}</span>
                                </div>
                                <div class="grid grid-cols-2 gap-2 text-[11px] font-bold">
                                    <div class="p-2 bg-gray-50 dark:bg-gray-800 rounded-xl">
                                        <p class="text-[8px] text-gray-400 uppercase">Poids</p>
                                        {{ data.poids }} kg
                                    </div>
                                    <div class="p-2 bg-gray-50 dark:bg-gray-800 rounded-xl">
                                        <p class="text-[8px] text-gray-400 uppercase">Volume</p>
                                        {{ data.cbm }} m³
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div
                        class="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm">
                        <div class="flex items-center gap-3 mb-6">
                            <div class="p-2 bg-[#f67043] text-[#3F5EB5] rounded-xl">
                                <Layers class="w-5 h-5" />
                            </div>
                            <h2 class="text-lg font-black uppercase tracking-tight dark:text-white">Caractéristiques
                                techniques</h2>
                        </div>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div v-for="(v, i) in product.variables" :key="i"
                                class="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl flex items-center gap-4">
                                <div class="text-xl font-black text-[#f67043]">{{ v.cote }}</div>
                                <div>
                                    <p class="text-[10px] font-black uppercase">{{ v.nom }}</p>
                                    <p class="text-xs text-gray-500">{{ v.description }}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Modal v-if="isEditModalOpen" @close="isEditModalOpen = false">
                <template #body>
                    <div
                        class="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-900 rounded-xl p-6 shadow-2xl">
                        <div
                            class="flex justify-between items-center mb-8 border-b border-gray-100 dark:border-gray-800 pb-4">
                            <h4 class="text-xl font-black uppercase flex items-center gap-2">
                                <Edit3 class="w-5 h-5 text-[#f67043]" /> Modifier les informations
                            </h4>
                            <button @click="isEditModalOpen = false" class="p-2 hover:bg-gray-100 rounded-xl">
                                <X class="w-5 h-5" />
                            </button>
                        </div>

                        <form @submit.prevent="saveProduct" class="space-y-8">
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div class="space-y-2">
                                    <label class="text-[10px] font-black uppercase text-gray-400">Nom du Produit</label>
                                    <input type="text" v-model="editForm.nom"
                                        class="w-full h-12 bg-gray-50 dark:bg-gray-800 border border-gray-200 rounded-xl px-4 font-bold outline-none focus:border-[#f67043] transition-all" />
                                </div>
                                <div class="space-y-2">
                                    <label class="text-[10px] font-black uppercase text-gray-400">Type /
                                        Catégorie</label>
                                    <input type="text" v-model="editForm.type"
                                        class="w-full h-12 bg-gray-50 dark:bg-gray-800 border border-gray-200 rounded-xl px-4 font-bold outline-none focus:border-[#f67043] transition-all" />
                                </div>
                            </div>

                            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div v-for="type in [{ l: 'Domaines', list: domainsList, data: editForm.domaine }, { l: 'Entreprises', list: companiesList, data: editForm.entreprises }]"
                                    :key="type.l">
                                    <label class="text-[10px] font-black uppercase text-gray-400 block mb-2">{{ type.l
                                        }}</label>
                                    <select
                                        @change="(e) => { if (e.target.value && !type.data.includes(e.target.value)) type.data.push(e.target.value); e.target.value = '' }"
                                        class="w-full h-12 bg-gray-50 dark:bg-gray-800 border border-gray-200 rounded-xl px-4 font-bold outline-none mb-3">
                                        <option value="">Ajouter un {{ type.l }}...</option>
                                        <option v-for="opt in type.list" :key="opt" :value="opt">{{ opt }}</option>
                                    </select>
                                    <div class="flex flex-wrap gap-2">
                                        <span v-for="tag in type.data" :key="tag"
                                            class="px-2 py-1 bg-[#3F5EB5] text-white text-[10px] font-bold rounded-xl flex items-center gap-2">
                                            {{ tag }}
                                            <X @click="type.data = type.data.filter(t => t !== tag)"
                                                class="w-3 h-3 cursor-pointer text-[#f67043]" />
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div class="space-y-4">
                                <label class="text-[10px] font-black uppercase text-gray-400 flex items-center gap-2">
                                    <Truck class="w-4 h-4 text-[#f67043]" /> Configuration Logistique
                                </label>
                                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div v-for="(val, key) in editForm.emballages" :key="key"
                                        class="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200">
                                        <p
                                            class="text-[10px] font-black uppercase mb-3 text-[#3F5EB5] dark:text-[#f67043]">
                                            {{ key }}</p>
                                        <div class="space-y-3">
                                            <input type="number" v-model="val.prix" placeholder="Prix"
                                                class="w-full h-10 bg-white border rounded-xl px-3 text-xs" />
                                            <input type="number" v-model="val.poids" placeholder="Poids (kg)"
                                                class="w-full h-10 bg-white border rounded-xl px-3 text-xs" />
                                            <input type="number" v-model="val.cbm" placeholder="Volume (m³)"
                                                class="w-full h-10 bg-white border rounded-xl px-3 text-xs" />
                                            <input type="text" v-model="val.nature" placeholder="Nature (ex: Carton)"
                                                class="w-full h-10 bg-white border rounded-xl px-3 text-xs" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div class="flex gap-4 pt-6">
                                <button type="button" @click="isEditModalOpen = false"
                                    class="flex-1 py-4 font-black uppercase text-xs text-gray-400">Annuler</button>
                                <button type="submit"
                                    class="flex-[2] py-4 bg-[#3F5EB5] text-white rounded-xl font-black uppercase text-xs shadow-lg shadow-[#3F5EB5]/20 hover:bg-[#1c2a66]">
                                    Enregistrer les modifications
                                </button>
                            </div>
                        </form>
                    </div>
                </template>
            </Modal>

            <Modal v-if="isDeleteModalOpen" @close="isDeleteModalOpen = false">
                <template #body>
                    <div
                        class="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-900 rounded-xl p-6 shadow-2xl">
                        <div
                            class="w-16 h-16 bg-rose-50 text-rose-500 rounded-xl flex items-center justify-center mx-auto mb-6">
                            <AlertTriangle class="w-8 h-8" />
                        </div>
                        <h3 class="text-xl font-black uppercase">Supprimer ce produit ?</h3>
                        <p class="text-sm text-gray-500 mt-2">Cette action est définitive. Les données logistiques
                            seront perdues.</p>
                        <div class="flex gap-3 mt-8">
                            <button @click="isDeleteModalOpen = false"
                                class="flex-1 py-3 bg-gray-100 rounded-xl font-bold text-gray-500">Annuler</button>
                            <button @click="handleDelete"
                                class="flex-1 py-3 bg-rose-500 text-white rounded-xl font-bold shadow-lg shadow-rose-500/20">Confirmer</button>
                        </div>
                    </div>
                </template>
            </Modal>

        </div>
    </AdminLayout>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import AdminLayout from "@/components/layout/AdminLayout.vue"
import Modal from '@/components/profile/Modal.vue'
import {
    ArrowLeft, Package, Edit3, Trash2, Truck,
    Layers, X, AlertTriangle, Plus
} from 'lucide-vue-next'

const router = useRouter()

// ÉTATS
const isEditModalOpen = ref(false)
const isDeleteModalOpen = ref(false)

// DONNÉES DU PRODUIT (SIMULATION)
const product = ref({
    nom: 'Biscuit Parle-G',
    type: 'Produit Finis',
    domaine: ['Agroalimentaire'],
    entreprises: ['Nestlé'],
    image: null,
    variables: [
        { nom: 'Teneur Sucre', description: 'Glucose 15%', cote: 8 },
        { nom: 'Solidité', description: 'Résistance transport', cote: 9 }
    ],
    emballages: {
        Expedition: { qnte: 100, poids: 200, cbm: 1.5, nature: 'Palette', prix: 500 },
        Primaire: { qnte: 10, poids: 20, cbm: 0.15, nature: 'Carton', prix: 50 },
        Secondaire: { qnte: 2, poids: 10, cbm: 0.07, nature: 'Sachet', prix: 25 }
    }
})

// FORMULAIRE D'ÉDITION
const domainsList = ['Agroalimentaire', 'Cosmétique', 'Pharma']
const companiesList = ['Nestlé', 'L\'Oréal', 'Bayer']

const editForm = reactive({
    nom: '', type: '', domaine: [], entreprises: [],
    emballages: {
        Expedition: { qnte: 0, poids: 0, cbm: 0, nature: '', prix: 0 },
        Primaire: { qnte: 0, poids: 0, cbm: 0, nature: '', prix: 0 },
        Secondaire: { qnte: 0, poids: 0, cbm: 0, nature: '', prix: 0 },
    }
})

const openEditModal = () => {
    Object.assign(editForm, JSON.parse(JSON.stringify(product.value)))
    isEditModalOpen.value = true
}

const saveProduct = () => {
    product.value = JSON.parse(JSON.stringify(editForm))
    isEditModalOpen.value = false
    // Ici : Appel API pour mettre à jour
}

const handleDelete = () => {
    isDeleteModalOpen.value = false
    router.push('/Produits')
}
</script>

<style scoped>
/* Scrollbar subtile pour le formulaire modal */
::-webkit-scrollbar {
    width: 4px;
}

::-webkit-scrollbar-thumb {
    background: #3F5EB5;
    border-radius: 10px;
}
</style>

