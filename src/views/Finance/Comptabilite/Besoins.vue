<template>
  <AdminLayout>
    <div class="p-6 bg-slate-50/50 dark:bg-gray-950/50 min-h-screen backdrop-blur-sm pb-20">

      <!-- Header Section -->
      <div class="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6 animate-fade-in">
        <div class="relative">
          <div
            class="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-amani-primary to-amani-accent rounded-full hidden md:block">
          </div>
          <h1 class="text-3xl font-black text-slate-800 dark:text-white uppercase tracking-tighter ">
            Besoin <span class="text-amani-primary">Interne</span>
          </h1>
          <p class="text-[11px] text-slate-500 font-black uppercase tracking-[0.2em] mt-1 ml-1 flex items-center gap-2">
            <PenToolIcon class="w-3 h-3 text-amani-primary" />
            Expression des besoins du département Comptabilité
          </p>
        </div>
      </div>

      <div class="animate-fade-in" style="animation-delay: 0.1s">
        <Demande department="Comptabilité" />
      </div>
    </div>
  </AdminLayout>
</template>

<script setup>
import AdminLayout from '@/components/layout/AdminLayout.vue';
import Demande from '../../Besoin/Demande.vue';
import { PenToolIcon } from 'lucide-vue-next';
</script>
