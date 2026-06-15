<template>
  <AdminLayout>
    <div class="p-6 space-y-8 animate-in fade-in duration-700 font-inter text-amani-neutral dark:text-slate-100 pb-20">

      <!-- HEADER SECTION -->
      <div class="relative group">
        <div
          class="absolute -inset-1 bg-gradient-to-r from-amani-primary to-amani-accent rounded-xl blur opacity-10 group-hover:opacity-20 transition duration-1000">
        </div>
        <div
          class="relative bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl p-6 rounded-xl border border-white dark:border-slate-800 shadow-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6 overflow-hidden">
          <div class="absolute top-0 right-0 w-64 h-64 bg-amani-primary/5 rounded-xl -mr-32 -mt-32 transition-transform group-hover:scale-110 duration-1000"></div>

          <div class="flex items-center gap-6 relative z-10">
            <div
              class="p-5 bg-amani-primary text-white rounded-xl shadow-2xl rotate-3 group-hover:rotate-0 transition-transform duration-500 flex items-center justify-center">
              <Percent class="w-8 h-8 drop-shadow-lg" />
            </div>
            <div>
              <h1
                class="text-3xl font-black uppercase tracking-tighter text-amani-primary dark:text-white leading-none font-poppins">
                Paramétrage des <span class="text-amani-accent">Commissions</span>
              </h1>
              <p class="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-3 flex items-center gap-2">
                <span class="w-2 h-2 bg-amani-accent rounded-full animate-pulse"></span>
                Règles & Taux de Commissionnement
              </p>
            </div>
          </div>

          <div class="flex gap-3 relative z-10">
            <button @click="showRateConfigModal = true"
              class="px-6 py-4 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl text-[11px] font-black uppercase hover:bg-slate-200 dark:hover:bg-slate-700 transition-all flex items-center gap-3">
              <Settings class="w-5 h-5" /> Configurer Taux
            </button>
            <button @click="openAddModal"
              class="px-8 py-4 bg-amani-primary text-white rounded-xl text-[11px] font-black uppercase hover:bg-amani-primary/90 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-amani-primary/20 flex items-center gap-3 font-poppins">
              <Plus class="w-5 h-5" /> Nouvelle Règle
            </button>
          </div>
        </div>
      </div>

      <!-- TABS -->
      <div class="flex gap-2 border-b border-slate-200 dark:border-slate-700 pb-2">
        <button @click="activeTab = 'rules'" :class="activeTab === 'rules' ? 'bg-amani-primary text-white' : 'text-slate-400 hover:text-slate-600'"
          class="px-6 py-3 rounded-t-xl text-xs font-black uppercase transition-all">Règles de Commission</button>
        <button @click="activeTab = 'config'" :class="activeTab === 'config' ? 'bg-amani-primary text-white' : 'text-slate-400 hover:text-slate-600'"
          class="px-6 py-3 rounded-t-xl text-xs font-black uppercase transition-all">Configuration des Taux</button>
      </div>

      <!-- TAB: RULES -->
      <div v-if="activeTab === 'rules'" class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- TABLE / LIST CONTENT -->
        <div
          class="lg:col-span-2 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-2xl min-h-[500px] flex flex-col p-6 relative overflow-hidden group">
          <div class="absolute inset-0 bg-amani-primary/[0.02] opacity-0 group-hover:opacity-100 transition-opacity"></div>
          
          <div class="flex justify-between items-center mb-8 relative z-10">
            <h3 class="text-xl font-black uppercase tracking-tighter text-amani-primary dark:text-white font-poppins">
              Règles de Commission
            </h3>
            <div class="flex gap-2">
              <input v-model="searchQuery" type="text" placeholder="Rechercher..."
                class="px-4 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs font-black uppercase outline-none border border-slate-100 dark:border-slate-700" />
            </div>
          </div>

          <!-- TABLE -->
          <div class="relative z-10 overflow-x-auto flex-1">
            <table class="w-full text-left">
              <thead>
                <tr class="text-[10px] font-black uppercase text-slate-400 border-b border-slate-100 dark:border-slate-700">
                  <th class="py-4 px-4">Service</th>
                  <th class="py-4 px-4">Type</th>
                  <th class="py-4 px-4">Valeur</th>
                  <th class="py-4 px-4">Bénéficiaire</th>
                  <th class="py-4 px-4">Statut</th>
                  <th class="py-4 px-4">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-50 dark:divide-slate-800">
                <tr v-for="rule in filteredRules" :key="rule.id" 
                  class="group/row hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all">
                  <td class="py-4 px-4">
                    <div class="flex items-center gap-2">
                      <Wrench class="w-4 h-4 text-amani-accent" />
                      <span class="text-sm font-black text-slate-800 dark:text-white uppercase">{{ rule.serviceName }}</span>
                    </div>
                  </td>
                  <td class="py-4 px-4">
                    <span :class="rule.type === 'percentage' ? 'bg-blue-100 text-blue-600' : 'bg-orange-100 text-orange-600'"
                      class="px-3 py-1 rounded-full text-[9px] font-black uppercase">
                      {{ rule.type === 'percentage' ? 'Pourcentage' : 'Forfait' }}
                    </span>
                  </td>
                  <td class="py-4 px-4">
                    <span class="text-sm font-black text-amani-primary">
                      {{ rule.type === 'percentage' ? `${rule.value}%` : `${rule.value} $` }}
                    </span>
                  </td>
                  <td class="py-4 px-4">
                    <span class="text-xs font-black text-slate-700 dark:text-slate-300 uppercase">{{ rule.agent }}</span>
                  </td>
                  <td class="py-4 px-4">
                    <span :class="rule.status === 'Actif' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'"
                      class="px-3 py-1 rounded-full text-[9px] font-black uppercase">
                      {{ rule.status }}
                    </span>
                  </td>
                  <td class="py-4 px-4">
                    <div class="flex gap-2">
                      <button @click="duplicateRule(rule)" title="Dupliquer" class="p-2 hover:bg-amani-primary/10 rounded-lg transition-colors">
                        <Copy class="w-4 h-4 text-slate-400" />
                      </button>
                      <button @click="editRule(rule)" class="p-2 hover:bg-amani-primary/10 rounded-lg transition-colors">
                        <Edit class="w-4 h-4 text-slate-400" />
                      </button>
                      <button @click="deleteRule(rule.id)" class="p-2 hover:bg-red-100 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                        <Trash2 class="w-4 h-4 text-red-400" />
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>

            <div v-if="filteredRules.length === 0"
              class="flex flex-col items-center justify-center py-16 text-slate-300">
              <ShieldAlert class="w-16 h-16 mb-4 opacity-30" />
              <p class="text-xs font-black uppercase tracking-widest opacity-50">Aucune règle trouvée</p>
            </div>
          </div>
        </div>

        <!-- SIDEBAR / STATS -->
        <div class="space-y-8">
          <div
            class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-2xl p-8 relative overflow-hidden group">
            <div class="absolute -right-4 -top-4 w-24 h-24 bg-amani-primary/5 rounded-xl group-hover:scale-150 transition-transform duration-1000"></div>
            
            <h4 class="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] mb-8 flex items-center gap-3">
              <div class="w-6 h-1 bg-amani-accent rounded-xl"></div>
              Taux de Commission
            </h4>
            
            <ul class="space-y-6">
              <li v-for="rate in rates" :key="rate.id"
                class="flex items-center justify-between group/item p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all border border-transparent hover:border-slate-100 dark:hover:border-slate-700">
                <div class="text-left">
                  <span class="text-sm font-black text-amani-primary dark:text-white uppercase tracking-tighter">{{ rate.name }}</span>
                  <p class="text-[9px] text-slate-400 mt-1">{{ rate.description }}</p>
                </div>
                <div class="text-right">
                  <span
                    class="px-3 py-1.5 bg-amani-primary/10 text-amani-primary dark:text-amani-accent rounded-xl text-[10px] font-black uppercase tracking-widest border border-amani-primary/10 block">
                    {{ rate.value }}{{ rate.type === 'percentage' ? '%' : ' $' }}
                  </span>
                </div>
              </li>
            </ul>
          </div>

          <div
            class="bg-amani-primary p-8 rounded-xl shadow-2xl shadow-amani-primary/30 relative overflow-hidden group">
            <div class="absolute -left-8 -bottom-8 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-1000"></div>
            
            <p class="text-[10px] font-black text-blue-300/50 uppercase tracking-[0.3em] mb-6 relative z-10">Note Systémique</p>
            <div class="flex gap-4 items-start relative z-10">
               <div class="p-3 bg-white/10 rounded-xl text-white">
                  <Info class="w-5 h-5" />
               </div>
               <p class="text-[11px] text-white/70 font-medium leading-relaxed">
                  Le système de commission permet une rémunération motivante basée sur les performances et le volume de vente.
               </p>
            </div>
          </div>
        </div>
      </div>

      <!-- TAB: CONFIG -->
      <div v-if="activeTab === 'config'" class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div class="lg:col-span-2 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-2xl p-6">
          <div class="flex justify-between items-center mb-8">
            <h3 class="text-xl font-black uppercase tracking-tighter text-amani-primary dark:text-white font-poppins">
              Liste des Taux
            </h3>
            <button @click="openRateModal()"
              class="px-6 py-3 bg-amani-primary text-white rounded-xl text-xs font-black uppercase hover:bg-amani-primary/90 transition-all flex items-center gap-2">
              <Plus class="w-4 h-4" /> Nouveau Taux
            </button>
          </div>

          <div class="space-y-4">
            <div v-for="rate in rates" :key="rate.id"
              class="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-700 flex items-center justify-between group">
              <div class="flex items-center gap-4">
                <div class="w-12 h-12 bg-amani-accent/10 rounded-xl flex items-center justify-center">
                  <Percent class="w-6 h-6 text-amani-accent" />
                </div>
                <div>
                  <h4 class="text-sm font-black uppercase text-slate-800 dark:text-white">{{ rate.name }}</h4>
                  <p class="text-[10px] text-slate-400 mt-1">{{ rate.description }}</p>
                </div>
              </div>
              <div class="flex items-center gap-4">
                <div class="text-right">
                  <p class="text-lg font-black text-amani-accent">{{ rate.value }}{{ rate.type === 'percentage' ? '%' : ' $' }}</p>
                  <p class="text-[10px] text-slate-400 uppercase">{{ rate.type === 'percentage' ? 'Pourcentage' : 'Forfait' }}</p>
                </div>
                <button @click="openRateModal(rate)" class="p-3 hover:bg-amani-primary/10 rounded-xl transition-colors">
                  <Edit class="w-4 h-4 text-slate-400" />
                </button>
                <button @click="deleteRate(rate.id)" class="p-3 hover:bg-red-100 dark:hover:bg-red-900/20 rounded-xl transition-colors">
                  <Trash2 class="w-4 h-4 text-red-400" />
                </button>
              </div>
            </div>

            <div v-if="rates.length === 0" class="text-center py-12 text-slate-300">
              <Percent class="w-16 h-16 mx-auto mb-4 opacity-30" />
              <p class="text-xs font-black uppercase tracking-widest opacity-50">Aucun taux configuré</p>
            </div>
          </div>
        </div>

        <!-- Default Rate Setting -->
        <div class="space-y-6">
          <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-2xl p-8">
            <h4 class="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] mb-6 flex items-center gap-3">
              <div class="w-6 h-1 bg-amani-accent rounded-xl"></div>
              Taux par Défaut
            </h4>
            <p class="text-xs text-slate-500 mb-6">Ce taux sera automatiquement sélectionné lors de la création d'une nouvelle règle.</p>
            
            <div class="space-y-3">
              <button v-for="rate in rates" :key="rate.id" @click="defaultRateId = rate.id"
                :class="defaultRateId === rate.id ? 'bg-amani-primary text-white border-amani-primary' : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-transparent'"
                class="w-full p-4 rounded-xl border-2 transition-all flex items-center justify-between">
                <span class="text-xs font-black uppercase">{{ rate.name }}</span>
                <div v-if="defaultRateId === rate.id" class="w-4 h-4 bg-white rounded-full flex items-center justify-center">
                  <Check class="w-2 h-2 text-amani-primary" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- MODAL: ADD/EDIT RULE -->
      <div v-if="showAddModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/50 backdrop-blur-sm" @click="closeModal"></div>
        <div class="relative bg-white dark:bg-slate-900 rounded-2xl shadow-3xl w-full max-w-lg p-8 animate-in zoom-in-95 duration-300 max-h-[90vh] overflow-y-auto">
          
          <div class="flex justify-between items-center mb-8">
            <h3 class="text-2xl font-black uppercase tracking-tighter text-amani-primary">
              {{ editingRule ? 'Modifier' : 'Nouvelle' }} Règle
            </h3>
            <button @click="closeModal" class="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors">
              <X class="w-6 h-6 text-slate-400" />
            </button>
          </div>

          <form @submit.prevent="saveRule" class="space-y-6">
            <!-- Service Selection -->
            <div>
              <label class="block text-[10px] font-black uppercase text-slate-400 mb-3 tracking-widest">Service</label>
              <select v-model="ruleForm.serviceId" required
                class="w-full px-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-sm font-black uppercase outline-none focus:ring-4 focus:ring-amani-primary/5 focus:border-amani-primary transition-all">
                <option value="">Sélectionner un service</option>
                <option v-for="service in services" :key="service.id" :value="service.id">
                  {{ service.name }}
                </option>
              </select>
            </div>

            <!-- Type Selection -->
            <div>
              <label class="block text-[10px] font-black uppercase text-slate-400 mb-3 tracking-widest">Type de Commission</label>
              <div class="grid grid-cols-2 gap-3">
                <button type="button" @click="ruleForm.type = 'percentage'"
                  :class="ruleForm.type === 'percentage' ? 'bg-amani-primary text-white border-amani-primary' : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-transparent'"
                  class="p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2">
                  <Percent class="w-6 h-6" />
                  <span class="text-xs font-black uppercase">Pourcentage</span>
                </button>
                <button type="button" @click="ruleForm.type = 'fixed'"
                  :class="ruleForm.type === 'fixed' ? 'bg-amani-primary text-white border-amani-primary' : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-transparent'"
                  class="p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2">
                  <DollarSign class="w-6 h-6" />
                  <span class="text-xs font-black uppercase">Forfait</span>
                </button>
              </div>
            </div>

            <!-- Value Input -->
            <div>
              <label class="block text-[10px] font-black uppercase text-slate-400 mb-3 tracking-widest">
                Valeur {{ ruleForm.type === 'percentage' ? '(%)' : '($)' }}
              </label>
              <input v-model.number="ruleForm.value" type="number" required
                class="w-full px-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-sm font-black uppercase outline-none focus:ring-4 focus:ring-amani-primary/5 focus:border-amani-primary transition-all"
                placeholder="0" />
            </div>

            <!-- Agent/Role / Beneficiary -->
            <div>
              <label class="block text-[10px] font-black uppercase text-slate-400 mb-3 tracking-widest">Bénéficiaire</label>
              <ClientSelector 
                v-model="ruleForm.agent" 
                :clients="clients" 
                @created="handleClientCreated"
              />
            </div>

            <!-- Status -->
            <div>
              <label class="block text-[10px] font-black uppercase text-slate-400 mb-3 tracking-widest">Statut</label>
              <select v-model="ruleForm.status"
                class="w-full px-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-sm font-black uppercase outline-none focus:ring-4 focus:ring-amani-primary/5 focus:border-amani-primary transition-all">
                <option value="Actif">Actif</option>
                <option value="Inactif">Inactif</option>
              </select>
            </div>

            <!-- Actions -->
            <div class="flex gap-4 pt-4">
              <button type="button" @click="closeModal"
                class="flex-1 py-4 bg-slate-100 dark:bg-slate-800 text-slate-400 rounded-xl text-xs font-black uppercase transition-all hover:bg-slate-200 dark:hover:bg-slate-700">
                Annuler
              </button>
              <button type="submit"
                class="flex-1 py-4 bg-amani-primary text-white rounded-xl text-xs font-black uppercase shadow-xl shadow-amani-primary/20 hover:bg-amani-primary/90 transition-all">
                Enregistrer
              </button>
            </div>
          </form>

        </div>
      </div>

      <!-- MODAL: ADD/EDIT RATE -->
      <div v-if="showRateConfigModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/50 backdrop-blur-sm" @click="showRateConfigModal = false"></div>
        <div class="relative bg-white dark:bg-slate-900 rounded-2xl shadow-3xl w-full max-w-lg p-8 animate-in zoom-in-95 duration-300">
          
          <div class="flex justify-between items-center mb-8">
            <h3 class="text-2xl font-black uppercase tracking-tighter text-amani-primary">
              {{ editingRate ? 'Modifier' : 'Nouveau' }} Taux
            </h3>
            <button @click="showRateConfigModal = false" class="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors">
              <X class="w-6 h-6 text-slate-400" />
            </button>
          </div>

          <form @submit.prevent="saveRate" class="space-y-6">
            <!-- Rate Name -->
            <div>
              <label class="block text-[10px] font-black uppercase text-slate-400 mb-3 tracking-widest">Nom du Taux</label>
              <input v-model="rateForm.name" type="text" required placeholder="Ex: Standard, Premium, Partenaires"
                class="w-full px-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-sm font-black uppercase outline-none focus:ring-4 focus:ring-amani-primary/5 focus:border-amani-primary transition-all" />
            </div>

            <!-- Type -->
            <div>
              <label class="block text-[10px] font-black uppercase text-slate-400 mb-3 tracking-widest">Type</label>
              <select v-model="rateForm.type" required
                class="w-full px-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-sm font-black uppercase outline-none focus:ring-4 focus:ring-amani-primary/5 focus:border-amani-primary transition-all">
                <option value="percentage">Pourcentage (%)</option>
                <option value="fixed">Forfait (Fixe)</option>
              </select>
            </div>

            <!-- Value -->
            <div>
              <label class="block text-[10px] font-black uppercase text-slate-400 mb-3 tracking-widest">Valeur</label>
              <input v-model.number="rateForm.value" type="number" required placeholder="0"
                class="w-full px-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-sm font-black uppercase outline-none focus:ring-4 focus:ring-amani-primary/5 focus:border-amani-primary transition-all" />
            </div>

            <!-- Description -->
            <div>
              <label class="block text-[10px] font-black uppercase text-slate-400 mb-3 tracking-widest">Description</label>
              <textarea v-model="rateForm.description" rows="3" placeholder="Description du taux..."
                class="w-full px-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-sm font-black uppercase outline-none focus:ring-4 focus:ring-amani-primary/5 focus:border-amani-primary transition-all"></textarea>
            </div>

            <!-- Actions -->
            <div class="flex gap-4 pt-4">
              <button type="button" @click="showRateConfigModal = false"
                class="flex-1 py-4 bg-slate-100 dark:bg-slate-800 text-slate-400 rounded-xl text-xs font-black uppercase transition-all hover:bg-slate-200 dark:hover:bg-slate-700">
                Annuler
              </button>
              <button type="submit"
                class="flex-1 py-4 bg-amani-primary text-white rounded-xl text-xs font-black uppercase shadow-xl shadow-amani-primary/20 hover:bg-amani-primary/90 transition-all">
                Enregistrer
              </button>
            </div>
          </form>

        </div>
      </div>

    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref, computed, reactive } from 'vue';
