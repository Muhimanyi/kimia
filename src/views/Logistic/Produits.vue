<template>
    <admin-layout>
        <div class="p-6 bg-white dark:bg-gray-900 min-h-screen">
            <div class="flex justify-between items-center mb-6">
                <h1 class="text-3xl font-extrabold text-gray-800 dark:text-gray-100">Catalogue des Produits (Référentiel)</h1>
                <div class="flex gap-3">
                    <button @click="openAdminRefModal"
                        class="bg-gray-500 hover:bg-gray-600 text-white font-semibold px-4 py-2.5 rounded-xl transition duration-150 ease-in-out shadow-md flex items-center">
                        <Settings class="w-4 h-4 mr-2" /> Gérer Références
                    </button>
                    <button @click="openAddProduct"
                        class="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-xl transition duration-150 ease-in-out shadow-md flex items-center">
                        <Plus class="w-4 h-4 mr-2" /> Ajouter Produit
                    </button>
                </div>
            </div>

            <div class="mb-6 flex gap-4">
                <input v-model="search" type="text" placeholder="Rechercher par nom, référence ou catégorie..."
                    class="flex-grow border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 rounded-xl px-4 py-2 focus:ring-blue-500 focus:border-blue-500 transition" />
                
                <select v-model="filterType"
                    class="border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 rounded-xl px-4 py-2 focus:ring-blue-500 focus:border-blue-500 transition">
                    <option value="">Tous les Types</option>
                    <option v-for="type in productTypes" :key="type" :value="type">{{ type }}</option>
                </select>
            </div>

            <div class="overflow-x-auto shadow-xl rounded-xl">
                <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                    <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-200">
                        <tr>
                            <th class="py-3 px-6 border-b dark:border-gray-600">Nom du Produit</th>
                            <th class="py-3 px-6 border-b dark:border-gray-600">Référence (SKU)</th>
                            <th class="py-3 px-6 border-b dark:border-gray-600">Type</th>
                            <th class="py-3 px-6 border-b dark:border-gray-600">Unité</th>
                            <th class="py-3 px-6 border-b dark:border-gray-600 text-right">Stock Sécurité</th>
                            <th class="py-3 px-6 border-b dark:border-gray-600 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="(p, index) in filteredProducts" :key="p.reference"
                            class="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700">
                            <td class="py-4 px-6 font-medium text-gray-900 dark:text-white">{{ p.nom }}</td>
                            <td class="py-4 px-6">{{ p.reference }}</td>
                            <td class="py-4 px-6">
                                <span :class="getTypeBadge(p.type)">{{ p.type }}</span>
                            </td>
                            <td class="py-4 px-6">{{ p.unite_mesure }}</td>
                            <td class="py-4 px-6 text-right">{{ p.stock_securite }}</td>
                            <td class="py-4 px-6 flex justify-center gap-2">
                                <button @click="editProduct(index)"
                                    class="text-sm bg-yellow-500 hover:bg-yellow-600 px-3 py-1 rounded text-white font-medium transition duration-150">Modifier</button>
                                <button @click="deleteProduct(index)"
                                    class="text-sm bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-white font-medium transition duration-150">Supprimer</button>
                            </td>
                        </tr>
                        <tr v-if="filteredProducts.length === 0">
                            <td colspan="6" class="py-4 text-center text-gray-500 dark:text-gray-400">
                                Aucun produit trouvé.
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <Modal v-if="showProductModal" @close="closeModal">
                <template #body>
                    <div
                        class="relative w-full max-w-2xl bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-6">
                        
                        <h3 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                            {{ isEditing ? 'Modifier Produit' : 'Ajouter Nouveau Produit' }}
                        </h3>

                        <ProductSelector 
                            v-model="form.id"
                            :products="produitsNormalized"
                            @created="handleProductCreated"
                        />
                    </div>
                </template>
            </Modal>

            <Modal v-if="showAdminModal" @close="closeAdminModal">
                <template #body>
                    <div class="relative w-full max-w-4xl bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-6">
                        <h3 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">Gestion des Référentiels Standard</h3>
                        
                        <div class="grid grid-cols-2 gap-6">
                            <div>
                                <h4 class="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-3">Types de Produit</h4>
                                
                                <ul class="space-y-2 mb-4 max-h-60 overflow-y-auto pr-2">
                                    <li v-for="(type, idx) in productTypes" :key="type"
                                        class="flex justify-between items-center py-2 px-3 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600">
                                        <span class="text-gray-700 dark:text-gray-200">{{ type }}</span>
                                        <button @click="removeReference(productTypes, idx)"
                                            class="text-red-500 hover:text-red-700 transition"
                                            title="Retirer le type">
                                            <X class="w-4 h-4" />
                                        </button>
                                    </li>
                                </ul>
                                
                                <div class="flex gap-2 mt-4">
                                    <input v-model="newProductType" type="text" placeholder="Nouveau type..."
                                        class="flex-grow border rounded-xl px-3 py-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                                    <button @click="addReference(productTypes, newProductType, 'newProductType')"
                                        class="bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-xl transition">
                                        Ajouter
                                    </button>
                                </div>
                            </div>

                            <div>
                                <h4 class="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-3">Unités de Mesure</h4>
                                
                                <ul class="space-y-2 mb-4 max-h-60 overflow-y-auto pr-2">
                                    <li v-for="(unit, idx) in unitMeasures" :key="unit"
                                        class="flex justify-between items-center py-2 px-3 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600">
                                        <span class="text-gray-700 dark:text-gray-200">{{ unit }}</span>
                                        <button @click="removeReference(unitMeasures, idx)"
                                            class="text-red-500 hover:text-red-700 transition"
                                            title="Retirer l'unité">
                                            <X class="w-4 h-4" />
                                        </button>
                                    </li>
                                </ul>

                                <div class="flex gap-2 mt-4">
                                    <input v-model="newUnitMeasure" type="text" placeholder="Nouvelle unité (ex: M3, Litre)..."
                                        class="flex-grow border rounded-xl px-3 py-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                                    <button @click="addReference(unitMeasures, newUnitMeasure, 'newUnitMeasure')"
                                        class="bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-xl transition">
                                        Ajouter
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div class="mt-8 flex justify-end">
                             <button @click="closeAdminModal"
                                class="px-5 py-2 rounded-xl bg-gray-500 text-white hover:bg-gray-600 font-semibold transition">Fermer</button>
                        </div>
                    </div>
                </template>
            </Modal>
        </div>
    </admin-layout>
