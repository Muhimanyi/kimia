<template>
  <div class="h-screen w-full font-inter bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 overflow-hidden flex transition-colors duration-500">

    <!-- Sidebar Gauche: Besoins & Progression -->
    <div v-if="!isMapExpanded"
      class="w-96 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-r border-white dark:border-slate-800 flex flex-col shadow-2xl z-20 transition-all duration-500">
      <div class="p-8 border-b border-white dark:border-slate-800 bg-amani-primary text-white relative overflow-hidden group">
        <div class="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <div class="relative z-10">
          <h2 class="text-2xl font-black font-poppins uppercase tracking-tighter leading-none">Logis<span class="text-amani-accent">Plan</span></h2>
          <p class="text-[9px] font-black uppercase tracking-[0.3em] opacity-60 mt-2">Gestionnaire de Flux</p>
        </div>
      </div>

      <div class="p-8 border-b border-white dark:border-slate-800 space-y-6">
        <div class="flex items-center gap-3">
           <div class="w-2 h-2 bg-amani-primary rounded-full animate-pulse"></div>
           <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins">1. Définir le besoin</label>
        </div>
        <div class="space-y-4">
          <div class="relative group">
            <Package class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-amani-primary opacity-50" />
            <select v-model="formCmd.produitIdx"
              class="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-[10px] font-black uppercase tracking-widest focus:ring-4 focus:ring-amani-primary/10 transition-all cursor-pointer dark:text-white">
              <option v-for="(ref, idx) in referenceCatalogue" :key="idx" :value="idx">{{ ref.nom }}</option>
            </select>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div class="relative">
               <TrendingDown class="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 text-rose-500 opacity-50" />
               <input v-model.number="formCmd.vJ" type="number" placeholder="Vente/J"
                 class="w-full pl-8 pr-3 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-[11px] font-black font-poppins outline-none focus:ring-4 focus:ring-rose-500/5 transition-all" />
            </div>
            <div class="relative">
               <ShieldCheck class="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 text-emerald-500 opacity-50" />
               <input v-model.number="formCmd.cJ" type="number" placeholder="Couv.(J)"
                 class="w-full pl-8 pr-3 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-[11px] font-black font-poppins outline-none focus:ring-4 focus:ring-emerald-500/5 transition-all" />
            </div>
          </div>
          <button @click="ajouterAuPlan"
            class="w-full bg-amani-primary text-white py-4 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-3xl shadow-amani-primary/20 hover:scale-105 active:scale-95 transition-all font-poppins flex items-center justify-center gap-3">
            <RefreshCcw class="w-4 h-4" />
            Mettre à jour le plan
          </button>
        </div>
      </div>

      <div class="flex-1 overflow-y-auto p-8 space-y-6 custom-scrollbar">
        <div class="flex items-center gap-3">
           <div class="w-2 h-2 bg-amani-accent rounded-full animate-pulse"></div>
           <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins">2. Progression Destination</label>
        </div>
        <div v-for="res in analyseCoutRevient" :key="res.id"
          class="p-6 rounded-xl bg-white/50 dark:bg-slate-900 border border-white dark:border-slate-800 shadow-xl space-y-5 group hover:scale-[1.02] transition-all">
          <div class="flex justify-between items-start">
            <div>
              <h4 class="text-xs font-black uppercase font-poppins tracking-tighter" :style="{ color: res.couleur }">{{ res.nom }}</h4>
              <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">Besoin : <span class="text-slate-800 dark:text-white">{{ res.besoinNet }} u.</span></p>
            </div>
            <div class="text-right">
              <span class="text-xs font-black font-poppins">{{ res.qtyArrived }} / {{ res.besoinNet }}</span>
              <p class="text-[8px] font-black text-slate-400 uppercase tracking-tighter">ARRIVÉ (POINT C)</p>
            </div>
          </div>

          <div class="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden shadow-inner">
            <div class="h-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(0,0,0,0.1)]"
              :style="{ width: Math.min(100, (res.qtyArrived / res.besoinNet * 100)) + '%', backgroundColor: res.couleur }"></div>
          </div>

          <div class="grid grid-cols-2 gap-4 pt-4 border-t border-slate-50 dark:border-slate-800">
            <div class="bg-amani-primary/5 p-3 rounded-xl text-center border border-amani-primary/5">
              <p class="text-[8px] font-black text-amani-primary uppercase mb-1 tracking-tighter">Coût PRU</p>
              <p class="text-sm font-black text-slate-900 dark:text-white font-poppins">{{ res.pru.toLocaleString(undefined, {minimumFractionDigits: 2}) }}$</p>
            </div>
            <div class="bg-amani-accent/5 p-3 rounded-xl text-center border border-amani-accent/5">
              <p class="text-[8px] font-black text-amani-accent uppercase mb-1 tracking-tighter">Lead Time</p>
              <p class="text-sm font-black text-slate-900 dark:text-white font-poppins">{{ res.totalDelai }}j</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Map Center -->
    <div class="relative flex-1 bg-slate-100 dark:bg-slate-950 group h-full overflow-hidden border-x border-white dark:border-slate-800"
      :style="{ width: isMapExpanded ? '100vw' : mapWidth + 'px' }">
      
      <div class="absolute top-8 right-8 z-[1000] flex flex-col gap-4">
        <button @click="toggleExpand"
          class="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl p-4 rounded-xl shadow-3xl hover:scale-110 active:scale-95 transition-all border border-white dark:border-slate-700 group/btn">
          <Maximize v-if="!isMapExpanded" class="w-6 h-6 text-amani-primary group-hover/btn:rotate-12 transition-transform" />
          <Minimize v-else class="w-6 h-6 text-amani-primary group-hover/btn:-rotate-12 transition-transform" />
        </button>
      </div>

      <div v-if="!isMapExpanded" @mousedown="startResize"
        class="absolute left-0 top-0 w-1.5 h-full cursor-col-resize bg-transparent hover:bg-amani-primary transition-colors z-[1100]">
      </div>

      <div id="map" class="w-full h-full grayscale-[0.5] dark:invert dark:hue-rotate-180"></div>

      <div v-if="noeudSource"
        class="absolute top-8 left-8 z-[1000] bg-amani-primary text-white px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest border border-white/20 shadow-3xl flex items-center gap-3 animate-in slide-in-from-left-10 duration-500">
        <MapPin class="w-4 h-4 text-amani-accent" />
        Source active : <span class="text-amani-accent">{{ noeudSource.nom }}</span>
      </div>
    </div>

    <!-- Sidebar Droite: Fournisseurs & Logistique -->
    <div v-if="!isMapExpanded"
      class="w-[450px] bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-l border-white dark:border-slate-800 flex flex-col shadow-2xl z-20 overflow-hidden transition-all duration-500">
      <div class="p-8 border-b border-white dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 flex justify-between items-center">
        <div class="flex items-center gap-3">
           <div class="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
           <h3 class="text-[10px] font-black uppercase tracking-[0.3em] font-poppins text-slate-500">3. Flux Fournisseurs & Dépôts</h3>
        </div>
      </div>

      <div class="flex-1 overflow-y-auto p-8 space-y-10 custom-scrollbar pb-20">
        <!-- Fournisseurs Orders -->
        <div v-for="f in pointsReseau.filter(p => p.type === 'F')" :key="f.id" class="space-y-4">
          <div class="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
            <span class="text-[11px] font-black uppercase tracking-widest text-amani-primary font-poppins flex items-center gap-2">
               <Building2 class="w-4 h-4" />
               {{ f.nom }}
            </span>
          </div>
          <div v-for="item in getCommandeFournisseur(f.id)" :key="item.id"
            class="flex justify-between items-center p-4 bg-slate-50/50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-700 group hover:border-amani-primary/20 transition-all">
            <div class="flex items-center gap-3">
               <div class="w-8 h-8 bg-white dark:bg-slate-900 rounded-lg flex items-center justify-center shadow-sm">
                  <PackageIcon class="w-4 h-4 text-amani-primary" />
               </div>
               <span class="text-xs font-black uppercase tracking-tighter text-slate-800 dark:text-white">{{ item.nom }}</span>
            </div>
            <div class="text-right">
              <span class="text-xs font-black font-poppins text-amani-primary">{{ item.qty.toLocaleString() }} u.</span>
              <div class="text-[9px] text-slate-400 font-black uppercase tracking-tighter mt-1">{{ (item.qty * f.prix[item.id]).toLocaleString() }}$</div>
            </div>
          </div>
        </div>

        <!-- Dépôts Capacity -->
        <div class="pt-8 border-t border-slate-100 dark:border-slate-800">
          <div class="flex items-center gap-3 mb-6">
             <Warehouse class="w-5 h-5 text-amani-accent" />
             <h4 class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins">Capacité & Inventaire Dépôts</h4>
          </div>
          <div v-for="d in pointsReseau.filter(p => p.type === 'D' || p.type === 'C')" :key="d.id" class="mb-10 space-y-4">
            <div class="flex justify-between items-end">
                <p class="text-[11px] font-black text-slate-800 dark:text-white uppercase tracking-widest font-poppins">{{ d.nom }}</p>
                <div class="flex gap-4 text-[9px] font-black uppercase tracking-tighter">
                    <span :class="occupationDépôt(d.id).poids > 90 ? 'text-rose-500' : 'text-slate-400'">
                        {{ (occupationDépôt(d.id).poidsVal / 1000).toFixed(1) }}t / {{ (d.maxPoids / 1000).toFixed(0) }}t
                    </span>
                    <span :class="occupationDépôt(d.id).volume > 90 ? 'text-rose-500' : 'text-slate-400'">
                        {{ occupationDépôt(d.id).volumeVal.toFixed(1) }}m³ / {{ d.maxVol }}m³
                    </span>
                </div>
            </div>
            
            <div class="space-y-2">
                <div class="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden shadow-inner flex">
                    <div class="h-full transition-all duration-1000 shadow-[0_0_8px_rgba(0,0,0,0.1)]" 
                        :style="{ width: occupationDépôt(d.id).poids + '%', backgroundColor: occupationColor(occupationDépôt(d.id).poids) }"></div>
                </div>
                <div class="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden shadow-inner flex">
                    <div class="h-full transition-all duration-1000 bg-emerald-500 shadow-[0_0_8px_#10b98133]" 
                        :style="{ width: occupationDépôt(d.id).volume + '%'}"></div>
                </div>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div v-for="(qty, prodId) in stocks[d.id]" :key="prodId"
                class="p-4 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl shadow-xl group hover:border-amani-accent/20 transition-all text-center">
                <span class="text-[9px] font-black text-amani-accent block uppercase tracking-[0.2em] mb-1">{{ prodId }}</span>
                <span class="text-sm font-black font-poppins text-slate-800 dark:text-white">{{ qty.toLocaleString() }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Flux Transit -->
        <div class="pt-8 border-t border-slate-100 dark:border-slate-800">
          <div class="flex items-center gap-3 mb-6">
             <Ship class="w-5 h-5 text-amani-primary" />
             <h4 class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins">4. Flux & Services en Transit</h4>
          </div>

          <div v-if="segments.length === 0"
            class="text-[10px] text-slate-300 dark:text-slate-600 text-center py-12 border-4 border-dashed border-slate-50 dark:border-slate-800 rounded-xl uppercase tracking-[0.4em] font-black">
            Aucun transit actif
          </div>

          <div v-for="(s, sIdx) in segments" :key="s.id"
            class="mb-6 bg-white/50 dark:bg-slate-800 rounded-xl p-6 border border-white dark:border-slate-700 shadow-xl group/seg transition-all">
            <div class="flex justify-between items-center mb-6">
              <div class="flex items-center gap-3">
                 <div class="w-8 h-8 bg-amani-primary/10 rounded-lg flex items-center justify-center">
                    <Truck class="w-4 h-4 text-amani-primary" />
                 </div>
                 <span class="text-[10px] font-black uppercase tracking-tighter text-slate-800 dark:text-white">
                   {{pointsReseau.find(p => p.id === s.sourceId).nom }} ➔ {{pointsReseau.find(p => p.id === s.targetId).nom}}
                 </span>
              </div>
              <div class="flex items-center gap-3">
                <span class="text-[10px] font-black text-amani-primary font-poppins">{{ s.items[0].qty }} u.</span>
                <div class="flex items-center gap-2 bg-slate-100 dark:bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700">
                  <Clock class="w-3 h-3 text-slate-400" />
                  <input v-model.number="s.delai" type="number"
                    class="w-6 bg-transparent text-[10px] font-black outline-none border-none text-slate-800 dark:text-white font-poppins">
                  <span class="text-[8px] font-black opacity-30">J</span>
                </div>
              </div>
            </div>

            <div class="space-y-2 mb-6">
              <div v-for="(c, cIdx) in s.charges" :key="cIdx"
                class="flex justify-between text-[9px] font-black p-3 rounded-xl border border-slate-50 dark:border-slate-700 bg-white/50 dark:bg-slate-900/50"
                :class="c.type === 'DIRECT' ? 'border-l-4 border-l-emerald-500' : 'border-l-4 border-l-amani-accent'">
                <span class="uppercase tracking-widest text-slate-500">{{ c.label }} <span class="opacity-30 font-black">({{ c.mode === 'UNITAIRE' ? 'U' : 'F' }})</span></span>
                <span class="font-poppins text-slate-900 dark:text-white">{{ c.mode === 'UNITAIRE' ? (c.montant * s.items[0].qty).toLocaleString() : c.montant.toLocaleString() }}$</span>
              </div>
            </div>

            <div class="space-y-3 bg-slate-50/50 dark:bg-slate-950/50 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
              <input v-model="s.newChargeLabel" placeholder="Libellé service..."
                class="w-full bg-white dark:bg-slate-900 p-3 rounded-xl text-[10px] font-black uppercase tracking-widest outline-none border-2 border-transparent focus:border-amani-primary/20 transition-all dark:text-white">
              <div class="grid grid-cols-2 gap-3">
                <div class="relative">
                  <input v-model.number="s.newChargeMontant" type="number" placeholder="Coût $"
                    class="w-full bg-white dark:bg-slate-900 p-3 rounded-xl text-[10px] font-black outline-none border-2 border-transparent focus:border-amani-primary/20 transition-all dark:text-white pr-10">
                  <span class="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-slate-400 opacity-50">$</span>
                </div>
                <select v-model="s.newChargeMode"
                  class="bg-white dark:bg-slate-900 p-3 rounded-xl text-[9px] font-black border-2 border-transparent focus:border-amani-primary/20 uppercase appearance-none cursor-pointer dark:text-white">
                  <option value="FORFAIT">FORFAIT</option>
                  <option value="UNITAIRE">UNITÉ</option>
                </select>
              </div>
              <button @click="ajouterChargeASegment(sIdx)"
                class="w-full bg-amani-primary text-white py-3 rounded-xl text-[9px] font-black uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-amani-primary/10 font-poppins">
                Ajouter Charge
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="p-10 bg-slate-950 text-white relative overflow-hidden">
        <div class="absolute inset-0 bg-gradient-to-br from-amani-primary/20 to-transparent"></div>
        <div class="relative z-10 flex flex-col gap-2">
           <p class="text-[10px] text-amani-accent font-black uppercase tracking-[0.4em]">Total Sourcing Invest</p>
           <div class="flex items-end gap-2">
             <span class="text-5xl font-black font-poppins tracking-tighter">{{ totalAchatGeneral.toLocaleString() }}</span>
             <span class="text-xl font-black text-amani-accent mb-1">$</span>
           </div>
        </div>
      </div>
    </div>

    <!-- Modal Initiation Flux -->
    <Transition name="fade">
      <div v-if="showModal"
        class="absolute inset-0 z-[2000] bg-slate-950/90 backdrop-blur-2xl flex items-center justify-center p-6">
        <div class="bg-white dark:bg-slate-900 w-full max-w-xl p-10 rounded-xl border border-white dark:border-slate-800 shadow-3xl animate-in zoom-in-95 duration-300 font-inter">
          <div class="flex justify-between items-start mb-10">
            <div class="space-y-2">
               <span class="text-[10px] font-black uppercase text-amani-primary tracking-widest font-poppins">Nouveau Transit Stratégique</span>
               <h3 class="text-4xl font-black text-slate-900 dark:text-white uppercase tracking-tighter font-poppins leading-none">Initier un <span class="text-amani-accent">Flux</span></h3>
            </div>
            <button @click="showModal = false" class="p-4 hover:bg-rose-50 rounded-xl text-slate-400 hover:text-rose-500 transition-all">
               <X class="w-8 h-8" />
            </button>
          </div>
          
          <div class="p-6 bg-slate-50 dark:bg-slate-800 rounded-xl border-2 border-dashed border-slate-100 dark:border-slate-700 mb-8 flex items-center justify-between">
             <div class="text-center flex-1">
                <p class="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Source</p>
                <p class="text-lg font-black text-amani-primary uppercase font-poppins">{{ noeudSource?.nom }}</p>
             </div>
             <ArrowRight class="w-8 h-8 text-slate-200" />
             <div class="text-center flex-1">
                <p class="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Cible</p>
                <p class="text-lg font-black text-amani-accent uppercase font-poppins">{{ noeudCible?.nom }}</p>
             </div>
          </div>

          <div class="space-y-8">
            <div class="grid grid-cols-2 gap-4">
              <div v-for="p in getProduitsDisponiblesSource()" :key="p.id" @click="modalData.produitId = p.id"
                :class="modalData.produitId === p.id ? 'border-amani-primary bg-amani-primary/5 ring-4 ring-amani-primary/5' : 'bg-slate-50 dark:bg-slate-800 border-transparent'"
                class="p-6 rounded-xl cursor-pointer flex flex-col items-center justify-center border-2 transition-all group">
                <PackageIcon :class="modalData.produitId === p.id ? 'text-amani-primary scale-125' : 'text-slate-300'" class="w-8 h-8 mb-4 transition-all" />
                <span class="text-[10px] font-black uppercase tracking-widest dark:text-white">{{ p.nom }}</span>
                <span class="text-xs font-black text-amani-primary mt-2 font-poppins">{{ p.dispo.toLocaleString() }} <span class="text-[9px] opacity-40">u.</span></span>
              </div>
            </div>

            <div v-if="modalData.produitId" class="grid grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div class="space-y-3">
                <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4 font-poppins">Quantité à transférer</label>
                <div class="relative">
                  <input v-model.number="modalData.qty" type="number"
                    class="w-full p-6 bg-slate-50 dark:bg-slate-950 border-2 border-slate-100 dark:border-slate-800 rounded-xl text-3xl font-black text-center text-amani-primary font-poppins outline-none focus:border-amani-primary transition-all shadow-inner" />
                </div>
              </div>
              <div class="space-y-3">
                <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4 font-poppins">Délai estimé (jours)</label>
                <div class="relative">
                  <input v-model.number="modalData.delai" type="number"
                    class="w-full p-6 bg-slate-50 dark:bg-slate-950 border-2 border-slate-100 dark:border-slate-800 rounded-xl text-3xl font-black text-center text-amani-accent font-poppins outline-none focus:border-amani-accent transition-all shadow-inner" />
                </div>
              </div>
            </div>
            
            <div class="flex gap-6 pt-10 border-t border-slate-50 dark:border-slate-800">
              <button @click="showModal = false"
                class="flex-1 py-5 text-slate-400 font-black uppercase text-[11px] tracking-widest hover:text-rose-500 transition-colors font-poppins">Annuler</button>
              <button @click="validerTransfert" :disabled="!isTransfertPossible"
                class="flex-[2] py-5 bg-amani-primary text-white rounded-xl font-black text-[11px] uppercase tracking-widest shadow-3xl shadow-amani-primary/40 hover:scale-105 active:scale-95 transition-all disabled:opacity-20 font-poppins flex items-center justify-center gap-4">
                <Check class="w-5 h-5" />
                Confirmer l'expédition
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>

  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed, nextTick } from 'vue';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { 
  Package as PackageIcon, 
  TrendingDown, 
  ShieldCheck, 
  RefreshCcw, 
  Maximize, 
  Minimize, 
  MapPin, 
  Building2, 
  Warehouse, 
  Ship, 
  Clock, 
  Truck, 
  X, 
  Check, 
  ArrowRight,
  Package
} from 'lucide-vue-next';

