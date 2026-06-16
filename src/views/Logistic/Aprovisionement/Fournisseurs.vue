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

    <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl shadow-2xl border border-white dark:border-slate-800 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left">
          <thead>
            <tr class="text-[9px] font-black uppercase tracking-widest text-slate-400 bg-slate-50 dark:bg-slate-950/50 font-poppins">
              <th class="p-4 w-10">#</th>
              <th class="p-4">Fournisseur</th>
              <th class="p-4">Contact</th>
              <th class="p-4">Localisation</th>
              <th class="p-4 text-center">Délai</th>
              <th class="p-4 text-center">Articles</th>
              <th class="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 dark:divide-slate-700">
            <tr v-for="(vendor, idx) in filteredVendors" :key="vendor.id"
              class="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group">
              <td class="p-4">
                <div class="w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-black text-white bg-amani-primary">{{ String(idx + 1).padStart(2, '0') }}</div>
              </td>
              <td class="p-4">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center">
                    <Building2 class="w-5 h-5 text-amani-primary" />
                  </div>
                  <div>
                    <span class="text-xs font-black text-slate-800 dark:text-white font-poppins block">{{ vendor.name }}</span>
                    <span class="text-[8px] font-black text-slate-400 uppercase tracking-widest">{{ vendor.payment_terms }}</span>
                  </div>
                </div>
              </td>
              <td class="p-4">
                <div class="flex flex-col gap-0.5">
                  <span class="text-[10px] font-black text-slate-500">{{ vendor.contact_name }}</span>
                  <span class="text-[8px] text-slate-400">{{ vendor.contact_email }}</span>
                  <span class="text-[8px] text-slate-400">{{ vendor.phone }}</span>
                </div>
              </td>
              <td class="p-4">
                <span class="text-[10px] font-black text-slate-500">{{ vendor.city }}, {{ vendor.country }}</span>
              </td>
              <td class="p-4 text-center">
                <span class="px-3 py-1.5 bg-amani-accent/10 text-amani-accent rounded-lg text-[9px] font-black">{{ vendor.average_lead_time }}j</span>
              </td>
              <td class="p-4 text-center">
                <span class="text-[10px] font-black text-slate-500 font-poppins">{{ vendor.services.length }}</span>
              </td>
              <td class="p-4 text-right">
                <div class="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all">
                  <button @click="openVendorModal(vendor)" class="p-2 text-slate-400 hover:text-amani-primary rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700" title="Détails">
                    <Eye class="w-3.5 h-3.5" />
                  </button>
                  <button @click="deleteVendor(vendor.id)" class="p-2 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700" title="Supprimer">
                    <Trash2 class="w-3.5 h-3.5" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div v-if="filteredVendors.length === 0" class="py-40 text-center">
      <div class="flex flex-col items-center gap-6 opacity-20">
        <Users2 class="w-32 h-32" />
        <p class="text-xl font-black uppercase tracking-[0.5em]">Aucun partenaire répertorié</p>
      </div>
    </div>

    <!-- Modal Fournisseur -->
    <Modal v-if="showVendorModal" @close="showVendorModal = false">
      <template #body>
        <div class="w-full max-w-5xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl max-h-screen overflow-y-auto">
          <div class="sticky top-0 z-10 flex items-center justify-between p-5 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800">
            <div>
              <span class="text-[9px] font-black uppercase text-amani-accent tracking-widest font-poppins">Fiche Technique Partenaire</span>
              <h3 class="text-lg font-black text-amani-primary dark:text-white tracking-tighter font-poppins uppercase">
                {{ isEditing ? 'Modifier' : 'Nouveau' }} <span class="text-amani-accent">Fournisseur</span>
              </h3>
            </div>
            <button @click="showVendorModal = false" class="p-2 text-slate-400 hover:text-rose-500 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-all">
              <X class="w-5 h-5" />
            </button>
          </div>

          <div class="p-6 space-y-6">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="space-y-4">
                <h4 class="text-[10px] font-black text-amani-primary uppercase tracking-[0.3em] font-poppins flex items-center gap-2">
                  <Info class="w-4 h-4 text-amani-accent" />
                  Identité Corporative
                </h4>
                <div class="space-y-3">
                  <div class="space-y-1">
                    <label class="text-[8px] font-black uppercase text-slate-400 ml-2 font-poppins">Nom de l'Entreprise</label>
                    <input type="text" v-model="vendorForm.name" required
                      class="w-full p-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black outline-none focus:border-amani-primary transition-all dark:text-white" />
                  </div>
                  <div class="space-y-1">
                    <label class="text-[8px] font-black uppercase text-slate-400 ml-2 font-poppins">Adresse Complète</label>
                    <input type="text" v-model="vendorForm.address"
                      class="w-full p-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black outline-none focus:border-amani-primary transition-all dark:text-white" />
                  </div>
                  <div class="grid grid-cols-2 gap-3">
                    <div class="space-y-1">
                      <label class="text-[8px] font-black uppercase text-slate-400 ml-2 font-poppins">Ville</label>
                      <input type="text" v-model="vendorForm.city"
                        class="w-full p-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black outline-none focus:border-amani-primary transition-all dark:text-white" />
                    </div>
                    <div class="space-y-1">
                      <label class="text-[8px] font-black uppercase text-slate-400 ml-2 font-poppins">Pays</label>
                      <input type="text" v-model="vendorForm.country"
                        class="w-full p-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black outline-none focus:border-amani-primary transition-all dark:text-white" />
                    </div>
                  </div>
                  <div class="space-y-1">
                    <label class="text-[8px] font-black uppercase text-slate-400 ml-2 font-poppins">Téléphone</label>
                    <input type="tel" v-model="vendorForm.phone"
                      class="w-full p-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black outline-none focus:border-amani-primary transition-all dark:text-white" />
                  </div>
                </div>
              </div>

              <div class="space-y-4">
                <h4 class="text-[10px] font-black text-amani-primary uppercase tracking-[0.3em] font-poppins flex items-center gap-2">
                  <Activity class="w-4 h-4 text-amani-accent" />
                  Contact & Performance
                </h4>
                <div class="space-y-3">
                  <div class="space-y-1">
                    <label class="text-[8px] font-black uppercase text-slate-400 ml-2 font-poppins">Responsable</label>
                    <input type="text" v-model="vendorForm.contact_name"
                      class="w-full p-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black outline-none focus:border-amani-primary transition-all dark:text-white" />
                  </div>
                  <div class="space-y-1">
                    <label class="text-[8px] font-black uppercase text-slate-400 ml-2 font-poppins">Email</label>
                    <input type="email" v-model="vendorForm.contact_email"
                      class="w-full p-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black outline-none focus:border-amani-primary transition-all dark:text-white" />
                  </div>
                  <div class="grid grid-cols-2 gap-3">
                    <div class="space-y-1">
                      <label class="text-[8px] font-black uppercase text-slate-400 ml-2 font-poppins">Délai (jours)</label>
                      <input type="number" v-model.number="vendorForm.average_lead_time"
                        class="w-full p-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black outline-none focus:border-amani-primary transition-all dark:text-white" />
                    </div>
                    <div class="space-y-1">
                      <label class="text-[8px] font-black uppercase text-slate-400 ml-2 font-poppins">Paiement</label>
                      <input type="text" v-model="vendorForm.payment_terms"
                        class="w-full p-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black outline-none focus:border-amani-primary transition-all dark:text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="space-y-4">
              <h4 class="text-[10px] font-black text-amani-primary uppercase tracking-[0.3em] font-poppins flex items-center justify-between">
                <span class="flex items-center gap-2"><ShoppingBag class="w-4 h-4 text-amani-accent" /> Catalogue</span>
                <span class="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-[8px] font-black">{{ vendorForm.services.length }} réf.</span>
              </h4>

              <div class="overflow-x-auto rounded-xl border border-slate-100 dark:border-slate-700">
                <table class="w-full text-left">
                  <thead>
                    <tr class="text-[8px] font-black uppercase tracking-widest text-slate-400 bg-slate-50 dark:bg-slate-950/50 font-poppins">
                      <th class="p-3">Référence</th>
                      <th class="p-3">Désignation</th>
                      <th class="p-3 text-right">P.U. ($)</th>
                      <th class="p-3 text-right w-14"></th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100 dark:divide-slate-700">
                    <tr v-for="(service, index) in vendorForm.services" :key="index">
                      <td class="p-1.5"><input type="text" v-model="service.item_ref" class="w-full p-2.5 bg-transparent text-xs font-black outline-none dark:text-white" placeholder="REF" /></td>
                      <td class="p-1.5"><input type="text" v-model="service.description" class="w-full p-2.5 bg-transparent text-xs font-black outline-none dark:text-white" placeholder="Désignation" /></td>
                      <td class="p-1.5"><input type="number" v-model.number="service.unit_price" class="w-24 p-2.5 bg-transparent text-right text-xs font-black outline-none dark:text-white" /></td>
                      <td class="p-1.5 text-right"><button @click="removeService(index)" class="p-1.5 text-slate-300 hover:text-rose-500"><Trash2 class="w-3.5 h-3.5" /></button></td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <button @click="addService"
                class="w-full py-4 border-4 border-dashed border-slate-100 dark:border-slate-800 rounded-xl text-[9px] font-black text-slate-400 uppercase tracking-[0.4em] hover:bg-amani-primary/5 hover:border-amani-primary/20 transition-all flex items-center justify-center gap-3">
                <Plus class="w-5 h-5 opacity-40" />
                Ajouter une référence
              </button>
            </div>

            <div class="flex justify-end gap-4 pt-4 border-t border-slate-100 dark:border-slate-700">
              <button @click="showVendorModal = false" class="px-6 py-3 text-[10px] font-black uppercase text-slate-400 hover:text-rose-500 transition-colors font-poppins">Annuler</button>
              <button @click="saveVendor" :disabled="!isVendorFormValid"
                class="px-10 py-3 bg-amani-primary text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-20 font-poppins flex items-center gap-3">
                <Check class="w-4 h-4" />
                {{ isEditing ? 'Enregistrer' : 'Créer' }}
              </button>
            </div>
          </div>
        </div>
      </template>
    </Modal>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import {
  Users, Search, Plus, Building2, Mail, Phone, Package,
  ArrowRight, X, Info, Activity, ShoppingBag, Trash2, Check, Users2, Eye
} from 'lucide-vue-next';
import Modal from '@/components/profile/Modal.vue';

const vendors = ref([
  {
    id: 1, name: 'Alpha Fourniture SARL',
    address: '10 Rue de la Logistique', city: 'Paris', country: 'France',
    phone: '+33 1 23 45 67 89', contact_name: 'Jean Dubois', contact_email: 'jean.d@alpha.fr',
    average_lead_time: 15, payment_terms: 'Net 30 jours',
    services: [
      { item_ref: 'MAT-001', description: 'Matière X Granulée (50kg sac)', unit_price: 1.50 },
      { item_ref: 'MAT-002', description: 'Agent Stabilisateur Y', unit_price: 5.20 }
    ]
  },
  {
    id: 2, name: 'Beta Composants S.A.',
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
  id: null, name: '', address: '', city: '', country: '', phone: '',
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

function deleteVendor(id) {
  vendors.value = vendors.value.filter(v => v.id !== id);
}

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
</style>
