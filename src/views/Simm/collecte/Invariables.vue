<template>
  <div class="p-6 lg:p-6 bg-[#f8fafc] dark:bg-amani-dark-bg min-h-screen space-y-6 transition-colors duration-500">
    <div
      class="flex flex-col md:flex-row justify-between items-center gap-6 bg-white dark:bg-amani-dark-surface p-6 rounded-xl border border-slate-100 dark:border-amani-dark-border shadow-xl shadow-amani-primary/5">
      <div class="flex items-center gap-6">
        <div
          class="w-16 h-16 bg-amani-primary text-white rounded-xl flex items-center justify-center shadow-2xl shadow-amani-primary/20">
          <History class="w-8 h-8" />
        </div>
        <div>
          <h1 class="text-2xl font-black uppercase tracking-tighter text-amani-primary dark:text-white leading-none">
            Invariables</h1>
          <p class="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] mt-2">{{ entityName }}</p>
        </div>
      </div>
      <div
        class="flex bg-slate-100 dark:bg-amani-dark-bg p-1.5 rounded-xl border border-slate-200 dark:border-amani-dark-border">
        <button @click="currentPage = 'Marche'"
          :class="currentPage === 'Marche' ? 'bg-white dark:bg-amani-dark-surface text-amani-primary shadow-sm' : 'text-slate-400 hover:text-slate-600'"
          class="px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2">
          <Globe class="w-4 h-4" /> Analyse Marché
        </button>
        <button @click="currentPage = 'Produit'"
          :class="currentPage === 'Produit' ? 'bg-white dark:bg-amani-dark-surface text-amani-primary shadow-sm' : 'text-slate-400 hover:text-slate-600'"
          class="px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2">
          <PackageSearch class="w-4 h-4" /> Analyse Produit
        </button>
      </div>
    </div>
    <transition name="fade-scale" mode="out-in">
      <div :key="currentPage"
        class="bg-white/50 dark:bg-amani-dark-surface/30 rounded-xl border border-white dark:border-amani-dark-border shadow-2xl overflow-hidden p-2">
        <Marche v-if="currentPage === 'Marche'" :entity-id="entityId" :entity-name="entityName" class="rounded-xl" />
        <Produits v-else :entity-id="entityId" :entity-name="entityName" class="rounded-xl" />
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { History, Globe, PackageSearch } from 'lucide-vue-next'
import Marche from './invariables/Marche.vue'
import Produits from './invariables/Produits.vue'

defineOptions({ name: 'CollecteInvariables' })

defineProps<{
  entityId: string
  entityName: string
}>()

const currentPage = ref('Marche')
</script>

<style scoped>
.fade-scale-enter-active,
.fade-scale-leave-active {
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.fade-scale-enter-from,
.fade-scale-leave-to {
  opacity: 0;
  transform: scale(0.98);
}
</style>
