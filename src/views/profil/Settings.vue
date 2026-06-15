<template>
  <AdminLayout>
    <div class="px-6 py-10 space-y-4 bg-gray-50/50 dark:bg-gray-900/50 min-h-screen transition-colors duration-300">
      <header
        class="flex flex-col md:flex-row justify-between items-center gap-4 bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl p-6 rounded-xl border border-white/40 dark:border-white/10 shadow-xl shadow-gray-200/50 dark:shadow-none">
        <div class="flex items-center gap-4">
          <div class="w-12 h-12 bg-amani-primary/10 dark:bg-amani-primary/20 rounded-xl flex items-center justify-center">
            <SettingsIcon class="w-7 h-7 text-amani-primary" />
          </div>
          <div class="space-y-1">
            <h1 class="text-3xl font-black text-gray-900 dark:text-white tracking-tight uppercase font-poppins">Paramètres</h1>
            <p class="text-gray-500 dark:text-gray-400 font-medium text-[10px] uppercase tracking-widest">Configuration de votre compte et préférences</p>
          </div>
        </div>
      </header>

      <div class="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-xl p-8 border border-white dark:border-white/10 shadow-xl shadow-gray-200/40 dark:shadow-none">
        <div class="flex items-center gap-4 mb-8">
          <Info class="w-5 h-5 text-amani-primary" />
          <p class="text-sm font-medium text-gray-600 dark:text-gray-300">Cette section permet de configurer les préférences globales de votre application.</p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div class="space-y-4">
            <h3 class="text-xs font-black uppercase text-gray-400 dark:text-gray-500 tracking-widest">Notifications</h3>
            <div class="space-y-3">
              <label class="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900/30 rounded-xl cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-900/50 transition-all">
                <span class="text-xs font-bold text-gray-700 dark:text-gray-200">Alertes par Email</span>
                <div class="w-10 h-5 bg-amani-primary rounded-full relative">
                  <div class="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                </div>
              </label>
              <label class="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900/30 rounded-xl cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-900/50 transition-all">
                <span class="text-xs font-bold text-gray-700 dark:text-gray-200">Notifications Push</span>
                <div class="w-10 h-5 bg-gray-300 dark:bg-gray-600 rounded-full relative">
                  <div class="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm"></div>
                </div>
              </label>
            </div>
          </div>
          
          <div class="space-y-4">
            <h3 class="text-xs font-black uppercase text-gray-400 dark:text-gray-500 tracking-widest">Apparence</h3>
            <div class="space-y-3">
              <div class="flex gap-4">
                <button class="flex-1 p-4 rounded-xl border-2 border-amani-primary bg-amani-primary/10 text-amani-primary text-[10px] font-black uppercase tracking-widest">Sombre</button>
                <button class="flex-1 p-4 rounded-xl border-2 border-gray-100 dark:border-white/5 bg-white dark:bg-gray-700 text-gray-400 text-[10px] font-black uppercase tracking-widest">Clair</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup>
import { Settings as SettingsIcon, Info } from 'lucide-vue-next';
import AdminLayout from '@/components/layout/AdminLayout.vue';
</script>

<style scoped>
.font-poppins {
  font-family: 'Poppins', sans-serif;
}
</style>
