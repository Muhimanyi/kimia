<template>
  <div class="space-y-6 animate-in fade-in duration-700 font-inter text-amani-neutral dark:text-slate-100">

    <!-- SUB-HEADER / ACTIONS -->
    <div
      class="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl p-6 rounded-xl border border-white dark:border-slate-800 shadow-xl relative overflow-hidden">
      <div class="absolute top-0 right-0 w-32 h-32 bg-amani-primary/5 rounded-xl"></div>

      <div class="flex items-center gap-6 relative z-10">
        <div
          class="w-14 h-14 bg-amani-primary text-white rounded-xl flex items-center justify-center shadow-2xl rotate-2">
          <FileText class="w-7 h-7" />
        </div>
        <div>
          <h2
            class="text-3xl font-black text-amani-primary dark:text-white uppercase tracking-tighter leading-none font-poppins">
            Expression des <span class="text-amani-accent">Besoins</span></h2>
          <p class="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-3 flex items-center gap-2">
            <span class="w-2 h-2 bg-amani-accent rounded-full animate-pulse"></span>
            Registre Centralisé • {{ department }}
          </p>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-4 relative z-10">
        <div
          class="flex bg-slate-100/50 dark:bg-slate-800/50 p-1 rounded-xl border border-slate-200 dark:border-slate-700 shadow-inner">
          <button @click="form.type = 'information'"
            :class="form.type === 'information' ? 'bg-amani-primary text-white shadow-xl scale-105' : 'text-slate-400 hover:text-amani-primary'"
            class="px-6 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all">Informations</button>
          <button @click="form.type = 'infrastructure'"
            :class="form.type === 'infrastructure' ? 'bg-amani-primary text-white shadow-xl scale-105' : 'text-slate-400 hover:text-amani-primary'"
            class="px-6 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all">Infrastructures</button>
        </div>

        <!-- SUB-TYPE SELECTOR (FOR INFRASTRUCTURE) -->
        <div v-show="form.type === 'infrastructure'"
          class="flex flex-wrap gap-2 animate-in slide-in-from-left duration-500">
          <div
            class="flex items-center gap-2 p-1 bg-white/50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm">
            <button @click="form.subtype = 'humaine'"
              :class="form.subtype === 'humaine' ? 'bg-amani-accent text-white shadow-lg' : 'text-slate-400 hover:text-amani-accent'"
              class="px-4 py-2 rounded-xl text-[8px] font-black uppercase tracking-tighter transition-all flex items-center gap-2">
              <Users class="w-3 h-3" /> Humain
            </button>
            <button @click="form.subtype = 'materiel'"
              :class="['materiel', 'fourniture', 'immobilier'].includes(form.subtype) ? 'bg-amani-primary text-white shadow-lg' : 'text-slate-400 hover:text-amani-primary'"
              class="px-4 py-2 rounded-xl text-[8px] font-black uppercase tracking-tighter transition-all flex items-center gap-2">
              <Package class="w-3 h-3" /> Matériel
            </button>
            <button @click="form.subtype = 'imateriel'"
              :class="form.subtype === 'imateriel' ? 'bg-violet-600 text-white shadow-lg' : 'text-slate-400 hover:text-violet-600'"
              class="px-4 py-2 rounded-xl text-[8px] font-black uppercase tracking-tighter transition-all flex items-center gap-2">
              <Zap class="w-3 h-3" /> Immatériel
            </button>
          </div>
          <div v-if="['materiel', 'fourniture', 'immobilier'].includes(form.subtype)"
            class="flex gap-1 animate-in zoom-in duration-300">
            <button @click="form.subtype = 'fourniture'"
              :class="form.subtype === 'fourniture' ? 'bg-amani-secondary text-white shadow-md' : 'bg-white/50 dark:bg-slate-800/50 text-slate-400'"
              class="px-3 py-2 rounded-xl text-[7px] font-black uppercase tracking-tighter transition-all">Fourniture</button>
            <button @click="form.subtype = 'immobilier'"
              :class="form.subtype === 'immobilier' ? 'bg-rose-500 text-white shadow-md' : 'bg-white/50 dark:bg-slate-800/50 text-slate-400'"
              class="px-3 py-2 rounded-xl text-[7px] font-black uppercase tracking-tighter transition-all">Immobilier</button>
          </div>
        </div>
      </div>

      <div class="bg-amani-primary px-6 py-4 rounded-xl text-white shadow-2xl relative overflow-hidden group">
        <div
          class="absolute -right-4 -bottom-4 w-12 h-12 bg-white/5 rounded-xl group-hover:scale-150 transition-transform duration-700">
        </div>
        /div>
        <p class="text-[9px] font-black uppercase opacity-40 tracking-[0.4em] mb-1">Index Volume</p>
        <p class="text-3xl font-black tracking-tighter tabular-nums leading-none drop-shadow-xl">{{
          departmentNeeds.length }}</p>
      </div>
    </div>

    <!-- FORM SECTION -->
    <section
      class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-6 rounded-xl border border-white dark:border-slate-800 shadow-2xl animate-in slide-in-from-bottom-6 duration-1000">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div class="md:col-span-8 space-y-2">
          <label
            class="text-[9px] font-black text-slate-400 uppercase tracking-[0.3em] ml-2 leading-none flex items-center gap-2">
            <div class="w-1.5 h-1.5 bg-amani-accent rounded-xl"></div> Libellé du Besoin
          </label>
          <input v-model="form.title" type="text" placeholder="Ex: Maintenance de la capacité de rayonnage Zone B..."
            class="w-full p-5 bg-slate-50 dark:bg-slate-800/50 border-2 border-slate-50 dark:border-slate-700 rounded-xl text-xs font-black focus:border-amani-primary outline-none transition-all dark:text-white placeholder:text-slate-400 shadow-inner">
        </div>

        <div class="md:col-span-4 space-y-2">
          <label
            class="text-[9px] font-black text-slate-400 uppercase tracking-[0.3em] ml-2 leading-none flex items-center gap-2">
            <Calendar class="w-3 h-3 text-amani-accent" /> Date Échéance
          </label>
          <input v-model="form.targetDate" type="date"
            class="w-full p-5 bg-slate-50 dark:bg-slate-800/50 border-2 border-slate-50 dark:border-slate-700 rounded-xl text-xs font-black shadow-inner outline-none focus:border-amani-primary">
        </div>

        <div class="md:col-span-12 space-y-2">
          <label
            class="text-[9px] font-black text-slate-400 uppercase tracking-[0.3em] ml-2 leading-none flex items-center gap-2">
            <Info class="w-3 h-3 text-amani-accent" /> Justificatif & Spécifications
          </label>
          <textarea v-model="form.description" rows="3"
            placeholder="Détaillez ici l'intérêt stratégique et les spécifications techniques de ce besoin..."
            class="w-full p-6 bg-slate-50 dark:bg-slate-800/50 border-2 border-slate-50 dark:border-slate-700 rounded-xl text-sm font-bold focus:border-amani-primary outline-none transition-all dark:text-white placeholder:text-slate-300 shadow-inner"></textarea>
        </div>

        <div class="md:col-span-4 space-y-2">
          <label
            class="text-[9px] font-black text-slate-400 uppercase tracking-[0.3em] ml-2 leading-none flex items-center gap-2">
            <Hash class="w-3 h-3 text-amani-accent" /> Quantité / Qté
          </label>
          <input v-model.number="form.qty" type="number"
            class="w-full p-5 bg-slate-50 dark:bg-slate-800/50 border-2 border-slate-50 dark:border-slate-700 rounded-xl text-sm font-black shadow-inner outline-none focus:border-amani-primary font-mono tabular-nums">
        </div>

        <div class="md:col-span-4 space-y-2">
          <label
            class="text-[9px] font-black text-slate-400 uppercase tracking-[0.3em] ml-2 leading-none flex items-center gap-2">
            <RefreshCw class="w-3 h-3 text-amani-accent" /> Récurrence
          </label>
          <select v-model="form.regularity"
            class="w-full p-5 bg-slate-50 dark:bg-slate-800/50 border-2 border-slate-50 dark:border-slate-700 rounded-xl text-xs font-black focus:border-amani-primary outline-none transition-all dark:text-white shadow-sm">
            <option value="ponctuel">Action Ponctuelle</option>
            <option value="mensuel">Cycle Mensuel</option>
            <option value="trimestriel">Audit Trimestriel</option>
            <option value="annuel">Dotation Annuelle</option>
          </select>
        </div>

        <div class="md:col-span-4 flex items-end">
          <button @click="saveNeed"
            :class="isEditing ? 'bg-amani-accent shadow-amani-accent/20' : 'bg-amani-primary shadow-amani-primary/20 hover:bg-amani-primary/90'"
            class="w-full py-6 rounded-xl text-white font-black uppercase tracking-[0.4em] text-[10px] transition-all transform active:scale-95 shadow-2xl relative overflow-hidden group/btn-v font-poppins">
            <div
              class="absolute inset-0 bg-amani-accent translate-y-full group-hover/btn-v:translate-y-0 transition-transform duration-300 -z-10">
            </div>
            {{ isEditing ? 'Actualiser le besoin' : 'Expédier la demande' }}
          </button>
        </div>
      </div>
    </section>

    <!-- LIST TABLE SECTION -->
    <section
      class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-2xl overflow-hidden animate-in slide-in-from-bottom-8 duration-1000 delay-300">
      <div
        class="p-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 flex justify-between items-center">
        <h3
          class="text-xl font-black text-amani-primary dark:text-white uppercase tracking-tighter flex items-center gap-4 font-poppins">
          <div class="w-8 h-1 bg-amani-accent rounded-xl"></div>
          Audit du <span class="text-amani-accent">Registre</span>
        </h3>
        <div
          class="px-5 py-2 bg-white dark:bg-slate-800 rounded-xl text-[9px] font-black uppercase text-slate-400 tracking-[0.3em] border border-slate-100 dark:border-slate-700 shadow-sm">
          Vue Administrative Consolidée
        </div>
      </div>

      <div class="overflow-x-auto scrollbar-hide">
        <table class="w-full text-left border-separate border-spacing-0 text-[10px]">
          <thead>
            <tr class="bg-slate-50/50 dark:bg-slate-800/50">
              <th class="px-6 py-6 font-black uppercase text-slate-400 tracking-widest text-center">Type /
                Priorité</th>
              <th class="px-6 py-6 font-black uppercase text-slate-400 tracking-widest">Analyse du Besoin</th>
              <th class="px-6 py-6 font-black uppercase text-slate-400 tracking-widest text-center">Volume Unit.
              </th>
              <th class="px-6 py-6 font-black uppercase text-slate-400 tracking-widest text-center">Status</th>
              <th class="px-6 py-6 font-black uppercase text-slate-400 tracking-widest text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-50 dark:divide-slate-800 font-black uppercase">
            <tr v-for="(item, index) in departmentNeeds" :key="item.id"
              class="group hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-all duration-300">
              <td class="px-6 py-6 text-center rounded-xl">
                <div class="flex flex-col items-center gap-3">
                  <span
                    :class="item.type === 'information' ? 'bg-indigo-50 dark:bg-indigo-900/20 text-amani-primary dark:text-blue-400 border-indigo-100' : 'bg-slate-50 dark:bg-slate-800 text-slate-400 border-slate-100'"
                    class="px-3 py-1 bg-white border rounded-xl text-[8px] font-black uppercase tracking-widest shadow-sm">
                    {{ item.type }}
                  </span>
                  <span v-if="item.subtype !== 'none'" :class="{
                    'bg-emerald-50 text-emerald-600 border-emerald-100': item.subtype === 'humaine',
                    'bg-amani-primary/5 text-amani-primary border-amani-primary/10': item.subtype === 'materiel',
                    'bg-amani-secondary/10 text-amani-primary border-amani-secondary/20': item.subtype === 'fourniture',
                    'bg-rose-50 text-rose-600 border-rose-100': item.subtype === 'immobilier',
                    'bg-violet-50 text-violet-600 border-violet-100': item.subtype === 'imateriel'
                  }"
                    class="px-3 py-1 rounded-xl text-[7px] font-black uppercase tracking-widest border shadow-xs flex items-center gap-1.5">
                    <Users v-if="item.subtype === 'humaine'" class="w-3 h-3" />
                    <Package v-if="['materiel', 'fourniture', 'immobilier'].includes(item.subtype)" class="w-3 h-3" />
                    <Zap v-if="item.subtype === 'imateriel'" class="w-3 h-3" />
                    {{ item.subtype }}
                  </span>
                </div>
              </td>
              <td class="px-6 py-6 max-w-md">
                <p
                  class="text-sm font-black text-amani-primary dark:text-white tracking-tighter leading-none mb-2 font-poppins">
                  {{ item.title }}</p>
                <p class="text-[9px] text-slate-400 dark:text-slate-500 tracking-tight line-clamp-2">{{
                  item.description }}</p>
                <div class="flex items-center gap-2 mt-3">
                  <Clock class="w-3 h-3 text-amani-accent" />
                  <span class="text-[8px] text-slate-300 uppercase tracking-widest">Échéance : {{
                    formatTime(item.targetDate) }}</span>
                </div>
              </td>
              <td class="px-6 py-6 text-center">
                <span
                  class="text-2xl font-black text-amani-primary dark:text-white tabular-nums tracking-tighter origin-center group-hover:scale-125 transition-transform inline-block font-poppins">{{
                    item.qty }}</span>
              </td>
              <td class="px-6 py-6 text-center">
                <span :class="{
                  'bg-slate-100 dark:bg-slate-800 text-slate-400': item.status === 'ouvert',
                  'bg-amber-100 dark:bg-amber-900/30 text-amber-600': item.status === 'en_cours',
                  'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600': item.status === 'traité',
                  'bg-rose-100 dark:bg-rose-900/30 text-rose-600': item.status === 'renvoyé'
                }"
                  class="text-[9px] font-black uppercase px-5 py-2 rounded-xl border border-current opacity-70 tracking-[0.2em]">
                  {{ item.status }}
                </span>
              </td>
              <td class="px-6 py-6 text-right rounded-xl">
                <div
                  class="flex justify-end gap-3 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                  <button @click="editNeed(index)"
                    class="p-3 bg-white dark:bg-slate-800 shadow-xl border border-slate-100 dark:border-slate-700 text-amani-accent hover:bg-amani-accent hover:text-white transition-all transform hover:-rotate-12 rounded-xl">
                    <Pencil class="w-4 h-4" />
                  </button>
                  <button @click="deleteNeed(index)"
                    class="p-3 bg-white dark:bg-slate-800 shadow-xl border border-slate-100 dark:border-slate-700 text-red-500 hover:bg-red-500 hover:text-white transition-all transform hover:rotate-12 rounded-xl">
                    <Trash2 class="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        <div v-if="!departmentNeeds.length" class="py-32 text-center flex flex-col items-center gap-6 opacity-20">
          <ClipboardList class="w-20 h-20" />
          <p class="text-[10px] font-black uppercase tracking-[0.4em]">Registre de Besoins Vierge</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue';