</template>

<script setup>
import { ref, computed } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import Modal from '@/components/profile/Modal.vue'
import ProductSelector from '@/components/common/ProductSelector.vue'
import { Settings, Plus, X } from 'lucide-vue-next'

// --- 1. Données de Référence (Simulant les API de lookup) ---
const productTypes = ref(['Matière Première', 'Produit Fini', 'Composant', 'Fourniture', 'Pièce de Rechange'])
const unitMeasures = ref(['KG', 'M3', 'Litre', 'Pièce', 'Tonne'])

// --- 2. Données de Test (Produits) ---
const produits = ref([
    { id: 1, nom: "Matière X Granulée", reference: "MAT-001", type: "Matière Première", unite_mesure: "KG", stock_securite: 1500, emplacement_par_defaut: "Aisle 1/Bin 3" },
    { id: 2, nom: "Produit Fini Z", reference: "FIN-045", type: "Produit Fini", unite_mesure: "Pièce", stock_securite: 300, emplacement_par_defaut: "Zone B/Pallet 12" },
    { id: 3, nom: "Vis M8 Acier", reference: "COMP-62", type: "Composant", unite_mesure: "Pièce", stock_securite: 5000, emplacement_par_defaut: "Rack C4" },
    { id: 4, nom: "Cartouches Imprimante", reference: "FOUR-012", type: "Fourniture", unite_mesure: "Pièce", stock_securite: 5, emplacement_par_defaut: "Bureau Est" },
])

// --- 3. Variables d'État (Modales et Formulaires) ---
const search = ref("")
const filterType = ref("")

// Modale Produits
const showProductModal = ref(false) 
const isEditing = ref(false)
const editIndex = ref(null)

// Formulaire Produit
const form = ref({
    nom: '',
    reference: '',
    type: '',
    unite_mesure: '',
    stock_securite: 0,
    emplacement_par_defaut: ''
})

// Modale Administration Références
const showAdminModal = ref(false)
const newProductType = ref('')
const newUnitMeasure = ref('')


const produitsNormalized = computed(() => {
    return produits.value.map(p => ({
        id: p.id,
        name: p.nom,
        sku: p.reference,
        category: p.type,
        price: 0
    }))
})

const filteredProducts = computed(() => {
    const term = search.value.toLowerCase()
    return produits.value.filter(p => {
        const matchesSearch = p.nom.toLowerCase().includes(term) ||
                              p.reference.toLowerCase().includes(term) ||
                              p.emplacement_par_defaut.toLowerCase().includes(term)
        
        const matchesType = !filterType.value || p.type === filterType.value

        return matchesSearch && matchesType
    })
})

function handleProductCreated(newProd) {
    produits.value.push({
        id: Date.now(),
        nom: newProd.name,
        reference: newProd.sku,
        type: newProd.category,
        unite_mesure: newProd.unit,
        stock_securite: 0,
        emplacement_par_defaut: 'N/A'
    });
    closeModal();
}

