<template>
  <AdminLayout>
    <div class="px-6 py-10 space-y-4 bg-gray-50/50 dark:bg-gray-900/50 min-h-screen transition-colors duration-300">

      <!-- HEADER -->
      <header
        class="flex flex-col md:flex-row justify-between items-center gap-4 bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl p-6 rounded-xl border border-white/40 dark:border-white/10 shadow-xl shadow-gray-200/50 dark:shadow-none">
        <div class="flex items-center gap-4">
          <div class="w-12 h-12 bg-amani-primary/10 dark:bg-amani-primary/20 rounded-xl flex items-center justify-center">
            <CalendarRange class="w-7 h-7 text-amani-primary" />
          </div>
          <div class="space-y-1">
            <h1 class="text-3xl font-black text-gray-900 dark:text-white tracking-tight uppercase font-poppins">Work Planner</h1>
            <p class="text-gray-500 dark:text-gray-400 font-medium text-[10px] uppercase tracking-widest">Semaine du 12 au 18 • Préparation & Formations</p>
          </div>
        </div>

        <div class="flex gap-1 bg-gray-100 dark:bg-gray-700/50 p-1 rounded-xl border border-gray-200 dark:border-white/5 shadow-inner">
          <div class="px-4 py-2 text-center border-r border-gray-200 dark:border-white/10">
            <p class="text-[8px] font-black text-gray-400 uppercase tracking-widest">Heures Formation</p>
            <p class="text-lg font-black text-amani-primary">6h</p>
          </div>
          <div class="px-4 py-2 text-center">
            <p class="text-[8px] font-black text-gray-400 uppercase tracking-widest">Tâches Prévues</p>
            <p class="text-lg font-black text-gray-900 dark:text-white">12</p>
          </div>
        </div>
      </header>

      <div class="grid grid-cols-1 xl:grid-cols-12 gap-4">

        <!-- DAILY PLANNER (ASIDE) -->
        <aside class="xl:col-span-4 space-y-4">
          <div class="bg-gray-800 dark:bg-gray-800/80 rounded-xl p-6 text-white shadow-2xl relative overflow-hidden group">
            <h3 class="text-[9px] font-black uppercase text-amani-secondary mb-6 tracking-[0.2em] flex items-center gap-3">
              <Clock class="w-4 h-4 text-amani-accent" /> Préparer ma journée
            </h3>

            <div class="space-y-3 relative z-10">
              <div v-for="hour in dailyPlanner" :key="hour.time" class="flex items-center gap-3 group/item">
                <span class="text-[10px] font-black opacity-40 w-10 text-right">{{ hour.time }}</span>
                <div class="flex-1 p-2.5 rounded-xl border border-white/10 bg-white/5 group-hover/item:bg-white/10 transition-all focus-within:ring-2 focus-within:ring-amani-primary/50">
                  <input v-model="hour.task" placeholder="Ajouter une tâche..."
                    class="bg-transparent border-none p-0 text-xs font-bold w-full focus:ring-0 placeholder:text-white/20" />
                </div>
              </div>
            </div>

            <button @click="saveDailyPlan"
              class="mt-8 w-full py-4 bg-amani-primary text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-amani-primary-hover transition-all shadow-xl shadow-amani-primary/20 active:scale-95">
              Enregistrer mon planning
            </button>
            
            <div class="absolute -left-10 -bottom-10 w-32 h-32 bg-amani-accent/10 rounded-full blur-3xl"></div>
          </div>
        </aside>

        <!-- WEEK SCHEDULE (MAIN) -->
        <main class="xl:col-span-8 space-y-4">
          <div class="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-xl p-6 border border-white dark:border-white/10 shadow-xl shadow-gray-200/40 dark:shadow-none">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <h3 class="text-[9px] font-black uppercase text-gray-400 dark:text-gray-500 tracking-widest ">Horaires & Formations</h3>
              <div class="flex gap-4">
                <span class="flex items-center gap-2 text-[8px] font-black uppercase text-amani-primary">
                  <span class="w-2 h-2 bg-amani-primary rounded-full animate-pulse"></span> Formation
                </span>
                <span class="flex items-center gap-2 text-[8px] font-black uppercase text-amani-accent">
                  <span class="w-2 h-2 bg-amani-accent rounded-full"></span> Socialisation
                </span>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-5 gap-4">
              <div v-for="day in weekSchedule" :key="day.name"
                class="relative bg-gray-50/50 dark:bg-gray-900/30 rounded-xl border border-gray-100 dark:border-white/5 overflow-hidden group hover:bg-white dark:hover:bg-gray-700/50 transition-all">
                <div class="p-4 text-center border-b border-gray-200/50 dark:border-white/10 bg-white/50 dark:bg-gray-800/50">
                  <p class="text-[9px] font-black text-gray-400 uppercase tracking-widest">{{ day.name }}</p>
                  <p class="text-2xl font-black text-gray-800 dark:text-white">{{ day.date }}</p>
                </div>

                <div class="p-3 space-y-3">
                  <div v-for="slot in day.slots" :key="slot.title"
                    class="p-3 rounded-xl shadow-sm border-l-4 transition-all hover:scale-[1.02]" :class="getSlotStyle(slot.type)">
                    <p class="text-[8px] font-black uppercase opacity-70">{{ slot.time }}</p>
                    <p class="text-[10px] font-black uppercase leading-tight mt-1">{{ slot.title }}</p>
                    <div v-if="slot.type === 'Formation'" class="mt-2 flex items-center gap-1 opacity-70">
                      <BookOpen class="w-3 h-3" />
                      <span class="text-[7px] font-bold uppercase">Salle 4 / Zoom</span>
                    </div>
                  </div>
                  <div v-if="!day.slots.length" class="text-center py-6">
                    <p class="text-[8px] font-black text-gray-300 dark:text-gray-600 uppercase">Repos</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- FOCUS BOX -->
          <div class="bg-gradient-to-r from-amani-accent to-[#fb8c66] rounded-xl p-6 text-white flex flex-col md:flex-row justify-between items-center gap-6 shadow-xl shadow-amani-accent/20">
            <div class="space-y-1">
              <h4 class="text-lg font-black uppercase tracking-tight text-white/90">Focus de la Semaine</h4>
              <p class="text-xs font-bold opacity-80">Réaliser 120 contrôles qualité (Actuellement : 84)</p>
            </div>
            <div class="flex items-center gap-6">
              <div class="text-right">
                <p class="text-[9px] font-black uppercase opacity-60">Progression Quota</p>
                <p class="text-3xl font-black tracking-tighter">70%</p>
              </div>
              <div class="w-16 h-16 rounded-xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center shadow-inner group cursor-help">
                <Target class="w-8 h-8 text-white group-hover:scale-110 transition-transform" />
              </div>
            </div>
          </div>
        </main>

      </div>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { CalendarRange, Clock, BookOpen, Target } from 'lucide-vue-next';
