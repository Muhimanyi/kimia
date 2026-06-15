<template>
  <div class="grid grid-cols-12 gap-6 animate-in fade-in duration-700 p-6 min-h-screen">

    <div class="col-span-12 xl:col-span-4 space-y-6">
      <div
        class="bg-slate-50/50 dark:bg-gray-950/50  p-6 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 sticky top-6">
        <div class="flex items-center gap-4 mb-8">
          <div
            class="w-12 h-12 bg-amani-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-amani-primary">
            <span class="text-xl">👤</span>
          </div>
          <div>
            <h3 class="text-lg font-black uppercase  tracking-tighter dark:text-white ">Nouvel Agent</h3>
            <p class="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Génération
              Matricule :
              <span class="text-amani-primary font-mono">{{ generatedMatricule }}</span>
            </p>
          </div>
        </div>

        <form @submit.prevent="submitAgent" class="space-y-5">
          <div class="space-y-3">
            <p class="text-[10px] font-black text-amani-primary uppercase tracking-widest ml-2 ">//
              État Civil</p>
            <input v-model="form.nom" type="text" placeholder="Nom Complet"
              class="w-full dark:bg-slate-50/10 p-4 bg-slate-50 rounded-xl dark:text-white border-none text-xs font-bold focus:ring-2 ring-amani-primary/20 transition-all">

            <div class="grid grid-cols-2 gap-3">
              <input v-model="form.lieuNaissance" type="text" placeholder="Lieu de Naissance"
                class="dark:bg-slate-50/10 p-4 bg-slate-50 rounded-xl dark:text-white border-none text-xs font-bold">
              <div class="relative">
                <input v-model="form.dateNaissance" type="date"
                  class="w-full dark:bg-slate-50/10 p-4 bg-slate-50 rounded-xl border-none text-[10px] font-bold text-slate-600">
                <span
                  class="absolute -top-2 left-3 text-[7px] font-black text-slate-400 bg-slate-50/50 dark:bg-gray-950/50 px-1 uppercase">Naissance</span>
              </div>
            </div>
            <input v-model="form.idCard" type="text" placeholder="Numéro d'Identité (ID/Passeport)"
              class="w-full dark:bg-slate-50/10 p-4 bg-slate-50 rounded-xl dark:text-white border-none text-xs font-bold">
          </div>

          <div class="space-y-3">
            <p class="text-[10px] font-black text-amani-primary uppercase tracking-widest ml-2 ">//
              Coordonnées & Expertise</p>
            <div class="grid grid-cols-2 gap-3">
              <input v-model="form.tel" type="tel" placeholder="Tél Privé"
                class="dark:bg-slate-50/10 p-4 bg-slate-50 rounded-xl dark:text-white border-none text-xs font-bold">
              <input v-model="form.email" type="email" placeholder="Email Perso"
                class="dark:bg-slate-50/10 p-4 bg-slate-50 rounded-xl dark:text-white border-none text-xs font-bold">
            </div>
            <input v-model="form.adresse" type="text" placeholder="Adresse Physique"
              class="w-full dark:bg-slate-50/10 p-4 bg-slate-50 rounded-xl dark:text-white border-none text-xs font-bold">
            <input v-model="form.specialisation" type="text" placeholder="Spécialisation (Ex: Électromécanique)"
              class="w-full p-4 bg-emerald-50/50 dark:bg-emerald-900/20 rounded-xl border-none text-xs font-black text-emerald-700 dark:text-emerald-400 placeholder:text-emerald-300 dark:placeholder:text-emerald-700">
          </div>

          <div class="space-y-3 p-6 bg-slate-900 rounded-xl text-white">
            <p class="text-[10px] font-black text-emerald-400 uppercase tracking-widest ">//
              Contrat & Social</p>
            <div class="grid grid-cols-2 gap-3">
              <select v-model="form.typeContrat"
                class="bg-slate-800 border-none rounded-xl text-[10px] font-black p-3 text-white">
                <option value="" disabled>SÉLECTIONNER TYPE</option>
                <option>CDI</option>
                <option>CDD</option>
                <option>INTÉRIM</option>
              </select>
              <input v-model="form.numContrat" type="text" placeholder="N° Contrat"
                class="bg-slate-800 border-none rounded-xl text-[10px] font-black p-3 text-emerald-400">
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div class="relative">
                <input v-model="form.dateDebut" type="date"
                  class="w-full bg-slate-800 border-none rounded-xl text-[9px] font-black p-3 text-white">
                <span class="absolute -top-2 left-2 text-[7px] text-slate-500 font-black uppercase">Début</span>
              </div>
              <div class="relative">
                <input v-model="form.dateFin" type="date"
                  class="w-full bg-slate-800 border-none rounded-xl text-[9px] font-black p-3 text-white">
                <span class="absolute -top-2 left-2 text-[7px] text-slate-500 font-black uppercase">Fin</span>
              </div>
            </div>

            <input v-model="form.cnss" type="text" placeholder="N° Affiliation CNSS"
              class="w-full bg-slate-800 border-none rounded-xl text-[10px] font-black p-3 text-emerald-400">

            <div class="flex items-center justify-between bg-slate-800 p-3 rounded-xl border border-white/5">
              <span class="text-[9px] font-black uppercase tracking-tighter">Période Paiement :</span>
              <div class="flex gap-3">
                <label class="text-[9px] font-bold flex items-center gap-1 cursor-pointer"><input
                    v-model="form.frequencePaie" type="radio" value="Mensuel" class="accent-amani-primary">
                  Mensuel</label>
                <label class="text-[9px] font-bold flex items-center gap-1 cursor-pointer"><input
                    v-model="form.frequencePaie" type="radio" value="Journalier" class="accent-amani-primary">
                  Journalier</label>
              </div>
            </div>
          </div>

          <div class="space-y-3">
            <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2 ">
              Dépandants (Famille)</p>
            <div class="flex gap-2">
              <input v-model="tempDependant.nom" type="text" placeholder="Nom Dépendant"
                class="flex-1 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl text-[10px] font-bold border-none dark:text-white">
              <input v-model="tempDependant.dateNais" type="date"
                class="w-32 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl text-[10px] font-bold border-none dark:text-white">
              <button @click.prevent="addDependant"
                class="px-4 bg-slate-200 hover:bg-amani-primary hover:text-white transition-all rounded-xl font-black">+</button>
            </div>
            <div class="flex flex-wrap gap-2">
              <span v-for="(dep, index) in form.dependants" :key="index"
                class="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-[8px] font-black uppercase flex items-center gap-2 dark:text-slate-300">
                {{ dep.nom }} ({{ dep.dateNais }})
                <button @click="form.dependants.splice(index, 1)" class="text-rose-500">×</button>
              </span>
            </div>
          </div>

          <button
            class="w-full py-5 bg-amani-primary text-white rounded-xl font-black uppercase text-xs tracking-[0.2em] shadow-xl shadow-emerald-200 hover:scale-[1.02] active:scale-95 transition-all">
            Valider l'Inscription
          </button>
        </form>
      </div>
    </div>

    <div class="col-span-12 xl:col-span-8 space-y-6">
      <div class="grid grid-cols-3 gap-4">
        <div v-for="stat in stats" :key="stat.label"
          class="bg-slate-50/50 dark:bg-gray-950/50 p-6 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm">
          <p class="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">{{ stat.label }}</p>
          <p class="text-2xl font-black  tracking-tighter dark:text-white" :class="stat.color">{{ stat.value }}</p>
        </div>
      </div>

      <div class="bg-slate-50/50 dark:bg-gray-950/50 rounded-xl border border-slate-100 shadow-xl overflow-hidden">
        <div class="p-6 border-b border-slate-50 dark:border-slate-800 flex justify-between items-center ">
          <h4 class="text-xs font-black uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Registre
            Matricule Actif</h4>
          <input type="text" placeholder="Rechercher un agent ou une spé..."
            class="bg-white dark:bg-slate-800 text-black dark:text-white border-none rounded-full px-6 py-2 text-xs font-bold shadow-inner w-64">
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-slate-50/80 dark:bg-slate-50/10 text-nowrap">
                <th class="p-6 text-[10px] font-black uppercase text-slate-400 tracking-tighter">
                  Identité & Matricule</th>
                <th class="p-6 text-[10px] font-black uppercase text-slate-400 tracking-tighter">
                  Contrat & Social</th>
                <th class="p-6 text-[10px] font-black uppercase text-slate-400 tracking-tighter">
                  Validité Contrat</th>
                <th class="p-6 text-[10px] font-black uppercase text-slate-400 tracking-tighter">
                  Statut</th>
                <th class="p-6 text-[10px] font-black uppercase text-slate-400 tracking-tighter text-right">
                  Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-50 dark:divide-slate-800">
              <tr v-for="agent in agents" :key="agent.matricule" class="hover:bg-emerald-50/30 dark:hover:bg-emerald-900/10 transition-all group">
                <td class="p-6">
                  <div class="flex items-center gap-4">
                    <div
                      class="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-black text-[10px]  shadow-lg shadow-slate-200">
                      {{ agent.initiales }}
                    </div>
                    <div>
                      <p class="text-xs font-black uppercase tracking-tight dark:text-white">{{ agent.nom }}
                      </p>
                      <p class="text-[9px] font-bold text-amani-primary font-mono">{{
                        agent.matricule }}</p>
                    </div>
                  </div>
                </td>
                <td class="p-6">
                  <div class="space-y-1">
                    <span class="px-2 py-1 bg-slate-100 rounded text-[8px] font-black uppercase text-slate-500">{{
                      agent.typeContrat }}</span>
                    <p class="text-[9px] font-bold text-slate-400 ">CNSS: {{ agent.cnss }}
                    </p>
                    <p class="text-[8px] font-black text-indigo-500 uppercase">{{
                      agent.frequencePaie }}</p>
                  </div>
                </td>
                <td class="p-6">
                  <p class="text-[10px] font-black text-slate-700 dark:text-slate-300">Fin : {{ agent.dateFin
                    || 'Indéterminée' }}</p>
                  <p class="text-[8px] font-bold text-slate-400 dark:text-slate-500 uppercase">Spé: {{
                    agent.specialisation }}</p>
                </td>
                <td class="p-6 text-center">
                  <div :class="getStatusClass(agent.statut)"
                    class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest">
                    <span class="w-1.5 h-1.5 rounded-full bg-current"></span>
                    {{ agent.statut }}
                  </div>
                </td>
                <td class="p-6 text-right">
                  <button
                    class="text-slate-300 hover:text-amani-primary transition-colors font-black text-xl">•••</button>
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
import { ref, computed } from 'vue';

