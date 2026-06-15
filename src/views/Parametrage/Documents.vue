<template>
  <AdminLayout>
    <div class="p-6 bg-slate-50/50 dark:bg-gray-950/50 min-h-screen backdrop-blur-sm pb-20">
      
      <!-- Header Section -->
      <div class="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6 animate-fade-in">
        <div class="relative">
          <div class="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-amani-primary to-amani-accent rounded-full hidden md:block"></div>
          <h1 class="text-3xl font-black text-slate-800 dark:text-white uppercase tracking-tighter">Paramétrage <span class="text-amani-primary">Documents</span></h1>
          <p class="text-[11px] text-slate-500 font-black uppercase tracking-[0.2em] mt-1 ml-1 flex items-center gap-2">
            <FileTextIcon class="w-3 h-3 text-amani-primary" />
            Configuration globale des types de documents
          </p>
        </div>
      </div>

      <!-- Placeholder Content -->
      <div class="grid grid-cols-1 gap-8 animate-fade-in" style="animation-delay: 0.1s">
        <div class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl p-12 rounded-[2.5rem] border border-white/20 dark:border-gray-800 shadow-2xl flex flex-col items-center justify-center text-center">
          <div class="p-6 bg-amani-primary/10 rounded-3xl mb-6">
            <FileTextIcon class="w-12 h-12 text-amani-primary" />
          </div>
          <h2 class="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tight mb-4">Module en <span class="text-amani-primary">Développement</span></h2>
          <p class="text-slate-500 dark:text-slate-400 max-w-md font-medium">
            L'interface de configuration pour les <strong>documents</strong> est en cours d'implémentation. Elle permettra de gérer les modèles, les formats et les règles d'archivage.
          </p>
          
          <div class="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-2xl">
            <div v-for="i in 3" :key="i" class="p-6 bg-slate-50/50 dark:bg-gray-800/50 rounded-2xl border border-dashed border-slate-200 dark:border-gray-700">
              <div class="w-8 h-1 bg-slate-200 dark:bg-gray-700 rounded-full mb-4"></div>
              <div class="w-full h-2 bg-slate-100 dark:border-gray-800 rounded-full mb-2"></div>
              <div class="w-2/3 h-2 bg-slate-100 dark:border-gray-800 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

    </div>
  </AdminLayout>
</template>

<script setup>
import AdminLayout from "@/components/layout/AdminLayout.vue";
import { FileTextIcon } from "lucide-vue-next";
</script>
