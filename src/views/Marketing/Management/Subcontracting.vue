<template>
  <AdminLayout shadow-2xl>
    <div class="h-screen w-full font-sans bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col overflow-hidden font-bold animate-in fade-in duration-700">

      <!-- Header Section -->
      <header class="h-28 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-12 z-20 shrink-0 shadow-sm">
        <div class="flex items-center gap-6">
          <div class="w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/30">
            <Handshake class="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 class="text-3xl font-black uppercase tracking-tighter leading-none">
              Sous-traitance <span class="text-blue-600">Partenariats</span>
            </h1>
            <p class="text-[9px] text-slate-400 uppercase tracking-[0.2em] font-black mt-2">
              Management des prestataires externes & équipes internes
            </p>
          </div>
        </div>
        <div class="flex items-center gap-4">
          <div class="relative group hidden md:block">
            <Search class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input type="text" v-model="searchQuery" placeholder="Rechercher..."
              class="pl-12 pr-6 py-4 bg-slate-100 dark:bg-slate-800 border-none rounded-xl text-[10px] font-black uppercase w-64 outline-none focus:ring-2 focus:ring-blue-600 transition-all shadow-inner" />
          </div>
          <div class="flex gap-2">
            <button @click="openTeamModal()" class="px-6 py-4 bg-green-600 text-white rounded-xl text-[10px] font-black uppercase shadow-xl hover:bg-green-700 transition-all flex items-center gap-3 active:scale-95">
              <Users class="w-4 h-4" /> Équipe Interne
            </button>
            <button @click="showAddModal = true" class="px-8 py-4 bg-blue-600 text-white rounded-xl text-[10px] font-black uppercase shadow-2xl hover:bg-blue-700 transition-all flex items-center gap-3 active:scale-95">
              <Plus class="w-4 h-4" /> Partenaire
            </button>
          </div>
        </div>
      </header>

      <!-- TABS -->
      <div class="bg-white/40 dark:bg-slate-900/40 px-12 pt-6 pb-0">
        <div class="flex gap-2 border-b border-slate-200 dark:border-slate-700">
          <button @click="activeTab = 'external'" :class="activeTab === 'external' ? 'bg-blue-600 text-white border-blue-600' : 'text-slate-400 hover:text-slate-600 dark:hover:text-white'" class="px-6 py-3 rounded-t-xl text-xs font-black uppercase transition-all border-t border-l border-r -mb-px flex items-center gap-2">
            <Building2 class="w-4 h-4" /> Partenaires Externes
            <span class="px-2 py-0.5 bg-white/20 rounded-full text-[9px]">{{ externalSubs.length }}</span>
          </button>
          <button @click="activeTab = 'internal'" :class="activeTab === 'internal' ? 'bg-green-600 text-white border-green-600' : 'text-slate-400 hover:text-slate-600 dark:hover:text-white'" class="px-6 py-3 rounded-t-xl text-xs font-black uppercase transition-all border-t border-l border-r -mb-px flex items-center gap-2">
            <Users class="w-4 h-4" /> Équipes Internes
            <span class="px-2 py-0.5 bg-white/20 rounded-full text-[9px]">{{ internalTeams.length }}</span>
          </button>
        </div>
      </div>

      <main class="flex-1 overflow-hidden flex flex-col p-6 gap-6 pt-0">

        <!-- EXTERNAL SUBCONTRACTORS TAB -->
        <div v-if="activeTab === 'external'" class="flex-1 flex flex-col gap-6">
          <div class="bg-white/40 dark:bg-slate-900/40 backdrop-blur-md rounded-xl shadow-2xl border border-white dark:border-slate-800 flex-1 overflow-hidden flex flex-col">
            <div class="overflow-y-auto flex-1 custom-scrollbar">
              <table class="w-full text-left border-collapse">
                <thead class="bg-slate-100/50 dark:bg-slate-950/50 text-[10px] uppercase font-black text-slate-500 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-10 backdrop-blur-md">
                  <tr>
                    <th class="px-10 py-6">Entreprise</th>
                    <th class="px-10 py-6">Zone / Ville</th>
                    <th class="px-10 py-6">Services</th>
                    <th class="px-10 py-6">Statut</th>
                    <th class="px-10 py-6">Contrat</th>
                    <th class="px-10 py-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                  <tr v-for="sub in filteredExternal" :key="sub.id" @click="selectedSub = sub" :class="selectedSub?.id === sub.id ? 'bg-blue-600/5 shadow-inner' : 'hover:bg-white dark:hover:bg-slate-800/50'" class="cursor-pointer transition-all group">
                    <td class="px-10 py-8">
                      <div class="flex items-center gap-4">
                        <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-blue-600">
                          <Building2 class="w-5 h-5" />
                        </div>
                        <div>
                          <p class="text-sm font-black uppercase text-slate-900 dark:text-white">{{ sub.name }}</p>
                          <p class="text-[9px] text-slate-400 font-black uppercase mt-1">{{ sub.contact }}</p>
                        </div>
                      </div>
                    </td>
                    <td class="px-10 py-8">
                      <div class="flex items-center gap-2">
                        <MapPin class="w-3.5 h-3.5 text-slate-400" />
                        <span class="text-[10px] font-black uppercase text-slate-600 dark:text-slate-300">{{ sub.city }}</span>
                      </div>
                    </td>
                    <td class="px-10 py-8">
                      <div class="flex flex-wrap gap-1.5">
                        <span v-for="s in sub.services" :key="s.id" class="text-[7px] bg-blue-600/10 text-blue-600 px-2 py-1 rounded-xl border border-blue-600/10 uppercase font-black">
                          {{ s.name }}
                        </span>
                      </div>
                    </td>
                    <td class="px-10 py-8">
                      <div class="flex items-center gap-2">
                        <div :class="sub.status === 'actif' ? 'bg-emerald-500' : 'bg-red-500'" class="w-2 h-2 rounded-full shadow-lg pulse"></div>
                        <span :class="sub.status === 'actif' ? 'text-emerald-600' : 'text-red-500'" class="text-[8px] font-black uppercase">
                          {{ sub.status }}
                        </span>
                      </div>
                    </td>
                    <td class="px-10 py-8">
                      <div v-if="sub.contractFile" class="flex items-center gap-2 text-blue-600">
                        <FileCheck class="w-5 h-5" />
                        <span class="text-[8px] font-black uppercase">Signé</span>
                      </div>
                      <div v-else class="flex items-center gap-2 text-slate-300">
                        <FileWarning class="w-5 h-5" />
                        <span class="text-[8px] font-black uppercase">Manquant</span>
                      </div>
                    </td>
                    <td class="px-10 py-8 text-right">
                      <div class="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all">
                        <button @click.stop="editSub(sub)" class="p-3 bg-white dark:bg-slate-800 rounded-xl hover:bg-blue-600 hover:text-white transition-all shadow-sm">
                          <Edit3 class="w-4 h-4" />
                        </button>
                        <button @click.stop="deleteSub(sub.id)" class="p-3 bg-white dark:bg-slate-800 rounded-xl hover:bg-red-500 hover:text-white transition-all shadow-sm">
                          <Trash2 class="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- INTERNAL TEAMS TAB -->
        <div v-if="activeTab === 'internal'" class="flex-1 flex flex-col gap-6">
          <!-- Teams Grid -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div v-for="team in internalTeams" :key="team.id" 
              class="bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-2xl p-6 hover:shadow-green-500/10 transition-all group">
              <div class="flex justify-between items-start mb-4">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                    <Users class="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h4 class="text-sm font-black uppercase text-slate-800 dark:text-white">{{ team.name }}</h4>
                    <p class="text-[8px] text-slate-400 uppercase">{{ team.members.length }} membres</p>
                  </div>
                </div>
                <div class="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button @click="editTeam(team)" class="p-2 hover:bg-green-100 dark:hover:bg-green-900/20 rounded-lg"><Edit3 class="w-4 h-4 text-green-500" /></button>
                  <button @click="deleteTeam(team.id)" class="p-2 hover:bg-red-100 dark:hover:bg-red-900/20 rounded-lg"><Trash2 class="w-4 h-4 text-red-400" /></button>
                </div>
              </div>

              <div class="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-3 mb-3">
                <p class="text-[8px] text-slate-400 uppercase mb-2">Service compétent</p>
                <span class="text-[9px] bg-green-100 dark:bg-green-900/30 text-green-600 px-2 py-1 rounded-lg font-black uppercase">{{ team.service }}</span>
              </div>

              <!-- Members Preview -->
              <div class="space-y-2">
                <p class="text-[8px] text-slate-400 uppercase">Composition</p>
                <div v-for="member in team.members.slice(0, 3)" :key="member.id" class="flex items-center gap-2 text-[9px]">
                  <div class="w-6 h-6 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center text-[8px] font-black text-slate-500">
                    {{ member.name.split(' ').map(n => n[0]).join('') }}
                  </div>
                  <span class="font-black text-slate-600 dark:text-slate-300 uppercase">{{ member.name }}</span>
                  <span class="text-[7px] text-blue-500 bg-blue-50 dark:bg-blue-900/20 px-1 rounded">{{ member.role }}</span>
                </div>
                <div v-if="team.members.length > 3" class="text-[8px] text-slate-400 pl-8">
                  +{{ team.members.length - 3 }} autres membres
                </div>
              </div>
            </div>

            <!-- Add Team Card -->
            <button @click="openTeamModal()" class="bg-slate-100 dark:bg-slate-800/50 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 p-6 flex flex-col items-center justify-center gap-3 hover:border-green-500 hover:bg-green-50 dark:hover:bg-green-900/10 transition-all group">
              <div class="w-12 h-12 bg-slate-200 dark:bg-slate-700 rounded-xl flex items-center justify-center group-hover:bg-green-100 dark:group-hover:bg-green-900/30 transition-all">
                <Plus class="w-6 h-6 text-slate-400 group-hover:text-green-500" />
              </div>
              <span class="text-[10px] font-black uppercase text-slate-400 group-hover:text-green-500">Nouvelle Équipe</span>
            </button>
          </div>
        </div>

        <!-- DETAIL PANEL -->
        <div v-if="selectedSub && activeTab === 'external'" class="bg-slate-900 border border-white/5 p-6 rounded-xl shadow-2xl flex justify-between items-center relative overflow-hidden animate-in slide-up">
          <div class="absolute -top-6 -right-32 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px]"></div>
          <div class="flex items-center gap-6">
            <div class="w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-700 rounded-xl flex items-center justify-center shadow-xl">
              <Building class="w-10 h-10 text-white" />
            </div>
            <div>
              <p class="text-[9px] font-black uppercase text-blue-400 mb-2 tracking-widest">Partenaire</p>
              <h2 class="text-3xl font-black uppercase tracking-tighter text-white leading-none">{{ selectedSub.name }}</h2>
            </div>
            <div class="border-l border-white/10 pl-8 h-16 flex flex-col justify-center">
              <p class="text-[9px] font-black uppercase text-slate-500 mb-2">Modalités</p>
              <p class="text-[11px] text-slate-300 max-w-md leading-relaxed uppercase">{{ selectedSub.modalities }}</p>
            </div>
          </div>
          <button @click="selectedSub = null" class="w-12 h-12 flex items-center justify-center rounded-xl bg-white/5 hover:bg-white/15 text-slate-400 hover:text-white transition-all">
            <X class="w-6 h-6" />
          </button>
        </div>

      </main>

      <!-- MODAL: ADD/EDIT EXTERNAL PARTNER -->
      <div v-if="showAddModal" class="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-950/90 backdrop-blur-md">
        <div class="bg-white dark:bg-slate-900 w-full max-w-4xl max-h-[90vh] rounded-xl shadow-[0_0_100px_rgba(37,99,235,0.15)] flex flex-col overflow-hidden animate-in zoom-in duration-300 border border-white/10">
          <div class="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-900/50">
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center">
                <Building2 class="w-6 h-6" />
              </div>
              <div>
                <h3 class="text-2xl font-black uppercase tracking-tighter leading-none text-slate-900 dark:text-white">
                  Fiche <span class="text-blue-600">Partenaire</span>
                </h3>
                <p class="text-[9px] text-slate-400 uppercase font-black tracking-widest mt-2">Configuration externe</p>
              </div>
            </div>
            <button @click="showAddModal = false" class="w-12 h-12 flex items-center justify-center rounded-xl hover:bg-red-50 hover:text-red-500 text-slate-400">
              <X class="w-6 h-6" />
            </button>
          </div>

          <div class="flex-1 overflow-y-auto p-6 space-y-6">
            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-2">
                <label class="text-[9px] font-black uppercase text-slate-400 ml-4">Raison Sociale</label>
                <input v-model="form.name" type="text" placeholder="Ex: Transcontinental Logistique" class="w-full p-4 bg-slate-100 dark:bg-slate-950 border-none rounded-xl text-[11px] font-black uppercase outline-none focus:ring-2 focus:ring-blue-600 shadow-inner" />
              </div>
              <div class="space-y-2">
                <label class="text-[9px] font-black uppercase text-slate-400 ml-4">Ville / Pays</label>
                <input v-model="form.city" type="text" placeholder="Ex: Goma, RDC" class="w-full p-4 bg-slate-100 dark:bg-slate-950 border-none rounded-xl text-[11px] font-black uppercase outline-none focus:ring-2 focus:ring-blue-600 shadow-inner" />
              </div>
            </div>

            <div class="space-y-2">
              <label class="text-[9px] font-black uppercase text-slate-400 ml-4">Contact</label>
              <input v-model="form.contact" type="text" placeholder="Email, Téléphone..." class="w-full p-4 bg-slate-100 dark:bg-slate-950 border-none rounded-xl text-[11px] font-black uppercase outline-none focus:ring-2 focus:ring-blue-600 shadow-inner" />
            </div>

            <div class="space-y-3">
              <div class="flex justify-between items-center">
                <label class="text-[9px] font-black uppercase text-slate-400">Services</label>
                <button @click="addService" class="text-[9px] font-black uppercase text-blue-600 hover:underline">+ Ajouter</button>
              </div>
              <div class="flex flex-wrap gap-2">
                <div v-for="(s, idx) in form.services" :key="idx" class="flex items-center gap-2 bg-slate-100 dark:bg-slate-950 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800">
                  <input v-model="s.name" type="text" placeholder="Service..." class="bg-transparent border-none text-[10px] font-black uppercase outline-none min-w-[100px]" />
                  <button @click="removeService(idx)" class="text-slate-400 hover:text-red-500"><Trash2 class="w-3 h-3" /></button>
                </div>
              </div>
            </div>

            <div class="space-y-2">
              <label class="text-[9px] font-black uppercase text-slate-400 ml-4">Modalités</label>
              <textarea v-model="form.modalities" rows="3" placeholder="Conditions..." class="w-full p-4 bg-slate-100 dark:bg-slate-950 border-none rounded-xl text-[11px] font-medium outline-none focus:ring-2 focus:ring-blue-600 shadow-inner"></textarea>
            </div>
          </div>

          <div class="p-6 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-4 bg-slate-50 dark:bg-slate-900/50">
            <button @click="showAddModal = false" class="px-6 py-3 text-[10px] font-black uppercase text-slate-400 hover:text-slate-600">Annuler</button>
            <button @click="saveSubcontractor" class="px-10 py-4 bg-blue-600 text-white rounded-xl text-[10px] font-black uppercase shadow-2xl hover:bg-blue-700">Enregistrer</button>
          </div>
        </div>
      </div>

      <!-- MODAL: ADD/EDIT INTERNAL TEAM -->
      <div v-if="showTeamModal" class="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-950/90 backdrop-blur-md">
        <div class="bg-white dark:bg-slate-900 w-full max-w-2xl max-h-[90vh] rounded-xl shadow-[0_0_100px_rgba(34,197,94,0.15)] flex flex-col overflow-hidden animate-in zoom-in duration-300 border border-white/10">
          <div class="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-green-50 dark:bg-green-900/20">
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 bg-green-600 text-white rounded-xl flex items-center justify-center">
                <Users class="w-6 h-6" />
              </div>
              <div>
                <h3 class="text-2xl font-black uppercase tracking-tighter leading-none text-slate-900 dark:text-white">
                  Équipe <span class="text-green-600">Interne</span>
                </h3>
                <p class="text-[9px] text-slate-400 uppercase font-black tracking-widest mt-2">Personnel pour missions externes</p>
              </div>
            </div>
            <button @click="showTeamModal = false" class="w-12 h-12 flex items-center justify-center rounded-xl hover:bg-red-50 hover:text-red-500 text-slate-400">
              <X class="w-6 h-6" />
            </button>
          </div>

          <div class="flex-1 overflow-y-auto p-6 space-y-6">
            <div class="space-y-2">
              <label class="text-[9px] font-black uppercase text-slate-400 ml-4">Nom de l'équipe</label>
              <input v-model="teamForm.name" type="text" placeholder="Ex: Équipe Audit Goma" class="w-full p-4 bg-slate-100 dark:bg-slate-950 border-none rounded-xl text-[11px] font-black uppercase outline-none focus:ring-2 focus:ring-green-600 shadow-inner" />
            </div>

            <div class="space-y-2">
              <label class="text-[9px] font-black uppercase text-slate-400 ml-4">Service compétent</label>
              <select v-model="teamForm.service" class="w-full p-4 bg-slate-100 dark:bg-slate-950 border-none rounded-xl text-[11px] font-black uppercase outline-none focus:ring-2 focus:ring-green-600">
                <option value="">Sélectionner...</option>
                <option value="Audit">Audit</option>
                <option value="Conseil">Conseil</option>
                <option value="Formation">Formation</option>
                <option value="Installation">Installation</option>
                <option value="Maintenance">Maintenance</option>
                <option value="Inspection">Inspection</option>
              </select>
            </div>

            <div class="space-y-3">
              <div class="flex justify-between items-center">
                <label class="text-[9px] font-black uppercase text-slate-400">Membres de l'équipe ({{ teamForm.members.length }})</label>
                <button @click="addMember" class="text-[9px] font-black uppercase text-green-600 hover:underline">+ Ajouter membre</button>
              </div>
              <div class="space-y-2">
                <div v-for="(member, idx) in teamForm.members" :key="idx" class="flex items-center gap-2 bg-slate-100 dark:bg-slate-950 p-3 rounded-xl">
                  <div class="w-8 h-8 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center text-[8px] font-black text-slate-500">
                    {{ member.name ? member.name.split(' ').map(n => n[0]).join('') : '?' }}
                  </div>
                  <input v-model="member.name" type="text" placeholder="Nom complet" class="flex-1 bg-transparent border-none text-[10px] font-black uppercase outline-none" />
                  <select v-model="member.role" class="bg-transparent border-none text-[9px] font-black uppercase outline-none text-blue-500">
                    <option value="Chef">Chef</option>
                    <option value="Technicien">Technicien</option>
                    <option value="Assistant">Assistant</option>
                    <option value="Expert">Expert</option>
                    <option value="Support">Support</option>
                  </select>
                  <button @click="removeMember(idx)" class="text-slate-400 hover:text-red-500"><X class="w-4 h-4" /></button>
                </div>
              </div>
            </div>
          </div>

          <div class="p-6 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-4 bg-green-50 dark:bg-green-900/20">
            <button @click="showTeamModal = false" class="px-6 py-3 text-[10px] font-black uppercase text-slate-400 hover:text-slate-600">Annuler</button>
            <button @click="saveTeam" class="px-10 py-4 bg-green-600 text-white rounded-xl text-[10px] font-black uppercase shadow-2xl hover:bg-green-700">Enregistrer l'équipe</button>
          </div>
        </div>
      </div>

    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, reactive, computed } from 'vue';
