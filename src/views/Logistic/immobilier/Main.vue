<template>
    <AdminLayout>
        <!-- Header with Nav + Immobilier-Produits Block -->
        <div class="mb-0">
            <ImmobilierNav 
                :menu-items="menuItems" 
                :current-view="currentView"
                :immobiliers="immobiliers"
                @navigate="currentView = $event"
                @select="handleSelect"
            />
        </div>

        <div class="py-6 px-6 max-w-[1600px] mx-auto">
            <Transition mode="out-in" enter-active-class="transition duration-400 ease-out"
                enter-from-class="transform translate-y-6 opacity-0"
                enter-to-class="transform translate-y-0 opacity-100"
                leave-active-class="transition duration-200 ease-in"
                leave-from-class="transform translate-y-0 opacity-100"
                leave-to-class="transform translate-y-4 opacity-0">
                <component :is="views[currentView]" />
            </Transition>
        </div>
    </AdminLayout>
</template>

<script setup>
import { ref, provide } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue';
import ImmobilierNav from '@/components/Logistic/ImmobilierNav.vue';
import Dashboard from './Dashboard.vue'
import Listes from './Listes.vue'
import Location from './Location.vue';
import Maintenance from './Maintenance.vue';
import Mission from './Mission.vue';
import Affectation from './Affectation.vue';
import Devis from './Devis.vue';
import Fiche from './Fiche.vue';
import Besoin from '../../Besoin/Immobilier.vue';

const currentView = ref('dashboard')

// Shared immobiliers data for the component
const immobiliers = ref([
    { id: 1, nom: 'Entrepôt Ngaliema Base', categorie: 'Stockage', type: 'louable', immatriculation: 'STK-001-KNS', acquisition: '150,000 $', actuelle: '185,250 $', capacite: 520, unite: 'm3', lat: -4.32, lng: 15.31 },
    { id: 2, nom: 'Flotte Logistique ACTROS', categorie: 'Transport', type: 'interne', immatriculation: 'TRS-45-B', acquisition: '45,000 $', actuelle: '32,400 $', capacite: 40, unite: 'Tonnes', lat: -4.35, lng: 15.35 },
    { id: 3, nom: 'Bureau Centre Ville', categorie: 'Bureau', type: 'louable', immatriculation: 'BUR-002-KNS', acquisition: '80,000 $', actuelle: '95,000 $', capacite: 150, unite: 'm2', lat: -4.30, lng: 15.30 }
])

// Provide immobiliers to child components
provide('immobiliers', immobiliers)

const menuItems = {
    dashboard: { label: 'Tableau de Bord', icon: '📊' },
    Liste: { label: 'Inventaire', icon: '📦' },
    Location: { label: 'Bail & Contrats', icon: '🔑' },
    Maintenance: { label: 'Maintenance', icon: '🛠️' },
    Mission: { label: 'Missions', icon: '🚩' },
    Affectation: { label: 'Affectations', icon: '👤' },
    Devis: { label: 'Devis Actifs', icon: '📄' },
    Fiche: { label: 'Fiche Stock', icon: '📋' },
    Besoin: { label: 'Besoins', icon: '🛒' }
}

const views = {
    dashboard: Dashboard,
    Liste: Listes,
    Location: Location,
    Maintenance: Maintenance,
    Mission: Mission,
    Affectation: Affectation,
    Devis: Devis,
    Fiche: Fiche,
    Besoin: Besoin
}

const handleSelect = (item) => {
    console.log('Selected:', item)
    // Could navigate to detail view or open modal
}
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
    display: none;
}

.no-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
}
</style>