// --- CONFIG & CATALOGUE ---
const referenceCatalogue = [
  { id: 'CIM', nom: 'Ciment Portland', couleur: '#3F5EB5', poidsUnit: 50, volUnit: 0.03 },
  { id: 'FER', nom: 'Fer à Béton 12mm', couleur: '#F67043', poidsUnit: 12, volUnit: 0.005 }
];

const pointsReseau = [
  { id: 'f1', type: 'F', nom: 'Sika Goma', coords: [-1.65, 29.23], prix: { CIM: 12, FER: 50 } },
  { id: 'f2', type: 'F', nom: 'Steel Rwanda', coords: [-1.68, 29.25], prix: { CIM: 11.5, FER: 52 } },
  { id: 'd1', type: 'D', nom: 'Dépôt Transit A', coords: [-1.67, 29.22], maxPoids: 50000, maxVol: 100 },
  { id: 'd2', type: 'D', nom: 'Dépôt Transit B', coords: [-1.60, 29.07], maxPoids: 30000, maxVol: 60 },
  { id: 'c1', type: 'C', nom: 'Point C (Arrivée)', coords: [-1.66, 29.15], maxPoids: 100000, maxVol: 500 }
];

// --- STATES ---
const isMapExpanded = ref(false);
const mapWidth = ref(800);
const formCmd = reactive({ produitIdx: 0, vJ: 0, cJ: 0 });
const planGlobal = ref([]);
const segments = ref([]);
const stocks = reactive({ d1: {}, d2: {}, c1: {} });
const noeudSource = ref(null);
const noeudCible = ref(null);
const showModal = ref(false);
const showNodeChargesModal = ref(false);
const modalData = reactive({ produitId: null, qty: 0, delai: 3, currentCharges: [] });
const newNodeCharge = reactive({ label: '', montant: 0, type: 'DIRECT', mode: 'FORFAIT' });
const networkNodeCharges = reactive({});