import AdminLayout from '@/components/layout/AdminLayout.vue';
import ClientSelector from '@/components/marketing/ClientSelector.vue';
import { Percent, Plus, ShieldAlert, TrendingUp, Edit, Trash2, CheckCircle, XCircle, DollarSign, X, Settings, Check, Copy, Wrench, Info } from 'lucide-vue-next';

const activeTab = ref('rules');
const pageTitle = ref('Commissions');

const services = ref([
  { id: 1, name: 'Conseil en Stratégie' },
  { id: 2, name: 'Audit Marketing' },
  { id: 3, name: 'Formation Leadership' },
  { id: 4, name: 'Gestion de Projet' },
  { id: 5, name: 'Installation Panneaux' },
  { id: 6, name: 'Maintenance Préventive' },
]);

const defaultRateId = ref('RATE-003');

const rates = ref([
  { id: 'RATE-001', name: 'Standard', type: 'percentage', value: 5, description: 'Taux standard pour tous les agents' },
  { id: 'RATE-002', name: 'Premium', type: 'percentage', value: 10, description: 'Taux majoré pour clients premium' },
  { id: 'RATE-003', name: 'Partenaires', type: 'percentage', value: 15, description: 'Commission partenaires stratégiques' }
]);

const commissionRules = ref([
  { id: 1, serviceId: 2, serviceName: 'Audit Marketing', type: 'percentage', value: 12.5, agent: 'Senior Partner', status: 'Actif' },
  { id: 2, serviceId: 1, serviceName: 'Conseil en Stratégie', type: 'fixed', value: 1500, agent: 'Consultant Lead', status: 'Actif' },
  { id: 3, serviceId: 3, serviceName: 'Formation Leadership', type: 'percentage', value: 8, agent: 'RH Coach', status: 'Inactif' },
  { id: 4, serviceId: 4, serviceName: 'Gestion de Projet', type: 'percentage', value: 7, agent: 'Chef de Projet', status: 'Actif' }
]);