import AdminLayout from '@/components/layout/AdminLayout.vue';

const dailyPlanner = ref([
  { time: '08:00', task: 'Briefing équipe' },
  { time: '09:00', task: 'Analyse des rapports Q1' },
  { time: '10:00', task: '' },
  { time: '11:00', task: '' },
  { time: '12:00', task: 'Déjeuner client' },
  { time: '13:00', task: '' },
  { time: '14:00', task: '' },
  { time: '15:00', task: 'Check-up logistique' },
]);

const weekSchedule = ref([
  {
    name: 'Lundi', date: '12', slots: [
      { time: '10h - 12h', title: 'Formation X', type: 'Formation' },
      { time: '13h - 14h', title: 'Formation Y', type: 'Formation' }
    ]
  },
  {
    name: 'Mardi', date: '13', slots: [
      { time: '13h - 14h', title: 'Formation Y', type: 'Formation' },
      { time: '15h - 16h', title: 'Socialisation', type: 'Social' }
    ]
  },
  {
    name: 'Mercredi', date: '14', slots: [
      { time: '09h - 11h', title: 'Atelier Stratégie', type: 'Tâche' }
    ]
  },
  {
    name: 'Jeudi', date: '15', slots: [
      { time: '10h - 12h', title: 'Formation X', type: 'Formation' }
    ]
  },
  {
    name: 'Vendredi', date: '16', slots: [
      { time: '14h - 17h', title: 'Clôture Hebdomadaire', type: 'Tâche' }
    ]
  }
]);

const getSlotStyle = (type: string) => {
  switch (type) {
    case 'Formation': return 'bg-amani-primary text-white border-white/20 shadow-lg shadow-amani-primary/20';
    case 'Social': return 'bg-amani-accent text-white border-white/20 shadow-lg shadow-amani-accent/20';
    default: return 'bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 border-gray-100 dark:border-white/5';
  }
};

const saveDailyPlan = () => {
  alert('Planning quotidien enregistré avec succès !');
};
</script>

<style scoped>
.font-poppins {
  font-family: 'Poppins', sans-serif;
}
input:focus {
  outline: none;
}
</style>