let map;

const startResize = (e) => {
  const onMouseMove = (moveEvent) => {
    const newWidth = window.innerWidth - moveEvent.clientX - (isMapExpanded.value ? 0 : 450);
    if (newWidth > 400) mapWidth.value = newWidth;
    map.invalidateSize();
  };
  const onMouseUp = () => {
    document.removeEventListener('mousemove', onMouseMove);
    document.removeEventListener('mouseup', onMouseUp);
  };
  document.addEventListener('mousemove', onMouseMove);
  document.addEventListener('mouseup', onMouseUp);
};

const toggleExpand = () => {
  isMapExpanded.value = !isMapExpanded.value;
  nextTick(() => { map.invalidateSize(); });
};

const ajouterAuPlan = () => {
  const bNet = formCmd.vJ * formCmd.cJ;
  if (bNet <= 0) return;
  const prod = referenceCatalogue[formCmd.produitIdx];
  const existant = planGlobal.value.find(p => p.id === prod.id);
  if (existant) existant.besoinNet = bNet;
  else planGlobal.value.push({ ...prod, besoinNet: bNet });
};

const getCommandeFournisseur = (fId) => {
  const result = [];
  segments.value.filter(s => s.sourceId === fId).forEach(s => {
    s.items.forEach(item => {
      const existing = result.find(r => r.id === item.id);
      if (existing) existing.qty += item.qty;
      else result.push({ ...item });
    });
  });
  return result;
};

