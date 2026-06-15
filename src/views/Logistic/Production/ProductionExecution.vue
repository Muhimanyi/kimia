<template>
    <div class="p-8 space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
        
        <!-- Header -->
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
            <div>
                <h1 class="text-4xl font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none">
                    Exécution <span class="text-amani-primary">Atelier</span>
                </h1>
                <p class="text-[11px] text-slate-400 uppercase font-black tracking-[0.4em] mt-3 font-poppins flex items-center gap-3">
                    <span class="w-2 h-2 bg-amani-primary rounded-full animate-pulse shadow-[0_0_8px_#3F5EB5]"></span>
                    Pilotage en temps réel & Traçabilité flux
                </p>
            </div>
            <div class="flex items-center gap-4 bg-white/50 dark:bg-slate-800/50 p-2 rounded-2xl border border-white dark:border-slate-700 shadow-xl backdrop-blur-md">
                <div class="px-6 py-2 border-r border-slate-200 dark:border-slate-700">
                    <p class="text-[8px] text-slate-400 uppercase font-black tracking-widest leading-none mb-1">Status Atelier</p>
                    <p class="text-lg font-black text-emerald-500 font-poppins leading-none tracking-tighter uppercase">Opérationnel</p>
                </div>
                <div class="px-6 py-2 text-right">
                    <p class="text-[8px] text-slate-400 uppercase font-black tracking-widest leading-none mb-1">Dernière Déclaration</p>
                    <p class="text-[10px] font-black text-slate-600 dark:text-slate-300 font-poppins leading-none uppercase">Il y a 5 min</p>
                </div>
            </div>
        </div>

        <div class="grid grid-cols-1 xl:grid-cols-12 gap-10">
            <!-- OF List Sidebar -->
            <div class="xl:col-span-4 space-y-6">
                <div class="flex items-center gap-4 px-4">
                    <div class="w-10 h-10 bg-amani-primary text-white rounded-xl flex items-center justify-center shadow-lg shadow-amani-primary/20">
                        <Activity class="w-6 h-6" />
                    </div>
                    <h2 class="text-xl font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins">Flux Actifs</h2>
                </div>

                <div class="space-y-4 max-h-[70vh] overflow-y-auto custom-scrollbar pr-4">
                    <div v-for="order in mockProductionOrders" :key="order.ref" @click="selectOF(order)"
                        :class="[
                            'p-6 rounded-2xl border-2 transition-all duration-500 cursor-pointer relative overflow-hidden group shadow-xl',
                            selectedOF?.ref === order.ref
                                ? 'bg-amani-primary border-amani-primary text-white scale-[1.02] shadow-amani-primary/20'
                                : 'bg-white dark:bg-slate-900 border-white dark:border-slate-800 hover:border-amani-primary/30'
                        ]">
                        <div class="absolute -right-10 -bottom-10 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:scale-150 transition-transform"></div>
                        
                        <div class="relative z-10">
                            <div class="flex justify-between items-start mb-6">
                                <div>
                                    <h3 class="text-2xl font-black font-poppins tracking-tighter leading-none mb-2" :class="selectedOF?.ref === order.ref ? 'text-white' : 'text-slate-900 dark:text-white group-hover:text-amani-primary transition-colors'">{{ order.ref }}</h3>
                                    <p class="text-[10px] font-black uppercase tracking-widest" :class="selectedOF?.ref === order.ref ? 'text-white/60' : 'text-slate-400'">Réf: {{ order.product_ref }}</p>
                                </div>
                                <span :class="getStatusBadgeClass(order.status)" class="px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest font-poppins border">
                                    {{ order.status }}
                                </span>
                            </div>

                            <div class="grid grid-cols-2 gap-4 pt-6 border-t" :class="selectedOF?.ref === order.ref ? 'border-white/10' : 'border-slate-50 dark:border-slate-800'">
                                <div class="space-y-1">
                                    <p class="text-[8px] font-black uppercase tracking-widest" :class="selectedOF?.ref === order.ref ? 'text-white/40' : 'text-slate-300'">Objectif</p>
                                    <p class="text-base font-black font-poppins">{{ order.quantity }} <span class="text-[10px] font-normal opacity-50">PCS</span></p>
                                </div>
                                <div class="text-right space-y-1">
                                    <p class="text-[8px] font-black uppercase tracking-widest" :class="selectedOF?.ref === order.ref ? 'text-white/40' : 'text-slate-300'">Conformité</p>
                                    <p class="text-base font-black font-poppins" :class="getConformityClass(order, selectedOF?.ref === order.ref)">{{ calculateConformityPercentage(order) }}%</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Active OF Execution View -->
            <div class="xl:col-span-8 space-y-10">
                <div v-if="selectedOF" class="animate-in fade-in slide-in-from-right-10 duration-700">
                    <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-10 rounded-2xl border border-white dark:border-slate-800 shadow-3xl relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-8 mb-10">
                        <div class="absolute inset-0 bg-gradient-to-br from-amani-primary/[0.03] to-transparent pointer-events-none"></div>
                        <div class="flex items-center gap-8 relative z-10">
                            <div class="w-16 h-16 bg-slate-950 text-white rounded-2xl flex items-center justify-center shadow-3xl border border-white/10">
                                <PlayCircle class="w-8 h-8 text-amani-primary" />
                            </div>
                            <div>
                                <p class="text-[10px] text-amani-primary font-black uppercase tracking-widest font-poppins mb-2">Exécution en Cours</p>
                                <h2 class="text-3xl font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none">Gamme de Fabrication : {{ selectedOF.ref }}</h2>
                            </div>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div v-for="(op, index) in selectedOF.routing" :key="op.id" @click="openDeclarationModal(op, index)"
                            class="p-8 rounded-3xl border-2 transition-all duration-500 cursor-pointer relative overflow-hidden group shadow-2xl hover:scale-[1.02] active:scale-95 flex flex-col justify-between h-80"
                            :class="getOperationCardClass(op.execution_status)">
                            
                            <div class="relative z-10">
                                <div class="flex justify-between items-center mb-8">
                                    <div class="w-12 h-12 bg-white dark:bg-slate-900 rounded-2xl flex items-center justify-center shadow-xl border border-slate-100 dark:border-slate-800 group-hover:scale-110 transition-transform">
                                        <span class="text-xl font-black font-poppins text-amani-primary">{{ (index + 1).toString().padStart(2, '0') }}</span>
                                    </div>
                                    <span :class="getOperationStatusBadge(op.execution_status)" class="px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest font-poppins shadow-sm">
                                        {{ op.execution_status }}
                                    </span>
                                </div>

                                <h3 class="text-2xl font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-tight mb-4 group-hover:text-amani-primary transition-colors">{{ op.description }}</h3>
                                
                                <div class="flex items-center gap-3">
                                    <Factory class="w-4 h-4 text-slate-400" />
                                    <p class="text-[10px] text-slate-400 font-black uppercase tracking-widest font-poppins">{{ op.work_center }}</p>
                                </div>
                            </div>

                            <div class="relative z-10 pt-6 border-t border-slate-100 dark:border-slate-800/50 flex justify-between items-end">
                                <div>
                                    <p class="text-[9px] font-black text-slate-300 uppercase tracking-widest font-poppins mb-2">Avancement Physique</p>
                                    <p class="text-xl font-black font-poppins text-slate-700 dark:text-slate-300 leading-none">
                                        {{ op.declared_quantity }} <span class="text-xs font-normal opacity-50">/ {{ selectedOF.quantity }}</span>
                                    </p>
                                </div>
                                <div v-if="op.delay_minutes > 0" class="flex items-center gap-2 px-3 py-1 bg-rose-500/10 text-rose-500 rounded-lg text-[9px] font-black uppercase font-poppins animate-pulse">
                                    <AlertTriangle class="w-3.5 h-3.5" /> +{{ op.delay_minutes }} MIN
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div v-else class="py-40 text-center bg-white/30 dark:bg-slate-900/30 backdrop-blur-sm rounded-3xl border-4 border-dashed border-slate-100 dark:border-slate-800">
                     <Activity class="w-24 h-24 mx-auto text-slate-200 mb-8" />
                     <p class="text-sm font-black uppercase tracking-[0.5em] text-slate-300 font-poppins">Sélectionner un ordre de fabrication actif pour piloter l'atelier</p>
                </div>
            </div>
        </div>

        <!-- Declaration Modal -->
        <Modal v-if="showDeclarationModal" @close="closeDeclarationModal">
            <template #body>
                <div class="relative w-full max-w-5xl bg-white dark:bg-slate-900 rounded-3xl shadow-4xl overflow-hidden flex flex-col h-[85vh] animate-in zoom-in-95 duration-500 font-inter">
                    <header class="p-8 bg-slate-950 text-white flex justify-between items-center shrink-0">
                        <div class="flex items-center gap-6">
                            <div class="w-14 h-14 bg-amani-primary rounded-2xl flex items-center justify-center shadow-3xl shadow-amani-primary/20">
                                <ClipboardCheck class="w-8 h-8" />
                            </div>
                            <div>
                                <h3 class="text-2xl font-black uppercase tracking-tighter font-poppins leading-none">Déclaration <span class="text-amani-primary">Atelier</span></h3>
                                <p class="text-[10px] text-white/40 font-black uppercase tracking-widest mt-2 font-poppins">Étape #{{ currentOperationIndex + 1 }} • {{ declaringOperation.description }}</p>
                            </div>
                        </div>
                        <button @click="closeDeclarationModal" class="p-4 hover:bg-white/10 rounded-2xl transition-all">
                            <X class="w-8 h-8" />
                        </button>
                    </header>

                    <div class="flex-1 overflow-y-auto p-10 custom-scrollbar">
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
                            <div class="space-y-4">
                                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Quantité Conforme (Bonnes Pièces)</label>
                                <div class="relative group">
                                    <BadgeCheck class="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-emerald-500 opacity-50 group-focus-within:opacity-100 transition-opacity" />
                                    <input type="number" v-model.number="declarationForm.quantity_good" min="0" class="w-full pl-16 pr-6 py-6 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-emerald-500 rounded-2xl text-2xl font-black font-poppins outline-none transition-all shadow-inner text-emerald-600" />
                                </div>
                            </div>
                            <div class="space-y-4">
                                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Temps Réel Consommé (Minutes)</label>
                                <div class="relative group">
                                    <Clock class="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-amani-primary opacity-50 group-focus-within:opacity-100 transition-opacity" />
                                    <input type="number" v-model.number="declarationForm.time_spent" min="1" class="w-full pl-16 pr-6 py-6 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-2xl font-black font-poppins outline-none transition-all shadow-inner text-amani-primary" />
                                </div>
                            </div>
                        </div>

                        <div class="grid grid-cols-1 lg:grid-cols-2 gap-10">
                            <!-- Traceability -->
                            <div class="bg-amani-primary/5 p-8 rounded-3xl border border-amani-primary/10 relative overflow-hidden">
                                <div class="absolute -right-6 -top-6 opacity-5 rotate-12">
                                    <Barcode class="w-32 h-32" />
                                </div>
                                <h4 class="text-[11px] font-black text-amani-primary uppercase mb-6 tracking-[0.2em] flex items-center gap-3 font-poppins">
                                    <Fingerprint class="w-5 h-5" /> Traçabilité & Conformité (Batch)
                                </h4>
                                <div class="space-y-6 relative z-10">
                                    <div class="space-y-2">
                                        <label class="text-[9px] font-black uppercase text-amani-primary/50 tracking-widest font-poppins ml-2">Numéro de Lot (Batch Number)</label>
                                        <input type="text" v-model="declarationForm.batch_number" placeholder="Ex: LOT-2026-X1" class="w-full bg-white dark:bg-slate-900 border-2 border-transparent focus:border-amani-primary rounded-xl px-4 py-3 text-sm font-black uppercase tracking-widest outline-none shadow-sm" />
                                    </div>
                                    <div class="space-y-2">
                                        <label class="text-[9px] font-black uppercase text-amani-primary/50 tracking-widest font-poppins ml-2">Date d'Expiration (BBF)</label>
                                        <input type="date" v-model="declarationForm.expiry_date" class="w-full bg-white dark:bg-slate-900 border-2 border-transparent focus:border-amani-primary rounded-xl px-4 py-3 text-sm font-black uppercase outline-none shadow-sm" />
                                    </div>
                                </div>
                            </div>

                            <!-- Real Charges -->
                            <div class="bg-slate-50 dark:bg-slate-800/50 p-8 rounded-3xl border border-slate-100 dark:border-slate-700">
                                <div class="flex justify-between items-center mb-6">
                                    <h4 class="text-[11px] font-black text-slate-500 uppercase tracking-[0.2em] flex items-center gap-3 font-poppins">
                                        <Coins class="w-5 h-5" /> Frais Réels (Incidents/Ext.)
                                    </h4>
                                    <button @click="addRealCharge" class="p-2 bg-amani-primary text-white rounded-lg hover:scale-110 transition-all active:scale-95 shadow-lg shadow-amani-primary/20">
                                        <Plus class="w-4 h-4" />
                                    </button>
                                </div>
                                <div class="space-y-3">
                                    <div v-for="(charge, cIdx) in declarationForm.real_charges" :key="cIdx" class="grid grid-cols-12 gap-3 items-center group/charge">
                                        <input v-model="charge.label" placeholder="Frais" class="col-span-5 bg-white dark:bg-slate-900 border-none rounded-lg px-3 py-2 text-[10px] font-black uppercase tracking-tighter shadow-sm" />
                                        <input v-model.number="charge.montant" placeholder="$" class="col-span-4 bg-white dark:bg-slate-900 border-none rounded-lg px-3 py-2 text-[10px] font-black font-poppins shadow-sm text-right text-amani-accent" />
                                        <div class="col-span-3 flex justify-end">
                                            <button @click="removeRealCharge(cIdx)" class="p-2 text-rose-500 hover:bg-rose-500 hover:text-white rounded-lg transition-all">
                                                <Trash2 class="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    </div>
                                    <div v-if="!declarationForm.real_charges.length" class="py-8 text-center border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-2xl text-[9px] font-black uppercase text-slate-300 tracking-widest font-poppins">
                                        Aucun frais additionnel déclaré
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="mt-10 space-y-4">
                            <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Observations de l'Atelier / Écarts constatés</label>
                            <textarea v-model="declarationForm.comment" rows="3" placeholder="Signalement d'une panne machine, manque de personnel, écart de qualité..." class="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-xs font-black uppercase tracking-widest outline-none transition-all shadow-inner dark:text-white custom-scrollbar"></textarea>
                        </div>
                    </div>

                    <footer class="p-8 bg-slate-950 border-t border-white/5 flex justify-between items-center shrink-0">
                        <div class="flex gap-10">
                             <div class="text-center md:text-left">
                                <p class="text-[8px] font-black uppercase text-white/30 tracking-widest mb-1 font-poppins">Rendement Étape</p>
                                <p class="text-2xl font-black text-emerald-500 font-poppins tracking-tighter leading-none">
                                    {{ ((declarationForm.quantity_good / selectedOF.quantity) * 100).toFixed(1) }}%
                                </p>
                             </div>
                        </div>
                        <button @click="processDeclaration" :disabled="!isDeclarationValid" class="px-14 py-6 bg-amani-primary text-white rounded-2xl text-xs font-black uppercase tracking-[0.4em] shadow-3xl shadow-amani-primary/40 hover:scale-105 active:scale-95 transition-all font-poppins flex items-center gap-4">
                            <BadgeCheck class="w-6 h-6" /> Valider l'Exécution
                        </button>
                    </footer>
                </div>
            </template>
        </Modal>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import Modal from '@/components/profile/Modal.vue';
