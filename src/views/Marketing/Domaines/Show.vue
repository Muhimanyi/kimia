<template>
    <AdminLayout>
        <div class="space-y-8 pb-12 transition-all duration-500 ease-in-out" style="animation: fadeIn 0.5s ease-out;">

            <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div class="flex items-center gap-4">
                    <button @click="$router.back()"
                        class="p-2.5 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-brand-500 text-gray-500 hover:text-brand-500 transition-all shadow-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24"
                            stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                    </button>
                    <div>
                        <h1 class="text-2xl font-black text-gray-800 dark:text-white uppercase tracking-tight">Détails
                            du Secteur</h1>
                        <p class="text-xs font-bold text-brand-600 uppercase tracking-widest">{{ domaine.code }}</p>
                    </div>
                </div>
                <div
                    class="flex items-center gap-2 px-4 py-2 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-100 dark:border-emerald-500/20 rounded-xl">
                    <div class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                    <span class="text-[10px] font-black text-emerald-600 uppercase tracking-tighter">Exploitation
                        Active</span>
                </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div
                    class="lg:col-span-2 bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm relative overflow-hidden">
                    <div class="absolute top-0 right-0 p-6 opacity-5 dark:opacity-10">
                        <svg class="w-32 h-32" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                        </svg>
                    </div>
                    <div class="relative z-10 flex flex-col md:flex-row gap-6 items-center md:items-start">
                        <div
                            class="w-32 h-32 flex-shrink-0 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-5xl font-black text-white shadow-2xl shadow-brand-500/30">
                            {{ domaine.name.charAt(0) }}
                        </div>
                        <div class="space-y-4">
                            <h2 class="text-3xl font-black text-gray-800 dark:text-white uppercase leading-tight">{{
                                domaine.name }}</h2>
                            <p class="text-gray-500 dark:text-gray-400 text-sm leading-relaxed font-medium">{{
                                domaine.description }}</p>
                        </div>
                    </div>
                </div>

                <div
                    class="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col justify-between">
                    <h3 class="text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-6">Entreprise Liée</h3>
                    <div
                        class="p-5 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700">
                        <div class="flex items-center gap-4">
                            <div
                                class="w-12 h-12 rounded-xl bg-white dark:bg-gray-900 shadow-sm flex items-center justify-center text-brand-500">
                                <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24"
                                    stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-7h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                </svg>
                            </div>
                            <p class="text-sm font-black text-gray-800 dark:text-white uppercase tracking-tight">{{
                                domaine.entreprise }}</p>
                        </div>
                    </div>
                    <button @click="openActionModal('entreprise')"
                        class="mt-6 w-full py-4 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl text-[10px] font-black text-gray-400 uppercase tracking-widest hover:border-brand-500 hover:text-brand-500 transition-all">
                        Modifier l'affiliation
                    </button>
                </div>
            </div>

            <div
                class="flex overflow-x-auto no-scrollbar gap-2 p-1.5 bg-gray-100/50 dark:bg-gray-800/50 backdrop-blur-xl w-fit rounded-xl border border-gray-200 dark:border-gray-700">
                <button v-for="tab in ['produits', 'variables', 'invariables']" :key="tab" @click="activeTab = tab"
                    :class="activeTab === tab ? 'bg-white dark:bg-gray-700 shadow-lg text-brand-600' : 'text-gray-500 hover:text-gray-800 dark:hover:text-gray-200'"
                    class="px-10 py-3 rounded-xl text-[11px] font-black uppercase transition-all duration-300 whitespace-nowrap">
                    {{ tab }}
                </button>
            </div>

            <div class="min-h-[500px]">

                <div v-if="activeTab === 'produits'" class="space-y-6" style="animation: slideUp 0.4s ease-out;">
                    <div class="flex items-center justify-between px-2">
                        <h3 class="text-xl font-black text-gray-800 dark:text-white uppercase">Catalogue des Services
                        </h3>
                        <button @click="openActionModal('produit')"
                            class="px-6 py-2.5 bg-brand-500 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-brand-500/20 hover:bg-brand-600 transition-all">
                            + Ajouter Produit
                        </button>
                    </div>

                    <div
                        class="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl overflow-hidden shadow-sm">
                        <table class="w-full text-left border-collapse">
                            <thead>
                                <tr class="bg-gray-50/50 dark:bg-gray-800/30">
                                    <th
                                        class="px-8 py-5 text-[10px] font-black uppercase text-gray-400 tracking-[0.2em]">
                                        Référence</th>
                                    <th
                                        class="px-8 py-5 text-[10px] font-black uppercase text-gray-400 tracking-[0.2em]">
                                        Libellé du Produit</th>
                                    <th
                                        class="px-8 py-5 text-right text-[10px] font-black uppercase text-gray-400 tracking-[0.2em]">
                                        Actions</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-gray-50 dark:divide-gray-800">
                                <tr v-for="(p, i) in domaine.produits" :key="i"
                                    class="group hover:bg-brand-50/20 dark:hover:bg-brand-500/5 transition-all">
                                    <td class="px-8 py-5">
                                        <span
                                            class="px-3 py-1.5 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-xl text-xs font-bold font-mono">#{{
                                                p.ref }}</span>
                                    </td>
                                    <td class="px-8 py-5">
                                        <p class="text-sm font-black text-gray-800 dark:text-white uppercase">{{ p.nom
                                            }}</p>
                                    </td>
                                    <td class="px-8 py-5">
                                        <div
                                            class="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all">
                                            <button @click="openActionModal('produit', p, i)"
                                                class="p-2 text-blue-500 hover:bg-blue-50 rounded-xl transition-colors">
                                                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none"
                                                    viewBox="0 0 24 24" stroke="currentColor">
                                                    <path stroke-linecap="round" stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                </svg>
                                            </button>
                                            <button @click="triggerDelete('produits', i)"
                                                class="p-2 text-rose-500 hover:bg-rose-50 rounded-xl transition-colors">
                                                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none"
                                                    viewBox="0 0 24 24" stroke="currentColor">
                                                    <path stroke-linecap="round" stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                </svg>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div v-if="activeTab === 'variables'" class="space-y-6" style="animation: slideUp 0.4s ease-out;">
                    <div class="flex items-center justify-between px-2">
                        <h3 class="text-xl font-black text-gray-800 dark:text-white uppercase">Données Dynamiques</h3>
                        <button @click="openActionModal('variable')"
                            class="px-6 py-2.5 bg-brand-500 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-brand-500/20 hover:bg-brand-600 transition-all">
                            + Nouvelle Variable
                        </button>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                        <div v-for="(v, i) in domaine.variables" :key="i"
                            class="p-6 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl hover:border-brand-500 hover:shadow-xl transition-all group">
                            <div class="flex justify-between items-start mb-4">
                                <div
                                    class="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-500/10 text-brand-600 flex items-center justify-center font-black">
                                    V</div>
                                <div class="flex gap-1 opacity-0 group-hover:opacity-100 transition-all">
                                    <button @click="openActionModal('variable', v, i)"
                                        class="p-1.5 text-blue-500 hover:bg-blue-50 rounded-xl">
                                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path
                                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                        </svg>
                                    </button>
                                    <button @click="triggerDelete('variables', i)"
                                        class="p-1.5 text-rose-500 hover:bg-rose-50 rounded-xl">
                                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path
                                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                            <h4 class="text-sm font-black text-gray-800 dark:text-white uppercase tracking-tight">{{
                                v.label }}</h4>
                            <p class="text-[10px] font-bold text-gray-400 uppercase mt-1">Format : {{ v.type }}</p>
                        </div>
                    </div>
                </div>

                <div v-if="activeTab === 'invariables'" class="space-y-6" style="animation: slideUp 0.4s ease-out;">
                    <div class="flex items-center justify-between px-2">
                        <h3 class="text-xl font-black text-gray-800 dark:text-white uppercase">Clauses Statiques</h3>
                        <button @click="openActionModal('invariable')"
                            class="px-6 py-2.5 bg-brand-500 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-brand-500/20 hover:bg-brand-600 transition-all">
                            + Nouvelle Clause
                        </button>
                    </div>
                    <div class="space-y-4">
                        <div v-for="(inv, i) in domaine.invariables" :key="i"
                            class="p-6 bg-white dark:bg-gray-900 border-l-[6px] border-brand-500 rounded-r-2xl shadow-sm group relative overflow-hidden">
                            <div class="flex justify-between items-center mb-3">
                                <span class="text-[10px] font-black text-brand-600 uppercase tracking-[0.3em]">{{
                                    inv.titre }}</span>
                                <div class="flex gap-4 opacity-0 group-hover:opacity-100 transition-all">
                                    <button @click="openActionModal('invariable', inv, i)"
                                        class="text-[10px] font-black text-blue-500 uppercase hover:underline">Modifier</button>
                                    <button @click="triggerDelete('invariables', i)"
                                        class="text-[10px] font-black text-rose-500 uppercase hover:underline">Détacher</button>
                                </div>
                            </div>
                            <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed ">" {{ inv.contenu
                                }} "</p>
                        </div>
                    </div>
                </div>

            </div>
        </div>

        <Modal v-if="showModal" @close="showModal = false">
            <template #body>
                <div class="relative w-full max-w-[800px] overflow-y-auto rounded-xl bg-white dark:bg-gray-900 p-6 lg:p-6 shadow-2xl ring-1 ring-gray-100 dark:ring-gray-800"
                    style="max-height: 90vh;">

                    <div class="flex justify-between items-center mb-10">
                        <div>
                            <h3 class="text-2xl font-black uppercase text-gray-800 dark:text-white">{{ isEdit ?
                                'Édition' : 'Ajout' }} {{ modalType }}</h3>
                            <p class="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Veuillez
                                renseigner les informations ci-dessous</p>
                        </div>
                        <button @click="showModal = false"
                            class="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl hover:text-rose-500 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24"
                                stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    <form @submit.prevent="saveData" class="space-y-8">
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">

                            <template v-if="modalType === 'produit'">
                                <div class="flex flex-col gap-2">
                                    <label
                                        class="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Nom
                                        du produit / Service</label>
                                    <input v-model="form.nom" type="text" placeholder="Ex: Transport Maritime FCL"
                                        class="w-full h-14 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-6 text-sm font-bold outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all dark:text-white"
                                        required />
                                </div>
                                <div class="flex flex-col gap-2">
                                    <label
                                        class="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Code
                                        Référence</label>
                                    <input v-model="form.ref" type="text" placeholder="Ex: TR-MAR-01"
                                        class="w-full h-14 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-6 text-sm font-bold outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all dark:text-white uppercase"
                                        required />
                                </div>
                            </template>

                            <template v-if="modalType === 'variable'">
                                <div class="flex flex-col gap-2">
                                    <label
                                        class="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Nom
                                        de la variable</label>
                                    <input v-model="form.label" type="text" placeholder="Ex: Température de stockage"
                                        class="w-full h-14 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-6 text-sm font-bold outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all dark:text-white"
                                        required />
                                </div>
                                <div class="flex flex-col gap-2">
                                    <label
                                        class="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Type
                                        de donnée</label>
                                    <select v-model="form.type"
                                        class="w-full h-14 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-6 text-sm font-bold outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all dark:text-white">
                                        <option value="nombre">Nombre</option>
                                        <option value="texte">Texte libre</option>
                                        <option value="choix">Liste de choix</option>
                                        <option value="date">Date / Heure</option>
                                    </select>
                                </div>
                            </template>

                            <template v-if="modalType === 'invariable'">
                                <div class="md:col-span-2 flex flex-col gap-2">
                                    <label
                                        class="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Titre
                                        de la mention</label>
                                    <input v-model="form.titre" type="text" placeholder="Ex: Garantie de livraison"
                                        class="w-full h-14 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-6 text-sm font-bold outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all dark:text-white"
                                        required />
                                </div>
                                <div class="md:col-span-2 flex flex-col gap-2">
                                    <label
                                        class="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Contenu
                                        textuel</label>
                                    <textarea v-model="form.contenu" rows="6"
                                        placeholder="Saisissez le texte qui ne change jamais..."
                                        class="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 text-sm font-bold outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all dark:text-white"
                                        required></textarea>
                                </div>
                            </template>

                        </div>

                        <div class="flex justify-end gap-4 mt-4">
                            <button type="button" @click="showModal = false"
                                class="px-8 py-4 text-xs font-black text-gray-400 uppercase tracking-widest hover:text-gray-600 transition-colors">Annuler</button>
                            <button type="submit"
                                class="px-12 py-4 bg-brand-500 text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-xl shadow-brand-500/20 hover:bg-brand-600 active:scale-95 transition-all">
                                Enregistrer les données
                            </button>
                        </div>
                    </form>
                </div>
            </template>
        </Modal>

        <Modal v-if="showDeleteModal" @close="showDeleteModal = false">
            <template #body>
                <div class="relative w-full max-w-[800px] overflow-y-auto rounded-xl bg-white dark:bg-gray-900 p-6 lg:p-6 shadow-2xl ring-1 ring-gray-100 dark:ring-gray-800"
                    style="max-height: 90vh;">
                    <div
                        class="w-24 h-24 bg-rose-50 dark:bg-rose-500/10 text-rose-500 rounded-xl flex items-center justify-center mx-auto mb-8 border-4 border-white dark:border-gray-800 shadow-lg">
                        <svg class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                    </div>
                    <h3 class="text-2xl font-black text-gray-800 dark:text-white uppercase tracking-tight">Supprimer ?
                    </h3>
                    <p class="text-sm text-gray-500 mt-4 leading-relaxed font-medium">Cette action retirera cet élément
                        définitivement du domaine d'activité.</p>
                    <div class="grid grid-cols-2 gap-4 mt-10">
                        <button @click="showDeleteModal = false"
                            class="py-4 bg-gray-100 dark:bg-gray-800 text-gray-500 font-black rounded-xl uppercase text-[10px] tracking-widest transition-all">Annuler</button>
                        <button @click="executeDelete"
                            class="py-4 bg-rose-500 text-white font-black rounded-xl uppercase text-[10px] tracking-widest shadow-lg shadow-rose-500/20 active:scale-95 transition-all">Supprimer</button>
                    </div>
                </div>
            </template>
        </Modal>

    </AdminLayout>