const getProduitsDisponiblesSource = () => {
  if (!noeudSource.value) return [];
  return planGlobal.value.map(p => {
    let dispo = 0;
    if (noeudSource.value.type === 'F') {
      const dejaCommandé = segments.value.filter(s => s.items.some(i => i.id === p.id) && pointsReseau.find(pt => pt.id === s.sourceId).type === 'F')
        .reduce((acc, s) => acc + s.items.find(i => i.id === p.id).qty, 0);
      dispo = Math.max(0, p.besoinNet - dejaCommandé);
    } else {
      dispo = stocks[noeudSource.value.id]?.[p.id] || 0;
    }
    return { ...p, dispo };
  });
};

const isTransfertPossible = computed(() => {
  if (!modalData.produitId || modalData.qty <= 0) return false;
  const sourceProd = getProduitsDisponiblesSource().find(p => p.id === modalData.produitId);
  if (modalData.qty > sourceProd.dispo) return false;
  if (noeudCible.value && (noeudCible.value.type === 'D' || noeudCible.value.id === 'c1')) {
    const target = pointsReseau.find(p => p.id === noeudCible.value.id);
    const prod = referenceCatalogue.find(p => p.id === modalData.produitId);
    const occ = occupationDépôt(target.id);
    const potentialPoids = occ.poidsVal + (modalData.qty * prod.poidsUnit);
    const potentialVol = occ.volumeVal + (modalData.qty * prod.volUnit);
    if (potentialPoids > target.maxPoids || potentialVol > target.maxVol) return false;
  }
  return true;
});

