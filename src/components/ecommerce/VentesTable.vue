<template>
    <div class="flex flex-col p-6 min-h-screen bg-gray-50">
        <div class="flex justify-between items-center mb-4">
            <div class="font-bold text-xl text-green-700">
                Total Général : ${{ grandTotal.toFixed(2) }}
            </div>
            <div class="flex justify-start gap-2">
                <button @click="toggleSuivi = !toggleSuivi"
                    class="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition">
                    Suivi de Vente
                </button>
                <button @click="togglePanier = !togglePanier"
                    class="px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition">
                    {{ togglePanier ? 'Retour aux produits/services' : 'Voir le panier' }}
                </button>
            </div>
        </div>

        <SuiviDeVente v-if="!toggleSuivi" />
        <div class="flex gap-6 flex-1">
            <div v-show="!togglePanier"
                class="w-1/4 bg-white border rounded-xl p-4 max-h-[80vh] overflow-auto shadow-md">
                <h3 class="font-semibold text-lg mb-2 flex items-center">
                    <Users /> Clients
                </h3>
                <input v-model="searchQueryClient" type="text" placeholder="Recherche client..."
                    class="w-full border rounded px-3 py-2 mb-2 focus:ring-indigo-500 focus:border-indigo-500" />
                <ul>
                    <li v-for="c in filteredClients" :key="c.id" @click="selectClient(c)"
                        :class="{ 'bg-indigo-100 border-l-4 border-indigo-500 font-semibold': client.id === c.id }"
                        class="p-2 rounded cursor-pointer hover:bg-indigo-200 transition text-sm">
                        {{ c.nom }} <span class="text-gray-500 text-xs ml-2">{{ c.email }}</span>
                    </li>
                </ul>
            </div>

            <div class="flex-1 flex flex-col gap-4">
                <div v-show="!togglePanier"
                    class="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg flex-1">
                    <div class="p-4 sm:px-6">
                        <div class="flex flex-col gap-2 mb-4 sm:flex-row sm:items-center sm:justify-between">
                            <h3 class="text-lg font-semibold text-gray-800 flex items-center">
                                <i :class="ServiceToggle ? 'fas fa-cogs text-pink-500' : 'fas fa-box-open text-teal-500'"
                                    class="mr-2"></i>
                                {{ ServiceToggle ? 'Services Logistiques' : 'Produits Physiques' }}
                            </h3>
                            <input type="search" v-model="searchQueryItem"
                                :placeholder="ServiceToggle ? 'Recherche services...' : 'Recherche produits...'"
                                class="flex-1 h-11 max-w-sm rounded-xl border border-gray-300 px-4 py-2.5" />
                            <button @click="ServiceToggle = !ServiceToggle"
                                class="px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition">
                                <i :class="ServiceToggle ? 'fas fa-box-open' : 'fas fa-cogs'" class="mr-2"></i> {{
                                    ServiceToggle ? 'Voir Produits' : 'Voir Services' }}
                            </button>
                        </div>
                    </div>

                    <div v-show="!ServiceToggle" class="max-w-full overflow-x-auto custom-scrollbar p-4 pt-0">
                        <table class="min-w-full text-sm">
                            <thead>
                                <tr class="border-t border-gray-100 text-gray-600 uppercase text-xs">
                                    <th class="py-3 text-left px-1">Produit</th>
                                    <th class="py-3 text-left">Prix Initial</th>
                                    <th class="py-3 text-left">Prix Ajusté</th>
                                    <th class="py-3 text-left">Différence</th>
                                    <th class="py-3 text-left">Quantité</th>
                                    <th class="py-3 text-left">Total</th>
                                    <th class="py-3 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="p in filteredProducts" :key="p.id"
                                    class="border-t border-gray-100 hover:bg-gray-50 transition">
                                    <td class="py-3 whitespace-nowrap flex items-center gap-3">
                                        <img :src="p.image" class="w-12 h-12 rounded-xl object-cover" /> {{ p.name }}
                                    </td>
                                    <td>${{ p.priceInitial.toFixed(2) }}</td>
                                    <td>
                                        <input type="number" v-model.number="p.priceAjuste"
                                            @input="updateTotalProduct(p)" class="w-24 border rounded p-1 text-right" />
                                    </td>
                                    <td
                                        :class="(p.priceAjuste - p.priceInitial) < 0 ? 'text-red-500' : 'text-green-500'">
                                        ${{ (p.priceAjuste - p.priceInitial).toFixed(2) }}
                                    </td>
                                    <td>
                                        <input type="number" min="1" v-model.number="p.quantity"
                                            @input="updateTotalProduct(p)"
                                            class="w-16 border rounded p-1 text-center" />
                                    </td>
                                    <td>${{ (p.priceAjuste * p.quantity).toFixed(2) }}</td>
                                    <td class="text-right">
                                        <button @click="toggleCartProduct(p)"
                                            :class="cartItems.some((i) => i.id === p.id) ? 'bg-red-500 hover:bg-red-600' : 'bg-blue-600 hover:bg-blue-700'"
                                            class="px-3 py-2 rounded-xl font-semibold text-white text-xs">
                                            {{cartItems.some((i) => i.id === p.id) ? 'Retirer' : 'Ajouter'}}
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div v-show="ServiceToggle" class="max-w-full overflow-x-auto custom-scrollbar p-4 pt-0">
                        <table class="min-w-full text-sm">
                            <thead>
                                <tr class="border-t border-gray-100 text-gray-600 uppercase text-xs">
                                    <th class="py-3 text-left">Type de Service</th>
                                    <th class="py-3 text-left">Libellé</th>
                                    <th class="py-3 text-left">Prix de Base</th>
                                    <th class="py-3 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="s in filteredServices" :key="s.id"
                                    class="border-t border-gray-100 hover:bg-gray-50 transition">
                                    <td class="py-3">{{ s.type }}</td>
                                    <td>{{ s.libele }}</td>
                                    <td>${{ s.priceInitial.toFixed(2) }}</td>
                                    <td class="text-right">
                                        <button @click="openServiceConfiguration(s)"
                                            class="px-3 py-2 rounded-xl font-semibold text-white bg-pink-600 hover:bg-pink-700 text-xs">
                                            <Plus /> Configurer & Ajouter
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div v-show="togglePanier"
                    class="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg p-4 sm:px-6 flex-1">
                    <h3 class="text-xl font-bold text-gray-800 mb-4 flex items-center">
                        <ShoppingBag /> Panier de Vente ({{ cartItems.length + cartSItems.length }} articles)
                    </h3>

                    <div class="mb-6 p-4 border rounded-xl bg-gray-50">
                        <h4 class="font-semibold text-lg mb-2 text-indigo-700 flex items-center">
                            <User /> Client Sélectionné
                        </h4>
                        <div v-if="client.nom" class="grid grid-cols-2 gap-2 text-sm">
                            <div>**Nom :** {{ client.nom }}</div>
                            <div>**Email :** {{ client.email }}</div>
                            <div>**Téléphone :** {{ client.telephone }}</div>
                            <div>**Adresse :** {{ client.adresse }}</div>
                        </div>
                        <p v-else class="text-red-500 font-medium text-sm">Veuillez sélectionner ou renseigner un client
                            ci-dessous.</p>

                        <div class="mt-3 border-t pt-3">
                            <input v-model="searchQueryClient" type="text" placeholder="Recherche client existant..."
                                class="w-full border rounded px-3 py-2 mb-2 text-sm" />
                            <div class="max-h-24 overflow-y-auto mb-2 text-xs">
                                <span v-for="c in filteredClients.slice(0, 5)" :key="c.id" @click="selectClient(c)"
                                    :class="{ 'bg-indigo-100 font-semibold': client.id === c.id }"
                                    class="inline-block p-1 rounded cursor-pointer hover:bg-indigo-200 transition mr-2 mb-1 border">
                                    {{ c.nom }}
                                </span>
                            </div>
                            <div class="mt-2 grid grid-cols-2 gap-2">
                                <input v-model="client.nom" placeholder="Nom/Entreprise" class="input-field text-sm" />
                                <input v-model="client.email" placeholder="Email" class="input-field text-sm" />
                                <input v-model="client.telephone" placeholder="Téléphone" class="input-field text-sm" />
                                <input v-model="client.adresse" placeholder="Adresse" class="input-field text-sm" />
                            </div>
                        </div>
                    </div>

                    <div class="overflow-x-auto">
                        <table v-if="cartItems.length || cartSItems.length"
                            class="min-w-full text-sm mb-6 border-collapse">
                            <thead class="bg-gray-200">
                                <tr class="text-xs uppercase text-gray-600">
                                    <th class="p-2 border border-gray-300">Type</th>
                                    <th class="p-2 border border-gray-300">Désignation / Détail</th>
                                    <th class="p-2 border border-gray-300 text-center">Qté</th>
                                    <th class="p-2 border border-gray-300 text-right">Prix Unitaire</th>
                                    <th class="p-2 border border-gray-300 text-right">Total</th>
                                    <th class="p-2 border border-gray-300"></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="item in cartItems" :key="'p-' + item.id" class="hover:bg-gray-50">
                                    <td class="p-2 border border-gray-300 text-center text-teal-600 font-semibold">
                                        Produit</td>
                                    <td class="p-2 border border-gray-300">{{ item.name }} ({{ item.unite }})</td>
                                    <td class="p-2 border border-gray-300 text-center">
                                        <input type="number" v-model.number="item.quantity"
                                            @input="updateTotalProduct(item)"
                                            class="w-16 border rounded p-1 text-center text-xs" />
                                    </td>
                                    <td class="p-2 border border-gray-300 text-right">${{ item.priceAjuste.toFixed(2) }}
                                    </td>
                                    <td class="p-2 border border-gray-300 text-right font-bold">${{ (item.priceAjuste *
                                        item.quantity).toFixed(2) }}</td>
                                    <td class="p-2 border border-gray-300 text-center">
                                        <button @click="toggleCartProduct(item)"
                                            class="text-red-500 hover:text-red-700">
                                            <Trash />
                                        </button>
                                    </td>
                                </tr>
                                <tr v-for="service in cartSItems" :key="'s-' + service.id" class="hover:bg-gray-50">
                                    <td class="p-2 border border-gray-300 text-center text-pink-600 font-semibold">
                                        Service</td>
                                    <td class="p-2 border border-gray-300 text-xs">
                                        **{{ service.type }} - {{ service.libele }}** <span
                                            v-if="service.configuration.mode === 'forfait'"> (Forfaitaire)</span>
                                        <span v-else-if="service.configuration.mode === 'packaging'"> (Package: {{
                                            service.configuration.packaging.nom }})</span>
                                        <br />
                                        <span class="text-gray-500 ">Départ: {{
                                            service.configuration.immobilier.depart }} | Arr.: {{
                                                service.configuration.immobilier.arrivee }}</span>
                                    </td>
                                    <td class="p-2 border border-gray-300 text-center">
                                        <input type="number" v-model.number="service.quantity"
                                            @input="updateTotalService(service)"
                                            class="w-16 border rounded p-1 text-center text-xs" />
                                    </td>
                                    <td class="p-2 border border-gray-300 text-right">${{ service.priceAjuste.toFixed(2)
                                        }}</td>
                                    <td class="p-2 border border-gray-300 text-right font-bold">${{ (service.priceAjuste
                                        * service.quantity).toFixed(2) }}</td>
                                    <td class="p-2 border border-gray-300 text-center">
                                        <button @click="toggleCartService(service)"
                                            class="text-red-500 hover:text-red-700">
                                            <Trash />
                                        </button>
                                        <button @click="openServiceConfiguration(service, true)"
                                            class="text-indigo-500 hover:text-indigo-700 ml-2">
                                            <Edit />
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div class="text-right space-y-3 p-4 border rounded-xl bg-gray-100 shadow-inner">
                        <div class="font-bold text-lg text-gray-800">
                            Total général (Hors taxes) : ${{ grandTotal.toFixed(2) }}
                        </div>
                        <div class="font-bold text-xl text-blue-700 border-t pt-2">
                            Total à payer : ${{ totalAPayer.toFixed(2) }}
                        </div>

                        <div class="flex gap-2 items-center justify-end">
                            <label class="font-medium text-gray-700">Type de Règlement :</label>
                            <button @click="setCredit('total')"
                                :class="creditTotal ? 'bg-red-600 text-white' : 'bg-gray-300 text-gray-700'"
                                class="px-3 py-1 rounded font-semibold transition text-sm">
                                <CreditCard /> Crédit Total
                            </button>
                            <button @click="setCredit('partiel')"
                                :class="creditPartiel ? 'bg-orange-600 text-white' : 'bg-gray-300 text-gray-700'"
                                class="px-3 py-1 rounded font-semibold transition text-sm">
                                <MobileMoney /> Dette Partielle
                            </button>
                            <input type="number" v-model.number="dettePartielle" placeholder="Montant dette partielle"
                                class="w-40 border rounded p-1 text-right text-sm" :disabled="!creditPartiel" min="0"
                                :max="grandTotal.toFixed(2)" />
                        </div>

                        <div class="flex items-center justify-end gap-2">
                            <label class="font-medium text-gray-700">Montant reçu :</label>
                            <input type="number" v-model.number="montantRecu"
                                class="w-40 border rounded p-1 text-right text-sm" :disabled="creditTotal" min="0" />
                        </div>

                        <div v-if="resteAPayer > 0" class="font-bold text-red-600 text-lg">
                            Montant restant dû : ${{ resteAPayer.toFixed(2) }}
                        </div>
                        <div v-if="remboursement > 0" class="font-bold text-green-600 text-lg">
                            Différence à rembourser : ${{ remboursement.toFixed(2) }}
                        </div>

                        <div class="mt-4">
                            <button @click="generateInvoice" :disabled="!canGenerateInvoice || resteAPayer > 0"
                                class="px-6 py-3 bg-yellow-600 text-white rounded-xl hover:bg-yellow-700 font-bold transition disabled:opacity-50">
                                <LucideSquareMousePointer />Générer Facture / Valider Vente
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <ServiceConfigurationModal v-if="serviceToConfigure" :service-base="serviceToConfigure"
            :is-editing="isEditingService" @close="serviceToConfigure = null" @save="addConfiguredServiceToCart" />

    </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import SuiviDeVente from './SuiviDeVente.vue'
