<template>
  <AdminLayout>
    <div class="px-6 py-10 space-y-4 bg-gray-50/50 dark:bg-gray-900/50 min-h-screen transition-colors duration-300">

      <!-- HEADER WITH GLASSMORPHISM -->
      <header
        class="flex flex-col md:flex-row justify-between items-center gap-4 bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl p-6 rounded-xl border border-white/40 dark:border-white/10 shadow-xl shadow-gray-200/50 dark:shadow-none">
        <div class="flex items-center gap-4">
          <div class="relative group">
            <img src="https://api.dicebear.com/8.x/notionists-neutral/svg?seed=Felix" alt="Avatar"
              class="w-20 h-20 rounded-xl bg-white dark:bg-gray-700 border-4 border-white dark:border-gray-800 shadow-xl group-hover:rotate-3 transition-transform duration-500" />
            <div class="absolute -bottom-1 -right-1 w-6 h-6 bg-amani-accent rounded-full border-2 border-white dark:border-gray-800 flex items-center justify-center">
              <div class="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
            </div>
          </div>
          <div class="space-y-1">
            <h1 class="text-3xl font-black text-gray-900 dark:text-white tracking-tight font-poppins uppercase">Bonjour, <span class="text-amani-primary">Félix !</span></h1>
            <p class="text-gray-500 dark:text-gray-400 font-medium text-xs flex items-center gap-4">
              <span class="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded-md">Matricule: <span class="font-bold text-amani-primary">CD-NK-1402</span></span>
              <span class="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded-md">Département: <span class="font-bold text-gray-800 dark:text-gray-200">Logistique</span></span>
            </p>
          </div>
        </div>

        <div
          class="flex items-center gap-4 px-6 py-4 bg-amani-accent/10 dark:bg-amani-accent/20 rounded-xl border border-amani-accent/20 text-amani-accent shadow-lg shadow-amani-accent/5 animate-pulse-subtle">
          <BellDot class="w-6 h-6" />
          <div>
            <span class="text-[9px] font-black uppercase tracking-[0.2em] block opacity-70">Alerte Critique</span>
            <span class="text-xs font-bold">Formation X demain à 10h</span>
          </div>
        </div>
      </header>

      <div class="grid grid-cols-1 xl:grid-cols-3 gap-4">

        <div class="xl:col-span-1 space-y-4">

          <!-- WALLET CARD -->
          <div class="bg-gradient-to-br from-amani-primary to-[#2a3e7a] rounded-xl p-6 text-white shadow-xl relative overflow-hidden group">
            <div class="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform duration-700">
              <Wallet class="w-24 h-24" />
            </div>
            
            <h3 class="text-[9px] font-black uppercase text-amani-secondary mb-6 tracking-[0.3em] flex items-center gap-4">
              <Wallet class="w-4 h-4" /> Portefeuille Mensuel
            </h3>
            
            <div class="space-y-4 relative z-10">
              <div class="flex justify-between items-end border-b border-white/10 pb-4">
                <span class="text-xs font-bold text-white/60">Salaire de Base</span>
                <span class="text-xl font-black">{{ formatCurrency(1200) }}</span>
              </div>
              <div class="flex justify-between items-end border-b border-white/10 pb-4">
                <span class="text-xs font-bold text-amani-accent">Bonus & Primes (+)</span>
                <span class="text-xl font-black text-amani-accent">+ {{ formatCurrency(350) }}</span>
              </div>
              <div class="flex justify-between items-end border-b border-white/10 pb-4">
                <span class="text-xs font-bold text-red-400">Retenues (-)</span>
                <span class="text-xl font-black text-red-400">- {{ formatCurrency(115) }}</span>
              </div>
              
              <div class="mt-6 p-4 bg-white/10 backdrop-blur-md rounded-xl text-center border border-white/20 shadow-inner">
                <p class="text-[9px] font-bold text-white/50 uppercase tracking-widest mb-1">Net à payer (Prévisionnel)</p>
                <p class="text-4xl font-black text-white tracking-tighter drop-shadow-md">{{ formatCurrency(1435) }}</p>
              </div>
            </div>
            
            <div class="absolute -left-16 -bottom-16 w-48 h-48 bg-amani-accent/20 rounded-full blur-3xl group-hover:bg-amani-accent/30 transition-all duration-1000"></div>
          </div>

          <!-- USER INFORMATION BLOCK -->
          <div class="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-xl p-6 border border-white dark:border-white/10 shadow-xl shadow-gray-200/40 dark:shadow-none">
            <div class="flex items-center justify-between mb-6">
              <h3 class="text-[9px] font-black uppercase text-gray-400 dark:text-gray-500 tracking-widest flex items-center gap-4">
                <UserCircle class="w-4 h-4 text-amani-primary" /> Mon Profil
              </h3>
              <button class="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-all">
                <LogOut class="w-4 h-4" />
              </button>
            </div>
            
            <div class="space-y-4">
              <!-- Profile Photo Section -->
              <div class="flex items-center gap-4 p-3 bg-gray-100 dark:bg-gray-700/50 rounded-xl border border-dashed border-gray-300 dark:border-gray-600">
                <img src="https://api.dicebear.com/8.x/notionists-neutral/svg?seed=Felix" class="w-12 h-12 rounded-lg bg-white dark:bg-gray-800" />
                <div class="flex-1">
                  <p class="text-[10px] font-black text-gray-800 dark:text-gray-200 uppercase">Photo de Profil</p>
                  <label class="text-[9px] font-bold text-amani-primary hover:underline cursor-pointer">Changer la photo</label>
                  <input type="file" class="hidden" />
                </div>
                <Camera class="w-4 h-4 text-gray-400" />
              </div>

              <div class="grid grid-cols-1 gap-4">
                <div class="space-y-1">
                  <label class="text-[9px] font-black uppercase text-gray-400 dark:text-gray-500 px-1">Nom complet</label>
                  <input type="text" value="Félix Mbuyi" class="w-full bg-gray-100 dark:bg-gray-700/50 border-none rounded-xl px-4 py-2 text-xs font-bold text-gray-800 dark:text-white focus:ring-2 focus:ring-amani-primary/50 transition-all" />
                </div>
                
                <div class="grid grid-cols-2 gap-4">
                  <div class="space-y-1">
                    <label class="text-[9px] font-black uppercase text-gray-400 dark:text-gray-500 px-1">Téléphone</label>
                    <input type="tel" value="+243 812 345 678" class="w-full bg-gray-100 dark:bg-gray-700/50 border-none rounded-xl px-4 py-2 text-xs font-bold text-gray-800 dark:text-white focus:ring-2 focus:ring-amani-primary/50 transition-all" />
                  </div>
                  <div class="space-y-1">
                    <label class="text-[9px] font-black uppercase text-gray-400 dark:text-gray-500 px-1">Email</label>
                    <input type="email" value="felix.m@amanivision.com" class="w-full bg-gray-100 dark:bg-gray-700/50 border-none rounded-xl px-4 py-2 text-xs font-bold text-gray-800 dark:text-white focus:ring-2 focus:ring-amani-primary/50 transition-all" />
                  </div>
                </div>

                <div class="space-y-1">
                  <label class="text-[9px] font-black uppercase text-gray-400 dark:text-gray-500 px-1">Adresse Résidentielle</label>
                  <input type="text" value="12, Av. de la Paix, Gombe, Kinshasa" class="w-full bg-gray-100 dark:bg-gray-700/50 border-none rounded-xl px-4 py-2 text-xs font-bold text-gray-800 dark:text-white focus:ring-2 focus:ring-amani-primary/50 transition-all" />
                </div>

                <div class="space-y-1">
                  <label class="text-[9px] font-black uppercase text-gray-400 dark:text-gray-500 px-1">Mot de Passe</label>
                  <div class="relative">
                    <input type="password" value="password123" class="w-full bg-gray-100 dark:bg-gray-700/50 border-none rounded-xl px-4 py-2 text-xs font-bold text-gray-800 dark:text-white focus:ring-2 focus:ring-amani-primary/50 transition-all" />
                    <button class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-amani-primary">
                      <Eye class="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
              
              <button class="w-full bg-amani-primary text-white py-3 rounded-xl text-[10px] font-black uppercase hover:bg-amani-primary-hover shadow-lg shadow-amani-primary/20 transition-all active:scale-95">
                Mettre à jour mon compte
              </button>
            </div>
          </div>
        </div>

        <!-- AGENDA COLLABORATEUR -->
        <div class="xl:col-span-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-xl p-6 border border-white dark:border-white/10 shadow-xl shadow-gray-200/40 dark:shadow-none">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 bg-amani-primary/10 dark:bg-amani-primary/20 rounded-xl flex items-center justify-center">
                <CalendarDays class="w-6 h-6 text-amani-primary" />
              </div>
              <div>
                <h2 class="text-2xl font-black text-gray-900 dark:text-white tracking-tight uppercase font-poppins">Mon Agenda</h2>
                <p class="text-gray-400 dark:text-gray-500 text-xs font-medium">Semaine du 12 au 18 Mai 2024</p>
              </div>
            </div>
            <div class="flex gap-4">
              <button class="p-2 bg-gray-100 dark:bg-gray-700 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"><ChevronLeft class="w-4 h-4 text-gray-600 dark:text-gray-400" /></button>
              <button class="p-2 bg-gray-100 dark:bg-gray-700 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"><ChevronRight class="w-4 h-4 text-gray-600 dark:text-gray-400" /></button>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-5 gap-4">
            <div v-for="day in weekSchedule" :key="day.name"
              class="p-4 bg-gray-50/50 dark:bg-gray-700/30 rounded-xl border border-gray-100 dark:border-white/5 space-y-4 hover:shadow-lg dark:hover:bg-gray-700/50 transition-all">
              <div class="text-center pb-2 border-b border-gray-200/50 dark:border-white/10">
                <p class="text-[9px] font-black text-amani-primary uppercase tracking-widest">{{ day.name }}</p>
                <p class="text-2xl font-black text-gray-800 dark:text-white">{{ day.date }}</p>
              </div>

              <div class="space-y-4">
                <div v-for="slot in day.slots" :key="slot.time"
                  :class="slot.type === 'Formation' ? 'bg-amani-primary text-white shadow-lg shadow-amani-primary/20' : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 border-gray-100 dark:border-white/5'"
                  class="p-3 rounded-xl border shadow-sm flex flex-col items-center text-center transition-transform hover:scale-105">
                  <span class="text-[8px] font-bold opacity-70 mb-1">{{ slot.time }}</span>
                  <span class="text-[10px] font-black uppercase leading-tight">{{ slot.title }}</span>
                </div>
                <div v-if="!day.slots.length" class="text-center py-6">
                  <p class="text-[9px] font-bold text-gray-300 dark:text-gray-600 uppercase">Libre</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      <!-- PERFORMANCE TRACKING -->
      <div class="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-xl p-8 border border-white dark:border-white/10 shadow-2xl shadow-gray-200/40 dark:shadow-none">
        <div class="flex items-center gap-4 mb-8">
          <div class="w-16 h-16 bg-amani-accent/10 dark:bg-amani-accent/20 rounded-xl flex items-center justify-center">
            <Target class="w-8 h-8 text-amani-accent" />
          </div>
          <div>
            <h2 class="text-3xl font-black text-gray-900 dark:text-white tracking-tight uppercase font-poppins">Suivi de Performance</h2>
            <p class="text-gray-400 dark:text-gray-500 font-medium text-xs uppercase tracking-widest">Objectifs vs Réalisations</p>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div v-for="kpi in perfKPIs" :key="kpi.label"
            class="p-6 bg-gray-50/50 dark:bg-gray-700/30 rounded-xl border border-gray-100 dark:border-white/5 space-y-4 hover:border-amani-accent/30 dark:hover:bg-gray-700/50 transition-all shadow-sm">
            <div class="flex justify-between items-center">
              <span class="text-[10px] font-black uppercase text-gray-400 dark:text-gray-500 tracking-widest">{{ kpi.label }}</span>
              <span class="text-[9px] font-black text-white bg-amani-accent px-3 py-1 rounded-full shadow-lg shadow-amani-accent/20">
                Score: {{ calculateRatio(kpi.real, kpi.quota) }}%
              </span>
            </div>

            <div class="flex items-baseline gap-4">
              <span class="text-5xl font-black text-gray-900 dark:text-white tracking-tighter">{{ formatVolume(kpi.real) }}</span>
              <span class="text-lg font-bold text-gray-300 dark:text-gray-600">/ {{ formatVolume(kpi.quota) }} <span class="text-xs uppercase">{{ kpi.unit }}</span></span>
            </div>

            <div class="relative h-3 bg-gray-200 dark:bg-gray-600 rounded-xl overflow-hidden shadow-inner">
              <div class="absolute h-full bg-gradient-to-r from-amani-primary to-amani-accent transition-all duration-1500 ease-out rounded-xl"
                :style="{ width: calculateRatio(kpi.real, kpi.quota) + '%' }">
                <div class="absolute top-0 right-0 w-1.5 h-full bg-white/30 blur-sm"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- REGISTER CASES -->
      <div class="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-xl p-8 border border-white dark:border-white/10 shadow-xl shadow-gray-200/40 dark:shadow-none">
        <div class="flex items-center justify-between mb-8">
          <h3 class="text-xs font-black uppercase text-gray-400 dark:text-gray-500 tracking-widest flex items-center gap-4">
            <FileSignature class="w-5 h-5 text-amani-primary" /> Registre des Cas
          </h3>
          <button
            class="bg-amani-primary text-white px-5 py-2.5 rounded-xl text-[10px] font-black uppercase hover:bg-amani-primary-hover transition-all">
            Insérer un Cas
          </button>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div v-for="c in cases" :key="c.id"
            class="p-4 bg-gray-50/50 dark:bg-gray-700/30 rounded-xl flex items-center justify-between border border-gray-100 dark:border-white/5 hover:border-amani-primary/30 dark:hover:bg-gray-700/50 transition-all group">
            <div>
              <p class="text-xs font-black text-gray-800 dark:text-gray-200 uppercase group-hover:text-amani-primary transition-colors">{{ c.title }}</p>
              <p class="text-[9px] font-medium text-gray-400 dark:text-gray-500 mt-0.5">{{ c.date }}</p>
            </div>
            <span :class="c.type === 'Spécial' ? 'bg-amani-accent/10 text-amani-accent border-amani-accent/20' : 'bg-gray-100 dark:bg-gray-600 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-white/5'"
              class="px-3 py-1 text-[8px] font-black rounded-full uppercase border">
              {{ c.type }}
            </span>
          </div>
        </div>
      </div>

    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { BellDot, Wallet, FileSignature, CalendarDays, Target, ChevronLeft, ChevronRight, UserCircle, LogOut, Camera, Eye } from 'lucide-vue-next';
