<template>
  <div class="p-8 space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
    <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
      <div>
        <h1 class="text-4xl font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none">
          Gestion des <span class="text-amani-primary">Agents</span>
        </h1>
        <p class="text-[11px] text-slate-400 uppercase font-black tracking-[0.4em] mt-3 font-poppins flex items-center gap-3">
          <span class="w-2 h-2 bg-amani-primary rounded-full animate-pulse shadow-[0_0_8px_#3F5EB5]"></span>
          Personnel logistique & affectation
        </p>
      </div>
      <button @click="openModal()"
        class="px-10 py-5 bg-amani-primary text-white rounded-2xl text-[11px] font-black uppercase tracking-[0.3em] shadow-3xl shadow-amani-primary/20 hover:scale-105 transition-all active:scale-95 flex items-center gap-4 font-poppins">
        <UserPlus class="w-5 h-5" /> Nouvel Agent
      </button>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-8 rounded-3xl border border-white dark:border-slate-800 shadow-3xl">
        <p class="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-3 font-poppins">Effectif Total</p>
        <p class="text-5xl font-black font-poppins text-slate-900 dark:text-white">{{ agents.length }}</p>
      </div>
    </div>

    <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-3xl border border-white dark:border-slate-800 shadow-3xl overflow-hidden">
      <div class="p-8 border-b border-slate-50 dark:border-slate-800 flex items-center gap-4 bg-slate-50/50 dark:bg-slate-950/50">
        <div class="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center shadow-lg"><Users class="w-6 h-6" /></div>
        <div>
          <h2 class="text-xl font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins">Liste des Agents</h2>
          <p class="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">{{ agents.length }} agents enregistrés</p>
        </div>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="text-slate-400 text-[10px] font-black uppercase tracking-widest bg-slate-50/20 border-b border-slate-100 dark:border-slate-800 font-poppins">
              <th class="p-8">Matricule</th>
              <th class="p-8">Nom & Prénom</th>
              <th class="p-8">Poste</th>
              <th class="p-8">Téléphone</th>
              <th class="p-8">Email</th>
              <th class="p-8">Zone Affectée</th>
              <th class="p-8 text-center">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
            <tr v-for="a in agents" :key="a.id" class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all">
              <td class="p-8"><span class="text-xs font-black text-amani-primary font-poppins">{{ a.id }}</span></td>
              <td class="p-8">
                <p class="text-sm font-black text-slate-900 dark:text-white font-poppins group-hover:text-amani-primary transition-colors">{{ a.prenom }} {{ a.nom }}</p>
              </td>
              <td class="p-8"><span class="text-xs font-black text-slate-500 uppercase">{{ a.poste }}</span></td>
              <td class="p-8"><span class="text-xs font-black text-slate-400">{{ a.telephone }}</span></td>
              <td class="p-8"><span class="text-xs font-black text-slate-400">{{ a.email }}</span></td>
              <td class="p-8">
                <span class="px-4 py-1.5 bg-amani-primary/10 text-amani-primary rounded-lg text-[9px] font-black uppercase tracking-widest border border-amani-primary/20">{{ a.zone_affectee }}</span>
              </td>
              <td class="p-8 text-center">
                <div class="flex items-center justify-center gap-2">
                  <button @click="editAgent(a)" class="px-4 py-2 bg-white dark:bg-slate-800 text-slate-400 hover:text-amani-primary rounded-lg border border-slate-100 dark:border-slate-700 text-[9px] font-black uppercase tracking-widest transition-all"><Edit3 class="w-4 h-4" /></button>
                  <button @click="confirmDelete(a)" class="px-4 py-2 bg-rose-500/10 text-rose-500 rounded-lg text-[9px] font-black uppercase tracking-widest hover:bg-rose-500 hover:text-white transition-all border border-rose-500/20"><Trash2 class="w-4 h-4" /></button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <Modal v-if="showModal" @close="closeModal">
      <template #body>
        <div class="relative w-full max-w-3xl bg-white dark:bg-slate-900 rounded-3xl shadow-4xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-500">
          <header class="p-8 bg-slate-950 text-white flex justify-between items-center shrink-0">
            <div class="flex items-center gap-6">
              <div class="w-14 h-14 bg-amani-primary rounded-2xl flex items-center justify-center shadow-3xl"><Users class="w-8 h-8" /></div>
              <div><h3 class="text-2xl font-black uppercase tracking-tighter font-poppins leading-none">{{ editId ? 'Éditer' : 'Nouvel' }} <span class="text-amani-primary">Agent</span></h3></div>
            </div>
            <button @click="closeModal" class="p-4 hover:bg-white/10 rounded-2xl transition-all"><X class="w-8 h-8" /></button>
          </header>
          <div class="p-10 space-y-8">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div class="space-y-3">
                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Matricule</label>
                <input v-model="form.id" :disabled="!!editId" class="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-xs font-black uppercase tracking-widest outline-none shadow-inner dark:text-white disabled:opacity-50" />
              </div>
              <div class="space-y-3">
                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Poste</label>
                <input v-model="form.poste" class="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-xs font-black uppercase tracking-widest outline-none shadow-inner dark:text-white" />
              </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div class="space-y-3">
                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Nom</label>
                <input v-model="form.nom" class="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-xs font-black uppercase tracking-widest outline-none shadow-inner dark:text-white" />
              </div>
              <div class="space-y-3">
                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Prénom</label>
                <input v-model="form.prenom" class="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-xs font-black uppercase tracking-widest outline-none shadow-inner dark:text-white" />
              </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div class="space-y-3">
                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Téléphone</label>
                <input v-model="form.telephone" class="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-xs font-black uppercase tracking-widest outline-none shadow-inner dark:text-white" />
              </div>
              <div class="space-y-3">
                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Email</label>
                <input v-model="form.email" type="email" class="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-xs font-black lowercase tracking-widest outline-none shadow-inner dark:text-white" />
              </div>
            </div>
            <div class="space-y-3">
              <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Zone d'Affectation</label>
              <input v-model="form.zone_affectee" class="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-xs font-black uppercase tracking-widest outline-none shadow-inner dark:text-white" />
            </div>
          </div>
          <footer class="p-8 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-6 shrink-0">
            <button @click="closeModal" class="px-10 py-5 bg-white dark:bg-slate-800 text-slate-400 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:text-rose-500 transition-all font-poppins">Annuler</button>
            <button @click="saveAgent" :disabled="!form.nom || !form.prenom"
              class="px-14 py-5 bg-amani-primary text-white rounded-2xl text-[11px] font-black uppercase tracking-[0.4em] shadow-3xl shadow-amani-primary/40 hover:scale-105 active:scale-95 transition-all font-poppins flex items-center gap-4 disabled:opacity-30">
              <Save class="w-6 h-6" /> {{ editId ? 'Sauvegarder' : 'Créer' }}
            </button>
          </footer>
        </div>
      </template>
    </Modal>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Modal from '@/components/profile/Modal.vue'
