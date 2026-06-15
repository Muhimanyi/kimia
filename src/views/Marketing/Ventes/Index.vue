<!-- eslint-disable vue/multi-word-component-names -->
<template>
    <admin-layout>
         <div class="p-6 space-y-8 animate-in fade-in duration-700 font-inter text-amani-neutral dark:text-slate-100 pb-20 min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-500">

            <!-- Header (Terminal de Vente) -->
            <VentesHeader 
                :grand-total="grandTotal" 
                v-model:toggle-suivi="toggleSuivi"
                v-model:toggle-panier="togglePanier"
                :clients="clients"
                :selected-id="client.id"
                @select-id="selectClientById"
                @created="handleClientCreated"
            />

            <!-- Suivi de Vente View -->
            <SuiviDeVente v-if="!toggleSuivi" class="animate-in fade-in duration-500" />

            <!-- Main Interactive Area -->
            <div v-else class="flex flex-col lg:flex-row gap-8 items-start">

                <!-- Sidebar: Orders & Mini-Cart -->
                <aside v-show="!togglePanier" class="w-full lg:w-[380px] shrink-0 h-[calc(100vh-16rem)]">
                    <VentesSidebar 
                        :orders="recentOrders"
                        :cart-items="cartItems"
                        :cart-s-items="cartSItems"
                        :cart-a-items="cartAItems"
                        :grand-total="grandTotal"
                        @remove-item="removeItem"
                        @view-cart="togglePanier = true"
                        @select-order="handleSelectOrder"
                    />
                </aside>

                <!-- Content: Catalogue or Cart -->
                <div class="flex-1 w-full">

                    <!-- View 1: Catalogue (Products/Services/Immobilier) -->
                    <VentesItemCatalogue v-show="!togglePanier" :products="filteredProducts"
                        :service-assets="filteredServiceAssets" v-model:catalogue-mode="catalogueMode"
                        v-model:search-query="searchQueryItem"
                        @toggle-cart="toggleCartProduct"
                        @configure-service="openServiceConfiguration" @configure-asset="openAssetConfiguration"
                        @update-total="updateTotalProduct"
                        @product-created="handleProductCreated" />

                    <!-- View 2: Detailed Cart & Checkout -->
                    <VentesCart v-show="togglePanier" :cart-items="cartItems" :cart-s-items="cartSItems" :cart-a-items="cartAItems"
                        :total-items="cartItems.length + cartSItems.length + cartAItems.length" :grand-total="grandTotal"
                        :total-a-payer="totalAPayer" :reste-a-payer="resteAPayer" :remboursement="remboursement"
                        :client="client" :credit-total="creditTotal" :credit-partiel="creditPartiel"
                        v-model:dette-partielle="dettePartielle" v-model:montant-recu="montantRecu"
                        :can-generate="canGenerateInvoice" :credit-disponible="creditDisponible"
                        :credit-exceeded="creditExceeded" @remove-item="removeItem"
                        @configure-item="openServiceConfiguration($event, true)" @set-credit="setCredit"
                        @generate="generateInvoice" @remove-asset="removeAsset" />
                </div>
            </div>

<!-- Modals -->
            <ServiceConfigurationModal v-if="serviceToConfigure" :service-base="serviceToConfigure"
                :is-editing="isEditingService" :available-products="products"
                @close="serviceToConfigure = null" @save="addConfiguredServiceToCart" />

            <VentesInvoiceModal v-if="showInvoiceModal" :client="client" :cart-items="cartItems"
                :cart-s-items="cartSItems" :cart-a-items="cartAItems" :grand-total="grandTotal" :total-a-payer="totalAPayer"
                :reste-a-payer="resteAPayer" :credit-total="creditTotal" :credit-partiel="creditPartiel"
                @close="showInvoiceModal = false" />

        </div>
    </admin-layout>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import AdminLayout from '@/components/layout/AdminLayout.vue';
import SuiviDeVente from '@/components/ecommerce/SuiviDeVente.vue';
import ServiceConfigurationModal from '@/components/ecommerce/ServiceConfigurationModal.vue';

import { useSalesStore } from '@/composables/useSalesStore';

// New Sub-components
import VentesHeader from './components/VentesHeader.vue';
import VentesSidebar from './components/VentesSidebar.vue';
import VentesItemCatalogue from './components/VentesItemCatalogue.vue';
import VentesCart from './components/VentesCart.vue';
import VentesInvoiceModal from './components/VentesInvoiceModal.vue';

