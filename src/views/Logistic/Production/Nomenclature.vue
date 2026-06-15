<template>
    <div class="p-8 space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">

        <!-- Header -->
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
            <div>
                <h1
                    class="text-4xl font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none">
                    Nomenclatures <span class="text-amani-primary">& Gammes</span>
                </h1>
                <p
                    class="text-[11px] text-slate-400 uppercase font-black tracking-[0.4em] mt-3 font-poppins flex items-center gap-3">
                    <span class="w-2 h-2 bg-amani-primary rounded-full animate-pulse shadow-[0_0_8px_#3F5EB5]"></span>
                    Ingénierie produit & Configuration industrielle
                </p>
            </div>
            <div class="flex items-center gap-4">
                <button v-if="selectedProductRef" @click="saveBOM"
                    class="px-8 py-4 bg-emerald-600 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest shadow-3xl shadow-emerald-500/20 hover:scale-105 transition-all active:scale-95 flex items-center gap-3 font-poppins">
                    <Save class="w-5 h-5" /> Certifier la Fiche
                </button>
            </div>
        </div>

        <!-- Product Selector -->
        <div class="space-y-6">
            <h3 class="text-[11px] font-black uppercase tracking-widest text-slate-400 font-poppins ml-2">Produits
                Stratégiques (Parents)</h3>
            <div class="flex flex-wrap gap-4">
                <button v-for="product in mockProducts" :key="product.ref" @click="selectProduct(product.ref)" :class="[
                    'px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all duration-500 font-poppins shadow-lg border relative overflow-hidden group',
                    selectedProductRef === product.ref
                        ? 'bg-amani-primary text-white border-amani-primary shadow-amani-primary/20 scale-105'
                        : 'bg-white dark:bg-slate-900 text-slate-500 border-slate-100 dark:border-slate-800 hover:border-amani-primary/30'
                ]">
                    <div class="relative z-10 flex items-center gap-3">
                        <Box class="w-4 h-4 group-hover:rotate-12 transition-transform" />
                        {{ product.name }} <span class="opacity-50 text-[8px]">({{ product.ref }})</span>
                    </div>
                    <div v-if="selectedProductRef === product.ref"
                        class="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent"></div>
                </button>
            </div>
        </div>

        <div v-if="selectedProductRef" class="space-y-10">
            <!-- Active Configuration Header -->
            <div
                class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-10 rounded-2xl border border-white dark:border-slate-800 shadow-3xl relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-8">
                <div
                    class="absolute inset-0 bg-gradient-to-br from-amani-primary/[0.03] to-transparent pointer-events-none">
                </div>
                <div class="flex items-center gap-8 relative z-10">
                    <div
                        class="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center shadow-inner border border-white dark:border-slate-700">
                        <Settings2 class="w-8 h-8 text-amani-primary" />
                    </div>
                    <div>
                        <p
                            class="text-[10px] text-amani-primary font-black uppercase tracking-widest font-poppins mb-2">
                            Structure de Fabrication Active</p>
                        <h2
                            class="text-3xl font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none">
                            {{ selectedProduct.name }}</h2>
                    </div>
                </div>

                <div class="flex gap-10 text-right relative z-10">
                    <div class="space-y-1">
                        <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest font-poppins">Coût de
                            Revient Est.</p>
                        <p class="text-3xl font-black font-poppins text-emerald-500 tracking-tighter leading-none">{{
                            totalBOMCost.toLocaleString() }} <span class="text-sm">$</span></p>
                    </div>
                </div>
            </div>

            <!-- Routing Sequence -->
            <div
                class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-white dark:border-slate-800 shadow-3xl overflow-hidden relative">
                <div
                    class="p-8 border-b border-slate-50 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-950/50">
                    <div class="flex items-center gap-4">
                        <div
                            class="w-10 h-10 bg-amani-accent text-white rounded-xl flex items-center justify-center shadow-lg shadow-amani-accent/20">
                            <Workflow class="w-6 h-6" />
                        </div>
                        <h4 class="text-[11px] font-black uppercase tracking-[0.3em] text-slate-500 font-poppins">
                            Séquence Opérationnelle (Gamme)</h4>
                    </div>
                    <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest font-poppins">
                        Glissez-déposez pour réorganiser</p>
                </div>

                <div class="flex overflow-x-auto p-10 space-x-8 custom-scrollbar">
                    <div v-for="(op, index) in currentBOM.operations" :key="op.id" :draggable="true"
                        @dragstart="startDrag(index)" @dragover.prevent="dragOver(index)" @drop="drop(index)"
                        @dragend="dragEnd" @click="openOperationModal(op, index)"
                        class="flex-shrink-0 w-96 p-8 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border-t-8 cursor-pointer transition-all duration-300 group hover:-translate-y-2 relative"
                        :class="[
                            index !== draggingIndex ? 'border-amani-primary hover:shadow-amani-primary/20' : 'opacity-30 border-dashed border-2',
                            'dark:border-slate-700'
                        ]">

                        <div class="flex justify-between items-center mb-8">
                            <div
                                class="px-4 py-1 bg-amani-primary/10 text-amani-primary rounded-lg text-[10px] font-black uppercase tracking-widest font-poppins">
                                Étape {{ (index + 1).toString().padStart(2, '0') }}
                            </div>
                            <button @click.stop="removeOperation(index)"
                                class="w-8 h-8 rounded-lg hover:bg-rose-500 hover:text-white text-slate-300 transition-all flex items-center justify-center">
                                <Trash2 class="w-4 h-4" />
                            </button>
                        </div>

                        <h3
                            class="text-xl font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-tight mb-4 group-hover:text-amani-primary transition-colors">
                            {{ op.description || 'Opération Non Nommée' }}</h3>

                        <div class="flex items-center gap-3 mb-8">
                            <div
                                class="w-8 h-8 bg-slate-100 dark:bg-slate-900 rounded-lg flex items-center justify-center">
                                <Factory class="w-4 h-4 text-slate-400" />
                            </div>
                            <p class="text-[10px] text-slate-400 font-black uppercase tracking-widest font-poppins">{{
                                op.work_center || 'Centre Non Défini' }}</p>
                        </div>

                        <div class="grid grid-cols-2 gap-4 mb-8">
                            <div
                                class="p-4 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800">
                                <p
                                    class="text-[8px] font-black text-slate-300 uppercase tracking-widest mb-2 font-poppins">
                                    Matières</p>
                                <div class="flex items-center gap-2">
                                    <Database class="w-3.5 h-3.5 text-amani-primary" />
                                    <span class="text-xs font-black font-poppins text-slate-700 dark:text-slate-300">{{
                                        op.components_consumed.length }} Réf.</span>
                                </div>
                            </div>
                            <div
                                class="p-4 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800">
                                <p
                                    class="text-[8px] font-black text-slate-300 uppercase tracking-widest mb-2 font-poppins">
                                    Charges</p>
                                <div class="flex items-center gap-2">
                                    <Coins class="w-3.5 h-3.5 text-amani-accent" />
                                    <span class="text-xs font-black font-poppins text-slate-700 dark:text-slate-300">{{
                                        op.charges.length }} Frais</span>
                                </div>
                            </div>
                        </div>

                        <div class="space-y-3 mb-8">
                            <p class="text-[9px] text-slate-300 font-black uppercase tracking-widest font-poppins">
                                Sorties Flux :</p>
                            <div class="flex flex-wrap gap-2">
                                <span v-for="output in op.outputs" :key="output.ref"
                                    :class="output.type === 'WASTE' ? 'bg-rose-500/10 text-rose-500 border-rose-500/20' : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'"
                                    class="text-[9px] px-3 py-1 rounded-lg font-black uppercase border font-poppins">
                                    {{ output.ref }} ({{ output.quantity }})
                                </span>
                            </div>
                        </div>

                        <div
                            class="bg-amani-primary p-5 rounded-2xl flex justify-between items-center shadow-2xl shadow-amani-primary/20">
                            <span
                                class="text-[9px] font-black text-white/50 uppercase tracking-widest font-poppins ">Coût
                                Est. Étape</span>
                            <span class="text-lg font-black text-white font-poppins tracking-tighter">{{
                                calculateOperationCost(op).toLocaleString() }} <span
                                    class="text-xs font-normal opacity-50">$</span></span>
                        </div>
                    </div>

                    <!-- Add Step Placeholder -->
                    <div
                        class="flex-shrink-0 w-96 flex flex-col items-center justify-center border-4 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl group hover:border-amani-accent transition-all cursor-pointer p-10 shadow-inner">
                        <button @click="addOperation"
                            class="w-20 h-20 rounded-2xl bg-slate-50 dark:bg-slate-900 text-slate-300 hover:bg-amani-accent hover:text-white transition-all duration-500 flex items-center justify-center shadow-xl group-hover:scale-110">
                            <Plus class="w-10 h-10" />
                        </button>
                        <p
                            class="text-[11px] font-black uppercase tracking-[0.4em] text-slate-300 mt-8 font-poppins group-hover:text-amani-accent transition-colors">
                            Ajouter Étape</p>
                    </div>
                </div>
            </div>
        </div>

        <div v-else
            class="py-40 text-center bg-white/30 dark:bg-slate-900/30 backdrop-blur-sm rounded-3xl border-4 border-dashed border-slate-100 dark:border-slate-800">
            <Workflow class="w-24 h-24 mx-auto text-slate-200 mb-8" />
            <p class="text-sm font-black uppercase tracking-[0.5em] text-slate-300 font-poppins">Sélectionner un produit
                pour configurer sa structure</p>
        </div>

        <!-- Operation Modal -->
        <Modal v-if="showOperationModal" @close="closeOperationModal">
            <template #body>
                <div
                    class="relative w-full max-w-6xl bg-white dark:bg-slate-900 rounded-3xl shadow-4xl overflow-hidden flex flex-col h-[90vh] animate-in zoom-in-95 duration-500 font-inter">
                    <header class="p-8 bg-slate-950 text-white flex justify-between items-center shrink-0">
                        <div class="flex items-center gap-6">
                            <div
                                class="w-14 h-14 bg-amani-accent rounded-2xl flex items-center justify-center shadow-3xl shadow-amani-accent/20">
                                <Settings2 class="w-8 h-8" />
                            </div>
                            <div>
                                <h3 class="text-2xl font-black uppercase tracking-tighter font-poppins leading-none">
                                    Configuration <span class="text-amani-accent">Étape #{{ currentOperationIndex + 1
                                        }}</span></h3>
                                <p
                                    class="text-[10px] text-white/40 font-black uppercase tracking-widest mt-2 font-poppins">
                                    {{ editingOperation.description || 'Détails de l\'opération' }}</p>
                            </div>
                        </div>
                        <button @click="closeOperationModal" class="p-4 hover:bg-white/10 rounded-2xl transition-all">
                            <X class="w-8 h-8" />
                        </button>
                    </header>

                    <div class="flex-1 overflow-y-auto p-10 custom-scrollbar">
                        <div class="flex gap-8 border-b border-slate-100 dark:border-slate-800 mb-12">
                            <button v-for="tab in [
                                { id: 'general', label: 'Général & Temps', icon: Info },
                                { id: 'inputs', label: 'Consommations (Inputs)', icon: Database },
                                { id: 'charges', label: 'Charges & Sous-traitance', icon: Coins },
                                { id: 'output', label: 'Résultats (Outputs)', icon: Box }
                            ]" :key="tab.id" @click="activeTab = tab.id" :class="[
                                'pb-4 flex items-center gap-3 text-[11px] font-black uppercase tracking-widest transition-all relative font-poppins',
                                activeTab === tab.id ? 'text-amani-primary' : 'text-slate-400 hover:text-slate-600'
                            ]">
                                <component :is="tab.icon" class="w-4 h-4" />
                                {{ tab.label }}
                                <div v-if="activeTab === tab.id"
                                    class="absolute bottom-0 left-0 w-full h-1 bg-amani-primary rounded-full animate-in slide-in-from-left duration-300">
                                </div>
                            </button>
                        </div>

                        <div class="min-h-[400px]">
                            <!-- General Tab -->
                            <div v-if="activeTab === 'general'"
                                class="grid grid-cols-1 md:grid-cols-2 gap-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div class="space-y-4">
                                    <label
                                        class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Centre
                                        de Travail / Machine</label>
                                    <div class="relative group">
                                        <Factory
                                            class="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-amani-primary opacity-50 group-focus-within:opacity-100 transition-opacity" />
                                        <input type="text" v-model="editingOperation.work_center"
                                            placeholder="Ex: Ligne d'Assemblage A"
                                            class="w-full pl-14 pr-6 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-xs font-black uppercase tracking-widest outline-none transition-all shadow-inner dark:text-white" />
                                    </div>
                                </div>
                                <div class="space-y-4">
                                    <label
                                        class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Libellé
                                        Opération</label>
                                    <input type="text" v-model="editingOperation.description"
                                        placeholder="Ex: Soudure des châssis"
                                        class="w-full px-6 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-xs font-black uppercase tracking-widest outline-none transition-all shadow-inner dark:text-white" />
                                </div>
                                <div class="space-y-4">
                                    <label
                                        class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4">Temps
                                        Standard (Minutes)</label>
                                    <div class="relative group">
                                        <Hourglass
                                            class="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-amani-accent opacity-50 group-focus-within:opacity-100 transition-opacity" />
                                        <input type="number" v-model.number="editingOperation.std_time" min="0"
                                            class="w-full pl-14 pr-6 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-accent rounded-2xl text-lg font-black font-poppins outline-none transition-all shadow-inner text-amani-accent" />
                                    </div>
                                </div>
                            </div>

                            <!-- Inputs Tab -->
                            <div v-if="activeTab === 'inputs'"
                                class="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div v-for="(comp, index) in editingOperation.components_consumed" :key="index"
                                    class="flex flex-col md:flex-row gap-6 p-8 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-inner group/item relative">
                                    <div class="flex-1 space-y-2">
                                        <label
                                            class="text-[9px] font-black uppercase text-slate-400 tracking-widest font-poppins">Réf.
                                            Composant</label>
                                        <input type="text" v-model="comp.ref"
                                            class="w-full bg-white dark:bg-slate-900 border-none rounded-xl px-4 py-3 text-sm font-black uppercase tracking-tighter outline-none focus:ring-2 focus:ring-amani-primary transition-all shadow-sm" />
                                    </div>
                                    <div class="w-32 space-y-2 text-center">
                                        <label
                                            class="text-[9px] font-black uppercase text-slate-400 tracking-widest font-poppins">Quantité</label>
                                        <input type="number" v-model.number="comp.quantity"
                                            class="w-full bg-white dark:bg-slate-900 border-none rounded-xl px-4 py-3 text-center text-sm font-black font-poppins outline-none focus:ring-2 focus:ring-amani-primary transition-all shadow-sm" />
                                    </div>
                                    <div class="w-48 space-y-2 text-right">
                                        <label
                                            class="text-[9px] font-black uppercase text-slate-400 tracking-widest font-poppins">P.U.
                                            ($)</label>
                                        <input type="number" v-model.number="comp.unit_cost"
                                            class="w-full bg-amani-primary/5 border-2 border-amani-primary/10 rounded-xl px-4 py-3 text-right text-sm font-black font-poppins outline-none focus:border-amani-primary transition-all text-amani-primary shadow-inner" />
                                    </div>
                                    <button @click="removeInput(index)"
                                        class="md:mt-8 p-3 text-rose-500 hover:bg-rose-500 hover:text-white rounded-xl transition-all active:scale-90 h-fit">
                                        <Trash2 class="w-5 h-5" />
                                    </button>
                                </div>
                                <button @click="addInput"
                                    class="w-full py-8 border-4 border-dashed border-slate-100 dark:border-slate-800 rounded-3xl text-[11px] font-black uppercase tracking-[0.4em] text-slate-300 hover:border-amani-primary hover:text-amani-primary hover:bg-amani-primary/5 transition-all flex flex-col items-center gap-4">
                                    <PlusCircle class="w-8 h-8" /> Ajouter un Composant à consommer
                                </button>
                            </div>

                            <!-- Charges Tab -->
                            <div v-if="activeTab === 'charges'"
                                class="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div v-for="(charge, index) in editingOperation.charges" :key="index"
                                    class="p-8 bg-amani-accent/[0.03] dark:bg-amani-accent/[0.05] rounded-2xl border border-amani-accent/10 shadow-inner group/charge">
                                    <div class="flex justify-between items-center mb-6">
                                        <input v-model="charge.label" placeholder="Libellé de la charge..."
                                            class="flex-1 bg-transparent border-none p-0 text-xl font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins outline-none focus:ring-0" />
                                        <button @click="removeCharge(index)"
                                            class="p-3 text-rose-500 hover:bg-rose-500 hover:text-white rounded-xl transition-all active:scale-90 h-fit">
                                            <Trash2 class="w-5 h-5" />
                                        </button>
                                    </div>
                                    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                                        <div class="space-y-2">
                                            <label
                                                class="text-[9px] font-black uppercase text-amani-accent/50 tracking-widest font-poppins">Type
                                                de Charge</label>
                                            <select v-model="charge.type"
                                                class="w-full bg-white dark:bg-slate-900 border-none rounded-xl px-4 py-3 text-xs font-black uppercase tracking-widest outline-none shadow-sm appearance-none">
                                                <option value="DIRECT">DIRECT</option>
                                                <option value="INDIRECT">INDIRECT</option>
                                                <option value="SOUS">SOUS-TRAITANCE</option>
                                            </select>
                                        </div>
                                        <div class="space-y-2">
                                            <label
                                                class="text-[9px] font-black uppercase text-amani-accent/50 tracking-widest font-poppins">Mode
                                                d'Application</label>
                                            <select v-model="charge.mode"
                                                class="w-full bg-white dark:bg-slate-900 border-none rounded-xl px-4 py-3 text-xs font-black uppercase tracking-widest outline-none shadow-sm appearance-none">
                                                <option value="FORFAIT">FORFAIT</option>
                                                <option value="UNITAIRE">PAR UNITÉ</option>
                                            </select>
                                        </div>
                                        <div class="space-y-2">
                                            <label
                                                class="text-[9px] font-black uppercase text-amani-accent/50 tracking-widest font-poppins">Montant
                                                ($)</label>
                                            <input type="number" v-model.number="charge.montant"
                                                class="w-full bg-white dark:bg-slate-900 border-none rounded-xl px-4 py-3 text-right text-sm font-black font-poppins outline-none shadow-sm text-amani-accent" />
                                        </div>
                                    </div>
                                </div>
                                <button @click="addCharge"
                                    class="w-full py-8 border-4 border-dashed border-slate-100 dark:border-slate-800 rounded-3xl text-[11px] font-black uppercase tracking-[0.4em] text-slate-300 hover:border-amani-accent hover:text-amani-accent hover:bg-amani-accent/5 transition-all flex flex-col items-center gap-4">
                                    <Coins class="w-8 h-8" /> Définir une nouvelle Charge
                                </button>
                            </div>

                            <!-- Output Tab -->
                            <div v-if="activeTab === 'output'"
                                class="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div v-for="(out, index) in editingOperation.outputs" :key="index"
                                    class="p-8 rounded-2xl border-l-8 shadow-inner grid grid-cols-1 md:grid-cols-4 gap-8 group/out transition-all"
                                    :class="out.type === 'WASTE' ? 'bg-rose-500/5 dark:bg-rose-500/10 border-rose-500' : 'bg-emerald-500/5 dark:bg-emerald-500/10 border-emerald-500'">

                                    <div class="space-y-2">
                                        <label class="text-[9px] font-black uppercase tracking-widest font-poppins"
                                            :class="out.type === 'WASTE' ? 'text-rose-500/50' : 'text-emerald-500/50'">Référence
                                            Sortie</label>
                                        <input type="text" v-model="out.ref"
                                            class="w-full bg-white dark:bg-slate-900 border-none rounded-xl px-4 py-3 text-sm font-black uppercase tracking-widest outline-none shadow-sm" />
                                    </div>
                                    <div class="space-y-2">
                                        <label class="text-[9px] font-black uppercase tracking-widest font-poppins"
                                            :class="out.type === 'WASTE' ? 'text-rose-500/50' : 'text-emerald-500/50'">Nature
                                            du Flux</label>
                                        <select v-model="out.type"
                                            class="w-full bg-white dark:bg-slate-900 border-none rounded-xl px-4 py-3 text-xs font-black uppercase tracking-widest outline-none shadow-sm appearance-none">
                                            <option value="SEMI_FINISHED">SEMI-FINI / WIP</option>
                                            <option value="WASTE">DÉCHET / REBUT</option>
                                            <option value="CO_PRODUCT">CO-PRODUIT</option>
                                        </select>
                                    </div>
                                    <div class="space-y-2">
                                        <label class="text-[9px] font-black uppercase tracking-widest font-poppins"
                                            :class="out.type === 'WASTE' ? 'text-rose-500/50' : 'text-emerald-500/50'">Qté
                                            Émise</label>
                                        <input type="number" v-model.number="out.quantity"
                                            class="w-full bg-white dark:bg-slate-900 border-none rounded-xl px-4 py-3 text-center text-sm font-black font-poppins outline-none shadow-sm" />
                                    </div>
                                    <div class="flex items-end justify-between">
                                        <div class="flex-1 space-y-2">
                                            <label class="text-[9px] font-black uppercase tracking-widest font-poppins"
                                                :class="out.type === 'WASTE' ? 'text-rose-500/50' : 'text-emerald-500/50'">Unité</label>
                                            <input v-model="out.unit"
                                                class="w-full bg-white dark:bg-slate-900 border-none rounded-xl px-4 py-3 text-center text-xs font-black uppercase outline-none shadow-sm" />
                                        </div>
                                        <button @click="removeOutput(index)"
                                            class="ml-4 p-3 text-rose-500 hover:bg-rose-500 hover:text-white rounded-xl transition-all active:scale-90 h-fit">
                                            <Trash2 class="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                                <button @click="addOutput"
                                    class="w-full py-8 border-4 border-dashed border-slate-100 dark:border-slate-800 rounded-3xl text-[11px] font-black uppercase tracking-[0.4em] text-slate-300 hover:border-emerald-500 hover:text-emerald-500 hover:bg-emerald-500/5 transition-all flex flex-col items-center gap-4">
                                    <Box class="w-8 h-8" /> Enregistrer une Sortie de Flux
                                </button>
                            </div>
                        </div>
                    </div>

                    <footer
                        class="p-8 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center shrink-0">
                        <div>
                            <p
                                class="text-[9px] font-black uppercase text-slate-400 tracking-widest mb-1 font-poppins text-center">
                                Coût Total Estimé (Par Lot)</p>
                            <div class="flex items-end gap-3">
                                <span class="text-4xl font-black font-poppins text-amani-primary tracking-tighter">{{
                                    calculateOperationCost(editingOperation).toLocaleString() }}</span>
                                <span class="text-xl font-black text-amani-primary mb-1">$</span>
                            </div>
                        </div>
                        <button @click="closeOperationModal"
                            class="px-12 py-5 bg-amani-primary text-white rounded-2xl text-xs font-black uppercase tracking-widest shadow-3xl shadow-amani-primary/40 hover:scale-105 active:scale-95 transition-all font-poppins">
                            Certifier & Appliquer les Modifications
                        </button>
                    </footer>
                </div>
            </template>
        </Modal>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import {
    Save, Settings2, Trash2, Plus, ArrowUp, X, Box, Workflow, Factory,
    Database, Coins, PlusCircle, Info, Hourglass
} from 'lucide-vue-next';
import Modal from '@/components/profile/Modal.vue';