const searchQuery = ref('');
const showAddModal = ref(false);
const showRateConfigModal = ref(false);
const editingRule = ref(false);
const editingRate = ref(false);

const clients = ref([
  { id: 'CLI-001', name: 'Global Tech Solutions', city: 'Goma' },
  { id: 'CLI-002', name: 'Jean-Pierre Amisi', city: 'Bukavu' },
  { id: 'CLI-003', name: 'Hôtel Résidence', city: 'Kinshasa' }
]);

const handleClientCreated = (newClient: any) => {
  clients.value.push(newClient);
  ruleForm.agent = newClient.name; // Beneficial can be the name
};

const ruleForm = reactive({
  id: null as number | null,
  serviceId: '',
  type: 'percentage' as 'percentage' | 'fixed',
  value: 0,
  agent: '',
  status: 'Actif'
});

const rateForm = reactive({
  id: '',
  name: '',
  type: 'percentage' as 'percentage' | 'fixed',
  value: 0,
  description: ''
});

const filteredRules = computed(() => {
  if (!searchQuery.value) return commissionRules.value;
  return commissionRules.value.filter(rule =>
    rule.serviceName.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
    rule.agent.toLowerCase().includes(searchQuery.value.toLowerCase())
  );
});

const resetRuleForm = () => {
  ruleForm.id = null;
  ruleForm.serviceId = '';
  ruleForm.type = 'percentage';
  ruleForm.value = 0;
  ruleForm.agent = '';
  ruleForm.status = 'Actif';
  editingRule.value = false;
  
  const defaultRate = rates.value.find(r => r.id === defaultRateId.value);
  if (defaultRate) {
    ruleForm.value = defaultRate.value;
  }
};