import { useStockageStore, type Agent } from '@/composables/useStockageStore'
import { UserPlus, Users, Edit3, Trash2, Save, X } from 'lucide-vue-next'

const store = useStockageStore()
const { agents, addAgent, updateAgent, removeAgent } = store

const showModal = ref(false)
const editId = ref('')
const form = ref<Agent>({ id: '', nom: '', prenom: '', poste: '', telephone: '', email: '', zone_affectee: '' })

function openModal() {
  editId.value = ''
  form.value = { id: `AG-${Date.now()}`, nom: '', prenom: '', poste: '', telephone: '', email: '', zone_affectee: '' }
  showModal.value = true
}

function editAgent(a: Agent) {
  editId.value = a.id
  form.value = { ...a }
  showModal.value = true
}

function closeModal() { showModal.value = false }

function saveAgent() {
  if (editId.value) updateAgent(editId.value, { ...form.value })
  else addAgent({ ...form.value })
  closeModal()
}

function confirmDelete(a: Agent) {
  if (confirm(`Supprimer ${a.prenom} ${a.nom} ?`)) removeAgent(a.id)
}
</script>

<style scoped>
.shadow-3xl { box-shadow: 0 35px 60px -15px rgba(0, 0, 0, 0.3); }
.shadow-4xl { box-shadow: 0 50px 100px -20px rgba(0, 0, 0, 0.4); }
</style>