import ServiceConfigurationModal from './ServiceConfigurationModal.vue'; // Nouveau composant
import { CreditCard, Edit, LucideSquareMousePointer, Plus, ShoppingBag, Trash, User, Users } from 'lucide-vue-next';
import MobileMoney from '@/views/Finance/tresorerie/MobileMoney.vue';

// --- VARIABLES D'ÉTAT ---
const togglePanier = ref(false)
const toggleSuivi = ref(true) // Caché par défaut pour montrer la vue principale
const ServiceToggle = ref(false)
const montantRecu = ref(0)
const searchQueryItem = ref('')
const searchQueryClient = ref('')
const showInvoice = ref(false)
const client = ref({ id: null, nom: '', email: '', telephone: '', adresse: '' })

const creditTotal = ref(false)
const creditPartiel = ref(false)
const dettePartielle = ref(0)

// Configuration du service
const serviceToConfigure = ref(null);
const isEditingService = ref(false);

// --- DONNÉES SIMULÉES ---
const clients = ref([
    { id: 1, nom: 'Jean Dupont', email: 'jean@ex.com', telephone: '123456789', adresse: 'Kinshasa' },
    { id: 2, nom: 'Marie Kabila', email: 'marie@ex.com', telephone: '987654321', adresse: 'Lubumbashi' },
])

