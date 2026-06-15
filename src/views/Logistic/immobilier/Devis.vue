<template>
    <div class="space-y-5 animate-in fade-in duration-700 font-inter text-slate-800 dark:text-slate-100 pb-20">

        <!-- HEADER -->
        <div class="relative group">
            <div
                class="absolute -inset-1 bg-gradient-to-r from-amani-primary to-amani-accent rounded-xl blur opacity-10 group-hover:opacity-20 transition duration-1000">
            </div>
            <div
                class="relative flex flex-col md:flex-row justify-between items-center bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl p-4 rounded-xl border border-white dark:border-slate-800 shadow-2xl overflow-hidden">
                <div class="absolute top-0 right-0 w-64 h-64 bg-amani-primary/5 rounded-bl-[200px] -mr-32 -mt-32"></div>

                <div class="flex items-center gap-6 relative z-10">
                    <div
                        class="w-16 h-16 bg-amani-primary text-white rounded-xl flex items-center justify-center shadow-xl">
                        <FileSpreadsheet class="w-8 h-8 font-black" />
                    </div>
                    <div class="text-left">
                        <h1
                            class="text-3xl font-black font-poppins text-amani-primary dark:text-white uppercase tracking-tighter leading-none">
                            Devis <span class="text-amani-accent">Techniques</span>
                        </h1>
                        <p
                            class="text-[10px] font-black uppercase text-slate-400 tracking-[0.3em] mt-3 flex items-center gap-2">
                            <span class="w-2 h-2 bg-amani-accent rounded-xl animate-pulse"></span>
                            Audit des Charges d'Accomplissement
                        </p>
                    </div>
                </div>

                <button @click="openDevisModal()"
                    class="px-8 py-4 bg-amani-primary text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-amani-primary/20 hover:bg-amani-primary/90 transition-all flex items-center gap-3 active:scale-95 group/btn relative overflow-hidden mt-6 md:mt-0 z-10">
                    <div
                        class="absolute inset-0 bg-amani-accent translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 -z-10">
                    </div>
                    <Plus class="w-4 h-4" /> Nouveau Devis
                </button>
            </div>
        </div>

        <!-- RECAP STATS -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-6 animate-in slide-in-from-bottom-4 duration-700 delay-100">
            <div
                class="group bg-white/80 dark:bg-slate-900/80 backdrop-blur-md p-4 rounded-xl border border-white dark:border-slate-800 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 relative overflow-hidden">
                <div
                    class="absolute -right-4 -top-4 w-24 h-24 bg-amani-primary/5 rounded-full group-hover:scale-150 transition-transform duration-700">
                </div>
                <div class="flex justify-between items-start mb-4 relative z-10">
                    <div
                        class="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-xl text-amani-primary dark:text-blue-400 font-black">
                        <DollarSign class="w-6 h-6" />
                    </div>
                </div>
                <p class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Engagement Total
                </p>
                <h4 class="text-3xl font-black text-amani-primary dark:text-white tabular-nums tracking-tighter">{{
                    totalAllDevis }}$</h4>
            </div>

            <div
                class="group bg-white/80 dark:bg-slate-900/80 backdrop-blur-md p-4 rounded-xl border border-white dark:border-slate-800 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 relative overflow-hidden">
                <div
                    class="absolute -right-4 -top-4 w-24 h-24 bg-amani-accent/5 rounded-full group-hover:scale-150 transition-transform duration-700">
                </div>
                <div class="flex justify-between items-start mb-4 relative z-10">
                    <div class="p-3 bg-orange-50 dark:bg-orange-950/30 rounded-xl text-amani-accent">
                        <Files class="w-6 h-6" />
                    </div>
                </div>
                <p class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Volume Devis</p>
                <h4 class="text-3xl font-black text-slate-800 dark:text-white tabular-nums tracking-tighter">{{
                    listeDevis.length }}</h4>
            </div>
        </div>

        <!-- REGISTRE DES DEVIS -->
        <section
            class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-2xl overflow-hidden animate-in slide-in-from-bottom-6 duration-1000 delay-200">
            <div
                class="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/30 dark:bg-slate-800/30">
                <h3
                    class="text-xl font-black font-poppins text-amani-primary dark:text-white uppercase tracking-tighter flex items-center gap-4">
                    <div class="w-8 h-1 bg-amani-accent rounded-xl"></div>
                    Audit des <span class="text-amani-accent">Évaluations</span>
                </h3>
                <div
                    class="px-4 py-1.5 bg-white dark:bg-slate-800 rounded-xl text-[9px] font-black uppercase text-slate-400 tracking-[0.3em] border border-slate-100 dark:border-slate-700 shadow-sm">
                    Archives Financières Actives
                </div>
            </div>

            <div class="overflow-x-auto scrollbar-hide">
                <table class="w-full text-left border-separate border-spacing-0 text-[10px]">
                    <thead>
                        <tr class="bg-slate-50/50 dark:bg-slate-800/50">
                            <th class="px-10 py-6 font-black uppercase text-slate-400 tracking-widest">Référence
                                / Unité Cible</th>
                            <th
                                class="px-10 py-6 font-black uppercase text-slate-400 tracking-widest text-center">
                                Date Audit</th>
                            <th
                                class="px-10 py-6 font-black uppercase text-slate-400 tracking-widest text-center">
                                Items de Charge</th>
                            <th
                                class="px-10 py-6 font-black uppercase text-slate-400 tracking-widest text-right">
                                Impact Budgétaire</th>
                            <th
                                class="px-10 py-6 font-black uppercase text-slate-400 tracking-widest text-right">
                                Actions</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-50 dark:divide-slate-800">
                        <tr v-for="d in listeDevis" :key="d.id"
                            class="group hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-all duration-300">
                            <td class="px-10 py-6 rounded-l-2xl">
                                <p
                                    class="font-black text-amani-primary dark:text-white uppercase text-sm group-hover:text-amani-accent transition-colors leading-none mb-1">
                                    {{ d.immoName }}</p>
                                <p
                                    class="text-[8px] font-black text-slate-400 uppercase tracking-widest opacity-60">
                                    REF-0{{ d.id.toString().slice(-4) }}-ISO</p>
                            </td>
                            <td class="px-10 py-6 text-center font-black text-slate-500 uppercase">{{ d.date }}
                            </td>
                            <td class="px-10 py-6 text-center">
                                <span
                                    class="px-4 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-xl font-black uppercase text-[8px] tracking-widest shadow-sm border border-slate-200/50">
                                    {{ d.servicesCount }} Protocoles
                                </span>
                            </td>
                            <td
                                class="px-10 py-6 text-right font-black text-amani-primary dark:text-blue-400 text-sm tabular-nums tracking-tighter group-hover:scale-105 transition-transform origin-right">
                                {{ d.total }}$
                            </td>
                            <td class="px-10 py-6 text-right rounded-r-2xl">
                                <button @click="deleteDevis(d.id)"
                                    class="p-3 bg-white dark:bg-slate-800 shadow-lg border border-slate-100 dark:border-slate-700 rounded-xl text-red-500 hover:bg-red-500 hover:text-white transition-all transform hover:rotate-12 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0">
                                    <Trash2 class="w-4 h-4" />
                                </button>
                            </td>
                        </tr>
                        <tr v-if="!listeDevis.length">
                            <td colspan="5" class="p-6 text-center">
                                <FileSpreadsheet
                                    class="w-20 h-20 text-slate-100 dark:text-slate-800 mx-auto mb-6 opacity-50" />
                                <p class="text-[11px] font-black uppercase text-slate-300 tracking-[0.5em]">
                                    Aucune donnée budgétaire archivée</p>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>

        <!-- MODAL DEVIS -->
        <Modal v-if="showDevisModal" @close="showDevisModal = false">
            <template #body>
                <div
                    class="relative w-full max-w-[1000px] bg-white dark:bg-slate-900 rounded-xl shadow-3xl p-6 lg:p-6 overflow-y-auto max-h-[90vh] border border-white/20 text-left">
                    <div class="absolute top-0 right-0 w-32 h-32 bg-amani-primary/5 rounded-bl-[100px] -mr-10 -mt-10"></div>

                    <header class="mb-12 relative z-10 border-b border-slate-50 dark:border-slate-800 pb-10">
                        <div class="w-16 h-1 bg-amani-accent mb-8 rounded-xl"></div>
                        <h2
                            class="text-4xl font-black font-poppins text-amani-primary dark:text-white uppercase tracking-tighter leading-none">
                            Calculateur de <span class="text-amani-accent">Charges</span>
                        </h2>
                        <p class="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mt-4">Simulation
                            Financière d'Accomplissement Logistique</p>
                    </header>

                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 relative z-10 font-black">
                        <!-- CONFIGURATION -->
                        <div class="space-y-10">
                            <div
                                class="p-6 bg-slate-50/50 dark:bg-slate-800/30 rounded-xl border-2 border-white dark:border-slate-800 shadow-inner space-y-8">
                                <h3
                                    class="text-[11px] font-black font-poppins text-amani-primary dark:text-blue-300 uppercase tracking-[0.3em] flex items-center gap-3">
                                    <div class="w-2 h-2 bg-amani-accent rounded-xl"></div> 1. Sourcing de l'Audit
                                </h3>
                                <div class="space-y-6">
                                    <div class="space-y-2">
                                        <label
                                            class="text-[9px] uppercase text-slate-400 tracking-[0.2em] ml-2">Unité
                                            Immobilier Cible</label>
                                        <select v-model="form.immobilierId"
                                            class="w-full p-5 bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black uppercase shadow-sm focus:border-amani-primary outline-none">
                                            <option value="" disabled>Cibler Actif...</option>
                                            <option v-for="i in immobiliers" :key="i.id" :value="i.id">{{ i.nom }} • {{
                                                i.type }}</option>
                                        </select>
                                    </div>
                                    <div class="space-y-2">
                                        <label
                                            class="text-[9px] uppercase text-slate-400 tracking-[0.2em] ml-2">Date
                                            de Certification</label>
                                        <input type="date" v-model="form.date"
                                            class="w-full p-5 bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-xs font-black shadow-sm" />
                                    </div>
                                </div>
                            </div>

                            <div
                                class="p-6 bg-amani-primary rounded-xl shadow-3xl text-white space-y-8 relative overflow-hidden group">
                                <div
                                    class="absolute -right-10 -bottom-10 w-40 h-40 bg-white/5 rounded-full group-hover:scale-150 transition-transform duration-1000">
                                </div>
                                <h3
                                    class="text-[11px] font-black text-white/40 uppercase tracking-[0.3em] relative z-10">
                                    Injecter une Charge</h3>

                                <div class="space-y-6 relative z-10">
                                    <input list="serviceList" v-model="itemIn.label"
                                        placeholder="Libellé du protocole service..."
                                        class="w-full bg-white/5 border-2 border-white/10 rounded-xl p-5 text-sm white placeholder-white/20 font-black shadow-inner focus:border-white/30 outline-none" />
                                    <div class="grid grid-cols-2 gap-4">
                                        <div class="relative group/price">
                                            <DollarSign
                                                class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                                            <input type="number" v-model.number="itemIn.prix" placeholder="0.00"
                                                class="w-full bg-white/5 border-2 border-white/10 rounded-xl p-5 pl-12 text-xl font-black text-amani-accent tabular-nums focus:border-white/30 outline-none" />
                                        </div>
                                        <button @click="addItem"
                                            class="bg-amani-accent hover:bg-amani-accent/90 rounded-xl text-white font-black text-[11px] uppercase tracking-[0.3em] transition-all active:scale-95 shadow-xl shadow-amani-accent/20 flex items-center justify-center">
                                            <Plus class="w-5 h-5 mr-1" /> Insérer
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- RÉCAPITULATIF ITEMS -->
                        <div class="space-y-10">
                            <div
                                class="bg-slate-50 dark:bg-slate-800/40 rounded-xl border-2 border-white dark:border-slate-800 p-6 min-h-[450px] flex flex-col shadow-inner relative overflow-hidden">
                                <div class="absolute -top-6 -left-10 w-40 h-40 bg-blue-500/5 rounded-full blur-3xl">
                                </div>
                                <h3
                                    class="text-[11px] font-black text-slate-400 uppercase mb-10 tracking-[0.4em] text-center relative z-10">
                                    Audit Détaillé des Flux</h3>

                                <div class="flex-1 space-y-4 overflow-y-auto pr-2 scrollbar-hide relative z-10">
                                    <TransitionGroup name="list">
                                        <div v-for="(item, idx) in form.items" :key="idx"
                                            class="flex justify-between items-center p-5 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 group hover:border-amani-primary/30 transition-all animate-in slide-in-from-right-4">
                                            <div class="flex items-center gap-4">
                                                <div class="w-2 h-2 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
                                                <div>
                                                    <p
                                                        class="text-[11px] font-black text-amani-primary dark:text-white uppercase leading-none mb-1">
                                                        {{ item.label }}</p>
                                                    <p
                                                        class="text-[8px] font-black text-slate-400 uppercase tracking-widest opacity-60">
                                                        Protocol: SERV-{{ idx + 101 }}</p>
                                                </div>
                                            </div>
                                            <div class="flex items-center gap-4">
                                                <span
                                                    class="text-sm font-black text-amani-primary dark:text-blue-400 tabular-nums">{{
                                                        item.prix }} $</span>
                                                <button @click="removeItem(idx)"
                                                    class="p-2 text-slate-200 hover:text-red-500 transition-all transform hover:rotate-90">
                                                    <X class="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                    </TransitionGroup>
                                    <div v-if="!form.items.length"
                                        class="flex flex-col items-center justify-center py-20 opacity-10">
                                        <Calculator class="w-20 h-20 mb-4" />
                                        <p class="text-[10px] font-black uppercase tracking-[0.5em]">Calculateur
                                            en Attente</p>
                                    </div>
                                </div>

                                <div
                                    class="pt-10 border-t border-slate-200 dark:border-slate-700 mt-10 relative z-10 group">
                                    <div class="flex flex-col items-center gap-2">
                                        <span
                                            class="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Total
                                            Audit Consolidé</span>
                                        <div
                                            class="flex items-baseline gap-3 group-hover:scale-110 transition-transform duration-500">
                                            <span
                                                class="text-6xl font-black text-amani-primary dark:text-white tracking-tighter tabular-nums drop-shadow-xl">{{
                                                    totalCurrentDevis }}</span>
                                            <span class="text-xl font-black text-amani-accent">$</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <button @click="saveFinalDevis"
                                class="w-full py-8 bg-amani-primary text-white rounded-xl font-black uppercase tracking-[0.5em] text-xs shadow-3xl shadow-amani-primary/30 hover:bg-amani-primary/90 transition-all active:scale-95 group/save relative overflow-hidden">
                                <div
                                    class="absolute inset-0 bg-amani-accent translate-y-full group-hover/save:translate-y-0 transition-transform duration-300 -z-10">
                                </div>
                                Certifier & Archiver le Bilan
                            </button>
                        </div>
                    </div>
                </div>
            </template>
        </Modal>

        <datalist id="serviceList">
            <option value="Main d'œuvre Spécialisée (Opérateur)"></option>
            <option value="Carburant Diesel (Flux Stratégique)"></option>
            <option value="Maintenance préventive / Vidange"></option>
            <option value="Expertise Technique Terrain"></option>
            <option value="Assurance Risques Logistiques"></option>
        </datalist>

    </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import Modal from '@/components/profile/Modal.vue'
