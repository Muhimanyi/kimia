<template>
  <div class="p-8 space-y-10 text-slate-800 dark:text-slate-200 font-inter max-w-[1600px] mx-auto animate-in fade-in duration-700">
    
    <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
      <div class="space-y-3">
        <h1 class="text-4xl font-black text-amani-primary dark:text-white tracking-tighter font-poppins uppercase">
          Base <span class="text-amani-accent">Fournisseurs</span>
        </h1>
        <p class="text-[10px] text-slate-400 font-black uppercase tracking-[0.4em] flex items-center gap-3">
           <Users class="w-5 h-5 text-amani-accent" />
           Annuaire des Partenaires Stratégiques
        </p>
      </div>

      <div class="flex flex-wrap gap-4 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md p-3 rounded-xl border border-white dark:border-slate-800 shadow-2xl items-center">
        <div class="relative group min-w-[300px]">
          <Search class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-amani-primary opacity-30 group-focus-within:opacity-100 transition-opacity" />
          <input v-model="searchVendor" type="text" placeholder="Nom, Pays, Ville..."
            class="w-full pl-12 pr-6 py-4 bg-white dark:bg-slate-800 border-none rounded-xl text-xs font-black uppercase tracking-widest outline-none focus:ring-4 focus:ring-amani-primary/10 transition-all dark:text-white placeholder:opacity-20" />
        </div>
        
        <button @click="openVendorModal(null)"
          class="bg-amani-primary text-white font-black px-8 py-4 rounded-xl transition shadow-3xl shadow-amani-primary/20 hover:scale-105 active:scale-95 text-[10px] uppercase tracking-widest flex items-center gap-3 font-poppins">
          <Plus class="w-5 h-5" />
          Nouveau Fournisseur
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <div v-for="vendor in filteredVendors" :key="vendor.id"
        class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-8 rounded-xl shadow-2xl border border-white dark:border-slate-800 relative group hover:scale-[1.02] hover:border-amani-primary/20 transition-all duration-500 overflow-hidden">
        
        <div class="absolute top-0 right-0 w-24 h-24 bg-amani-primary/[0.03] rounded-full blur-2xl -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-1000"></div>
        
        <div class="flex justify-between items-start mb-8 relative z-10">
          <div class="w-16 h-16 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center shadow-inner border border-slate-100 dark:border-slate-700">
            <Building2 class="w-8 h-8 text-amani-primary" />
          </div>
          <div class="flex flex-col items-end">
            <span class="text-[9px] font-black px-3 py-1 bg-amani-accent/10 text-amani-accent rounded-xl uppercase tracking-widest border border-amani-accent/10">Partner</span>
            <span class="text-[8px] font-black text-slate-400 mt-2 uppercase tracking-widest">{{ vendor.city }}, {{ vendor.country }}</span>
          </div>
        </div>

        <div class="space-y-1 relative z-10">
          <h3 class="text-xl font-black text-amani-primary dark:text-white uppercase tracking-tighter font-poppins leading-none">{{ vendor.name }}</h3>
          <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Délai : <span class="text-amani-accent">{{ vendor.average_lead_time }} jours</span></p>
        </div>

        <div class="mt-8 pt-8 border-t border-slate-50 dark:border-slate-800 flex flex-col gap-4 relative z-10">
          <div class="flex items-center gap-3 group/info">
            <Mail class="w-4 h-4 text-slate-300 group-hover/info:text-amani-primary transition-colors" />
            <span class="text-[11px] font-black text-slate-500 dark:text-slate-400 truncate">{{ vendor.contact_email }}</span>
          </div>
          <div class="flex items-center gap-3 group/info">
            <Phone class="w-4 h-4 text-slate-300 group-hover/info:text-amani-primary transition-colors" />
            <span class="text-[11px] font-black text-slate-500 dark:text-slate-400">{{ vendor.phone }}</span>
          </div>
        </div>

        <div class="mt-10 flex items-center justify-between relative z-10">
          <div class="flex -space-x-3 overflow-hidden">
             <div v-for="i in 3" :key="i" class="inline-block h-8 w-8 rounded-full ring-4 ring-white dark:ring-slate-900 bg-slate-100 dark:bg-slate-800 flex items-center justify-center border border-slate-200 dark:border-slate-700">
                <Package class="w-3 h-3 text-amani-primary" />
             </div>
             <div class="inline-block h-8 w-8 rounded-full ring-4 ring-white dark:ring-slate-900 bg-amani-primary text-white text-[8px] font-black flex items-center justify-center">
                +{{ vendor.services.length }}
             </div>
          </div>
          <button @click="openVendorModal(vendor)"
            class="text-[10px] font-black uppercase tracking-widest text-amani-primary hover:text-amani-accent transition-all flex items-center gap-2 group/btn font-poppins">
            Détails Fiche
            <ArrowRight class="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>

    <div v-if="filteredVendors.length === 0" class="py-40 text-center">
      <div class="flex flex-col items-center gap-6 opacity-20">
        <Users2 class="w-32 h-32" />
        <p class="text-xl font-black uppercase tracking-[0.5em]">Aucun partenaire répertorié</p>
      </div>
    </div>

    <!-- Modal Fournisseur -->
    <Transition name="fade">
      <div v-if="showVendorModal" class="fixed inset-0 bg-slate-950/90 backdrop-blur-2xl z-[100] flex items-center justify-center p-6">
        <div class="relative w-full max-w-5xl bg-white dark:bg-slate-900 rounded-xl shadow-3xl overflow-hidden animate-in zoom-in-95 duration-300 font-inter border border-white dark:border-slate-800">
          
          <header class="p-10 bg-slate-50/50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center relative">
            <div class="absolute inset-0 bg-gradient-to-r from-amani-primary/5 to-transparent pointer-events-none"></div>
            <div class="relative z-10">
              <span class="text-[10px] font-black uppercase text-amani-accent tracking-widest font-poppins">Fiche Technique Partenaire</span>
              <h3 class="text-4xl font-black text-amani-primary dark:text-white tracking-tighter font-poppins uppercase mt-2">
                {{ isEditing ? 'Modifier' : 'Nouveau' }} <span class="text-amani-accent">Fournisseur</span>
              </h3>
            </div>
            <button @click="closeVendorModal" class="p-4 hover:bg-rose-50 text-slate-400 hover:text-rose-500 rounded-xl transition-all relative z-10">
              <X class="w-8 h-8" />
            </button>
          </header>
          
          <div class="p-10 max-h-[70vh] overflow-y-auto custom-scrollbar">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div class="space-y-8">
                <h4 class="text-xs font-black text-amani-primary uppercase tracking-[0.3em] font-poppins flex items-center gap-3">
                   <Info class="w-5 h-5 text-amani-accent" />
                   Identité Corporative
                </h4>
                <div class="space-y-6">
                  <div class="space-y-2">
                    <label class="text-[10px] font-black uppercase text-slate-400 ml-4 font-poppins">Nom de l'Entreprise</label>
                    <input type="text" v-model="vendorForm.name" required
                      class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl font-black text-sm outline-none focus:border-amani-primary transition-all dark:text-white" />
                  </div>
                  <div class="space-y-2">
                    <label class="text-[10px] font-black uppercase text-slate-400 ml-4 font-poppins">Adresse Complète</label>
                    <input type="text" v-model="vendorForm.address"
                      class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl font-black text-sm outline-none focus:border-amani-primary transition-all dark:text-white" />
                  </div>
                  <div class="grid grid-cols-2 gap-6">
                    <div class="space-y-2">
                      <label class="text-[10px] font-black uppercase text-slate-400 ml-4 font-poppins">Ville</label>
                      <input type="text" v-model="vendorForm.city"
                        class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl font-black text-sm outline-none focus:border-amani-primary transition-all dark:text-white" />
                    </div>
                    <div class="space-y-2">
                      <label class="text-[10px] font-black uppercase text-slate-400 ml-4 font-poppins">Pays</label>
                      <input type="text" v-model="vendorForm.country"
                        class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl font-black text-sm outline-none focus:border-amani-primary transition-all dark:text-white" />
                    </div>
                  </div>
                  <div class="space-y-2">
                    <label class="text-[10px] font-black uppercase text-slate-400 ml-4 font-poppins">Téléphone Professionnel</label>
                    <input type="tel" v-model="vendorForm.phone"
                      class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl font-black text-sm outline-none focus:border-amani-primary transition-all dark:text-white" />
                  </div>
                </div>
              </div>

              <div class="space-y-8">
                <h4 class="text-xs font-black text-amani-primary uppercase tracking-[0.3em] font-poppins flex items-center gap-3">
                   <Activity class="w-5 h-5 text-amani-accent" />
                   Contact & Performance
                </h4>
                <div class="space-y-6">
                  <div class="space-y-2">
                    <label class="text-[10px] font-black uppercase text-slate-400 ml-4 font-poppins">Nom du Responsable</label>
                    <input type="text" v-model="vendorForm.contact_name"
                      class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl font-black text-sm outline-none focus:border-amani-primary transition-all dark:text-white" />
                  </div>
                  <div class="space-y-2">
                    <label class="text-[10px] font-black uppercase text-slate-400 ml-4 font-poppins">Email de Contact</label>
                    <input type="email" v-model="vendorForm.contact_email"
                      class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl font-black text-sm outline-none focus:border-amani-primary transition-all dark:text-white" />
                  </div>
                  <div class="grid grid-cols-2 gap-6">
                    <div class="space-y-2">
                      <label class="text-[10px] font-black uppercase text-slate-400 ml-4 font-poppins">Délai Moyen (Jours)</label>
                      <input type="number" v-model.number="vendorForm.average_lead_time"
                        class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl font-black text-sm outline-none focus:border-amani-primary transition-all dark:text-white" />
                    </div>
                    <div class="space-y-2">
                      <label class="text-[10px] font-black uppercase text-slate-400 ml-4 font-poppins">Paiement</label>
                      <input type="text" v-model="vendorForm.payment_terms"
                        class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl font-black text-sm outline-none focus:border-amani-primary transition-all dark:text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="mt-16 space-y-8">
              <h4 class="text-xs font-black text-amani-primary uppercase tracking-[0.3em] font-poppins flex items-center justify-between">
                <span class="flex items-center gap-3"><ShoppingBag class="w-5 h-5 text-amani-accent" /> Catalogue d'Articles</span>
                <span class="px-4 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-xl text-[9px]">{{ vendorForm.services.length }} Références</span>
              </h4>
              
              <div class="space-y-4">
                <TransitionGroup name="list">
                  <div v-for="(service, index) in vendorForm.services" :key="index"
                    class="flex flex-col md:flex-row items-end gap-6 p-8 bg-slate-50/50 dark:bg-slate-800/50 rounded-xl border-2 border-transparent hover:border-amani-primary/20 transition-all group/item">
                    
                    <div class="flex-1 space-y-2">
                      <label class="text-[9px] font-black uppercase text-slate-400 ml-4">Référence</label>
                      <input type="text" v-model="service.item_ref"
                        class="w-full p-4 bg-white dark:bg-slate-700 border-none rounded-xl text-xs font-black uppercase tracking-widest outline-none focus:ring-4 focus:ring-amani-primary/10 transition-all dark:text-white" />
                    </div>
                    <div class="flex-[3] space-y-2">
                      <label class="text-[9px] font-black uppercase text-slate-400 ml-4">Désignation Complète</label>
                      <input type="text" v-model="service.description"
                        class="w-full p-4 bg-white dark:bg-slate-700 border-none rounded-xl text-xs font-black outline-none focus:ring-4 focus:ring-amani-primary/10 transition-all dark:text-white" />
                    </div>
                    <div class="flex-1 space-y-2">
                      <label class="text-[9px] font-black uppercase text-slate-400 ml-4">P.U. ($)</label>
                      <input type="number" v-model.number="service.unit_price"
                        class="w-full p-4 bg-white dark:bg-slate-700 border-none rounded-xl text-xs font-black outline-none focus:ring-4 focus:ring-amani-primary/10 transition-all dark:text-white text-right" />
                    </div>
                    
                    <button @click="removeService(index)" class="p-4 bg-rose-50 text-rose-500 rounded-xl hover:bg-rose-500 hover:text-white transition-all shadow-lg active:scale-90">
                      <Trash2 class="w-5 h-5" />
                    </button>
                  </div>
                </TransitionGroup>
                
                <button @click="addService"
                  class="w-full py-8 border-4 border-dashed border-slate-100 dark:border-slate-800 rounded-xl text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] hover:bg-amani-primary/5 hover:border-amani-primary/20 transition-all group">
                  <Plus class="w-8 h-8 mx-auto mb-4 opacity-20 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                  Ajouter une référence au catalogue
                </button>
              </div>
            </div>
          </div>

          <footer class="p-10 bg-slate-50/50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-700 flex justify-end gap-6 relative">
            <div class="absolute inset-0 bg-gradient-to-r from-transparent to-amani-primary/5 pointer-events-none"></div>
            <button @click="closeVendorModal"
              class="px-8 py-5 text-[11px] font-black uppercase text-slate-400 hover:text-rose-500 transition-colors font-poppins relative z-10">Annuler</button>
            <button @click="saveVendor"
              :disabled="!isVendorFormValid"
              class="px-16 py-5 rounded-xl bg-amani-primary text-white font-black text-[11px] uppercase tracking-widest shadow-3xl shadow-amani-primary/40 hover:scale-105 active:scale-95 transition-all disabled:opacity-30 font-poppins flex items-center gap-4 relative z-10">
              <Check class="w-5 h-5" />
              Sauvegarder la Fiche
            </button>
          </footer>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { 
  Users, 
  Search, 
  Plus, 
  Building2, 
  Mail, 
  Phone, 
  Package, 
  ArrowRight, 
  X, 
  Info, 
  Activity, 
  ShoppingBag, 
  Trash2, 
  Check, 
  Users2 
} from 'lucide-vue-next';

