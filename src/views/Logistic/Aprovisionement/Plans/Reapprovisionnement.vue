<template>
  <div class="space-y-8 animate-in fade-in duration-700 pb-20">
    <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-2xl p-10 shadow-2xl border border-white dark:border-slate-800 relative overflow-hidden">
      <div class="flex items-start justify-between mb-10">
        <div>
          <span class="text-[9px] font-black uppercase text-amani-accent tracking-[0.3em] font-poppins">Processus 1</span>
          <h3 class="text-2xl font-black text-amani-primary dark:text-white uppercase tracking-tighter font-poppins mt-2">
            Plan de <span class="text-amani-accent">Réapprovisionnement</span>
          </h3>
        </div>
        <div class="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 px-4 py-2 rounded-xl">
          <span class="text-[10px] font-black text-slate-400 font-poppins">Étape</span>
          <span class="text-lg font-black text-amani-primary font-poppins">{{ etape }}</span>
          <span class="text-slate-300">/</span>
          <span class="text-sm font-black text-slate-400 font-poppins">5</span>
        </div>
      </div>

      <div class="flex gap-2 mb-10">
        <div v-for="e in 5" :key="e"
          class="h-2 flex-1 rounded-full transition-all duration-500"
          :class="e <= etape ? 'bg-amani-primary shadow-[0_0_8px_rgba(63,94,181,0.5)]' : 'bg-slate-100 dark:bg-slate-800'"></div>
      </div>

      <!-- Step 1: Sélection produit -->
      <div v-if="etape === 1" class="space-y-8">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="space-y-2">
            <label class="text-[10px] font-black uppercase text-slate-400 ml-1 font-poppins">Produit</label>
            <select v-model="form.produit"
              class="w-full p-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-sm font-black outline-none focus:border-amani-primary transition-all dark:text-white">
              <option v-for="p in mockProduits" :key="p.id" :value="p.id">{{ p.nom }}</option>
            </select>
          </div>
          <div class="space-y-2">
            <label class="text-[10px] font-black uppercase text-slate-400 ml-1 font-poppins">Quantité</label>
            <input type="number" v-model.number="form.quantite"
              class="w-full p-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-sm font-black outline-none focus:border-amani-primary transition-all dark:text-white" />
          </div>
          <div class="space-y-2">
            <label class="text-[10px] font-black uppercase text-slate-400 ml-1 font-poppins">Type de Matériel</label>
            <select v-model="form.materiel"
              class="w-full p-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-sm font-black outline-none focus:border-amani-primary transition-all dark:text-white">
              <option value="consommable">Consommable</option>
              <option value="equipement">Équipement</option>
              <option value="matiere-premiere">Matière Première</option>
            </select>
          </div>
          <div class="space-y-2">
            <label class="text-[10px] font-black uppercase text-slate-400 ml-1 font-poppins">Fourniture Associée</label>
            <input type="text" v-model="form.fourniture"
              class="w-full p-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-sm font-black outline-none focus:border-amani-primary transition-all dark:text-white"
              placeholder="EPI, emballage..."/>
          </div>
        </div>
      </div>

      <!-- Step 2: Itinéraire -->
      <div v-if="etape === 2" class="space-y-8">
        <div class="overflow-x-auto rounded-xl border border-slate-100 dark:border-slate-700">
          <table class="w-full text-left">
            <thead>
              <tr class="text-[9px] font-black uppercase tracking-widest text-slate-400 bg-slate-50 dark:bg-slate-950/50 font-poppins">
                <th class="p-4">Itinéraire</th>
                <th class="p-4">Origine</th>
                <th class="p-4">Destination</th>
                <th class="p-4">Durée</th>
                <th class="p-4 text-center">Sélection</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 dark:divide-slate-700">
              <tr v-for="itin in mockItineraires" :key="itin.id"
                class="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors cursor-pointer"
                :class="form.itineraire === itin.id ? 'bg-amani-primary/5' : ''"
                @click="form.itineraire = itin.id">
                <td class="p-4 font-black text-sm font-poppins">{{ itin.nom }}</td>
                <td class="p-4 text-[10px] font-black text-slate-500">{{ itin.origine }}</td>
                <td class="p-4 text-[10px] font-black text-slate-500">{{ itin.destination }}</td>
                <td class="p-4"><span class="px-3 py-1 bg-amani-accent/10 text-amani-accent rounded-lg text-[10px] font-black">{{ itin.duree }}j</span></td>
                <td class="p-4 text-center">
                  <div :class="form.itineraire === itin.id ? 'bg-amani-primary text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'" class="w-6 h-6 rounded-full flex items-center justify-center mx-auto text-[10px] font-black">✓</div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Step 3: Procédures -->
      <div v-if="etape === 3" class="space-y-8">
        <p class="text-xs font-black text-slate-500 uppercase tracking-widest">Sélectionner les procédures applicables</p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div v-for="proc in procedures" :key="proc.id" @click="toggleProcedure(proc.id)"
            class="p-8 rounded-2xl border-2 cursor-pointer transition-all"
            :class="form.procedures.includes(proc.id)
              ? 'bg-amani-primary/5 border-amani-primary shadow-lg'
              : 'bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700 hover:border-amani-primary/30'">
            <component :is="proc.icon" class="w-10 h-10 mb-4" :class="form.procedures.includes(proc.id) ? 'text-amani-primary' : 'text-slate-300'" />
            <h4 class="text-sm font-black uppercase font-poppins mb-1">{{ proc.label }}</h4>
            <p class="text-[9px] text-slate-400 font-black uppercase tracking-widest">{{ proc.desc }}</p>
          </div>
        </div>
      </div>

      <!-- Step 4: Besoins géographiques -->
      <div v-if="etape === 4" class="space-y-8">
        <div class="overflow-x-auto rounded-xl border border-slate-100 dark:border-slate-700">
          <table class="w-full text-left">
            <thead>
              <tr class="text-[9px] font-black uppercase tracking-widest text-slate-400 bg-slate-50 dark:bg-slate-950/50 font-poppins">
                <th class="p-4">Point Géographique</th>
                <th class="p-4">Action</th>
                <th class="p-4 text-right">Quantité</th>
                <th class="p-4 text-right">Priorité</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 dark:divide-slate-700">
              <tr v-for="(besoin, i) in form.besoinsGeographiques" :key="i">
                <td class="p-4">
                  <select v-model="besoin.point" class="w-full bg-transparent text-xs font-black outline-none dark:text-white">
                    <option v-for="p in mockPointsGeo" :key="p" :value="p">{{ p }}</option>
                  </select>
                </td>
                <td class="p-4">
                  <input v-model="besoin.action" class="w-full bg-transparent text-[10px] font-black outline-none dark:text-white uppercase tracking-wider" placeholder="Déchargement, Stockage..."/>
                </td>
                <td class="p-4"><input type="number" v-model.number="besoin.qte" class="w-24 bg-transparent text-right text-xs font-black outline-none dark:text-white"/></td>
                <td class="p-4 text-right">
                  <select v-model="besoin.priorite" class="bg-transparent text-xs font-black outline-none dark:text-white">
                    <option value="Haute">Haute</option>
                    <option value="Moyenne">Moyenne</option>
                    <option value="Basse">Basse</option>
                  </select>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <button @click="form.besoinsGeographiques.push({ point: '', action: '', qte: 0, priorite: 'Moyenne' })"
          class="w-full py-4 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:border-amani-primary/30 hover:text-amani-primary transition-all">
          + Ajouter un point géographique
        </button>
      </div>

      <!-- Step 5: Stockage -->
      <div v-if="etape === 5" class="space-y-8">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="space-y-2">
            <label class="text-[10px] font-black uppercase text-slate-400 ml-1 font-poppins">Dépôt de Stockage</label>
            <select v-model="form.stockage.depot"
              class="w-full p-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-sm font-black outline-none focus:border-amani-primary transition-all dark:text-white">
              <option v-for="d in mockDepots" :key="d" :value="d">{{ d }}</option>
            </select>
          </div>
          <div class="space-y-2">
            <label class="text-[10px] font-black uppercase text-slate-400 ml-1 font-poppins">Capacité Requise (m²)</label>
            <input type="number" v-model.number="form.stockage.capacite"
              class="w-full p-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-sm font-black outline-none focus:border-amani-primary transition-all dark:text-white" />
          </div>
          <div class="space-y-2">
            <label class="text-[10px] font-black uppercase text-slate-400 ml-1 font-poppins">Type de Stockage</label>
            <select v-model="form.stockage.type"
              class="w-full p-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-sm font-black outline-none focus:border-amani-primary transition-all dark:text-white">
              <option value="magasin">Magasin Couvert</option>
              <option value="plein-air">Plein Air</option>
              <option value="frigorifique">Frigorifique</option>
            </select>
          </div>
          <div class="space-y-2">
            <label class="text-[10px] font-black uppercase text-slate-400 ml-1 font-poppins">Durée de Stockage (jours)</label>
            <input type="number" v-model.number="form.stockage.duree"
              class="w-full p-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-sm font-black outline-none focus:border-amani-primary transition-all dark:text-white" />
          </div>
        </div>
      </div>

      <!-- Navigation buttons -->
      <div class="flex justify-between mt-12 pt-8 border-t border-slate-100 dark:border-slate-700">
        <button @click="etape > 1 ? etape-- : null"
          :disabled="etape === 1"
          class="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-amani-primary transition-all disabled:opacity-20 font-poppins">
          ← Précédent
        </button>
        <button v-if="etape < 5" @click="etape++"
          class="px-10 py-4 bg-amani-primary text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg hover:scale-105 active:scale-95 transition-all font-poppins">
          Suivant →
        </button>
        <button v-else @click="soumettreReappro"
          class="px-10 py-4 bg-emerald-500 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg hover:scale-105 active:scale-95 transition-all font-poppins flex items-center gap-3">
          <Check class="w-4 h-4" /> Valider le Plan
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { Package, Truck, Warehouse, MapPin, Check } from 'lucide-vue-next';

