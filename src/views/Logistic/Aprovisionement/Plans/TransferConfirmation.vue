<template>
  <div class="h-screen w-full font-inter bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col overflow-hidden transition-colors duration-500 relative">
    <div class="absolute inset-0 bg-gradient-to-br from-amani-primary/[0.03] to-transparent pointer-events-none"></div>

    <!-- Header Section -->
    <header class="h-24 lg:h-28 bg-white/70 dark:bg-slate-900/70 backdrop-blur-2xl border-b border-white dark:border-slate-800 flex items-center justify-between px-10 shadow-xl shrink-0 z-40">
      <div class="flex items-center gap-8 min-w-0">
        <div class="w-16 h-16 bg-amani-primary text-white rounded-2xl flex items-center justify-center shadow-3xl shadow-amani-primary/30 transform -rotate-3 transition-transform hover:rotate-0">
           <Truck class="w-8 h-8" />
        </div>
        <div>
          <h2 class="text-3xl lg:text-4xl font-black uppercase tracking-tighter text-slate-900 dark:text-white leading-none font-poppins">
            Transfert <span class="text-amani-primary">& Logistique</span>
          </h2>
          <p class="text-[10px] text-slate-400 uppercase font-black tracking-[0.4em] mt-3 font-poppins flex items-center gap-3">
            <span class="w-2 h-2 bg-amani-primary rounded-full animate-pulse shadow-[0_0_8px_#3F5EB5]"></span>
            Optimisation de la mise en dépôt & Packing Lists
          </p>
        </div>
      </div>

      <div class="flex items-center gap-6 bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded-2xl border border-white dark:border-slate-700 shadow-inner">
        <button @click="showDrafts = false" :class="[!showDrafts ? 'bg-white dark:bg-slate-700 shadow-xl text-amani-primary scale-105' : 'text-slate-400']" 
          class="px-8 py-3.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all active:scale-95 font-poppins">
          Nouveau Flux
        </button>
        <button @click="showDrafts = true" :class="[showDrafts ? 'bg-white dark:bg-slate-700 shadow-xl text-amani-primary scale-105' : 'text-slate-400']" 
          class="px-8 py-3.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all active:scale-95 font-poppins">
          Archives Transferts
        </button>
      </div>
    </header>

    <main class="flex-1 overflow-y-auto p-10 custom-scrollbar relative z-10">
      
      <!-- Selection Phase -->
      <div v-if="!selectedTransfer" class="animate-in fade-in slide-in-from-bottom-8 duration-700">
         <h3 class="text-xl font-black uppercase tracking-tighter mb-10 font-poppins text-slate-400">Flux de réception prêts pour transfert</h3>
         <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
            <div v-for="br in recentReceptions" :key="br.id" @click="initTransfer(br)"
               class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-8 rounded-2xl border-2 border-transparent hover:border-amani-primary shadow-2xl hover:shadow-amani-primary/10 transition-all cursor-pointer group relative overflow-hidden h-72 flex flex-col justify-between">
               <div class="absolute -right-10 -bottom-10 w-40 h-40 bg-slate-50 dark:bg-slate-800 rounded-full group-hover:scale-125 transition-transform opacity-50"></div>
               <div class="relative z-10">
                  <div class="flex justify-between items-start mb-8">
                     <span class="px-5 py-2 bg-amani-primary/10 text-amani-primary rounded-xl text-[9px] font-black uppercase tracking-widest border border-amani-primary/20 font-poppins">
                        Réception Validée
                     </span>
                     <div class="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center group-hover:bg-amani-primary group-hover:text-white transition-all">
                        <ArrowRight class="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                     </div>
                  </div>
                  <h3 class="text-3xl font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none mb-3 group-hover:text-amani-primary transition-colors">{{ br.number }}</h3>
                  <p class="text-[10px] text-slate-400 font-black uppercase tracking-widest leading-none font-poppins">{{ br.supplier }}</p>
               </div>
               
               <div class="grid grid-cols-2 gap-6 border-t border-slate-100 dark:border-slate-800 pt-8 relative z-10">
                  <div class="space-y-1">
                     <p class="text-[9px] font-black text-slate-300 uppercase tracking-widest font-poppins">Articles</p>
                     <p class="text-lg font-black font-poppins text-slate-700 dark:text-white">{{ br.itemsCount }} Réf.</p>
                  </div>
                  <div class="space-y-1">
                     <p class="text-[9px] font-black text-slate-300 uppercase tracking-widest font-poppins">Date</p>
                     <p class="text-lg font-black font-poppins text-slate-700 dark:text-white">{{ br.date }}</p>
                  </div>
               </div>
            </div>

            <!-- Manual Entry -->
            <div class="border-4 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl flex flex-col items-center justify-center p-8 text-slate-300 group hover:border-amani-primary hover:text-amani-primary hover:bg-amani-primary/5 transition-all cursor-pointer shadow-inner">
               <div class="w-20 h-20 rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-all shadow-xl group-hover:bg-white">
                  <Plus class="w-10 h-10" />
               </div>
               <p class="text-[11px] font-black uppercase tracking-[0.4em] font-poppins">Saisie Manuelle</p>
            </div>
         </div>
      </div>

      <!-- WORK AREA (Active Transfer) -->
      <div v-else class="grid grid-cols-12 gap-10 items-start animate-in fade-in slide-in-from-bottom-8 duration-700">
         
         <!-- Left Sidebar: Balances -->
         <div class="col-span-full xl:col-span-3 space-y-8">
            <div class="bg-slate-900 text-white p-8 rounded-2xl shadow-3xl relative overflow-hidden sticky top-10 border border-white/5">
               <div class="absolute top-0 right-0 w-48 h-48 bg-amani-primary/20 rounded-full blur-[80px]"></div>
               <div class="flex items-center gap-4 mb-10 relative z-10">
                  <div class="w-3 h-3 bg-amani-primary rounded-full animate-pulse shadow-[0_0_10px_#3F5EB5]"></div>
                  <h4 class="text-[11px] font-black uppercase tracking-[0.3em] text-white/40 font-poppins">Progression Répartition</h4>
               </div>
               
               <div class="space-y-10 relative z-10">
                  <div v-for="sum in articleSummary" :key="sum.name" class="group">
                     <div class="flex justify-between items-end mb-4">
                        <p class="text-[11px] font-black uppercase tracking-tighter leading-none max-w-[75%] font-poppins text-white/80 group-hover:text-white transition-colors">{{ sum.name }}</p>
                        <p class="text-sm font-black font-poppins" :class="sum.isComplete ? 'text-emerald-400' : 'text-amani-primary'">
                           {{ sum.assigned }}/{{ sum.total }}
                        </p>
                     </div>
                     <div class="h-3 w-full bg-white/5 rounded-full overflow-hidden border border-white/10 p-0.5">
                        <div class="h-full transition-all duration-1000 ease-out rounded-full" 
                           :class="sum.isComplete ? 'bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]' : 'bg-amani-primary shadow-[0_0_15px_rgba(63,94,181,0.5)]'"
                           :style="{ width: Math.min((sum.assigned / sum.total) * 100, 100) + '%' }">
                        </div>
                     </div>
                     <div class="flex justify-between items-center mt-3">
                        <p v-if="!sum.isComplete" class="text-[9px] font-black uppercase tracking-widest text-white/20 font-poppins">
                           Reste: {{ sum.remaining }} units
                        </p>
                        <p v-else class="text-[9px] font-black uppercase tracking-widest text-emerald-400 font-poppins flex items-center gap-2">
                           <CheckCircle class="w-3 h-3" /> Terminé
                        </p>
                     </div>
                  </div>
               </div>

               <div class="mt-16 pt-10 border-t border-white/5 relative z-10">
                  <div class="bg-white/5 p-6 rounded-2xl border border-white/5 shadow-inner">
                     <p class="text-[10px] font-black uppercase tracking-widest text-white/40 mb-3 font-poppins text-center">Masse Consolidée</p>
                     <div class="flex items-end justify-center gap-3">
                        <span class="text-4xl font-black font-poppins text-amani-primary tracking-tighter">{{ totalGrossWeight.toLocaleString() }}</span>
                        <span class="text-lg font-black text-white/40 mb-1.5 font-poppins">KG</span>
                     </div>
                  </div>
               </div>
            </div>
         </div>

         <!-- Right Content: Interactive Editor -->
         <div class="col-span-full xl:col-span-9 space-y-10">

            <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-2xl shadow-3xl border border-white dark:border-slate-800 overflow-hidden relative">
               <div class="p-8 border-b border-slate-50 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center bg-slate-50/50 dark:bg-slate-950/50 gap-8">
                   <div class="flex items-center gap-6">
                      <div class="w-14 h-14 bg-amani-primary text-white rounded-2xl flex items-center justify-center shadow-3xl shadow-amani-primary/20">
                         <Plus class="w-8 h-8" />
                      </div>
                      <div>
                         <h4 class="text-2xl font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none">Mise en Dépôt Stratégique</h4>
                         <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-3 font-poppins">Allocation intelligente des ressources reçues</p>
                      </div>
                   </div>
                   <div class="flex items-center gap-10">
                      <div class="text-right space-y-1">
                         <p class="text-[10px] font-black text-slate-300 uppercase tracking-widest font-poppins">Lignes de Transfert</p>
                         <p class="text-3xl font-black font-poppins leading-none text-amani-primary">{{ transferLines.length }}</p>
                      </div>
                      <div class="h-12 w-px bg-slate-200 dark:bg-slate-700"></div>
                      <button @click="showPreview = true" class="flex items-center gap-4 px-8 py-5 bg-sky-500 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-3xl shadow-sky-500/20 active:scale-95 group font-poppins">
                        <Eye class="w-5 h-5" /> Visionner Packing List
                      </button>
                   </div>
               </div>
               
               <div class="overflow-x-auto custom-scrollbar">
                  <table class="w-full text-left border-collapse min-w-[1200px]">
                     <thead>
                        <tr class="text-slate-400 text-[11px] font-black uppercase tracking-widest bg-slate-50/50 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-800 font-poppins">
                           <th class="p-8">Structure / Emplacement</th>
                           <th class="p-8">Référence Article</th>
                           <th class="p-8 text-center">Unités</th>
                           <th class="p-8 text-right">Net Weight (KG)</th>
                           <th class="p-8 text-right">Gross Total (KG)</th>
                           <th class="p-8 text-center"><Hash class="w-5 h-5 mx-auto opacity-30" /></th>
                        </tr>
                     </thead>
                     <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                        <!-- IN-PLACE ADDITION -->
                        <tr class="bg-amani-primary/[0.03] border-b-2 border-amani-primary/20 animate-in slide-in-from-top-6 duration-700">
                           <td class="p-8">
                              <div class="relative group">
                                 <Layout class="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-amani-primary group-focus-within:scale-125 transition-transform" />
                                 <input type="text" v-model="newItem.containerNo" 
                                    class="w-full pl-14 pr-6 py-5 bg-white dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-xs font-black uppercase tracking-widest outline-none transition-all shadow-xl font-poppins placeholder:opacity-20" 
                                    placeholder="Destination (Dépôt A / Zone 1...)" />
                              </div>
                           </td>
                           <td class="p-8">
                              <div class="relative group">
                                 <select v-model="newItem.articleName" class="w-full py-5 pl-6 pr-14 bg-white dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-xs font-black uppercase tracking-widest outline-none transition-all shadow-xl appearance-none cursor-pointer font-poppins dark:text-white">
                                    <option disabled value="">Choisir un article...</option>
                                    <option v-for="sum in articleSummary" :key="sum.name" :value="sum.name" :disabled="sum.isComplete">
                                       {{ sum.name }} ({{ sum.remaining }} restants)
                                    </option>
                                 </select>
                                 <ChevronDown class="absolute right-6 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-300 pointer-events-none group-focus-within:rotate-180 transition-transform" />
                              </div>
                              <div v-if="newItemConflict" class="mt-3 px-4 py-2 bg-rose-500/10 text-rose-500 rounded-xl text-[10px] font-black uppercase tracking-widest border border-rose-500/20 animate-bounce">
                                 ⚠ Dépassement : Max {{ newItemMax可用 }}
                              </div>
                           </td>
                           <td class="p-8 text-center">
                              <input type="number" v-model.number="newItem.qtyUnits" 
                                 class="w-28 py-5 bg-white dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-center text-lg font-black font-poppins outline-none transition-all shadow-xl text-amani-primary" />
                           </td>
                           <td class="p-8 text-right">
                              <div class="text-[10px] font-black text-slate-300 uppercase tracking-widest font-poppins">Ready for Allocation</div>
                           </td>
                           <td class="p-8 text-right px-10" colspan="2">
                              <button @click="commitNewItem" :disabled="!isNewItemValid"
                                 class="w-full py-5 bg-amani-primary text-white rounded-2xl text-[11px] font-black uppercase tracking-widest shadow-3xl shadow-amani-primary/30 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-20 font-poppins flex items-center justify-center gap-4">
                                 <PlusCircle class="w-6 h-6" /> Ajouter à l'expédition
                              </button>
                           </td>
                        </tr>

                        <tr v-for="(line, idx) in formattedTransferLines" :key="idx" 
                           class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all duration-300">
                           
                           <td v-if="line.rowspan > 0" :rowspan="line.rowspan" 
                              class="p-8 border-r border-slate-100 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-950/40 align-top relative">
                              <div class="flex flex-col gap-6">
                                 <div class="flex items-center gap-4">
                                    <div class="w-12 h-12 bg-white dark:bg-slate-800 rounded-2xl flex items-center justify-center shadow-2xl border border-slate-100 dark:border-slate-700 group-hover:scale-110 transition-transform">
                                       <Box class="w-6 h-6 text-amani-primary" />
                                    </div>
                                    <p class="text-sm font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins">{{ line.containerNo }}</p>
                                 </div>
                                 <button @click="quickAppendToContainer(line.containerNo)" 
                                    class="flex items-center gap-3 px-4 py-2.5 bg-amani-primary/5 hover:bg-amani-primary hover:text-white text-amani-primary rounded-xl text-[10px] font-black uppercase tracking-widest transition-all active:scale-95 border border-amani-primary/10 font-poppins">
                                    <Plus class="w-4 h-4" /> Greffer article
                                 </button>
                              </div>
                           </td>

                           <td class="p-8">
                              <div class="space-y-2">
                                 <p class="text-base font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins">{{ line.articleName }}</p>
                                 <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest font-poppins">Logistique Validée</p>
                              </div>
                           </td>

                           <td class="p-8 text-center">
                              <div class="inline-flex items-center justify-center px-6 py-3 bg-slate-100 dark:bg-slate-800 rounded-2xl font-black text-lg text-slate-900 dark:text-white font-poppins border border-slate-200 dark:border-slate-700 shadow-inner">
                                 {{ line.qtyUnits }}
                              </div>
                           </td>

                           <td class="p-8 text-right text-base font-black font-poppins text-slate-500">
                             {{ (line.qtyUnits * line.netWeight).toLocaleString() }} <span class="text-[10px] ml-1 uppercase">KG</span>
                           </td>

                           <td class="p-8 text-right">
                              <div class="px-8 py-5 bg-slate-900 dark:bg-slate-800 text-white rounded-2xl text-right font-black font-poppins text-sm shadow-3xl shadow-slate-900/10 ring-1 ring-white/10 min-w-[180px] group-hover:bg-amani-primary transition-colors">
                                 {{ (line.qtyUnits * line.netWeight * 1.02).toLocaleString() }} <span class="text-[10px] opacity-40 ml-1">KG BRUT</span>
                              </div>
                           </td>

                           <td class="p-8 text-center">
                              <button @click="removeLine(idx)" class="w-12 h-12 text-slate-300 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-2xl transition-all active:scale-90 flex items-center justify-center">
                                 <Trash2 class="w-6 h-6" />
                              </button>
                           </td>
                        </tr>
                     </tbody>
                  </table>
               </div>
               
               <!-- Final Actions Footer -->
               <div class="p-10 bg-slate-950 flex flex-col xl:flex-row justify-between items-center gap-10 relative overflow-hidden">
                  <div class="absolute inset-0 bg-gradient-to-r from-amani-primary/20 to-transparent"></div>
                  <div class="flex flex-col md:flex-row items-center gap-10 relative z-10 w-full xl:w-auto">
                     <div class="text-center md:text-left space-y-2">
                        <p class="text-[10px] font-black uppercase tracking-widest text-white/30 font-poppins">Unités Consolidées</p>
                        <p class="text-5xl font-black font-poppins text-white tracking-tighter leading-none">{{ totalUnits }}</p>
                     </div>
                     <div class="h-16 w-px bg-white/10 hidden md:block"></div>
                     <div class="text-center md:text-left space-y-2">
                        <p class="text-[10px] font-black uppercase tracking-widest text-white/30 font-poppins">Charge Totale (Masse Brut)</p>
                        <div class="flex items-end justify-center md:justify-start gap-4">
                           <span class="text-6xl font-black font-poppins text-amani-primary tracking-tighter leading-none">{{ totalGrossWeight.toLocaleString() }}</span>
                           <span class="text-2xl font-black text-amani-primary mb-1 font-poppins">KG</span>
                        </div>
                     </div>
                  </div>

                  <div class="flex gap-6 w-full xl:w-auto relative z-10">
                     <button @click="confirmTransfer" class="w-full xl:w-96 py-8 bg-emerald-600 text-white rounded-2xl text-[11px] font-black uppercase tracking-[0.5em] shadow-3xl shadow-emerald-500/40 hover:scale-105 transition-all active:scale-95 flex flex-col items-center justify-center gap-3 font-poppins group">
                        <BadgeCheck class="w-10 h-10 group-hover:rotate-12 transition-transform" /> 
                        Générer Dossier Final
                     </button>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </main>

    <!-- PREVIEW MODAL GLASS -->
    <div v-if="showPreview" class="fixed inset-0 z-[100] flex items-center justify-center p-6 lg:p-10">
       <div class="absolute inset-0 bg-slate-950/95 backdrop-blur-3xl animate-in fade-in duration-500" @click="showPreview = false"></div>
       <div class="bg-white dark:bg-slate-900 w-full max-w-6xl h-full rounded-[2rem] shadow-4xl relative z-10 flex flex-col overflow-hidden border border-white/10 animate-in zoom-in-95 duration-500 font-inter">
          <div class="p-8 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-950/50">
             <div class="flex items-center gap-6">
                <div class="w-16 h-16 bg-sky-500 text-white rounded-2xl flex items-center justify-center shadow-3xl shadow-sky-500/20">
                   <FileText class="w-10 h-10" />
                </div>
                <div>
                   <h3 class="text-2xl font-black uppercase tracking-tighter dark:text-white leading-none font-poppins">Packing List <span class="text-sky-500">Document</span></h3>
                   <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2 font-poppins">Amani Vision Integrated Logistics Ecosystem</p>
                </div>
             </div>
             <button @click="showPreview = false" class="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center hover:bg-rose-500 hover:text-white transition-all active:scale-90 shadow-xl border border-transparent hover:border-rose-200">
                <X class="w-8 h-8" />
             </button>
          </div>
          
          <div class="flex-1 overflow-y-auto p-12 bg-slate-200 dark:bg-slate-950 custom-scrollbar">
             <div class="w-full max-w-[900px] mx-auto bg-white dark:bg-slate-900 shadow-4xl p-16 min-h-[1200px] text-slate-900 dark:text-white rounded-3xl relative">
                <!-- Document Header -->
                <div class="flex justify-between items-start border-b-8 border-slate-950 dark:border-white pb-16 mb-16">
                   <div>
                      <h1 class="text-6xl font-black tracking-tighter uppercase mb-4 font-poppins">Amani <span class="text-amani-primary">Vision</span></h1>
                      <div class="flex gap-6 items-center">
                         <p class="text-[11px] font-black uppercase text-amani-primary tracking-[0.4em] font-poppins">Global Logistics Provider</p>
                         <div class="w-1.5 h-1.5 bg-slate-200 rounded-full"></div>
                         <p class="text-[11px] font-black uppercase text-slate-400 tracking-widest font-poppins">Distribution Center</p>
                      </div>
                   </div>
                   <div class="text-right">
                      <div class="bg-slate-900 text-white dark:bg-white dark:text-slate-900 px-8 py-5 rounded-2xl mb-6 shadow-2xl">
                         <h2 class="text-3xl font-black uppercase tracking-tighter font-poppins">PACKING LIST</h2>
                      </div>
                      <p class="text-xl font-black tracking-tighter font-poppins">REF: {{ selectedTransfer?.brNumber }}</p>
                      <p class="text-xs font-black text-slate-400 mt-2 uppercase tracking-widest font-poppins">Émis le : {{ selectedTransfer?.date }}</p>
                   </div>
                </div>

                <div class="grid grid-cols-2 gap-10 mb-20">
                   <div class="space-y-6">
                      <p class="text-[11px] font-black uppercase text-slate-300 tracking-[0.4em] border-b border-slate-100 pb-4 font-poppins">Provenance / Expéditeur</p>
                      <p class="text-2xl font-black uppercase text-slate-800 dark:text-white font-poppins leading-tight">{{ selectedTransfer?.supplier }}</p>
                   </div>
                   <div class="space-y-6 text-right">
                      <p class="text-[11px] font-black uppercase text-slate-300 tracking-[0.4em] border-b border-slate-100 pb-4 font-poppins">Dépôt de Destination</p>
                      <p class="text-2xl font-black uppercase text-slate-800 dark:text-white font-poppins leading-tight">Centre Logistique Goma AV-01</p>
                   </div>
                </div>

                <table class="w-full text-left border-4 border-slate-950 dark:border-white mb-20 overflow-hidden rounded-2xl font-inter">
                   <thead>
                      <tr class="bg-slate-950 text-white dark:bg-white dark:text-slate-950 text-[12px] font-black uppercase tracking-widest font-poppins">
                         <th class="p-6 border-r border-white/10">Affectation Structurelle</th>
                         <th class="p-6 border-r border-white/10">Désignation</th>
                         <th class="p-6 text-center border-r border-white/10">Unités</th>
                         <th class="p-6 text-right border-r border-white/10">Net (KG)</th>
                         <th class="p-6 text-right">Brut (KG)</th>
                      </tr>
                   </thead>
                   <tbody class="divide-y-2 divide-slate-100 dark:divide-slate-800">
                      <tr v-for="(line, idx) in formattedTransferLines" :key="idx" class="text-[12px] font-black uppercase font-poppins">
                         <td v-if="line.rowspan > 0" :rowspan="line.rowspan" class="p-6 border-r-4 border-slate-950 dark:border-white bg-slate-50/50 dark:bg-slate-800/30 text-amani-primary align-top">
                             {{ line.containerNo }}
                         </td>
                         <td class="p-6 border-r border-slate-100 dark:border-slate-800 text-slate-600 dark:text-white/80">{{ line.articleName }}</td>
                         <td class="p-6 text-center border-r border-slate-100 dark:border-slate-800">{{ line.qtyUnits }}</td>
                         <td class="p-6 text-right border-r border-slate-100 dark:border-slate-800 text-slate-400">{{ (line.qtyUnits * line.netWeight).toLocaleString() }}</td>
                         <td class="p-6 text-right font-black text-slate-900 dark:text-white">{{ (line.qtyUnits * line.netWeight * 1.02).toLocaleString() }}</td>
                      </tr>
                   </tbody>
                   <tfoot>
                      <tr class="bg-slate-950 text-white dark:bg-white dark:text-slate-950 text-base font-black uppercase tracking-tighter border-t-8 border-slate-950 dark:border-white font-poppins">
                         <td colspan="2" class="p-8 text-right border-r border-white/10 uppercase tracking-widest text-xs opacity-50">Consolidation Générale</td>
                         <td class="p-8 text-center border-r border-white/10">{{ totalUnits }}</td>
                         <td class="p-8 text-right border-r border-white/10">{{ totalNetWeightTotal.toLocaleString() }}</td>
                         <td class="p-8 text-right bg-amani-primary text-white shadow-inner">{{ totalGrossWeightTotal.toLocaleString() }} KG</td>
                      </tr>
                   </tfoot>
                </table>

                <div class="mt-32 px-10">
                   <div class="grid grid-cols-3 gap-12 text-center text-[11px] font-black uppercase tracking-[0.3em] font-poppins">
                      <div class="space-y-24">
                         <div class="border-t-4 border-slate-900 dark:border-white pt-6">Logistics Ops Manager</div>
                         <div class="text-[9px] text-slate-300 tracking-normal font-medium">Certification Documentaire</div>
                      </div>
                      <div class="space-y-24">
                         <div class="border-t-4 border-slate-900 dark:border-white pt-6">Warehouse Super.</div>
                         <div class="text-[9px] text-slate-300 tracking-normal font-medium">Visa Réception Physique</div>
                      </div>
                      <div class="space-y-24">
                         <div class="border-t-4 border-slate-900 dark:border-white pt-6">Quality Control</div>
                         <div class="text-[9px] text-slate-300 tracking-normal font-medium">Contrôle de Conformité</div>
                      </div>
                   </div>
                </div>
                
                <div class="mt-40 pt-10 border-t border-slate-100 dark:border-slate-800 text-[9px] font-black uppercase tracking-[0.5em] text-slate-200 flex justify-between font-poppins">
                   <span>AMANI VISION ERP • CLOUD LOGISTICS</span>
                   <span>PAGE 01 / 01</span>
                </div>
             </div>
          </div>
          
          <div class="p-10 bg-slate-950 flex justify-end gap-6 shadow-4xl relative z-20">
              <button @click="showPreview = false" class="px-10 py-5 bg-white/5 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-white/10 transition-all font-poppins">Fermer l'aperçu</button>
              <button @click="printTransfer" class="px-14 py-5 bg-amani-primary text-white rounded-2xl text-[11px] font-black uppercase tracking-widest shadow-3xl shadow-amani-primary/30 hover:scale-105 active:scale-95 flex items-center gap-4 transition-all font-poppins">
                 <Printer class="w-6 h-6" /> Lancer l'impression
              </button>
          </div>
       </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { 
   Truck, ArrowLeft, ArrowRight, Printer, Trash2, Plus, 
   BadgeCheck, Eye, X, ChevronDown, Layout, Box, Hash, 
   CheckCircle, FileText, PlusCircle 
} from 'lucide-vue-next';