// --- 5. Logique Visuelle (Badges) ---
function getTypeBadge(type) {
    switch (type) {
        case 'Matière Première': return 'inline-block px-2 py-0.5 text-xs font-semibold bg-red-100 text-red-800 rounded-full dark:bg-red-900 dark:text-red-300';
        case 'Produit Fini': return 'inline-block px-2 py-0.5 text-xs font-semibold bg-green-100 text-green-800 rounded-full dark:bg-green-900 dark:text-green-300';
        case 'Composant': return 'inline-block px-2 py-0.5 text-xs font-semibold bg-yellow-100 text-yellow-800 rounded-full dark:bg-yellow-900 dark:text-yellow-300';
        case 'Fourniture': return 'inline-block px-2 py-0.5 text-xs font-semibold bg-indigo-100 text-indigo-800 rounded-full dark:bg-indigo-900 dark:text-indigo-300';
        default: return 'inline-block px-2 py-0.5 text-xs font-semibold bg-gray-100 text-gray-800 rounded-full dark:bg-gray-700 dark:text-gray-300';
    }
}

// --- 6. Fonctions CRUD PRODUIT ---
function resetForm() {
    form.value = {
        nom: '',
        reference: '',
        type: '',
        unite_mesure: '',
        stock_securite: 0,
        emplacement_par_defaut: ''
    }
}

function openAddProduct() {
    resetForm()
    isEditing.value = false
    showProductModal.value = true
}

function editProduct(index) {
    const productToEdit = filteredProducts.value[index];
    const realIndex = produits.value.findIndex(p => p.reference === productToEdit.reference);
    
    form.value = { ...produits.value[realIndex] }
    editIndex.value = realIndex
    isEditing.value = true
    showProductModal.value = true
}

function deleteProduct(index) {
    if (confirm('Voulez-vous vraiment supprimer ce produit ? Cette action est irréversible.')) {
        const productToDelete = filteredProducts.value[index];
        const realIndex = produits.value.findIndex(p => p.reference === productToDelete.reference);
        
        if (realIndex !== -1) {
             produits.value.splice(realIndex, 1)
        }
    }
}

function closeModal() {
    showProductModal.value = false
}

function saveProduct() {
    if (!form.value.nom || !form.value.reference || !form.value.unite_mesure) {
        alert("Veuillez remplir au moins le Nom, la Référence et l'Unité de Mesure.");
        return;
    }
    
    if (isEditing.value && editIndex.value !== null) {
        produits.value[editIndex.value] = { ...form.value }
    } else {
        const newProduct = { ...form.value, id: Date.now() } 
        produits.value.push(newProduct)
    }
    closeModal()
}

// --- 7. Fonctions ADMINISTRATION RÉFÉRENCES ---
function openAdminRefModal() {
    showAdminModal.value = true
    newProductType.value = ''
    newUnitMeasure.value = ''
}

function closeAdminModal() {
    showAdminModal.value = false
}

/**
 * Ajoute une nouvelle référence à une liste donnée
 * @param {Ref<Array<string>>} listRef La référence de la liste (ex: productTypes)
 * @param {string} newValue La valeur à ajouter
 * @param {string} inputModel Le nom du modèle d'entrée à réinitialiser
 */
function addReference(listRef, newValue, inputModel) {
    const trimmedValue = (newValue || '').trim(); // <-- protection si newValue undefined

    // s'assurer que listRef est bien un ref
    const targetList = listRef.value !== undefined ? listRef.value : listRef;

    if (trimmedValue && !targetList.includes(trimmedValue)) {
        targetList.push(trimmedValue);

        // réinitialiser l'input
        if (inputModel === 'newProductType') newProductType.value = '';
        if (inputModel === 'newUnitMeasure') newUnitMeasure.value = '';
    } else if (targetList.includes(trimmedValue)) {
        alert("Cette référence existe déjà.");
    }
}


/**
 * Retire une référence d'une liste donnée
 * @param {Ref<Array<string>>} listRef La référence de la liste
 * @param {number} index L'index à retirer
 */
function removeReference(listRef, index) {
    if (confirm("Attention : Retirer une référence peut affecter les produits existants qui l'utilisent. Continuer ?")) {
        listRef.value.splice(index, 1);
        // Dans un vrai système, il faudrait ici vérifier si des produits utilisent cette valeur
        // et soit les mettre à jour, soit empêcher la suppression.
    }
}
</script>

<style scoped>
/* Ajoutez des styles Tailwind personnalisés ici si nécessaire */
</style>

