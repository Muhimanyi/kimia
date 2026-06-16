<template>
  <div class="p-8 space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
    <!-- Header -->
    <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
      <div>
        <h1
          class="text-4xl font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none"
        >
          Ordres <span class="text-amani-primary">de Fabrication</span>
        </h1>
        <p
          class="text-[11px] text-slate-400 uppercase font-black tracking-[0.4em] mt-3 font-poppins flex items-center gap-3"
        >
          <span
            class="w-2 h-2 bg-amani-primary rounded-full animate-pulse shadow-[0_0_8px_#3F5EB5]"
          ></span>
          Lancement & Ordonnancement industriel
        </p>
      </div>
    </div>

    <!-- OF Generator Form -->
    <div
      class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-10 rounded-2xl border border-white dark:border-slate-800 shadow-3xl relative overflow-hidden"
    >
      <div
        class="absolute inset-0 bg-gradient-to-br from-amani-primary/[0.03] to-transparent pointer-events-none"
      ></div>

      <div class="flex items-center gap-6 mb-10 relative z-10">
        <div
          class="w-12 h-12 bg-amani-primary text-white rounded-xl flex items-center justify-center shadow-lg shadow-amani-primary/20"
        >
          <Factory class="w-6 h-6" />
        </div>
        <h2
          class="text-xl font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins"
        >
          Initialisation d'un nouvel OF
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-10 relative z-10">
        <div class="space-y-4">
          <label
            class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4"
            >Produit à Fabriquer</label
          >
          <div class="relative group">
            <Box
              class="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-amani-primary opacity-50 group-focus-within:opacity-100 transition-opacity"
            />
            <select
              v-model="form.product_ref"
              class="w-full pl-14 pr-6 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-primary rounded-2xl text-xs font-black uppercase tracking-widest outline-none transition-all shadow-inner dark:text-white appearance-none cursor-pointer"
            >
              <option disabled value="">Sélectionner une référence...</option>
              <option v-for="product in mockProducts" :key="product.ref" :value="product.ref">
                {{ product.name }} ({{ product.ref }})
              </option>
            </select>
            <ChevronDown
              class="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 pointer-events-none"
            />
          </div>
        </div>

        <div class="space-y-4">
          <label
            class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4"
            >Quantité Totale</label
          >
          <div class="relative group">
            <Hash
              class="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-amani-accent opacity-50 group-focus-within:opacity-100 transition-opacity"
            />
            <input
              type="number"
              v-model.number="form.quantity"
              min="1"
              class="w-full pl-14 pr-6 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-amani-accent rounded-2xl text-lg font-black font-poppins outline-none transition-all shadow-inner text-amani-accent"
            />
          </div>
        </div>

        <div class="space-y-4">
          <label
            class="text-[10px] font-black uppercase text-slate-400 tracking-widest font-poppins ml-4"
            >Livraison Demandée</label
          >
          <div class="relative group">
            <Calendar
              class="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 opacity-50 group-focus-within:opacity-100 transition-opacity"
            />
            <input
              type="date"
              v-model="form.required_date"
              class="w-full pl-14 pr-6 py-5 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-slate-400 rounded-2xl text-xs font-black uppercase tracking-widest outline-none transition-all shadow-inner dark:text-white"
            />
          </div>
        </div>
      </div>

      <button
        @click="generateOF"
        :disabled="!isFormValid"
        class="mt-12 w-full py-6 bg-amani-primary text-white rounded-2xl text-[11px] font-black uppercase tracking-[0.5em] shadow-3xl shadow-amani-primary/30 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-20 font-poppins flex items-center justify-center gap-4"
      >
        <PlayCircle class="w-6 h-6" /> Lancer la génération du flux industriel
      </button>
    </div>

    <!-- Generated OF Details -->
    <div v-if="latestOF" class="animate-in slide-in-from-bottom-8 duration-1000 space-y-10 pb-20">
      <div
        class="bg-slate-950 p-10 rounded-2xl shadow-4xl relative overflow-hidden border border-white/5"
      >
        <div
          class="absolute top-0 right-0 w-96 h-96 bg-amani-primary/20 rounded-full blur-[100px] -mr-48 -mt-48"
        ></div>

        <div
          class="flex flex-col md:flex-row justify-between items-start md:items-center gap-10 relative z-10"
        >
          <div class="flex items-center gap-8">
            <div
              class="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center border border-white/10 shadow-inner"
            >
              <BadgeCheck class="w-10 h-10 text-emerald-500" />
            </div>
            <div>
              <p
                class="text-[10px] text-emerald-500 font-black uppercase tracking-[0.3em] font-poppins mb-2"
              >
                Ordre de Fabrication Validé
              </p>
              <h2 class="text-5xl font-black text-white font-poppins tracking-tighter leading-none">
                {{ latestOF.ref }}
              </h2>
            </div>
          </div>

          <div class="flex items-center gap-10">
            <div class="text-right">
              <p
                class="text-[9px] text-white/30 font-black uppercase tracking-widest font-poppins mb-2"
              >
                Statut Actuel
              </p>
              <span
                class="px-6 py-2 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 rounded-xl text-[10px] font-black uppercase tracking-widest font-poppins"
              >
                {{ latestOF.status }}
              </span>
            </div>
            <div class="h-16 w-px bg-white/10"></div>
            <div class="text-right">
              <p
                class="text-[9px] text-white/30 font-black uppercase tracking-widest font-poppins mb-2"
              >
                Production
              </p>
              <p class="text-2xl font-black text-white font-poppins leading-none">
                {{ latestOF.quantity }} <span class="text-xs font-normal opacity-40">PCS</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <!-- Planning & Needs -->
        <div class="space-y-10">
          <div
            class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl p-8 rounded-2xl border border-white dark:border-slate-800 shadow-3xl"
          >
            <div class="flex items-center gap-4 mb-8">
              <CalendarClock class="w-6 h-6 text-amani-primary" />
              <h3
                class="text-xl font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins"
              >
                Planification & Charge
              </h3>
            </div>

            <div class="grid grid-cols-2 gap-6 mb-8">
              <div
                class="p-6 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700"
              >
                <p
                  class="text-[10px] uppercase font-black text-slate-400 tracking-widest mb-2 font-poppins"
                >
                  Début Estimé
                </p>
                <p class="text-lg font-black text-slate-800 dark:text-white font-poppins">
                  {{ latestOF.scheduled_start }}
                </p>
              </div>
              <div
                class="p-6 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700"
              >
                <p
                  class="text-[10px] uppercase font-black text-slate-400 tracking-widest mb-2 font-poppins"
                >
                  Fin Prévisionnelle
                </p>
                <p class="text-lg font-black text-slate-800 dark:text-white font-poppins">
                  {{ latestOF.scheduled_end }}
                </p>
              </div>
            </div>

            <div
              class="p-8 bg-amani-primary text-white rounded-2xl shadow-3xl shadow-amani-primary/20 relative overflow-hidden"
            >
              <div
                class="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16"
              ></div>
              <p
                class="text-[10px] uppercase font-black text-white/50 tracking-[0.3em] mb-3 font-poppins"
              >
                Charge Temporelle Globale
              </p>
              <div class="flex items-end gap-3">
                <span class="text-5xl font-black font-poppins tracking-tighter">{{
                  latestOF.total_production_time.toLocaleString()
                }}</span>
                <span class="text-xl font-black opacity-50 mb-1.5 font-poppins uppercase">Min</span>
              </div>
            </div>
          </div>

          <div
            class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-white dark:border-slate-800 shadow-3xl overflow-hidden"
          >
            <div
              class="p-8 border-b border-slate-100 dark:border-slate-800 flex items-center gap-4"
            >
              <Database class="w-6 h-6 text-amani-accent" />
              <h3
                class="text-xl font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins"
              >
                Besoins en Matières Premières
              </h3>
            </div>
            <div class="overflow-x-auto custom-scrollbar">
              <table class="w-full text-left">
                <thead>
                  <tr
                    class="bg-slate-50/50 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-800 text-[10px] font-black uppercase tracking-widest text-slate-400 font-poppins"
                  >
                    <th class="p-6">Référence / Désignation</th>
                    <th class="p-6 text-right">Volume Requis</th>
                    <th class="p-6 text-center">Statut</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-50 dark:divide-slate-800">
                  <tr
                    v-for="(mat, index) in latestOF.material_needs"
                    :key="index"
                    class="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all group"
                  >
                    <td class="p-6">
                      <p
                        class="text-sm font-black text-slate-800 dark:text-white font-poppins tracking-tighter"
                      >
                        {{ mat.description }}
                      </p>
                      <p
                        class="text-[9px] text-slate-400 font-black uppercase tracking-widest mt-1"
                      >
                        {{ mat.ref }}
                      </p>
                    </td>
                    <td class="p-6 text-right">
                      <div class="flex flex-col items-end">
                        <span
                          class="text-lg font-black text-amani-primary font-poppins leading-none"
                          >{{ mat.total_quantity.toLocaleString() }}</span
                        >
                        <span class="text-[9px] font-black text-slate-400 uppercase mt-1">{{
                          mat.unit
                        }}</span>
                      </div>
                    </td>
                    <td class="p-6 text-center">
                      <div
                        class="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center mx-auto group-hover:bg-emerald-500/10 transition-colors"
                      >
                        <PackageCheck
                          class="w-5 h-5 text-slate-300 group-hover:text-emerald-500 transition-colors"
                        />
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- Outputs & Costs -->
        <div class="space-y-10">
          <div
            class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-white dark:border-slate-800 shadow-3xl overflow-hidden"
          >
            <div
              class="p-8 border-b border-slate-100 dark:border-slate-800 flex items-center gap-4"
            >
              <PackageSearch class="w-6 h-6 text-emerald-500" />
              <h3
                class="text-xl font-black uppercase tracking-tighter text-slate-800 dark:text-white font-poppins"
              >
                Sorties Flux Prévisionnelles
              </h3>
            </div>
            <div class="overflow-x-auto custom-scrollbar">
              <table class="w-full text-left">
                <thead>
                  <tr
                    class="bg-slate-50/50 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-800 text-[10px] font-black uppercase tracking-widest text-slate-400 font-poppins"
                  >
                    <th class="p-6">Référence</th>
                    <th class="p-6 text-right">Volume</th>
                    <th class="p-6 text-right">Catégorie</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-50 dark:divide-slate-800">
                  <tr
                    v-for="(out, index) in latestOF.expected_outputs"
                    :key="index"
                    class="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all group"
                  >
                    <td
                      class="p-6 font-black text-slate-800 dark:text-white font-poppins text-sm tracking-tighter"
                    >
                      {{ out.ref }}
                    </td>
                    <td class="p-6 text-right">
                      <span
                        class="text-base font-black text-slate-700 dark:text-slate-300 font-poppins"
                        >{{ out.total_quantity.toLocaleString() }}</span
                      >
                      <span class="text-[9px] font-black text-slate-400 uppercase ml-2">{{
                        out.unit
                      }}</span>
                    </td>
                    <td class="p-6 text-right">
                      <span
                        class="px-4 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest font-poppins border"
                        :class="
                          out.type === 'FINISHED'
                            ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                            : 'bg-rose-500/10 text-rose-500 border-rose-500/20'
                        "
                      >
                        {{ out.type.replace('_', ' ') }}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div
            class="bg-slate-900 p-10 rounded-2xl shadow-3xl relative overflow-hidden border border-white/5"
          >
            <div
              class="absolute bottom-0 right-0 w-64 h-64 bg-amani-accent/10 rounded-full blur-3xl -mr-32 -mb-32"
            ></div>
            <div class="flex justify-between items-center mb-10">
              <h3
                class="text-[11px] font-black uppercase tracking-[0.3em] text-white/30 font-poppins"
              >
                C.R.I Théorique Global
              </h3>
              <div
                class="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center border border-white/10"
              >
                <Calculator class="w-6 h-6 text-amani-accent" />
              </div>
            </div>

            <div class="flex flex-col md:flex-row justify-between items-end gap-10">
              <div class="space-y-2">
                <div class="flex items-end gap-3">
                  <span
                    class="text-6xl font-black text-white font-poppins tracking-tighter leading-none"
                    >{{ latestOF.total_theoretical_cost.toLocaleString() }}</span
                  >
                  <span class="text-2xl font-black text-amani-accent mb-1.5 font-poppins">$</span>
                </div>
                <p
                  class="text-[10px] text-white/20 font-black uppercase tracking-widest font-poppins"
                >
                  Total pour le lot complet
                </p>
              </div>

              <div
                class="text-right p-6 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md"
              >
                <div class="flex items-end justify-end gap-2 mb-1">
                  <span
                    class="text-3xl font-black text-amani-accent font-poppins tracking-tighter leading-none"
                  >
                    {{
                      (latestOF.total_theoretical_cost / latestOF.quantity).toLocaleString(
                        undefined,
                        { minimumFractionDigits: 2 },
                      )
                    }}
                  </span>
                  <span class="text-sm font-black text-white mb-1 font-poppins">$</span>
                </div>
                <p
                  class="text-[9px] text-white/30 font-black uppercase tracking-widest font-poppins"
                >
                  Coût Unitaire Industriel
                </p>
              </div>
            </div>
          </div>

          <div class="flex gap-6">
            <button
              @click="previsualiserOF"
              class="flex-1 py-5 bg-amani-primary text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all font-poppins flex items-center justify-center gap-3"
            >
              <Printer class="w-4 h-4" /> Prévisualiser / Imprimer l'OF
            </button>
            <button
              class="flex-1 py-5 bg-sky-500 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-sky-500/20 hover:scale-105 transition-all font-poppins flex items-center justify-center gap-3"
            >
              <Share2 class="w-4 h-4" /> Diffuser à l'Atelier
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Produits à produire -->
    <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-white dark:border-slate-800 shadow overflow-hidden">
      <div class="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3 bg-slate-50/50 dark:bg-slate-950/50">
        <div class="w-8 h-8 bg-amani-primary text-white rounded-lg flex items-center justify-center shadow">
          <Package class="w-4 h-4" />
        </div>
        <h4 class="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 font-poppins">Produits à produire &amp; quantités</h4>
      </div>
      <div class="overflow-x-auto custom-scrollbar">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="text-slate-400 text-[8px] font-black uppercase tracking-widest bg-slate-50/20 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-800 font-poppins">
              <th class="p-3">Produit</th>
              <th class="p-3">Réf.</th>
              <th class="p-3 text-right">Quantité à produire</th>
              <th class="p-3 text-right">Priorité</th>
              <th class="p-3 text-right">Date butoir</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
            <tr v-for="p in productionsAPrevoir" :key="p.ref" class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all">
              <td class="p-3">
                <p class="text-xs font-black text-slate-900 dark:text-white font-poppins">{{ p.name }}</p>
              </td>
              <td class="p-3">
                <span class="text-[8px] font-black text-slate-400 font-poppins">{{ p.ref }}</span>
              </td>
              <td class="p-3 text-right">
                <span class="text-xs font-black font-poppins text-slate-900 dark:text-white">{{ p.qty }}</span>
              </td>
              <td class="p-3 text-right">
                <span :class="p.priority === 'Haute' ? 'text-rose-500 bg-rose-500/10 border-rose-500/20' : p.priority === 'Moyenne' ? 'text-amber-500 bg-amber-500/10 border-amber-500/20' : 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20'" class="px-2 py-0.5 rounded-lg text-[7px] font-black uppercase tracking-widest border">
                  {{ p.priority }}
                </span>
              </td>
              <td class="p-3 text-right text-[8px] font-black text-slate-400 font-poppins">{{ p.deadline }}</td>
            </tr>
            <tr v-if="productionsAPrevoir.length === 0">
              <td colspan="5" class="p-6 text-center text-[8px] text-slate-300 font-black uppercase tracking-widest font-poppins">Aucune production planifiée</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Productions à faire -->
    <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-white dark:border-slate-800 shadow overflow-hidden">
      <div class="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-950/50">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 bg-emerald-600 text-white rounded-lg flex items-center justify-center shadow">
            <ListChecks class="w-4 h-4" />
          </div>
          <h4 class="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 font-poppins">Productions à faire</h4>
        </div>
        <span class="text-[8px] font-black text-slate-400 font-poppins bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-lg">{{ productionsAFaire.length }} ordre(s)</span>
      </div>
      <div class="overflow-x-auto custom-scrollbar">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="text-slate-400 text-[8px] font-black uppercase tracking-widest bg-slate-50/20 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-800 font-poppins">
              <th class="p-3">Ordre</th>
              <th class="p-3">Produit</th>
              <th class="p-3 text-right">Qté</th>
              <th class="p-3">Statut</th>
              <th class="p-3">Début</th>
              <th class="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
            <tr v-for="o in productionsAFaire" :key="o.id" class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all">
              <td class="p-3">
                <span class="text-xs font-black text-slate-900 dark:text-white font-poppins">{{ o.id }}</span>
              </td>
              <td class="p-3">
                <p class="text-xs font-black text-slate-800 dark:text-white font-poppins">{{ o.product }}</p>
                <p class="text-[7px] font-black text-slate-400 font-poppins">{{ o.ref }}</p>
              </td>
              <td class="p-3 text-right text-xs font-black font-poppins text-slate-900 dark:text-white">{{ o.qty }}</td>
              <td class="p-3">
                <span :class="o.status === 'En attente' ? 'bg-slate-500/10 text-slate-500 border-slate-500/20' : o.status === 'En cours' ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'" class="px-2 py-0.5 rounded-lg text-[7px] font-black uppercase tracking-widest border whitespace-nowrap">
                  {{ o.status }}
                </span>
              </td>
              <td class="p-3 text-[8px] font-black text-slate-400 font-poppins">{{ o.start }}</td>
              <td class="p-3 text-right">
                <button class="px-3 py-1.5 bg-amani-primary/10 text-amani-primary rounded-lg text-[7px] font-black uppercase tracking-widest hover:bg-amani-primary hover:text-white transition-all border border-amani-primary/20 font-poppins">
                  Démarrer
                </button>
              </td>
            </tr>
            <tr v-if="productionsAFaire.length === 0">
              <td colspan="6" class="p-6 text-center text-[8px] text-slate-300 font-black uppercase tracking-widest font-poppins">Aucun ordre en attente</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Procédures par produit -->
    <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-white dark:border-slate-800 shadow overflow-hidden">
      <div class="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3 bg-slate-50/50 dark:bg-slate-950/50">
        <div class="w-8 h-8 bg-amber-600 text-white rounded-lg flex items-center justify-center shadow">
          <FileText class="w-4 h-4" />
        </div>
        <h4 class="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 font-poppins">Procédures par produit — {{ latestOF?.product_name || '—' }}</h4>
      </div>
      <div class="overflow-x-auto custom-scrollbar">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="text-slate-400 text-[8px] font-black uppercase tracking-widest bg-slate-50/20 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-800 font-poppins">
              <th class="p-3">Opération</th>
              <th class="p-3">Centre</th>
              <th class="p-3 text-right">Tps std (min)</th>
              <th class="p-3 text-right">Coût estimé</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
            <tr v-for="proc in procedures" :key="proc.id" class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all">
              <td class="p-3">
                <p class="text-xs font-black text-slate-800 dark:text-white font-poppins">{{ proc.name }}</p>
              </td>
              <td class="p-3">
                <span class="text-[8px] font-black text-slate-400 font-poppins">{{ proc.workCenter }}</span>
              </td>
              <td class="p-3 text-right text-xs font-black font-poppins text-slate-900 dark:text-white">{{ proc.stdTime }}</td>
              <td class="p-3 text-right text-xs font-black font-poppins text-slate-900 dark:text-white">{{ proc.cost.toFixed(2) }} €</td>
            </tr>
            <tr v-if="procedures.length === 0">
              <td colspan="4" class="p-6 text-center text-[8px] text-slate-300 font-black uppercase tracking-widest font-poppins">Aucune procédure — générez un OF pour voir les opérations</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Procédures par production -->
    <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-white dark:border-slate-800 shadow overflow-hidden">
      <div class="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3 bg-slate-50/50 dark:bg-slate-950/50">
        <div class="w-8 h-8 bg-violet-600 text-white rounded-lg flex items-center justify-center shadow">
          <ClipboardList class="w-4 h-4" />
        </div>
        <h4 class="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 font-poppins">Procédures par production</h4>
      </div>
      <div class="overflow-x-auto custom-scrollbar">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="text-slate-400 text-[8px] font-black uppercase tracking-widest bg-slate-50/20 dark:bg-slate-950/20 border-b border-slate-100 dark:border-slate-800 font-poppins">
              <th class="p-3">Ordre</th>
              <th class="p-3">Étape</th>
              <th class="p-3">Centre</th>
              <th class="p-3">Opérateur</th>
              <th class="p-3 text-right">Durée</th>
              <th class="p-3 text-right">Statut</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
            <tr v-for="step in proceduresParProduction" :key="step.id" class="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all">
              <td class="p-3">
                <span class="text-[8px] font-black text-slate-400 font-poppins">{{ step.orderRef }}</span>
              </td>
              <td class="p-3">
                <p class="text-xs font-black text-slate-800 dark:text-white font-poppins">{{ step.etape }}</p>
              </td>
              <td class="p-3">
                <span class="text-[8px] font-black text-slate-400 font-poppins">{{ step.center }}</span>
              </td>
              <td class="p-3">
                <span class="text-[8px] font-black text-slate-400 font-poppins">{{ step.operator || '—' }}</span>
              </td>
              <td class="p-3 text-right text-xs font-black font-poppins text-slate-900 dark:text-white">{{ step.duration }} min</td>
              <td class="p-3 text-right">
                <span :class="step.status === 'Fait' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : step.status === 'En cours' ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' : 'bg-slate-500/10 text-slate-500 border-slate-500/20'" class="px-2 py-0.5 rounded-lg text-[7px] font-black uppercase tracking-widest border whitespace-nowrap">
                  {{ step.status }}
                </span>
              </td>
            </tr>
            <tr v-if="proceduresParProduction.length === 0">
              <td colspan="6" class="p-6 text-center text-[8px] text-slate-300 font-black uppercase tracking-widest font-poppins">Aucune procédure en cours</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- MODAL DE PRÉVISUALISATION -->
    <Modal v-if="showApercu" @close="showApercu = false">
      <template #body>
        <div
          class="bg-white text-slate-900 w-full max-w-[1100px] h-[90vh] flex flex-col rounded-xl shadow-3xl overflow-hidden print:rounded-none relative animate-in zoom-in-95 duration-300 font-inter"
        >
          <header
            class="p-8 bg-slate-900 text-white flex justify-between items-center shrink-0 print:hidden"
          >
            <div class="flex items-center gap-6">
              <div
                class="w-14 h-14 bg-amani-primary rounded-xl flex items-center justify-center shadow-2xl"
              >
                <FileText class="w-7 h-7" />
              </div>
              <div>
                <h2 class="text-2xl font-black uppercase tracking-tighter font-poppins">
                  Documentation
                </h2>
                <p class="text-[10px] text-white/40 uppercase font-black tracking-widest mt-1">
                  Génération de flux industriel
                </p>
              </div>
            </div>
            <div class="flex items-center gap-4">
              <button
                @click="window.print()"
                class="bg-amani-primary text-white px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white hover:text-amani-primary transition-all flex items-center gap-3 shadow-xl"
              >
                <Printer class="w-5 h-5" /> Imprimer
              </button>
              <button
                @click="showApercu = false"
                class="w-14 h-14 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center transition-all"
              >
                <X class="w-6 h-6" />
              </button>
            </div>
          </header>

          <div
            class="flex-1 overflow-y-auto p-12 bg-slate-100 custom-scrollbar print:bg-white print:p-0"
          >
            <div
              class="max-w-[800px] mx-auto bg-white shadow-3xl p-12 rounded-xl print:shadow-none print:rounded-none"
            >
              <DynamicDocPreview
                :isOpen="showApercu"
                :templateId="currentDocType"
                :documentData="mappedDocData"
              />
            </div>
          </div>
        </div>
      </template>
    </Modal>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import {
  PlusCircle,
  Calculator,
  Factory,
  Box,
  ChevronDown,
  Calendar,
  Hash,
  PlayCircle,
  BadgeCheck,
  CalendarClock,
  Database,
  PackageCheck,
  PackageSearch,
  Printer,
  Share2,
  FileText,
  X,
  Package,
  ListChecks,
  ClipboardList,
} from 'lucide-vue-next'
import Modal from '@/components/profile/Modal.vue'
import DynamicDocPreview from '@/components/logistics/DynamicDocPreview.vue'
import { useDocumentsStore } from '@/composables/useDocumentsStore'