import { useNeedStore } from '@/composables/useNeedStore';
import {
  FileText, Users, Package, Zap, ClipboardList, Info,
  Calendar, Hash, RefreshCw, Clock, Pencil, Trash2
} from 'lucide-vue-next';

const props = defineProps({ department: String });
const { addNeed, updateNeed, deleteNeed: storeDeleteNeed, getNeedsBySource } = useNeedStore();

const initialForm = {
  id: null,
  title: '',
  description: '',
  targetDate: '',
  qty: 1,
  regularity: 'ponctuel',
  type: 'information',
  subtype: 'none'
};

const form = reactive({ ...initialForm });
const isEditing = ref(false);

const departmentNeeds = computed(() => getNeedsBySource(props.department));

const saveNeed = () => {
  if (!form.title || !form.targetDate) return alert("Paramètres manquants : titration et échéance requises.");

  const needData = {
    title: form.title,
    description: form.description,
    targetDate: form.targetDate,
    qty: form.qty,
    regularity: form.regularity,
    type: form.type,
    subtype: form.type === 'infrastructure' ? form.subtype : 'none',
    sourceDept: props.department
  };

  if (isEditing.value && form.id) {
    updateNeed(form.id, needData);
    isEditing.value = false;
  } else {
    addNeed(needData);
  }

  Object.assign(form, initialForm);
};

const editNeed = (index) => {
  const need = departmentNeeds.value[index];
  Object.assign(form, need);
  isEditing.value = true;
};

const deleteNeed = (index) => {
  const need = departmentNeeds.value[index];
  if (confirm('Révoquer cette expression de besoin définitivement ?')) {
    storeDeleteNeed(need.id);
  }
};

const formatTime = (d) => d ? new Date(d).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' }) : 'N/A';
</script>

<style scoped>
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}

.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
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
