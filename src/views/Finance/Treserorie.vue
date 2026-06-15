<template>
  <AdminLayout>
    <div class="p-6 bg-slate-50/50 dark:bg-gray-950/50 min-h-screen backdrop-blur-sm pb-20">

      <!-- Header Section -->
      <div class="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6 animate-fade-in">
        <div class="relative">
          <div
            class="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-amani-primary to-amani-accent rounded-full hidden md:block">
          </div>
          <h1 class="text-3xl font-black text-slate-800 dark:text-white uppercase tracking-tighter ">Direction de la
            <span class="text-amani-primary">Trésorerie</span></h1>
          <div class="flex gap-4 mt-2">
            <span
              class="text-[10px] bg-amani-primary/10 text-amani-primary px-3 py-1 rounded-lg font-black uppercase tracking-widest  border border-amani-primary/20 shadow-sm">Trésorerie
              Totale: {{ formatNumber(totalGlobalBalance) }} $</span>
            <span
              class="text-[10px] bg-slate-100 dark:bg-gray-800 text-slate-600 dark:text-slate-400 px-3 py-1 rounded-lg font-black uppercase tracking-widest  border border-slate-200 dark:border-gray-700">BFR
              Global: {{ formatNumber(totalBFR) }} $</span>
          </div>
        </div>

        <nav
          class="p-1.5 bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800 shadow-xl inline-flex flex-wrap gap-2 animate-fade-in-right">
          <button v-for="tab in tabs" :key="tab.id" @click="currentTab = tab.id" :class="[
            currentTab === tab.id ? 'bg-amani-primary text-white shadow-lg shadow-amani-primary/20 scale-105' : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
          ]"
            class="px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 active:scale-95  whitespace-nowrap">
            {{ tab.label }}
          </button>
        </nav>
      </div>

      <div v-if="currentTab === 'bfr'" class="space-y-6">

        <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 class="font-black uppercase text-xs mb-4 text-slate-800">Ajouter un suivi BFR</h3>
          <form @submit.prevent="addBFRProject" class="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
            <div>
              <label class="text-[10px] font-bold uppercase text-slate-500">Nom du Projet</label>
              <input v-model="newBfr.name" type="text" placeholder="Ex: Projet 3"
                class="w-full p-2.5 bg-slate-50 border-none rounded-xl text-sm mt-1" required>
            </div>
            <div>
              <label class="text-[10px] font-bold uppercase text-slate-500">Réf. Projet</label>
              <input v-model="newBfr.id" type="text" placeholder="Ex: PRJ-3"
                class="w-full p-2.5 bg-slate-50 border-none rounded-xl text-sm mt-1" required>
            </div>
            <div class="md:col-span-2">
              <label class="text-[10px] font-bold uppercase text-slate-500">Capital Initial ($)</label>
              <input v-model.number="newBfr.capital" type="number" placeholder="0.00"
                class="w-full p-2.5 bg-slate-50 border-none rounded-xl text-sm mt-1 font-mono">
            </div>
            <button type="submit"
              class="w-full py-2.5 bg-slate-900 text-white rounded-xl text-xs font-black uppercase hover:bg-slate-800 transition-colors">Créer
              le projet</button>
          </form>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div v-for="(project, pIdx) in bfrData" :key="pIdx"
            class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div class="bg-slate-900 p-4 text-white flex justify-between items-center">
              <h3 class="font-black uppercase text-sm ">{{ project.name }}</h3>
              <span class="text-xs text-slate-400 font-mono">Réf: {{ project.id }}</span>
            </div>
            <table class="w-full text-xs text-left">
              <thead class="bg-slate-50 border-b border-slate-100 uppercase text-[10px] text-slate-500">
                <tr>
                  <th class="p-3">Catégorie</th>
                  <th class="p-3 text-right">Niveau Actuel</th>
                  <th class="p-3 text-right">Limite Max</th>
                  <th class="p-3 w-32 text-center">Alerte</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-50">
                <tr v-for="row in project.indicators" :key="row.label" class="hover:bg-slate-50">
                  <td class="p-3 font-bold text-slate-700">{{ row.label }} <br><span
                      class="text-[9px] text-slate-400 font-normal">{{ row.sub }}</span></td>
                  <td class="p-3 text-right font-mono font-black text-slate-900">{{ formatNumber(row.current) }} $</td>
                  <td class="p-3 text-right font-mono">{{ formatNumber(row.limit) }} $</td>
                  <td class="p-3">
                    <div class="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div
                        :class="['h-full rounded-full', (row.current / row.limit) > 0.9 ? 'bg-rose-500' : 'bg-blue-500']"
                        :style="{ width: Math.min((row.current / row.limit) * 100, 100) + '%' }"></div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div v-if="currentTab === 'plan'" class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">

        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-sm">
            <thead>
              <tr class="bg-slate-50 border-b border-slate-200 text-slate-600">
                <th
                  class="sticky left-0 bg-slate-50 z-20 p-4 text-left font-bold border-r w-72 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)] uppercase text-[10px]">
                  Flux Prévisionnels</th>
                <th v-for="month in months" :key="month"
                  class="p-4 text-center font-black min-w-[120px] text-[10px] uppercase tracking-tighter">{{ month }}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="bg-emerald-600 text-white">
                <td colspan="13" class="px-4 py-2 font-black uppercase text-[10px] tracking-widest">1. Encaissements
                  (Entrées)</td>
              </tr>
              <tr class="bg-emerald-50/50  text-emerald-800 font-bold text-[11px]">
                <td class="sticky left-0 bg-emerald-50 p-4 border-r border-emerald-100 ">Exploitation (CA,
                  clients...)</td>
                <td v-for="(val, i) in subTotals.incomes.op" :key="i" class="p-4 text-right font-mono">{{
                  formatNumber(val) }}</td>
              </tr>
              <tr v-for="(item, idx) in treasury.incomes.operating" :key="'inc-op-' + idx"
                class="group hover:bg-slate-50 transition-colors">
                <td
                  class="sticky left-0 bg-white group-hover:bg-slate-50 p-4 border-r flex justify-between items-center shadow-[2px_0_5px_-2px_rgba(0,0,0,0.05)]">
                  <input v-model="item.label"
                    class="bg-transparent border-none focus:ring-0 p-0 w-full text-slate-600 font-medium">
                  <button @click="removeRow('incomes', 'operating', idx)"
                    class="text-rose-400 opacity-0 group-hover:opacity-100 ml-2">×</button>
                </td>
                <td v-for="(_, m) in 12" :key="m" class="p-2 border-l border-slate-100">
                  <input type="number" v-model.number="item.values[m]"
                    class="w-full text-right bg-transparent border-none focus:ring-1 focus:ring-emerald-500 rounded font-mono text-xs p-1">
                </td>
              </tr>
              <tr class="bg-emerald-50/50  text-emerald-800 font-bold text-[11px]">
                <td class="sticky left-0 bg-emerald-50 p-4 border-r border-emerald-100 ">Hors Exploitation
                  (Financier, Exceptionnel...)</td>
                <td v-for="(val, i) in subTotals.incomes.nonOp" :key="i" class="p-4 text-right font-mono">{{
                  formatNumber(val) }}</td>
              </tr>
              <tr v-for="(item, idx) in treasury.incomes.nonOperating" :key="'inc-nonop-' + idx"
                class="group hover:bg-slate-50 transition-colors">
                <td
                  class="sticky left-0 bg-white group-hover:bg-slate-50 p-4 border-r flex justify-between items-center shadow-[2px_0_5px_-2px_rgba(0,0,0,0.05)]">
                  <input v-model="item.label"
                    class="bg-transparent border-none focus:ring-0 p-0 w-full text-slate-600 font-medium">
                  <button @click="removeRow('incomes', 'nonOperating', idx)"
                    class="text-rose-400 opacity-0 group-hover:opacity-100 ml-2">×</button>
                </td>
                <td v-for="(_, m) in 12" :key="m" class="p-2 border-l border-slate-100">
                  <input type="number" v-model.number="item.values[m]"
                    class="w-full text-right bg-transparent border-none focus:ring-1 focus:ring-emerald-500 rounded font-mono text-xs p-1">
                </td>
              </tr>

              <tr class="bg-rose-600 text-white border-t-4 border-white">
                <td colspan="13" class="px-4 py-2 font-black uppercase text-[10px] tracking-widest">2. Décaissements
                  (Sorties)</td>
              </tr>
              <tr class="bg-rose-50/50  text-rose-800 font-bold text-[11px]">
                <td class="sticky left-0 bg-rose-50 p-4 border-r border-rose-100 ">Exploitation (Charges,
                  salaires...)</td>
                <td v-for="(val, i) in subTotals.expenses.op" :key="i" class="p-4 text-right font-mono">{{
                  formatNumber(val) }}</td>
              </tr>
              <tr v-for="(item, idx) in treasury.expenses.operating" :key="'exp-op-' + idx"
                class="group hover:bg-slate-50 transition-colors">
                <td
                  class="sticky left-0 bg-white group-hover:bg-slate-50 p-4 border-r flex justify-between items-center shadow-[2px_0_5px_-2px_rgba(0,0,0,0.05)]">
                  <input v-model="item.label"
                    class="bg-transparent border-none focus:ring-0 p-0 w-full text-slate-600 font-medium">
                  <button @click="removeRow('expenses', 'operating', idx)"
                    class="text-rose-400 opacity-0 group-hover:opacity-100 ml-2">×</button>
                </td>
                <td v-for="(_, m) in 12" :key="m" class="p-2 border-l border-slate-100">
                  <input type="number" v-model.number="item.values[m]"
                    class="w-full text-right bg-transparent border-none focus:ring-1 focus:ring-rose-500 rounded font-mono text-xs p-1">
                </td>
              </tr>
              <tr class="bg-rose-50/50  text-rose-800 font-bold text-[11px]">
                <td class="sticky left-0 bg-rose-50 p-4 border-r border-rose-100 ">Hors Exploitation
                  (Investissements, Impôts...)</td>
                <td v-for="(val, i) in subTotals.expenses.nonOp" :key="i" class="p-4 text-right font-mono">{{
                  formatNumber(val) }}</td>
              </tr>
              <tr v-for="(item, idx) in treasury.expenses.nonOperating" :key="'exp-nonop-' + idx"
                class="group hover:bg-slate-50 transition-colors">
                <td
                  class="sticky left-0 bg-white group-hover:bg-slate-50 p-4 border-r flex justify-between items-center shadow-[2px_0_5px_-2px_rgba(0,0,0,0.05)]">
                  <input v-model="item.label"
                    class="bg-transparent border-none focus:ring-0 p-0 w-full text-slate-600 font-medium">
                  <button @click="removeRow('expenses', 'nonOperating', idx)"
                    class="text-rose-400 opacity-0 group-hover:opacity-100 ml-2">×</button>
                </td>
                <td v-for="(_, m) in 12" :key="m" class="p-2 border-l border-slate-100">
                  <input type="number" v-model.number="item.values[m]"
                    class="w-full text-right bg-transparent border-none focus:ring-1 focus:ring-rose-500 rounded font-mono text-xs p-1">
                </td>
              </tr>

              <tr class="bg-slate-900 text-white border-t-4 border-slate-800">
                <td
                  class="sticky left-0 bg-slate-900 p-4 font-black border-r shadow-[2px_0_5px_-2px_rgba(0,0,0,0.3)] uppercase text-[10px]">
                  Solde du Mois</td>
                <td v-for="(net, i) in monthlyNet" :key="i"
                  :class="['p-4 text-right font-mono font-bold', net >= 0 ? 'text-emerald-400' : 'text-rose-400']">{{
                    formatNumber(net) }}</td>
              </tr>
              <tr class="bg-blue-900 text-white">
                <td
                  class="sticky left-0 bg-blue-900 p-4 font-black border-r shadow-[2px_0_5px_-2px_rgba(0,0,0,0.3)] uppercase text-[10px]">
                  Trésorerie Cumulée</td>
                <td v-for="(balance, i) in cumulativeBalance" :key="i"
                  :class="['p-4 text-right font-mono font-black text-lg', balance >= 0 ? 'text-blue-200' : 'text-rose-300']">
                  {{ formatNumber(balance) }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="p-4 bg-slate-50 border-t border-slate-200 flex gap-2 items-center flex-wrap">
          <span class="text-xs font-bold text-slate-500 uppercase mr-4">Ajouter une ligne au plan :</span>
          <button @click="addRow('incomes', 'operating')"
            class="px-4 py-2 bg-emerald-100 text-emerald-700 hover:bg-emerald-200 transition-colors rounded-xl text-[10px] font-black uppercase">+
            Entrée (Exploitation)</button>
          <button @click="addRow('incomes', 'nonOperating')"
            class="px-4 py-2 bg-emerald-100 text-emerald-700 hover:bg-emerald-200 transition-colors rounded-xl text-[10px] font-black uppercase">+
            Entrée (Hors Exploitation)</button>
          <button @click="addRow('expenses', 'operating')"
            class="px-4 py-2 bg-rose-100 text-rose-700 hover:bg-rose-200 transition-colors rounded-xl text-[10px] font-black uppercase">+
            Sortie (Exploitation)</button>
          <button @click="addRow('expenses', 'nonOperating')"
            class="px-4 py-2 bg-rose-100 text-rose-700 hover:bg-rose-200 transition-colors rounded-xl text-[10px] font-black uppercase">+
            Sortie (Hors Exploitation)</button>
        </div>
      </div>

      <div v-if="currentTab === 'accounts'" class="space-y-6">

        <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 class="font-black uppercase text-xs mb-4 text-slate-800">Créer un nouveau compte</h3>
          <form @submit.prevent="addAccount" class="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
            <div>
              <label class="text-[10px] font-bold uppercase text-slate-500">Catégorie</label>
              <select v-model="newAccount.category" class="w-full p-2.5 bg-slate-50 border-none rounded-xl text-sm mt-1"
                required>
                <option value="Caisse">Caisse</option>
                <option value="Caisse Projet">Caisse par Projet</option>
                <option value="Petty Cash">Petty Caisse</option>
                <option value="Banque">Banque</option>
                <option value="Mobile Money">Mobile Money</option>
              </select>
            </div>
            <div>
              <label class="text-[10px] font-bold uppercase text-slate-500">Nom du Compte</label>
              <input v-model="newAccount.label" type="text" placeholder="Ex: Caisse Principale"
                class="w-full p-2.5 bg-slate-50 border-none rounded-xl text-sm mt-1" required>
            </div>
            <div>
              <label class="text-[10px] font-bold uppercase text-slate-500">Code / Réf</label>
              <input v-model="newAccount.code" type="text" placeholder="Ex: CS-MAIN"
                class="w-full p-2.5 bg-slate-50 border-none rounded-xl text-sm mt-1">
            </div>
            <div>
              <label class="text-[10px] font-bold uppercase text-slate-500">Agent Assigné</label>
              <input v-model="newAccount.agent" type="text" placeholder="Nom de l'agent"
                class="w-full p-2.5 bg-slate-50 border-none rounded-xl text-sm mt-1">
            </div>
            <div>
              <label class="text-[10px] font-bold uppercase text-slate-500">Lier à une entreprise</label>
              <select v-model="newAccount.entreprise"
                class="w-full p-2.5 bg-slate-50 border-none rounded-xl text-sm mt-1">
                <option :value="null">Aucune</option>
                <option v-for="e in entreprises" :key="e.id" :value="e.name">{{ e.name }}</option>
              </select>
            </div>
            <div>
              <label class="text-[10px] font-bold uppercase text-slate-500">Frais Tenue ($)</label>
              <input v-model.number="newAccount.fees_maintenance" type="number" placeholder="0.00"
                class="w-full p-2.5 bg-slate-50 border-none rounded-xl text-sm mt-1">
            </div>
            <div>
              <label class="text-[10px] font-bold uppercase text-slate-500">Frais Transfert (%)</label>
              <input v-model.number="newAccount.fees_transfer" type="number" placeholder="0.00"
                class="w-full p-2.5 bg-slate-50 border-none rounded-xl text-sm mt-1">
            </div>
            <button type="submit"
              class="w-full py-2.5 bg-blue-600 text-white rounded-xl text-xs font-black uppercase hover:bg-blue-700 transition-colors">Ajouter</button>
          </form>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div v-for="(category, name) in accounts" :key="name"
            class="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
            <div
              class="bg-slate-50 px-4 py-3 border-b border-slate-200 font-black text-slate-700 uppercase text-[10px]">
              {{ name }}
            </div>
            <div class="divide-y divide-slate-100">
              <div v-for="acc in category" :key="acc.id" class="p-4 hover:bg-slate-50 transition-colors">
                <div class="flex justify-between mb-2">
                  <span class="font-bold text-slate-800 text-sm">{{ acc.label }} <br>
                    <span class="text-[9px] text-slate-400 font-normal">Assigné: {{ acc.agent }}</span>
                    <span v-if="acc.entreprise" class="block text-[9px] text-blue-500 font-bold">Ent: {{ acc.entreprise
                    }}</span>
                  </span>
                  <div class="text-right">
                    <span class="text-[10px] font-mono bg-slate-100 px-2 py-1 rounded text-slate-500 block mb-1">{{
                      acc.code }}</span>
                    <span v-if="acc.fees_maintenance" class="text-[9px] text-rose-400 block">Frais: {{
                      acc.fees_maintenance }}$</span>
                    <span v-if="acc.fees_transfer" class="text-[9px] text-rose-400 block">Transf: {{ acc.fees_transfer
                    }}%</span>
                  </div>
                </div>
                <div class="flex justify-between font-mono text-xs border-t border-slate-100 pt-2 mt-2">
                  <span class="text-emerald-600">+{{ formatNumber(acc.in) }}</span>
                  <span class="text-rose-600">-{{ formatNumber(acc.out) }}</span>
                  <span class="font-black">{{ formatNumber(acc.in - acc.out) }} $</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-if="currentTab === 'cash-ops'" class="grid grid-cols-1 xl:grid-cols-3 gap-6">

        <div class="space-y-6">
          <form class="bg-slate-900 text-white p-6 rounded-xl space-y-4 shadow-xl">
            <h3 class="text-blue-400 font-black uppercase text-xs">Ouverture / Clôture Caisse</h3>
            <div class="space-y-4">
              <select class="w-full bg-slate-800 border-none rounded-xl text-sm text-white p-3">
                <option>Caisse 1 (Jean-Paul)</option>
                <option>Caisse 2 (Sarah)</option>
                <option>Petty Cash (Projet Y)</option>
              </select>
              <input type="password" placeholder="Mot de passe agent"
                class="w-full bg-slate-800 border-none rounded-xl text-sm p-3">
              <div class="bg-slate-800 p-4 rounded-xl border border-slate-700 mt-2">
                <label class="text-[10px] text-slate-400 uppercase">Montant Physique Saisi ($)</label>
                <input type="number" v-model="audit.physical"
                  class="w-full bg-transparent border-b border-slate-600 py-2 text-xl font-mono font-black outline-none text-white">
              </div>

              <div class="flex justify-between text-xs font-bold p-3 bg-slate-800/80 rounded-xl items-center">
                <span class="text-slate-400 uppercase ">Écart Constaté :</span>
                <span :class="audit.physical - 1500 < 0 ? 'text-rose-400' : 'text-emerald-400'"
                  class="text-lg font-mono">
                  {{ formatNumber(audit.physical - 1500) }} $
                </span>
              </div>

              <div class="pt-2">
                <label class="text-[10px] text-slate-400 uppercase">Pénalité sur différence (%)</label>
                <input type="number" placeholder="ex: 5%"
                  class="w-full bg-slate-800 p-3 rounded-xl text-xs mt-1 border-none text-white">
              </div>

              <div class="grid grid-cols-2 gap-2 pt-2">
                <button type="button"
                  class="py-3 bg-emerald-600 rounded-xl font-black uppercase text-[10px] hover:bg-emerald-500">Ouverture</button>
                <button type="button"
                  class="py-3 bg-rose-600 rounded-xl font-black uppercase text-[10px] hover:bg-rose-500">Clôture</button>
              </div>
            </div>
          </form>

          <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 class="font-black uppercase text-xs mb-4 text-slate-500">Traçabilité (Shifts)</h3>
            <div class="space-y-4">
              <div class="flex items-center gap-4 border-l-2 border-slate-200 pl-4 relative">
                <div class="absolute -left-[5px] w-2 h-2 rounded-full bg-blue-500"></div>
                <div>
                  <p class="text-xs font-black">Agent X <span class="text-slate-400 font-normal">(08h00 - 12h00)</span>
                  </p>
                  <p class="text-[10px] font-mono text-slate-500">Clôture : 1 000 $</p>
                </div>
              </div>
              <div class="flex items-center gap-4 border-l-2 border-slate-200 pl-4 relative">
                <div class="absolute -left-[5px] w-2 h-2 rounded-full bg-blue-500"></div>
                <div>
                  <p class="text-xs font-black">Agent Y <span class="text-slate-400 font-normal">(12h30 - 15h00)</span>
                  </p>
                  <p class="text-[10px] font-mono text-slate-500">Clôture : 1 500 $</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="xl:col-span-2 bg-white rounded-xl border border-slate-200 p-6 shadow-sm h-fit">
          <div class="flex gap-4 mb-8 border-b border-slate-100 pb-4">
            <button @click="opType = 'in'"
              :class="['px-6 py-2 rounded-full font-black text-xs uppercase transition-all', opType === 'in' ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200' : 'bg-slate-100 text-slate-400']">Entrée
              (+)</button>
            <button @click="opType = 'out'"
              :class="['px-6 py-2 rounded-full font-black text-xs uppercase transition-all', opType === 'out' ? 'bg-rose-600 text-white shadow-lg shadow-rose-200' : 'bg-slate-100 text-slate-400']">Sortie
              (-)</button>
          </div>

          <form class="grid grid-cols-1 md:grid-cols-2 gap-6 font-medium">
            <div class="space-y-4">
              <div>
                <label class="text-[10px] font-black uppercase text-slate-400">Opération</label>
                <select class="w-full border-slate-200 rounded-xl mt-1 text-sm bg-slate-50 border-none p-3">
                  <template v-if="opType === 'in'">
                    <option>Vente</option>
                    <option>Transfert (Valider le transfert reçu)</option>
                    <option>Dépôt</option>
                    <option>Apport en capital</option>
                    <option>Crédit créancier</option>
                    <option>Paiement (Débiteur / Client)</option>
                    <option>Remboursement reçu (Garantie / Excédent)</option>
                  </template>
                  <template v-else>
                    <option>Transfert (vers Caisse/Banque/Mobile)</option>
                    <option>Paiement (Créancier / Fournisseur / Banque)</option>
                    <option>Remboursement (Retour marchandise / Garantie)</option>
                    <option>Retrait (Capital / Drawing)</option>
                    <option>Autre Sortie</option>
                  </template>
                </select>
              </div>
              <div>
                <label class="text-[10px] font-black uppercase text-slate-400">Compte Source / Cible</label>
                <select class="w-full border-none bg-slate-50 rounded-xl mt-1 text-sm p-3">
                  <option>Caisse 1</option>
                  <option>TMB 12778</option>
                  <option>Airtel Money</option>
                </select>
              </div>
            </div>
            <div class="space-y-4">
              <div>
                <label class="text-[10px] font-black uppercase text-slate-400">Montant Principal ($)</label>
                <input type="number" placeholder="0.00"
                  class="w-full border-none bg-slate-50 rounded-xl mt-1 text-xl font-mono font-black p-3">
              </div>
              <div class="grid grid-cols-2 gap-2">
                <div>
                  <label class="text-[10px] font-black uppercase text-slate-400">Frais Transfert/Tenue</label>
                  <input type="number" placeholder="0.00"
                    class="w-full border-none bg-slate-50 rounded-xl mt-1 text-sm font-mono p-3">
                </div>
                <div class="flex items-end">
                  <button type="submit"
                    class="w-full py-3 bg-blue-600 text-white rounded-xl font-black text-xs uppercase shadow-lg shadow-blue-200 hover:bg-blue-700">Valider</button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>

      <div v-if="currentTab === 'credits'" class="grid grid-cols-1 xl:grid-cols-3 gap-6">

        <form class="bg-white rounded-xl border border-slate-200 p-6 shadow-sm h-fit">
          <h3 class="font-black text-slate-900 uppercase text-xs mb-6 border-b border-slate-100 pb-4">Nouveau Crédit /
            Dette
          </h3>
          <div class="space-y-4">
            <select class="w-full p-3 bg-slate-50 border-none rounded-xl text-sm font-bold text-slate-700">
              <option>Demande Crédit (Amortissable)</option>
              <option>Demande Crédit (Découvert)</option>
              <option>Créance Client (Débiteur)</option>
            </select>

            <input type="text" placeholder="Entreprise / Projet"
              class="w-full p-3 bg-slate-50 border-none rounded-xl text-sm" required>

            <div class="grid grid-cols-2 gap-4">
              <input type="number" placeholder="Montant ($)"
                class="w-full p-3 bg-slate-50 border-none rounded-xl text-sm font-mono" required>
              <input type="number" placeholder="Intérêt (%)"
                class="w-full p-3 bg-slate-50 border-none rounded-xl text-sm font-mono" required>
            </div>

            <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-3">
              <p class="text-[10px] font-black text-slate-500 uppercase">Plan de Paiement</p>
              <div class="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label class="text-[9px] uppercase text-slate-400 font-bold">Période Totale</label>
                  <select class="w-full p-2 rounded bg-white border border-slate-200 mt-1">
                    <option>12 mois</option>
                    <option>6 mois</option>
                  </select>
                </div>
                <div>
                  <label class="text-[9px] uppercase text-slate-400 font-bold">Alerte avant</label>
                  <input type="text" value="5 jours" class="w-full p-2 rounded bg-white border border-slate-200 mt-1">
                </div>
                <div>
                  <label class="text-[9px] uppercase text-slate-400 font-bold">Paiement / Période</label>
                  <input type="number" placeholder="Montant"
                    class="w-full p-2 rounded bg-white border border-slate-200 mt-1">
                </div>
                <div>
                  <label class="text-[9px] uppercase text-slate-400 font-bold">Pénalité retard (%)</label>
                  <input type="number" placeholder="%" class="w-full p-2 rounded bg-white border border-slate-200 mt-1">
                </div>
              </div>
              <button type="submit"
                class="w-full mt-2 py-2 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase hover:bg-slate-800 transition-colors">Générer
                Amortissement</button>
            </div>
          </div>
        </form>

        <div class="xl:col-span-2 space-y-6">

          <div class="bg-white rounded-xl border-l-4 border-l-emerald-500 border border-slate-200 p-6 shadow-sm">
            <h3 class="font-black text-emerald-800 uppercase text-xs mb-4 flex justify-between">
              Les Créances (Débiteurs)
              <span class="text-[9px] bg-emerald-100 px-2 py-0.5 rounded ">Remboursements attendus</span>
            </h3>
            <div class="space-y-2">
              <div class="flex justify-between items-center p-3 bg-slate-50 rounded-xl border border-slate-100">
                <div>
                  <p class="text-xs font-black text-slate-800 uppercase">Client Horizon SARL</p>
                  <p class="text-[10px] text-slate-500">Créance d'exploitation • Plan: 6 mois • Pénalité: 2%</p>
                </div>
                <div class="text-right">
                  <p class="text-sm font-mono font-black text-emerald-600">25 000 $</p>
                  <p class="text-[9px] font-black text-slate-400 ">Prochain paiement dans 4 jours</p>
                </div>
              </div>
              <div class="flex justify-between items-center p-3 bg-slate-50 rounded-xl border border-slate-100">
                <div>
                  <p class="text-xs font-black text-slate-800 uppercase">TVA à récupérer (DGI)</p>
                  <p class="text-[10px] text-slate-500">Créance fiscale • Sans intérêt</p>
                </div>
                <div class="text-right">
                  <p class="text-sm font-mono font-black text-emerald-600">3 500 $</p>
                </div>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-xl border-l-4 border-l-rose-500 border border-slate-200 p-6 shadow-sm">
            <h3 class="font-black text-rose-800 uppercase text-xs mb-4 flex justify-between">
              Dettes d'Exploitation & Financières (Créanciers)
              <span class="text-[9px] bg-rose-100 px-2 py-0.5 rounded ">Paiements à émettre</span>
            </h3>
            <div class="space-y-2">
              <div class="flex justify-between items-center p-3 bg-slate-50 rounded-xl border border-slate-100">
                <div>
                  <p class="text-xs font-black text-slate-800 uppercase">Fournisseur Alpha (Ciment)</p>
                  <p class="text-[10px] text-slate-500">Dette d'exploitation • Alerte: 5j</p>
                </div>
                <div class="text-right">
                  <p class="text-sm font-mono font-black text-rose-600">12 500 $</p>
                  <p class="text-[9px] font-black text-rose-400 ">URGENT</p>
                </div>
              </div>
              <div class="flex justify-between items-center p-3 bg-slate-50 rounded-xl border border-slate-100">
                <div>
                  <p class="text-xs font-black text-slate-800 uppercase">Impôts & Salaires (URSSAF / DGI)</p>
                  <p class="text-[10px] text-slate-500">Dettes fiscales et sociales • Mensuel</p>
                </div>
                <div class="text-right">
                  <p class="text-sm font-mono font-black text-rose-600">8 400 $</p>
                </div>
              </div>
              <div class="flex justify-between items-center p-3 bg-slate-50 rounded-xl border border-slate-100">
                <div>
                  <p class="text-xs font-black text-slate-800 uppercase">Compte Courant d'Associé (M. Kashala)</p>
                  <p class="text-[10px] text-slate-500">Dette financière • Intérêt 5%</p>
                </div>
                <div class="text-right">
                  <p class="text-sm font-mono font-black text-rose-600">50 000 $</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, reactive, computed } from 'vue';