const vendors = ref([
    {
        id: 1,
        name: 'Alpha Fourniture SARL',
        address: '10 Rue de la Logistique', city: 'Paris', country: 'France',
        phone: '+33 1 23 45 67 89', contact_name: 'Jean Dubois', contact_email: 'jean.d@alpha.fr',
        average_lead_time: 15, payment_terms: 'Net 30 jours',
        services: [
            { item_ref: 'MAT-001', description: 'Matière X Granulée (50kg sac)', unit_price: 1.50 },
            { item_ref: 'MAT-002', description: 'Agent Stabilisateur Y', unit_price: 5.20 }
        ]
    },
    {
        id: 2,
        name: 'Beta Composants S.A.',
        address: 'Industrial Zone 3', city: 'Berlin', country: 'Allemagne',
        phone: '+49 30 987 654', contact_name: 'Anna Schmidt', contact_email: 'anna.s@beta.de',
        average_lead_time: 20, payment_terms: 'Net 60 jours',
        services: [
            { item_ref: 'COMP-62', description: 'Vis M8 Acier Inox', unit_price: 0.05 },
            { item_ref: 'COMP-65', description: 'Ressort de tension Z', unit_price: 0.85 }
        ]
    },
]);

const searchVendor = ref('');
const showVendorModal = ref(false);
const isEditing = ref(false);