// Mock DB for BOM/Routing
const bomDatabase = ref({
  'P-FIN-Z': {
    product_ref: 'P-FIN-Z',
    product_name: 'Produit Fini Z Deluxe',
    operations: [
      {
        id: 1,
        work_center: 'Centre Découpe',
        description: 'Préparation des matériaux',
        std_time: 20,
        components_consumed: [
          { ref: 'MAT-001', description: 'Matière X', quantity: 1.5, unit: 'Kg', unit_cost: 10 },
        ],
        charges: [{ label: 'Électricité Ligne 1', montant: 5, type: 'DIRECT', mode: 'UNITAIRE' }],
        outputs: [{ ref: 'SEMI-Z1', quantity: 1, unit: 'Pce', type: 'SEMI_FINISHED' }],
      },
      {
        id: 2,
        work_center: 'Centre Soudure',
        description: 'Assemblage du châssis',
        std_time: 45,
        components_consumed: [
          { ref: 'COMP-62', description: 'Vis M8', quantity: 12, unit: 'Pce', unit_cost: 0.5 },
        ],
        charges: [
          {
            label: 'Soudure Sous-traitée',
            montant: 15,
            type: 'SOUS',
            mode: 'UNITAIRE',
            provider: 'MetalWorks Inc',
          },
        ],
        outputs: [
          { ref: 'P-FIN-Z', quantity: 1, unit: 'Pce', type: 'FINISHED' },
          { ref: 'DECHET-METAL', quantity: 0.1, unit: 'Kg', type: 'WASTE' },
        ],
      },
    ],
  },
  'P-FIN-A': {
    product_ref: 'P-FIN-A',
    product_name: 'Produit Fini A Standard',
    operations: [
      {
        id: 1,
        work_center: 'Ligne A',
        description: 'Injection plastique',
        std_time: 15,
        components_consumed: [
          {
            ref: 'PLAS-G',
            description: 'Granulés Plastiques',
            quantity: 0.5,
            unit: 'Kg',
            unit_cost: 4,
          },
        ],
        charges: [],
        outputs: [{ ref: 'P-FIN-A', quantity: 1, unit: 'Pce', type: 'FINISHED' }],
      },
    ],
  },
})

