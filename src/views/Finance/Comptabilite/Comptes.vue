<template>
    <AdminLayout>
        <div class="p-6 bg-slate-50/50 dark:bg-gray-950/50 min-h-screen backdrop-blur-sm">
            
            <!-- Header Section -->
            <div class="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div class="relative">
                    <div class="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-amani-primary to-amani-accent rounded-full hidden md:block"></div>
                    <h1 class="text-3xl font-black text-slate-800 dark:text-white uppercase tracking-tighter flex items-center gap-3">
                        <LayersIcon class="w-8 h-8 text-amani-primary" />
                        Plan Comptable <span class="text-amani-accent">& Classification</span>
                    </h1>
                    <p class="text-sm text-slate-500 font-medium  mt-1 ml-1 flex items-center gap-2">
                        <div class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                        Configuration selon le Cahier des Charges (Nominal & Personnel)
                    </p>
                </div>
                <button @click="showRealAccForm = !showRealAccForm" 
                    class="group bg-amani-primary hover:bg-amani-primary-hover text-white px-8 py-3.5 rounded-2xl font-bold shadow-xl shadow-amani-primary/20 transition-all flex items-center gap-3 active:scale-95">
                    <PlusIcon class="w-5 h-5 transition-transform group-hover:rotate-90" /> 
                    <span>Ouvrir un Compte Réel</span>
                </button>
            </div>

            <!-- Form Section -->
            <transition 
                enter-active-class="transition duration-300 ease-out"
                enter-from-class="transform -translate-y-4 opacity-0 scale-95"
                enter-to-class="transform translate-y-0 opacity-100 scale-100"
                leave-active-class="transition duration-200 ease-in"
                leave-from-class="transform translate-y-0 opacity-100 scale-100"
                leave-to-class="transform -translate-y-4 opacity-0 scale-95">
                <div v-if="showRealAccForm" 
                    class="mb-8 p-8 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-3xl border border-amani-primary/20 shadow-2xl relative overflow-hidden">
                    <div class="absolute top-0 right-0 p-8 opacity-5">
                        <LayersIcon class="w-24 h-24 text-amani-primary" />
                    </div>
                    <h3 class="font-black mb-6 flex items-center gap-3 text-amani-primary uppercase text-sm tracking-widest">
                        <div class="p-2 bg-amani-primary/10 rounded-lg">
                            <PlusIcon class="w-5 h-5"/>
                        </div>
                        Nouveau Compte d'Exploitation (Real Account)
                    </h3>
                    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
                        <div class="space-y-1">
                            <label class="text-[10px] font-black uppercase text-slate-400 ml-1">Modèle Parent</label>
                            <select v-model="newReal.parent" 
                                class="w-full rounded-2xl border-slate-200 bg-slate-50/50 dark:bg-gray-800 dark:border-gray-700 dark:text-white text-sm focus:ring-2 focus:ring-amani-primary/50 transition-all">
                                <option value="" disabled>Lier à un modèle...</option>
                                <optgroup v-for="(list, cat) in combinedNominal" :key="cat" :label="cat.toUpperCase()">
                                    <option v-for="item in list" :key="item" :value="item">{{ item }}</option>
                                </optgroup>
                                <optgroup label="PERSONNEL ACCOUNTS">
                                    <option v-for="item in allPersonnel" :key="item" :value="item">{{ item }}</option>
                                </optgroup>
                            </select>
                        </div>
                        <div class="space-y-1">
                            <label class="text-[10px] font-black uppercase text-slate-400 ml-1">Code du Compte</label>
                            <input v-model="newReal.code" type="text" placeholder="ex: 4091-S0" 
                                class="w-full rounded-2xl border-slate-200 bg-slate-50/50 dark:bg-gray-800 dark:border-gray-700 dark:text-white text-sm focus:ring-2 focus:ring-amani-primary/50 transition-all">
                        </div>
                        <div class="space-y-1">
                            <label class="text-[10px] font-black uppercase text-slate-400 ml-1">Intitulé</label>
                            <input v-model="newReal.name" type="text" placeholder="ex: Salaire Admin" 
                                class="w-full rounded-2xl border-slate-200 bg-slate-50/50 dark:bg-gray-800 dark:border-gray-700 dark:text-white text-sm focus:ring-2 focus:ring-amani-primary/50 transition-all">
                        </div>
                        <div class="flex items-end">
                            <button @click="addRealAccount" 
                                class="w-full h-[42px] bg-slate-900 dark:bg-amani-primary text-white font-black rounded-2xl hover:opacity-90 hover:shadow-lg transition-all uppercase text-xs tracking-wider">
                                Initialiser le Compte
                            </button>
                        </div>
                    </div>
                </div>
            </transition>

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                <!-- Sidebar: Account Templates -->
                <aside class="lg:col-span-5 space-y-8 max-h-[85vh] overflow-y-auto pr-4 custom-scrollbar">
                    
                    <!-- Nominal Accounts Card -->
                    <div class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-lg rounded-3xl p-8 shadow-xl border border-white/20 dark:border-gray-800/50 relative group">
                        <div class="absolute -top-4 -right-4 w-12 h-12 bg-amani-primary/10 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all rotate-12">
                            <BarChart3Icon class="w-6 h-6 text-amani-primary" />
                        </div>
                        <h2 class="font-black uppercase tracking-widest text-amani-primary mb-8 flex items-center gap-3 text-sm">
                            <div class="w-2 h-6 bg-amani-primary rounded-full"></div>
                            I. Nominal Accounts
                        </h2>

                        <section class="mb-10">
                            <div class="flex justify-between items-center mb-4 border-b border-slate-100 dark:border-gray-800 pb-2">
                                <h3 class="text-[11px] font-black text-slate-400 uppercase tracking-wider">Trading & P&L Adjustments</h3>
                                <button @click="openAddTemplate('nominal', 'trading')" class="bg-amani-primary/10 text-amani-primary hover:bg-amani-primary hover:text-white p-1.5 rounded-lg transition-all"><PlusIcon class="w-3.5 h-3.5"/></button>
                            </div>
                            <div class="flex flex-wrap gap-2">
                                <div v-for="item in nominal.trading" :key="item" 
                                    class="group px-3 py-1.5 bg-slate-100/50 dark:bg-gray-800/50 rounded-xl text-[11px] font-bold text-slate-600 dark:text-slate-300 flex items-center gap-3 border border-transparent hover:border-amani-primary/30 transition-all hover:bg-white dark:hover:bg-gray-800 shadow-sm">
                                    {{ item }}
                                    <button @click="removeTemplate('nominal', 'trading', item)" class="opacity-0 group-hover:opacity-100 text-red-500 hover:scale-125 transition-all text-sm">×</button>
                                </div>
                            </div>
                        </section>

                        <section class="mb-10">
                            <div class="flex justify-between items-center mb-4 border-b border-slate-100 dark:border-gray-800 pb-2">
                                <h3 class="text-[11px] font-black text-red-500 uppercase tracking-wider">Expense Accounts (Debited)</h3>
                                <button @click="openAddTemplate('nominal', 'expenses')" class="bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white p-1.5 rounded-lg transition-all"><PlusIcon class="w-3.5 h-3.5"/></button>
                            </div>
                            <div class="grid grid-cols-2 gap-x-4 gap-y-2">
                                <div v-for="item in nominal.expenses" :key="item" 
                                    class="group flex justify-between items-center text-[11px] text-slate-600 dark:text-slate-400 py-2 px-3 rounded-xl hover:bg-red-50/50 dark:hover:bg-red-900/10 transition-all">
                                    <span class="flex items-center gap-2">
                                        <div class="w-1.5 h-1.5 rounded-full bg-red-400"></div>
                                        {{ item }}
                                    </span>
                                    <button @click="removeTemplate('nominal', 'expenses', item)" class="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-600 transition-all text-sm">×</button>
                                </div>
                            </div>
                        </section>

                        <section class="mb-10">
                            <div class="flex justify-between items-center mb-4 border-b border-slate-100 dark:border-gray-800 pb-2">
                                <h3 class="text-[11px] font-black text-emerald-500 uppercase tracking-wider">Income Accounts (Credited)</h3>
                                <button @click="openAddTemplate('nominal', 'income')" class="bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500 hover:text-white p-1.5 rounded-lg transition-all"><PlusIcon class="w-3.5 h-3.5"/></button>
                            </div>
                            <div class="grid grid-cols-2 gap-x-4 gap-y-2">
                                <div v-for="item in nominal.income" :key="item" 
                                    class="group flex justify-between items-center text-[11px] text-slate-600 dark:text-slate-400 py-2 px-3 rounded-xl hover:bg-emerald-50/50 dark:hover:bg-emerald-900/10 transition-all">
                                    <span class="flex items-center gap-2">
                                        <div class="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                                        {{ item }}
                                    </span>
                                    <button @click="removeTemplate('nominal', 'income', item)" class="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-600 transition-all text-sm">×</button>
                                </div>
                            </div>
                        </section>

                        <section>
                            <div class="flex justify-between items-center mb-4 border-b border-slate-100 dark:border-gray-800 pb-2">
                                <h3 class="text-[11px] font-black text-amber-500 uppercase tracking-wider">Gains & Loss Accounts</h3>
                                <button @click="openAddTemplate('nominal', 'gainsLoss')" class="bg-amber-500/10 text-amber-500 hover:bg-amber-500 hover:text-white p-1.5 rounded-lg transition-all"><PlusIcon class="w-3.5 h-3.5"/></button>
                            </div>
                            <div class="grid grid-cols-1 gap-2">
                                <div v-for="item in nominal.gainsLoss" :key="item" 
                                    class="group flex justify-between items-center text-[11px] text-slate-500 font-medium  py-2 px-4 bg-amber-50/30 dark:bg-amber-900/5 rounded-xl hover:bg-amber-50 dark:hover:bg-amber-900/10 transition-all">
                                    {{ item }}
                                    <button @click="removeTemplate('nominal', 'gainsLoss', item)" class="opacity-0 group-hover:opacity-100 text-red-400 transition-all text-sm">×</button>
                                </div>
                            </div>
                        </section>
                    </div>

                    <!-- Personnel Accounts Card -->
                    <div class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-lg rounded-3xl p-8 shadow-xl border border-white/20 dark:border-gray-800/50 group relative">
                        <div class="absolute -top-4 -right-4 w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all -rotate-12">
                            <UserIcon class="w-6 h-6 text-emerald-500" />
                        </div>
                        <h2 class="font-black uppercase tracking-widest text-emerald-600 mb-8 flex items-center gap-3 text-sm">
                            <div class="w-2 h-6 bg-emerald-500 rounded-full"></div>
                            II. Personnel Accounts
                        </h2>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div v-for="(list, key) in personnel" :key="key" 
                                class="group p-5 bg-slate-50/50 dark:bg-gray-800/30 rounded-2xl border border-slate-100 dark:border-gray-700 relative hover:border-emerald-500/30 transition-all">
                                <h4 class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center justify-between">
                                    {{ key }}
                                    <button @click="openAddTemplate('personnel', key)" class="text-amani-primary hover:scale-110 transition-all"><PlusIcon class="w-4 h-4"/></button>
                                </h4>
                                <ul class="text-[11px] space-y-2">
                                    <li v-for="i in list" :key="i" class="flex justify-between items-center group/item text-slate-600 dark:text-slate-300 font-bold">
                                        <div class="flex items-center gap-2">
                                            <div class="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600"></div>
                                            {{ i }}
                                        </div>
                                        <button @click="removeTemplate('personnel', key, i)" class="opacity-0 group-hover/item:opacity-100 text-red-400 hover:text-red-600 transition-all">×</button>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </aside>

                <!-- Main Section: Real Accounts Table -->
                <main class="lg:col-span-7">
                    <div class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 dark:border-gray-800/50 overflow-hidden">
                        <!-- Table Header/Search -->
                        <div class="p-8 border-b border-slate-100 dark:border-gray-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-white/30 dark:bg-transparent">
                            <div>
                                <h2 class="font-black uppercase text-lg tracking-tighter text-slate-800 dark:text-white">Comptes d'Exploitation Réels</h2>
                                <p class="text-xs text-slate-500 font-medium">Visualisation en temps réel des soldes actifs</p>
                            </div>
                            <div class="relative w-full md:w-72 group">
                                <SearchIcon class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-amani-primary transition-colors" />
                                <input v-model="search" type="text" placeholder="Filtrer par code ou nom..." 
                                    class="w-full pl-11 pr-4 py-3 bg-slate-100/50 dark:bg-gray-800/50 border-none rounded-2xl text-xs focus:ring-2 focus:ring-amani-primary/30 dark:text-white transition-all">
                            </div>
                        </div>

                        <!-- Table -->
                        <div class="overflow-x-auto">
                            <table class="w-full text-left">
                                <thead>
                                    <tr class="bg-slate-50/50 dark:bg-gray-800/30 text-slate-400 uppercase text-[10px] font-black tracking-widest">
                                        <th class="px-8 py-5">Code / ID</th>
                                        <th class="px-8 py-5">Compte</th>
                                        <th class="px-8 py-5">Nature (Parent)</th>
                                        <th class="px-8 py-5 text-right">Solde Actuel</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-slate-50 dark:divide-gray-800">
                                    <tr v-for="acc in filteredRealAccounts" :key="acc.code" 
                                        class="group hover:bg-amani-primary/5 dark:hover:bg-amani-primary/10 transition-all cursor-pointer">
                                        <td class="px-8 py-5">
                                            <div class="font-mono font-bold text-amani-primary text-xs bg-amani-primary/5 px-3 py-1.5 rounded-xl inline-block group-hover:bg-amani-primary group-hover:text-white transition-all">
                                                {{ acc.code }}
                                            </div>
                                        </td>
                                        <td class="px-8 py-5 font-black text-slate-700 dark:text-slate-200 uppercase text-xs tracking-tight">
                                            {{ acc.name }}
                                        </td>
                                        <td class="px-8 py-5">
                                            <span class="px-3 py-1 bg-slate-100 dark:bg-gray-800 rounded-lg text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-tighter">
                                                {{ acc.parent }}
                                            </span>
                                        </td>
                                        <td class="px-8 py-5 text-right">
                                            <div class="font-black text-sm" :class="acc.balance < 0 ? 'text-red-500' : 'text-emerald-500'">
                                                {{ acc.balance.toLocaleString() }} <span class="text-[10px]">$</span>
                                            </div>
                                            <div class="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">USD Balance</div>
                                        </td>
                                    </tr>
                                    <!-- Empty State -->
                                    <tr v-if="filteredRealAccounts.length === 0">
                                        <td colspan="4" class="px-8 py-20 text-center">
                                            <div class="flex flex-col items-center gap-3 opacity-20">
                                                <SearchIcon class="w-12 h-12" />
                                                <p class="font-black uppercase text-sm">Aucun compte trouvé</p>
                                            </div>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    </AdminLayout>