const recentReceptions = ref([
   {
      id: 'BR-8812', number: 'BR-4401-2026', supplier: 'Mombasa Logistics Group', date: '17/04/2026', itemsCount: 3,
      items: [
         { id: 'HEA-200', name: 'Poutrelles HEA 200 (12m)', qtyAvailable: 12 },
         { id: 'CIM-50', name: 'Ciment Portland BelleVue', qtyAvailable: 400 },
         { id: 'TOL-0.5', name: 'Tôles ondulées 0.5mm', qtyAvailable: 80 }
      ]
   },
   {
      id: 'BR-8813', number: 'BR-4402-2026', supplier: 'Rwanda Steel Ind.', date: '16/04/2026', itemsCount: 1,
      items: [{ id: 'BAR-12', name: 'Barre d\'acier 12mm', qtyAvailable: 150 }]
   }
]);

const selectedTransfer = ref(null);
const transferLines = ref([]);
const showDrafts = ref(false);
const showPreview = ref(false);
const newItem = ref({ articleName: "", qtyUnits: 1, containerNo: "" });

const initTransfer = (br) => {
   selectedTransfer.value = { brNumber: br.number, supplier: br.supplier, date: br.date, items: br.items };
   transferLines.value = [
      { containerNo: "ZONE-A / RACK-01", articleName: "Poutrelles HEA 200 (12m)", qtyUnits: 5, netWeight: 320 },
      { containerNo: "ZONE-A / RACK-01", articleName: "Tôles ondulées 0.5mm", qtyUnits: 20, netWeight: 28 },
      { containerNo: "ZONE-B / STOCK-SEC", articleName: "Ciment Portland BelleVue", qtyUnits: 150, netWeight: 50 }
   ];
};