const { orders } = useSalesStore();

// --- STATE MANAGEMENT ---
const togglePanier = ref(false);
const toggleSuivi = ref(true);
const catalogueMode = ref('products'); // 'products', 'services', 'immobilier'

const searchQueryItem = ref('');
const showInvoiceModal = ref(false);

const client = ref({ id: null, nom: '', email: '', telephone: '', adresse: '', creditLimit: 0, creditBalance: 0 });

const creditTotal = ref(false);
const creditPartiel = ref(false);
const dettePartielle = ref(0);
const montantRecu = ref(0);

const serviceToConfigure = ref(null);
const isEditingService = ref(false);

// --- PRODUITS AVEC CARACTÉRISTIQUES POUR CALCUL DE PRIX ---
const products = ref([
    {
        id: 1,
        name: 'Macbook Pro 14" M3',
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=300',
        priceInitial: 2499,
        priceAjuste: 2499,
        unite: 'UNIT',
        quantity: 1,
        caracteristiques: {
            fragile: true,
            etanche: true,
            valeur: 2500,
            poids: 1.5,
            volume: 0.005,
            risque: 'moyen'
        }
    },
    {
        id: 2,
        name: 'iPhone 15 Pro Titanium',
        image: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?auto=format&fit=crop&q=80&w=300',
        priceInitial: 1299,
        priceAjuste: 1299,
        unite: 'UNIT',
        quantity: 1,
        caracteristiques: {
            fragile: true,
            etanche: true,
            valeur: 1300,
            poids: 0.2,
            volume: 0.0001,
            risque: 'eleve'
        }
    },
    {
        id: 3,
        name: 'iPad Pro 12.9" M2',
        image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=300',
        priceInitial: 1099,
        priceAjuste: 1099,
        unite: 'UNIT',
        quantity: 1,
        caracteristiques: {
            fragile: true,
            etanche: true,
            valeur: 1100,
            poids: 0.7,
            volume: 0.002,
            risque: 'moyen'
        }
    },
    {
        id: 4,
        name: 'Ciment Sacs 50kg',
        image: 'https://images.unsplash.com/photo-1518709594023-6eab9d7ae86f?auto=format&fit=crop&q=80&w=300',
        priceInitial: 85,
        priceAjuste: 85,
        unite: 'SAC',
        quantity: 1,
        caracteristiques: {
            fragile: false,
            etanche: false,
            valeur: 85,
            poids: 50,
            volume: 0.05,
            risque: 'faible'
        }
    },
    {
        id: 5,
        name: 'Farine Sac 25kg',
        image: 'https://images.unsplash.com/photo-1574323347401-fde7580edb0c?auto=format&fit=crop&q=80&w=300',
        priceInitial: 45,
        priceAjuste: 45,
        unite: 'SAC',
        quantity: 1,
        caracteristiques: {
            fragile: false,
            etanche: true,
            valeur: 45,
            poids: 25,
            volume: 0.03,
            risque: 'faible'
        }
    },
    {
        id: 6,
        name: 'Électronique Diverse',
        image: 'https://images.unsplash.com/photo-1498049794561-7780e6e0cc59?auto=format&fit=crop&q=80&w=300',
        priceInitial: 500,
        priceAjuste: 500,
        unite: 'COLIS',
        quantity: 1,
        caracteristiques: {
            fragile: true,
            etanche: true,
            valeur: 500,
            poids: 5,
            volume: 0.02,
            risque: 'eleve'
        }
    }
]);

// --- SERVICES AVEC PRODUITS LIÉS ---
// --- IMMOBILIER (ASSETS) ---
const heavyAssets = ref([
    {
        id: 201,
        name: 'GRUE LIEBHERR LTM 11200',
        image: 'https://images.unsplash.com/photo-1541804193655-f2d159074b88?auto=format&fit=crop&q=80&w=300',
        priceInitial: 1500,
        priceAjuste: 1500,
        unite: 'JOUR',
        quantity: 1,
        category: 'Heavy Lifting'
    },
    {
        id: 202,
        name: 'CAMION VOLVO FH16 - LOG-01',
        image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=300',
        priceInitial: 450,
        priceAjuste: 450,
        unite: 'JOUR',
        quantity: 1,
        category: 'Transport'
    },
    {
        id: 203,
        name: 'ENTREPÔT GOMBE 500m²',
        image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=300',
        priceInitial: 2500,
        priceAjuste: 2500,
        unite: 'MOIS',
        quantity: 1,
        category: 'Storage'
    }
]);

