<template>
  <div
    class="p-8 space-y-10 text-slate-800 dark:text-slate-200 font-inter max-w-[1600px] mx-auto animate-in fade-in duration-700">

    <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
      <div class="space-y-3">
        <h1 class="text-4xl font-black text-amani-primary dark:text-white tracking-tighter font-poppins uppercase">
          Planning <span class="text-amani-accent">Général</span>
        </h1>
        <p class="text-[10px] text-slate-400 font-black uppercase tracking-[0.4em] flex items-center gap-3">
          <Calculator class="w-5 h-5 text-amani-accent" />
          Calcul des Besoins Nets (PAG)
        </p>
      </div>

      <div
        class="flex flex-wrap gap-4 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md p-3 rounded-xl border border-white dark:border-slate-800 shadow-2xl items-center">
        <div class="flex items-center gap-4 px-6 py-2 border-r border-slate-100 dark:border-slate-800">
          <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins">Période
            Cible</label>
          <div class="relative">
            <input type="month" v-model="selectedPeriod"
              class="appearance-none bg-slate-50 dark:bg-slate-800 border-none rounded-xl px-6 py-3 text-xs font-black uppercase tracking-widest outline-none focus:ring-4 focus:ring-amani-primary/10 transition-all dark:text-white cursor-pointer" />
            <Calendar
              class="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-amani-primary opacity-30 pointer-events-none" />
          </div>
        </div>

        <button @click="generatePlan"
          class="bg-amani-primary text-white font-black px-8 py-4 rounded-xl transition shadow-3xl shadow-amani-primary/20 hover:scale-105 active:scale-95 text-[10px] uppercase tracking-widest flex items-center gap-3 font-poppins">
          <RotateCcw class="w-5 h-5" />
          Recalculer le PAG
        </button>
      </div>
    </div>

    <!-- Alert Panel -->
    <div
      class="bg-amber-50 dark:bg-amber-950/20 border-l-8 border-amber-400 p-8 rounded-xl shadow-xl flex items-center gap-8 group">
      <div
        class="w-16 h-16 bg-amber-400 text-white rounded-xl flex items-center justify-center shadow-lg transform group-hover:rotate-12 transition-transform">
        <Info class="w-8 h-8" />
      </div>
      <div>
        <h4 class="text-sm font-black text-amber-900 dark:text-amber-200 uppercase tracking-widest font-poppins mb-1">
          Méthodologie de Calcul</h4>
        <p
          class="text-[11px] text-amber-800/70 dark:text-amber-400/70 font-black uppercase tracking-tight leading-relaxed max-w-2xl">
          Le PAG calcule vos besoins nets selon la formule : <span
            class="text-amani-primary dark:text-white">(Prévisions + Stock Sécurité) - (Stock Actuel + Stock en
            Cours)</span>.
        </p>
      </div>
    </div>

    <div
      class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl shadow-3xl border border-white dark:border-slate-800 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr
              class="bg-slate-50/50 dark:bg-slate-800/50 font-poppins border-b border-slate-100 dark:border-slate-800">
              <th class="py-8 px-8 text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">Référence Article
              </th>
              <th class="py-8 px-8 text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] text-right">Stock
                Physique</th>
              <th class="py-8 px-8 text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] text-right">Stock
                Sécurité</th>
              <th class="py-8 px-8 text-[10px] font-black uppercase text-amani-primary tracking-[0.2em] text-right">
                Stock Appro.</th>
              <th class="py-8 px-8 text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] text-right">
                Prévisions (Besoins Bruts)</th>
              <th
                class="py-8 px-8 text-[10px] font-black uppercase text-amani-accent tracking-[0.3em] text-right bg-amani-accent/[0.03]">
                Quantité Nette à Commander</th>
              <th class="py-8 px-8 text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] text-right">Actions
              </th>
            </tr>
          </thead>
          <tbody class="font-black text-xs text-slate-700 dark:text-slate-300">
            <tr v-for="item in planningItems" :key="item.article_ref"
              class="border-b border-slate-50 dark:border-slate-800 hover:bg-amani-primary/[0.02] transition-all duration-300 group">

              <td class="py-6 px-8">
                <div class="flex flex-col">
                  <span class="text-amani-primary dark:text-white font-poppins tracking-tighter uppercase">{{
                    item.article_nom }}</span>
                  <span class="text-[9px] text-slate-400 tracking-widest mt-1">{{ item.article_ref }}</span>
                </div>
              </td>

              <td class="py-6 px-8 text-right font-poppins">{{ item.stock_actuel }} <span
                  class="text-[9px] opacity-40 uppercase">{{ item.unite }}</span></td>
              <td class="py-6 px-8 text-right font-poppins text-amber-500">{{ item.stock_securite }} <span
                  class="text-[9px] opacity-40 uppercase">{{ item.unite }}</span></td>

              <td class="py-6 px-8 text-right font-poppins text-amani-primary">
                <div class="flex flex-col items-end">
                  <span>{{ item.qte_commandee }} <span class="text-[9px] opacity-40 uppercase">{{ item.unite
                      }}</span></span>
                  <span class="text-[8px] opacity-50 uppercase tracking-tighter ">En cours de livraison</span>
                </div>
              </td>

              <td class="py-6 px-8 text-right">
                <div class="flex items-center justify-end gap-3 group/input">
                  <input type="number" v-model.number="item.besoin_prevu" min="0"
                    class="w-24 text-right bg-slate-50 dark:bg-slate-800 border-2 border-transparent group-hover/input:border-amani-primary/20 rounded-xl px-3 py-2 outline-none focus:border-amani-primary transition-all font-poppins"
                    @change="calculateItemNetNeed(item)" />
                  <span class="text-[9px] opacity-40 uppercase">{{ item.unite }}</span>
                </div>
              </td>

              <td class="py-6 px-8 text-right bg-amani-accent/[0.03]">
                <div :class="getNetNeedClass(item.qte_a_commander)"
                  class="text-2xl font-black font-poppins flex flex-col items-end">
                  <span>{{ item.qte_a_commander > 0 ? item.qte_a_commander : 0 }}</span>
                  <span class="text-[9px] opacity-60 uppercase">{{ item.unite }}</span>
                </div>
              </td>

              <td class="py-6 px-8 text-right">
                <button v-if="item.qte_a_commander > 0" @click="createPurchaseRequest(item)"
                  class="bg-amani-primary text-white px-6 py-3 rounded-xl hover:scale-110 active:scale-95 transition-all shadow-xl shadow-amani-primary/20 text-[9px] font-black uppercase tracking-widest flex items-center gap-2 ml-auto group/btn">
                  <ShoppingCart class="w-4 h-4 group-hover/btn:rotate-12 transition-transform" />
                  Générer DA
                </button>
                <div v-else class="flex items-center justify-end gap-2 text-emerald-500 font-poppins">
                  <span class="text-[10px] font-black uppercase tracking-widest">Couverture OK</span>
                  <CheckCircle2 class="w-5 h-5" />
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import {
  Calculator,
  RotateCcw,
  Calendar,
  Info,
  ShoppingCart,
  CheckCircle2
} from 'lucide-vue-next';