const occupationDépôt = (nodeId) => {
    const node = pointsReseau.find(p => p.id === nodeId);
    if (!node || !stocks[nodeId]) return { poids: 0, volume: 0, poidsVal: 0, volumeVal: 0 };
    let totalPoids = 0; let totalVol = 0;
    Object.entries(stocks[nodeId]).forEach(([prodId, qty]) => {
        const prod = referenceCatalogue.find(p => p.id === prodId);
        if (prod) { totalPoids += (qty * prod.poidsUnit); totalVol += (qty * prod.volUnit); }
    });
    return {
        poidsVal: totalPoids, volumeVal: totalVol,
        poids: (totalPoids / (node.maxPoids || 1)) * 100,
        volume: (totalVol / (node.maxVol || 1)) * 100
    };
};

const occupationColor = (p) => {
    if (p > 90) return '#f43f5e';
    if (p > 70) return '#F67043';
    return '#3F5EB5';
};

const totalAchatGeneral = computed(() => {
  let total = 0;
  segments.value.forEach(s => {
    const source = pointsReseau.find(p => p.id === s.sourceId);
    if (source.type === 'F') s.items.forEach(i => total += (i.qty * source.prix[i.id]));
    if (s.charges) s.charges.forEach(c => {
      const qty = s.items[0]?.qty || 0;
      total += c.mode === 'UNITAIRE' ? (c.montant * qty) : (c.montant || 0);
    });
  });
  return total;
});

