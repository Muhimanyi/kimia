<template>
  <admin-layout>
    <div
      class="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] lg:p-6"
    >
      <div class="flex gap-2 items-center w-full">
        <router-link to="/Entreprises/32/Produits" class="bg-blue-500 hover:bg-blue-600 transition duration-300 ease-in p-1 rounded-xl text-white">Retour </router-link>
        <PageBreadcrumb :pageTitle="currentPageTitle" class="w-full items-center " />
      </div>
      <personal-info-card />
    </div>
  </admin-layout>
</template>

<script setup>
import AdminLayout from '../components/layout/AdminLayout.vue'
import { ref } from 'vue'
import PageBreadcrumb from '@/components/common/PageBreadcrumb.vue'
import PersonalInfoCard from '../components/profile/ProduitsInfoCard.vue'
const currentPageTitle = ref('Entreprise: Mulose . Produits')
</script>

