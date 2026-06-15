<template>
  <div class="space-y-5 animate-in fade-in duration-700 font-inter text-slate-800 dark:text-slate-100 pb-20">

    <!-- HEADER -->
    <div class="relative group">
      <div
        class="absolute -inset-1 bg-gradient-to-r from-amani-primary to-amani-accent rounded-xl blur opacity-10 group-hover:opacity-20 transition duration-1000">
      </div>
      <div
        class="relative flex flex-col md:flex-row justify-between items-center bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl p-4 rounded-xl border border-white dark:border-slate-800 shadow-2xl overflow-hidden">
        <div class="absolute top-0 right-0 w-64 h-64 bg-amani-primary/5 rounded-bl-[200px] -mr-32 -mt-32"></div>

        <div class="flex items-center gap-3 relative z-10">
          <div class="w-16 h-16 bg-amani-primary text-white rounded-xl flex items-center justify-center shadow-xl">
            <UserCheck class="w-8 h-8" />
          </div>
          <div class="text-left">
            <h1
              class="text-3xl font-black font-poppins text-amani-primary dark:text-white uppercase tracking-tighter leading-none">
              Affectations <span class="text-amani-accent">Stratégiques</span>
            </h1>
            <p
              class="text-[10px] font-black uppercase text-slate-400 tracking-[0.3em] mt-3 flex items-center gap-2">
              <span class="w-2 h-2 bg-amani-accent rounded-xl animate-pulse"></span>
              Allocation aux Départements & Personnel
            </p>
          </div>
        </div>

        <button @click="openAffModal()"
          class="px-8 py-4 bg-amani-primary text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-amani-primary/20 hover:bg-amani-primary/90 transition-all flex items-center gap-3 active:scale-95 group/btn relative overflow-hidden mt-6 md:mt-0 z-10">
          <div
            class="absolute inset-0 bg-amani-accent translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 -z-10">
          </div>
          <Plus class="w-4 h-4" /> Nouvelle Affectation
        </button>
      </div>
    </div>

    <!-- RECAP CARDS -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 animate-in slide-in-from-bottom-4 duration-700 delay-100">
      <div
        class="group bg-white/80 dark:bg-slate-900/80 backdrop-blur-md p-4 rounded-xl border border-white dark:border-slate-800 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 relative overflow-hidden">
        <div
          class="absolute -right-4 -top-4 w-24 h-24 bg-blue-500/5 rounded-full group-hover:scale-150 transition-transform duration-700">
        </div>
        <p class="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] mb-4">Affectations Depts</p>
        <div class="flex items-baseline gap-2">
          <h3 class="text-4xl font-black text-amani-primary dark:text-white tabular-nums tracking-tighter">{{
            countByType('Département') }}</h3>
          <span class="text-[10px] font-black text-slate-300 uppercase">Unités</span>
        </div>
      </div>

      <div
        class="group bg-white/80 dark:bg-slate-900/80 backdrop-blur-md p-4 rounded-xl border border-white dark:border-slate-800 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 relative overflow-hidden">
        <div
          class="absolute -right-4 -top-4 w-24 h-24 bg-amani-accent/5 rounded-full group-hover:scale-150 transition-transform duration-700">
        </div>
        <p class="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] mb-4">Affectations Services
        </p>
        <div class="flex items-baseline gap-2">
          <h3 class="text-4xl font-black text-amani-accent tabular-nums tracking-tighter">{{ countByType('Service')
          }}</h3>
          <span class="text-[10px] font-black text-slate-300 uppercase">Unités</span>
        </div>
      </div>

      <div
        class="group bg-amani-primary p-4 rounded-xl shadow-2xl hover:shadow-3xl transition-all hover:-translate-y-2 relative overflow-hidden">
        <div
          class="absolute -right-4 -top-4 w-24 h-24 bg-white/5 rounded-full group-hover:scale-150 transition-transform duration-700">
        </div>
        <p class="text-[10px] font-black uppercase text-white/40 tracking-[0.2em] mb-4">Total Actifs Affectés</p>
        <div class="flex items-baseline gap-2">
          <h3 class="text-4xl font-black text-white tabular-nums tracking-tighter">{{ affectations.length }}</h3>
          <span class="text-[10px] font-black text-white/20 uppercase">Contrats</span>
        </div>
      </div>
    </div>

    <!-- LISTE DES AFFECTATIONS -->
    <section
      class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-2xl overflow-hidden animate-in slide-in-from-bottom-6 duration-1000 delay-200">
      <div
        class="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/30 dark:bg-slate-800/30">
        <h3
          class="text-xl font-black font-poppins text-amani-primary dark:text-white uppercase tracking-tighter flex items-center gap-4">
          <div class="w-8 h-1 bg-amani-accent rounded-xl"></div>
          Registre des <span class="text-amani-accent">Mouvements</span>
        </h3>
        <div
          class="px-4 py-1.5 bg-white dark:bg-slate-800 rounded-xl text-[9px] font-black uppercase text-slate-400 tracking-[0.3em] border border-slate-100 dark:border-slate-700 shadow-sm">
          Mise à jour en temps réel
        </div>
      </div>

      <div class="overflow-x-auto scrollbar-hide">
        <table class="w-full text-left border-separate border-spacing-0 text-[10px]">
          <thead>
            <tr class="bg-slate-50/50 dark:bg-slate-800/50">
              <th class="px-10 py-6 font-black uppercase text-slate-400 tracking-widest">Actif Immobilier</th>
              <th class="px-10 py-6 font-black uppercase text-slate-400 tracking-widest">Type de Protocole</th>
              <th class="px-10 py-6 font-black uppercase text-slate-400 tracking-widest">Entité Destinataire</th>
              <th class="px-10 py-6 font-black uppercase text-slate-400 tracking-widest">Responsable Assigné</th>
              <th class="px-10 py-6 font-black uppercase text-slate-400 tracking-widest text-center">Date Effet
              </th>
              <th class="px-10 py-6 font-black uppercase text-slate-400 tracking-widest text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-50 dark:divide-slate-800">
            <tr v-for="a in affectations" :key="a.id"
              class="group hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-all duration-300">
              <td class="px-10 py-6 rounded-l-2xl">
                <p
                  class="font-black text-amani-primary dark:text-white uppercase text-sm group-hover:text-amani-accent transition-colors leading-none mb-1">
                  {{ a.immobilier }}</p>
                <p class="text-[8px] font-black text-slate-400 uppercase tracking-widest opacity-60">ID: ACC-{{
                  a.id }}-2024</p>
              </td>
              <td class="px-10 py-6">
                <span
                  :class="a.type === 'Département' ? 'bg-blue-50 text-blue-600 border-blue-100' : 'bg-orange-50 text-amani-accent border-orange-100'"
                  class="px-4 py-1.5 rounded-xl font-black uppercase text-[8px] tracking-widest border shadow-sm">
                  {{ a.type }}
                </span>
              </td>
              <td class="px-10 py-6 font-black text-slate-600 dark:text-slate-300 uppercase tracking-widest">{{
                a.entite }}</td>
              <td class="px-10 py-6">
                <p class="font-black text-amani-primary dark:text-white text-[11px] mb-1">{{ a.responsable }}</p>
                <div class="flex items-center gap-1.5">
                  <div class="w-1.5 h-1.5 bg-emerald-400 rounded-xl shadow-sm shadow-emerald-400/50"></div>
                  <p class="text-[8px] text-slate-400 uppercase font-black tracking-widest">{{ a.staff_id ||
                    'PROTOCOLE-EXT' }}</p>
                </div>
              </td>
              <td class="px-10 py-6 text-center text-slate-400 font-black uppercase tracking-tighter">12 AVR 2024
              </td>
              <td class="px-10 py-6 text-right rounded-r-2xl">
                <button @click="deleteAff(a.id)"
                  class="p-3 bg-white dark:bg-slate-800 shadow-lg border border-slate-100 dark:border-slate-700 rounded-xl text-red-500 hover:bg-red-500 hover:text-white transition-all transform hover:rotate-12 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0">
                  <Trash2 class="w-4 h-4" />
                </button>
              </td>
            </tr>
            <tr v-if="!affectations.length">
              <td colspan="6" class="p-6 text-center">
                <UserPlus class="w-20 h-20 text-slate-100 dark:text-slate-800 mx-auto mb-6 opacity-50" />
                <p class="text-[11px] font-black uppercase text-slate-300 tracking-[0.5em]">Aucun flux
                  d'affectation détecté</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- MODAL AFFECTATION -->
    <Modal v-if="showAffModal" @close="showAffModal = false">
      <template #body>
        <div
          class="relative w-full max-w-[650px] bg-white dark:bg-slate-900 rounded-xl shadow-3xl p-6 overflow-y-auto max-h-[90vh] border border-white/20 text-left">
          <div class="absolute top-0 right-0 w-32 h-32 bg-amani-primary/5 rounded-bl-[100px] -mr-10 -mt-10"></div>

          <header class="mb-12 relative z-10">
            <div class="w-12 h-1 bg-amani-accent mb-6 rounded-xl"></div>
            <h2
              class="text-3xl font-black font-poppins text-amani-primary dark:text-white uppercase tracking-tighter leading-none">
              Nouveau <span class="text-amani-accent">Protocole</span>
            </h2>
            <p class="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-3">Certification
              d'assignation stratégique</p>
          </header>

          <div class="space-y-10 relative z-10 font-black">
            <!-- SELECTION ACTIF -->
            <div class="space-y-2">
              <label class="text-[10px] uppercase text-slate-400 tracking-[0.2em] ml-2">1. Cibler l'Unité
                Immobilier</label>
              <input v-model="form.immobilier" list="listImmo" placeholder="Rechercher actif dans le parc..."
                class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl outline-none focus:border-amani-primary transition-all text-xs uppercase drop-shadow-sm shadow-inner" />
            </div>

            <!-- TYPE D'AFFECTATION -->
            <div
              class="grid grid-cols-2 gap-4 p-1.5 bg-slate-100 dark:bg-slate-800 rounded-xl border-2 border-slate-50 dark:border-slate-700 shadow-inner">
              <button @click="form.type = 'Département'"
                :class="form.type === 'Département' ? 'bg-amani-primary text-white shadow-xl scale-105' : 'text-slate-500 dark:text-slate-400'"
                class="py-4 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all border border-transparent">Département</button>
              <button @click="form.type = 'Service'"
                :class="form.type === 'Service' ? 'bg-amani-primary text-white shadow-xl scale-105' : 'text-slate-500 dark:text-slate-400'"
                class="py-4 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all border border-transparent">Service
                / Agent</button>
            </div>

            <!-- CHAMPS DYNAMIQUES -->
            <div v-if="form.type === 'Département'"
              class="space-y-8 animate-in fade-in slide-in-from-left-4 duration-500">
              <div class="space-y-2">
                <label class="text-[10px] uppercase text-slate-400 tracking-[0.2em] ml-2">Département
                  Bénéficiaire</label>
                <select v-model="form.entite"
                  class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl text-xs font-black uppercase focus:border-amani-primary shadow-sm">
                  <option v-for="d in dbDepts" :key="d" :value="d">{{ d }}</option>
                </select>
              </div>
              <div class="space-y-2">
                <label class="text-[10px] uppercase text-slate-400 tracking-[0.2em] ml-2">Responsable Mandataire</label>
                <input v-model="form.responsable" list="listStaff" placeholder="Nom du gérant..."
                  class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl text-xs font-black uppercase shadow-sm focus:border-amani-primary" />
              </div>
            </div>

            <div v-else class="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
              <div class="space-y-2">
                <label class="text-[10px] uppercase text-slate-400 tracking-[0.2em] ml-2">Service Technique
                  Cible</label>
                <select v-model="form.entite"
                  class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl text-xs font-black uppercase focus:border-amani-primary shadow-sm">
                  <option v-for="s in dbServices" :key="s" :value="s">{{ s }}</option>
                </select>
              </div>
              <div class="space-y-2">
                <label class="text-[10px] uppercase text-slate-400 tracking-[0.2em] ml-2">Agent de Terrain
                  Assigné</label>
                <input v-model="form.responsable" list="listStaff" placeholder="Nom de l'agent..."
                  class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl text-xs font-black uppercase shadow-sm focus:border-amani-primary" />
              </div>
            </div>

            <div class="space-y-2">
              <label class="text-[10px] uppercase text-slate-400 tracking-[0.2em] ml-2">Avis / Justification
                Logistique</label>
              <textarea v-model="form.note" rows="2"
                class="w-full p-6 bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl text-sm font-bold placeholder:opacity-30 focus:border-amani-primary outline-none shadow-inner"
                placeholder="Expliquez la finalité de cette assignation..."></textarea>
            </div>

            <div
              class="flex items-center gap-4 mt-6 p-5 bg-amani-primary/5 dark:bg-amani-primary/20 text-amani-primary dark:text-blue-300 rounded-xl text-[10px] uppercase font-black tracking-widest border border-amani-primary/10">
              <div class="p-2 bg-white dark:bg-slate-800 rounded-xl shadow-sm">
                <Info class="w-5 h-5 text-amani-accent" />
              </div>
              Cette action transfère la responsabilité légale de l'actif à l'entité sélectionnée dès certification.
            </div>

            <button @click="saveAff"
              class="w-full bg-amani-primary hover:bg-amani-primary/90 text-white py-6 rounded-xl font-black uppercase text-[11px] tracking-[0.4em] shadow-3xl shadow-amani-primary/30 transition-all active:scale-95 group/btn-save relative overflow-hidden">
              <div
                class="absolute inset-0 bg-amani-accent translate-y-full group-hover/btn-save:translate-y-0 transition-transform duration-300 -z-10">
              </div>
              <CheckCircle class="inline-block w-5 h-5 mr-3 mb-0.5" /> Certifier l'Affectation
            </button>
          </div>
        </div>
      </template>
    </Modal>

    <datalist id="listImmo">
      <option v-for="i in dbImmo" :key="i" :value="i"></option>
    </datalist>
    <datalist id="listStaff">
      <option value="Jean Dupont (Staff-001)"></option>
      <option value="Marie Sissoko (Staff-045)"></option>
      <option value="Paul Biya (Staff-010)"></option>
    </datalist>

  </div>
