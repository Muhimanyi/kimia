<template>
    <admin-layout>
        <div class="p-6 bg-white dark:bg-gray-900 min-h-screen">
            <div class="flex justify-between items-center mb-6">
                <h1 class="text-3xl font-extrabold text-gray-800 dark:text-gray-100">Liste des Fournisseurs Potentiels
                </h1>
                <button @click="openModal(false)"
                    class="bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-2.5 rounded-xl transition duration-150 shadow-md">
                    <Plus /> Ajouter Fournisseur
                </button>
            </div>

            <input v-model="search" type="text" placeholder="Rechercher par nom ou référence..."
                class="w-full border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 rounded-xl px-4 py-2 mb-6 transition" />

            <div class="overflow-x-auto shadow-xl rounded-xl">
                <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                    <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-200">
                        <tr>
                            <th class="py-3 px-6">Nom</th>
                            <th class="py-3 px-6">Référence Fournisseur</th>
                            <th class="py-3 px-6">Délai de Paiement (jours)</th>
                            <th class="py-3 px-6">Observations</th>
                            <th class="py-3 px-6 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="(f, index) in filteredSuppliers" :key="f.id"
                            class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700">
                            <td class="py-4 px-6 font-medium text-gray-900 dark:text-white">{{ f.nom }}</td>
                            <td class="py-4 px-6">{{ f.reference }}</td>
                            <td class="py-4 px-6">{{ f.delai_paiement }}</td>
                            <td class="py-4 px-6 truncate max-w-xs">{{ f.observation || 'N/A' }}</td>

                            <td class="py-4 px-6 flex justify-center gap-2">
                                <router-link to="/Logistic/Itineraires"
                                    class="text-sm bg-blue-500 hover:bg-blue-600 px-3 py-1 rounded text-white font-medium">Itineraire</router-link>

                                <button @click="editSupplier(index)"
                                    class="text-sm bg-yellow-500 hover:bg-yellow-600 px-3 py-1 rounded text-white font-medium">Modifier</button>
                                <button @click="deleteSupplier(index)"
                                    class="text-sm bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-white font-medium">Supprimer</button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <Modal v-if="showModal" @close="closeModal">
                <template #body>
                    <div class="relative w-full max-w-2xl bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-6">
                        <h3 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                            {{ isEditing ? 'Modifier Fournisseur' : 'Ajouter Nouveau Fournisseur' }}
                        </h3>

                        <div class="space-y-4">
                            <div>
                                <label class="block mb-1 text-sm font-medium text-gray-700 dark:text-gray-300">Nom du
                                    Fournisseur</label>
                                <input v-model="form.nom" type="text"
                                    class="w-full border rounded-xl px-3 py-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                            </div>
                            <div>
                                <label class="block mb-1 text-sm font-medium text-gray-700 dark:text-gray-300">Référence
                                    Unique</label>
                                <input v-model="form.reference" type="text"
                                    class="w-full border rounded-xl px-3 py-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                            </div>
                            <div>
                                <label class="block mb-1 text-sm font-medium text-gray-700 dark:text-gray-300">Délai de
                                    Paiement (jours)</label>
                                <input v-model.number="form.delai_paiement" type="number" min="0"
                                    class="w-full border rounded-xl px-3 py-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                            </div>
                            <div>
                                <label
                                    class="block mb-1 text-sm font-medium text-gray-700 dark:text-gray-300">Observations
                                    / Conditions</label>
                                <textarea v-model="form.observation" rows="3"
                                    class="w-full border rounded-xl px-3 py-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white"></textarea>
                            </div>
                        </div>

                        <div class="mt-6 flex justify-end space-x-3">
                            <button @click="closeModal"
                                class="px-4 py-2 rounded-xl bg-gray-500 text-white hover:bg-gray-600 font-semibold">Annuler</button>
                            <button @click="saveSupplier"
                                class="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 font-semibold">
                                {{ isEditing ? 'Sauvegarder' : 'Ajouter' }}
                            </button>
                        </div>
                    </div>
                </template>
            </Modal>
        </div>
    </admin-layout>
</template>

<script setup>
import { ref, computed } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue' // Chemin à ajuster
import Modal from '@/components/profile/Modal.vue' // Chemin à ajuster
import { Plus } from 'lucide-vue-next'

// Données de Test (Simulant la réponse Back-End)
const fournisseurs = ref([
    { id: 1, nom: "Global Transit SARL", reference: "F-001", delai_paiement: 30, observation: "Spécialisé en transport maritime. Conditions favorables si gros volume." },
    { id: 2, nom: "Steel Components Ltd", reference: "F-002", delai_paiement: 60, observation: "Fournisseur principal pour Matière X. Prix fixes annuels." },
    { id: 3, nom: "Office Supply Inc.", reference: "F-003", delai_paiement: 45, observation: "Achats indirects (fournitures de bureau)." },
])

// Variables d'État
const search = ref("")
const showModal = ref(false)
const isEditing = ref(false)
const editIndex = ref(null)

const form = ref({
    nom: '',
    reference: '',
    delai_paiement: 30,
    observation: ''
})

// Computed pour recherche
const filteredSuppliers = computed(() => {
    const term = search.value.toLowerCase()
    return fournisseurs.value.filter(f =>
        f.nom.toLowerCase().includes(term) ||
        f.reference.toLowerCase().includes(term)
    )
})

// Fonctions CRUD
function resetForm() {
    form.value = { nom: '', reference: '', delai_paiement: 30, observation: '' }
}

function openModal(editing) {
    resetForm()
    isEditing.value = editing
    showModal.value = true
}

function editSupplier(index) {
    const supplierToEdit = filteredSuppliers.value[index];
    const realIndex = fournisseurs.value.findIndex(f => f.id === supplierToEdit.id);

    form.value = { ...fournisseurs.value[realIndex] }
    editIndex.value = realIndex
    isEditing.value = true
    showModal.value = true
}

function deleteSupplier(index) {
    if (confirm('Voulez-vous vraiment supprimer ce fournisseur ?')) {
        const supplierToDelete = filteredSuppliers.value[index];
        const realIndex = fournisseurs.value.findIndex(f => f.id === supplierToDelete.id);
        if (realIndex !== -1) {
            fournisseurs.value.splice(realIndex, 1)
        }
    }
}

function closeModal() {
    showModal.value = false
}

function saveSupplier() {
    if (!form.value.nom || !form.value.reference) {
        alert("Veuillez remplir le Nom et la Référence.");
        return;
    }

    if (isEditing.value && editIndex.value !== null) {
        fournisseurs.value[editIndex.value] = { ...form.value }
    } else {
        const newId = Math.max(...fournisseurs.value.map(f => f.id), 0) + 1;
        fournisseurs.value.push({ ...form.value, id: newId })
    }
    closeModal()
}
</script>
