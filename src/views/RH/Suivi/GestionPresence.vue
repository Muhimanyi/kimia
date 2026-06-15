<template>
  <div class="grid grid-cols-12 gap-8 animate-in slide-in-from-left-4 duration-700">
    <!-- Formulaire d'enregistrement -->
    <div class="col-span-12 lg:col-span-4">
      <div
        class="bg-white/80 dark:bg-gray-950/50 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/20 dark:border-slate-800/50 h-fit relative overflow-hidden group">
        <div
          class="absolute -left-10 -top-10 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-all duration-700">
        </div>

        <h3 class="text-xs font-black uppercase mb-8 flex items-center gap-3 relative z-10 dark:text-white">
          <span class="flex h-3 w-3 relative">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span class="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>
          Enregistrer Présence
        </h3>

        <div class="space-y-6 relative z-10">
          <div class="space-y-2">
            <label class="text-[10px] font-black uppercase text-slate-400 dark:text-slate-500 ml-4">Nom de l'agent</label>
            <div class="relative group/input">
              <input type="text" v-model="formPresence.nom"
                class="w-full p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border-none text-xs font-bold focus:ring-2 ring-emerald-500/20 dark:text-white transition-all">
              <UserCheck class="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-hover/input:text-emerald-500 transition-colors" />
            </div>
          </div>

          <div class="space-y-2">
            <label class="text-[10px] font-black uppercase text-slate-400 dark:text-slate-500 ml-4">Statut</label>
            <select v-model="formPresence.statut"
              class="w-full p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border-none text-xs font-black uppercase dark:text-white focus:ring-2 ring-emerald-500/20 appearance-none">
              <option>Présent</option>
              <option>Absent</option>
              <option>Retard</option>
              <option>Mission</option>
            </select>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase text-slate-400 dark:text-slate-500 ml-4">Date</label>
              <input type="date" v-model="formPresence.date"
                class="w-full p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border-none text-xs font-bold dark:text-white focus:ring-2 ring-emerald-500/20">
            </div>
            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase text-slate-400 dark:text-slate-500 ml-4">Heure</label>
              <input type="time" v-model="formPresence.heure"
                class="w-full p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border-none text-xs font-bold dark:text-white focus:ring-2 ring-emerald-500/20">
            </div>
          </div>

          <button @click="validerPresence"
            class="w-full py-5 bg-slate-900 dark:bg-amani-primary text-white rounded-2xl font-black uppercase text-[11px] tracking-[0.2em] hover:bg-emerald-600 dark:hover:bg-emerald-500 hover:shadow-2xl hover:shadow-emerald-500/20 transition-all duration-300 flex items-center justify-center gap-3 mt-4 group/btn">
            <Fingerprint class="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
            Pointer l'agent
          </button>
        </div>
      </div>
    </div>

    <!-- Journal des présences -->
    <div class="col-span-12 lg:col-span-8">
      <div
        class="bg-white/80 dark:bg-gray-950/50 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/20 dark:border-slate-800/50 relative overflow-hidden group">
        <div class="flex justify-between items-center mb-10 relative z-10">
          <div class="flex items-center gap-4">
            <div class="w-1.5 h-8 bg-emerald-500 rounded-full shadow-lg shadow-emerald-500/20"></div>
            <h3 class="text-xs font-black uppercase text-slate-500 dark:text-slate-400 tracking-[0.2em]">Journal des
              présences <span class="text-emerald-500 dark:text-emerald-400 ml-2">Mars 2026</span></h3>
          </div>
          <button class="p-3 bg-slate-50 dark:bg-slate-900 rounded-2xl text-slate-400 hover:text-amani-primary transition-all">
            <Download class="w-4 h-4" />
          </button>
        </div>

        <div class="overflow-x-auto no-scrollbar relative z-10">
          <table class="w-full text-left border-separate border-spacing-y-4">
            <thead>
              <tr class="text-[10px] font-black uppercase text-slate-400 dark:text-slate-500 tracking-tighter">
                <th class="px-6 py-2">Agent</th>
                <th class="px-6 py-2">Statut</th>
                <th class="px-6 py-2">Date / Heure</th>
                <th class="px-6 py-2 text-right">Action</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100/50 dark:divide-slate-800/50">
              <tr v-for="p in presences" :key="p.id"
                class="group bg-slate-50/30 dark:bg-white/5 hover:bg-white dark:hover:bg-slate-900 hover:shadow-xl hover:scale-[1.01] transition-all duration-300">
                <td class="px-6 py-5">
                  <div class="flex items-center gap-3">
                    <div class="w-8 h-8 rounded-xl bg-slate-900 dark:bg-slate-800 text-white flex items-center justify-center text-[10px] font-black">
                      {{ p.nom.charAt(0) }}
                    </div>
                    <p class="text-xs font-black uppercase dark:text-white">{{ p.nom }}</p>
                  </div>
                </td>
                <td class="px-6 py-5">
                  <span
                    :class="['px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest',
                      p.statut === 'Présent' ? 'bg-emerald-100/50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400' : 'bg-rose-100/50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400']">
                    {{ p.statut }}
                  </span>
                </td>
                <td class="px-6 py-5">
                  <div class="flex items-center gap-3 text-xs font-bold text-slate-400 dark:text-slate-500 font-mono">
                    <Calendar class="w-3.5 h-3.5 opacity-50" />
                    {{ p.date }} 
                    <span class="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded text-[10px] font-black text-slate-500">{{ p.heure }}</span>
                  </div>
                </td>
                <td class="px-6 py-5 text-right">
                  <button @click="supprimerPresence(p.id)"
                    class="p-2.5 bg-rose-50 dark:bg-rose-900/10 text-rose-500 rounded-xl opacity-0 group-hover:opacity-100 transition-all hover:scale-110 active:scale-95">
                    <Trash2 class="w-4 h-4" />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { 
  UserCheck, 
  Clock, 
  Fingerprint, 
  Download, 
  Calendar, 
  Trash2,
  UserX
} from 'lucide-vue-next';

// LOGIQUE PRÉSENCE
const presences = ref([
  { id: 1, nom: 'Amani Jean', statut: 'Présent', date: '2026-03-16', heure: '08:00' },
  { id: 2, nom: 'Ndaye Eric', statut: 'Absent', date: '2026-03-16', heure: '--:--' }
]);

const formPresence = ref({ nom: '', statut: 'Présent', date: '2026-03-17', heure: '08:00' });

const validerPresence = () => {
  if (!formPresence.value.nom) return;
  presences.value.unshift({ ...formPresence.value, id: Date.now() });
  formPresence.value.nom = '';
};

const supprimerPresence = (id) => {
  presences.value = presences.value.filter(p => p.id !== id);
};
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
