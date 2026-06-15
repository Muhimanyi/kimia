<template>
  <AdminLayout>
    <div class="px-6 py-10 space-y-4 bg-gray-50/50 dark:bg-gray-900/50 min-h-screen transition-colors duration-300">

      <!-- HEADER -->
      <header
        class="flex flex-col md:flex-row justify-between items-center gap-4 bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl p-6 rounded-xl border border-white/40 dark:border-white/10 shadow-xl shadow-gray-200/50 dark:shadow-none">
        <div class="flex items-center gap-4">
          <div class="w-12 h-12 bg-amani-accent/10 dark:bg-amani-accent/20 rounded-xl flex items-center justify-center">
            <CheckCircle2 class="w-7 h-7 text-amani-accent" />
          </div>
          <div class="space-y-1">
            <h1 class="text-3xl font-black text-gray-900 dark:text-white tracking-tight uppercase font-poppins">Mes Réalisations</h1>
            <p class="text-gray-500 dark:text-gray-400 font-medium text-[10px] uppercase tracking-widest">Suivi des quotas & Planification des tâches</p>
          </div>
        </div>

        <div class="bg-white/50 dark:bg-gray-700/50 px-6 py-3 rounded-xl border border-gray-100 dark:border-white/5 flex items-center gap-4 shadow-sm">
          <div class="text-right">
            <p class="text-[8px] font-black text-gray-400 dark:text-gray-500 uppercase leading-none tracking-widest">Score Global</p>
            <p class="text-2xl font-black text-gray-900 dark:text-white tracking-tighter">84%</p>
          </div>
          <div class="w-12 h-12 rounded-full border-4 border-amani-accent border-t-gray-200 dark:border-t-gray-600 animate-spin-slow"></div>
        </div>
      </header>

      <div class="grid grid-cols-1 xl:grid-cols-12 gap-4">

        <!-- TASK PLANNER (ASIDE) -->
        <aside class="xl:col-span-4 space-y-4">
          <div class="bg-gray-800 dark:bg-gray-800/80 rounded-xl p-6 text-white shadow-2xl relative overflow-hidden group">
            <h3 class="text-[9px] font-black uppercase text-amani-secondary mb-8 tracking-[0.2em] flex items-center gap-3 ">
              <CalendarPlus class="w-4 h-4 text-amani-accent" /> Planifier une tâche
            </h3>

            <div class="space-y-4 relative z-10">
              <div class="space-y-1">
                <label class="text-[9px] font-black uppercase text-white/40 px-2">Titre de la tâche / Quota</label>
                <input v-model="newTask.title" placeholder="Ex: Contrôle inventaire Goma"
                  class="w-full bg-white/5 border-none rounded-xl p-4 text-xs font-bold focus:ring-2 focus:ring-amani-primary/50 transition-all placeholder:text-white/20" />
              </div>

              <div class="grid grid-cols-2 gap-4">
                <div class="space-y-1">
                  <label class="text-[9px] font-black uppercase text-white/40 px-2">Date prévue</label>
                  <input type="date" v-model="newTask.date"
                    class="w-full bg-white/5 border-none rounded-xl p-4 text-xs font-bold focus:ring-2 focus:ring-amani-primary/50 transition-all" />
                </div>
                <div class="space-y-1">
                  <label class="text-[9px] font-black uppercase text-white/40 px-2">Heure</label>
                  <input type="time" v-model="newTask.time"
                    class="w-full bg-white/5 border-none rounded-xl p-4 text-xs font-bold focus:ring-2 focus:ring-amani-primary/50 transition-all" />
                </div>
              </div>

              <div class="space-y-1">
                <label class="text-[9px] font-black uppercase text-white/40 px-2">Volume visé (Quota)</label>
                <input type="number" v-model="newTask.quota" placeholder="Ex: 50"
                  class="w-full bg-white/5 border-none rounded-xl p-4 text-xs font-bold focus:ring-2 focus:ring-amani-primary/50 transition-all placeholder:text-white/20" />
              </div>

              <button @click="addTask"
                class="w-full py-5 bg-amani-primary text-white rounded-xl font-black uppercase text-[10px] tracking-widest shadow-xl shadow-amani-primary/20 hover:bg-white hover:text-amani-primary transition-all active:scale-95">
                Ajouter au planning
              </button>
            </div>
            <div class="absolute -left-10 -bottom-10 w-32 h-32 bg-amani-primary/10 rounded-full blur-3xl"></div>
          </div>
        </aside>

        <!-- TASKS LIST (MAIN) -->
        <main class="xl:col-span-8 space-y-4">
          <div class="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-xl p-6 border border-white dark:border-white/10 shadow-xl shadow-gray-200/40 dark:shadow-none">
            <h3 class="text-[9px] font-black uppercase text-gray-400 dark:text-gray-500 mb-8 tracking-widest flex items-center justify-between ">
              <span class="flex items-center gap-3">
                <ListTodo class="w-4 h-4 text-amani-primary" /> Tâches en cours
              </span>
              <span class="text-[9px] bg-amani-primary/10 text-amani-primary px-3 py-1 rounded-full border border-amani-primary/20">{{ tasksInProgress.length }} tâches</span>
            </h3>

            <div class="space-y-3">
              <div v-for="task in tasksInProgress" :key="task.id"
                class="group flex items-center justify-between p-4 bg-gray-50/50 dark:bg-gray-900/30 rounded-xl border border-transparent hover:border-amani-primary/30 dark:hover:bg-gray-900/50 transition-all">
                <div class="flex items-center gap-4">
                  <button @click="completeTask(task)"
                    class="w-10 h-10 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 flex items-center justify-center hover:border-amani-accent transition-all group/btn shadow-sm">
                    <Check class="w-5 h-5 text-transparent group-hover/btn:text-amani-accent" />
                  </button>
                  <div>
                    <p class="text-xs font-black text-gray-800 dark:text-gray-200 uppercase tracking-tight">{{ task.title }}</p>
                    <p class="text-[9px] font-bold text-gray-400 dark:text-gray-500 uppercase mt-0.5">{{ task.date }} • {{ task.time }}</p>
                  </div>
                </div>
                <div class="flex items-center gap-6">
                  <div class="text-right">
                    <p class="text-[8px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">Quota cible</p>
                    <p class="text-xs font-black text-amani-primary ">{{ task.quota }} unités</p>
                  </div>
                  <button class="text-gray-300 dark:text-gray-600 hover:text-red-500 transition-colors">
                    <Trash2 class="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div v-if="!tasksInProgress.length" class="text-center py-10">
                <p class="text-xs font-bold text-gray-300 dark:text-gray-600 uppercase tracking-widest">Aucune tâche en cours</p>
              </div>
            </div>
          </div>

          <!-- COMPLETED TASKS -->
          <div class="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-xl p-6 border border-white dark:border-white/10 shadow-xl shadow-gray-200/40 dark:shadow-none">
            <h3 class="text-[9px] font-black uppercase text-gray-400 dark:text-gray-500 mb-6 tracking-widest flex items-center gap-3 ">
              <Trophy class="w-4 h-4 text-amani-accent" /> Réalisations terminées
            </h3>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div v-for="task in completedTasks" :key="task.id"
                class="flex items-center justify-between p-4 bg-emerald-50/30 dark:bg-emerald-900/10 rounded-xl border border-emerald-100/50 dark:border-emerald-900/20">
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
                    <Check class="w-4 h-4 text-white" />
                  </div>
                  <p class="text-[10px] font-bold text-gray-600 dark:text-gray-400 line-through truncate max-w-[150px]">{{ task.title }}</p>
                </div>
                <span class="text-[8px] font-black text-emerald-600 dark:text-emerald-400 bg-white dark:bg-gray-800 px-2.5 py-1 rounded-full border border-emerald-100 dark:border-emerald-900/30">
                  +{{ task.quota }} units
                </span>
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
import AdminLayout from '@/components/layout/AdminLayout.vue';
import {
  CheckCircle2, CalendarPlus, ListTodo, Trophy,
  Check, Trash2
} from 'lucide-vue-next';