import AdminLayout from '@/components/layout/AdminLayout.vue';

// DONNÉES SIMULÉES
const cases = ref([
  { id: 1, title: 'Demande Congé Payé', date: '05 Mai 2024', type: 'Standard' },
  { id: 2, title: 'Accident Trajet (Mineur)', date: '12 Avr 2024', type: 'Spécial' },
  { id: 3, title: 'Prime Performance Q1', date: '01 Avr 2024', type: 'Standard' }
]);

const weekSchedule = ref([
  { name: 'Lun', date: '12', slots: [{ time: '10h - 12h', title: 'Formation X', type: 'Formation' }, { time: '14h - 16h', title: 'Onboarding Nouveaux', type: 'Social' }] },
  { name: 'Mar', date: '13', slots: [] },
  { name: 'Mer', date: '14', slots: [{ time: '13h - 14h', title: 'Formation Y', type: 'Formation' }] },
  { name: 'Jeu', date: '15', slots: [] },
  { name: 'Ven', date: '16', slots: [{ time: '10h - 11h', title: 'Réunion Equipe', type: 'Réunion' }] }
]);

const perfKPIs = ref([
  { label: 'Traitement Commandes', quota: 500, real: 420, unit: 'Unités' },
  { label: 'Efficacité Logistique', quota: 100, real: 105, unit: 'Min/Cmd' }
]);

const calculateRatio = (real: number, quota: number) => {
  if (!quota) return 0;
  return Math.min(Math.round((real / quota) * 100), 100);
};

const formatCurrency = (n: number) => n.toLocaleString('fr-FR', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const formatVolume = (n: number) => n.toLocaleString('fr-FR');
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #e2e8f0;
  border-radius: 10px;
}

.dark .custom-scrollbar::-webkit-scrollbar-thumb {
  background: #344054;
}

.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: #3F5EB5;
}

@keyframes pulse-subtle {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.85; transform: scale(0.98); }
}

.animate-pulse-subtle {
  animation: pulse-subtle 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

.font-poppins {
  font-family: 'Poppins', sans-serif;
}
</style>
