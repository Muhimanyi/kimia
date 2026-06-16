<template>
    <div class="p-4 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">

        <!-- Header -->
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
            <div v-if="!selectedProductRef">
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
            <div v-else class="flex items-center gap-4">
                <button @click="deselectProduct"
                    class="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-[9px] font-black uppercase tracking-widest text-slate-500 hover:text-amani-primary transition-all font-poppins flex items-center gap-1.5">
                    <ArrowLeft class="w-3.5 h-3.5" /> Produits
                </button>
                <div>
                    <h1 class="text-xl lg:text-2xl font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none">
                        {{ selectedProduct.name }}</h1>
                    <p class="text-[8px] text-slate-400 font-black uppercase tracking-widest mt-0.5 font-poppins">{{ selectedProductRef }} · {{ selectedProduct.unit }}</p>
                </div>
            </div>
            <div class="flex items-center gap-4">
                <button v-if="selectedProductRef" @click="saveBOM"
                    class="px-4 py-3 bg-emerald-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow shadow-emerald-500/20 hover:scale-105 transition-all active:scale-95 flex items-center gap-2 font-poppins">
                    <Save class="w-4 h-4" /> Certifier
                </button>
            </div>
        </div>

        <!-- Product Selector Table (hides when product selected) -->
        <div v-if="!selectedProductRef" class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-white dark:border-slate-800 shadow overflow-hidden">
            <div class="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-950/50">
                <div class="flex items-center gap-3">
                    <div class="w-8 h-8 bg-slate-900 text-white rounded-lg flex items-center justify-center shadow">
                        <Box class="w-4 h-4" />
                    </div>
                    <div>
                        <h3 class="text-sm font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins">Produits Stratégiques</h3>
                        <p class="text-[8px] text-slate-400 font-black uppercase tracking-widest mt-0.5 font-poppins">Sélectionnez un produit pour configurer sa nomenclature</p>
                    </div>
                </div>
                <button @click="addProduct"
                    class="px-4 py-2 bg-amani-primary text-white rounded-lg text-[8px] font-black uppercase tracking-widest hover:bg-amani-primary/90 transition-all font-poppins flex items-center gap-1.5">
                    <Plus class="w-3.5 h-3.5" /> Nouveau
                </button>
            </div>
            <div class="overflow-x-auto custom-scrollbar">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="text-slate-400 text-[8px] font-black uppercase tracking-widest bg-slate-50/20 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-800 font-poppins">
                            <th class="p-4">Référence</th>
                            <th class="p-4">Désignation</th>
                            <th class="p-4">Unité</th>
                            <th class="p-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
                        <tr v-for="product in mockProducts" :key="product.ref" @click="selectProduct(product.ref)"
                            class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all cursor-pointer"
                            :class="selectedProductRef === product.ref ? 'bg-amani-primary/5 dark:bg-amani-primary/10' : ''">
                            <td class="p-4">
                                <span class="text-xs font-black text-slate-900 dark:text-white font-poppins">{{ product.ref }}</span>
                            </td>
                            <td class="p-4">
                                <p class="text-xs font-black text-slate-800 dark:text-white font-poppins group-hover:text-amani-primary transition-colors">{{ product.name }}</p>
                            </td>
                            <td class="p-4">
                                <span class="text-[8px] font-black text-slate-400 uppercase tracking-widest font-poppins">{{ product.unit }}</span>
                            </td>
                            <td class="p-4 text-right">
                                <button @click.stop="selectProduct(product.ref)"
                                    :class="selectedProductRef === product.ref ? 'bg-amani-primary text-white' : 'bg-amani-primary/10 text-amani-primary hover:bg-amani-primary hover:text-white'"
                                    class="px-3 py-1.5 rounded-lg text-[8px] font-black uppercase tracking-widest transition-all border border-amani-primary/20 font-poppins">
                                    Configurer
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- Process Block (shows when product selected) -->
        <div v-if="selectedProductRef" class="space-y-6">
            <!-- Active Configuration Header -->
            <div
                class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-4 rounded-2xl border border-white dark:border-slate-800 shadow relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-4">
                <div class="flex items-center gap-4 relative z-10">
                    <div
                        class="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center shadow-inner border border-white dark:border-slate-700">
                        <Settings2 class="w-5 h-5 text-amani-primary" />
                    </div>
                    <div>
                        <p class="text-[8px] text-amani-primary font-black uppercase tracking-widest font-poppins">
                            Structure de Fabrication Active</p>
                        <h2 class="text-lg font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none">
                            {{ selectedProduct.name }}</h2>
                    </div>
                </div>
                <div class="flex gap-6 text-right relative z-10">
                    <div>
                        <p class="text-[8px] font-black text-slate-400 uppercase tracking-widest font-poppins">Coût Revient Est.</p>
                        <p class="text-xl font-black font-poppins text-emerald-500 tracking-tighter leading-none">{{
                            totalBOMCost.toLocaleString() }} <span class="text-xs">$</span></p>
                    </div>
                </div>
            </div>

            <!-- Routing Sequence -->
            <div
                class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-white dark:border-slate-800 shadow overflow-hidden relative">
                <div
                    class="p-4 border-b border-slate-50 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-950/50">
                    <div class="flex items-center gap-3">
                        <div class="w-8 h-8 bg-amani-accent text-white rounded-lg flex items-center justify-center shadow shadow-amani-accent/20">
                            <Workflow class="w-4 h-4" />
                        </div>
                        <h4 class="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 font-poppins">
                            Séquence Opérationnelle (Gamme)</h4>
                    </div>
                    <p class="text-[8px] font-black text-slate-400 uppercase tracking-widest font-poppins">Glissez-déposez</p>
                </div>

                <div class="flex overflow-x-auto p-4 space-x-4 custom-scrollbar">
                    <div v-for="(op, index) in currentBOM.operations" :key="op.id" :draggable="true"
                        @dragstart="startDrag(index)" @dragover.prevent="dragOver(index)" @drop="drop(index)"
                        @dragend="dragEnd" @click="openOperationModal(op, index)"
                        class="flex-shrink-0 w-72 p-4 bg-white dark:bg-slate-800 rounded-2xl shadow border-t-4 cursor-pointer transition-all duration-300 group hover:-translate-y-1 relative"
                        :class="[
                            index !== draggingIndex ? 'border-amani-primary hover:shadow-amani-primary/20' : 'opacity-30 border-dashed border-2',
                            'dark:border-slate-700'
                        ]">

                        <div class="flex justify-between items-center mb-4">
                            <div class="px-3 py-0.5 bg-amani-primary/10 text-amani-primary rounded-lg text-[8px] font-black uppercase tracking-widest font-poppins">
                                Étape {{ (index + 1).toString().padStart(2, '0') }}
                            </div>
                            <button @click.stop="removeOperation(index)"
                                class="w-6 h-6 rounded-lg hover:bg-rose-500 hover:text-white text-slate-300 transition-all flex items-center justify-center">
                                <Trash2 class="w-3 h-3" />
                            </button>
                        </div>

                        <h3 class="text-sm font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-tight mb-3 group-hover:text-amani-primary transition-colors">
                            {{ op.description || 'Opération Non Nommée' }}</h3>

                        <div class="flex items-center gap-2 mb-4">
                            <div class="w-6 h-6 bg-slate-100 dark:bg-slate-900 rounded-lg flex items-center justify-center">
                                <Factory class="w-3 h-3 text-slate-400" />
                            </div>
                            <p class="text-[8px] text-slate-400 font-black uppercase tracking-widest font-poppins">{{
                                op.work_center || 'Centre Non Défini' }}</p>
                        </div>

                        <div class="grid grid-cols-2 gap-2 mb-4">
                            <div class="p-2 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800">
                                <p class="text-[7px] font-black text-slate-300 uppercase tracking-widest font-poppins">
                                    Matières</p>
                                <span class="text-[10px] font-black font-poppins text-slate-700 dark:text-slate-300">{{
                                    op.components_consumed.length }} Réf.</span>
                            </div>
                            <div class="p-2 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800">
                                <p class="text-[7px] font-black text-slate-300 uppercase tracking-widest font-poppins">
                                    Charges</p>
                                <span class="text-[10px] font-black font-poppins text-slate-700 dark:text-slate-300">{{
                                    op.charges.length }} Frais</span>
                            </div>
                        </div>

                        <div class="space-y-2 mb-4">
                            <p class="text-[8px] text-slate-300 font-black uppercase tracking-widest font-poppins">
                                Sorties Flux :</p>
                            <div class="flex flex-wrap gap-1.5">
                                <span v-for="output in op.outputs" :key="output.ref"
                                    :class="output.type === 'WASTE' ? 'bg-rose-500/10 text-rose-500 border-rose-500/20' : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'"
                                    class="text-[8px] px-2 py-0.5 rounded-lg font-black uppercase border font-poppins">
                                    {{ output.ref }} ({{ output.quantity }})
                                </span>
                            </div>
                            <button @click.stop="addOutputToOperation(index)"
                                class="w-full py-1.5 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-lg text-[7px] font-black uppercase tracking-widest text-slate-300 hover:border-emerald-500 hover:text-emerald-500 transition-all font-poppins">
                                + Ajouter sortie
                            </button>
                        </div>

                        <div class="bg-amani-primary p-3 rounded-xl flex justify-between items-center shadow shadow-amani-primary/20">
                            <span class="text-[8px] font-black text-white/50 uppercase tracking-widest font-poppins">Coût Est.</span>
                            <span class="text-sm font-black text-white font-poppins tracking-tighter">{{
                                calculateOperationCost(op).toLocaleString() }} <span class="text-[10px] opacity-50">$</span></span>
                        </div>
                    </div>

                    <!-- Add Step Placeholder -->
                    <div
                        class="flex-shrink-0 w-72 flex flex-col items-center justify-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl group hover:border-amani-accent transition-all cursor-pointer p-4 shadow-inner">
                        <button @click="addOperation"
                            class="w-12 h-12 rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-300 hover:bg-amani-accent hover:text-white transition-all duration-500 flex items-center justify-center shadow group-hover:scale-110">
                            <Plus class="w-6 h-6" />
                        </button>
                        <p class="text-[9px] font-black uppercase tracking-[0.3em] text-slate-300 mt-4 font-poppins group-hover:text-amani-accent transition-colors">
                            Ajouter Étape</p>
                    </div>
                </div>
            </div>

        </div>

        <!-- Operation Modal -->
        <Modal v-if="showOperationModal" @close="closeOperationModal">
            <template #body>
                <div
                    class="relative w-full max-w-6xl bg-white dark:bg-slate-900 rounded-2xl shadow overflow-hidden flex flex-col h-[90vh] animate-in zoom-in-95 duration-500 font-inter">
                    <header class="p-4 bg-slate-950 text-white flex justify-between items-center shrink-0">
                        <div class="flex items-center gap-4">
                            <div class="w-10 h-10 bg-amani-accent rounded-xl flex items-center justify-center shadow shadow-amani-accent/20">
                                <Settings2 class="w-5 h-5" />
                            </div>
                            <div>
                                <h3 class="text-lg font-black uppercase tracking-tighter font-poppins leading-none">
                                    Configuration <span class="text-amani-accent">Étape #{{ currentOperationIndex + 1
                                        }}</span></h3>
                                <p class="text-[8px] text-white/40 font-black uppercase tracking-widest font-poppins">
                                    {{ editingOperation.description || 'Détails de l\'opération' }}</p>
                            </div>
                        </div>
                        <button @click="closeOperationModal" class="p-2 hover:bg-white/10 rounded-xl transition-all">
                            <X class="w-5 h-5" />
                        </button>
                    </header>

                    <div class="flex-1 overflow-y-auto p-4 custom-scrollbar">
                        <div class="flex gap-4 border-b border-slate-100 dark:border-slate-800 mb-6">
                            <button v-for="tab in [
                                { id: 'general', label: 'Général', icon: Info },
                                { id: 'inputs', label: 'Inputs', icon: Database },
                                { id: 'charges', label: 'Charges', icon: Coins },
                                { id: 'output', label: 'Outputs', icon: Box }
                            ]" :key="tab.id" @click="activeTab = tab.id" :class="[
                                'pb-3 flex items-center gap-2 text-[9px] font-black uppercase tracking-widest transition-all relative font-poppins',
                                activeTab === tab.id ? 'text-amani-primary' : 'text-slate-400 hover:text-slate-600'
                            ]">
                                <component :is="tab.icon" class="w-3.5 h-3.5" />
                                {{ tab.label }}
                                <div v-if="activeTab === tab.id"
                                    class="absolute bottom-0 left-0 w-full h-0.5 bg-amani-primary rounded-full">
                                </div>
                            </button>
                        </div>

                        <div class="min-h-[300px]">
                            <!-- General Tab -->
                            <div v-if="activeTab === 'general'"
                                class="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div class="space-y-2">
                                    <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest font-poppins">Centre de Travail</label>
                                    <input type="text" v-model="editingOperation.work_center"
                                        placeholder="Ex: Ligne d'Assemblage A"
                                        class="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-transparent focus:border-amani-primary rounded-xl text-[10px] font-black uppercase tracking-widest outline-none transition-all shadow-inner dark:text-white" />
                                </div>
                                <div class="space-y-2">
                                    <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest font-poppins">Libellé Opération</label>
                                    <input type="text" v-model="editingOperation.description"
                                        placeholder="Ex: Soudure des châssis"
                                        class="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-transparent focus:border-amani-primary rounded-xl text-[10px] font-black uppercase tracking-widest outline-none transition-all shadow-inner dark:text-white" />
                                </div>
                                <div class="space-y-2">
                                    <label class="text-[8px] font-black uppercase text-slate-400 tracking-widest font-poppins">Temps Standard (Min)</label>
                                    <input type="number" v-model.number="editingOperation.std_time" min="0"
                                        class="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-transparent focus:border-amani-accent rounded-xl text-sm font-black font-poppins outline-none transition-all shadow-inner text-amani-accent" />
                                </div>
                            </div>

                            <!-- Inputs Tab -->
                            <div v-if="activeTab === 'inputs'" class="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div v-for="(comp, index) in editingOperation.components_consumed" :key="index"
                                    class="flex flex-col md:flex-row gap-3 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800 shadow-inner group/item relative">
                                    <div class="flex-1 space-y-1">
                                        <label class="text-[7px] font-black uppercase text-slate-400 tracking-widest font-poppins">Réf. Composant</label>
                                        <input type="text" v-model="comp.ref"
                                            class="w-full bg-white dark:bg-slate-900 border-none rounded-lg px-3 py-2 text-xs font-black uppercase tracking-tighter outline-none focus:ring-2 focus:ring-amani-primary transition-all shadow-sm" />
                                    </div>
                                    <div class="w-24 space-y-1">
                                        <label class="text-[7px] font-black uppercase text-slate-400 tracking-widest font-poppins">Quantité</label>
                                        <input type="number" v-model.number="comp.quantity"
                                            class="w-full bg-white dark:bg-slate-900 border-none rounded-lg px-3 py-2 text-center text-xs font-black font-poppins outline-none focus:ring-2 focus:ring-amani-primary transition-all shadow-sm" />
                                    </div>
                                    <div class="w-32 space-y-1">
                                        <label class="text-[7px] font-black uppercase text-slate-400 tracking-widest font-poppins">P.U. ($)</label>
                                        <input type="number" v-model.number="comp.unit_cost"
                                            class="w-full bg-amani-primary/5 border border-amani-primary/10 rounded-lg px-3 py-2 text-right text-xs font-black font-poppins outline-none focus:border-amani-primary transition-all text-amani-primary shadow-inner" />
                                    </div>
                                    <button @click="removeInput(index)"
                                        class="md:mt-5 p-2 text-rose-500 hover:bg-rose-500 hover:text-white rounded-lg transition-all active:scale-90 h-fit">
                                        <Trash2 class="w-4 h-4" />
                                    </button>
                                </div>
                                <button @click="addInput"
                                    class="w-full py-4 border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-xl text-[9px] font-black uppercase tracking-[0.3em] text-slate-300 hover:border-amani-primary hover:text-amani-primary hover:bg-amani-primary/5 transition-all flex items-center justify-center gap-2">
                                    <PlusCircle class="w-5 h-5" /> Ajouter Composant
                                </button>
                            </div>

                            <!-- Charges Tab -->
                            <div v-if="activeTab === 'charges'" class="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div v-for="(charge, index) in editingOperation.charges" :key="index"
                                    class="p-4 bg-amani-accent/[0.03] dark:bg-amani-accent/[0.05] rounded-xl border border-amani-accent/10 shadow-inner group/charge">
                                    <div class="flex justify-between items-center mb-4">
                                        <input v-model="charge.label" placeholder="Libellé..."
                                            class="flex-1 bg-transparent border-none p-0 text-sm font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins outline-none focus:ring-0" />
                                        <button @click="removeCharge(index)"
                                            class="p-2 text-rose-500 hover:bg-rose-500 hover:text-white rounded-lg transition-all active:scale-90 h-fit">
                                            <Trash2 class="w-4 h-4" />
                                        </button>
                                    </div>
                                    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <div class="space-y-1">
                                            <label class="text-[7px] font-black uppercase text-amani-accent/50 tracking-widest font-poppins">Type</label>
                                            <select v-model="charge.type"
                                                class="w-full bg-white dark:bg-slate-900 border-none rounded-lg px-3 py-2 text-[9px] font-black uppercase tracking-widest outline-none shadow-sm appearance-none">
                                                <option value="DIRECT">DIRECT</option>
                                                <option value="INDIRECT">INDIRECT</option>
                                                <option value="SOUS">SOUS-TRAITANCE</option>
                                            </select>
                                        </div>
                                        <div class="space-y-1">
                                            <label class="text-[7px] font-black uppercase text-amani-accent/50 tracking-widest font-poppins">Mode</label>
                                            <select v-model="charge.mode"
                                                class="w-full bg-white dark:bg-slate-900 border-none rounded-lg px-3 py-2 text-[9px] font-black uppercase tracking-widest outline-none shadow-sm appearance-none">
                                                <option value="FORFAIT">FORFAIT</option>
                                                <option value="UNITAIRE">PAR UNITÉ</option>
                                            </select>
                                        </div>
                                        <div class="space-y-1">
                                            <label class="text-[7px] font-black uppercase text-amani-accent/50 tracking-widest font-poppins">Montant ($)</label>
                                            <input type="number" v-model.number="charge.montant"
                                                class="w-full bg-white dark:bg-slate-900 border-none rounded-lg px-3 py-2 text-right text-xs font-black font-poppins outline-none shadow-sm text-amani-accent" />
                                        </div>
                                    </div>
                                </div>
                                <button @click="addCharge"
                                    class="w-full py-4 border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-xl text-[9px] font-black uppercase tracking-[0.3em] text-slate-300 hover:border-amani-accent hover:text-amani-accent hover:bg-amani-accent/5 transition-all flex items-center justify-center gap-2">
                                    <Coins class="w-5 h-5" /> Nouvelle Charge
                                </button>
                            </div>

                            <!-- Output Tab -->
                            <div v-if="activeTab === 'output'" class="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div v-for="(out, index) in editingOperation.outputs" :key="index"
                                    class="p-4 rounded-xl border-l-4 shadow-inner grid grid-cols-1 md:grid-cols-4 gap-3 group/out transition-all"
                                    :class="out.type === 'WASTE' ? 'bg-rose-500/5 dark:bg-rose-500/10 border-rose-500' : 'bg-emerald-500/5 dark:bg-emerald-500/10 border-emerald-500'">
                                    <div class="space-y-1">
                                        <label class="text-[7px] font-black uppercase tracking-widest font-poppins"
                                            :class="out.type === 'WASTE' ? 'text-rose-500/50' : 'text-emerald-500/50'">Réf.</label>
                                        <input type="text" v-model="out.ref"
                                            class="w-full bg-white dark:bg-slate-900 border-none rounded-lg px-3 py-2 text-xs font-black uppercase tracking-widest outline-none shadow-sm" />
                                    </div>
                                    <div class="space-y-1">
                                        <label class="text-[7px] font-black uppercase tracking-widest font-poppins"
                                            :class="out.type === 'WASTE' ? 'text-rose-500/50' : 'text-emerald-500/50'">Nature</label>
                                        <select v-model="out.type"
                                            class="w-full bg-white dark:bg-slate-900 border-none rounded-lg px-3 py-2 text-[9px] font-black uppercase tracking-widest outline-none shadow-sm appearance-none">
                                            <option value="SEMI_FINISHED">SEMI-FINI</option>
                                            <option value="WASTE">DÉCHET</option>
                                            <option value="CO_PRODUCT">CO-PRODUIT</option>
                                        </select>
                                    </div>
                                    <div class="space-y-1">
                                        <label class="text-[7px] font-black uppercase tracking-widest font-poppins"
                                            :class="out.type === 'WASTE' ? 'text-rose-500/50' : 'text-emerald-500/50'">Qté</label>
                                        <input type="number" v-model.number="out.quantity"
                                            class="w-full bg-white dark:bg-slate-900 border-none rounded-lg px-3 py-2 text-center text-xs font-black font-poppins outline-none shadow-sm" />
                                    </div>
                                    <div class="flex items-end gap-2">
                                        <div class="flex-1 space-y-1">
                                            <label class="text-[7px] font-black uppercase tracking-widest font-poppins"
                                                :class="out.type === 'WASTE' ? 'text-rose-500/50' : 'text-emerald-500/50'">Unité</label>
                                            <input v-model="out.unit"
                                                class="w-full bg-white dark:bg-slate-900 border-none rounded-lg px-3 py-2 text-center text-[9px] font-black uppercase outline-none shadow-sm" />
                                        </div>
                                        <button @click="removeOutput(index)"
                                            class="p-2 text-rose-500 hover:bg-rose-500 hover:text-white rounded-lg transition-all active:scale-90 h-fit">
                                            <Trash2 class="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                                <button @click="addOutput"
                                    class="w-full py-4 border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-xl text-[9px] font-black uppercase tracking-[0.3em] text-slate-300 hover:border-emerald-500 hover:text-emerald-500 hover:bg-emerald-500/5 transition-all flex items-center justify-center gap-2">
                                    <Box class="w-5 h-5" /> Ajouter une Sortie
                                </button>
                            </div>
                        </div>
                    </div>

                    <footer
                        class="p-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center shrink-0">
                        <div>
                            <p class="text-[8px] font-black uppercase text-slate-400 tracking-widest font-poppins">Coût Total Estimé</p>
                            <span class="text-xl font-black font-poppins text-amani-primary tracking-tighter">{{
                                calculateOperationCost(editingOperation).toLocaleString() }} <span class="text-xs font-black text-amani-primary">$</span></span>
                        </div>
                        <button @click="closeOperationModal"
                            class="px-6 py-3 bg-amani-primary text-white rounded-xl text-[9px] font-black uppercase tracking-widest shadow shadow-amani-primary/40 hover:scale-105 active:scale-95 transition-all font-poppins">
                            Appliquer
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
    Save, Settings2, Trash2, Plus, ArrowLeft, X, Box, Workflow, Factory,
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

function deselectProduct() {
    selectedProductRef.value = '';
    currentBOM.value = { product_ref: '', operations: [] };
}

function addProduct() {
    const ref = 'P-NEW-' + (mockProducts.value.length + 1);
    mockProducts.value.push({ ref, name: 'Nouveau Produit', unit: 'Pièce' });
    bomDatabase.value[ref] = { product_ref: ref, operations: [] };
    selectProduct(ref);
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
function addOutputToOperation(opIndex) {
    if (!currentBOM.value.operations[opIndex]) return;
    currentBOM.value.operations[opIndex].outputs.push({ ref: 'OUT-' + Date.now(), quantity: 1, unit: 'Pièce', type: 'SEMI_FINISHED' });
}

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
