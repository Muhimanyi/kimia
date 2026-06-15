<template>
  <div class="p-8 space-y-10 text-slate-800 dark:text-slate-200 font-inter max-w-[1600px] mx-auto animate-in fade-in duration-700">
    
    <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
      <div class="space-y-2">
        <h1 class="text-4xl font-black text-amani-primary dark:text-white tracking-tighter font-poppins uppercase">
          Dashboard <span class="text-amani-accent">Approvisionnement</span>
        </h1>
        <p class="text-[10px] text-slate-400 font-black uppercase tracking-[0.4em] flex items-center gap-2">
           <span class="w-2 h-2 bg-amani-accent rounded-full animate-pulse shadow-[0_0_10px_#f67043]"></span>
           Analyse des flux et besoins critiques
        </p>
      </div>

      <div class="flex flex-wrap gap-4 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md p-2 rounded-xl border border-white dark:border-slate-800 shadow-xl">
        <div class="relative group">
          <select v-model="selectedPeriod" class="appearance-none pl-10 pr-10 py-3 bg-white dark:bg-slate-800 border-none rounded-xl text-[10px] font-black uppercase tracking-widest focus:ring-4 focus:ring-amani-primary/10 transition-all cursor-pointer">
            <option v-for="p in periods" :key="p.id" :value="p.id">{{ p.label }}</option>
          </select>
          <Calendar class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-amani-primary opacity-50" />
          <ChevronDown class="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 pointer-events-none" />
        </div>

        <div class="relative group">
          <select v-model="selectedProduct" class="appearance-none pl-10 pr-10 py-3 bg-white dark:bg-slate-800 border-none rounded-xl text-[10px] font-black uppercase tracking-widest focus:ring-4 focus:ring-amani-primary/10 transition-all cursor-pointer">
            <option value="">Tous les produits</option>
            <option v-for="p in produits" :key="p.reference" :value="p.reference">{{ p.nom }}</option>
          </select>
          <Package class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-amani-primary opacity-50" />
          <ChevronDown class="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 pointer-events-none" />
        </div>

        <div class="relative group">
          <select v-model="selectedFournisseur" class="appearance-none pl-10 pr-10 py-3 bg-white dark:bg-slate-800 border-none rounded-xl text-[10px] font-black uppercase tracking-widest focus:ring-4 focus:ring-amani-primary/10 transition-all cursor-pointer">
            <option value="">Tous fournisseurs</option>
            <option v-for="f in fournisseurs" :key="f.id" :value="f.nom">{{ f.nom }}</option>
          </select>
          <Users class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-amani-primary opacity-50" />
          <ChevronDown class="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 pointer-events-none" />
        </div>
      </div>
    </div>

    <!-- KPI Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      <div class="bg-amani-primary text-white p-8 rounded-xl shadow-2xl relative overflow-hidden group hover:scale-[1.02] transition-all duration-500">
        <div class="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <p class="text-[10px] uppercase font-black text-white/60 tracking-widest font-poppins">Moyenne de vente</p>
        <div class="flex items-end gap-3 mt-6">
          <span class="text-5xl font-black font-poppins">{{ formatNumber(moyenneVente) }}</span>
          <span class="text-[10px] bg-white/20 px-3 py-1.5 rounded-xl mb-2 flex items-center gap-1 font-black uppercase">/ Jour</span>
        </div>
        <Activity class="absolute -right-8 -bottom-8 opacity-10 text-9xl transform group-hover:scale-110 transition-transform duration-700" />
      </div>

      <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-8 rounded-xl shadow-2xl border border-white dark:border-slate-800 relative overflow-hidden group hover:border-amani-primary/20 transition-all duration-500">
        <div class="absolute top-0 right-0 w-32 h-32 bg-amani-primary/5 rounded-full blur-3xl -mr-16 -mt-16"></div>
        <p class="text-[10px] uppercase font-black text-amani-primary tracking-widest font-poppins">Besoin d'Approvisionnement</p>
        <div class="flex items-end gap-3 mt-6">
          <span class="text-5xl font-black text-slate-900 dark:text-white font-poppins">{{ formatNumber(besoinApprovisionnement) }}</span>
          <span class="text-[10px] text-slate-400 font-black mb-2 uppercase tracking-tighter">Unités</span>
        </div>
        <div class="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-xl mt-6 overflow-hidden">
          <div class="bg-amani-primary h-full w-2/3 transition-all duration-1000 shadow-[0_0_10px_#3F5EB5]"></div>
        </div>
      </div>

      <div class="bg-amani-accent text-white p-8 rounded-xl shadow-2xl relative overflow-hidden group hover:scale-[1.02] transition-all duration-500">
        <div class="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <p class="text-[10px] uppercase font-black text-white/60 tracking-widest font-poppins">Stock de Sécurité Total</p>
        <div class="flex items-end gap-3 mt-6">
          <span class="text-5xl font-black font-poppins">{{ formatNumber(stockSecuriteTotal) }}</span>
        </div>
        <ShieldCheck class="absolute -right-8 -bottom-8 opacity-10 text-9xl transform group-hover:rotate-12 transition-transform duration-700" />
      </div>

      <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-8 rounded-xl shadow-2xl border border-white dark:border-slate-800 relative overflow-hidden group hover:border-amani-accent/20 transition-all duration-500">
        <p class="text-[10px] uppercase font-black text-amani-accent tracking-widest font-poppins">Coût Prévisionnel</p>
        <div class="flex items-end gap-3 mt-6">
          <span class="text-4xl font-black text-slate-900 dark:text-white font-poppins">{{ formatCurrency(coutPrevisionnel) }}</span>
        </div>
        <div class="mt-6 flex items-center gap-2">
          <span class="w-2 h-2 bg-amani-accent rounded-full"></span>
          <span class="text-[9px] font-black uppercase text-slate-400">Basé sur les contrats actifs</span>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <!-- Graphique simple ventes par période -->
      <div class="lg:col-span-4 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-8 rounded-xl shadow-2xl border border-white dark:border-slate-800 relative group overflow-hidden">
        <div class="flex items-center justify-between mb-10">
          <h2 class="text-xs font-black uppercase text-amani-primary tracking-widest font-poppins flex items-center gap-3">
             <BarChart3 class="w-5 h-5 text-amani-accent" />
             Ventes par Période
          </h2>
        </div>
        <div class="flex items-end gap-4 h-56 relative z-10">
          <div v-for="s in salesByPeriodFiltered" :key="s.period" class="flex-1 flex flex-col items-center group/bar">
            <div class="relative w-full">
              <div :style="{ height: (s.qty / maxSales * 100) + '%' }" 
                class="w-full bg-amani-primary/20 dark:bg-amani-primary/10 rounded-t-xl group-hover/bar:bg-amani-primary transition-all duration-500 relative overflow-hidden border-t-2 border-amani-primary/20">
                <div class="absolute inset-0 bg-gradient-to-t from-amani-primary/20 to-transparent"></div>
              </div>
              <div class="absolute -top-10 left-1/2 -translate-x-1/2 opacity-0 group-hover/bar:opacity-100 transition-opacity bg-amani-primary text-white text-[10px] font-black px-2 py-1 rounded shadow-xl">
                {{ formatNumber(s.qty) }}
              </div>
            </div>
            <div class="text-[9px] font-black uppercase text-slate-400 mt-4 tracking-widest">{{ s.period }}</div>
          </div>
        </div>
      </div>

      <!-- Tableau des achats par période -->
      <div class="lg:col-span-8 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl shadow-2xl border border-white dark:border-slate-800 overflow-hidden group">
        <div class="p-8 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between">
          <h2 class="text-xs font-black uppercase text-amani-primary tracking-widest font-poppins flex items-center gap-3">
             <ShoppingBag class="w-5 h-5 text-amani-accent" />
             Analyse des Achats & Coûts
          </h2>
          <span class="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-xl text-[9px] font-black text-slate-400 uppercase tracking-widest">Temps Réel</span>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-slate-50/50 dark:bg-slate-800/30 font-poppins">
                <th class="py-6 px-8 text-[10px] font-black uppercase text-slate-400 tracking-widest">Période</th>
                <th class="py-6 px-8 text-[10px] font-black uppercase text-slate-400 tracking-widest">Quantité Totale</th>
                <th class="py-6 px-8 text-[10px] font-black uppercase text-slate-400 tracking-widest text-right">Coût Stratégique</th>
              </tr>
            </thead>
            <tbody class="font-black text-xs text-slate-600 dark:text-slate-300">
              <tr v-for="row in achatsByPeriod" :key="row.period" class="border-b border-slate-50 dark:border-slate-800 hover:bg-amani-primary/[0.02] transition-colors group/row">
                <td class="py-6 px-8">
                  <div class="flex items-center gap-3">
                    <div class="w-2 h-2 bg-amani-primary rounded-full group-hover/row:scale-150 transition-transform"></div>
                    {{ row.period }}
                  </div>
                </td>
                <td class="py-6 px-8">{{ formatNumber(row.totalQty) }}</td>
                <td class="py-6 px-8 text-right font-poppins text-amani-primary dark:text-white">{{ formatCurrency(row.totalCost) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Liste fournisseurs et prix par succursale -->
    <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl shadow-2xl border border-white dark:border-slate-800 overflow-hidden">
      <div class="p-8 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between">
        <h2 class="text-xs font-black uppercase text-amani-primary tracking-widest font-poppins flex items-center gap-3">
           <Truck class="w-5 h-5 text-amani-accent" />
           Matrice des Fournisseurs & Succursales
        </h2>
        <button class="text-[9px] font-black text-amani-primary uppercase tracking-widest hover:text-amani-accent transition-colors">Exporter les données</button>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-slate-50/50 dark:bg-slate-800/30 font-poppins">
              <th class="py-6 px-8 text-[10px] font-black uppercase text-slate-400 tracking-widest">Fournisseur</th>
              <th class="py-6 px-8 text-[10px] font-black uppercase text-slate-400 tracking-widest">Produit</th>
              <th class="py-6 px-8 text-[10px] font-black uppercase text-slate-400 tracking-widest">Prix Unitaire</th>
              <th class="py-6 px-8 text-[10px] font-black uppercase text-slate-400 tracking-widest">Succursale</th>
              <th class="py-6 px-8 text-[10px] font-black uppercase text-slate-400 tracking-widest text-right">Lieu Livraison</th>
            </tr>
          </thead>
          <tbody class="font-black text-xs text-slate-600 dark:text-slate-300">
            <tr v-for="s in fournisseursListFiltered" :key="s.id" class="border-b border-slate-50 dark:border-slate-800 hover:bg-amani-primary/[0.02] transition-colors">
              <td class="py-6 px-8 text-amani-primary dark:text-white uppercase font-poppins">{{ s.fournisseur }}</td>
              <td class="py-6 px-8">{{ s.produit }}</td>
              <td class="py-6 px-8 font-poppins">{{ formatCurrency(s.prix_unitaire) }}</td>
              <td class="py-6 px-8">
                <span class="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">{{ s.succursale }}</span>
              </td>
              <td class="py-6 px-8 text-right flex items-center justify-end gap-2 text-slate-400">
                <MapPin class="w-3 h-3 text-amani-accent" />
                {{ s.lieu_livraison }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- MODAL AJOUT/EDIT PLAN -->
    <Transition name="fade">
      <div v-if="modal.open" class="fixed inset-0 bg-slate-950/80 backdrop-blur-xl flex items-center justify-center p-6 z-[100]">
        <div class="bg-white dark:bg-slate-900 shadow-3xl p-10 rounded-xl w-full max-w-xl space-y-8 border border-white dark:border-slate-800 animate-in zoom-in-95 duration-300">
          <div class="space-y-2">
            <span class="text-[10px] font-black uppercase text-amani-accent tracking-widest font-poppins">Configuration Plan</span>
            <h2 class="text-4xl font-black text-amani-primary dark:text-white tracking-tighter font-poppins">
              {{ modal.editing ? 'Modifier Plan' : 'Nouveau Plan' }}
            </h2>
          </div>

          <div class="space-y-6">
            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase text-slate-400 ml-4 font-poppins">Nomination du Plan</label>
              <input v-model="modal.data.nomination" 
                class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl font-black text-sm outline-none focus:ring-8 focus:ring-amani-primary/5 focus:border-amani-primary transition-all dark:text-white" 
                placeholder="Ex: Plan Maïs 2026" />
            </div>

            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase text-slate-400 ml-4 font-poppins">Sélection du Produit</label>
              <div class="relative">
                <input v-model="modal.data.produit" 
                  class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl font-black text-sm outline-none focus:ring-8 focus:ring-amani-primary/5 focus:border-amani-primary transition-all dark:text-white" 
                  placeholder="Rechercher un produit..."
                  list="produitsLivrable" />
                <Package class="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
              </div>
              <datalist id="produitsLivrable">
                <option v-for="p in filteredProducts" :value="p.nom">{{ p.nom }}</option>
              </datalist>
            </div>
          </div>

          <div class="flex justify-end gap-6 pt-6 border-t border-slate-50 dark:border-slate-800">
            <button @click="closeModal" class="px-8 py-4 text-[11px] font-black uppercase text-slate-400 hover:text-rose-500 transition-colors font-poppins">Annuler</button>
            <button @click="savePlan" class="px-12 py-4 bg-amani-primary text-white rounded-xl font-black text-[11px] uppercase tracking-widest shadow-2xl shadow-amani-primary/20 hover:scale-105 active:scale-95 transition-all font-poppins">
              {{ modal.editing ? 'Enregistrer' : 'Confirmer' }}
            </button>
          </div>
        </div>
      </div>
    </Transition>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { 
  Calendar, 
  Package, 
  Users, 
  ChevronDown, 
  Activity, 
  BarChart3, 
  ShoppingBag, 
  Truck, 
  MapPin, 
  ShieldCheck,
  Plus
} from 'lucide-vue-next';

const periods = ref([
  { id: 'P1', label: 'Jan-Mars', days: 90 },
  { id: 'P2', label: 'Avr-Juin', days: 91 },
  { id: 'P3', label: 'Juil-Sept', days: 92 },
  { id: 'P4', label: 'Oct-Dec', days: 92 }
])

const selectedPeriod = ref(periods.value[0].id)
const selectedProduct = ref('')
const selectedFournisseur = ref('')

const produits = ref([
  { id: 1, nom: "Matière X Granulée", reference: "MAT-001", type: "Matière Première", unite_mesure: "KG", stock_securite: 1500 },
  { id: 2, nom: "Produit Fini Z", reference: "FIN-045", type: "Produit Fini", unite_mesure: "Pièce", stock_securite: 300 },
  { id: 3, nom: "Vis M8 Acier", reference: "COMP-62", type: "Composant", unite_mesure: "Pièce", stock_securite: 5000 },
])

const fournisseurs = ref([
  { id: 1, nom: 'Fournisseur A' },
  { id: 2, nom: 'Fournisseur B' },
  { id: 3, nom: 'Fournisseur C' }
])

const salesByPeriod = ref([
  { period: 'Jan-Mars', qty: 12000 },
  { period: 'Avr-Juin', qty: 15000 },
  { period: 'Juil-Sept', qty: 17000 },
  { period: 'Oct-Dec', qty: 16000 }
])

const fournisseurOffers = ref([
  { id: 1, fournisseur: 'Fournisseur A', produit: 'Matière X Granulée', prix_unitaire: 2.5, succursale: 'Succ1', lieu_livraison: 'Entrepôt Nord' },
  { id: 2, fournisseur: 'Fournisseur B', produit: 'Produit Fini Z', prix_unitaire: 12.0, succursale: 'Succ2', lieu_livraison: 'Entrepôt Sud' },
  { id: 3, fournisseur: 'Fournisseur C', produit: 'Vis M8 Acier', prix_unitaire: 0.05, succursale: 'Succ3', lieu_livraison: 'Entrepôt Centre' }
])

const orders = ref([
  { id: 1, period: 'Jan-Mars', productRef: 'MAT-001', qty: 5000, unitPrice: 2.4, succursale: 'Succ1', delivery: 'Entrepôt Nord' },
  { id: 2, period: 'Avr-Juin', productRef: 'FIN-045', qty: 2000, unitPrice: 11.5, succursale: 'Succ2', delivery: 'Entrepôt Sud' },
  { id: 3, period: 'Juil-Sept', productRef: 'COMP-62', qty: 8000, unitPrice: 0.045, succursale: 'Succ3', delivery: 'Entrepôt Centre' },
  { id: 4, period: 'Oct-Dec', productRef: 'MAT-001', qty: 4000, unitPrice: 2.6, succursale: 'Succ1', delivery: 'Entrepôt Nord' }
])

const modal = ref({ open: false, editing: false, index: null, data: { nomination: '', produit: '' } });

const salesByPeriodFiltered = computed(() => {
  const period = periods.value.find(p => p.id === selectedPeriod.value)?.label
  if (!period) return salesByPeriod.value
  return salesByPeriod.value.filter(s => s.period === period)
})

const maxSales = computed(() => {
  const arr = salesByPeriodFiltered.value.map(s => s.qty)
  return arr.length ? Math.max(...arr) : 1
})

const moyenneVente = computed(() => {
  const periodObj = periods.value.find(p => p.id === selectedPeriod.value)
  if (!periodObj) return 0
  const totalQty = salesByPeriod.value.find(s => s.period === periodObj.label)?.qty || 0
  return Math.round(totalQty / (periodObj.days || 1))
})

const stockSecuriteTotal = computed(() => produits.value.reduce((s, p) => s + (p.stock_securite || 0), 0))
const coverDays = ref(30)

const besoinApprovisionnement = computed(() => {
  const expected = moyenneVente.value * coverDays.value
  const currentStock = selectedProduct.value ? (produits.value.find(p => p.reference === selectedProduct.value)?.stock_securite || 0) : stockSecuriteTotal.value
  return Math.max(0, Math.round(expected - currentStock))
})

const coutPrevisionnel = computed(() => {
  return orders.value
    .filter(o => (!selectedProduct.value || o.productRef === selectedProduct.value) && (!selectedFournisseur.value || fournisseurOffers.value.some(f => f.fournisseur === selectedFournisseur.value && f.produit === (produits.value.find(p => p.reference === o.productRef)?.nom || ''))))
    .reduce((s, o) => s + (o.qty * o.unitPrice), 0)
})

const achatsByPeriod = computed(() => {
  const map = {}
  orders.value.forEach(o => {
    if (!map[o.period]) map[o.period] = { period: o.period, totalQty: 0, totalCost: 0 }
    map[o.period].totalQty += o.qty
    map[o.period].totalCost += o.qty * o.unitPrice
  })
  return Object.values(map)
})

const fournisseursListFiltered = computed(() => {
  return fournisseurOffers.value.filter(f => (!selectedProduct.value || f.produit === (produits.value.find(p => p.reference === selectedProduct.value)?.nom)) && (!selectedFournisseur.value || f.fournisseur === selectedFournisseur.value))
})

const filteredProducts = computed(() => produits.value)

function closeModal() { modal.value.open = false; }
function savePlan() { modal.value.open = false; }
function formatNumber(n) { return new Intl.NumberFormat().format(n) }
function formatCurrency(v) { return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(v) }
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.4s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
