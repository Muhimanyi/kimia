<template>
    <div class="p-4 lg:p-8 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20 font-inter">

        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
                <h1 class="text-2xl lg:text-4xl font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none">
                    Gestion <span class="text-amani-primary">des Stocks</span>
                </h1>
                <p class="text-[9px] lg:text-[11px] text-slate-400 uppercase font-black tracking-[0.3em] mt-2 lg:mt-3 font-poppins">
                    Analyse granulaire & Traçabilité unitaire
                </p>
            </div>
            <div class="flex items-center gap-3">
                <div class="relative">
                    <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                    <input v-model="filters.ref" type="text" placeholder="Rechercher..."
                        class="w-56 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg pl-8 pr-3 py-2 text-[9px] font-black uppercase tracking-widest outline-none focus:border-amani-primary transition-all dark:text-white" />
                </div>
                <button class="px-6 py-3 bg-amani-primary text-white rounded-lg text-[9px] font-black uppercase tracking-[0.2em] hover:bg-amani-primary/90 transition-all flex items-center gap-2">
                    <Plus class="w-4 h-4" /> Nouveau
                </button>
            </div>
        </div>

        <div class="flex items-center gap-4">
            <label class="text-[9px] font-black uppercase tracking-widest text-slate-400 font-poppins">Vue :</label>
            <div class="flex gap-1.5 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700 p-1">
                <button v-for="v in views" :key="v.key"
                    @click="activeCategory = v.key"
                    :class="activeCategory === v.key ? 'bg-amani-primary text-white shadow-sm' : 'text-slate-400 hover:text-slate-700 dark:hover:text-white'"
                    class="px-4 py-2 rounded-md text-[9px] font-black uppercase tracking-widest transition-all font-poppins">
                    {{ v.label }}
                </button>
            </div>
        </div>

        <div v-if="activeCategory === 'physique'" class="flex flex-wrap items-center gap-3">
            <select v-model="filters.immobilier"
                class="px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-[9px] font-black uppercase tracking-widest outline-none focus:border-amani-primary dark:text-white">
                <option value="">Tous les immobiliers</option>
                <option v-for="loc in immobiliers" :key="loc" :value="loc" v-if="loc">{{ loc }}</option>
            </select>
            <select v-model="filters.type"
                class="px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-[9px] font-black uppercase tracking-widest outline-none focus:border-amani-primary dark:text-white">
                <option value="">Tous les types</option>
                <option v-for="cat in categories" :key="cat" :value="cat" v-if="cat">{{ stockCategoryLabels[cat as keyof typeof stockCategoryLabels] || cat }}</option>
            </select>
        </div>

        <div v-if="activeCategory === 'transit'" class="flex flex-wrap items-center gap-3">
            <select v-model="filters.docTransit"
                class="px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-[9px] font-black uppercase tracking-widest outline-none focus:border-amani-primary dark:text-white">
                <option value="">Tous les documents</option>
                <option value="bon_commande">Bon de Commande</option>
                <option value="bon_livraison">Bon de Livraison</option>
            </select>
        </div>

        <!-- Stock Physique -->
        <div v-if="activeCategory === 'physique'" class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-3xl border border-white dark:border-slate-800 shadow-3xl overflow-hidden">
            <div class="p-6 lg:p-8 border-b border-slate-100 dark:border-slate-800 flex items-center gap-4 bg-slate-50/50 dark:bg-slate-950/50">
                <div class="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center shadow-lg">
                    <Package class="w-5 h-5" />
                </div>
                <div>
                    <h2 class="text-base lg:text-xl font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins">Stock Physique</h2>
                    <p class="text-[9px] text-slate-400 font-black uppercase tracking-widest mt-0.5">{{ stockPhysique.length }} article(s)</p>
                </div>
            </div>
            <div class="overflow-x-auto custom-scrollbar">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="text-slate-400 text-[9px] font-black uppercase tracking-widest bg-slate-50/20 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-800 font-poppins">
                            <th class="p-5 lg:p-8">Référence & Désignation</th>
                            <th class="p-5 lg:p-8">Catégorie</th>
                            <th class="p-5 lg:p-8">Localisation</th>
                            <th class="p-5 lg:p-8 text-right">Solde</th>
                            <th class="p-5 lg:p-8 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
                        <tr v-for="item in stockPhysique" :key="item.ref" @click="openFiche(item)"
                            class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all cursor-pointer">
                            <td class="p-5 lg:p-8">
                                <p class="text-[11px] lg:text-sm font-black text-slate-900 dark:text-white font-poppins leading-none group-hover:text-amani-primary transition-colors">{{ item.name }}</p>
                                <p class="text-[9px] text-amani-primary/60 font-black uppercase tracking-widest mt-1.5">{{ item.ref }}</p>
                            </td>
                            <td class="p-5 lg:p-8">
                                <span :class="stockCategoryColors[item.category as keyof typeof stockCategoryColors] || 'bg-slate-100 text-slate-500'" class="px-3 lg:px-4 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest border">
                                    {{ stockCategoryLabels[item.category as keyof typeof stockCategoryLabels] || item.category }}
                                </span>
                            </td>
                            <td class="p-5 lg:p-8">
                                <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest font-poppins">{{ item.location }}</p>
                            </td>
                            <td class="p-5 lg:p-8 text-right">
                                <span class="text-sm lg:text-lg font-black font-poppins" :class="item.qty < 50 ? 'text-rose-500' : 'text-slate-900 dark:text-white'">{{ item.qty.toLocaleString() }}</span>
                                <span class="text-[9px] text-slate-400 font-black uppercase ml-1.5">{{ item.unit }}</span>
                            </td>
                            <td class="p-5 lg:p-8 text-right">
                                <button class="px-4 py-2 bg-amani-primary/10 text-amani-primary rounded-lg text-[9px] font-black uppercase tracking-widest hover:bg-amani-primary hover:text-white transition-all border border-amani-primary/20 font-poppins">
                                    Détails
                                </button>
                            </td>
                        </tr>
                        <tr v-if="stockPhysique.length === 0">
                            <td colspan="5" class="p-8 text-center text-[9px] text-slate-300 font-black uppercase tracking-widest font-poppins">Aucun article trouvé</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- Stock en Transit -->
        <div v-if="activeCategory === 'transit'" class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-3xl border border-white dark:border-slate-800 shadow-3xl overflow-hidden">
            <div class="p-6 lg:p-8 border-b border-slate-100 dark:border-slate-800 flex items-center gap-4 bg-slate-50/50 dark:bg-slate-950/50">
                <div class="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center shadow-lg">
                    <Package class="w-5 h-5" />
                </div>
                <div>
                    <h2 class="text-base lg:text-xl font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins">Stock en Transit</h2>
                    <p class="text-[9px] text-slate-400 font-black uppercase tracking-widest mt-0.5">{{ filteredTransit.length }} document(s)</p>
                </div>
            </div>
            <div class="overflow-x-auto custom-scrollbar">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="text-slate-400 text-[9px] font-black uppercase tracking-widest bg-slate-50/20 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-800 font-poppins">
                            <th class="p-5 lg:p-8">Réf. Document</th>
                            <th class="p-5 lg:p-8">Produit</th>
                            <th class="p-5 lg:p-8">Type</th>
                            <th class="p-5 lg:p-8">Départ</th>
                            <th class="p-5 lg:p-8">Arrivée</th>
                            <th class="p-5 lg:p-8 text-right">Qté</th>
                            <th class="p-5 lg:p-8 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
                        <tr v-for="item in filteredTransit" :key="item.ref" class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all">
                            <td class="p-5 lg:p-8">
                                <p class="text-[11px] lg:text-sm font-black text-slate-900 dark:text-white font-poppins">{{ item.docRef }}</p>
                                <p class="text-[9px] text-amani-primary/60 font-black uppercase tracking-widest mt-1">{{ item.docType === 'bon_commande' ? 'BC' : 'BL' }}</p>
                            </td>
                            <td class="p-5 lg:p-8">
                                <p class="text-[11px] lg:text-sm font-black text-slate-900 dark:text-white font-poppins leading-none">{{ item.name }}</p>
                                <p class="text-[9px] text-amani-primary/60 font-black uppercase tracking-widest mt-1.5">{{ item.ref }}</p>
                            </td>
                            <td class="p-5 lg:p-8">
                                <span :class="item.docType === 'bon_commande' ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' : 'bg-purple-500/10 text-purple-500 border-purple-500/20'" class="px-3 lg:px-4 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest border">
                                    {{ item.docType === 'bon_commande' ? 'Bon de Commande' : 'Bon de Livraison' }}
                                </span>
                            </td>
                            <td class="p-5 lg:p-8">
                                <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest font-poppins">{{ item.depart }}</p>
                            </td>
                            <td class="p-5 lg:p-8">
                                <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest font-poppins">{{ item.arrivee }}</p>
                            </td>
                            <td class="p-5 lg:p-8 text-right">
                                <span class="text-sm lg:text-lg font-black font-poppins text-slate-900 dark:text-white">{{ item.qty.toLocaleString() }}</span>
                            </td>
                            <td class="p-5 lg:p-8 text-right">
                                <button class="px-4 py-2 bg-amani-primary/10 text-amani-primary rounded-lg text-[9px] font-black uppercase tracking-widest hover:bg-amani-primary hover:text-white transition-all border border-amani-primary/20 font-poppins">
                                    Suivre
                                </button>
                            </td>
                        </tr>
                        <tr v-if="filteredTransit.length === 0">
                            <td colspan="7" class="p-8 text-center text-[9px] text-slate-300 font-black uppercase tracking-widest font-poppins">Aucun document en transit</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- Stock en Livraison -->
        <div v-if="activeCategory === 'livraison'" class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-3xl border border-white dark:border-slate-800 shadow-3xl overflow-hidden">
            <div class="p-6 lg:p-8 border-b border-slate-100 dark:border-slate-800 flex items-center gap-4 bg-slate-50/50 dark:bg-slate-950/50">
                <div class="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center shadow-lg">
                    <Package class="w-5 h-5" />
                </div>
                <div>
                    <h2 class="text-base lg:text-xl font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins">Stock en Livraison</h2>
                    <p class="text-[9px] text-slate-400 font-black uppercase tracking-widest mt-0.5">{{ stockLivraison.length }} livraison(s)</p>
                </div>
            </div>
            <div class="overflow-x-auto custom-scrollbar">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="text-slate-400 text-[9px] font-black uppercase tracking-widest bg-slate-50/20 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-800 font-poppins">
                            <th class="p-5 lg:p-8">Référence & Désignation</th>
                            <th class="p-5 lg:p-8">Client</th>
                            <th class="p-5 lg:p-8">Livré le</th>
                            <th class="p-5 lg:p-8 text-right">Quantité</th>
                            <th class="p-5 lg:p-8 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
                        <tr v-for="item in stockLivraison" :key="item.ref" class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all">
                            <td class="p-5 lg:p-8">
                                <p class="text-[11px] lg:text-sm font-black text-slate-900 dark:text-white font-poppins leading-none group-hover:text-amani-primary transition-colors">{{ item.name }}</p>
                                <p class="text-[9px] text-amani-primary/60 font-black uppercase tracking-widest mt-1.5">{{ item.ref }}</p>
                            </td>
                            <td class="p-5 lg:p-8">
                                <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest font-poppins">{{ item.client }}</p>
                            </td>
                            <td class="p-5 lg:p-8">
                                <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest font-poppins">{{ item.livreLe }}</p>
                            </td>
                            <td class="p-5 lg:p-8 text-right">
                                <span class="text-sm lg:text-lg font-black font-poppins text-slate-900 dark:text-white">{{ item.qty.toLocaleString() }}</span>
                            </td>
                            <td class="p-5 lg:p-8 text-right">
                                <button class="px-4 py-2 bg-amani-primary/10 text-amani-primary rounded-lg text-[9px] font-black uppercase tracking-widest hover:bg-amani-primary hover:text-white transition-all border border-amani-primary/20 font-poppins">
                                    Détails
                                </button>
                            </td>
                        </tr>
                        <tr v-if="stockLivraison.length === 0">
                            <td colspan="5" class="p-8 text-center text-[9px] text-slate-300 font-black uppercase tracking-widest font-poppins">Aucune livraison en cours</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- Stock en Production -->
        <div v-if="activeCategory === 'production'" class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-3xl border border-white dark:border-slate-800 shadow-3xl overflow-hidden">
            <div class="p-6 lg:p-8 border-b border-slate-100 dark:border-slate-800 flex items-center gap-4 bg-slate-50/50 dark:bg-slate-950/50">
                <div class="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center shadow-lg">
                    <Package class="w-5 h-5" />
                </div>
                <div>
                    <h2 class="text-base lg:text-xl font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins">Stock en Production</h2>
                    <p class="text-[9px] text-slate-400 font-black uppercase tracking-widest mt-0.5">{{ stockProduction.length }} lot(s)</p>
                </div>
            </div>
            <div class="overflow-x-auto custom-scrollbar">
                <table class="w-full text-left border-collapse">
                    <thead>
                        <tr class="text-slate-400 text-[9px] font-black uppercase tracking-widest bg-slate-50/20 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-800 font-poppins">
                            <th class="p-5 lg:p-8">Référence & Désignation</th>
                            <th class="p-5 lg:p-8">Statut</th>
                            <th class="p-5 lg:p-8">Date fin</th>
                            <th class="p-5 lg:p-8 text-right">Quantité</th>
                            <th class="p-5 lg:p-8 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
                        <tr v-for="item in stockProduction" :key="item.ref" class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all">
                            <td class="p-5 lg:p-8">
                                <p class="text-[11px] lg:text-sm font-black text-slate-900 dark:text-white font-poppins leading-none group-hover:text-amani-primary transition-colors">{{ item.name }}</p>
                                <p class="text-[9px] text-amani-primary/60 font-black uppercase tracking-widest mt-1.5">{{ item.ref }}</p>
                            </td>
                            <td class="p-5 lg:p-8">
                                <span :class="
                                    item.statut === 'Terminé' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' :
                                    item.statut === 'En cours' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' :
                                    'bg-rose-500/10 text-rose-500 border-rose-500/20'
                                " class="px-3 lg:px-4 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest border">
                                    {{ item.statut }}
                                </span>
                            </td>
                            <td class="p-5 lg:p-8">
                                <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest font-poppins">{{ item.dateFin }}</p>
                            </td>
                            <td class="p-5 lg:p-8 text-right">
                                <span class="text-sm lg:text-lg font-black font-poppins text-slate-900 dark:text-white">{{ item.qty.toLocaleString() }}</span>
                            </td>
                            <td class="p-5 lg:p-8 text-right">
                                <button class="px-4 py-2 bg-amani-primary/10 text-amani-primary rounded-lg text-[9px] font-black uppercase tracking-widest hover:bg-amani-primary hover:text-white transition-all border border-amani-primary/20 font-poppins">
                                    Suivi
                                </button>
                            </td>
                        </tr>
                        <tr v-if="stockProduction.length === 0">
                            <td colspan="5" class="p-8 text-center text-[9px] text-slate-300 font-black uppercase tracking-widest font-poppins">Aucun lot en production</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- Side Panel -->
        <Transition 
            enter-active-class="transition duration-300 ease-out" 
            enter-from-class="translate-x-full" 
            enter-to-class="translate-x-0"
            leave-active-class="transition duration-200 ease-in"
            leave-from-class="translate-x-0"
            leave-to-class="translate-x-full"
        >
            <div v-if="selectedProduct" class="fixed inset-0 z-[100] flex justify-end">
                <div @click="selectedProduct = null" class="absolute inset-0 bg-black/30 backdrop-blur-sm"></div>

                <div class="w-full max-w-xl bg-white dark:bg-slate-900 h-full flex flex-col relative z-10 shadow-[-20px_0_60px_rgba(0,0,0,0.15)] border-l border-slate-200 dark:border-slate-700">
                    
                    <div class="p-6 lg:p-8 bg-slate-950 text-white flex justify-between items-center shrink-0">
                        <div>
                            <h2 class="text-base lg:text-xl font-black uppercase tracking-tighter font-poppins">Fiche <span class="text-amani-primary">Traçabilité</span></h2>
                            <p class="text-[9px] text-white/40 font-black uppercase tracking-widest mt-1 font-poppins">{{ selectedProduct.name }} • {{ selectedProduct.ref }}</p>
                        </div>
                        <button @click="selectedProduct = null" class="w-10 h-10 flex items-center justify-center bg-white/5 rounded-xl text-white/40 hover:text-rose-500 hover:bg-white/10 transition-all">
                            <X class="w-5 h-5" />
                        </button>
                    </div>

                    <div class="flex-1 overflow-y-auto p-6 lg:p-8 space-y-6 custom-scrollbar">

                        <div class="grid grid-cols-2 gap-4">
                            <div class="bg-amani-primary p-6 lg:p-8 rounded-2xl text-white relative overflow-hidden">
                                <Box class="absolute -right-4 -bottom-4 w-20 h-20 opacity-10" />
                                <p class="text-[9px] font-black uppercase tracking-[0.2em] opacity-50 mb-2 font-poppins">Solde Actuel</p>
                                <p class="text-3xl lg:text-4xl font-black font-poppins tracking-tighter">{{ selectedProduct.qty.toLocaleString() }} <span class="text-base opacity-40 font-poppins">{{ selectedProduct.unit }}</span></p>
                            </div>
                            <div class="bg-slate-50 dark:bg-slate-800 p-6 lg:p-8 rounded-2xl border border-slate-100 dark:border-slate-700">
                                <p class="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2 font-poppins">Emplacement Primaire</p>
                                <p class="text-lg lg:text-xl font-black text-slate-900 dark:text-white uppercase font-poppins tracking-tighter">{{ selectedProduct.location }}</p>
                            </div>
                        </div>

                        <div class="flex items-center gap-3">
                            <div class="w-8 h-8 bg-amani-primary/10 rounded-lg flex items-center justify-center">
                                <History class="w-4 h-4 text-amani-primary" />
                            </div>
                            <h3 class="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400 font-poppins">Journal des Mouvements</h3>
                        </div>

                        <div v-if="productTransactions.length > 0" class="space-y-3">
                            <div v-for="tr in productTransactions" :key="tr.id"
                                class="bg-white dark:bg-slate-800 p-4 lg:p-6 rounded-2xl border border-slate-100 dark:border-slate-700 flex items-center justify-between group hover:border-amani-primary transition-all">
                                <div class="flex items-center gap-4">
                                    <div :class="tr.type === 'ENTREE' ? 'bg-emerald-500' : 'bg-red-500'"
                                        class="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-lg">
                                        <ArrowDownRight v-if="tr.type === 'ENTREE'" class="w-5 h-5" />
                                        <ArrowUpRight v-else class="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p class="text-[11px] font-black text-slate-900 dark:text-white font-poppins">{{ tr.observations }}</p>
                                        <p class="text-[9px] text-slate-400 font-black uppercase tracking-widest mt-1 font-poppins">{{ tr.date }} • {{ tr.user }}</p>
                                    </div>
                                </div>
                                <div class="text-right">
                                    <p :class="tr.type === 'ENTREE' ? 'text-emerald-500' : 'text-red-500'"
                                        class="text-lg lg:text-xl font-black font-poppins">
                                        {{ tr.type === 'ENTREE' ? '+' : '-' }}{{ tr.qty.toLocaleString() }}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div v-else class="py-16 text-center bg-slate-50 dark:bg-slate-800/50 rounded-2xl border-2 border-dashed border-slate-100 dark:border-slate-700">
                            <Activity class="w-12 h-12 mx-auto text-slate-200 mb-4" />
                            <p class="text-[9px] font-black uppercase tracking-[0.4em] text-slate-300 font-poppins">Aucun mouvement</p>
                        </div>
                    </div>

                    <div class="p-6 lg:p-8 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 shrink-0 flex gap-3">
                        <button @click="simulateStockIn" class="flex-1 py-3.5 bg-emerald-600 text-white rounded-xl text-[9px] font-black uppercase tracking-[0.2em] hover:bg-emerald-700 transition-all font-poppins flex items-center justify-center gap-2">
                            <PlusCircle class="w-4 h-4" /> Entrée
                        </button>
                        <button @click="simulateStockOut" class="flex-1 py-3.5 bg-red-600 text-white rounded-xl text-[9px] font-black uppercase tracking-[0.2em] hover:bg-red-700 transition-all font-poppins flex items-center justify-center gap-2">
                            <MinusCircle class="w-4 h-4" /> Sortie
                        </button>
                    </div>
                </div>
            </div>
        </Transition>
    </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useStockStore } from '@/composables/useStockStore';
