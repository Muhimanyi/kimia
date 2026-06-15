<template>
  <div class="space-y-12 animate-fade-in">
    <!-- Cost Logic Header / Summary Dashboard -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div
        class="p-6 bg-white dark:bg-amani-dark-surface rounded-xl border border-slate-100 dark:border-amani-dark-border shadow-xl shadow-amani-primary/5 flex items-center gap-6 group">
        <div
          class="w-14 h-14 bg-amani-primary text-white rounded-xl flex items-center justify-center shadow-lg shadow-amani-primary/20 group-hover:scale-110 transition-transform">
          <DollarSign class="w-7 h-7" />
        </div>
        <div>
          <p class="text-[9px] font-black uppercase tracking-widest text-slate-400  mb-1">Charge Directe Totale</p>
          <h4 class="text-xl font-black text-amani-primary dark:text-white  tracking-tighter">{{
            formatCurrency(totalCosts) }}</h4>
        </div>
      </div>

      <div
        class="p-6 bg-white dark:bg-amani-dark-surface rounded-xl border border-slate-100 dark:border-amani-dark-border shadow-xl shadow-amani-primary/5 flex items-center gap-6 border-l-4 border-l-amani-accent">
        <div
          class="w-14 h-14 bg-amani-accent text-white rounded-xl flex items-center justify-center shadow-lg shadow-amani-accent/20">
          <Percent class="w-7 h-7" />
        </div>
        <div>
          <p class="text-[9px] font-black uppercase tracking-widest text-slate-400  mb-1">Marge Prévisionnelle</p>
          <h4 class="text-xl font-black text-amani-accent  tracking-tighter">-- %</h4>
        </div>
      </div>

      <div
        class="p-6 bg-amani-primary text-white rounded-xl shadow-2xl shadow-amani-primary/20 flex items-center gap-6 relative overflow-hidden group">
        <div class="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
        <div class="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-md">
          <Calculator class="w-7 h-7" />
        </div>
        <div class="z-10">
          <p class="text-[9px] font-black uppercase tracking-widest opacity-60  mb-1">Breakeven Units</p>
          <h4 class="text-xl font-black  tracking-tighter">TBD</h4>
        </div>
      </div>
    </div>

    <!-- Interactive Cost Table -->
    <div
      class="bg-white dark:bg-amani-dark-surface rounded-xl border border-slate-100 dark:border-amani-dark-border shadow-2xl overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full border-collapse border-separate border-spacing-0">
          <thead>
            <tr class="bg-slate-50 dark:bg-amani-dark-bg/50">
              <th
                class="px-10 py-6 text-left text-[10px] font-black uppercase tracking-widest  text-slate-400 border-b border-white">
                Désignation du Poste</th>
              <th
                class="px-8 py-6 text-center text-[10px] font-black uppercase tracking-widest  text-amani-primary border-b border-white">
                Quantité</th>
              <th
                class="px-8 py-6 text-center text-[10px] font-black uppercase tracking-widest  text-amani-primary border-b border-white">
                PU ($)</th>
              <th
                class="px-10 py-6 text-right text-[10px] font-black uppercase tracking-widest  text-amani-accent border-b border-white bg-amani-accent/5">
                Total Ligne</th>
              <th
                class="px-8 py-6 text-center text-[10px] font-black uppercase tracking-widest  text-slate-400 border-b border-white">
                Ref.</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-50 dark:divide-amani-dark-border">
            <tr v-for="(c, ci) in section.data.costs" :key="ci"
              class="group/row hover:bg-slate-50/50 transition-colors">
              <td class="px-10 py-6">
                <div class="flex items-center gap-4">
                  <div
                    class="w-1.5 h-10 bg-amani-primary/20 rounded-full group-hover/row:bg-amani-primary transition-colors">
                  </div>
                  <input v-model="c.label" placeholder="Libellé du coût..."
                    class="w-full h-12 bg-transparent text-xs font-black uppercase  text-amani-primary dark:text-white outline-none focus:ring-4 focus:ring-amani-primary/5 rounded-xl px-4" />
                </div>
              </td>
              <td class="px-8 py-6 text-center">
                <input v-model.number="c.qty" type="number"
                  class="w-24 h-11 bg-slate-50 dark:bg-amani-dark-bg border border-slate-100 rounded-xl text-center text-xs font-black  outline-none focus:ring-4 focus:ring-amani-accent/10 focus:border-amani-accent" />
              </td>
              <td class="px-8 py-6 text-center">
                <input v-model.number="c.pu" type="number"
                  class="w-32 h-11 bg-slate-50 dark:bg-amani-dark-bg border border-slate-100 rounded-xl text-center text-xs font-black  outline-none focus:ring-4 focus:ring-amani-accent/10 focus:border-amani-accent" />
              </td>
              <td class="px-10 py-6 text-right bg-amani-accent/[0.02]">
                <span class="text-sm font-black text-amani-accent  tracking-tight">{{ formatCurrency(c.qty * c.pu)
                  }}</span>
              </td>
              <td class="px-8 py-6 text-center">
                <button @click="section.data.costs.splice(ci, 1)"
                  class="p-3 text-slate-100 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all opacity-0 group-hover/row:opacity-100">
                  <Trash2 class="w-5 h-5" />
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Footer Trigger -->
      <div class="p-6 bg-slate-50/30 border-t border-slate-100">
        <button @click="section.data.costs.push({ label: '', qty: 0, pu: 0 })"
          class="w-full h-14 border-2 border-dashed border-slate-200 rounded-xl text-[10px] font-black uppercase  text-slate-400 hover:border-amani-primary hover:text-amani-primary hover:bg-white transition-all flex items-center justify-center gap-3 group">
          <Plus class="w-5 h-5 group-hover:rotate-90 transition-transform" /> Injecter un Poste de Coût Additionnel
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { Trash2, Plus, Calculator, DollarSign, Percent } from 'lucide-vue-next'

const props = defineProps({
  section: {
    type: Object,
    required: true
  }
})

const totalCosts = computed(() => {
  return (props.section.data.costs || []).reduce((a, b) => a + (Number(b.qty) || 0) * (Number(b.pu) || 0), 0)
})

const formatCurrency = (val) => {
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val)
}
</script>

<style scoped>
.animate-fade-in {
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