const isNewItemValid = computed(() => newItem.value.articleName && newItem.value.qtyUnits > 0 && newItem.value.containerNo && !newItemConflict.value);
const newItemConflict = computed(() => {
   const summary = articleSummary.value.find(s => s.name === newItem.value.articleName);
   return summary ? (newItem.value.qtyUnits > summary.remaining) : false;
});
const newItemMax可用 = computed(() => {
   const summary = articleSummary.value.find(s => s.name === newItem.value.articleName);
   return summary ? summary.remaining : 0;
});

const commitNewItem = () => {
   if (!isNewItemValid.value) return;
   const sourceItem = selectedTransfer.value.items.find(i => i.name === newItem.value.articleName);
   transferLines.value.push({ containerNo: newItem.value.containerNo.toUpperCase(), articleName: newItem.value.articleName, qtyUnits: newItem.value.qtyUnits, netWeight: 50 });
   newItem.value.articleName = ""; newItem.value.qtyUnits = 1;
};

const quickAppendToContainer = (name) => { newItem.value.containerNo = name; window.scrollTo({ top: 0, behavior: 'smooth' }); };
const removeLine = (idx) => transferLines.value.splice(idx, 1);

const articleSummary = computed(() => {
   if (!selectedTransfer.value) return [];
   const totalsAssigned = {};
   transferLines.value.forEach(line => { totalsAssigned[line.articleName] = (totalsAssigned[line.articleName] || 0) + (line.qtyUnits || 0); });
   return selectedTransfer.value.items.map(item => {
      const assigned = totalsAssigned[item.name] || 0;
      const remaining = item.qtyAvailable - assigned;
      return { name: item.name, total: item.qtyAvailable, assigned, remaining, isComplete: remaining <= 0 };
   });
});