const services = ref([
    {
        id: 101,
        type: 'Logistique',
        libele: 'Transport Goma - Kinshasa',
        priceInitial: 4500,
        produitsCompatibles: [1, 2, 3, 4, 5, 6]
    },
    {
        id: 102,
        type: 'Douane',
        libele: 'Formalités Importation Lufu',
        priceInitial: 1200,
        produitsCompatibles: [1, 2, 3, 4, 5, 6]
    },
    {
        id: 103,
        type: 'Transit',
        libele: 'Manutention Portuaire Matadi',
        priceInitial: 850,
        produitsCompatibles: [1, 2, 3, 4, 5, 6]
    },
    {
        id: 104,
        type: 'Logistique',
        libele: 'Transport Mombasa - Goma',
        priceInitial: 3500,
        produitsCompatibles: [4, 5, 6]
    },
    {
        id: 105,
        type: 'Couverture',
        libele: 'Assurance Marchandises',
        priceInitial: 0,
        produitsCompatibles: [1, 2, 3, 6]
    },
    {
        id: 106,
        type: 'Emballage',
        libele: 'Emballage Spécial',
        priceInitial: 0,
        produitsCompatibles: [1, 2, 3, 6]
    }
]);

const clients = ref([
    { id: 1, nom: 'Jean Dupont', email: 'jean@ex.com', telephone: '0812345678', adresse: 'Kinshasa / Gombe', creditLimit: 5000, creditBalance: 1200 },
    { id: 2, nom: 'Marie Kabila', email: 'marie@ex.com', telephone: '0998765432', adresse: 'Lubumbashi / Golf', creditLimit: 10000, creditBalance: 3500 },
    { id: 3, nom: 'Amani Corporate', email: 'contact@amani.cd', telephone: '0850001122', adresse: 'Goma / Karisimbi', creditLimit: 50000, creditBalance: 15000 },
]);

const cartItems = ref([]);
const cartSItems = ref([]);
const cartAItems = ref([]);

// --- FONCTION DE CALCUL DE PRIX BASÉE SUR CARACTÉRISTIQUES ---
function calculerPrixService(serviceId, selectedProductId) {
    const service = services.value.find(s => s.id === serviceId);
    const product = products.value.find(p => p.id === selectedProductId);
    
    if (!service || !product) return service?.priceInitial || 0;
    
    let prixBase = service.priceInitial;
    const c = product.caracteristiques;
    
    // Transport: varies by weight and distance
    if (service.type === 'Logistique') {
        // Base price already includes distance factor
        // Add surcharge for fragile/valuable items
        if (c.fragile) prixBase *= 1.15; // +15% for fragile
        if (c.valeur > 1000) prixBase *= 1.20; // +20% for high value
        if (c.risque === 'eleve') prixBase *= 1.25; // +25% for high risk
    }
    
    // Douane: varies by value and risk
    if (service.type === 'Douane') {
        // Ad valorem based on declared value
        prixBase += c.valeur * 0.02; // 2% of value
        if (c.risque === 'eleve') prixBase += 200; // Additional fee for high risk
    }
    
    // Transit/Manutention: varies by volume and fragility
    if (service.type === 'Transit') {
        if (c.fragile) prixBase *= 1.30; // +30% for fragile handling
        if (!c.etanche) prixBase *= 1.10; // +10% for non-waterproof
    }
    
    // Insurance
    if (service.libele.includes('Assurance')) {
        prixBase = c.valeur * 0.015; // 1.5% of value
    }
    
    // Packaging
    if (service.libele.includes('Emballage')) {
        if (c.fragile) prixBase = 150;
        else if (c.etanche) prixBase = 50;
        else prixBase = 30;
    }
    
    return Math.round(prixBase);
}