const products = ref([
    { id: 1, name: 'Macbook Pro 13"', image: 'https://via.placeholder.com/150/0f0', priceInitial: 2399, priceAjuste: 2399, unite: 'UBT', quantity: 1 },
    { id: 2, name: 'Apple Watch Ultra', image: 'https://via.placeholder.com/150/00f', priceInitial: 879, priceAjuste: 879, unite: 'UBF', quantity: 1 },
    { id: 3, name: 'iPhone 15 Pro Max', image: 'https://via.placeholder.com/150/f00', priceInitial: 1869, priceAjuste: 1869, unite: 'KIF', quantity: 1 },
])

const services = ref([
    { id: 1, type: 'Transport', libele: 'Goma - Kisangani', priceInitial: 4500 },
    { id: 2, type: 'Déclaration', libele: 'Formalités Ishasha', priceInitial: 1000 },
])

const cartItems = ref([])
const cartSItems = ref([]) // Panier pour les services configurés

// --- LOGIQUE PANIER PRODUIT ---
function toggleCartProduct(p) {
    const idx = cartItems.value.findIndex((i) => i.id === p.id)
    if (idx === -1) cartItems.value.push({ ...p })
    else cartItems.value.splice(idx, 1)
}

function updateTotalProduct(p) {
    // Assure que les quantités et prix ajustés sont valides
    p.quantity = Math.max(1, p.quantity || 1);
    p.priceAjuste = Math.max(0, p.priceAjuste || 0);
}

