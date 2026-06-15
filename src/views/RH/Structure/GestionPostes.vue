<template>
    <div class="animate-in fade-in slide-in-from-bottom-4 duration-700">
        <header class="mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
                <h2
                    class="text-3xl font-black uppercase tracking-tighter text-slate-800 dark:text-white flex items-center gap-3">
                    <div class="p-2 bg-amani-primary rounded-xl">
                        <LayoutGridIcon class="w-6 h-6 text-white" />
                    </div>
                    <span class="text-amani-primary">
                        Ingénierie des
                    </span><span class="text-amani-accent">Postes</span>
                </h2>
                <p
                    class="text-[11px] font-black text-slate-500 uppercase tracking-[0.2em] mt-2 ml-1 flex items-center gap-2">
                    <UserCogIcon class="w-3 h-3 text-amani-primary" />
                    Gestion des effectifs & zones structurelles
                </p>
            </div>

            <div class="flex gap-4">
                <div
                    class="px-6 py-4 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-2xl border border-white/20 dark:border-gray-800 shadow-xl flex items-center gap-6">
                    <div class="text-center">
                        <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Budget Op./J</p>
                        <p class="text-lg font-black text-amani-primary">{{ totalPayroll }} $</p>
                    </div>
                    <div class="w-px h-8 bg-slate-200 dark:bg-gray-700"></div>
                    <div class="text-center">
                        <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Effectif Total
                        </p>
                        <div class="flex items-center gap-2 justify-center">
                            <UsersIcon class="w-3 h-3 text-amani-primary" />
                            <p class="text-lg font-black text-slate-800 dark:text-white">{{ totalHeadcount }}</p>
                        </div>
                    </div>
                </div>
            </div>
        </header>

        <main class="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <!-- Configuration Form -->
            <section class="lg:col-span-5">
                <div
                    class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/20 dark:border-gray-800 shadow-2xl sticky top-6">
                    <div class="flex items-center gap-3 mb-8">
                        <div class="w-2 h-8 bg-amani-primary rounded-full"></div>
                        <h3 class="font-black text-xs uppercase tracking-widest text-slate-800 dark:text-white">
                            Configuration du Poste
                        </h3>
                    </div>

                    <form @submit.prevent="savePoste" class="space-y-6">
                        <div class="space-y-3">
                            <label class="text-[10px] font-black uppercase text-slate-400 ml-2 tracking-widest">Zone de
                                la Structure</label>
                            <div class="grid grid-cols-2 gap-2">
                                <button type="button" v-for="part in structureParts" :key="part"
                                    @click="form.structurePart = part" :class="form.structurePart === part
                                        ? 'bg-amani-primary text-white shadow-lg shadow-amani-primary/20 scale-105'
                                        : 'bg-slate-100 dark:bg-gray-800 text-slate-500 hover:bg-slate-200 dark:hover:bg-gray-700'"
                                    class="p-4 rounded-xl text-[9px] font-black uppercase transition-all duration-300">
                                    {{ part }}
                                </button>
                            </div>
                        </div>

                        <div class="grid grid-cols-3 gap-4">
                            <div class="col-span-1 space-y-2">
                                <label
                                    class="text-[10px] font-black uppercase text-slate-400 ml-2 tracking-widest">Code</label>
                                <input v-model="form.code" type="text" placeholder="Ex: MEC" required
                                    class="w-full p-4 bg-slate-100 dark:bg-gray-800/50 rounded-xl text-xs font-mono outline-none focus:ring-2 ring-amani-primary/20 border border-transparent focus:border-amani-primary/30 text-slate-800 dark:text-white">
                            </div>
                            <div class="col-span-2 space-y-2">
                                <label
                                    class="text-[10px] font-black uppercase text-slate-400 ml-2 tracking-widest">Intitulé
                                    du Poste</label>
                                <input v-model="form.title" type="text" required
                                    class="w-full p-4 bg-slate-100 dark:bg-gray-800/50 rounded-xl text-xs font-black uppercase outline-none focus:ring-2 ring-amani-primary/20 border border-transparent focus:border-amani-primary/30 text-slate-800 dark:text-white">
                            </div>
                        </div>

                        <div
                            class="p-6 bg-amani-primary/5 dark:bg-amani-primary/10 rounded-2xl border border-amani-primary/10">
                            <div class="flex justify-between items-center mb-4">
                                <label
                                    class="text-[10px] font-black uppercase text-amani-primary tracking-widest">Effectif
                                    (Nombre)</label>
                                <div class="flex items-center gap-4">
                                    <button type="button" @click="form.count > 1 ? form.count-- : 1"
                                        class="w-10 h-10 bg-white dark:bg-gray-800 rounded-xl shadow-md font-black text-amani-primary hover:bg-amani-primary hover:text-white transition-all active:scale-90 flex items-center justify-center">-</button>
                                    <span class="text-2xl font-black text-amani-primary w-8 text-center">{{ form.count
                                        }}</span>
                                    <button type="button" @click="form.count++"
                                        class="w-10 h-10 bg-white dark:bg-gray-800 rounded-xl shadow-md font-black text-amani-primary hover:bg-amani-primary hover:text-white transition-all active:scale-90 flex items-center justify-center">+</button>
                                </div>
                            </div>
                            <div class="flex items-center gap-2">
                                <TerminalIcon class="w-3 h-3 text-amani-primary/50" />
                                <p class="text-[9px] text-amani-primary/60 font-black uppercase tracking-widest">
                                    Générera : <span class="text-slate-900 dark:text-white">{{ form.code }}1a... {{
                                        form.code }}1{{ String.fromCharCode(96 + form.count) }}</span>
                                </p>
                            </div>
                        </div>

                        <div class="p-6 bg-slate-900 dark:bg-black rounded-2xl shadow-xl space-y-4">
                            <div class="grid grid-cols-2 gap-6">
                                <div>
                                    <label
                                        class="text-[8px] font-black uppercase text-slate-500 tracking-[0.2em] mb-2 block">Salaire
                                        / Pers / J</label>
                                    <div class="flex items-center gap-2">
                                        <span class="text-xl font-black text-amani-primary">$</span>
                                        <input v-model.number="form.baseSalary" type="number"
                                            class="w-full bg-transparent border-b border-slate-700 text-xl font-black outline-none py-1 text-white">
                                    </div>
                                </div>
                                <div class="text-right">
                                    <label
                                        class="text-[8px] font-black uppercase text-slate-500 tracking-[0.2em] mb-2 block">Coût
                                        Global Poste</label>
                                    <p class="text-2xl font-black text-emerald-400 tabular-nums">{{
                                        (calculateUnitCost(form) * form.count).toFixed(2) }} $</p>
                                </div>
                            </div>
                        </div>

                        <button type="submit"
                            class="w-full py-5 bg-amani-primary text-white rounded-2xl font-black uppercase text-[11px] tracking-widest shadow-xl shadow-amani-primary/20 hover:bg-slate-800 dark:hover:bg-amani-primary/80 transition-all active:scale-95 flex items-center justify-center gap-3 group">
                            <SaveIcon class="w-4 h-4 group-hover:rotate-12 transition-transform" />
                            {{ isEditing ? 'Mettre à jour l\'effectif' : 'Valider le poste' }}
                        </button>
                    </form>
                </div>
            </section>

            <!-- Postes List -->
            <section class="lg:col-span-7 space-y-6">
                <div v-for="p in postes" :key="p.id"
                    class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/20 dark:border-gray-800 shadow-2xl group hover:-translate-y-2 transition-all duration-500 relative overflow-hidden">
                    <div class="absolute left-0 top-0 bottom-0 w-3" :class="getPartBg(p.structurePart)"></div>

                    <div class="flex justify-between items-start mb-8">
                        <div class="flex items-center gap-4">
                            <div class="p-3 bg-slate-100 dark:bg-gray-800 rounded-2xl">
                                <BriefcaseIcon class="w-6 h-6 text-amani-primary" />
                            </div>
                            <div>
                                <div class="flex items-center gap-3">
                                    <h4
                                        class="text-2xl font-black uppercase tracking-tighter text-slate-800 dark:text-white">
                                        {{ p.title }}</h4>
                                    <span
                                        class="px-3 py-1 bg-amani-primary/10 text-amani-primary rounded-full text-[9px] font-black uppercase tracking-widest border border-amani-primary/20">
                                        {{ p.structurePart }}
                                    </span>
                                </div>
                                <div class="flex items-center gap-2 mt-1">
                                    <UsersIcon class="w-3 h-3 text-slate-400" />
                                    <p class="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                                        Titulaires : <span class="text-amani-primary">{{ p.count }}</span></p>
                                </div>
                            </div>
                        </div>
                        <div class="flex gap-2">
                            <button @click="editPoste(p)"
                                class="p-3 bg-white/50 dark:bg-gray-800/50 hover:bg-amani-primary hover:text-white rounded-xl text-slate-400 transition-all active:scale-90 shadow-sm border border-slate-100 dark:border-gray-700">
                                <Edit3Icon class="w-4 h-4" />
                            </button>
                            <button @click="deletePoste(p.id)"
                                class="p-3 bg-white/50 dark:bg-gray-800/50 hover:bg-rose-500 hover:text-white rounded-xl text-slate-400 transition-all active:scale-90 shadow-sm border border-slate-100 dark:border-gray-700">
                                <Trash2Icon class="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div v-for="n in p.count" :key="n"
                            class="p-4 bg-slate-50/50 dark:bg-gray-800/30 border border-slate-100 dark:border-gray-700 rounded-2xl flex items-center gap-3 group/agent hover:bg-white dark:hover:bg-gray-800 transition-all duration-300">
                            <div
                                class="w-10 h-10 rounded-xl bg-amani-primary/10 dark:bg-amani-primary/20 flex items-center justify-center shadow-inner group-hover/agent:scale-110 transition-transform">
                                <span class="text-[10px] font-black text-amani-primary">{{ p.code }}{{ n }}{{
                                    String.fromCharCode(96 + n) }}</span>
                            </div>
                            <div class="flex flex-col">
                                <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Agent {{ n
                                    }}</span>
                                <span class="text-[10px] font-black text-emerald-500 flex items-center gap-1">
                                    <CheckCircleIcon class="w-2.5 h-2.5" /> Actif
                                </span>
                            </div>
                        </div>
                    </div>

                    <div
                        class="mt-8 pt-6 border-t border-slate-100 dark:border-gray-800 flex justify-between items-center">
                        <div class="flex gap-8">
                            <div class="flex flex-col">
                                <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Salaire
                                    Unitaire</p>
                                <div class="flex items-center gap-1">
                                    <span class="text-amani-primary font-black">$</span>
                                    <p class="text-base font-black text-slate-800 dark:text-white tabular-nums">{{
                                        p.baseSalary }}</p>
                                </div>
                            </div>
                            <div class="flex flex-col">
                                <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Coût Zone
                                    / Jour</p>
                                <div class="flex items-center gap-1 text-amani-primary font-black">
                                    <span>$</span>
                                    <p class="text-base font-black tabular-nums">{{ (calculateUnitCost(p) *
                                        p.count).toFixed(2) }}</p>
                                </div>
                            </div>
                        </div>
                        <div
                            class="text-[10px] font-black text-slate-300 dark:text-gray-600 uppercase tracking-[0.2em]">
                            OrgArchitect - Mintzberg System
                        </div>
                    </div>
                </div>
            </section>
        </main>
    </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue';
