<template>
    <AdminLayout>
        <div class="space-y-6 text-[#3F5EB5]">

            <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div class="flex items-center gap-4">
                    <router-link to="/Services"
                        class="p-2.5 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-sm transition-all">
                        <ArrowLeft class="w-5 h-5 text-[#3F5EB5] dark:text-gray-200" />
                    </router-link>
                    <div>
                        <div
                            class="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">
                            <Zap class="w-3 h-3 text-[#f67043]" /> Détails de la prestation
                        </div>
                        <h1 class="text-2xl font-black uppercase tracking-tight dark:text-white">{{ service.libele }}
                        </h1>
                    </div>
                </div>

                <div class="flex gap-3 w-full sm:w-auto">
                    <button @click="openEditModal"
                        class="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 bg-white dark:bg-gray-800 border-2 border-[#3F5EB5] rounded-xl font-bold hover:bg-[#3F5EB5] hover:text-white transition-all text-[#3F5EB5] dark:text-white group">
                        <Edit3 class="w-4 h-4 text-[#f67043]" /> Modifier
                    </button>
                    <button @click="isDeleteModalOpen = true"
                        class="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 bg-rose-50 dark:bg-rose-500/10 text-rose-600 rounded-xl font-bold hover:bg-rose-100 transition-all">
                        <Trash2 class="w-4 h-4" /> Supprimer
                    </button>
                </div>
            </div>

            <div class="grid grid-cols-12 gap-6">

                <div class="col-span-12 lg:col-span-7">
                    <div
                        class="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm h-full">
                        <div class="flex items-start justify-between mb-8">
                            <div>
                                <span
                                    class="px-3 py-1 bg-[#3F5EB5] text-white text-[10px] font-black uppercase rounded-xl">
                                    {{ service.type }}
                                </span>
                                <h2 class="text-3xl font-black mt-4 uppercase leading-none dark:text-white">
                                    {{
                                        service.libele
                                    }}</h2>
                            </div>
                            <div class="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                                <ExternalLink class="w-6 h-6 text-[#f67043]" />
                            </div>
                        </div>

                        <div class="space-y-6">
                            <div>
                                <h4 class="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em] mb-3">
                                    Description du service</h4>
                                <p class="text-sm text-gray-600 dark:text-gray-400 font-medium leading-relaxed">
                                    {{ service.description ||
                                    `Aucune description détaillée n’a été fournie pour cette prestation logistique.Ce
                                    service inclut la gestion standard et le suivi opérationnel selon les normes en
                                    vigueur.` }}
                                </p>
                            </div>

                            <div class="grid grid-cols-2 gap-4 pt-4">
                                <div
                                    class="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700">
                                    <p class="text-[9px] font-black text-gray-400 uppercase mb-1">Unité de mesure</p>
                                    <p class="text-lg font-bold text-[#3F5EB5] dark:text-white">{{ service.unite }}</p>
                                </div>
                                <div
                                    class="p-4 bg-[#3F5EB5]/5 dark:bg-[#3F5EB5]/20 rounded-xl border border-[#3F5EB5]/10">
                                    <p
                                        class="text-[9px] font-black text-[#3F5EB5]/60 dark:text-white/40 uppercase mb-1">
                                        Tarification</p>
                                    <p class="text-lg font-black text-[#f67043]">{{ service.tarif }}</p>
                                </div>
                                <div
                                    class="p-4 bg-purple-50 dark:bg-purple-500/10 rounded-xl border border-purple-200 dark:border-purple-500/30">
                                    <p class="text-[9px] font-black text-purple-400 uppercase mb-1">Modèle économique</p>
                                    <p class="text-lg font-bold text-purple-600 dark:text-purple-400">{{ getModelLabel(service.model_economique) }}</p>
                                </div>
                                <div v-if="service.model_economique === 'forfait' || service.model_economique === 'abonnement'"
                                    class="p-4 bg-orange-50 dark:bg-orange-500/10 rounded-xl border border-orange-200 dark:border-orange-500/30">
                                    <p class="text-[9px] font-black text-orange-400 uppercase mb-1">Prix Forfaitaire</p>
                                    <p class="text-lg font-bold text-orange-600 dark:text-orange-400">{{ service.prix_forfait || '-' }}</p>
                                </div>
                                <div v-if="service.model_economique === 'commission' || service.model_economique === 'abonnement'"
                                    class="p-4 bg-emerald-50 dark:bg-emerald-500/10 rounded-xl border border-emerald-200 dark:border-emerald-500/30">
                                    <p class="text-[9px] font-black text-emerald-400 uppercase mb-1">Taux Commission</p>
                                    <p class="text-lg font-bold text-emerald-600 dark:text-emerald-400">{{ service.taux_commission || 0 }}%</p>
                                </div>
                                <div v-if="service.model_economique === 'abonnement' || service.model_economique === 'forfait'"
                                    class="p-4 bg-blue-50 dark:bg-blue-500/10 rounded-xl border border-blue-200 dark:border-blue-500/30">
                                    <p class="text-[9px] font-black text-blue-400 uppercase mb-1">Durée</p>
                                    <p class="text-lg font-bold text-blue-600 dark:text-blue-400">{{ service.duree_mois || '-' }} mois</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="col-span-12 lg:col-span-5 space-y-6">
                    <div
                        class="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm">
                        <h3 class="text-sm font-black uppercase mb-6 flex items-center gap-2 dark:text-white">
                            <div class="w-1.5 h-4 bg-[#f67043] rounded-full"></div>
                            Statistiques & Impact
                        </h3>
                        <div class="space-y-4">
                            <div v-for="stat in stats" :key="stat.label"
                                class="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                                <div class="flex items-center gap-3">
                                    <component :is="stat.icon" class="w-4 h-4 text-[#3F5EB5] dark:text-[#f67043]" />
                                    <span class="text-xs font-bold text-gray-500">{{ stat.label }}</span>
                                </div>
                                <span class="text-sm font-black dark:text-white">{{ stat.value }}</span>
                            </div>
                        </div>
                    </div>

                    <div class="bg-[#3F5EB5] rounded-xl p-6 text-white relative overflow-hidden group">
                        <Zap
                            class="absolute -right-4 -bottom-4 w-32 h-32 text-white/5 group-hover:rotate-12 transition-transform duration-500" />
                        <h3 class="text-sm font-black uppercase mb-2 relative z-10">Note de service</h3>
                        <p class="text-xs text-blue-200/80 leading-relaxed relative z-10">
                            Ce tarif est sujet à modification selon les fluctuations du marché du carburant et des taxes
                            portuaires.
                        </p>
                    </div>
                </div>
            </div>

            <Modal v-if="isEditModalOpen" @close="isEditModalOpen = false">
                <template #body>
                    <div class="relative w-full max-w-2xl bg-white dark:bg-gray-900 rounded-xl p-6 shadow-2xl">
                        <div class="flex justify-between items-center mb-8">
                            <div>
                                <h4 class="text-xl font-black uppercase flex items-center gap-3 dark:text-white">
                                    <div class="p-2 bg-[#3F5EB5] rounded-xl">
                                        <Edit3 class="w-5 h-5 text-[#f67043]" />
                                    </div>
                                    Modifier le Service
                                </h4>
                                <div class="w-12 h-1.5 bg-[#f67043] rounded-full mt-2"></div>
                            </div>
                            <button @click="isEditModalOpen = false"
                                class="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors">
                                <X class="w-6 h-6 text-gray-400" />
                            </button>
                        </div>
                        <form @submit.prevent="updateService" class="space-y-6">
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div class="space-y-2">
                                    <label
                                        class="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-1">Catégorie</label>
                                    <input type="text" v-model="editForm.type"
                                        class="w-full h-14 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-5 text-sm font-bold outline-none focus:border-[#f67043] transition-all dark:text-white" />
                                </div>
                                <div class="space-y-2">
                                    <label
                                        class="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-1">Désignation
                                        du Service</label>
                                    <input type="text" v-model="editForm.libele"
                                        class="w-full h-14 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-5 text-sm font-bold outline-none focus:border-[#f67043] transition-all dark:text-white" />
                                </div>
                                <div class="space-y-2">
                                    <label
                                        class="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-1">Unité</label>
                                    <input type="text" v-model="editForm.unite"
                                        class="w-full h-14 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-5 text-sm font-bold outline-none focus:border-[#f67043] transition-all dark:text-white" />
                                </div>
                                <div class="space-y-2">
                                    <label
                                        class="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-1">Tarif
                                        unitaire</label>
                                    <input type="text" v-model="editForm.tarif"
                                        class="w-full h-14 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-5 text-sm font-bold outline-none focus:border-[#f67043] transition-all dark:text-white" />
                                </div>
                                <div class="space-y-2">
                                    <label
                                        class="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-1">Modèle
                                        économique</label>
                                    <select v-model="editForm.model_economique"
                                        class="w-full h-14 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-5 text-sm font-bold outline-none focus:border-[#f67043] transition-all dark:text-white">
                                        <option v-for="opt in modelOptions" :key="opt.value" :value="opt.value">
                                            {{ opt.label }}
                                        </option>
                                    </select>
                                </div>
                                <div class="space-y-2">
                                    <label
                                        class="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-1">Taux Commission (%)</label>
                                    <input type="number" v-model="editForm.taux_commission"
                                        class="w-full h-14 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-5 text-sm font-bold outline-none focus:border-[#f67043] transition-all dark:text-white" />
                                </div>
                                <div class="space-y-2">
                                    <label
                                        class="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-1">Prix
                                        Forfaitaire</label>
                                    <input type="text" v-model="editForm.prix_forfait"
                                        class="w-full h-14 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-5 text-sm font-bold outline-none focus:border-[#f67043] transition-all dark:text-white" />
                                </div>
                                <div class="space-y-2">
                                    <label
                                        class="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-1">Durée
                                        (mois)</label>
                                    <input type="number" v-model="editForm.duree_mois"
                                        class="w-full h-14 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-5 text-sm font-bold outline-none focus:border-[#f67043] transition-all dark:text-white" />
                                </div>
                            </div>

                            <div class="space-y-2">
                                <label
                                    class="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-1">Description
                                    détaillée</label>
                                <textarea v-model="editForm.description" rows="3"
                                    class="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5 text-sm font-bold outline-none focus:border-[#f67043] transition-all dark:text-white resize-none"></textarea>
                            </div>

                            <div class="flex gap-4 pt-4">
                                <button type="button" @click="isEditModalOpen = false"
                                    class="flex-1 py-4 text-xs font-black uppercase tracking-widest text-gray-400">
                                    Annuler
                                </button>
                                <button type="submit"
                                    class="flex-[2] py-4 bg-[#3F5EB5] text-white rounded-xl font-black uppercase text-[10px] tracking-widest shadow-xl shadow-[#3F5EB5]/20 hover:bg-[#1c2a66] transition-all">
                                    Enregistrer les modifications
                                </button>
                            </div>
                        </form>
                    </div>
                </template>
            </Modal>

            <Modal v-if="isDeleteModalOpen" @close="isDeleteModalOpen = false">
                <template #body>
                    <div class="w-full max-w-md bg-white dark:bg-gray-900 rounded-xl p-6 text-center shadow-2xl">
                        <div
                            class="w-16 h-16 bg-rose-50 text-rose-500 rounded-xl flex items-center justify-center mx-auto mb-6">
                            <AlertTriangle class="w-8 h-8" />
                        </div>
                        <h3 class="text-xl font-black uppercase dark:text-white">Supprimer le service ?</h3>
                        <p class="text-sm text-gray-500 mt-2">Cette action est irréversible. Toutes les données
                            associées seront supprimées.</p>
                        <div class="flex gap-3 mt-8">
                            <button @click="isDeleteModalOpen = false"
                                class="flex-1 py-3 bg-gray-100 dark:bg-gray-800 rounded-xl font-bold text-gray-500">Annuler</button>
                            <button @click="handleDelete"
                                class="flex-1 py-3 bg-rose-500 text-white rounded-xl font-bold shadow-lg shadow-rose-500/20">Confirmer</button>
                        </div>
                    </div>
                </template>
            </Modal>

        </div>
    </AdminLayout>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import AdminLayout from "@/components/layout/AdminLayout.vue"
import Modal from '@/components/profile/Modal.vue'
import {
    ArrowLeft, Zap, Edit3, Trash2, X,
    ExternalLink, AlertTriangle, TrendingUp, BarChart3, Clock
} from 'lucide-vue-next'

const router = useRouter()

// ÉTATS
const isEditModalOpen = ref(false)
const isDeleteModalOpen = ref(false)

// DONNÉES DU SERVICE (MOCK)
const service = ref({
    type: 'Logistique',
    libele: 'Manutention Portuaire',
    unite: 'Tonne (T)',
    tarif: '25.00$ / T',
    model_economique: 'pay_as_you_go',
    taux_commission: '',
    prix_forfait: '',
    duree_mois: '',
    description: 'Service complet de chargement et déchargement de marchandises au port. Inclut la vérification de conformité et le pointage.'
})

const modelOptions = [
    { value: '', label: '-- Sélectionner --' },
    { value: 'commission', label: 'Commission' },
    { value: 'pay_as_you_go', label: 'Pay-as-you-go' },
    { value: 'abonnement', label: 'Abonnement' },
    { value: 'forfait', label: 'Forfait' }
]

const getModelLabel = (value) => {
    const found = modelOptions.find(opt => opt.value === value)
    return found ? found.label : '-'
}

const stats = [
    { label: 'Utilisations (30j)', value: '142 fois', icon: TrendingUp },
    { label: 'Rentabilité estimée', value: '+12.4%', icon: BarChart3 },
    { label: 'Délai moyen', value: '45 min', icon: Clock },
]

// FORMULAIRE D'ÉDITION
const editForm = reactive({
    type: '', libele: '', unite: '', tarif: '', 
    model_economique: '', taux_commission: '', 
    prix_forfait: '', duree_mois: '', description: ''
})

const openEditModal = () => {
    Object.assign(editForm, { ...service.value })
    isEditModalOpen.value = true
}

const updateService = () => {
    service.value = { ...editForm }
    isEditModalOpen.value = false
}

const handleDelete = () => {
    isDeleteModalOpen.value = false
    router.push('/Services')
}
</script>