// --- LOGIQUE PANIER SERVICE ---

function openServiceConfiguration(s, isEditing = false) {
    isEditingService.value = isEditing;
    if (isEditing) {
        // Si on édite, on passe l'objet service existant (deep copy)
        serviceToConfigure.value = JSON.parse(JSON.stringify(s));
    } else {
        // Sinon, on passe le service de base pour initialiser la configuration
        serviceToConfigure.value = {
            ...s,
            priceAjuste: s.priceInitial,
            quantity: 1,
            configuration: {
                mode: 'unite', // Défaut: par unité
                immobilier: { depart: '', arrivee: '' },
                capacite: { kl: 0, volume: 0 },
                itineraire: { temps_estime: '', details: '' },
                packaging: { nom: '', details: '', unite_selectionnee: null, prix: 0 }
            },
            temps: {
                periode_service: { type: 'indéterminé', quantite: 0, montant_garantie: 0, date_debut: null, date_finale: null },
                periode_paiement: { type: 'jour', quantite: 1, montant: 0 },
                periode_gratuit: 0,
                penalite: { jours: 0, montant: 0 }
            }
        };
    }
}

function addConfiguredServiceToCart(configuredService) {
    // Si c'est une édition, on remplace l'ancien objet dans le panier
    if (isEditingService.value) {
        const index = cartSItems.value.findIndex(s => s.id === configuredService.id); // Utiliser l'ID pour retrouver l'élément original
        if (index !== -1) {
            cartSItems.value.splice(index, 1, configuredService);
        }
    } else {
        // Si c'est un ajout, on lui donne un nouvel ID unique (simulé ici)
        const newService = { ...configuredService, id: Date.now() };
        cartSItems.value.push(newService);
    }

    // Fermer la modale
    serviceToConfigure.value = null;
    isEditingService.value = false;

    // Passer au panier si des éléments sont ajoutés
    togglePanier.value = true;
}

