<template>
  <AdminLayout>
    <div class="px-6 py-10 space-y-4 bg-gray-50/50 dark:bg-gray-900/50 min-h-screen transition-colors duration-300">

      <!-- HEADER -->
      <header
        class="flex flex-col md:flex-row justify-between items-center gap-4 bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl p-6 rounded-xl border border-white/40 dark:border-white/10 shadow-xl shadow-gray-200/50 dark:shadow-none">
        <div class="flex items-center gap-4">
          <div class="w-12 h-12 bg-red-500/10 dark:bg-red-500/20 rounded-xl flex items-center justify-center">
            <BellRing class="w-7 h-7 text-red-500" />
          </div>
          <div class="space-y-1">
            <h1 class="text-3xl font-black text-gray-900 dark:text-white tracking-tight uppercase font-poppins">Signalement & Alertes</h1>
            <p class="text-gray-500 dark:text-gray-400 font-medium text-[10px] uppercase tracking-widest">Gestion des incidents et centre de notifications</p>
          </div>
        </div>
      </header>

      <div class="grid grid-cols-1 xl:grid-cols-12 gap-4">

        <!-- SUBMISSION FORM (ASIDE) -->
        <aside class="xl:col-span-5 space-y-4">
          <div class="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-xl p-6 border border-white dark:border-white/10 shadow-xl shadow-gray-200/40 dark:shadow-none">
            <h3 class="text-[9px] font-black uppercase text-gray-400 dark:text-gray-500 mb-8 tracking-widest flex items-center gap-3 ">
              <Send class="w-4 h-4 text-amani-primary" /> Nouveau Signalement
            </h3>

            <div class="space-y-6">
              <div class="space-y-2">
                <label class="text-[9px] font-black uppercase text-gray-400 dark:text-gray-500 px-2 tracking-widest">Nature du cas</label>
                <select v-model="newAlert.type"
                  class="w-full bg-gray-100 dark:bg-gray-700/50 border-none rounded-xl p-4 text-xs font-bold text-gray-800 dark:text-white focus:ring-2 focus:ring-amani-primary/50 transition-all appearance-none">
                  <option>Incident Technique</option>
                  <option>Litige RH</option>
                  <option>Urgence Médicale</option>
                  <option>Retard / Absence</option>
                  <option>Cas Spécial</option>
                </select>
              </div>

              <div class="space-y-2">
                <label class="text-[9px] font-black uppercase text-gray-400 dark:text-gray-500 px-2 tracking-widest">Degré d'urgence</label>
                <div class="grid grid-cols-3 gap-3">
                  <button v-for="level in urgencyLevels" :key="level.val" @click="newAlert.urgency = level.val" :class="[
                    newAlert.urgency === level.val ? level.activeClass : 'bg-gray-100 dark:bg-gray-700/50 text-gray-400 dark:text-gray-500 border-transparent',
                    'py-3 rounded-xl border-2 text-[9px] font-black uppercase transition-all'
                  ]">
                    {{ level.label }}
                  </button>
                </div>
              </div>

              <div class="space-y-2">
                <label class="text-[9px] font-black uppercase text-gray-400 dark:text-gray-500 px-2 tracking-widest">Description</label>
                <textarea v-model="newAlert.message" rows="4" placeholder="Détails du cas..."
                  class="w-full bg-gray-100 dark:bg-gray-700/50 border-none rounded-xl p-5 text-xs font-bold text-gray-800 dark:text-white focus:ring-2 focus:ring-amani-primary/50 transition-all"></textarea>
              </div>

              <button @click="submitAlert"
                class="w-full py-5 bg-amani-primary text-white rounded-xl font-black uppercase tracking-[0.2em] text-[10px] shadow-lg shadow-amani-primary/20 hover:bg-amani-primary-hover transition-all active:scale-95">
                Envoyer l'alerte immédiate
              </button>
            </div>
          </div>

          <!-- SUMMARY CARD -->
          <div class="bg-gray-800 dark:bg-gray-800/80 rounded-xl p-6 text-white flex justify-between items-center shadow-xl relative overflow-hidden">
            <div class="z-10">
              <p class="text-[9px] font-black uppercase text-amani-accent tracking-widest">Cas en attente</p>
              <p class="text-4xl font-black tracking-tighter">02</p>
            </div>
            <div class="h-10 w-px bg-white/10 z-10"></div>
            <div class="z-10">
              <p class="text-[9px] font-black uppercase text-emerald-400 tracking-widest">Cas résolus</p>
              <p class="text-4xl font-black tracking-tighter">14</p>
            </div>
            <ShieldCheck class="w-16 h-16 text-white/5 absolute -right-4 -bottom-4 rotate-12" />
          </div>
        </aside>

        <!-- NOTIFICATIONS FEED (MAIN) -->
        <main class="xl:col-span-7 space-y-4">
          <div class="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-xl p-6 border border-white dark:border-white/10 shadow-xl shadow-gray-200/40 dark:shadow-none h-full">
            <h3 class="text-[9px] font-black uppercase text-gray-400 dark:text-gray-500 mb-8 tracking-widest flex items-center gap-3">
              <Inbox class="w-4 h-4 text-amani-primary" /> Flux de notifications
            </h3>

            <div class="space-y-4">
              <div v-for="notif in notifications" :key="notif.id"
                class="group p-5 rounded-xl border-2 transition-all cursor-pointer flex items-start gap-5 relative overflow-hidden"
                :class="notif.read ? 'bg-gray-50/50 dark:bg-gray-900/20 border-transparent opacity-60' : 'bg-white dark:bg-gray-700/50 border-amani-primary/20 shadow-md shadow-amani-primary/5'">

                <div :class="notif.iconBg" class="p-3 rounded-xl shrink-0 shadow-lg shadow-black/5">
                  <component :is="notif.icon" class="w-5 h-5 text-white" />
                </div>

                <div class="flex-1 space-y-1">
                  <div class="flex justify-between items-center">
                    <h4 class="text-xs font-black text-gray-800 dark:text-gray-100 uppercase tracking-tight">{{ notif.title }}</h4>
                    <span class="text-[8px] font-bold text-gray-400 dark:text-gray-500 uppercase ">{{ notif.time }}</span>
                  </div>
                  <p class="text-[11px] text-gray-500 dark:text-gray-400 font-medium leading-relaxed">{{ notif.desc }}</p>
                </div>

                <div v-if="!notif.read" class="absolute top-0 right-0 w-8 h-8 bg-amani-primary/10 rounded-bl-full flex items-start justify-end p-1.5">
                  <div class="w-2 h-2 bg-amani-primary rounded-full"></div>
                </div>
              </div>
            </div>

            <button
              class="mt-8 w-full py-4 border border-gray-100 dark:border-white/5 rounded-xl text-[9px] font-black uppercase text-gray-400 dark:text-gray-500 hover:bg-gray-50 dark:hover:bg-white/5 transition-all tracking-widest">
              Voir toutes les archives
            </button>
          </div>
        </main>

      </div>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref, markRaw } from 'vue';