import {
    LayoutGridIcon, UserCogIcon, UsersIcon, SaveIcon,
    Trash2Icon, Edit3Icon, TerminalIcon, BriefcaseIcon,
    CheckCircleIcon, TrendingUpIcon
} from 'lucide-vue-next';

const structureParts = ['Sommet Stratégique', 'Ligne Hiérarchique', 'Centre Opérationnel', 'Technostructure', 'Support Logistique'];

const postes = ref([
    {
        id: 1, code: 'DIR', title: 'Directeur Opérations',
        structurePart: 'Sommet Stratégique', count: 1,
        baseSalary: 300, taxPatronale: 20
    },
    {
        id: 2, code: 'MEC', title: 'Mécaniciens',
        structurePart: 'Centre Opérationnel', count: 3,
        baseSalary: 80, taxPatronale: 15
    }
]);

const isEditing = ref(false);
const form = reactive({
    id: null, code: '', title: '', count: 1,
    structurePart: 'Centre Opérationnel',
    baseSalary: 0, taxPatronale: 15
});

// --- CALCULS ---
const calculateUnitCost = (p) => {
    return p.baseSalary * (1 + (p.taxPatronale || 15) / 100);
};

const totalHeadcount = computed(() => {
    return postes.value.reduce((acc, p) => acc + p.count, 0);
});

