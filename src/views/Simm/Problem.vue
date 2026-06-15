<template>
  <AdminLayout>
    <div class="h-screen w-full bg-slate-50 dark:bg-slate-950 flex flex-col overflow-hidden font-inter transition-colors duration-500">

      <!-- Header -->
      <header class="h-28 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-b border-white dark:border-slate-800 flex items-center justify-between px-8 shrink-0 z-20 shadow-xl relative">
        <div class="absolute inset-0 bg-gradient-to-r from-amani-primary/5 to-transparent pointer-events-none"></div>
        <div class="flex items-center gap-6 relative z-10">
          <div class="w-16 h-16 bg-amani-accent rounded-xl flex items-center justify-center shadow-2xl shadow-amani-accent/20 transform rotate-3">
            <AlertTriangle class="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 class="text-3xl font-black font-poppins uppercase tracking-tighter leading-none text-amani-primary dark:text-white">
              Diagnostics <span class="text-amani-accent">Stratégiques</span>
            </h1>
            <p class="text-[10px] text-slate-400 font-black mt-2 tracking-[0.3em] flex items-center gap-2">
              <span class="w-2 h-2 bg-amani-accent rounded-full animate-pulse"></span>
              Gestion des Problématiques Terrain
            </p>
          </div>
        </div>

        <button @click="openCreateModal"
          class="px-8 py-4 bg-amani-primary text-white rounded-xl font-black text-xs uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-amani-primary/20 flex items-center gap-3 font-poppins relative z-10">
          <Plus class="w-5 h-5" />
          Nouveau Diagnostic
        </button>
      </header>

      <main class="flex-1 overflow-y-auto p-8 custom-scrollbar">
        <div class="max-w-[1600px] mx-auto animate-in fade-in slide-up duration-700">
          <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-3xl overflow-hidden">
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="bg-slate-50/50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 font-poppins">
                    <th class="px-8 py-6 text-[10px] font-black uppercase text-slate-400 tracking-widest">Produit / Projet</th>
                    <th class="px-8 py-6 text-[10px] font-black uppercase text-slate-400 tracking-widest">Problématique Identifiée</th>
                    <th class="px-8 py-6 text-[10px] font-black uppercase text-slate-400 tracking-widest">Localisation</th>
                    <th class="px-8 py-6 text-[10px] font-black uppercase text-slate-400 tracking-widest text-right">Actions</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-50 dark:divide-slate-800 font-black">
                  <tr v-for="(item, index) in diagnosticList" :key="index"
                    class="group hover:bg-amani-primary/5 dark:hover:bg-amani-primary/10 transition-colors">
                    <td class="px-8 py-6">
                      <span class="text-sm font-black text-amani-primary dark:text-white uppercase font-poppins">{{ item.product }}</span>
                    </td>
                    <td class="px-8 py-6">
                      <p class="text-xs text-slate-500 dark:text-slate-400 max-w-xl line-clamp-2 leading-relaxed">"{{ item.problems }}"</p>
                    </td>
                    <td class="px-8 py-6">
                      <span class="text-[9px] font-black text-amani-accent uppercase tracking-[0.2em] bg-amani-accent/10 px-4 py-2 rounded-xl border border-amani-accent/10">{{ item.geography }}</span>
                    </td>
                    <td class="px-8 py-6 text-right">
                      <div class="flex justify-end gap-3">
                        <button @click="openEditModal(index)"
                          class="p-3 text-amani-primary hover:bg-white dark:hover:bg-slate-800 rounded-xl transition-all shadow-sm border border-transparent hover:border-slate-100">
                          <Edit class="w-5 h-5" />
                        </button>
                        <button @click="deleteItem(index)"
                          class="p-3 text-rose-500 hover:bg-rose-500 hover:text-white rounded-xl transition-all shadow-sm">
                          <Trash2 class="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                  <tr v-if="diagnosticList.length === 0">
                    <td colspan="4" class="px-8 py-24 text-center">
                      <div class="flex flex-col items-center space-y-4 opacity-20">
                        <PackageSearch class="w-20 h-20 text-slate-300" />
                        <p class="text-xs font-black uppercase tracking-[0.4em] text-slate-400">Aucun diagnostic archivé</p>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>

      <!-- Modal de Saisie/Édition -->
      <Transition name="fade">
        <div v-if="isModalOpen" class="fixed inset-0 bg-slate-950/80 backdrop-blur-xl z-[100] flex items-center justify-center p-6">
          <div class="bg-white dark:bg-slate-900 w-full max-w-3xl rounded-xl shadow-3xl border border-white dark:border-slate-800 overflow-hidden animate-in zoom-in-95 duration-300 font-inter">
            <header class="p-10 border-b border-slate-100 dark:border-slate-800 relative group">
              <div class="absolute inset-0 bg-gradient-to-r from-amani-primary/5 to-transparent"></div>
              <div class="relative z-10 flex justify-between items-center">
                <div>
                  <span class="text-[10px] font-black uppercase tracking-widest text-amani-accent font-poppins">Workspace Analytique</span>
                  <h2 class="text-4xl font-black text-amani-primary dark:text-white tracking-tighter font-poppins mt-2">
                    {{ isEditing ? 'Édition du Diagnostic' : 'Nouveau Diagnostic' }}
                  </h2>
                </div>
                <button @click="closeModal" class="p-4 hover:bg-rose-50 text-slate-400 hover:text-rose-500 rounded-xl transition-all">
                  <X class="w-8 h-8" />
                </button>
              </div>
            </header>

            <div class="p-10 space-y-8">
              <div class="space-y-3">
                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-4 font-poppins">Description approfondie des problèmes</label>
                <textarea v-model="formData.problems"
                  class="w-full h-40 p-8 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl focus:ring-8 focus:ring-amani-primary/5 focus:border-amani-primary outline-none text-sm font-black text-slate-700 dark:text-white transition-all resize-none placeholder:opacity-20"
                  placeholder="Décrivez les défis stratégiques rencontrés..."></textarea>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="space-y-3">
                  <span class="text-[10px] font-black uppercase text-slate-400 ml-4 font-poppins">Produit / Projet Cible</span>
                  <input v-model="formData.product"
                    class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black uppercase text-slate-700 dark:text-white outline-none focus:border-amani-primary transition-all"
                    placeholder="Nom de l'entité..." />
                </div>
                <div class="space-y-3">
                  <span class="text-[10px] font-black uppercase text-slate-400 ml-4 font-poppins">Milieu Géographique</span>
                  <input v-model="formData.geography"
                    class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black uppercase text-slate-700 dark:text-white outline-none focus:border-amani-primary transition-all"
                    placeholder="Zone d'influence..." />
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="space-y-3">
                  <span class="text-[10px] font-black uppercase text-slate-400 ml-4 font-poppins">Concurrents Directs</span>
                  <input v-model="formData.univDirect"
                    class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black uppercase text-slate-700 dark:text-white outline-none focus:border-amani-primary transition-all"
                    placeholder="Concurrents majeurs..." />
                </div>
                <div class="space-y-3">
                  <span class="text-[10px] font-black uppercase text-slate-400 ml-4 font-poppins">Secteur de Référence</span>
                  <input v-model="formData.univRef"
                    class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black uppercase text-slate-700 dark:text-white outline-none focus:border-amani-primary transition-all"
                    placeholder="Domaine d'activité..." />
                </div>
              </div>

              <div class="pt-10 flex items-center justify-end gap-6 border-t border-slate-100 dark:border-slate-800">
                <button @click="closeModal"
                  class="px-8 py-5 text-[11px] font-black uppercase text-slate-400 hover:text-rose-500 transition-colors font-poppins">Annuler</button>
                <button @click="saveDiagnostic"
                  class="px-12 py-5 bg-amani-primary text-white rounded-xl font-black text-[11px] uppercase tracking-widest shadow-2xl shadow-amani-primary/20 hover:scale-105 active:scale-95 transition-all font-poppins">
                  {{ isEditing ? 'Enregistrer les modifications' : 'Confirmer l\'archivage' }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </Transition>

      <!-- Modal de Confirmation de Suppression -->
      <Transition name="fade">
        <div v-if="isConfirmOpen" class="fixed inset-0 bg-slate-950/90 backdrop-blur-2xl z-[110] flex items-center justify-center p-6">
          <div class="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-xl p-10 border border-white dark:border-slate-800 shadow-3xl text-center animate-in zoom-in-95 duration-300 font-inter">
            <div class="flex justify-center mb-8">
              <div class="w-24 h-24 bg-rose-50 dark:bg-rose-900/20 rounded-xl flex items-center justify-center border border-rose-100 dark:border-rose-900/30">
                <AlertTriangle class="w-12 h-12 text-rose-500" />
              </div>
            </div>
            <h3 class="text-3xl font-black text-slate-900 dark:text-white uppercase tracking-tighter font-poppins mb-3">Action Irréversible</h3>
            <p class="text-[10px] text-slate-500 dark:text-slate-400 font-black uppercase tracking-[0.3em] leading-relaxed mb-10">
              Êtes-vous certain de vouloir supprimer ce diagnostic stratégique de la base de données ?
            </p>
            <div class="flex gap-6">
              <button @click="isConfirmOpen = false"
                class="flex-1 px-6 py-5 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded-xl text-[10px] font-black uppercase hover:bg-slate-200 transition-all font-poppins">
                Annuler
              </button>
              <button @click="confirmDelete"
                class="flex-1 px-6 py-5 bg-rose-500 text-white rounded-xl text-[10px] font-black uppercase shadow-2xl shadow-rose-500/30 hover:scale-105 transition-all font-poppins">
                Supprimer
              </button>
            </div>
          </div>
        </div>
      </Transition>

    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import { AlertTriangle, Plus, Trash2, Edit, X, PackageSearch } from 'lucide-vue-next';
import AdminLayout from "@/components/layout/AdminLayout.vue";

const isModalOpen = ref(false);
const isConfirmOpen = ref(false);
const isEditing = ref(false);
const editIndex = ref<number | null>(null);
const indexToDelete = ref<number | null>(null);

const formData = reactive({
  problems: '',
  product: '',
  geography: '',
  univDirect: '',
  univRef: '',
});

const diagnosticList = ref<any[]>([]);

const openCreateModal = () => {
  resetForm();
  isEditing.value = false;
  isModalOpen.value = true;
};

const openEditModal = (index: number) => {
  isEditing.value = true;
  editIndex.value = index;
  Object.assign(formData, diagnosticList.value[index]);
  isModalOpen.value = true;
};

const closeModal = () => {
  isModalOpen.value = false;
  resetForm();
};

const saveDiagnostic = () => {
  if (!formData.product || !formData.problems) return;

  if (isEditing.value && editIndex.value !== null) {
    diagnosticList.value[editIndex.value] = { ...formData };
  } else {
    diagnosticList.value.unshift({ ...formData });
  }
  closeModal();
};

const deleteItem = (index: number) => {
  indexToDelete.value = index;
  isConfirmOpen.value = true;
};

const confirmDelete = () => {
  if (indexToDelete.value !== null) {
    diagnosticList.value.splice(indexToDelete.value, 1);
    indexToDelete.value = null;
    isConfirmOpen.value = false;
  }
};

const resetForm = () => {
  Object.keys(formData).forEach(key => (formData[key as keyof typeof formData] = ''));
  editIndex.value = null;
};
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(63, 94, 181, 0.1);
  border-radius: 12px;
}
.fade-enter-active, .fade-leave-active { transition: opacity 0.4s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
