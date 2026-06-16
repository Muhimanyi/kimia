<template>
    <div class="p-8 space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
        
        <!-- Header -->
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
            <div>
                <h1 class="text-4xl font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none">
                    Audit <span class="text-amani-primary">& Inventaire</span>
                </h1>
                <p class="text-[11px] text-slate-400 uppercase font-black tracking-[0.4em] mt-3 font-poppins flex items-center gap-3">
                    <span class="w-2 h-2 bg-amani-primary rounded-full animate-pulse shadow-[0_0_8px_#3F5EB5]"></span>
                    Saisie physique & Régularisation des écarts
                </p>
            </div>
            <div class="flex items-center gap-4 bg-white/50 dark:bg-slate-800/50 p-2 rounded-2xl border border-white dark:border-slate-700 shadow-xl backdrop-blur-md">
                <div class="px-6 py-2 border-r border-slate-200 dark:border-slate-700">
                    <p class="text-[8px] text-slate-400 uppercase font-black tracking-widest leading-none mb-1">Date Audit</p>
                    <input type="date" v-model="inventoryDate" class="bg-transparent border-none p-0 text-sm font-black text-slate-900 dark:text-white font-poppins outline-none uppercase" />
                </div>
                <div class="px-6 py-2">
                    <p class="text-[8px] text-slate-400 uppercase font-black tracking-widest leading-none mb-1">Dépôt</p>
                    <select v-model="selectedImmobilier" class="bg-transparent border-none p-0 text-sm font-black text-amani-primary font-poppins outline-none uppercase cursor-pointer">
                        <option value="DEP-PRIN">Dépôt Principal</option>
                        <option value="STOCK-PROD">Stock Production</option>
                        <option value="MAG-VENTE">Magasin Vente</option>
                    </select>
                </div>
            </div>
        </div>

        <!-- Inventory Input Section -->
        <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-3xl border border-white dark:border-slate-800 shadow-3xl overflow-hidden relative group">
            <div class="absolute inset-0 bg-gradient-to-br from-amani-primary/[0.02] to-transparent pointer-events-none"></div>
            
            <div class="p-8 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between relative z-10">
                <div class="flex items-center gap-4">
                    <div class="w-10 h-10 bg-amani-primary text-white rounded-xl flex items-center justify-center shadow-lg shadow-amani-primary/20">
                        <Keyboard class="w-6 h-6" />
                    </div>
                    <h2 class="text-xl font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins leading-none">Lignes de Comptage</h2>
                </div>
                <button @click="addLine" 
                    class="px-8 py-4 bg-amani-primary text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-amani-primary/20 flex items-center gap-3 font-poppins">
                    <Plus class="w-5 h-5" /> Ajouter une ligne
                </button>
            </div>

            <div class="p-8 space-y-6 max-h-[600px] overflow-y-auto custom-scrollbar relative z-10">
                <div v-for="(line, index) in physicalCountLines" :key="index"
                    class="bg-slate-50/50 dark:bg-slate-800/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-700/50 hover:border-amani-primary/30 transition-all duration-300 group">
                    <div class="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
                        <div class="md:col-span-4 space-y-2">
                            <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-2">Article / Référence</label>
                            <select v-model="line.ref"
                                class="w-full bg-white dark:bg-slate-900 border-2 border-transparent focus:border-amani-primary rounded-xl px-6 py-4 text-xs font-black uppercase tracking-widest outline-none transition-all shadow-sm dark:text-white">
                                <option v-for="prod in availableProducts" :key="prod.ref" :value="prod.ref">{{ prod.ref }} (Théo: {{ prod.theoretical_stock }})</option>
                            </select>
                        </div>
                        <div class="md:col-span-2 space-y-2">
                            <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-2">Loc.</label>
                            <input type="text" v-model="line.location" placeholder="A-01"
                                class="w-full bg-white dark:bg-slate-900 border-2 border-transparent focus:border-amani-primary rounded-xl px-6 py-4 text-xs font-black uppercase outline-none transition-all shadow-sm dark:text-white" />
                        </div>
                        <div class="md:col-span-2 space-y-2">
                            <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-2">Qté Physique</label>
                            <input type="number" v-model.number="line.physical_quantity"
                                class="w-full bg-white dark:bg-slate-900 border-2 border-transparent focus:border-amani-primary rounded-xl px-6 py-4 text-lg font-black font-poppins text-amani-primary outline-none transition-all shadow-sm" />
                        </div>
                        <div class="md:col-span-3 space-y-2">
                            <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-2">Expiration / Lot</label>
                            <input type="date" v-model="line.expiry_date"
                                class="w-full bg-white dark:bg-slate-900 border-2 border-transparent focus:border-amani-primary rounded-xl px-6 py-4 text-xs font-black outline-none transition-all shadow-sm dark:text-white" />
                        </div>
                        <div class="md:col-span-1">
                            <button @click="removeLine(index)"
                                class="w-14 h-14 bg-rose-500/10 text-rose-500 rounded-xl hover:bg-rose-500 hover:text-white transition-all flex items-center justify-center">
                                <Trash2 class="w-6 h-6" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Discrepancy Report -->
        <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-3xl border border-white dark:border-slate-800 shadow-3xl overflow-hidden relative">
            <div class="p-8 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-950/50">
                <div class="flex items-center gap-4">
                    <div class="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center shadow-lg shadow-slate-900/20">
                        <BarChart3 class="w-6 h-6" />
                    </div>
                    <div>
                        <h2 class="text-xl font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins leading-none">Rapport des Écarts</h2>
                        <p class="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-2 font-poppins">
                            {{ discrepancyCount.positive }} surplus (+) et {{ discrepancyCount.negative }} manquants (-) détectés
                        </p>
                    </div>
                </div>
            </div>

            <div class="overflow-x-auto custom-scrollbar">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="text-slate-400 text-[10px] font-black uppercase tracking-widest bg-slate-50/20 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-800 font-poppins">
                            <th class="p-8">Référence & Zone</th>
                            <th class="p-8 text-right">Théorique</th>
                            <th class="p-8 text-right">Physique</th>
                            <th class="p-8 text-right">Delta / Écart</th>
                            <th class="p-8 text-center">Indice</th>
                            <th class="p-8 text-right">Action Corrective</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
                        <tr v-if="!discrepancyReport.length">
                            <td colspan="6" class="p-20 text-center">
                                <CheckCircle2 class="w-16 h-16 mx-auto text-emerald-500/20 mb-6" />
                                <p class="text-[10px] font-black uppercase tracking-[0.5em] text-slate-300 font-poppins">Aucun écart détecté sur cet immobilier</p>
                            </td>
                        </tr>
                        <tr v-for="item in discrepancyReport" :key="item.ref + item.location"
                            class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all duration-300">
                            <td class="p-8">
                                <p class="text-sm font-black text-slate-900 dark:text-white font-poppins leading-none tracking-tighter group-hover:text-amani-primary transition-colors">{{ item.ref }}</p>
                                <p class="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-2">{{ selectedImmobilier }} • {{ item.location }}</p>
                            </td>
                            <td class="p-8 text-right">
                                <span class="text-sm font-black font-poppins text-slate-400">{{ item.theoretical_stock.toLocaleString() }}</span>
                            </td>
                            <td class="p-8 text-right">
                                <span class="text-lg font-black font-poppins text-slate-800 dark:text-white">{{ item.physical_quantity.toLocaleString() }}</span>
                            </td>
                            <td class="p-8 text-right">
                                <span class="text-2xl font-black font-poppins tracking-tighter" :class="item.discrepancy > 0 ? 'text-emerald-500' : 'text-rose-500'">
                                    {{ item.discrepancy > 0 ? '+' : '' }}{{ item.discrepancy.toLocaleString() }}
                                </span>
                            </td>
                            <td class="p-8 text-center">
                                <span :class="getDiscrepancyClass(item.discrepancy)" class="px-5 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest font-poppins border shadow-sm">
                                    {{ getDiscrepancyLabel(item.discrepancy) }}
                                </span>
                            </td>
                            <td class="p-8 text-right">
                                <button @click="openRegularizationModal(item)"
                                    class="px-8 py-3 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all shadow-xl active:scale-95 font-poppins"
                                    :class="item.discrepancy > 0 ? 'bg-emerald-500 text-white shadow-emerald-500/20' : 'bg-rose-500 text-white shadow-rose-500/20'">
                                    Régulariser flux
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- Regularization Modal -->
        <Modal v-if="showRegularizationModal" @close="closeRegularizationModal">
            <template #body>
                <div class="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-3xl shadow-4xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-500 font-inter">
                    <header class="p-8 bg-slate-950 text-white flex justify-between items-center shrink-0">
                        <div class="flex items-center gap-6">
                            <div class="w-14 h-14 rounded-2xl flex items-center justify-center shadow-3xl" :class="regularizationForm.discrepancy > 0 ? 'bg-emerald-500 shadow-emerald-500/20' : 'bg-rose-500 shadow-rose-500/20'">
                                <component :is="regularizationForm.discrepancy > 0 ? TrendingUp : TrendingDown" class="w-8 h-8" />
                            </div>
                            <div>
                                <h3 class="text-2xl font-black uppercase tracking-tighter font-poppins leading-none">Certification <span :class="regularizationForm.discrepancy > 0 ? 'text-emerald-500' : 'text-rose-500'">des Écarts</span></h3>
                                <p class="text-[10px] text-white/40 font-black uppercase tracking-widest mt-2 font-poppins">Validation du mouvement de stock correctif pour {{ regularizationForm.ref }}</p>
                            </div>
                        </div>
                        <button @click="closeRegularizationModal" class="p-4 hover:bg-white/10 rounded-2xl transition-all">
                            <X class="w-8 h-8" />
                        </button>
                    </header>

                    <div class="p-10 space-y-10">
                        <div class="flex items-center justify-between p-8 bg-slate-50 dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700">
                            <div>
                                <p class="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] font-poppins mb-2">Écart Net à Régulariser</p>
                                <h4 class="text-5xl font-black font-poppins tracking-tighter leading-none" :class="regularizationForm.discrepancy > 0 ? 'text-emerald-500' : 'text-rose-500'">
                                    {{ regularizationForm.discrepancy > 0 ? '+' : '' }}{{ regularizationForm.discrepancy }} <span class="text-xl opacity-30">{{ regularizationForm.unit }}</span>
                                </h4>
                            </div>
                            <div class="text-right">
                                <p class="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] font-poppins mb-2">Impact Flux</p>
                                <span class="px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest text-white shadow-lg" :class="regularizationForm.discrepancy > 0 ? 'bg-emerald-500' : 'bg-rose-500'">
                                    {{ regularizationForm.discrepancy > 0 ? 'Entrée (Gain)' : 'Sortie (Perte)' }}
                                </span>
                            </div>
                        </div>

                        <div class="space-y-4">
                            <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Méthode de Correction Logistique</label>
                            <select v-model="regularizationForm.correction_type"
                                class="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-xs font-black uppercase tracking-widest outline-none transition-all shadow-inner dark:text-white appearance-none cursor-pointer">
                                <option value="Ajustement">Ajustement Simple (Inventaire tournant)</option>
                                <option v-if="regularizationForm.discrepancy < 0" value="BonDeSortie">Déclassement (Casse / Perte / Vol)</option>
                                <option value="Compensation">Compensation Inter-Produits (Échange de références)</option>
                            </select>
                        </div>

                        <div v-if="regularizationForm.correction_type === 'BonDeSortie'" class="space-y-4 animate-in slide-in-from-top-4">
                            <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Motif de la Perte (Obligatoire)</label>
                            <textarea v-model="regularizationForm.motive" rows="3"
                                placeholder="Précisez la cause constatée sur le terrain..."
                                class="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-rose-500 rounded-2xl text-sm font-black uppercase tracking-tighter outline-none transition-all shadow-inner dark:text-white"></textarea>
                        </div>

                        <div v-if="regularizationForm.correction_type === 'Compensation'" class="space-y-6 animate-in slide-in-from-top-4">
                            <div class="flex items-center justify-between ml-4">
                                <label class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins">Lignes de Compensation</label>
                                <button @click="addCompensationLine" class="text-xs font-black text-amani-primary uppercase tracking-widest flex items-center gap-2 hover:opacity-70 transition-opacity">
                                    <PlusCircle class="w-4 h-4" /> Ajouter compensation
                                </button>
                            </div>
                            <div v-for="(comp, idx) in regularizationForm.compensation_lines" :key="idx"
                                class="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700">
                                <div class="space-y-2">
                                    <label class="text-[8px] font-black text-slate-400 uppercase tracking-widest">Article de substitution</label>
                                    <select v-model="comp.ref" class="w-full bg-white dark:bg-slate-900 border-none rounded-xl px-4 py-3 text-[11px] font-black uppercase outline-none shadow-sm dark:text-white">
                                        <option v-for="prod in availableProducts" :key="prod.ref" :value="prod.ref">{{ prod.ref }}</option>
                                    </select>
                                </div>
                                <div class="space-y-2">
                                    <label class="text-[8px] font-black text-slate-400 uppercase tracking-widest">Quantité compensation</label>
                                    <input type="number" v-model.number="comp.quantity" min="1"
                                        class="w-full bg-white dark:bg-slate-900 border-none rounded-xl px-4 py-3 text-lg font-black font-poppins text-amani-primary outline-none shadow-sm" />
                                </div>
                            </div>
                        </div>
                    </div>

                    <footer class="p-8 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-6 shrink-0">
                        <button @click="closeRegularizationModal" class="px-10 py-5 bg-white dark:bg-slate-800 text-slate-400 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:text-rose-500 transition-all font-poppins">Annuler</button>
                        <button @click="processRegularization" :disabled="!isRegularizationValid"
                            class="px-14 py-5 rounded-2xl text-[11px] font-black uppercase tracking-[0.4em] shadow-3xl hover:scale-105 active:scale-95 transition-all font-poppins flex items-center gap-4"
                            :class="regularizationForm.discrepancy > 0 ? 'bg-emerald-500 text-white shadow-emerald-500/30' : 'bg-rose-500 text-white shadow-rose-500/30'">
                            <BadgeCheck class="w-6 h-6" /> Valider & Régulariser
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
import { useStockStore } from '@/composables/useStockStore';
import { stockCategoryLabels, stockCategoryColors } from '@/composables/useStockageStore';
import { 
    Keyboard, Plus, Trash2, BarChart3, CheckCircle2, 
    X, TrendingUp, TrendingDown, BadgeCheck, PlusCircle,
    Calendar, Warehouse 
} from 'lucide-vue-next';