const newTask = ref({
  title: '',
  date: '',
  time: '',
  quota: null
});

const tasksInProgress = ref([
  { id: 1, title: 'Inventaire Dépôt Kinshasa', date: '2024-05-20', time: '09:00', quota: 150 },
  { id: 2, title: 'Audit Sécurité Zone Est', date: '2024-05-21', time: '14:30', quota: 50 },
  { id: 3, title: 'Saisie des fiches agents', date: '2024-05-22', time: '08:00', quota: 300 }
]);

const completedTasks = ref([
  { id: 101, title: 'Nettoyage Base de Données Goma', quota: 200 },
  { id: 102, title: 'Rapport Hebdomadaire S19', quota: 1 }
]);

const addTask = () => {
  if (!newTask.value.title) return;
  tasksInProgress.value.push({
    id: Date.now(),
    ...newTask.value,
    quota: newTask.value.quota || 0
  });
  newTask.value = { title: '', date: '', time: '', quota: null };
};

const completeTask = (task: any) => {
  tasksInProgress.value = tasksInProgress.value.filter(t => t.id !== task.id);
  completedTasks.value.unshift(task);
};
</script>

<style scoped>
.font-poppins {
  font-family: 'Poppins', sans-serif;
}
input:focus {
  outline: none;
}
@keyframes spin-slow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
.animate-spin-slow {
  animation: spin-slow 3s linear infinite;
}
</style>
