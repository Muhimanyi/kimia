<template>
  <div class="h-full flex flex-col animate-in fade-in duration-700">
    <div class="bg-white/50 dark:bg-slate-900/50 backdrop-blur-md border-b border-white dark:border-slate-800 px-6 py-3 sticky top-0 z-40 print:hidden">
      <nav class="flex bg-slate-100/50 dark:bg-slate-800/50 p-1 rounded-xl overflow-x-auto no-scrollbar border border-white/20 max-w-[1600px] mx-auto">
        <button v-for="(info, key) in executionTabs" :key="key" @click="currentExecutionView = key" 
          :class="[
            'flex items-center gap-2 px-4 py-2.5 text-[8px] font-black uppercase tracking-widest transition-all duration-500 rounded-xl whitespace-nowrap font-poppins',
            currentExecutionView === key
              ? 'bg-white dark:bg-amani-primary text-amani-primary dark:text-white shadow-xl scale-105 border border-white/10'
              : 'text-slate-500 hover:text-amani-primary dark:hover:text-slate-300'
          ]">
          <component :is="info.icon" class="w-3.5 h-3.5" />
          {{ info.label }}
        </button>
      </nav>
    </div>
    <div class="flex-1 overflow-y-auto custom-scrollbar">
      <Dashboard v-if="currentExecutionView === 'dashboard'" />
      <PlanAprovisionement v-else-if="currentExecutionView === 'PlanAprovisionement'" />
      <Reception v-else-if="currentExecutionView === 'reception'" />
      <TransferConfirmation v-else-if="currentExecutionView === 'transfer'" />
      <Stock v-else-if="currentExecutionView === 'Stock'" />
      <Planning v-else-if="currentExecutionView === 'Planning'" />
      <Fournisseurs v-else-if="currentExecutionView === 'Fournisseurs'" />
      <Besoins v-else-if="currentExecutionView === 'Besoins'" :department="executionTabs.Besoins.deptProp" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { LayoutDashboard, FileText, PackageCheck, Truck, Warehouse, CalendarClock, Users, ShoppingCart } from 'lucide-vue-next';
import Dashboard from './Dashboard.vue';
import PlanAprovisionement from './PlanAprovisionement.vue';
import Stock from './Stock.vue';
import Planning from './Planning.vue';
import Fournisseurs from './Fournisseurs.vue';
import Besoins from '../../Besoin/Approvisionement.vue';
import Reception from './Plans/Reception.vue';
import TransferConfirmation from './Plans/TransferConfirmation.vue';

const executionTabs = {
  dashboard: { label: 'Tableau de bord', icon: LayoutDashboard },
  PlanAprovisionement: { label: 'Approvisionnement', icon: FileText },
  reception: { label: 'Réception', icon: PackageCheck },
  transfer: { label: 'Mise en Dépôt', icon: Truck },
  Stock: { label: 'Stockage', icon: Warehouse },
  Planning: { label: 'Planning', icon: CalendarClock },
  Fournisseurs: { label: 'Fournisseurs', icon: Users },
  Besoins: { label: 'Besoins', icon: ShoppingCart, deptProp: 'Logistique / Approvisionnement' }
}

const currentExecutionView = ref('dashboard')
</script>
