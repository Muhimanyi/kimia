<template>
    <AdminLayout>
        <div class="space-y-5 sm:space-y-6">
            <ComponentCard title="Produits & Services">
                <div class="p-6 bg-gray-50 dark:bg-black min-h-screen text-[#3F5EB5] dark:text-gray-100 font-sans">

                    <div class="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
                        <div class="flex items-center gap-3">
                            <div class="p-3 bg-[#3F5EB5] rounded-xl shadow-lg shadow-[#3F5EB5]/20 text-white">
                                <Zap class="w-6 h-6 text-[#f67043]" />
                            </div>
                            <div>
                                <h1 class="text-2xl font-black tracking-tight uppercase  dark:text-white">Services
                                    Excellence</h1>
                                <p class="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Catalogue des
                                    prestations logistiques</p>
                            </div>
                        </div>

                        <div class="flex gap-3 w-full sm:w-auto">
                            <router-link to="/Produits"
                                class="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl font-bold transition-all hover:shadow-md text-[#3F5EB5] dark:text-white">
                                <Package class="w-4 h-4 text-[#f67043]" /> Produits
                            </router-link>
                            <button @click="openModal()"
                                class="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-[#3F5EB5] text-white rounded-xl font-bold shadow-xl shadow-[#3F5EB5]/30 hover:bg-[#1c2a66] transition-all active:scale-95">
                                <PlusCircle class="w-4 h-4 text-[#f67043]" /> Ajouter Service
                            </button>
                        </div>
                    </div>

                    <div
                        class="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden transition-all duration-500">
                        <div class="overflow-x-auto">
                            <table class="w-full text-left border-collapse">
                                <thead>
                                    <tr
                                        class="bg-gray-50/50 dark:bg-gray-800/50 border-b border-gray-100 dark:border-gray-800 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
                                        <th class="px-8 py-5">Catégorie</th>
                                        <th class="px-8 py-5">Désignation</th>
                                        <th class="px-8 py-5">Modèle</th>
                                        <th class="px-8 py-5">Unité</th>
                                        <th class="px-8 py-5">Tarification</th>
                                        <th class="px-8 py-5 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-gray-50 dark:divide-gray-800">
                                    <tr v-for="(item, idx) in information" :key="idx"
                                        class="group hover:bg-[#3F5EB5]/5 dark:hover:bg-[#3F5EB5]/20 transition-all">
                                        <td class="px-8 py-5">
                                            <span
                                                class="px-3 py-1 bg-[#3F5EB5]/10 text-[#3F5EB5] dark:text-blue-300 text-[10px] font-black uppercase rounded-xl">
                                                {{ item.type }}
                                            </span>
                                        </td>
                                        <td class="px-8 py-5">
                                            <p class="text-sm font-bold text-[#3F5EB5] dark:text-white uppercase">{{
                                                item.libele }}</p>
                                        </td>
                                        <td class="px-8 py-5">
                                            <span :class="getModelBadgeClass(item.model_economique)"
                                                class="px-3 py-1 text-[10px] font-black uppercase rounded-xl">
                                                {{ getModelLabel(item.model_economique) }}
                                            </span>
                                        </td>
                                        <td class="px-8 py-5 text-gray-500 dark:text-gray-400 text-sm font-medium">
                                            {{ item.unite }}
                                        </td>
                                        <td class="px-8 py-5">
                                            <div
                                                class="inline-flex items-center px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 text-xs font-black">
                                                {{ item.tarif }}
                                            </div>
                                        </td>
                                        <td class="px-8 py-5">
                                            <div
                                                class="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all">
                                                <button @click="openModal(idx)"
                                                    class="p-2 text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-500/10 rounded-xl transition-colors">
                                                    <Edit3 class="w-5 h-5" />
                                                </button>
                                                <button @click="confirmDelete(idx)"
                                                    class="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-xl transition-colors">
                                                    <Trash2 class="w-5 h-5" />
                                                </button>
                                                <router-link to="/Services/1"
                                                    class="p-2 text-[#3F5EB5] dark:text-white hover:bg-blue-50 dark:hover:bg-white/10 rounded-xl transition-colors">
                                                    <ExternalLink class="w-5 h-5" />
                                                </router-link>
                                            </div>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <Modal v-if="isProfileInfoModal" @close="isProfileInfoModal = false">
                        <template #body>
                            <div
                                class="relative w-full max-w-2xl bg-white dark:bg-gray-900 rounded-xl p-6 lg:p-6 shadow-2xl animate-in fade-in zoom-in duration-300">
                                <button @click="isProfileInfoModal = false"
                                    class="absolute right-6 top-6 p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors">
                                    <X class="w-6 h-6 text-gray-400" />
                                </button>

                                <div class="mb-10">
                                    <h4
                                        class="text-2xl font-black text-[#3F5EB5] dark:text-white uppercase tracking-tight">
                                        {{ editingIndex !== null ? 'Modifier le Service' : 'Nouveau Service' }}
                                    </h4>
                                    <div class="w-12 h-1.5 bg-[#f67043] rounded-full mt-2"></div>
                                </div>

                                <form @submit.prevent="saveService" class="space-y-6">
                                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div v-for="field in formFields" :key="field.id" class="flex flex-col gap-1.5">
                                            <label
                                                class="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">
                                                {{ field.label }}
                                            </label>
                                            <select v-if="field.type === 'select'" v-model="form[field.id]"
                                                class="w-full h-14 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-6 text-sm font-bold outline-none focus:border-[#f67043] transition-all dark:text-white">
                                                <option v-for="opt in modelOptions" :key="opt.value" :value="opt.value">
                                                    {{ opt.label }}
                                                </option>
                                            </select>
                                            <input v-else :type="field.type" v-model="form[field.id]"
                                                :placeholder="field.placeholder"
                                                class="w-full h-14 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-6 text-sm font-bold outline-none focus:border-[#f67043] transition-all dark:text-white" />
                                        </div>
                                    </div>

                                    <div v-if="form.model_economique" class="p-4 bg-emerald-50 dark:bg-emerald-500/10 rounded-xl border border-emerald-200 dark:border-emerald-500/30">
                                        <h5 class="text-xs font-black uppercase text-emerald-600 dark:text-emerald-400 mb-3">
                                            Paramètres du modèle: {{ getModelLabel(form.model_economique) }}
                                        </h5>
                                        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                                            <div v-if="form.model_economique === 'commission' || form.model_economique === 'abonnement'" class="text-sm">
                                                <span class="text-gray-500">Taux Commission: </span>
                                                <span class="font-bold text-emerald-600">{{ form.taux_commission || 0 }}%</span>
                                            </div>
                                            <div v-if="form.model_economique === 'forfait' || form.model_economique === 'abonnement'" class="text-sm">
                                                <span class="text-gray-500">Prix Forfaitaire: </span>
                                                <span class="font-bold text-emerald-600">{{ form.prix_forfait || '-' }}</span>
                                            </div>
                                            <div v-if="form.model_economique === 'abonnement' || form.model_economique === 'forfait'" class="text-sm">
                                                <span class="text-gray-500">Durée: </span>
                                                <span class="font-bold text-emerald-600">{{ form.duree_mois || '-' }} mois</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="flex gap-4 pt-6">
                                        <button @click="isProfileInfoModal = false" type="button"
                                            class="flex-1 py-4 text-xs font-black uppercase tracking-widest text-gray-400 hover:text-gray-600 transition-all">
                                            Annuler
                                        </button>
                                        <button type="submit"
                                            class="flex-[2] py-4 bg-[#3F5EB5] text-white rounded-xl font-black uppercase text-xs tracking-widest shadow-xl shadow-[#3F5EB5]/30 hover:bg-[#1c2a66] active:scale-95 transition-all">
                                            {{ editingIndex !== null ? 'Mettre à jour' : 'Enregistrer' }}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </template>
                    </Modal>

                    <Modal v-if="isDeleteModalOpen" @close="isDeleteModalOpen = false">
                        <template #body>
                            <div
                                class="w-full max-w-md bg-white dark:bg-gray-900 rounded-xl p-6 text-center shadow-2xl animate-in zoom-in duration-300">
                                <div
                                    class="w-20 h-20 bg-rose-50 dark:bg-rose-500/10 text-rose-500 rounded-xl flex items-center justify-center mx-auto mb-6">
                                    <AlertTriangle class="w-10 h-10" />
                                </div>
                                <h3 class="text-xl font-black text-[#3F5EB5] dark:text-white uppercase">Supprimer ce
                                    service ?</h3>
                                <p class="text-sm text-gray-500 mt-3 font-medium px-4 leading-relaxed">Cette action est
                                    irréversible. Toutes les données liées seront définitivement retirées.</p>
                                <div class="flex gap-3 mt-8">
                                    <button @click="isDeleteModalOpen = false"
                                        class="flex-1 py-4 bg-gray-100 dark:bg-gray-800 text-gray-500 font-black rounded-xl uppercase text-[10px] tracking-widest transition-all">Annuler</button>
                                    <button @click="executeDelete"
                                        class="flex-1 py-4 bg-rose-500 text-white font-black rounded-xl uppercase text-[10px] tracking-widest shadow-lg shadow-rose-500/20 active:scale-95 transition-all">Supprimer</button>
                                </div>
                            </div>
                        </template>
                    </Modal>

                </div>
            </ComponentCard>
        </div>
    </AdminLayout>
