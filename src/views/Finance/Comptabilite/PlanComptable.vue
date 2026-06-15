<template>
    <AdminLayout>
        <div class="p-6 bg-slate-50/50 dark:bg-gray-950/50 min-h-screen backdrop-blur-sm pb-20">

            <!-- Header Section -->
            <div class="mb-10 flex flex-col md:flex-row justify-between items-end gap-8 animate-fade-in">
                <div class="relative">
                    <div
                        class="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-amani-primary to-amani-accent rounded-full hidden md:block">
                    </div>
                    <h1 class="text-3xl font-black text-slate-800 dark:text-white uppercase tracking-tighter ">
                        Plan <span class="text-amani-primary">Comptable</span>
                    </h1>
                    <p
                        class="text-[11px] text-slate-500 font-black uppercase tracking-[0.2em] mt-1 ml-1 flex items-center gap-2">
                        <BookOpenIcon class="w-3 h-3 text-amani-primary" />
                        Référentiel des comptes (CDC) & classifications
                    </p>
                </div>

                <div class="flex gap-4 animate-fade-in-right">
                    <button @click="showAddModal = true"
                        class="group px-8 py-4 bg-amani-primary text-white rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] shadow-xl shadow-amani-primary/20 hover:bg-amani-primary-hover transition-all duration-300 active:scale-95 flex items-center gap-3">
                        <PlusIcon class="w-4 h-4 transition-transform group-hover:rotate-90" />
                        <span>Nouveau Compte</span>
                    </button>
                </div>
            </div>

            <!-- Search & Filter Bar -->
            <div
                class="mb-8 flex flex-col md:flex-row items-center gap-4 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl p-4 rounded-xl border border-white/20 dark:border-gray-800 shadow-2xl animate-fade-in">
                <div class="relative flex-1 group">
                    <SearchIcon
                        class="w-4 h-4 absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-amani-primary transition-colors" />
                    <input v-model="searchQuery" type="text" placeholder="Rechercher un code ou un intitulé..."
                        class="w-full pl-14 pr-6 py-4 bg-slate-50/50 dark:bg-gray-800/50 border border-transparent focus:border-amani-primary focus:bg-white dark:focus:bg-gray-900 rounded-xl text-xs font-bold transition-all outline-none" />
                </div>

                <div class="flex items-center gap-3">
                    <div class="relative group">
                        <FilterIcon
                            class="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-amani-primary transition-colors" />
                        <select v-model="filterType"
                            class="pl-11 pr-8 py-4 bg-slate-50/50 dark:bg-gray-800/50 border border-transparent focus:border-amani-primary focus:bg-white dark:focus:bg-gray-900 text-xs font-black uppercase tracking-widest rounded-xl outline-none appearance-none cursor-pointer transition-all">
                            <option value="">Tous les types</option>
                            <option value="Real">Real (Bilan)</option>
                            <option value="Nominal">Nominal (Gestion)</option>
                            <option value="Personal">Personal (Tiers)</option>
                        </select>
                        <ChevronDownIcon
                            class="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    </div>
                </div>
            </div>

            <!-- Accounts Table -->
            <div
                class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800/50 shadow-2xl overflow-hidden animate-fade-in">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr
                            class="bg-slate-50/50 dark:bg-gray-800/50 text-slate-400 font-black uppercase text-[10px] tracking-widest  border-b border-slate-100 dark:border-gray-800">
                            <th class="px-10 py-6">Code & Intitulé du Compte</th>
                            <th class="px-10 py-6">Classification (CDC)</th>
                            <th class="px-10 py-6">Nature</th>
                            <th class="px-10 py-6 text-center">Lettrable</th>
                            <th class="px-10 py-6 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-50 dark:divide-gray-800/50">
                        <tr v-for="account in filteredAccounts" :key="account.code"
                            class="group hover:bg-amani-primary/[0.02] transition-all duration-300">
                            <td class="px-10 py-6">
                                <div class="flex items-center gap-5">
                                    <div
                                        class="w-12 h-12 bg-white dark:bg-gray-800 rounded-2xl flex items-center justify-center shadow-lg border border-slate-100 dark:border-gray-700 font-mono font-black text-amani-primary group-hover:scale-110 transition-transform">
                                        {{ account.code.substring(0, 3) }}
                                    </div>
                                    <div>
                                        <div
                                            class="font-mono font-black text-amani-primary tracking-tighter text-sm mb-0.5">
                                            {{ account.code }}</div>
                                        <div
                                            class="text-slate-800 dark:text-white font-black uppercase tracking-tight  text-xs">
                                            {{ account.label }}</div>
                                    </div>
                                </div>
                            </td>
                            <td class="px-10 py-6">
                                <div class="flex flex-col gap-2">
                                    <span :class="getTypeBadgeStyle(account.type)"
                                        class="px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest w-fit border border-current border-opacity-20 shadow-sm">
                                        {{ account.type }}
                                    </span>
                                    <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest  ml-1">
                                        {{ account.subType }}
                                    </span>
                                </div>
                            </td>
                            <td class="px-10 py-6">
                                <span
                                    :class="account.nature === 'Débit' ? 'bg-blue-500/10 text-blue-600 border-blue-500/20' : 'bg-rose-500/10 text-rose-600 border-rose-500/20'"
                                    class="px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border ">
                                    {{ account.nature }}
                                </span>
                            </td>
                            <td class="px-10 py-6">
                                <div class="flex justify-center">
                                    <div v-if="account.lettrable"
                                        class="w-8 h-8 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-600 border border-emerald-500/20 shadow-inner">
                                        <CheckIcon class="w-4 h-4" />
                                    </div>
                                    <div v-else
                                        class="w-8 h-8 bg-slate-100 dark:bg-gray-800 rounded-full flex items-center justify-center text-slate-300 border border-slate-200 dark:border-gray-700">
                                        <MinusIcon class="w-4 h-4" />
                                    </div>
                                </div>
                            </td>
                            <td class="px-10 py-6 text-right">
                                <div class="flex justify-end gap-2">
                                    <button
                                        class="p-2.5 text-slate-400 hover:text-amani-primary hover:bg-amani-primary/10 rounded-xl transition-all duration-300">
                                        <PencilIcon class="w-4 h-4" />
                                    </button>
                                    <button
                                        class="p-2.5 text-slate-400 hover:text-rose-600 hover:bg-rose-500/10 rounded-xl transition-all duration-300">
                                        <Trash2Icon class="w-4 h-4" />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <!-- Modal Modernization -->
            <Transition name="fade">
                <div v-if="showAddModal"
                    class="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-md">
                    <div
                        class="relative w-full max-w-2xl bg-white dark:bg-gray-900 rounded-xl shadow-2xl border border-white/20 dark:border-gray-800 overflow-hidden animate-fade-in-bottom">
                        <div class="p-8 bg-slate-900 flex justify-between items-center relative">
                            <div class="absolute -left-1 w-2 h-12 bg-amani-primary rounded-full"></div>
                            <div>
                                <h3 class="text-2xl font-black text-white uppercase  tracking-tighter">Nouveau
                                    Compte <span class="text-amani-primary">(Ref. CDC)</span></h3>
                                <p class="text-[9px] text-slate-400 font-black uppercase tracking-widest mt-1">Ajouter
                                    une entrée au plan comptable général</p>
                            </div>
                            <button @click="showAddModal = false"
                                class="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 text-white transition-colors">
                                <XIcon class="w-5 h-5" />
                            </button>
                        </div>

                        <form @submit.prevent="addAccount" class="p-10 space-y-8">
                            <div class="grid grid-cols-2 gap-8">
                                <div class="space-y-2">
                                    <label
                                        class="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4 block ">Code
                                        Compte</label>
                                    <input v-model="form.code" type="text" required placeholder="ex: 521100"
                                        class="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-gray-800 border-none font-mono font-black text-amani-primary focus:ring-4 focus:ring-amani-primary/10 transition-all outline-none" />
                                </div>
                                <div class="space-y-2">
                                    <label
                                        class="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4 block ">Type
                                        de Compte</label>
                                    <div class="relative">
                                        <select v-model="form.type"
                                            class="w-full pl-6 pr-12 py-4 rounded-2xl bg-slate-50 dark:bg-gray-800 border-none font-black text-xs uppercase tracking-widest outline-none appearance-none cursor-pointer focus:ring-4 focus:ring-amani-primary/10 transition-all">
                                            <option value="Real">Real (Bilan)</option>
                                            <option value="Nominal">Nominal (Gestion)</option>
                                            <option value="Personal">Personal (Tiers)</option>
                                        </select>
                                        <ChevronDownIcon
                                            class="w-4 h-4 absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                                    </div>
                                </div>
                            </div>

                            <div class="space-y-2">
                                <label
                                    class="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4 block ">Intitulé
                                    Complet</label>
                                <input v-model="form.label" type="text" required
                                    placeholder="ex: Banque Centrale du Congo"
                                    class="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-gray-800 border-none font-black text-xs uppercase transition-all outline-none focus:ring-4 focus:ring-amani-primary/10" />
                            </div>

                            <div class="space-y-2">
                                <label
                                    class="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4 block ">Sous-Classification</label>
                                <div class="relative">
                                    <select v-model="form.subType"
                                        class="w-full pl-6 pr-12 py-4 rounded-2xl bg-slate-50 dark:bg-gray-800 border-none font-black text-xs uppercase tracking-widest outline-none appearance-none cursor-pointer focus:ring-4 focus:ring-amani-primary/10 transition-all">
                                        <optgroup label="Si Nominal">
                                            <option value="Trading">Trading Account (Marge)</option>
                                            <option value="Expense">Expense (P&L)</option>
                                            <option value="Income">Income (P&L)</option>
                                        </optgroup>
                                        <optgroup label="Si Real/Personal">
                                            <option value="Tangible Asset">Tangible Asset</option>
                                            <option value="Intangible Asset">Intangible Asset</option>
                                            <option value="Liability">Liability</option>
                                        </optgroup>
                                    </select>
                                    <ChevronDownIcon
                                        class="w-4 h-4 absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                                </div>
                            </div>

                            <div
                                class="flex items-center justify-between p-6 bg-slate-50 dark:bg-gray-800/50 rounded-2xl border border-slate-100 dark:border-gray-800">
                                <div class="flex items-center gap-4">
                                    <label
                                        class="text-[10px] font-black uppercase text-slate-500 tracking-widest ">Option
                                        Lettrable :</label>
                                    <label class="relative inline-flex items-center cursor-pointer group">
                                        <input v-model="form.lettrable" type="checkbox" class="sr-only peer">
                                        <div
                                            class="w-12 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amani-primary transition-colors">
                                        </div>
                                    </label>
                                </div>
                                <div class="flex items-center gap-4">
                                    <label
                                        class="text-[10px] font-black uppercase text-slate-500 tracking-widest ">Nature
                                        par défaut :</label>
                                    <div
                                        class="flex gap-2 p-1 bg-white dark:bg-gray-900 rounded-xl shadow-inner border border-slate-100 dark:border-gray-800">
                                        <button type="button" @click="form.nature = 'Débit'"
                                            :class="form.nature === 'Débit' ? 'bg-amani-primary text-white shadow-lg' : 'text-slate-400'"
                                            class="px-4 py-1.5 rounded-lg text-[9px] font-black uppercase transition-all duration-300 ">Débit</button>
                                        <button type="button" @click="form.nature = 'Crédit'"
                                            :class="form.nature === 'Crédit' ? 'bg-amani-accent text-white shadow-lg' : 'text-slate-400'"
                                            class="px-4 py-1.5 rounded-lg text-[9px] font-black uppercase transition-all duration-300 ">Crédit</button>
                                    </div>
                                </div>
                            </div>

                            <div class="flex gap-4 pt-4">
                                <button type="button" @click="showAddModal = false"
                                    class="flex-1 py-5 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:bg-slate-50 dark:hover:bg-gray-800 rounded-2xl transition-all ">Annuler</button>
                                <button type="submit"
                                    class="flex-[2] py-5 text-[10px] font-black uppercase tracking-[0.2em] text-white bg-amani-primary hover:bg-slate-900 rounded-2xl shadow-2xl shadow-amani-primary/20 transition-all active:scale-95 ">Enregistrer
                                    le compte</button>
                            </div>
                        </form>
                    </div>
                </div>
            </Transition>
        </div>
    </AdminLayout>