import AdminLayout from '@/components/layout/AdminLayout.vue';
import {
  BellRing, Send, Inbox, ShieldCheck,
  TriangleAlert, Info, Wallet, GraduationCap
} from 'lucide-vue-next';

const newAlert = ref({
  type: 'Incident Technique',
  urgency: 'medium',
  message: ''
});

const urgencyLevels = [
  { val: 'low', label: 'Basse', activeClass: 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-500/50 text-emerald-600 dark:text-emerald-400' },
  { val: 'medium', label: 'Moyenne', activeClass: 'bg-amber-50 dark:bg-amber-900/20 border-amber-500/50 text-amber-600 dark:text-amber-400' },
  { val: 'high', label: 'Critique', activeClass: 'bg-red-50 dark:bg-red-900/20 border-red-500/50 text-red-600 dark:text-red-400 shadow-lg shadow-red-500/10' }
];

const notifications = ref([
  {
    id: 1,
    title: 'Ajustement Salaire',
    desc: 'Un bonus de "Volume" a été ajouté à votre portefeuille pour le mois de Mai.',
    time: 'Il y a 2h',
    read: false,
    icon: markRaw(Wallet),
    iconBg: 'bg-amani-accent'
  },
  {
    id: 2,
    title: 'Rappel Formation',
    desc: 'La Formation X commence demain à 10h00 en Salle 4. Soyez présent 5 min avant.',
    time: 'Il y a 5h',
    read: false,
    icon: markRaw(GraduationCap),
    iconBg: 'bg-amani-primary'
  },
  {
    id: 3,
    title: 'Incident Clôturé',
    desc: 'Le Cas #CD-22 (Absence du 12 Avril) a été traité par les RH.',
    time: 'Hier',
    read: true,
    icon: markRaw(ShieldCheck),
    iconBg: 'bg-gray-800'
  },
  {
    id: 4,
    title: 'Info Système',
    desc: 'Mise à jour de l\'application prévue ce soir à 22h.',
    time: '2j',
    read: true,
    icon: markRaw(Info),
    iconBg: 'bg-gray-400'
  }
]);

const submitAlert = () => {
  if (!newAlert.value.message) return alert("Précisez la nature de l'urgence.");
  alert(`Alerte [${newAlert.value.urgency.toUpperCase()}] envoyée au département : ${newAlert.value.type}`);
  newAlert.value.message = '';
};
</script>

<style scoped>
.font-poppins {
  font-family: 'Poppins', sans-serif;
}
textarea:focus, select:focus {
  outline: none;
}
</style>