function toggleCartService(s) {
    // Retire le service configuré du panier
    const idx = cartSItems.value.findIndex((i) => i.id === s.id)
    if (idx !== -1) cartSItems.value.splice(idx, 1)
}

function updateTotalService(s) {
    // Assure que les quantités et prix ajustés sont valides
    s.quantity = Math.max(1, s.quantity || 1);
    s.priceAjuste = Math.max(0, s.priceAjuste || 0);
}

// --- FILTRES ET CALCULS SIMPLES (Inchangé) ---
const filteredClients = computed(() =>
    !searchQueryClient.value
        ? clients.value
        : clients.value.filter(c => c.nom.toLowerCase().includes(searchQueryClient.value.toLowerCase()))
)
const filteredProducts = computed(() =>
    !searchQueryItem.value
        ? products.value
        : products.value.filter(p => p.name.toLowerCase().includes(searchQueryItem.value.toLowerCase()))
)
const filteredServices = computed(() =>
    !searchQueryItem.value
        ? services.value
        : services.value.filter(s => s.type.toLowerCase().includes(searchQueryItem.value.toLowerCase()) || s.libele.toLowerCase().includes(searchQueryItem.value.toLowerCase()))
)

const grandTotal = computed(() =>
    cartItems.value.reduce((sum, i) => sum + i.priceAjuste * i.quantity, 0) +
    cartSItems.value.reduce((sum, i) => sum + i.priceAjuste * i.quantity, 0)
)

const totalAPayer = computed(() => {
    const total = grandTotal.value;
    if (creditTotal.value) return 0
    if (creditPartiel.value) return Math.max(total - dettePartielle.value, 0)
    return total
})

const resteAPayer = computed(() => {
    const restant = totalAPayer.value - montantRecu.value
    return restant > 0 ? restant : 0
})

const remboursement = computed(() => {
    const diff = montantRecu.value - totalAPayer.value
    return diff > 0 ? diff : 0
})

const canGenerateInvoice = computed(
    () => client.value.nom && client.value.email && client.value.telephone && client.value.adresse && (cartItems.value.length > 0 || cartSItems.value.length > 0)
)

function selectClient(c) {
    // Mise à jour des informations du client
    Object.assign(client.value, c);
}

function setCredit(type) {
    if (type === 'total') {
        creditTotal.value = true
        creditPartiel.value = false
        dettePartielle.value = 0
        montantRecu.value = 0
    } else {
        creditPartiel.value = true
        creditTotal.value = false
    }
}

function generateInvoice() {
    if (canGenerateInvoice.value) showInvoice.value = true
    else alert('Veuillez compléter toutes les informations du client et ajouter des articles au panier.')
}
</script>

<style scoped>
.input-field {
    width: 100%;
    border: 1px solid #ccc;
    border-radius: 0.5rem;
    padding: 0.5rem;
    margin-bottom: 0.5rem;
}

.input-field:focus {
    outline: none;
    border-color: #6366f1;
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.2);
}
</style>