// --- COMPUTED ---
const filteredAssets = computed(() =>
    !searchQueryItem.value ? heavyAssets.value :
        heavyAssets.value.filter(a => a.name.toLowerCase().includes(searchQueryItem.value.toLowerCase()) || a.category.toLowerCase().includes(searchQueryItem.value.toLowerCase()))
);
const filteredServiceAssets = computed(() => {
    const q = (searchQueryItem.value || '').toLowerCase()
    const s = filteredServices.value.map(s => ({ ...s, _type: 'service' }))
    const a = filteredAssets.value.map(a => ({ ...a, _type: 'asset' }))
    const all = [...s, ...a]
    if (!q) return all
    return all.filter(item => {
        const name = ((item as Record<string, any>).libele || (item as Record<string, any>).name || '').toLowerCase()
        const type = ((item as Record<string, any>).type || (item as Record<string, any>).category || '').toLowerCase()
        return name.includes(q) || type.includes(q)
    })
})

const filteredProducts = computed(() =>
    !searchQueryItem.value ? products.value :
        products.value.filter(p => p.name.toLowerCase().includes(searchQueryItem.value.toLowerCase()))
);

const filteredServices = computed(() =>
    !searchQueryItem.value ? services.value :
        services.value.filter(s => s.libele.toLowerCase().includes(searchQueryItem.value.toLowerCase()) || s.type.toLowerCase().includes(searchQueryItem.value.toLowerCase()))
);

const recentOrders = computed(() => {
    if (!client.value || !client.value.id) return orders.value.slice(0, 5);
    return orders.value.filter(o => o.clientId === client.value.id || o.clientId === String(client.value.id));
});

const grandTotal = computed(() =>
    cartItems.value.reduce((sum, i) => sum + i.priceAjuste * i.quantity, 0) +
    cartSItems.value.reduce((sum, i) => {
      if (i.modeVente === 'produit') return sum + (i.priceAjuste || 0) * (i.quantity || 1)
      return sum + (i.priceAjuste || 0) * (i.quantity || 1) * (i.agents || 1) * (i.duree || 1)
    }, 0) +
    cartAItems.value.reduce((sum, i) => sum + i.priceAjuste * i.quantity, 0)
);

const totalAPayer = computed(() => {
    if (creditTotal.value) return 0;
    if (creditPartiel.value) return Math.max(grandTotal.value - dettePartielle.value, 0);
    return grandTotal.value;
});

const resteAPayer = computed(() => Math.max(totalAPayer.value - montantRecu.value, 0));
const remboursement = computed(() => Math.max(montantRecu.value - totalAPayer.value, 0));

const creditDisponible = computed(() => Math.max((client.value.creditLimit || 0) - (client.value.creditBalance || 0), 0));
const creditExceeded = computed(() => {
    if (!creditTotal.value && !creditPartiel.value) return false;
    if (creditTotal.value) return grandTotal.value > creditDisponible.value;
    return (dettePartielle.value || 0) > creditDisponible.value;
});

const canGenerateInvoice = computed(() =>
    client.value.nom && (cartItems.value.length > 0 || cartSItems.value.length > 0 || cartAItems.value.length > 0) && !creditExceeded.value
);

// --- METHODS ---
function selectClient(c) {
    Object.assign(client.value, c);
}

function selectClientById(id) {
    const c = clients.value.find(cl => cl.id === id);
    if (c) selectClient(c);
}

function handleSelectOrder(order) {
    const c = clients.value.find(cl => cl.id == order.clientId);
    if (c) selectClient(c);

    cartItems.value = [];
    cartSItems.value = [];
    cartAItems.value = [];

    for (const item of order.items) {
        const prod = products.value.find(p => p.id == item.id);
        if (prod) {
            cartItems.value.push({ ...prod, quantity: item.qty, priceAjuste: item.price });
            continue;
        }
        const svc = services.value.find(s => s.id == item.id);
        if (svc) {
            cartSItems.value.push({
                ...svc,
                agents: item.agents || 1,
                priceAjuste: item.price,
                quantity: item.qty || 1,
                unite: item.unite || 'FORFAIT',
                duree: item.duree || 0,
                dureeUnite: item.dureeUnite || 'SANS',
                facteurs: item.facteurs || [],
                selectedProductId: null,
                configuration: {},
            });
            continue;
        }
        const asset = heavyAssets.value.find(a => a.id == item.id);
        if (asset) {
            cartAItems.value.push({ ...asset, quantity: item.qty, priceAjuste: item.price });
        }
    }

    togglePanier.value = true;
}