import AdminLayout from '@/components/layout/AdminLayout.vue';

// --- NAVIGATION ---
const currentTab = ref('plan');
const opType = ref('in');
const audit = reactive({ physical: 0 });

const tabs = [
  { id: 'plan', label: 'Plan de Trésorerie' },
  { id: 'bfr', label: 'Gestion BFR' },
  { id: 'accounts', label: 'Comptes' },
  { id: 'cash-ops', label: 'Gestion Caisse' },
  { id: 'credits', label: 'Crédits & Dettes' }
];

const formatNumber = (num) => new Intl.NumberFormat('fr-FR').format(num);
const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];

// --- DONNÉES ONGLET 1 : BFR ---
const newBfr = reactive({ name: '', id: '', capital: null });

const bfrData = ref([
  {
    id: 'PRJ-1', name: 'Projet 1',
    indicators: [
      { label: 'Créance Client', sub: 'Autre (Factures en attente)', limit: 50000, current: 42000 },
      { label: 'Dette Fournisseur', sub: 'Autre (Dettes d\'exploitation)', limit: 30000, current: 12000 },
      { label: 'Stock Produit Fini', sub: 'Marchandises', limit: 40000, current: 35000 },
      { label: 'Stock Matière Première', sub: 'Intrants', limit: 20000, current: 18500 }
    ]
  },
  {
    id: 'PRJ-2', name: 'Projet 2',
    indicators: [
      { label: 'Créance Client', sub: 'Ventes à crédit', limit: 20000, current: 5000 },
      { label: 'Dette Fournisseur', sub: 'Fournisseurs étrangers', limit: 60000, current: 55000 },
      { label: 'Stock Produit Fini', sub: '', limit: 40000, current: 12000 },
      { label: 'Stock Matière Première', sub: '', limit: 10000, current: 2000 }
    ]
  }
]);