const mockProducts = ref([
  { ref: 'P-FIN-Z', name: 'Produit Fini Z Deluxe' },
  { ref: 'P-FIN-A', name: 'Produit Fini A Standard' },
])

const productionsAPrevoir = ref([
  { name: 'Produit Fini Z Deluxe', ref: 'P-FIN-Z', qty: 500, priority: 'Haute', deadline: '2026-07-15' },
  { name: 'Produit Fini A Standard', ref: 'P-FIN-A', qty: 1200, priority: 'Moyenne', deadline: '2026-07-30' },
  { name: 'Support Métallique Renforcé', ref: 'SM-R-02', qty: 300, priority: 'Basse', deadline: '2026-08-10' },
  { name: 'Module Électronique V3', ref: 'ME-V3', qty: 80, priority: 'Haute', deadline: '2026-07-05' },
])

const procedures = computed(() => {
  const bomData = latestOF.value ? bomDatabase.value[latestOF.value.product_ref] : null
  if (!bomData) return []
  return bomData.operations.map((op) => ({
    id: op.id,
    name: op.description,
    workCenter: op.work_center,
    stdTime: op.std_time,
    cost: calculateOperationCost(op),
  }))
})

function calculateOperationCost(op) {
  if (!op) return 0
  const componentsCost = op.components_consumed.reduce((acc, comp) => acc + (comp.quantity * (comp.unit_cost || 0)), 0)
  const chargesCost = op.charges.reduce((acc, charge) => {
    const mainQty = op.outputs?.length > 0 ? op.outputs[0].quantity : 1
    return acc + (charge.mode === 'UNITAIRE' ? charge.montant * mainQty : (charge.montant || 0))
  }, 0)
  return componentsCost + chargesCost
}

