<template>
  <div
    class="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]"
  >
    <div class="max-w-full overflow-x-auto custom-scrollbar h-[300px]">
      <table class="min-w-full">
        <thead
          class="sticky top-0 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-800"
        >
          <tr class="border-b border-gray-200 dark:border-gray-700">
            <th class="px-5 py-3 text-left w-3/11 sm:px-6">
              <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Entreprise</p>
            </th>
            <th class="px-5 py-3 text-left w-2/11 sm:px-6">
              <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Target</p>
            </th>
            <th class="px-5 py-3 text-left w-2/11 sm:px-6">
              <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Ventes</p>
            </th>
            <th class="px-5 py-3 text-left w-2/11 sm:px-6">
              <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Pertes</p>
            </th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
          <tr
            v-for="(entreprises, index) in entreprises"
            :key="index"
            class="border-t border-gray-100 dark:border-gray-800 even:bg-neutral-200 odd:bg-neutral-100 dark:even:bg-slate-900 dark:odd:bg-slate-900/80"
          >
            <td class="px-5 py-4 sm:px-6">
              <div class="flex items-center gap-3">
                <router-link :to="entreprises.path" class="w-10 h-10 overflow-hidden rounded-full">
                  <img :src="entreprises.avatar" :alt="entreprises.nomination" />
                </router-link>
                <div>
                  <span class="block font-medium text-gray-800 text-theme-sm dark:text-white/90">
                    {{ entreprises.nomination }}
                  </span>
                  <span class="block text-gray-500 text-theme-xs dark:text-gray-400">
                    {{ entreprises.role }}
                  </span>
                </div>
              </div>
            </td>
            <td class="px-5 py-4 sm:px-6">
              <p class="text-gray-500 text-theme-sm dark:text-gray-400">
                {{ entreprises.target }}
              </p>
            </td>
            <td class="px-5 py-4 sm:px-6">
              <p class="text-gray-500 text-theme-sm dark:text-gray-400">{{ entreprises.ventes }}</p>
            </td>
            <td class="px-5 py-4 sm:px-6">
              <p class="text-gray-500 text-theme-sm dark:text-gray-400">
                {{ entreprises.pertes }}
              </p>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const isProfileInfoModal = ref(false)

const entreprises = ref([
  {
    path: '/Entreprises/32/Ventes',
    role: 'Logistic',
    avatar: '/images/user/user-17.jpg',
    nomination: 'Mulose Entrentement',
    target: '$50K',
    ventes: '$30K',
    pertes: '$1K',
  },
  {
    path: '/Entreprises/32/Ventes',
    role: 'Logistic',
    avatar: '/images/user/user-17.jpg',
    nomination: 'Mulose Entrentement',
    target: '$50K',
    ventes: '$30K',
    pertes: '$1K',
  },
  {
    path: '/Entreprises/32/Ventes',
    role: 'Logistic',
    avatar: '/images/user/user-17.jpg',
    nomination: 'Mulose Entrentement',
    target: '$50K',
    ventes: '$30K',
    pertes: '$1K',
  },
  {
    path: '/Entreprises/32/Ventes',
    role: 'Logistic',
    avatar: '/images/user/user-17.jpg',
    nomination: 'Mulose Entrentement',
    target: '$50K',
    ventes: '$30K',
    pertes: '$1K',
  },
  {
    path: '/Entreprises/32/Ventes',
    role: 'Logistic',
    avatar: '/images/user/user-17.jpg',
    nomination: 'Mulose Entrentement',
    target: '$50K',
    ventes: '$30K',
    pertes: '$1K',
  },
  {
    path: '/Entreprises/32/Ventes',
    role: 'Logistic',
    avatar: '/images/user/user-17.jpg',
    nomination: 'Mulose Entrentement',
    target: '$50K',
    ventes: '$30K',
    pertes: '$1K',
  },
])
</script>

<style scoped></style>