</template>

<script setup>
import { ref } from 'vue'
import Modal from '@/components/profile/Modal.vue'
import { Plus, Trash2, UserCheck, UserPlus, Info, CheckCircle } from 'lucide-vue-next'

const dbImmo = ['Entrepôt Zone A', 'Bureaux Centraux', 'Garage Mulose', 'Dépôt de Transit']
const dbDepts = ['Ressources Humaines', 'Logistique & Transport', 'Finance', 'Opérations']
const dbServices = ['Maintenance', 'Gestion des Stocks', 'Livraison', 'Support']

const showAffModal = ref(false)
const affectations = ref([
  { id: 1, type: 'Département', immobilier: 'Bureaux Centraux', entite: 'Finance', responsable: 'Alice Nkam', staff_id: 'STAFF-009-KN' },
  { id: 2, type: 'Service', immobilier: 'Garage Mulose', entite: 'Maintenance', responsable: 'Jean Dupont', staff_id: 'STAFF-001-GB' }
])

const form = ref({
  type: 'Département',
  immobilier: '',
  entite: '',
  responsable: '',
  note: ''
})

function openAffModal() {
  form.value = { type: 'Département', immobilier: '', entite: dbDepts[0], responsable: '', note: '' }
  showAffModal.value = true
}

function saveAff() {
  if (!form.value.immobilier || !form.value.entite) return alert('Sélectionnez un actif et une cible pour valider le protocole')

  affectations.value.push({
    id: Date.now(),
    ...form.value
  })
  showAffModal.value = false
}

function deleteAff(id) {
  if (confirm('Révoquer cette affectation ?')) {
    affectations.value = affectations.value.filter(a => a.id !== id)
  }
}

function countByType(type) {
  return affectations.value.filter(a => a.type === type).length
}
</script>

<style scoped>
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}

.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.shadow-3xl {
  box-shadow: 0 35px 80px -15px rgba(23, 34, 82, 0.2);
}

.animate-in {
  animation: fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>