</template>
<script setup>
import AdminLayout from "@/components/layout/AdminLayout.vue";
import ComponentCard from "@/components/common/ComponentCard.vue";
import { ref, reactive } from 'vue'
import Modal from '@/components/profile/Modal.vue'
import {
    Zap, Package, PlusCircle, Edit3, Trash2, X,
    ExternalLink, AlertTriangle
} from 'lucide-vue-next'

// ÉTATS
const isProfileInfoModal = ref(false)
const isDeleteModalOpen = ref(false)
const editingIndex = ref(null)
const deletingIndex = ref(null)

const formFields = [
    { id: 'type', label: 'Catégorie', type: 'text', placeholder: 'Ex: Transport' },
    { id: 'libele', label: 'Libellé du Service', type: 'text', placeholder: 'Ex: Dédouanement' },
    { id: 'unite', label: 'Unité', type: 'text', placeholder: 'Ex: Par conteneur' },
    { id: 'tarif', label: 'Tarif unitaire', type: 'text', placeholder: 'Ex: 100$ / Unit' },
    { id: 'model_economique', label: 'Modèle économique', type: 'select', placeholder: 'Choisir le modèle' },
    { id: 'taux_commission', label: 'Taux Commission (%)', type: 'number', placeholder: 'Ex: 10' },
    { id: 'prix_forfait', label: 'Prix Forfaitaire', type: 'text', placeholder: 'Ex: 500$ / mois' },
    { id: 'duree_mois', label: 'Durée (mois)', type: 'number', placeholder: 'Ex: 12' }
]