import AdminLayout from '@/components/layout/AdminLayout.vue';
import {
  Building2, MapPin, CheckCircle2, FileCheck, FileWarning, Edit3, Trash2, Handshake, Search, Plus, X, Building, Users
} from 'lucide-vue-next';

const activeTab = ref('external')
const searchQuery = ref('')
const selectedSub = ref(null)
const showAddModal = ref(false)
const showTeamModal = ref(false)

// External Subcontractors
const externalSubs = ref([
  { id: 'SUB-1209', name: 'Trans-Kivu Logistiques', city: 'Goma, RDC', contact: 'contact@transkivu.cd', services: [{ id: '1', name: 'Fret Lourd' }, { id: '2', name: 'Dédouanement' }], modalities: 'Paiement J+30', status: 'actif', contractFile: 'contrat-2024.pdf' },
  { id: 'SUB-3301', name: 'Vision Secure SARL', city: 'Kinshasa, RDC', contact: 'admin@vision-secure.cd', services: [{ id: '3', name: 'Surveillance' }, { id: '4', name: 'Escorte' }], modalities: 'Mensuel', status: 'actif', contractFile: null },
  { id: 'SUB-4502', name: 'Congo Tech Services', city: 'Bukavu, RDC', contact: 'info@congotech.cd', services: [{ id: '5', name: 'Maintenance IT' }], modalities: 'Forfait', status: 'inactif', contractFile: null }
])

