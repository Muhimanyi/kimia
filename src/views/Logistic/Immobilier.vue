<template>
    <AdminLayout>
        <h1 class="text-2xl font-bold mb-6 text-gray-800 dark:text-white flex items-center">
            <PenTool class="w-6 h-6 mr-2" /> Gestion des Immobiliers & Maintenance
        </h1>

        <!-- VUE D'ENSEMBLE DES IMMOBILIERS -->
        <div class="bg-white dark:bg-gray-900 shadow rounded-xl p-6 mb-10">
            <div class="flex justify-between items-center mb-6">
                <h2 class="text-xl font-semibold text-gray-800 dark:text-white">
                    Liste d'Immobiliers (Actifs Fixes)
                </h2>
                <div class="space-x-3">
                    <button @click="openMaintenanceRequestModal"
                        class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl transition flex items-center">
                        <Wrench class="w-4 h-4 mr-1" /> Demander Maintenance
                    </button>
                    <button @click="openAssetModal()"
                        class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl transition flex items-center">
                        <Plus class="w-4 h-4 mr-1" /> Créer Immobilier
                    </button>
                </div>
            </div>

            <div class="overflow-x-auto custom-scrollbar">
                <table class="min-w-full text-sm text-gray-700 dark:text-gray-300">
                    <thead>
                        <tr class="uppercase text-xs bg-gray-50 dark:bg-gray-800 border-b dark:border-gray-700">
                            <th class="p-3">Nom / Immatriculation</th>
                            <th class="p-3">Type</th>
                            <th class="p-3 text-right">Valeur Acquisition</th>
                            <th class="p-3 text-right">Valeur Actuelle</th>
                            <th class="p-3 text-right">Capacité (Tonne)</th>
                            <th class="p-3 text-center">Plan Maintenance</th>
                            <th class="p-3 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="(asset, i) in assets" :key="asset.id"
                            class="border-b dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td class="p-3 font-medium">{{ asset.name }} ({{ asset.plate }})</td>
                            <td class="p-3">{{ asset.type }}</td>
                            <td class="p-3 text-right">{{ asset.acquisitionValue.toFixed(2) }} $</td>
                            <td class="p-3 text-right font-bold">{{ asset.currentValue.toFixed(2) }} $</td>
                            <td class="p-3 text-right">{{ asset.capacityTonne }} T</td>
                            <td class="p-3 text-center">
                                <button @click="openPlanningModal(asset)" class="text-xs text-blue-500 hover:underline">
                                    {{ asset.maintenancePlan ? 'Modifier' : 'Créer Plan' }}
                                </button>
                            </td>
                            <td class="p-3 flex gap-2 justify-center">
                                <button @click="openAssetModal(asset)" class="text-xs px-2 py-1 rounded bg-yellow-500 text-white hover:bg-yellow-600">
                                    Éditer
                                </button>
                                <button @click="deleteAsset(asset.id)" class="text-xs px-2 py-1 rounded bg-red-500 text-white hover:bg-red-600">
                                    Supprimer
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- LISTE DES DEMANDES DE MAINTENANCE -->
        <div class="bg-white dark:bg-gray-900 shadow rounded-xl p-6">
            <h2 class="text-xl font-semibold mb-4 text-gray-800 dark:text-white">
                Demandes de Maintenance en Cours
            </h2>
            <div class="overflow-x-auto custom-scrollbar">
                <table class="min-w-full text-sm text-gray-700 dark:text-gray-300">
                    <thead>
                        <tr class="uppercase text-xs bg-gray-50 dark:bg-gray-800 border-b dark:border-gray-700">
                            <th class="p-3">Demande #</th>
                            <th class="p-3">Immobilier</th>
                            <th class="p-3">Problème</th>
                            <th class="p-3 text-center">Statut</th>
                            <th class="p-3 text-right">Budget Estimé</th>
                            <th class="p-3 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="(req, i) in maintenanceRequests" :key="req.id"
                            class="border-b dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
                            <td class="p-3 font-medium">{{ req.id }}</td>
                            <td class="p-3">{{ assets.find(a => a.id === req.assetId)?.name || 'Inconnu' }}</td>
                            <td class="p-3 text-xs">{{ req.description }}</td>
                            <td class="p-3 text-center">
                                <span :class="getReqStatusClass(req.status)" class="text-xs font-semibold px-2 py-1 rounded-full">
                                    {{ req.status }}
                                </span>
                            </td>
                            <td class="p-3 text-right font-bold">{{ req.budget.toFixed(2) }} $</td>
                            <td class="p-3 text-center">
                                <button v-if="req.status === 'En attente'" @click="openRepairModal(req)"
                                    class="text-xs px-2 py-1 rounded bg-purple-500 text-white hover:bg-purple-600">
                                    Gérer Réparation
                                </button>
                                <span v-if="req.status === 'Terminée'" class="text-xs text-green-600 dark:text-green-400 flex items-center justify-center">
                                    <CheckCircle class="w-3 h-3 mr-1" /> Clôturée
                                </span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- MODAL CRUD IMMOBILIER -->
        <Modal v-if="showAssetModal" @close="closeModal">
            <template #body>
                <div class="no-scrollbar relative w-full max-w-[500px] overflow-y-auto rounded-xl bg-white dark:bg-gray-800 p-6">
                    <h2 class="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                        {{ assetForm.id ? 'Éditer Immobilier' : 'Créer Nouvel Immobilier' }}
                    </h2>
                    <form @submit.prevent="saveAsset" class="space-y-4">
                        
                        <label class="font-semibold block pt-2 dark:text-gray-300">Type d'Immobilier</label>
                        <select v-model="assetForm.type" class="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-xl border dark:border-gray-600" required>
                            <option value="" disabled>-- Sélectionner le type --</option>
                            <option v-for="t in assetTypes" :key="t">{{ t }}</option>
                        </select>
                        
                        <label class="font-semibold block dark:text-gray-300">Nom</label>
                        <input v-model="assetForm.name" placeholder="Ex: Ligne d'Emballage Rapide, Camion Isuzu 5T"
                                class="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-xl border dark:border-gray-600" required/>
                        
                        <label class="font-semibold block dark:text-gray-300">Immatriculation / Numéro de Série</label>
                        <input v-model="assetForm.plate" placeholder="Ex: GOM-001, SN-837482"
                                class="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-xl border dark:border-gray-600" required/>
                        
                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="font-semibold block dark:text-gray-300">Valeur d'Acquisition ($)</label>
                                <input type="number" v-model.number="assetForm.acquisitionValue" min="0" 
                                    class="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-xl border dark:border-gray-600" required/>
                            </div>
                            <div>
                                <label class="font-semibold block dark:text-gray-300">Valeur Actuelle ($)</label>
                                <input type="number" v-model.number="assetForm.currentValue" min="0" 
                                    class="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-xl border dark:border-gray-600" required/>
                            </div>
                        </div>

                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="font-semibold block dark:text-gray-300">Capacité (Tonne)</label>
                                <input type="number" v-model.number="assetForm.capacityTonne" min="0" 
                                    class="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-xl border dark:border-gray-600" placeholder="Ex: 5 tonnes"/>
                            </div>
                            <div>
                                <label class="font-semibold block dark:text-gray-300">Capacité (m³)</label>
                                <input type="number" v-model.number="assetForm.capacityCBM" min="0" 
                                    class="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-xl border dark:border-gray-600" placeholder="Ex: 15 m³"/>
                            </div>
                        </div>

                        <button type="submit"
                            class="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-bold mt-6 transition flex items-center justify-center">
                            <Save class="w-5 h-5 mr-2" /> {{ assetForm.id ? 'Sauvegarder les modifications' : 'Créer Immobilier' }}
                        </button>
                    </form>
                </div>
            </template>
        </Modal>

        <!-- MODAL PLANIFICATION PRÉVISIONNELLE DE LA MAINTENANCE -->
        <Modal v-if="showPlanningModal" @close="closeModal">
            <template #body>
                <div class="no-scrollbar relative w-full max-w-[500px] overflow-y-auto rounded-xl bg-white dark:bg-gray-800 p-6">
                    <h2 class="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                        Plan Prévisionnel pour {{ planningAsset.name }}
                    </h2>
                    <p class="text-sm text-gray-500 mb-4">
                        Définissez les tâches de maintenance récurrentes.
                    </p>

                    <form @submit.prevent="saveMaintenancePlan" class="space-y-4">
                        
                        <label class="font-semibold block pt-2 dark:text-gray-300">Libellé de la Maintenance</label>
                        <input v-model="planningForm.label" placeholder="Ex: Vidange et Changement de Filtres"
                                class="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-xl border dark:border-gray-600" required/>

                        <label class="font-semibold block dark:text-gray-300">Périodicité</label>
                        <select v-model="planningForm.periodType" class="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-xl border dark:border-gray-600">
                            <option value="time">Période Fixe (Jours/Mois)</option>
                            <option value="variable">Variable (Km / Heures d'utilisation)</option>
                        </select>
                        
                        <div class="grid grid-cols-2 gap-4" v-if="planningForm.periodType === 'time'">
                            <input type="number" v-model.number="planningForm.periodValue" min="1" placeholder="Valeur"
                                class="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-xl border dark:border-gray-600" required/>
                            <select v-model="planningForm.periodUnit" class="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-xl border dark:border-gray-600">
                                <option value="Jours">Jours</option>
                                <option value="Mois">Mois</option>
                                <option value="Ans">Ans</option>
                            </select>
                        </div>
                        <div class="grid grid-cols-2 gap-4" v-else>
                            <input type="number" v-model.number="planningForm.periodValue" min="1" placeholder="Valeur"
                                class="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-xl border dark:border-gray-600" required/>
                            <select v-model="planningForm.periodUnit" class="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-xl border dark:border-gray-600">
                                <option value="Km">Kilomètres (Km)</option>
                                <option value="Heures">Heures de fonctionnement</option>
                            </select>
                        </div>
                        
                        <!-- Matériel / Service -->
                        <div class="p-3 bg-gray-100 dark:bg-gray-700 rounded-xl">
                            <h3 class="font-semibold mb-2 dark:text-gray-300">Matériel / Consommable & Service</h3>
                            <label class="block dark:text-gray-300">Service requis</label>
                            <select v-model="planningForm.service" class="w-full p-3 mb-3 bg-white dark:bg-gray-800 rounded-xl border dark:border-gray-600">
                                <option>Interne (Technicien usine)</option>
                                <option>Externe (Prestataire agréé)</option>
                            </select>
                            
                            <label class="block dark:text-gray-300">Matériels/Consommables Prévus (Optionnel)</label>
                            <!-- Simuler une sélection de Stock -->
                            <select class="w-full p-3 bg-white dark:bg-gray-800 rounded-xl border dark:border-gray-600">
                                <option value="" disabled>-- Sélectionner Matériel de Stock (Ex: Filtre Huile Z1) --</option>
                                <option v-for="item in mockStockItems" :key="item">{{ item }}</option>
                            </select>
                        </div>


                        <button type="submit"
                            class="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-bold mt-6 transition flex items-center justify-center">
                            <CalendarCheck class="w-5 h-5 mr-2" /> Enregistrer Plan Prévisionnel
                        </button>
                    </form>
                </div>
            </template>
        </Modal>

        <!-- MODAL DEMANDE DE MAINTENANCE -->
        <Modal v-if="showMaintenanceRequestModal" @close="closeModal">
            <template #body>
                <div class="no-scrollbar relative w-full max-w-[500px] overflow-y-auto rounded-xl bg-white dark:bg-gray-800 p-6">
                    <h2 class="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                        Demande de Maintenance / Réparation
                    </h2>
                    <form @submit.prevent="submitMaintenanceRequest" class="space-y-4">
                        
                        <label class="font-semibold block pt-2 dark:text-gray-300">Sélectionner Immobilier</label>
                        <select v-model="requestForm.assetId" class="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-xl border dark:border-gray-600" required>
                            <option value="" disabled>-- Choisir la machine ou le véhicule --</option>
                            <option v-for="asset in assets" :key="asset.id" :value="asset.id">{{ asset.name }} ({{ asset.plate }})</option>
                        </select>
                        
                        <label class="font-semibold block dark:text-gray-300">Description du Problème</label>
                        <textarea v-model="requestForm.description" placeholder="Insérer description du problème. Ex: Le moteur fait un bruit anormal à l'étape 3."
                                class="w-full p-3 bg-gray-100 dark:bg-gray-700 rounded-xl border dark:border-gray-600 h-24" required></textarea>

                        <button type="submit"
                            class="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-bold mt-6 transition flex items-center justify-center">
                            <Send class="w-5 h-5 mr-2" /> Soumettre la Demande
                        </button>
                    </form>
                </div>
            </template>
        </Modal>

        <!-- MODAL RÉPARATION ET MAINTENANCE (POUR LE GESTIONNAIRE) -->
        <Modal v-if="showRepairModal" @close="closeModal">
            <template #body>
                <div class="no-scrollbar relative w-full max-w-xl overflow-y-auto rounded-xl bg-white dark:bg-gray-800 p-6">
                    <h2 class="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                        Gestion Réparation (Demande #{{ repairRequest.id }})
                    </h2>
                    <p class="mb-4 text-gray-700 dark:text-gray-300">
                        Immobilier : <span class="font-semibold">{{ assets.find(a => a.id === repairRequest.assetId)?.name }}</span>
                    </p>
                    <p class="mb-6 p-3 border rounded-xl bg-red-50 dark:bg-red-900/50 text-red-700 dark:text-red-300 text-sm">
                        Problème : {{ repairRequest.description }}
                    </p>

                    <form @submit.prevent="finalizeRepair" class="space-y-4">
                        
                        <!-- 1. Budget et Frais -->
                        <div class="grid grid-cols-2 gap-4 p-4 bg-gray-100 dark:bg-gray-700 rounded-xl">
                            <div>
                                <label class="font-semibold block dark:text-gray-300">Frais de Checking ($)</label>
                                <input type="number" v-model.number="repairForm.checkingCost" min="0" 
                                    class="w-full p-3 bg-white dark:bg-gray-800 rounded-xl border dark:border-gray-600" required/>
                            </div>
                            <div>
                                <label class="font-semibold block dark:text-gray-300">Budget de Réparation ($)</label>
                                <input type="number" v-model.number="repairForm.budget" min="0" 
                                    class="w-full p-3 bg-white dark:bg-gray-800 rounded-xl border dark:border-gray-600" required/>
                            </div>
                        </div>

                        <!-- 2. Matériel / Consommable Utilisé -->
                        <div class="p-4 bg-gray-100 dark:bg-gray-700 rounded-xl space-y-3">
                            <h3 class="font-semibold mb-2 dark:text-gray-300">Matériel / Consumable Utilisé</h3>
                            <!-- Ceci simule la décrémentation du stock de pièces de rechange -->
                            <div v-for="(item, index) in repairForm.materialsUsed" :key="index" class="flex gap-2">
                                <select v-model="item.name" class="flex-grow p-2 text-sm bg-white dark:bg-gray-800 rounded-xl border dark:border-gray-600">
                                    <option value="" disabled>Sélectionner matériel/consommable</option>
                                    <option v-for="m in mockStockItems" :key="m">{{ m }}</option>
                                </select>
                                <input type="number" v-model.number="item.qty" min="1" placeholder="Qté" 
                                    class="w-16 p-2 text-sm text-right bg-white dark:bg-gray-800 rounded-xl border dark:border-gray-600"/>
                                <button type="button" @click="removeMaterial(index)" class="text-red-500 hover:text-red-700">
                                    <Trash2 class="w-4 h-4" />
                                </button>
                            </div>
                            <button type="button" @click="addMaterial" class="text-sm text-blue-600 dark:text-blue-400 hover:underline flex items-center">
                                <Plus class="w-3 h-3 mr-1 inline" /> Ajouter matériel
                            </button>
                        </div>
                        
                        <!-- 3. Service -->
                        <div class="p-4 bg-gray-100 dark:bg-gray-700 rounded-xl space-y-3">
                            <label class="font-semibold block dark:text-gray-300">Service de Réparation</label>
                            <select v-model="repairForm.service" class="w-full p-3 bg-white dark:bg-gray-800 rounded-xl border dark:border-gray-600">
                                <option>Interne (Équipe Technique)</option>
                                <option>Externe (Prestataire X)</option>
                            </select>
                            
                            <label class="font-semibold block dark:text-gray-300">Libellé du Service (Description)</label>
                            <input v-model="repairForm.serviceLabel" placeholder="Insérer libellé du service"
                                class="w-full p-3 bg-white dark:bg-gray-800 rounded-xl border dark:border-gray-600"/>
                        </div>


                        <button type="submit"
                            class="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-xl font-bold mt-6 transition flex items-center justify-center">
                            <Hammer class="w-5 h-5 mr-2" /> Finaliser la Réparation
                        </button>
                    </form>
                </div>
            </template>
        </Modal>

    </AdminLayout>
</template>

<script setup>
import { ref, reactive } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import Modal from '@/components/profile/Modal.vue'
import { PenTool, Wrench, Plus, CheckCircle, Save, CalendarCheck, Send, Trash2, Hammer } from 'lucide-vue-next'

// --- MOCK DATA ---

const assetTypes = ref(["Machine de Production", "Véhicule de Transport", "Équipement de Manutention", "Système Informatique", "Bâtiment / Infrastructure"])

const assets = ref([
    { id: 1, type: "Machine de Production", name: "Ligne d'Emballage Rapide", plate: "LE-100", acquisitionValue: 85000, currentValue: 60000, capacityTonne: 0, capacityCBM: 0, maintenancePlan: { label: 'Inspection Trimestrielle', periodValue: 3, periodUnit: 'Mois' } },
    { id: 2, type: "Véhicule de Transport", name: "Camion Isuzu 5T", plate: "GOM-001", acquisitionValue: 40000, currentValue: 32000, capacityTonne: 5, capacityCBM: 15, maintenancePlan: { label: 'Vidange Moteur', periodValue: 10000, periodUnit: 'Km' } },
    { id: 3, type: "Équipement de Manutention", name: "Chariot Élévateur", plate: "CE-1", acquisitionValue: 15000, currentValue: 10000, capacityTonne: 2, capacityCBM: 0, maintenancePlan: null },
])

const maintenanceRequests = ref([
    { id: 'DM-001', assetId: 2, description: "Le moteur ne démarre pas correctement à froid. Bruit de cliquetis suspect.", status: 'En attente', budget: 0 },
    { id: 'DM-002', assetId: 1, description: "Un capteur de la ligne d'emballage est défaillant, arrêt de la production.", status: 'Terminée', budget: 150.50 }
])

// Mock des articles en stock (pour la sélection de matériel de réparation)
const mockStockItems = ref([
    'Filtre Huile Z1', 
    'Bougie d\'allumage (x4)', 
    'Capteur Optique Ref 123', 
    'Huile Moteur Z1 (Bidon 5L)'
])

// --- ÉTATS MODALES & FORMULAIRES ---

const showAssetModal = ref(false)
const showPlanningModal = ref(false)
const showMaintenanceRequestModal = ref(false)
const showRepairModal = ref(false)

const initialAssetForm = { id: null, type: "", name: "", plate: "", acquisitionValue: 0, currentValue: 0, capacityTonne: null, capacityCBM: null, maintenancePlan: null }
const assetForm = ref({...initialAssetForm})

const planningAsset = ref({})
const initialPlanningForm = { label: '', periodType: 'time', periodValue: null, periodUnit: 'Mois', service: 'Interne (Technicien usine)' }
const planningForm = ref({...initialPlanningForm})

const initialRequestForm = { assetId: "", description: "" }
const requestForm = ref({...initialRequestForm})

const repairRequest = ref({})
const initialRepairForm = { checkingCost: 0, budget: 0, materialsUsed: [{ name: '', qty: 1 }], service: 'Interne (Équipe Technique)', serviceLabel: '' }
const repairForm = ref({...initialRepairForm})


// --- CRUD Immobilier ---

function openAssetModal(asset = null) {
    closeModal()
    if (asset) {
        assetForm.value = { ...asset }
    } else {
        assetForm.value = { ...initialAssetForm }
    }
    showAssetModal.value = true
}

function saveAsset() {
    if (assetForm.value.id) {
        // Mise à jour (Update)
        const index = assets.value.findIndex(a => a.id === assetForm.value.id)
        if (index !== -1) {
            assets.value[index] = { ...assetForm.value }
            alert(`Immobilier ${assetForm.value.name} mis à jour!`)
        }
    } else {
        // Création (Create)
        const newId = assets.value.length ? Math.max(...assets.value.map(a => a.id)) + 1 : 1
        assets.value.push({
            id: newId,
            ...assetForm.value,
            currentValue: assetForm.value.acquisitionValue, // Valeur initiale
        })
        alert(`Immobilier ${assetForm.value.name} créé avec succès!`)
    }
    closeModal()
}

function deleteAsset(id) {
    if (confirm("Êtes-vous sûr de vouloir supprimer cet immobilier?")) {
        assets.value = assets.value.filter(a => a.id !== id)
        alert("Immobilier supprimé.")
    }
}

// --- Maintenance Planifiée ---

function openPlanningModal(asset) {
    closeModal()
    planningAsset.value = asset
    if (asset.maintenancePlan) {
        planningForm.value.label = asset.maintenancePlan.label
        planningForm.value.periodUnit = asset.maintenancePlan.periodUnit
        planningForm.value.periodValue = asset.maintenancePlan.periodValue
        planningForm.value.periodType = ['Km', 'Heures'].includes(asset.maintenancePlan.periodUnit) ? 'variable' : 'time'
    } else {
        planningForm.value = {...initialPlanningForm}
    }
    showPlanningModal.value = true
}

function saveMaintenancePlan() {
    // Trouver l'actif et mettre à jour le plan
    const index = assets.value.findIndex(a => a.id === planningAsset.value.id)
    if (index !== -1) {
        assets.value[index].maintenancePlan = {
            label: planningForm.value.label,
            periodValue: planningForm.value.periodValue,
            periodUnit: planningForm.value.periodUnit,
            // service: planningForm.value.service, // Le service serait géré au moment de la demande réelle
        }
        alert(`Plan de maintenance pour ${planningAsset.value.name} enregistré!`)
    }
    closeModal()
}

// --- Demande de Maintenance ---

function openMaintenanceRequestModal() {
    closeModal()
    requestForm.value = {...initialRequestForm}
    showMaintenanceRequestModal.value = true
}

function submitMaintenanceRequest() {
    const newId = 'DM-' + String(maintenanceRequests.value.length + 1).padStart(3, '0')
    const newRequest = {
        id: newId,
        ...requestForm.value,
        status: 'En attente',
        budget: 0,
        // ... autres champs
    }
    maintenanceRequests.value.push(newRequest)
    alert(`Demande de maintenance ${newId} soumise avec succès!`)
    closeModal()
}

// --- Réparation et Clôture ---

function openRepairModal(request) {
    closeModal()
    repairRequest.value = request
    repairForm.value = { ...initialRepairForm }
    
    // Si la demande est déjà en cours de gestion, pré-remplir (non implémenté ici pour la simplicité)
    
    showRepairModal.value = true
}

function addMaterial() {
    repairForm.value.materialsUsed.push({ name: '', qty: 1 })
}

function removeMaterial(index) {
    repairForm.value.materialsUsed.splice(index, 1)
}

function finalizeRepair() {
    const reqIndex = maintenanceRequests.value.findIndex(r => r.id === repairRequest.value.id)

    if (reqIndex !== -1) {
        // Mettre à jour la demande de maintenance
        maintenanceRequests.value[reqIndex].status = 'Terminée'
        maintenanceRequests.value[reqIndex].budget = repairForm.value.checkingCost + repairForm.value.budget

        // Simuler le déstockage des matériels
        console.log(`--- Déstockage pour Réparation ${repairRequest.value.id} ---`)
        repairForm.value.materialsUsed.forEach(item => {
            if (item.name && item.qty > 0) {
                console.log(`Consommation: ${item.qty} de ${item.name}. (Décrémentation du stock)`)
            }
        })
        
        alert(`Réparation de ${repairRequest.value.id} finalisée. Coût total: ${maintenanceRequests.value[reqIndex].budget.toFixed(2)} $`)
    }
    
    closeModal()
}

function getReqStatusClass(status) {
    const classes = {
        'En attente': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
        'En cours': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
        'Terminée': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    }
    return classes[status] || 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
}

function closeModal() {
    showAssetModal.value = false
    showPlanningModal.value = false
    showMaintenanceRequestModal.value = false
    showRepairModal.value = false
    
    // Réinitialisation des formulaires
    assetForm.value = {...initialAssetForm}
    planningForm.value = {...initialPlanningForm}
    requestForm.value = {...initialRequestForm}
    repairForm.value = {...initialRepairForm}
}
</script>

<style scoped>
/* Style pour la barre de défilement */
.custom-scrollbar::-webkit-scrollbar {
    height: 8px;
    width: 8px;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
    background: #cbd5e0; /* light gray */
    border-radius: 4px;
}
.dark .custom-scrollbar::-webkit-scrollbar-thumb {
    background: #4a5568; /* dark gray */
}
</style>