const modelOptions = [
    { value: '', label: '-- Sélectionner --' },
    { value: 'commission', label: 'Commission' },
    { value: 'pay_as_you_go', label: 'Pay-as-you-go' },
    { value: 'abonnement', label: 'Abonnement' },
    { value: 'forfait', label: 'Forfait' }
]

const form = reactive({ 
    type: '', 
    libele: '', 
    unite: '', 
    tarif: '', 
    model_economique: '',
    taux_commission: '',
    prix_forfait: '',
    duree_mois: '',
    path: '/Entreprises/32/Produits/1' 
})

const information = ref([
    {
        type: 'Logistique',
        libele: 'Manutention Portuaire',
        unite: 'Tonne (T)',
        tarif: '25.00$ / T',
        model_economique: 'pay_as_you_go',
        taux_commission: '',
        prix_forfait: '',
        duree_mois: '',
    },
    {
        type: 'Transport',
        libele: 'Liaison Goma - Kisangani',
        unite: 'Kilomètre (Km)',
        tarif: '12.50$ / Km',
        model_economique: 'commission',
        taux_commission: '5',
        prix_forfait: '',
        duree_mois: '',
    },
    {
        type: 'Douane',
        libele: 'Dédouanement Express',
        unite: 'Par dossier',
        tarif: '150.00$ / dossier',
        model_economique: 'forfait',
        taux_commission: '',
        prix_forfait: '500$ / mois',
        duree_mois: '12',
    }
])

const getModelLabel = (value) => {
    const found = modelOptions.find(opt => opt.value === value)
    return found ? found.label : '-'
}

const getModelBadgeClass = (model) => {
    const classes = {
        commission: 'bg-purple-100 text-purple-600 dark:bg-purple-500/20 dark:text-purple-400',
        pay_as_you_go: 'bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400',
        abonnement: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400',
        forfait: 'bg-orange-100 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400'
    }
    return classes[model] || 'bg-gray-100 text-gray-600'
}

// ACTIONS
const openModal = (idx = null) => {
    if (idx !== null) {
        editingIndex.value = idx
        Object.assign(form, { ...information.value[idx] })
    } else {
        editingIndex.value = null
        Object.assign(form, { 
            type: '', 
            libele: '', 
            unite: '', 
            tarif: '', 
            model_economique: '',
            taux_commission: '',
            prix_forfait: '',
            duree_mois: '',
            path: '/Entreprises/32/Produits/1' 
        })
    }
    isProfileInfoModal.value = true
}

const saveService = () => {
    if (editingIndex.value !== null) {
        information.value[editingIndex.value] = { ...form }
    } else {
        information.value.push({ ...form })
    }
    isProfileInfoModal.value = false
}

const confirmDelete = (idx) => {
    deletingIndex.value = idx
    isDeleteModalOpen.value = true
}

const executeDelete = () => {
    information.value.splice(deletingIndex.value, 1)
    isDeleteModalOpen.value = false
    deletingIndex.value = null
}
</script>

<style scoped>
/* Les animations sont gérées par Tailwind (animate-in), 
   mais on garde ceci pour le raffinement du scroll */
::-webkit-scrollbar {
    width: 6px;
}

::-webkit-scrollbar-thumb {
    background: #e2e8f0;
    border-radius: 10px;
}

.dark::-webkit-scrollbar-thumb {
    background: #1e293b;
}
</style>