const productionsAFaire = ref([
  { id: 'OF-2026-201', product: 'Produit Fini Z Deluxe', ref: 'P-FIN-Z', qty: 500, status: 'En attente', start: '2026-07-10' },
  { id: 'OF-2026-202', product: 'Support Métallique Renforcé', ref: 'SM-R-02', qty: 300, status: 'En attente', start: '2026-07-15' },
  { id: 'OF-2026-203', product: 'Produit Fini A Standard', ref: 'P-FIN-A', qty: 1200, status: 'En cours', start: '2026-06-20' },
])

const proceduresParProduction = ref([
  { id: 1, orderRef: 'OF-2026-201', etape: 'Préparation des matériaux', center: 'Centre Découpe', operator: 'Ahmed B.', duration: 20, status: 'En attente' },
  { id: 2, orderRef: 'OF-2026-201', etape: 'Assemblage du châssis', center: 'Centre Soudure', operator: null, duration: 45, status: 'En attente' },
  { id: 3, orderRef: 'OF-2026-203', etape: 'Injection plastique', center: 'Ligne A', operator: 'Sara K.', duration: 15, status: 'Fait' },
  { id: 4, orderRef: 'OF-2026-203', etape: 'Contrôle qualité', center: 'Labo QA', operator: null, duration: 10, status: 'En cours' },
])

