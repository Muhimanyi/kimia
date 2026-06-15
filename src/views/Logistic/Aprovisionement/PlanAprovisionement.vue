<template>
  <div class="h-full flex flex-col font-inter animate-in fade-in duration-700">
    <header class="p-6 bg-slate-50/50 dark:bg-slate-950/50 backdrop-blur-md sticky top-0 z-40 border-b border-white/10">
      <div class="max-w-[1600px] mx-auto">
        <div class="flex items-center justify-between mb-6">
          <div>
            <h2 class="text-2xl font-black text-amani-primary dark:text-white tracking-tighter font-poppins uppercase">
              Approvisionnement <span class="text-amani-accent">Workflow</span>
            </h2>
            <p class="text-[9px] text-slate-400 font-black uppercase tracking-[0.4em] mt-1">Processus & Données</p>
          </div>
        </div>

        <nav class="flex flex-wrap gap-2">
          <span class="text-[8px] font-black uppercase tracking-widest text-slate-400 self-center mr-2 font-poppins">Processus</span>
          <button v-for="tab in processusTabs" :key="tab.id" @click="currentView = tab.id"
            class="flex items-center gap-2 px-5 py-3 text-[9px] font-black uppercase tracking-widest transition-all duration-300 rounded-xl whitespace-nowrap font-poppins"
            :class="currentView === tab.id
              ? 'bg-amani-primary text-white shadow-lg scale-105'
              : 'text-slate-500 hover:text-amani-primary dark:hover:text-slate-300 bg-white/50 dark:bg-slate-900/50 border border-white dark:border-slate-800'">
            <component :is="tab.icon" class="w-3.5 h-3.5" />
            {{ tab.label }}
          </button>
          <span class="text-[8px] font-black uppercase tracking-widest text-slate-400 self-center mx-2 font-poppins">Listes</span>
          <button v-for="tab in listesTabs" :key="tab.id" @click="currentView = tab.id"
            class="flex items-center gap-2 px-5 py-3 text-[9px] font-black uppercase tracking-widest transition-all duration-300 rounded-xl whitespace-nowrap font-poppins"
            :class="currentView === tab.id
              ? 'bg-amani-accent text-white shadow-lg scale-105'
              : 'text-slate-500 hover:text-amani-accent dark:hover:text-slate-300 bg-white/50 dark:bg-slate-900/50 border border-white dark:border-slate-800'">
            <component :is="tab.icon" class="w-3.5 h-3.5" />
            {{ tab.label }}
          </button>
        </nav>
      </div>
    </header>

    <main class="flex-1 overflow-y-auto p-6 custom-scrollbar">
      <div class="max-w-[1600px] mx-auto">
        <Reapprovisionnement v-if="currentView === 'reappro'" />
        <SelectionFournisseurs v-else-if="currentView === 'selection-fournisseurs'" />
        <CommandeProcess v-else-if="currentView === 'commande'" />
        <ListeFournisseurs v-else-if="currentView === 'liste-fournisseurs'" />
        <ProduitsAcheter v-else-if="currentView === 'produits'" />
        <CommandesListe v-else-if="currentView === 'commandes'" />
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { Package, Users, ShoppingCart, Building2, ClipboardList, Truck } from 'lucide-vue-next';
import Reapprovisionnement from './Plans/Reapprovisionnement.vue';
import SelectionFournisseurs from './Plans/SelectionFournisseurs.vue';
import CommandeProcess from './Plans/CommandeProcess.vue';
import ListeFournisseurs from './Plans/ListeFournisseurs.vue';
import ProduitsAcheter from './Plans/ProduitsAcheter.vue';
import CommandesListe from './Plans/CommandesListe.vue';

const currentView = ref('reappro');

const processusTabs = [
  { id: 'reappro', label: 'Réapprovisionnement', icon: Package },
  { id: 'selection-fournisseurs', label: 'Sélection Fournisseur', icon: Users },
  { id: 'commande', label: 'Commande', icon: ShoppingCart },
];

const listesTabs = [
  { id: 'liste-fournisseurs', label: 'Fournisseurs & Quotition', icon: Building2 },
  { id: 'produits', label: 'Produits à Acheter', icon: ClipboardList },
  { id: 'commandes', label: 'Commandes', icon: Truck },
];
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 6px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(63, 94, 181, 0.1); border-radius: 12px; }
</style>