const resetRateForm = () => {
  rateForm.id = '';
  rateForm.name = '';
  rateForm.type = 'percentage';
  rateForm.value = 0;
  rateForm.description = '';
  editingRate.value = false;
};

const closeModal = () => {
  showAddModal.value = false;
  resetRuleForm();
};

const openAddModal = () => {
  resetRuleForm();
  showAddModal.value = true;
};

const openRateModal = (rate?: any) => {
  if (rate) {
    rateForm.id = rate.id;
    rateForm.name = rate.name;
    rateForm.type = rate.type;
    rateForm.value = rate.value;
    rateForm.description = rate.description || '';
    editingRate.value = true;
  } else {
    resetRateForm();
  }
  showRateConfigModal.value = true;
};

const editRule = (rule: any) => {
  ruleForm.id = rule.id;
  ruleForm.serviceId = rule.serviceId;
  ruleForm.type = rule.type;
  ruleForm.value = rule.value;
  ruleForm.agent = rule.agent;
  ruleForm.status = rule.status;
  editingRule.value = true;
  showAddModal.value = true;
};

const deleteRule = (id: number) => {
  if (confirm('Êtes-vous sûr de vouloir supprimer cette règle ?')) {
    commissionRules.value = commissionRules.value.filter(r => r.id !== id);
  }
};