const mockProducts = ref([
    { ref: 'P-FIN-Z', name: 'Produit Fini Z Deluxe', unit: 'Pièce' },
    { ref: 'P-FIN-A', name: 'Produit Fini A Standard', unit: 'Pièce' },
    { ref: 'P-SEM-1', name: 'Semi-fini Boîtier Acier', unit: 'Pièce' },
]);

const selectedProductRef = ref('');
const bomDatabase = ref({
    'P-FIN-Z': {
        product_ref: 'P-FIN-Z',
        operations: [
            {
                id: 1, work_center: 'Centre Découpe', description: 'Préparation des matériaux', std_time: 20,
                outputs: [
                    { ref: 'WIP-1-Z', quantity: 1, unit: 'Pièce', type: 'SEMI_FINISHED' },
                    { ref: 'REBUT-ACIER', quantity: 0.1, unit: 'Kg', type: 'WASTE' }
                ],
                components_consumed: [{ ref: 'MAT-001', quantity: 1.5, unit: 'Kg', unit_cost: 15 }],
                charges: [
                    { label: "Main d'oeuvre", montant: 5, type: 'DIRECT', mode: 'UNITAIRE' }
                ]
            },
            {
                id: 2, work_center: 'Centre Soudure', description: 'Assemblage du châssis', std_time: 45,
                outputs: [{ ref: 'WIP-2-Z', quantity: 1, unit: 'Pièce', type: 'SEMI_FINISHED' }],
                components_consumed: [{ ref: 'COMP-62', quantity: 12, unit: 'Pce', unit_cost: 0.5 }],
                charges: [
                    { label: 'Consommables Soudure', montant: 2, type: 'DIRECT', mode: 'FORFAIT' },
                    { label: 'Soudure Spéciale', montant: 10, type: 'SOUS', mode: 'UNITAIRE', provider: 'Atelier Externe' }
                ]
            }
        ]
    }
});