// Internal Teams
const internalTeams = ref([
  { id: 1, name: 'Équipe Audit Nord-Kivu', service: 'Audit', members: [
    { id: 1, name: 'Jean-Pierre M', role: 'Chef' },
    { id: 2, name: 'Marie L', role: 'Expert' },
    { id: 3, name: 'Paul K', role: 'Technicien' }
  ]},
  { id: 2, name: 'Équipe Installation Goma', service: 'Installation', members: [
    { id: 4, name: 'Marc B', role: 'Chef' },
    { id: 5, name: 'Alain M', role: 'Technicien' },
    { id: 6, name: 'Joseph K', role: 'Assistant' },
    { id: 7, name: 'Pierre L', role: 'Support' }
  ]},
  { id: 3, name: 'Équipe Conseil Management', service: 'Conseil', members: [
    { id: 8, name: 'Dr. Françoise M', role: 'Expert' },
    { id: 9, name: 'Robert K', role: 'Chef' }
  ]}
])

const form = reactive({
  id: null, name: '', city: '', contact: '', services: [], modalities: '', status: 'actif', contractFile: null
})

const teamForm = reactive({
  id: null, name: '', service: '', members: []
})

const filteredExternal = computed(() => {
  if (!searchQuery.value) return externalSubs.value
  return externalSubs.value.filter(s => s.name.toLowerCase().includes(searchQuery.value.toLowerCase()) || s.city.toLowerCase().includes(searchQuery.value.toLowerCase()))
})

