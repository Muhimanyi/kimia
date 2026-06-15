<template>
  <div class="grid grid-cols-12 gap-8 animate-in zoom-in-95 duration-700">
    <!-- Planification Stratégique -->
    <div class="col-span-12 lg:col-span-7">
      <div
        class="bg-white/80 dark:bg-gray-950/50 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/20 dark:border-slate-800/50 h-full relative overflow-hidden group">
        <div
          class="absolute -left-10 -bottom-10 w-48 h-48 bg-amber-500/5 rounded-full blur-3xl group-hover:bg-amber-500/10 transition-all duration-1000">
        </div>

        <div class="flex items-center gap-4 mb-10">
          <div class="p-3 bg-amber-100 dark:bg-amber-900/30 rounded-2xl text-amber-600 dark:text-amber-400 shadow-inner">
            <GraduationCap class="w-6 h-6" />
          </div>
          <div>
            <h3 class="text-lg font-black uppercase tracking-tighter dark:text-white">Planification Stratégique</h3>
            <p class="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">
              Générer la montée en compétences
            </p>
          </div>
        </div>

        <div class="space-y-8 relative z-10">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="space-y-2.5">
              <label class="text-[10px] font-black uppercase text-slate-400 dark:text-slate-500 ml-4">Thème de formation</label>
              <div class="relative group/input">
                <input type="text" placeholder="Ex: Masterclass Ventes"
                  class="w-full p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border-none text-xs font-bold dark:text-white focus:ring-2 ring-amber-500/20 transition-all">
                <Target class="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-hover/input:text-amber-500 transition-colors" />
              </div>
            </div>
            <div class="space-y-2.5">
              <label class="text-[10px] font-black uppercase text-slate-400 dark:text-slate-500 ml-4">Domaine expertise</label>
              <select class="w-full p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border-none text-[10px] font-black uppercase dark:text-white focus:ring-2 ring-amber-500/20 appearance-none">
                <option>Marketing & Digital</option>
                <option>Finance & Audit</option>
                <option>RH & Management</option>
              </select>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="space-y-2.5">
              <label class="text-[10px] font-black uppercase text-slate-400 dark:text-slate-500 ml-4">Budget Estimé</label>
              <div class="relative group/input">
                <input type="number" placeholder="USD"
                  class="w-full p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border-none text-xs font-bold dark:text-white focus:ring-2 ring-amber-500/20 transition-all">
                <DollarSign class="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-hover/input:text-amber-500 transition-colors" />
              </div>
            </div>
            <div class="space-y-2.5">
              <label class="text-[10px] font-black uppercase text-slate-400 dark:text-slate-500 ml-4">Date de lancement</label>
              <input type="date" class="w-full p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border-none text-xs font-bold dark:text-white focus:ring-2 ring-amber-500/20">
            </div>
            <div class="space-y-2.5">
              <label class="text-[10px] font-black uppercase text-slate-400 dark:text-slate-500 ml-4">Agents / Cohorte</label>
              <input type="text" placeholder="Ex: Équipe Ventes"
                class="w-full p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border-none text-xs font-bold dark:text-white focus:ring-2 ring-amber-500/20">
            </div>
          </div>

          <button
            class="w-full py-5 bg-amber-600 dark:bg-amani-primary text-white rounded-2xl font-black uppercase text-[11px] tracking-widest shadow-xl shadow-amber-900/20 dark:shadow-amani-primary/20 hover:scale-[1.02] active:scale-95 transition-all duration-300 flex items-center justify-center gap-3 mt-4 group/btn">
            <Plus class="w-4 h-4 group-hover/btn:rotate-90 transition-transform duration-500" />
            Inscrire à la planification
          </button>
        </div>
      </div>
    </div>

    <!-- Sessions Programmées -->
    <div class="col-span-12 lg:col-span-5">
      <div
        class="bg-slate-900 dark:bg-black/40 backdrop-blur-xl p-8 rounded-3xl text-white shadow-4xl h-full relative overflow-hidden group">
        <div
          class="absolute -right-20 -top-20 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl group-hover:bg-amber-500/20 transition-all duration-1000">
        </div>

        <div class="flex items-center justify-between mb-10 relative z-10">
          <h3 class="text-[11px] font-black uppercase text-amber-400 tracking-[0.3em] flex items-center gap-3">
            <Calendar class="w-4 h-4" />
            Sessions Programmées
          </h3>
          <span class="px-3 py-1 bg-white/10 rounded-lg text-[9px] font-black uppercase">{{ formationsProgrammes.length }} En cours</span>
        </div>

        <div class="space-y-6 max-h-[500px] overflow-y-auto pr-4 no-scrollbar relative z-10">
          <div v-for="f in formationsProgrammes" :key="f.id"
            class="group/item p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 hover:border-amber-400/30 transition-all duration-500 relative overflow-hidden">
            
            <div class="flex justify-between items-start mb-4">
              <span
                class="text-[9px] font-black uppercase px-3 py-1.5 bg-amber-500/20 text-amber-400 rounded-xl border border-amber-500/30">
                {{ f.dept }}
              </span>
              <div class="flex items-baseline gap-1">
                <span class="text-lg font-black text-white group-hover/item:text-amber-400 transition-colors">{{ f.budget }}</span>
                <span class="text-[9px] font-black text-slate-500 uppercase tracking-widest">USD</span>
              </div>
            </div>

            <h4 class="text-sm font-black uppercase mb-4 tracking-tight">{{ f.topic }}</h4>
            
            <div class="flex items-center justify-between border-t border-white/5 pt-4 mt-2">
              <div class="flex items-center gap-4 text-slate-400">
                <div class="flex items-center gap-2">
                  <Calendar class="w-3.5 h-3.5" />
                  <span class="text-[10px] font-bold">{{ f.date }}</span>
                </div>
                <div class="flex items-center gap-2">
                  <Clock class="w-3.5 h-3.5" />
                  <span class="text-[10px] font-bold">{{ f.heure }}</span>
                </div>
              </div>
              <button class="p-2.5 bg-white/5 rounded-xl hover:bg-amber-400 hover:text-slate-900 transition-all">
                <ArrowRight class="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { 
  GraduationCap, 
  Target, 
  DollarSign, 
  Plus, 
  Calendar, 
  Clock, 
  ArrowRight 
} from 'lucide-vue-next';

// DATA FORMATION
const formationsProgrammes = ref([
  { id: 1, topic: 'Stratégie Marketing', dept: 'Marketing', budget: 1200, date: '12/05/25', heure: '12h-17h' },
  { id: 2, topic: 'Gestion Comptable', dept: 'Finance', budget: 500, date: '15/05/25', heure: '08h-12h' }
]);
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}

.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