const totalPayroll = computed(() => {
    return postes.value.reduce((acc, p) => acc + (calculateUnitCost(p) * p.count), 0).toFixed(2);
});

// --- ACTIONS ---
const savePoste = () => {
    if (isEditing.value) {
        const idx = postes.value.findIndex(p => p.id === form.id);
        postes.value[idx] = { ...form };
    } else {
        postes.value.push({ ...form, id: Date.now() });
    }
    resetForm();
};

const editPoste = (poste) => {
    isEditing.value = true;
    Object.assign(form, JSON.parse(JSON.stringify(poste)));
};

const deletePoste = (id) => {
    postes.value = postes.value.filter(p => p.id !== id);
};

const resetForm = () => {
    isEditing.value = false;
    Object.assign(form, {
        id: null, code: '', title: '', count: 1,
        structurePart: 'Centre Opérationnel',
        baseSalary: 0, taxPatronale: 15
    });
};

const getPartBg = (part) => {
    const colors = {
        'Sommet Stratégique': 'bg-slate-900',
        'Technostructure': 'bg-purple-500',
        'Ligne Hiérarchique': 'bg-blue-500',
        'Support Logistique': 'bg-emerald-500',
        'Centre Opérationnel': 'bg-amani-primary'
    };
    return colors[part] || 'bg-slate-200';
};
</script>