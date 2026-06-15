<template>
  <AdminLayout shadow-2xl>
    <div class="p-6 bg-slate-50 dark:bg-slate-950 min-h-screen font-sans  font-bold">
      <!-- Header -->
      <div class="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 class="text-4xl font-black uppercase tracking-tighter  text-slate-900 dark:text-white">
            Management <span class="text-blue-600">Partenaires</span>
          </h1>
          <p class="text-slate-500 dark:text-slate-400 mt-2 text-[10px] uppercase tracking-[0.2em] font-black ">
            Écosystème Relationnel & Gestion des Tiers
          </p>
        </div>
        <div class="flex gap-4">
          <div
            class="px-6 py-3 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 flex items-center gap-3">
            <Users class="w-5 h-5 text-blue-600" />
            <div>
              <p class="text-[8px] text-slate-400 uppercase font-black">Actifs</p>
              <p class="text-sm font-black ">1,204</p>
            </div>
          </div>
          <div
            class="px-6 py-3 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 flex items-center gap-3">
            <Handshake class="w-5 h-5 text-emerald-600" />
            <div>
              <p class="text-[8px] text-slate-400 uppercase font-black">Contrats</p>
              <p class="text-sm font-black ">42</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Hub Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 h-[calc(100vh-250px)]">
        <!-- Client Hub Card -->
        <router-link to="/Marketing/Client"
          class="group relative bg-white dark:bg-slate-900 rounded-xl p-6 shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden flex flex-col justify-between transition-all hover:scale-[1.02] hover:shadow-blue-500/10">
          <div
            class="absolute -top-6 -right-24 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl group-hover:bg-blue-600/20 transition-colors">
          </div>

          <div class="relative z-10">
            <div
              class="w-20 h-20 bg-blue-600 text-white rounded-xl flex items-center justify-center shadow-xl shadow-blue-500/30 group-hover:rotate-6 transition-transform">
              <Users class="w-10 h-10" />
            </div>
            <h2 class="text-5xl font-black  uppercase tracking-tighter mt-8 leading-none">
              Portail <br />
              <span class="text-blue-600">Clients</span>
            </h2>
            <p class="text-slate-400 mt-6 text-sm  font-medium leading-relaxed max-w-xs uppercase">
              Gestion de la relation client, suivi des commandes, facturation et CRM intégré.
            </p>
          </div>

          <div class="relative z-10 flex items-center gap-4 mt-8">
            <span
              class="text-[10px] uppercase font-black  tracking-widest text-slate-900 dark:text-white underline decoration-blue-500 underline-offset-8">
              Accéder au module
            </span>
            <ArrowRight class="w-5 h-5 text-blue-600 translate-x-0 group-hover:translate-x-2 transition-transform" />
          </div>
        </router-link>

        <!-- Subcontracting Hub Card -->
        <router-link to="/Marketing/Subcontracting"
          class="group relative bg-slate-900 rounded-xl p-6 shadow-2xl border border-white/5 overflow-hidden flex flex-col justify-between transition-all hover:scale-[1.02] hover:shadow-emerald-500/10">
          <div
            class="absolute -top-6 -right-24 w-64 h-64 bg-emerald-600/10 rounded-full blur-3xl group-hover:bg-emerald-600/20 transition-colors">
          </div>

          <div class="relative z-10">
            <div
              class="w-20 h-20 bg-gradient-to-br from-emerald-400 to-emerald-600 text-white rounded-xl flex items-center justify-center shadow-xl shadow-emerald-500/30 group-hover:-rotate-6 transition-transform">
              <Handshake class="w-10 h-10" />
            </div>
            <h2 class="text-5xl font-black  uppercase tracking-tighter mt-8 leading-none text-white">
              Sous <br />
              <span class="text-emerald-500">Traitance</span>
            </h2>
            <p class="text-slate-400 mt-6 text-sm  font-medium leading-relaxed max-w-xs uppercase">
              Pilotage des prestataires externes, gestion des contrats et services mutualisés.
            </p>
          </div>

          <div class="relative z-10 flex items-center gap-4 mt-8">
            <span
              class="text-[10px] uppercase font-black  tracking-widest text-white underline decoration-emerald-500 underline-offset-8">
              Accéder au module
            </span>
            <ArrowRight class="w-5 h-5 text-emerald-500 translate-x-0 group-hover:translate-x-2 transition-transform" />
          </div>
        </router-link>
      </div>

      <!-- Quick Actions / Footer -->
      <div class="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div
          class="bg-white dark:bg-slate-900/50 p-6 rounded-xl border border-slate-100 dark:border-white/5 flex items-center gap-4 group cursor-pointer hover:bg-slate-100 transition-colors">
          <div class="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-blue-600">
            <PlusCircle class="w-5 h-5" />
          </div>
          <span class="text-[9px] uppercase font-black ">Nouveau Client</span>
        </div>
        <div
          class="bg-white dark:bg-slate-900/50 p-6 rounded-xl border border-slate-100 dark:border-white/5 flex items-center gap-4 group cursor-pointer hover:bg-slate-100 transition-colors">
          <div class="p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl text-emerald-600">
            <PlusCircle class="w-5 h-5" />
          </div>
          <span class="text-[9px] uppercase font-black ">Nouveau Partenaire</span>
        </div>
        <div
          class="bg-white dark:bg-slate-900/50 p-6 rounded-xl border border-slate-100 dark:border-white/5 flex items-center gap-4 group cursor-pointer hover:bg-slate-100 transition-colors">
          <div class="p-3 bg-slate-100 dark:bg-slate-800 rounded-xl text-slate-600">
            <FileText class="w-5 h-5" />
          </div>
          <span class="text-[9px] uppercase font-black ">Rapports d'activité</span>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup>
import AdminLayout from '@/components/layout/AdminLayout.vue';
import { Users, Handshake, ArrowRight, PlusCircle, FileText } from 'lucide-vue-next';
</script>

<style scoped>
.animate-in {
  animation: fadeIn 0.5s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