import { 
    Clock, AlertTriangle, Barcode, Coins, X, Boxes, ClipboardCheck, 
    Activity, PlayCircle, BadgeCheck, Factory, Trash2, Plus, 
    Fingerprint, TrendingUp 
} from 'lucide-vue-next';

const mockProductionOrders = ref([
    {
        ref: 'OF-2026-201',
        product_ref: 'P-FIN-Z',
        quantity: 50,
        scheduled_start: '2026-04-18',
        status: 'Relâché',
        routing: [
            { id: 1, work_center: 'Centre Découpe', description: 'Préparation des matériaux', std_time: 20, execution_status: 'À faire', declared_quantity: 0, declared_scrap: 0, real_time_spent: 0, delay_minutes: 0, comment: '', components_consumed: [{ ref: 'MAT-001', quantity: 1.5, unit: 'Kg' }] },
            { id: 2, work_center: 'Centre Soudure', description: 'Assemblage du châssis', std_time: 45, execution_status: 'À faire', declared_quantity: 0, declared_scrap: 0, real_time_spent: 0, delay_minutes: 0, comment: '', components_consumed: [{ ref: 'COMP-62', quantity: 12, unit: 'Pce' }] }
        ]
    },
    {
        ref: 'OF-2026-202',
        product_ref: 'P-FIN-A',
        quantity: 100,
        scheduled_start: '2026-04-16',
        status: 'En Cours',
        routing: [
            { id: 1, work_center: 'Ligne A', description: 'Injection plastique', std_time: 15, execution_status: 'Terminée', declared_quantity: 95, declared_scrap: 5, real_time_spent: 1600, delay_minutes: 100, comment: 'Panne de machine en début de poste' },
            { id: 2, work_center: 'Ligne A', description: 'Assemblage', std_time: 10, execution_status: 'En Cours', declared_quantity: 40, declared_scrap: 2, real_time_spent: 450, delay_minutes: 0, comment: "Attente de l'étape 1" }
        ]
    }
]);