import { stockCategoryLabels, stockCategoryColors } from '@/composables/useStockageStore';
import { 
    Package, Search, Plus, Box, AlertTriangle, MapPin, 
    X, ClipboardList, History, ArrowDownRight, ArrowUpRight,
    Calendar, User, Activity, PlusCircle, MinusCircle
} from 'lucide-vue-next';

const store = useStockStore();
const { stockLevels, addStock, removeStock } = store;
const transactions = ref<{ id: string; ref: string; type: string; qty: number; date: string; user: string; observations: string }[]>([]);

const views = [
    { key: 'physique', label: 'Stock Physique' },
    { key: 'transit', label: 'Stock en Transit' },
    { key: 'livraison', label: 'Stock en Livraison' },
    { key: 'production', label: 'Stock en Production' },
];

const filters = ref({ ref: '', immobilier: '', type: '', docTransit: '' });
const activeCategory = ref('physique');
const selectedProduct = ref<Record<string, any> | null>(null);

const immobiliers = computed(() => {
    const vals = new Set(stockLevels.value.map(s => s.location));
    return ['', ...vals].sort();
});

const categories = computed(() => {
    const vals = new Set(stockLevels.value.map(s => s.category).filter(Boolean));
    return ['', ...vals].sort();
});

const stockPhysique = computed(() => {
    return stockLevels.value.filter(item => {
        if (filters.value.ref && !item.ref.toLowerCase().includes(filters.value.ref.toLowerCase()) && !item.name.toLowerCase().includes(filters.value.ref.toLowerCase())) return false;
        if (filters.value.immobilier && item.location !== filters.value.immobilier) return false;
        if (filters.value.type && item.category !== filters.value.type) return false;
        return true;
    });
});