const analyseCoutRevient = computed(() => {
  return planGlobal.value.map(p => {
    let totalAchat = 0;
    segments.value.forEach(s => {
      const source = pointsReseau.find(pt => pt.id === s.sourceId);
      if (source.type === 'F') {
        const item = s.items.find(i => i.id === p.id);
        if (item) totalAchat += (item.qty * (source.prix[p.id] || 0));
      }
    });
    let totalLogistique = 0;
    segments.value.forEach(s => {
      if (s.items.some(i => i.id === p.id) && s.charges) s.charges.forEach(c => totalLogistique += (c.montant || 0));
    });
    const qtyArrived = stocks['c1']?.[p.id] || 0;
    const totalInvesti = totalAchat + totalLogistique;
    const nodeTimes = {};
    pointsReseau.forEach(pt => { nodeTimes[pt.id] = pt.type === 'F' ? 0 : -1; });
    for (let i = 0; i < 5; i++) {
      segments.value.forEach(s => {
        if (s.items.some(it => it.id === p.id) && nodeTimes[s.sourceId] !== -1) {
          const arrivalTime = nodeTimes[s.sourceId] + (s.delai || 0);
          if (arrivalTime > nodeTimes[s.targetId]) nodeTimes[s.targetId] = arrivalTime;
        }
      });
    }
    const totalDelai = nodeTimes['c1'] !== -1 ? nodeTimes['c1'] : 0;
    const pru = qtyArrived > 0 ? totalInvesti / qtyArrived : 0;
    return { ...p, qtyArrived, pru, totalDelai };
  });
});