const selectedOF = ref(null);
const showDeclarationModal = ref(false);
const declaringOperation = ref(null);
const currentOperationIndex = ref(null);
const declarationForm = ref({ quantity_good: 0, quantity_scrap: 0, time_spent: 0, delay_minutes: 0, comment: '', batch_number: '', expiry_date: '', real_charges: [] });

const isDeclarationValid = computed(() => (declarationForm.value.quantity_good >= 0) && declarationForm.value.time_spent > 0);

function selectOF(order) { selectedOF.value = order; }

function calculateConformityPercentage(order) {
    if (!order.routing || order.routing.length === 0) return 100;
    const totalGood = order.routing.reduce((acc, op) => acc + (op.declared_quantity || 0), 0);
    const totalScrap = order.routing.reduce((acc, op) => acc + (op.declared_scrap || 0), 0);
    return totalGood + totalScrap === 0 ? 100 : ((totalGood / (totalGood + totalScrap)) * 100).toFixed(1);
}

function getConformityClass(order, isSelected) {
    const p = parseFloat(calculateConformityPercentage(order));
    if (p >= 99) return isSelected ? 'text-emerald-300' : 'text-emerald-500';
    if (p >= 95) return isSelected ? 'text-amani-accent' : 'text-amani-accent';
    return isSelected ? 'text-rose-300' : 'text-rose-500';
}