const stockStore = useStockStore();
const { stockLevels, setStock, addStock } = stockStore;

const availableProducts = computed(() => stockLevels.value.map(item => ({
    ref: item.ref,
    theoretical_stock: item.qty,
    unit: item.unit
})));

const selectedImmobilier = ref('DEP-PRIN');
const inventoryDate = ref(new Date().toISOString().slice(0, 10));

const physicalCountLines = ref([
    { ref: 'P-FIN-Z', location: 'A-01-R01', physical_quantity: 155, expiry_date: '', unit: 'Pce' },
    { ref: 'PLAS-G', location: 'C-10-R03', physical_quantity: 48, expiry_date: '', unit: 'Kg' },
    { ref: 'COMP-62', location: 'B-05-R07', physical_quantity: 1200, expiry_date: '', unit: 'Pce' },
]);
const finalizedDiscrepancies = ref([]);

function addLine() { physicalCountLines.value.push({ ref: 'P-FIN-Z', location: 'A-01', physical_quantity: 0, expiry_date: '', unit: 'Pce' }); }
function removeLine(index) { physicalCountLines.value.splice(index, 1); }

const discrepancyReport = computed(() => {
    const report = [];
    stockLevels.value.forEach(theoretical => {
        const matchingLine = physicalCountLines.value.find(l => l.ref === theoretical.ref);
        const physical_quantity = matchingLine ? matchingLine.physical_quantity : 0;
        const discrepancy = physical_quantity - theoretical.qty;
        if (discrepancy !== 0) {
            const isRegulated = finalizedDiscrepancies.value.some(fd => fd.ref === theoretical.ref);
            if (!isRegulated) {
                report.push({ ref: theoretical.ref, location: theoretical.location || 'N/A', theoretical_stock: theoretical.qty, physical_quantity, discrepancy, unit: theoretical.unit });
            }
        }
    });
    return report;
});

