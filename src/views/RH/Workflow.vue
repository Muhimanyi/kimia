<template>
  <AdminLayout>
    <div class="p-6 max-w-[1600px] mx-auto space-y-6 text-slate-900 font-sans">

      <!-- Header -->
      <div
        class="flex flex-col lg:flex-row justify-between items-center gap-6 bg-white dark:bg-slate-900 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
        <div class="flex items-center gap-4">
          <div
            class="w-14 h-14 bg-indigo-600 rounded-xl flex items-center justify-center text-white text-2xl shadow-xl shadow-indigo-100">
            📊
          </div>
          <div>
            <h1 class="text-3xl font-black uppercase  tracking-tighter dark:text-white">Dispatch & Arbitrage RH</h1>
            <p class="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] mt-1">Centre de traitement des
              besoins globaux</p>
          </div>
        </div>

        <nav class="flex bg-slate-100 dark:bg-slate-800 p-1.5 rounded-xl">
          <button @click="currentSection = 'inbox'"
            :class="currentSection === 'inbox' ? 'bg-white dark:bg-slate-700 text-indigo-600 shadow-sm' : 'text-slate-500'"
            class="px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all">
            📥 À Traiter ({{ inboxNeeds.length }})
          </button>
          <button @click="currentSection = 'archive'"
            :class="currentSection === 'archive' ? 'bg-white dark:bg-slate-700 text-indigo-600 shadow-sm' : 'text-slate-500'"
            class="px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all">
            ✅ Archives
          </button>
        </nav>
      </div>

      <!-- Main Content -->
      <div v-if="currentSection === 'inbox'" class="space-y-8 animate-in fade-in duration-500">

        <div v-if="inboxNeeds.length === 0"
          class="bg-white dark:bg-slate-900 p-6 rounded-xl text-center border border-dashed border-slate-200 dark:border-slate-800">
          <p class="text-slate-400 font-black uppercase  tracking-widest">Aucune demande en attente</p>
        </div>

        <div v-else v-for="(needs, dept) in groupedInbox" :key="dept" class="space-y-4">
          <div class="flex items-center gap-4 ml-4">
            <span class="text-[11px] font-black uppercase text-indigo-500  tracking-widest">Requérant : {{ dept
              }}</span>
            <div class="h-[1px] flex-1 bg-slate-100 dark:bg-slate-800"></div>
          </div>

          <div
            class="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <table class="w-full text-left">
              <thead class="bg-slate-50 dark:bg-slate-800 text-[9px] font-black uppercase text-slate-400">
                <tr>
                  <th class="p-6">Type</th>
                  <th class="p-6">Besoin</th>
                  <th class="p-6 text-center">Qté</th>
                  <th class="p-6">Orientation / Arbitrage</th>
                  <th class="p-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                <tr v-for="need in needs" :key="need.id"
                  class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
                  <td class="p-6">
                    <div class="flex flex-col">
                      <span
                        :class="need.type === 'information' ? 'bg-blue-50 text-blue-600' : 'bg-emerald-50 text-emerald-600 font-black'"
                        class="px-3 py-1 rounded-xl text-[9px] uppercase w-fit mb-1">
                        {{ need.type }}
                      </span>
                      <span v-if="need.subtype !== 'none'" class="text-[8px] text-slate-400 font-bold uppercase ml-1">{{
                        need.subtype }}</span>
                    </div>
                  </td>
                  <td class="p-6">
                    <p class="text-xs font-black uppercase  dark:text-white">{{ need.title }}</p>
                    <p class="text-[10px] text-slate-400  mt-0.5">{{ need.description }}</p>
                  </td>
                  <td class="p-6 text-center">
                    <span class="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-xl font-mono font-bold text-xs">{{
                      need.qty }}</span>
                  </td>
                  <td class="p-6">
                    <select v-model="need.tempTarget"
                      class="w-full p-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-[10px] font-black uppercase focus:ring-2 focus:ring-indigo-500 outline-none">
                      <option value="" disabled>Choisir l'unité d'exécution...</option>
                      <option value="Logistique">🚚 Logistique (Achat/Matériel)</option>
                      <option value="Finance">💰 Finance (Paiement/Budget)</option>
                      <option value="Marketing">📢 Marketing (Com/Info)</option>
                      <option value="RH">👥 RH (Interne/Personnel)</option>
                      <option value="Accounting">📝 Comptabilité (Audit/Frais)</option>
                    </select>
                  </td>
                  <td class="p-6 text-right">
                    <div class="flex justify-end gap-2">
                      <button @click="processNeed(need, 'traité')"
                        class="px-4 py-3 bg-emerald-500 text-white rounded-xl text-[9px] font-black uppercase shadow-lg shadow-emerald-100">
                        Valider
                      </button>
                      <button @click="processNeed(need, 'renvoyé')" :disabled="!need.tempTarget"
                        :class="need.tempTarget ? 'bg-indigo-600' : 'bg-slate-300'"
                        class="px-4 py-3 text-white rounded-xl text-[9px] font-black uppercase shadow-lg shadow-indigo-100">
                        Renvoyer
                      </button>
                      <button @click="processNeed(need, 'rejeté')"
                        class="p-3 text-rose-500 hover:bg-rose-50 rounded-xl">✕</button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div v-else class="space-y-6 animate-in fade-in duration-500">
        <div
          class="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <table class="w-full text-left text-xs">
            <thead class="bg-slate-50 dark:bg-slate-800 text-slate-400 font-black uppercase text-[9px]">
              <tr>
                <th class="p-6">Source</th>
                <th class="p-6">Besoin</th>
                <th class="p-6 text-center">Qté</th>
                <th class="p-6 text-center">Statut</th>
                <th class="p-6">Finalité / Cible</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
              <tr v-for="need in archivedNeeds" :key="need.id" class="dark:text-white">
                <td class="p-6 font-bold uppercase text-slate-400 text-[10px]">{{ need.sourceDept }}</td>
                <td class="p-6 font-black uppercase ">{{ need.title }}</td>
                <td class="p-6 text-center font-mono font-bold">{{ need.qty }}</td>
                <td class="p-6 text-center">
                  <span
                    :class="need.status === 'traité' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'"
                    class="px-4 py-1 rounded-full text-[9px] font-black uppercase">
                    {{ need.status }}
                  </span>
                </td>
                <td class="p-6 font-bold text-indigo-500">{{ need.targetDept }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, computed } from 'vue';
import AdminLayout from '@/components/layout/AdminLayout.vue';
import { useNeedStore } from '@/composables/useNeedStore';

const { needs, updateNeedStatus } = useNeedStore();
const currentSection = ref('inbox');

const inboxNeeds = computed(() => {
  return needs.value.filter(n => n.status === 'ouvert' || n.status === 'en_cours');
});

const archivedNeeds = computed(() => {
  return needs.value.filter(n => n.status === 'traité' || n.status === 'renvoyé' || n.status === 'rejeté');
});

const groupedInbox = computed(() => {
  const groups = {};
  inboxNeeds.value.forEach(n => {
    if (!groups[n.sourceDept]) groups[n.sourceDept] = [];
    groups[n.sourceDept].push(n);
  });
  return groups;
});

const processNeed = (need, status) => {
  if (status === 'renvoyé' && !need.tempTarget) {
    alert("Veuillez choisir un département de destination.");
    return;
  }

  const target = status === 'renvoyé' ? need.tempTarget : 'RH';
  updateNeedStatus(need.id, status, target);

  if (status === 'renvoyé') {
    alert(`Demande "${need.title}" renvoyée à ${need.tempTarget}`);
  }
};
</script>

<style scoped>
.animate-in {
  animation: fadeIn 0.5s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