const currentBOM = ref({ product_ref: '', operations: [] });
const showOperationModal = ref(false);
const editingOperation = ref(null);
const currentOperationIndex = ref(null);
const activeTab = ref('general');
const draggingIndex = ref(null);

const selectedProduct = computed(() => mockProducts.value.find(p => p.ref === selectedProductRef.value) || {});

function calculateOperationCost(op) {
    if (!op) return 0;
    const componentsCost = op.components_consumed.reduce((acc, comp) => acc + (comp.quantity * (comp.unit_cost || 0)), 0);
    const chargesCost = op.charges.reduce((acc, charge) => {
        const mainQty = op.outputs?.length > 0 ? op.outputs[0].quantity : 1;
        return acc + (charge.mode === 'UNITAIRE' ? charge.montant * mainQty : (charge.montant || 0));
    }, 0);
    return componentsCost + chargesCost;
}

const totalBOMCost = computed(() => currentBOM.value.operations.reduce((acc, op) => acc + calculateOperationCost(op), 0));

function selectProduct(ref) {
    selectedProductRef.value = ref;
    const existingBOM = bomDatabase.value[ref];
    currentBOM.value = existingBOM ? JSON.parse(JSON.stringify(existingBOM)) : { product_ref: ref, operations: [] };
}

function saveBOM() {
    if (!selectedProductRef.value) return;
    currentBOM.value.operations.forEach(op => { if (!op.id) op.id = Date.now() + Math.random(); });
    bomDatabase.value[selectedProductRef.value] = JSON.parse(JSON.stringify(currentBOM.value));
    alert(`Fiche technique certifiée pour ${selectedProductRef.value}.`);
}