const formattedTransferLines = computed(() => {
   const grouped = [];
   for (let i = 0; i < transferLines.value.length; i++) {
      let rowspan = 1;
      if (i === 0 || transferLines.value[i].containerNo !== transferLines.value[i - 1].containerNo) {
         for (let j = i + 1; j < transferLines.value.length; j++) {
            if (transferLines.value[j].containerNo === transferLines.value[i].containerNo) rowspan++; else break;
         }
         grouped.push({ ...transferLines.value[i], rowspan });
      } else grouped.push({ ...transferLines.value[i], rowspan: 0 });
   }
   return grouped;
});

const totalUnits = computed(() => transferLines.value.reduce((acc, l) => acc + l.qtyUnits, 0));
const totalNetWeightTotal = computed(() => transferLines.value.reduce((acc, l) => acc + (l.qtyUnits * l.netWeight), 0));
const totalGrossWeightTotal = computed(() => totalNetWeightTotal.value * 1.02);
const totalGrossWeight = totalGrossWeightTotal;

const printTransfer = () => alert("Impression du Packing List lancée.");
const confirmTransfer = () => { alert("Dossier de transfert finalisé et archivé."); selectedTransfer.value = null; transferLines.value = []; };
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(63, 94, 181, 0.1); border-radius: 10px; }
.shadow-3xl { shadow: 0 35px 60px -15px rgba(0, 0, 0, 0.3); }
.shadow-4xl { shadow: 0 50px 100px -20px rgba(0, 0, 0, 0.4); }
</style>