function getStatusBadgeClass(status) {
    switch (status) {
        case 'Relâché': return 'bg-amani-accent/10 text-amani-accent border-amani-accent/20';
        case 'En Cours': return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
        case 'Terminé': return 'bg-amani-primary/10 text-amani-primary border-amani-primary/20';
        default: return 'bg-slate-100 text-slate-400 border-slate-200';
    }
}

function getOperationStatusBadge(status) {
    switch (status) {
        case 'Terminée': return 'bg-emerald-500 text-white shadow-emerald-500/20';
        case 'En Cours': return 'bg-amani-accent text-white shadow-amani-accent/20';
        default: return 'bg-slate-400 text-white';
    }
}

function getOperationCardClass(status) {
    switch (status) {
        case 'Terminée': return 'bg-emerald-500/5 dark:bg-emerald-500/10 border-emerald-500/30';
        case 'En Cours': return 'bg-amani-accent/5 dark:bg-amani-accent/10 border-amani-accent/30';
        default: return 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800';
    }
}

function openDeclarationModal(operation, index) {
    declaringOperation.value = JSON.parse(JSON.stringify(operation));
    currentOperationIndex.value = index;
    declarationForm.value = {
        quantity_good: operation.declared_quantity || (selectedOF.value.quantity - operation.declared_quantity),
        time_spent: operation.real_time_spent || 60,
        delay_minutes: operation.delay_minutes || 0,
        comment: operation.comment || '',
        batch_number: operation.batch_number || '',
        expiry_date: operation.expiry_date || '',
        real_charges: operation.real_charges ? JSON.parse(JSON.stringify(operation.real_charges)) : []
    };
    showDeclarationModal.value = true;
}