function addOperation() {
    currentBOM.value.operations.push({ id: Date.now() + Math.random(), work_center: '', description: `Étape ${currentBOM.value.operations.length + 1}`, std_time: 5, outputs: [], components_consumed: [], charges: [] });
}

function removeOperation(index) { currentBOM.value.operations.splice(index, 1); }

function openOperationModal(operation, index) {
    editingOperation.value = JSON.parse(JSON.stringify(operation));
    currentOperationIndex.value = index;
    activeTab.value = 'general';
    showOperationModal.value = true;
}

function closeOperationModal() {
    if (currentOperationIndex.value !== null) currentBOM.value.operations[currentOperationIndex.value] = editingOperation.value;
    showOperationModal.value = false;
}

function addInput() { editingOperation.value.components_consumed.push({ ref: '', quantity: 1, unit: 'Pce', unit_cost: 0 }); }
function removeInput(index) { editingOperation.value.components_consumed.splice(index, 1); }
function addCharge() { editingOperation.value.charges.push({ label: '', montant: 0, type: 'DIRECT', mode: 'FORFAIT', provider: '' }); }
function removeCharge(index) { editingOperation.value.charges.splice(index, 1); }
function addOutput() { editingOperation.value.outputs.push({ ref: '', quantity: 1, unit: 'Pièce', type: 'SEMI_FINISHED' }); }
function removeOutput(index) { editingOperation.value.outputs.splice(index, 1); }

function startDrag(index) { draggingIndex.value = index; }
function dragOver(index) {
    if (index === draggingIndex.value) return;
    const draggedItem = currentBOM.value.operations.splice(draggingIndex.value, 1)[0];
    currentBOM.value.operations.splice(index, 0, draggedItem);
    draggingIndex.value = index;
}
function drop(index) { }
function dragEnd() { draggingIndex.value = null; }
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
    height: 10px;
    width: 6px;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
    background: rgba(63, 94, 181, 0.1);
    border-radius: 10px;
}

.shadow-3xl {
    shadow: 0 35px 60px -15px rgba(0, 0, 0, 0.3);
}

.shadow-4xl {
    shadow: 0 50px 100px -20px rgba(0, 0, 0, 0.4);
}
</style>