function handleClientCreated(newClient) {
    // Convert newClient to match local structure
    const formatted = {
        id: newClient.id,
        nom: newClient.name,
        email: 'new@client.com',
        telephone: newClient.phone || '',
        adresse: newClient.city,
        creditLimit: 2000,
        creditBalance: 0,
    };
    clients.value.push(formatted);
    selectClient(formatted);
}

function handleProductCreated(newProd) {
    const formatted = {
        id: newProd.id,
        name: newProd.name,
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=300',
        priceInitial: newProd.price,
        priceAjuste: newProd.price,
        unite: newProd.unit,
        quantity: 1,
        sku: newProd.sku,
        category: newProd.category,
        caracteristiques: { fragile: false, etanche: false, valeur: 0, poids: 0, volume: 1, risque: 'faible' }
    };
    products.value.push(formatted);
}

function toggleCartProduct(p) {
    const idx = cartItems.value.findIndex(i => i.id === p.id);
    if (idx === -1) cartItems.value.push({ ...p });
    else cartItems.value.splice(idx, 1);
}

function removeAsset(item) {
    const idx = cartAItems.value.findIndex(i => i.id === item.id);
    if (idx !== -1) cartAItems.value.splice(idx, 1);
}

function removeItem(item, type) {
    if (type === 'product') {
        const idx = cartItems.value.findIndex(i => i.id === item.id);
        if (idx !== -1) cartItems.value.splice(idx, 1);
    } else if (type === 'service') {
        const idx = cartSItems.value.findIndex(i => i.id === item.id);
        if (idx !== -1) cartSItems.value.splice(idx, 1);
    }
}

function updateTotalProduct(p) {
    p.quantity = Math.max(1, p.quantity || 1);
}

function setCredit(type) {
    if (type === 'total') {
        creditTotal.value = true;
        creditPartiel.value = false;
        dettePartielle.value = 0;
        montantRecu.value = 0;
    } else {
        creditPartiel.value = true;
        creditTotal.value = false;
    }
}

function openAssetConfiguration(a, isEditing = false) {
    isEditingService.value = isEditing;
    if (isEditing) {
        serviceToConfigure.value = JSON.parse(JSON.stringify(a));
    } else {
        serviceToConfigure.value = {
            ...a,
            libele: a.name,
            type: a.category || 'Location',
            produitsCompatibles: [],
            modeVente: 'alouage',
            agents: 1,
            priceAjuste: a.priceAjuste || a.priceInitial,
            quantity: a.quantity || 1,
            unite: a.unite || 'MOIS',
            duree: 0,
            dureeUnite: 'SANS',
            facteurs: [],
            selectedProductId: null,
            configuration: {},
        };
    }
}

function openServiceConfiguration(s, isEditing = false) {
    isEditingService.value = isEditing;
    if (isEditing) {
        serviceToConfigure.value = JSON.parse(JSON.stringify(s));
    } else {
        serviceToConfigure.value = {
            ...s,
            produitsCompatibles: s.produitsCompatibles || [],
            modeVente: 'alouage',
            agents: 1,
            priceAjuste: s.priceInitial,
            quantity: 1,
            unite: 'FORFAIT',
            duree: 0,
            dureeUnite: 'SANS',
            facteurs: [],
            selectedProductId: null,
            configuration: {},
        };
    }
}

function addConfiguredServiceToCart(configuredService) {
    // Calculate price if product is selected
    if (configuredService.selectedProductId) {
        const calcPrice = calculerPrixService(configuredService.id, configuredService.selectedProductId);
        configuredService.priceAjuste = calcPrice;
    }
    
    if (isEditingService.value) {
        const index = cartSItems.value.findIndex(s => s.id === configuredService.id);
        if (index !== -1) cartSItems.value.splice(index, 1, configuredService);
    } else {
        cartSItems.value.push({ ...configuredService, id: `SVC-${Date.now()}` });
    }
    serviceToConfigure.value = null;
    isEditingService.value = false;
    togglePanier.value = true;
}

function generateInvoice() {
    if (canGenerateInvoice.value) {
        showInvoiceModal.value = true;
    } else {
        alert('Veuillez compléter les informations minimales.');
    }
}
</script>

<style>
.custom-scrollbar::-webkit-scrollbar {
    width: 4px;
}

.custom-scrollbar::-webkit-scrollbar-track {
    background: transparent;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
    background: rgba(0, 0, 0, 0.1);
    border-radius: 10px;
}

.dark .custom-scrollbar::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.1);
}
</style>