const addBFRProject = () => {
  if (newBfr.name && newBfr.id) {
    bfrData.value.push({
      id: newBfr.id, name: newBfr.name,
      indicators: [
        { label: 'Créance Client', sub: 'Initial', limit: newBfr.capital || 10000, current: 0 },
        { label: 'Dette Fournisseur', sub: 'Initial', limit: newBfr.capital || 10000, current: 0 },
        { label: 'Stock Produit Fini', sub: 'Initial', limit: newBfr.capital || 10000, current: 0 },
        { label: 'Stock Matière Première', sub: 'Initial', limit: newBfr.capital || 10000, current: 0 }
      ]
    });
    newBfr.name = ''; newBfr.id = ''; newBfr.capital = null;
  }
};

const totalBFR = computed(() => {
  let total = 0;
  bfrData.value.forEach(p => {
    total += p.indicators[0].current + p.indicators[2].current + p.indicators[3].current - p.indicators[1].current;
  });
  return total;
});

// --- DONNÉES ONGLET 2 : PLAN TRÉSORERIE ---
const treasury = reactive({
  incomes: {
    operating: [{ label: 'Ventes Produits', values: Array(12).fill(5000) }],
    nonOperating: [{ label: 'Apports Capital', values: Array(12).fill(0) }]
  },
  expenses: {
    operating: [{ label: 'Salaires & Charges', values: Array(12).fill(3000) }],
    nonOperating: [{ label: 'Investissements', values: Array(12).fill(0) }]
  }
});