// 1. GÉNÉRATION AUTOMATIQUE DU MATRICULE
const generatedMatricule = computed(() => {
  const year = new Date().getFullYear().toString().slice(-2);
  const random = Math.floor(1000 + Math.random() * 9000);
  return `EMP-${year}-${random}`;
});

// 2. ÉTAT DU FORMULAIRE COMPLÉTÉ
const form = ref({
  nom: '',
  lieuNaissance: '',
  dateNaissance: '',
  idCard: '',
  statut: 'Actif',
  tel: '',
  email: '',
  adresse: '',
  specialisation: '',
  typeContrat: '',
  numContrat: '',
  dateDebut: '',
  dateFin: '',
  frequencePaie: 'Mensuel',
  cnss: '',
  dependants: []
});

const tempDependant = ref({ nom: '', dateNais: '' });

// 3. ACTIONS
const addDependant = () => {
  if (tempDependant.value.nom) {
    form.value.dependants.push({ ...tempDependant.value });
    tempDependant.value = { nom: '', dateNais: '' };
  }
};

const submitAgent = () => {
  alert("Agent Enregistré avec le Matricule : " + generatedMatricule.value);
};

// 4. DONNÉES STATIQUES POUR LA DÉMO
const stats = [
  { label: 'Effectif Global', value: '42', color: 'text-amani-primary' },
  { label: 'Cotisants CNSS', value: '38', color: 'text-amani-accent' },
  { label: 'En Formation', value: '04', color: 'text-indigo-500' }
];