</template>

<script setup>
import { ref, computed } from 'vue';
import AdminLayout from '@/components/layout/AdminLayout.vue';
import { PlusIcon, BarChart3Icon, UserIcon, LayersIcon, SearchIcon } from 'lucide-vue-next';

const search = ref('');
const showRealAccForm = ref(false);
const newReal = ref({ code: '', name: '', parent: '' });

// STRUCTURE EXACTE DU CDC
const nominal = ref({
    trading: ['Opening stock', 'Closing stock', 'Purchases', 'Purchase returns', 'Sales returns', 'Direct expenses', 'Indirect expenses'],
    expenses: [
        'Salary', 'Wages', 'Rent', 'Electricity / Power', 'Water charges', 'Telephone / Internet', 
        'Office expenses', 'Printing & stationery', 'Advertising', 'Carriage inward', 'Carriage outward', 
        'Freight', 'Fuel / Pétrole', 'Repairs & maintenance', 'Insurance', 'courrier', 'Audit fees', 
        'Legal charges', 'Commission paid', 'Discount allowed', 'Bad debts', 'Depreciation', 
        'Interest paid', 'Bank charges', 'Miscellaneous expenses'
    ],
    income: [
        'Sales', 'Service income', 'Commission received', 'Rent received', 
        'Interest received', 'Discount received', 'Dividend received', 'Royalty received'
    ],
    gainsLoss: [
        'Loss on sale of asset', 'Loss by fire', 'Loss by theft', 'Loss on investment', 'Exchange loss',
        'Profit on sale of asset', 'Profit on investment', 'Exchange gain'
    ]
});