</template>

<script setup>
import { ref, computed } from 'vue';
import AdminLayout from '@/components/layout/AdminLayout.vue';
import {
    SearchIcon, PlusIcon, BookOpenIcon, FilterIcon,
    ChevronDownIcon, CheckIcon, MinusIcon, PencilIcon,
    Trash2Icon, XIcon
} from 'lucide-vue-next';

const showAddModal = ref(false);
const searchQuery = ref('');
const filterType = ref('');

function closeModal() { modal.value.open = false; showProductModal.value = false }

const form = ref({
    code: '', label: '', type: 'Real', subType: 'Tangible Asset', nature: 'Débit', lettrable: false
});

const accounts = ref([
    { code: '521100', label: 'Banque Centrale', type: 'Real', subType: 'Tangible Asset', nature: 'Débit', lettrable: true },
    { code: '701100', label: 'Ventes Produits Finis', type: 'Nominal', subType: 'Trading', nature: 'Crédit', lettrable: false },
    { code: '411100', label: 'Client General', type: 'Personal', subType: 'Liability/Asset', nature: 'Débit', lettrable: true },
    { code: '601100', label: 'Achat Marchandises', type: 'Nominal', subType: 'Trading', nature: 'Débit', lettrable: false },
]);

const filteredAccounts = computed(() => {
    return accounts.value.filter(a => {
        const matchSearch = a.code.includes(searchQuery.value) || a.label.toLowerCase().includes(searchQuery.value.toLowerCase());
        const matchType = filterType.value ? a.type === filterType.value : true;
        return matchSearch && matchType;
    });
});

const getTypeBadgeStyle = (type) => {
    if (type === 'Real') return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
    if (type === 'Nominal') return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400';
    return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400';
};

const addAccount = () => {
    accounts.value.push({ ...form.value });
    showAddModal.value = false;
    form.value = { code: '', label: '', type: 'Real', subType: 'Tangible Asset', nature: 'Débit', lettrable: false };
};
</script>

<style scoped>
.animate-slide-up {
    animation: slideUp 0.3s ease-out;
}

@keyframes slideUp {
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