const deleteRate = (id: string) => {
  if (confirm('Êtes-vous sûr de vouloir supprimer ce taux ?')) {
    rates.value = rates.value.filter(r => r.id !== id);
    if (defaultRateId.value === id) {
      defaultRateId.value = rates.value[0]?.id || '';
    }
  }
};

const duplicateRule = (rule: any) => {
  ruleForm.serviceId = rule.serviceId;
  ruleForm.type = rule.type;
  ruleForm.value = rule.value;
  ruleForm.agent = rule.agent;
  ruleForm.status = 'Actif';
  editingRule.value = false;
  showAddModal.value = true;
};

const saveRule = () => {
  const selectedService = services.value.find(s => s.id === parseInt(ruleForm.serviceId));
  
  if (!selectedService || !ruleForm.value || !ruleForm.agent) return;

  if (editingRule.value && ruleForm.id) {
    const index = commissionRules.value.findIndex(r => r.id === ruleForm.id);
    if (index !== -1) {
      commissionRules.value[index] = {
        ...commissionRules.value[index],
        serviceName: selectedService.name,
        type: ruleForm.type,
        value: ruleForm.value,
        agent: ruleForm.agent,
        status: ruleForm.status
      };
    }
  } else {
    commissionRules.value.push({
      id: Date.now(),
      serviceId: parseInt(ruleForm.serviceId),
      serviceName: selectedService.name,
      type: ruleForm.type,
      value: ruleForm.value,
      agent: ruleForm.agent,
      status: ruleForm.status
    });
  }
  
  closeModal();
};

const saveRate = () => {
  if (editingRate.value && rateForm.id) {
    const index = rates.value.findIndex(r => r.id === rateForm.id);
    if (index !== -1) {
      rates.value[index] = {
        ...rates.value[index],
        name: rateForm.name,
        type: rateForm.type,
        value: rateForm.value,
        description: rateForm.description
      };
    }
  } else {
    const newId = `RATE-${Date.now()}`;
    rates.value.push({
      id: newId,
      name: rateForm.name,
      type: rateForm.type,
      value: rateForm.value,
      description: rateForm.description
    });
    
    if (!defaultRateId.value) {
      defaultRateId.value = newId;
    }
  }
  
  showRateConfigModal.value = false;
  resetRateForm();
};
</script>

<style scoped>
.animate-in {
  animation: fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.zoom-in-95 {
  animation: zoomIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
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

@keyframes zoomIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }

  to {
    opacity: 1;
    transform: scale(1);
  }
}
</style>