import { FileText, Folder, Trash2, X, Calculator, FileSpreadsheet, Plus, Files, DollarSign } from 'lucide-vue-next'

const immobiliers = ref([
    { id: 1, nom: 'Chargeuse Caterpillar 980', type: 'Engin Lourd' },
    { id: 2, nom: 'Camion Benne Volvo FMX', type: 'Transport' },
    { id: 3, nom: 'Groupe Électrogène 250kVA', type: 'Énergie' },
    { id: 4, nom: 'Entrepôt Mobile B1', type: 'Logistique' }
])

const showDevisModal = ref(false)
const listeDevis = ref([])

const form = ref({
    immobilierId: '',
    date: new Date().toISOString().substr(0, 10),
    items: []
})

const itemIn = ref({ label: '', prix: 0 })

const totalCurrentDevis = computed(() => {
    return form.value.items.reduce((acc, item) => acc + item.prix, 0)
})

const totalAllDevis = computed(() => {
    return listeDevis.value.reduce((acc, d) => acc + d.total, 0)
})

function openDevisModal() {
    form.value = { immobilierId: '', date: new Date().toISOString().substr(0, 10), items: [] }
    showDevisModal.value = true
}

function addItem() {
    if (itemIn.value.label && itemIn.value.prix > 0) {
        form.value.items.push({ ...itemIn.value })
        itemIn.value = { label: '', prix: 0 }
    }
}

function removeItem(idx) { form.value.items.splice(idx, 1) }

function saveFinalDevis() {
    if (!form.value.immobilierId || form.value.items.length === 0) return alert("Paramètres insuffisants : veuillez désigner un actif et une liste de charges.")

    const immo = immobiliers.value.find(i => i.id === form.value.immobilierId)

    listeDevis.value.push({
        id: Date.now(),
        immoName: immo.nom,
        date: form.value.date,
        total: totalCurrentDevis.value,
        servicesCount: form.value.items.length,
        services: [...form.value.items]
    })

    showDevisModal.value = false
}

function deleteDevis(id) {
    if (confirm("Confirmer l'effacement de cet audit budgétaire de la base de données ?")) {
        listeDevis.value = listeDevis.value.filter(d => d.id !== id)
    }
}
</script>

<style scoped>
.scrollbar-hide::-webkit-scrollbar {
    display: none;
}

.scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
}

.shadow-3xl {
    box-shadow: 0 35px 80px -15px rgba(23, 34, 82, 0.2);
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

.list-enter-active,
.list-leave-active {
    transition: all 0.5s ease;
}

.list-enter-from,
.list-leave-to {
    opacity: 0;
    transform: translateX(20px);
}
</style>


