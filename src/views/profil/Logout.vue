<template>
  <div class="p-4 md:p-6 2xl:p-6">
    <div class="flex flex-col gap-6">
      <div class="rounded-xl border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
        <div class="border-b border-stroke py-4 px-6.5 dark:border-strokedark">
          <h3 class="font-medium text-black dark:text-white">
            Déconnexion
          </h3>
        </div>
        <div class="p-6.5">
          <p>Vous êtes en train de vous déconnecter...</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'

onMounted(() => {
  // Add logout logic here
})
</script>


