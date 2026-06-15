<template>
    <AdminLayout>
        <PageBreadcrumb :pageTitle="currentPageTitle" />
        <div class="space-y-5 sm:space-y-6">
            <div class="w-full p-2 flex justify-start gap-4">
                <button v-for="nav in Navigation" :class="btnClass(nav.key)" @click="activePage = nav.key"
                    class="p-2 bg-gray-200 transition duration-300 text-gray-600 hover:bg-blue-400 hover:text-white rounded">{{
                        nav.label }}</button>
            </div>

            <Produits v-if="activePage == 'produits'" />
            <Fournisseurs v-if="activePage == 'fournisseur'"/>
            <Demandes title="Demandes d'achats" v-if="activePage == 'demandes'"/>
                
            <ComponentCard title="Commandes" v-if="activePage == 'commande'">

            </ComponentCard>

        </div>
    </AdminLayout>
</template>

<script setup>
import { ref } from 'vue'
import PageBreadcrumb from '@/components/common/PageBreadcrumb.vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import ComponentCard from '@/components/common/ComponentCard.vue'
import Produits from '@/components/logistic/Produits.vue'
import Demandes from '@/components/logistic/Demandes.vue'
import Fournisseurs from '@/components/logistic/Fournisseurs.vue'
const currentPageTitle = ref('Aprovisionement');
const activePage = ref('fournisseur');
const Navigation = [
    { key: 'produits', label: 'Produits' },
    { key: 'fournisseur', label: 'Fournisseurs' },
    { key: 'demandes', label: 'Demandes d\'achat' },
    { key: 'commande', label: 'Commandes' }
];

const btnClass = (key) =>
    activePage.value === key
        ? 'bg-indigo-600 text-white px-3 py-2 rounded hover:bg-indigo-700'
        : 'bg-gray-200 dark:bg-gray-700 px-3 py-2 rounded'


const demandesDachats = ref([
    {
        produit: 'FariBio',
        urgence: 'priorite',
        delais: '15jours',
        budgetV: [
            {
                quantite: 3000,
                prix: 10,
            }
        ],
        BudgetP: [
            {
                quantite: 1000,
                prix: 8,
            }
        ]
    },
    {
        produit: 'Farine de Manioc',
        urgence: 'Minorite',
        delais: '30 jours',
        budgetV: [
            {
                quantite: 4500,
                prix: 10,
            }
        ],
        BudgetP: [
            {
                quantite: 1000,
                prix: 8,
            }
        ]
    }
])
</script>