const subTotals = computed(() => {
  const calc = (rows) => Array(12).fill(0).map((_, m) => rows.reduce((sum, row) => sum + (row.values[m] || 0), 0));
  return {
    incomes: { op: calc(treasury.incomes.operating), nonOp: calc(treasury.incomes.nonOperating) },
    expenses: { op: calc(treasury.expenses.operating), nonOp: calc(treasury.expenses.nonOperating) }
  };
});

const monthlyNet = computed(() => {
  return Array(12).fill(0).map((_, m) => {
    return (subTotals.value.incomes.op[m] + subTotals.value.incomes.nonOp[m]) -
      (subTotals.value.expenses.op[m] + subTotals.value.expenses.nonOp[m]);
  });
});

const cumulativeBalance = computed(() => {
  let acc = 0;
  return monthlyNet.value.map(net => acc += net);
});

const addRow = (type, category) => treasury[type][category].push({ label: 'Nouveau flux', values: Array(12).fill(0) });
const removeRow = (type, category, idx) => treasury[type][category].splice(idx, 1);

// --- DONNÉES ONGLET 3 : COMPTES ---
const newAccount = reactive({ category: 'Banque', label: '', code: '', agent: '', fees_maintenance: 0, fees_transfer: 0, entreprise: null });

const entreprises = ref([
  { id: 1, name: 'Droma SARL' },
  { id: 2, name: 'Kivu Tech' },
  { id: 3, name: 'Global Logistics' }
]);