const initialForm = {
    id: null,
    name: '', address: '', city: '', country: '', phone: '',
    contact_name: '', contact_email: '', average_lead_time: 7, payment_terms: 'Net 30 jours',
    services: [] 
};
const vendorForm = ref({ ...initialForm });

const filteredVendors = computed(() => {
    const s = searchVendor.value.toLowerCase();
    return vendors.value.filter(v => v.name.toLowerCase().includes(s) || v.country.toLowerCase().includes(s) || v.city.toLowerCase().includes(s));
});

const isVendorFormValid = computed(() => vendorForm.value.name.trim() !== '' && vendorForm.value.average_lead_time > 0);

function openVendorModal(vendor) {
    if (vendor) {
        isEditing.value = true;
        vendorForm.value = JSON.parse(JSON.stringify(vendor)); 
    } else {
        isEditing.value = false;
        vendorForm.value = JSON.parse(JSON.stringify(initialForm));
    }
    showVendorModal.value = true;
}

function closeVendorModal() { showVendorModal.value = false; }
function addService() { vendorForm.value.services.push({ item_ref: '', description: '', unit_price: 0 }); }
function removeService(index) { vendorForm.value.services.splice(index, 1); }
function saveVendor() {
    if (isEditing.value) {
        const idx = vendors.value.findIndex(v => v.id === vendorForm.value.id);
        if (idx !== -1) vendors.value[idx] = { ...vendorForm.value };
    } else {
        vendorForm.value.id = Date.now();
        vendors.value.push({ ...vendorForm.value });
    }
    closeVendorModal();
}
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 6px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(63, 94, 181, 0.1); border-radius: 12px; }
.fade-enter-active, .fade-leave-active { transition: opacity 0.4s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
.list-enter-active, .list-leave-active { transition: all 0.4s ease; }
.list-enter-from, .list-leave-to { opacity: 0; transform: translateX(-30px); }
</style>