const showApercu = ref(false)
const docToPreview = ref(null)
const currentDocType = ref('ordre_fabrication')

const mappedDocData = computed(() => {
  if (!latestOF.value) return null
  return {
    num_of: latestOF.value.ref,
    reference: latestOF.value.ref, // Pour l'en-tête standard
    date: new Date().toLocaleDateString('fr-FR'),
    date_lancement: latestOF.value.scheduled_start,
    produit: latestOF.value.product_name,
    quantite_prevue: latestOF.value.quantity,
    unite: 'PCS',
    atelier: 'Ligne de Production A1',
    composants: latestOF.value.material_needs.map((m) => ({
      reference: m.ref,
      designation: m.description,
      quantite_requise: m.total_quantity,
      unite: m.unit,
    })),
    instructions: 'Vérifier la conformité des tolérances avant assemblage final.',
    date_fin_prevue: latestOF.value.scheduled_end,
  }
})

const form = ref({
  product_ref: '',
  quantity: 100,
  required_date: new Date().toISOString().split('T')[0],
})

const latestOF = ref(null)
const ofCounter = ref(200)

const isFormValid = computed(() => form.value.product_ref !== '' && form.value.quantity > 0)

function previsualiserOF() {
  if (!latestOF.value) return
  showApercu.value = true
}