const accounts = reactive({
  'Caisse': [
    { id: 1, label: 'Caisse 1', code: 'CS1', in: 15000, out: 8500, agent: 'M. Kashala' },
    { id: 2, label: 'Caisse 2', code: 'CS2', in: 5000, out: 4800, agent: 'Sarah L' },
    { id: 3, label: 'Caisse 3', code: 'CS3', in: 2500, out: 2100, agent: 'Jean X' },
  ],
  'Banque': [
    { id: 4, label: 'TMB 12778', code: 'BNK-1', in: 145000, out: 92000, agent: 'Admin', entreprise: 'Droma SARL' },
    { id: 5, label: 'TMB 574$', code: 'BNK-2', in: 5000, out: 4500, agent: 'Admin', entreprise: 'Kivu Tech' },
  ],
  'Mobile Money': [
    { id: 6, label: '099999', code: 'MOB-1', in: 1200, out: 500, agent: 'Ventes' },
    { id: 7, label: '087777', code: 'MOB-2', in: 800, out: 100, agent: 'Ventes' },
  ]
});

const addAccount = () => {
  if (newAccount.label && newAccount.category) {
    if (!accounts[newAccount.category]) accounts[newAccount.category] = [];
    accounts[newAccount.category].push({
      id: Date.now(),
      label: newAccount.label,
      code: newAccount.code || 'N/A',
      agent: newAccount.agent || 'Non assigné',
      fees_maintenance: newAccount.fees_maintenance || 0,
      fees_transfer: newAccount.fees_transfer || 0,
      entreprise: newAccount.entreprise,
      in: 0,
      out: 0
    });
    newAccount.label = ''; newAccount.code = ''; newAccount.agent = ''; newAccount.fees_maintenance = 0; newAccount.fees_transfer = 0; newAccount.entreprise = null;
  }

};
const totalGlobalBalance = computed(() => {
  let total = 0;
  Object.values(accounts).forEach(cat => cat.forEach(acc => total += (acc.in - acc.out)));
  return total;
});
</script>