const agents = ref([
  {
    nom: 'Amani Jean', initiales: 'AJ', matricule: 'EMP-6-001',
    typeContrat: 'CDI', cnss: '882-9011-X', specialisation: 'Maintenance Industrielle',
    statut: 'Actif', frequencePaie: 'Mensuel', dateFin: '-'
  },
  {
    nom: 'Kabange Sarah', initiales: 'KS', matricule: 'EMP-6-002',
    typeContrat: 'CDD', cnss: '771-4040-Y', specialisation: 'Comptabilité Analytique',
    statut: 'Actif', frequencePaie: 'Mensuel', dateFin: '2026-12-30'
  }
]);

const getStatusClass = (status) => {
  const map = {
    'Actif': 'bg-emerald-100 text-amani-primary',
    'Suspendu': 'bg-rose-100 text-rose-600',
    'Mission': 'bg-indigo-100 text-indigo-600',
    'Formation': 'bg-amber-100 text-amber-600'
  };
  return map[status] || 'bg-slate-100 text-slate-500';
};
</script>

<style scoped>
input::placeholder {
  font-size: 10px;
  font-weight: 800;
  opacity: 0.4;
  text-transform: uppercase;
}

input:focus {
  outline: none;
}

select:focus {
  outline: none;
}
</style>