function generateOF() {
  const ref = form.value.product_ref
  const bomData = bomDatabase.value[ref]
  if (!bomData) return

  const totalTimeMinutes =
    bomData.operations.reduce((sum, op) => sum + op.std_time, 0) * form.value.quantity
  const daysRequired = Math.ceil(totalTimeMinutes / 480)
  const today = new Date()
  const endDate = new Date(today)
  endDate.setDate(today.getDate() + daysRequired)

  const allMaterials = {}
  const allOutputs = {}
  let totalCost = 0

  bomData.operations.forEach((op) => {
    op.components_consumed.forEach((comp) => {
      if (!allMaterials[comp.ref]) allMaterials[comp.ref] = { ...comp, total_quantity: 0 }
      allMaterials[comp.ref].total_quantity += comp.quantity * form.value.quantity
      totalCost += comp.quantity * form.value.quantity * (comp.unit_cost || 0)
    })
    op.charges.forEach(
      (c) => (totalCost += c.mode === 'UNITAIRE' ? c.montant * form.value.quantity : c.montant),
    )
    op.outputs.forEach((out) => {
      if (!allOutputs[out.ref]) allOutputs[out.ref] = { ...out, total_quantity: 0 }
      allOutputs[out.ref].total_quantity += out.quantity * form.value.quantity
    })
  })

  ofCounter.value++
  latestOF.value = {
    ref: `OF-2026-${ofCounter.value}`,
    product_name: bomData.product_name,
    quantity: form.value.quantity,
    status: 'Planifié',
    scheduled_start: today.toISOString().split('T')[0],
    scheduled_end: endDate.toISOString().split('T')[0],
    total_production_time: totalTimeMinutes,
    material_needs: Object.values(allMaterials),
    expected_outputs: Object.values(allOutputs),
    total_theoretical_cost: totalCost,
  }
  alert(`Ordre de Fabrication ${latestOF.value.ref} généré avec succès.`)
}
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
  height: 6px;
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