const etape = ref(1);

const form = reactive({
  produit: null, quantite: 0, materiel: 'consommable', fourniture: '',
  itineraire: null, procedures: [],
  besoinsGeographiques: [{ point: '', action: '', qte: 0, priorite: 'Moyenne' }],
  stockage: { depot: '', capacite: 0, type: 'magasin', duree: 0 }
});

const mockProduits = [
  { id: 'P001', nom: 'Ciment Portland 42.5' }, { id: 'P002', nom: 'Fer à Béton D12' },
  { id: 'P003', nom: 'Panneaux Solaires 450W' }, { id: 'P004', nom: 'Groupe Électrogène 250KVA' }
];

const mockItineraires = [
  { id: 'IT-01', nom: 'Route Nationale 4', origine: 'Goma', destination: 'Beni', duree: 3 },
  { id: 'IT-02', nom: 'Corridor Mombasa-Kampala', origine: 'Mombasa', destination: 'Kampala', duree: 14 },
  { id: 'IT-03', nom: 'Lac Tanganyika', origine: 'Kigoma', destination: 'Uvira', duree: 5 },
];

const procedures = [
  { id: 'reception', label: 'Réception', desc: 'Contrôle qualité & déchargement', icon: Package },
  { id: 'transfert', label: 'Transfert', desc: 'Mise en dépôt interne', icon: Truck },
  { id: 'livraison', label: 'Livraison', desc: 'Expédition vers sites', icon: Warehouse }
];

const mockPointsGeo = ['Goma Centre', 'Beni Nord', 'Bukavu Est', 'Kinshasa Ouest', 'Lubumbashi Sud'];
const mockDepots = ['Dépôt Central Goma', 'Warehouse Beni', 'Magasin Bukavu', 'Stock Kinshasa'];

function toggleProcedure(id) {
  const idx = form.procedures.indexOf(id);
  if (idx === -1) form.procedures.push(id);
  else form.procedures.splice(idx, 1);
}

function soumettreReappro() {
  alert('Plan de réapprovisionnement enregistré avec succès !');
}
</script>