const mockProducts = [
  { article_ref: 'MAT-001', article_nom: 'Matière X Granulée', unite: 'KG', stock_actuel: 4000, stock_securite: 1500 },
  { article_ref: 'FIN-045', article_nom: 'Produit Fini Z', unite: 'Pièce', stock_actuel: 190, stock_securite: 300 },
  { article_ref: 'COMP-62', article_nom: 'Vis M8 Acier', unite: 'Pièce', stock_actuel: 6000, stock_securite: 5000 },
];

const mockOrderedQuantities = {
  'MAT-001': 5000,
  'FIN-045': 0,
  'COMP-62': 0,
};

const selectedPeriod = ref(new Date().toISOString().slice(0, 7));
const planningItems = ref([]);

function calculateNetNeed(item) {
  const qteNetNeed = (item.besoin_prevu + item.stock_securite) - item.stock_actuel - item.qte_commandee;
  return Math.max(0, qteNetNeed);
}

function calculateItemNetNeed(item) {
  item.qte_a_commander = calculateNetNeed(item);
}

function generatePlan() {
  planningItems.value = mockProducts.map(p => {
    const simulatedBesoin = p.article_ref === 'MAT-001' ? 3000 :
      p.article_ref === 'FIN-045' ? 1200 :
        500;
    const qteCommandee = mockOrderedQuantities[p.article_ref] || 0;
    const item = { ...p, besoin_prevu: simulatedBesoin, qte_commandee: qteCommandee, qte_a_commander: 0 };
    item.qte_a_commander = calculateNetNeed(item);
    return item;
  });
}

function createPurchaseRequest(item) {
  if (item.qte_a_commander <= 0) return;
  alert(`Création de la Demande d'Achat (DA) pour ${item.article_nom}`);
}

function getNetNeedClass(qte) {
  if (qte > 1000) return 'text-rose-500';
  if (qte > 0) return 'text-amani-accent';
  return 'text-emerald-500';
}

onMounted(() => {
  generatePlan();
});
</script>