const stockTransit = ref([
    { ref: 'TR-001', name: 'Granulés Plastiques', qty: 200, depart: 'Dakar', arrivee: 'Thiès', docRef: 'BC-2026-0451', docType: 'bon_commande' },
    { ref: 'TR-002', name: 'Film Plastique PE', qty: 150, depart: 'Saint-Louis', arrivee: 'Dakar', docRef: 'BC-2026-0452', docType: 'bon_commande' },
    { ref: 'TR-003', name: 'Composant 102', qty: 500, depart: 'Matadi', arrivee: 'Kinshasa', docRef: 'BL-2026-1023', docType: 'bon_livraison' },
]);

const filteredTransit = computed(() => {
    if (!filters.value.docTransit) return stockTransit.value;
    return stockTransit.value.filter(item => item.docType === filters.value.docTransit);
});

const stockLivraison = ref([
    { ref: 'LIV-001', name: 'Produit Fini Z', qty: 50, client: 'Client Alpha', livreLe: '16/06/2026' },
    { ref: 'LIV-002', name: 'Produit Fini X (Export)', qty: 30, client: 'Client Beta', livreLe: '17/06/2026' },
]);

const stockProduction = ref([
    { ref: 'PROD-001', name: 'Produit en Cours Assemblage', qty: 100, statut: 'En cours', dateFin: '20/06/2026' },
    { ref: 'PROD-002', name: 'Lot en Cours Peinture', qty: 20, statut: 'Terminé', dateFin: '15/06/2026' },
]);

const productTransactions = computed(() => {
    if (!selectedProduct.value) return [];
    return transactions.value.filter(tr => tr.ref === selectedProduct.value.ref);
});

const openFiche = (product: Record<string, any>) => {
    selectedProduct.value = product;
};

const simulateStockIn = () => {
    if (!selectedProduct.value) return;
    addStock(selectedProduct.value.ref, 10);
    transactions.value.push({ id: Date.now().toString(), ref: selectedProduct.value.ref, type: 'ENTREE', qty: 10, date: new Date().toISOString().slice(0, 10), user: 'Admin', observations: 'Réapprovisionnement simulé' });
};

const simulateStockOut = () => {
    if (!selectedProduct.value) return;
    removeStock(selectedProduct.value.ref, 5);
    transactions.value.push({ id: (Date.now() + 1).toString(), ref: selectedProduct.value.ref, type: 'SORTIE', qty: 5, date: new Date().toISOString().slice(0, 10), user: 'Admin', observations: 'Expédition client simulée' });
};

</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(63, 94, 181, 0.1); border-radius: 10px; }
.shadow-3xl { box-shadow: 0 35px 60px -15px rgba(0, 0, 0, 0.15); }
</style>