const addService = () => { form.services.push({ id: Date.now().toString(), name: '' }) }
const removeService = (idx) => { form.services.splice(idx, 1) }

const saveSubcontractor = () => {
  if (!form.name || !form.city) return alert('Nom et ville obligatoires')
  if (form.id) {
    const idx = externalSubs.value.findIndex(s => s.id === form.id)
    if (idx !== -1) externalSubs.value[idx] = { ...form }
  } else {
    externalSubs.value.push({ ...form, id: `SUB-${Date.now()}` })
  }
  resetForm()
  showAddModal.value = false
}

const editSub = (sub) => { Object.assign(form, JSON.parse(JSON.stringify(sub))); showAddModal.value = true }
const deleteSub = (id) => { if (confirm('Supprimer ?')) externalSubs.value = externalSubs.value.filter(s => s.id !== id) }
const resetForm = () => { Object.assign(form, { id: null, name: '', city: '', contact: '', services: [], modalities: '', status: 'actif', contractFile: null }) }

// Team functions
const openTeamModal = (team = null) => {
  if (team) {
    Object.assign(teamForm, JSON.parse(JSON.stringify(team)))
  } else {
    Object.assign(teamForm, { id: null, name: '', service: '', members: [] })
  }
  showTeamModal.value = true
}

const editTeam = (team) => { openTeamModal(team) }
const deleteTeam = (id) => { if (confirm('Supprimer cette équipe ?')) internalTeams.value = internalTeams.value.filter(t => t.id !== id) }

const addMember = () => { teamForm.members.push({ id: Date.now(), name: '', role: 'Technicien' }) }
const removeMember = (idx) => { teamForm.members.splice(idx, 1) }

const saveTeam = () => {
  if (!teamForm.name || !teamForm.service || teamForm.members.length === 0) return alert('Nom, service et membres obligatoires')
  if (teamForm.id) {
    const idx = internalTeams.value.findIndex(t => t.id === teamForm.id)
    if (idx !== -1) internalTeams.value[idx] = { ...teamForm }
  } else {
    internalTeams.value.push({ ...teamForm, id: Date.now() })
  }
  showTeamModal.value = false
}
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 5px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 20px; }
.animate-in { animation: fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
.slide-up { animation: slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
.pulse { animation: pulse-ring 2s infinite; }
@keyframes pulse-ring { 0% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.5); opacity: 0.5; } 100% { transform: scale(1); opacity: 1; } }
</style>