function closeDeclarationModal() { showDeclarationModal.value = false; }

function processDeclaration() {
    const opIndex = currentOperationIndex.value;
    const orderIndex = mockProductionOrders.value.findIndex(o => o.ref === selectedOF.value.ref);
    const currentOp = mockProductionOrders.value[orderIndex].routing[opIndex];

    Object.assign(currentOp, declarationForm.value);
    currentOp.execution_status = currentOp.declared_quantity >= selectedOF.value.quantity ? 'Terminée' : 'En Cours';
    
    if (opIndex === selectedOF.value.routing.length - 1 && currentOp.execution_status === 'Terminée') {
        mockProductionOrders.value[orderIndex].status = 'Terminé';
    } else {
        mockProductionOrders.value[orderIndex].status = 'En Cours';
    }
    
    alert(`Déclaration enregistrée pour ${selectedOF.value.ref} - Étape ${opIndex + 1}.`);
    closeDeclarationModal();
}

function addRealCharge() { declarationForm.value.real_charges.push({ label: '', montant: 0 }); }
function removeRealCharge(idx) { declarationForm.value.real_charges.splice(idx, 1); }
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(63, 94, 181, 0.1); border-radius: 10px; }
.shadow-3xl { shadow: 0 35px 60px -15px rgba(0, 0, 0, 0.3); }
.shadow-4xl { shadow: 0 50px 100px -20px rgba(0, 0, 0, 0.4); }
</style>