const discrepancyCount = computed(() => discrepancyReport.value.reduce((acc, item) => {
    if (item.discrepancy > 0) acc.positive++;
    if (item.discrepancy < 0) acc.negative++;
    return acc;
}, { positive: 0, negative: 0 }));

const showRegularizationModal = ref(false);
const regularizationForm = ref({ ref: '', location: '', discrepancy: 0, unit: '', correction_type: 'Ajustement', motive: '', compensation_lines: [{ ref: 'PLAS-G', quantity: 0 }] });

function openRegularizationModal(item) {
    regularizationForm.value = { ...item, correction_type: item.discrepancy < 0 ? 'BonDeSortie' : 'Ajustement', motive: '', compensation_lines: [{ ref: 'PLAS-G', quantity: 0 }] };
    showRegularizationModal.value = true;
}

function closeRegularizationModal() { showRegularizationModal.value = false; }
function addCompensationLine() { regularizationForm.value.compensation_lines.push({ ref: 'PLAS-G', quantity: 0 }); }

const isRegularizationValid = computed(() => {
    const form = regularizationForm.value;
    if (form.correction_type === 'BonDeSortie' && !form.motive) return false;
    if (form.correction_type === 'Compensation') return form.compensation_lines.length > 0 && form.compensation_lines.every(l => l.ref && l.quantity > 0);
    return true;
});

function processRegularization() {
    if (!isRegularizationValid.value) return;
    const form = regularizationForm.value;
    setStock(form.ref, form.physical_quantity);
    if (form.correction_type === 'Compensation') {
        form.compensation_lines.forEach(comp => addStock(comp.ref, comp.quantity));
    }
    finalizedDiscrepancies.value.push({ ref: form.ref, location: form.location });
    closeRegularizationModal();
    alert(`Régularisation validée pour ${form.ref}`);
}

function getDiscrepancyLabel(discrepancy) {
    if (discrepancy > 0) return 'Surplus (Gain)';
    if (discrepancy < 0) return 'Manquant (Perte)';
    return 'Conforme';
}

function getDiscrepancyClass(discrepancy) {
    if (discrepancy > 0) return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
    if (discrepancy < 0) return 'bg-rose-500/10 text-rose-500 border-rose-500/20';
    return 'bg-slate-100 text-slate-400 border-slate-200';
}
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(63, 94, 181, 0.1); border-radius: 10px; }
.shadow-3xl { shadow: 0 35px 60px -15px rgba(0, 0, 0, 0.3); }
.shadow-4xl { shadow: 0 50px 100px -20px rgba(0, 0, 0, 0.4); }
</style>