const personnel = ref({
    representative: ['Prepaid Exp', 'Outstanding Wages', 'Interest Payable'],
    natural: ['Amani (Client)', 'Jean (Salarié)'],
    artificial: ['Rawbank', 'Ets Amani', 'DGI']
});

// DONNÉES RÉELLES
const realAccounts = ref([
    { code: '4091-SAL-01', name: 'Salaires Admin Janvier', parent: 'Salary', balance: -2500 },
    { code: '7011-VNT-KNS', name: 'Ventes Kinshasa', parent: 'Sales', balance: 12450 },
    { code: '5010-RAW-01', name: 'Compte Rawbank USD', parent: 'Rawbank', balance: 45000 },
]);

// COMPUTED
const combinedNominal = computed(() => nominal.value);
const allPersonnel = computed(() => Object.values(personnel.value).flat());

const filteredRealAccounts = computed(() => {
    return realAccounts.value.filter(a => 
        a.name.toLowerCase().includes(search.value.toLowerCase()) || 
        a.code.toLowerCase().includes(search.value.toLowerCase())
    );
});

// METHODS CRUD TEMPLATE
const openAddTemplate = (type, section) => {
    const name = prompt(`Ajouter un modèle dans ${section} :`);
    if (name) {
        if (type === 'nominal') nominal.value[section].push(name);
        else personnel.value[section].push(name);
    }
};

const removeTemplate = (type, section, item) => {
    if (confirm(`Supprimer le modèle "${item}" ?`)) {
        if (type === 'nominal') nominal.value[section] = nominal.value[section].filter(i => i !== item);
        else personnel.value[section] = personnel.value[section].filter(i => i !== item);
    }
};

const addRealAccount = () => {
    if (!newReal.value.code || !newReal.value.name || !newReal.value.parent) return;
    realAccounts.value.unshift({ ...newReal.value, balance: 0 });
    newReal.value = { code: '', name: '', parent: '' };
    showRealAccForm.value = false;
};
</script>