onMounted(() => {
  map = L.map('map', { zoomControl: false, attributionControl: false }).setView([-1.66, 29.18], 12);
  L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png').addTo(map);
  pointsReseau.forEach(p => {
    const color = p.type === 'F' ? '#3F5EB5' : (p.type === 'C' ? '#10B981' : '#F67043');
    const m = L.circleMarker(p.coords, { radius: 10, fillColor: color, color: '#fff', weight: 3, fillOpacity: 1 }).addTo(map);
    m.bindTooltip(p.nom, { permanent: true, direction: 'top', className: 'amani-map-tooltip' });
    m.on('click', () => {
      if (!noeudSource.value) noeudSource.value = p;
      else if (noeudSource.value.id !== p.id) { noeudCible.value = p; showModal.value = true; }
    });
  });
});

const ajouterChargeASegment = (idx) => {
  const s = segments.value[idx];
  if (!s.newChargeLabel || s.newChargeMontant <= 0) return;
  s.charges.push({ label: s.newChargeLabel, montant: s.newChargeMontant, type: s.newChargeType || 'DIRECT', mode: s.newChargeMode || 'FORFAIT' });
  s.newChargeLabel = ''; s.newChargeMontant = 0;
};

const validerTransfert = () => {
  if (noeudSource.value.type === 'D') stocks[noeudSource.value.id][modalData.produitId] -= modalData.qty;
  if (noeudCible.value.type === 'D' || noeudCible.value.type === 'C') {
    if (!stocks[noeudCible.value.id][modalData.produitId]) stocks[noeudCible.value.id][modalData.produitId] = 0;
    stocks[noeudCible.value.id][modalData.produitId] += modalData.qty;
  }
  const prod = referenceCatalogue.find(r => r.id === modalData.produitId);
  segments.value.push({
    id: Date.now(), sourceId: noeudSource.value.id, targetId: noeudCible.value.id,
    items: [{ ...prod, qty: modalData.qty }], charges: [...modalData.currentCharges], delai: modalData.delai || 0,
    newChargeLabel: '', newChargeMontant: 0, newChargeType: 'DIRECT', newChargeMode: 'FORFAIT'
  });
  const mid = [(noeudSource.value.coords[0] + noeudCible.value.coords[0]) / 2, (noeudSource.value.coords[1] + noeudCible.value.coords[1]) / 2];
  L.polyline([noeudSource.value.coords, noeudCible.value.coords], { color: prod.couleur, weight: 4, opacity: 0.8 }).addTo(map);
  const totalFraisTronçon = modalData.currentCharges.reduce((acc, c) => acc + (c.mode === 'UNITAIRE' ? (c.montant * modalData.qty) : c.montant), 0);
  L.marker(mid, {
    icon: L.divIcon({
      className: 'amani-arrow-label',
      html: `<div class="bg-amani-primary text-white px-3 py-1 rounded-xl text-[10px] font-black shadow-2xl flex items-center gap-2 border border-white/20">
                <span>➔ ${modalData.qty}</span>
                <span class="opacity-60 text-[8px] border-l pl-2 border-white/20">${modalData.delai}j</span>
             </div>`
    })
  }).addTo(map);
  showModal.value = false; noeudSource.value = null; noeudCible.value = null; modalData.qty = 0; modalData.delai = 3; modalData.currentCharges = [];
};
</script>

<style>
.amani-map-tooltip {
  background: white !important;
  border: none !important;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1) !important;
  border-radius: 8px !important;
  font-family: 'Poppins', sans-serif !important;
  font-size: 10px !important;
  font-weight: 900 !important;
  text-transform: uppercase !important;
  color: #3F5EB5 !important;
  padding: 4px 10px !important;
}

.amani-arrow-label {
  background: transparent;
  border: none;
  width: auto !important;
  height: auto !important;
}

.custom-scrollbar::-webkit-scrollbar { width: 6px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(63, 94, 181, 0.1); border-radius: 12px; }
.fade-enter-active, .fade-leave-active { transition: opacity 0.4s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