</template>

<script setup>
import { ref } from 'vue'
import AdminLayout from "@/components/layout/AdminLayout.vue"
import ComponentCard from "@/components/common/ComponentCard.vue"
import Modal from "@/components/profile/Modal.vue"

// ETATS
const activeTab = ref('produits')
const showModal = ref(false)
const showDeleteModal = ref(false)
const modalType = ref('')
const isEdit = ref(false)
const editIndex = ref(null)
const form = ref({})
const deleteCtx = ref({ key: '', index: null })

// DONNEES EXEMPLES : LOGISTIQUE
const domaine = ref({
    name: 'Logistique & Transit',
    code: 'LOG-TRNS-2024',
    description: 'Gestion des flux de marchandises internationaux, dédouanement et transport multimodal pour les zones portuaires.',
    entreprise: 'Global Shippers & Co.',
    produits: [
        { nom: 'Transport Maritime FCL/LCL', ref: 'MAR-001' },
        { nom: 'Dédouanement Importation', ref: 'DOU-012' },
        { nom: 'Entreposage Sous Douane', ref: 'STR-055' }
    ],
    variables: [
        { label: 'Poids de la cargaison (KG)', type: 'nombre' },
        { label: 'Numéro de Container', type: 'texte' },
        { label: 'Incoterm Utilisé', type: 'choix' }
    ],
    invariables: [
        { titre: 'Clause Force Majeure', contenu: 'Le prestataire n est pas responsable des retards dus aux catastrophes naturelles ou instabilités politiques.' },
        { titre: 'Limitation de Responsabilité', contenu: 'Responsabilité limitée à 15$ par kilogramme de marchandise endommagée.' }
    ]
})

// LOGIQUE MODAL
const openActionModal = (type, data = null, index = null) => {
    modalType.value = type
    isEdit.value = !!data
    editIndex.value = index
    form.value = data ? { ...data } : {}
    showModal.value = true
}

const saveData = () => {
    const key = modalType.value === 'produit' ? 'produits' : (modalType.value === 'variable' ? 'variables' : 'invariables')
    if (isEdit.value) {
        domaine.value[key][editIndex.value] = { ...form.value }
    } else {
        domaine.value[key].push({ ...form.value })
    }
    showModal.value = false
}

// LOGIQUE SUPPRESSION
const triggerDelete = (key, index) => {
    deleteCtx.value = { key, index }
    showDeleteModal.value = true
}

const executeDelete = () => {
    domaine.value[deleteCtx.value.key].splice(deleteCtx.value.index, 1)
    showDeleteModal.value = false
}
</script>

<style>
/* Masquer scrollbar */
.no-scrollbar::-webkit-scrollbar {
    display: none;
}

.no-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
}

@keyframes fadeIn {
    from {
        opacity: 0;
    }

    to {
        opacity: 1;
    }
}

@keyframes slideUp {
    from {
        opacity: 0;
        transform: translateY(15px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}
</style>
