<template>
  <div
    class="flex h-screen w-full bg-slate-50/50 dark:bg-slate-950 font-inter overflow-hidden text-slate-900 dark:text-slate-100 animate-in fade-in duration-700"
  >
    <!-- SIDEBAR: SITES & ACTIFS -->
    <aside
      class="w-80 bg-amani-primary text-white flex flex-col shadow-[10px_0_50px_rgba(23,34,82,0.1)] z-50 print:hidden relative overflow-hidden"
    >
      <div class="absolute top-0 left-0 w-full h-full pointer-events-none opacity-5">
        <div class="absolute -top-6 -left-20 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        <div
          class="absolute bottom-20 right-10 w-40 h-40 bg-amani-accent rounded-full blur-3xl"
        ></div>
      </div>

      <div
        class="p-6 border-b border-white/10 bg-white/5 backdrop-blur-md flex items-center gap-4 relative z-10"
      >
        <div
          class="w-12 h-12 bg-white text-amani-primary rounded-xl flex items-center justify-center shadow-2xl font-black text-xl rotate-3 group-hover:rotate-0 transition-transform"
        >
          <Package class="w-6 h-6" />
        </div>
        <div>
          <h2 class="text-xl font-black font-poppins tracking-tighter uppercase leading-none">
            Amani <span class="text-amani-accent">Stock</span>
          </h2>
          <p class="text-[8px] font-black uppercase tracking-[0.3em] opacity-40 mt-1">
            Terminal Immobilier
          </p>
        </div>
      </div>

      <div class="flex-1 overflow-y-auto p-4 space-y-3 relative z-10 scrollbar-hide">
        <p class="text-[9px] font-black text-white/30 uppercase px-4 py-4 tracking-[0.4em]">
          Points de Stockage Stratégiques
        </p>
        <div
          v-for="immo in immobiliers"
          :key="immo.id"
          @click="selectImmo(immo)"
          :class="
            immoActive?.id === immo.id
              ? 'bg-white text-amani-primary shadow-[0_20px_40px_rgba(0,0,0,0.2)] scale-[1.02]'
              : 'hover:bg-white/5 text-white/60'
          "
          class="p-6 rounded-xl cursor-pointer transition-all duration-500 flex items-center gap-5 group relative overflow-hidden border border-transparent"
          :style="immoActive?.id === immo.id ? '' : 'border-color: rgba(255,255,255,0.05)'"
        >
          <div
            v-if="immoActive?.id === immo.id"
            class="absolute -right-2 -top-2 w-12 h-12 bg-amani-accent/10 rounded-full blur-xl"
          ></div>
          <div
            class="text-2xl group-hover:scale-125 transition-transform duration-500 bg-white/10 p-2 rounded-xl"
          >
            <component :is="immo.type === 'FIXE' ? Building2 : Truck" class="w-6 h-6" />
          </div>
          <div>
            <div class="font-black text-xs uppercase tracking-tight">{{ immo.nom }}</div>
            <div class="text-[9px] font-mono opacity-40 mt-1 tracking-widest">
              {{ immo.matricule }}
            </div>
          </div>
        </div>
      </div>

      <div class="p-6 border-t border-white/10 bg-white/5 text-center relative z-10">
        <p class="text-[9px] font-black uppercase text-white/20 tracking-widest">
          Amani Vision ERP — v4.2
        </p>
      </div>
    </aside>

    <!-- MAIN CONTENT -->
    <div class="flex-1 flex flex-col overflow-hidden relative">
      <div class="absolute inset-0 bg-slate-50/50 dark:bg-slate-950 pointer-events-none"></div>

      <!-- TOP HEADER -->
      <header
        class="h-32 bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl border-b border-white dark:border-slate-800 flex items-center justify-between px-12 shadow-sm print:hidden relative z-20"
      >
        <div class="flex items-center gap-6">
          <div class="w-1 h-12 bg-amani-accent rounded-xl"></div>
          <div>
            <h1
              class="text-3xl font-black font-poppins text-amani-primary dark:text-white uppercase tracking-tighter leading-none"
            >
              {{ immoActive?.nom }}
            </h1>
            <div class="flex items-center gap-2 mt-2">
              <div
                class="w-2 h-2 bg-emerald-500 rounded-xl animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]"
              ></div>
              <span class="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]"
                >{{ immoActive?.matricule }} • Point Actif</span
              >
            </div>
          </div>
        </div>
        <div class="flex gap-4">
          <button
            @click="ouvrirMouvement('ENTREE')"
            class="px-8 py-5 bg-amani-primary text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-amani-primary/20 hover:bg-amani-primary/90 hover:-translate-y-1 transition-all active:scale-95 flex items-center gap-3"
          >
            <ArrowDownLeft class="w-4 h-4 text-amani-accent" /> Entrée Flux
          </button>
          <button
            @click="ouvrirMouvement('SORTIE')"
            class="px-8 py-5 bg-amani-accent text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-amani-accent/20 hover:bg-amani-accent/90 hover:-translate-y-1 transition-all active:scale-95 flex items-center gap-3"
          >
            <ArrowUpRight class="w-4 h-4" /> Sortie Transfert
          </button>
        </div>
      </header>

      <!-- MAIN SCROLLABLE -->
      <main class="flex-1 overflow-y-auto p-4 scrollbar-hide relative z-10">
        <!-- DASHBOARD VIEW -->
        <div
          v-if="!articleDetails"
          class="space-y-16 animate-in slide-in-from-bottom-8 duration-1000"
        >
          <!-- STOCK GRID -->
          <section>
            <div class="flex items-center gap-4 p-2 mb-5">
              <LayoutGrid class="w-5 h-5 text-amani-accent" />
              <h3 class="text-xs font-black text-slate-400 uppercase tracking-[0.4em]">
                Inventaire des Ressources en Position
              </h3>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div
                v-for="item in filteredItems"
                :key="item.id"
                @click="ouvrirHistoriqueProduit(item)"
                class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-md p-4 rounded-xl border border-white dark:border-slate-800 shadow-xl hover:shadow-2xl hover:border-amani-primary/30 transition-all duration-500 cursor-pointer group relative overflow-hidden"
              >
                <div
                  class="absolute -right-2 -top-2 w-20 h-20 bg-amani-primary/5 rounded-full group-hover:scale-150 transition-transform duration-700"
                ></div>

                <div class="flex justify-between items-start mb-8 relative z-10">
                  <div
                    :class="
                      item.type === 'PRODUIT'
                        ? 'bg-amani-primary/5 text-amani-primary dark:text-blue-400'
                        : 'bg-amani-accent/5 text-amani-accent'
                    "
                    class="w-14 h-14 rounded-xl flex items-center justify-center text-2xl group-hover:rotate-12 transition-transform duration-500 border border-white dark:border-slate-800 shadow-inner"
                  >
                    <component :is="item.type === 'PRODUIT' ? Boxes : Settings" class="w-7 h-7" />
                  </div>
                  <span
                    class="text-[9px] font-black bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-xl uppercase text-slate-500 tracking-widest border border-slate-200/50"
                    >{{ item.type }}</span
                  >
                </div>

                <h4
                  class="font-black text-amani-primary dark:text-white uppercase text-xs tracking-tight mb-1 truncate leading-none"
                >
                  {{ item.nom }}
                </h4>
                <p class="text-[8px] font-black text-slate-300 uppercase tracking-widest mb-6">
                  SKU: {{ item.ref }}
                </p>

                <div
                  class="flex justify-between items-end border-t border-slate-50 dark:border-slate-800 pt-6 relative z-10"
                >
                  <div>
                    <p class="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">
                      Balance Disponible
                    </p>
                    <span
                      class="text-3xl font-black text-slate-900 dark:text-white tracking-tighter tabular-nums"
                      >{{ item.stock.toLocaleString() }}</span
                    >
                  </div>
                  <div
                    class="w-10 h-10 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-center group-hover:bg-amani-primary group-hover:text-white transition-all shadow-sm"
                  >
                    <ArrowRight class="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- DOCUMENTS LIST -->
          <section class="animate-in slide-in-from-bottom-12 duration-1000 delay-200">
            <div class="flex items-center gap-4 mb-10 ml-4">
              <FileCheck2 class="w-5 h-5 text-amani-accent" />
              <h3 class="text-xs font-black text-slate-400 uppercase tracking-[0.4em]">
                Historique des Manifestes & Documents Techniques
              </h3>
            </div>
            <div
              class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 overflow-hidden shadow-2xl"
            >
              <table class="w-full text-left border-separate border-spacing-0">
                <thead
                  class="bg-slate-50/50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]"
                >
                  <tr>
                    <th class="px-10 py-8">Horodatage Flux</th>
                    <th class="px-10 py-8">Nature du Document</th>
                    <th class="px-10 py-8">Référence ID</th>
                    <th class="px-10 py-8">Tiers Export/Import</th>
                    <th class="px-10 py-8 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody
                  class="text-[11px] font-black uppercase text-slate-700 dark:text-slate-300 divide-y divide-slate-50 dark:divide-slate-800"
                >
                  <tr
                    v-for="doc in transactionsGrouped"
                    :key="doc.refDoc"
                    class="group hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-all duration-300"
                  >
                    <td class="px-10 py-8 font-mono text-slate-400 tracking-tighter">
                      {{ doc.date }}
                    </td>
                    <td class="px-10 py-8 font-black text-amani-primary dark:text-white">
                      {{ doc.docType }}
                    </td>
                    <td
                      class="px-10 py-8 font-mono text-amani-primary bg-amani-primary/10 dark:bg-indigo-900/10 tracking-widest"
                    >
                      #{{ doc.refDoc }}
                    </td>
                    <td
                      class="px-10 py-8 text-slate-500 group-hover:text-amani-accent transition-colors"
                    >
                      {{ doc.tiers }}
                    </td>
                    <td class="px-10 py-8 text-right">
                      <button
                        @click="afficherDocument(doc)"
                        class="bg-amani-primary hover:bg-amani-primary/90 text-white px-6 py-3 rounded-xl text-[9px] font-black uppercase tracking-[0.3em] shadow-xl shadow-amani-primary/20 hover:-translate-y-1 transition-all active:scale-95 flex items-center gap-2 ml-auto"
                      >
                        <Printer class="w-3.5 h-3.5" /> Manifeste
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
              <div v-if="!transactionsGrouped.length" class="py-24 text-center">
                <Search class="w-16 h-16 text-slate-100 dark:text-slate-800 mx-auto mb-6" />
                <p class="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em]">
                  Aucune archive transactionnelle détectée
                </p>
              </div>
            </div>
          </section>
        </div>

        <!-- DETAILS VIEW (FICHE D'ARTICLE) -->
        <div v-else class="space-y-10 animate-in slide-in-from-right duration-700">
          <div
            class="flex justify-between items-center bg-white/40 dark:bg-slate-900/40 backdrop-blur-md p-4 rounded-xl border border-white dark:border-slate-800 shadow-xl"
          >
            <button
              @click="articleDetails = null"
              class="px-8 py-4 bg-white dark:bg-slate-800 text-amani-primary dark:text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:shadow-xl transition-all border border-slate-100 dark:border-slate-700 flex items-center gap-3"
            >
              <ArrowLeft class="w-4 h-4" /> Retour au Dashboard
            </button>
            <h2
              class="text-2xl font-black uppercase font-poppins text-amani-primary dark:text-white tracking-tighter"
            >
              Fiche Analytique : <span class="text-amani-accent">{{ articleDetails.nom }}</span>
            </h2>
          </div>

          <div
            class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-[0_50px_100px_-20px_rgba(23,34,82,0.2)] overflow-hidden"
          >
            <div
              class="p-6 bg-amani-primary text-white flex justify-between items-center relative overflow-hidden group"
            >
              <div
                class="absolute -right-10 -bottom-10 w-64 h-64 bg-white/5 rounded-full group-hover:scale-150 transition-transform duration-1000"
              ></div>
              <div class="relative z-10">
                <p class="text-[10px] font-black opacity-40 uppercase tracking-[0.4em] mb-4">
                  Balance en Position Opérationnelle
                </p>
                <p class="text-7xl font-black tracking-tighter drop-shadow-2xl tabular-nums">
                  {{ articleDetails.stock.toLocaleString() }}
                  <span class="text-xl inline-block -translate-y-6 opacity-30">{{
                    articleDetails.unite
                  }}</span>
                </p>
              </div>
              <div
                class="text-right relative z-10 bg-white/10 p-4 rounded-xl border border-white/10 backdrop-blur-sm"
              >
                <p
                  class="text-[10px] font-black opacity-40 uppercase tracking-widest mb-2 text-center underline underline-offset-4 decoration-amani-accent/50"
                >
                  Code Identifiant SKU
                </p>
                <p
                  class="font-mono text-3xl font-black text-amani-accent tracking-widest drop-shadow-lg text-center"
                >
                  {{ articleDetails.ref }}
                </p>
              </div>
            </div>

            <div class="overflow-x-auto scrollbar-hide">
              <table class="w-full text-left border-separate border-spacing-0">
                <thead
                  class="bg-slate-50/50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 text-[10px] font-black text-slate-400 uppercase tracking-widest"
                >
                  <tr>
                    <th class="px-10 py-8">Timeline Flux</th>
                    <th class="px-10 py-8">Nature du Document Audit</th>
                    <th class="px-10 py-8 text-center">Référence ISO</th>
                    <th class="px-10 py-8 text-right">Variation Delta</th>
                    <th class="px-10 py-8 text-right bg-amani-primary/5">Solde Cumulé</th>
                  </tr>
                </thead>
                <tbody
                  class="text-[11px] font-black uppercase text-slate-700 dark:text-slate-300 divide-y divide-slate-50 dark:divide-slate-800"
                >
                  <tr
                    v-for="t in filtrerHistoriqueProduit"
                    :key="t.id"
                    class="group border-b border-slate-50 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all cursor-pointer"
                    @click="trouverEtAfficherDoc(t.refDoc)"
                  >
                    <td class="px-10 py-8 font-mono text-slate-400 tracking-tighter">
                      {{ t.date }}
                    </td>
                    <td class="px-10 py-8">
                      <span class="text-amani-primary dark:text-white block mb-1 font-poppins">{{
                        t.docType
                      }}</span>
                      <span class="text-[8px] text-slate-400">Direction : {{ t.tiers }}</span>
                    </td>
                    <td
                      class="px-10 py-8 text-center font-mono text-amani-primary bg-amani-primary/5 tracking-widest underline decoration-amani-accent/30"
                    >
                      #{{ t.refDoc }}
                    </td>
                    <td
                      class="px-10 py-8 text-right"
                      :class="t.type === 'ENTREE' ? 'text-emerald-500' : 'text-amani-accent'"
                    >
                      <span class="text-lg tabular-nums"
                        >{{ t.type === 'ENTREE' ? '+' : '-' }} {{ t.qte }}</span
                      >
                    </td>
                    <td
                      class="px-10 py-8 text-right bg-amani-primary/5 font-black text-xl tabular-nums tracking-tighter text-amani-primary dark:text-blue-400"
                    >
                      {{ t.balanceCalculée }}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>

    <!-- MODAL: MOUVEMENT -->
    <div
      v-if="formMvt.ouvert"
      class="fixed inset-0 bg-slate-900/95 backdrop-blur-xl z-[100] flex items-center justify-center p-6 print:hidden animate-in fade-in duration-500"
    >
      <div
        class="bg-white dark:bg-slate-900 w-full max-w-5xl rounded-xl overflow-hidden shadow-[0_50px_150px_-20px_rgba(23,34,82,0.6)] flex flex-col max-h-[92vh] border border-white/20"
      >
        <div
          class="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-800/30"
        >
          <div class="flex items-center gap-6">
            <div class="w-2 h-14 bg-amani-accent rounded-xl"></div>
            <div>
              <h3
                class="text-3xl font-black font-poppins uppercase text-amani-primary dark:text-white tracking-tighter leading-none"
              >
                Protocole de
                <span
                  :class="formMvt.type === 'ENTREE' ? 'text-emerald-600' : 'text-amani-accent'"
                  >{{ formMvt.type }}</span
                >
              </h3>
              <p class="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mt-3">
                Génération de Manifeste Officiel
              </p>
            </div>
          </div>
          <button
            @click="formMvt.ouvert = false"
            class="w-16 h-16 bg-white dark:bg-slate-800 text-slate-400 hover:text-red-500 rounded-xl shadow-xl flex items-center justify-center transition-all hover:scale-110 active:scale-90 border border-slate-100 dark:border-slate-700"
          >
            <X class="w-8 h-8" />
          </button>
        </div>

        <div
          class="flex-1 overflow-y-auto p-6 grid grid-cols-1 lg:grid-cols-2 gap-6 scrollbar-hide"
        >
          <div class="space-y-5 animate-in slide-in-from-left-8 duration-700 font-black">
            <div class="space-y-3">
              <label class="text-[10px] uppercase text-slate-400 tracking-[0.3em] ml-2"
                >Standard de Document</label
              >
              <select
                v-model="formMvt.doc"
                class="w-full p-6 bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl font-black uppercase shadow-inner outline-none focus:border-amani-primary transition-all"
              >
                <option value="Interchange">Interchange Automatisé (Immo)</option>
                <option value="Lettre de Voiture">Lettre de Voiture (Transport)</option>
                <option value="Bon de Décapotage">Bon de Décapotage (Reception)</option>
              </select>
            </div>

            <div class="space-y-3">
              <label class="text-[10px] uppercase text-slate-400 tracking-[0.3em] ml-2"
                >Entité/Point Destinataire</label
              >
              <select
                v-model="formMvt.tiers"
                class="w-full p-6 bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl font-black uppercase shadow-inner outline-none focus:border-amani-primary transition-all"
              >
                <option v-for="immo in immobiliers" :key="immo.id" :value="immo.nom">
                  {{ immo.nom }}
                </option>
                <option value="CLIENT EXTERNE">CLIENT EXTERNE STRATÉGIQUE</option>
              </select>
            </div>

            <!-- PANIER INJECTION -->
            <div
              class="p-6 bg-amani-primary/5 dark:bg-amani-primary/20 rounded-xl space-y-6 border-2 border-white dark:border-slate-800 shadow-inner"
            >
              <h3
                class="text-[10px] font-black text-amani-primary dark:text-blue-300 uppercase tracking-[0.3em] flex items-center gap-3"
              >
                <div class="w-2 h-2 bg-amani-accent rounded-xl"></div>
                Chargements
              </h3>
              <div class="space-y-5">
                <select
                  v-model="tempItem.id"
                  class="w-full p-3 bg-white dark:bg-slate-900 rounded-xl font-black text-xs uppercase border-2 border-white dark:border-slate-800 shadow-sm focus:border-amani-primary outline-none"
                >
                  <option value="null" disabled>Sélectionner Article...</option>
                  <option v-for="item in filteredItems" :key="item.id" :value="item.id">
                    {{ item.nom }} [Dispo: {{ item.stock }}]
                  </option>
                </select>
                <div class="grid grid-cols-2 gap-4">
                  <input
                    v-model.number="tempItem.qte"
                    type="number"
                    placeholder="Quantité"
                    class="p-3 bg-white dark:bg-slate-900 rounded-xl font-black text-2xl tracking-tighter tabular-nums border-2 border-white dark:border-slate-800 shadow-sm focus:border-amani-primary outline-none"
                  />
                  <button
                    @click="ajouterAuPanier"
                    class="bg-amani-primary text-white rounded-xl font-black uppercase tracking-[0.4em] text-[10px] shadow-xl hover:bg-amani-accent transition-all active:scale-95"
                  >
                    Injecter
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div
            class="bg-slate-50/50 dark:bg-slate-800/30 rounded-xl p-6 flex flex-col border-4 border-white dark:border-slate-800 shadow-inner animate-in slide-in-from-right-8 duration-700 font-black"
          >
            <h4
              class="text-[11px] font-black text-slate-400 uppercase mb-8 tracking-[0.4em] text-center"
            >
              Manifeste de Chargement en cours
            </h4>
            <div class="flex-1 space-y-4 overflow-y-auto pr-2 scrollbar-hide">
              <TransitionGroup name="list">
                <div
                  v-for="(p, idx) in formMvt.panier"
                  :key="idx"
                  class="bg-white dark:bg-slate-900 p-6 rounded-xl flex justify-between items-center border border-slate-100 dark:border-slate-700 shadow-sm hover:translate-x-2 transition-all"
                >
                  <div>
                    <div
                      class="text-[11px] font-black text-amani-primary dark:text-white uppercase mb-1"
                    >
                      {{ p.nom }}
                    </div>
                    <div class="text-[9px] text-amani-accent font-mono tracking-widest">
                      SKU: {{ p.ref }}
                    </div>
                  </div>
                  <div class="flex items-center gap-6">
                    <span
                      class="text-2xl font-black text-amani-primary dark:text-blue-400 tabular-nums"
                      >{{ p.qte }}</span
                    >
                    <button
                      @click="formMvt.panier.splice(idx, 1)"
                      class="w-10 h-10 bg-red-50 dark:bg-red-950/20 text-red-500 rounded-xl flex items-center justify-center hover:bg-red-500 hover:text-white transition-all transform hover:rotate-90"
                    >
                      <X class="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </TransitionGroup>
              <div
                v-if="formMvt.panier.length === 0"
                class="flex flex-col items-center justify-center py-20 opacity-10"
              >
                <PackageOpen class="w-24 h-24 mb-4" />
                <p class="text-[10px] uppercase tracking-[0.5em]">Panier Vide</p>
              </div>
            </div>

            <!-- TOTAL BAR -->
            <div
              class="mt-8 p-6 bg-amani-primary text-white rounded-xl shadow-2xl flex justify-between items-center"
            >
              <span class="text-[10px] font-black uppercase tracking-widest opacity-50"
                >Total Items</span
              >
              <span class="text-2xl font-black tabular-nums"
                >{{ formMvt.panier.length }} Profils</span
              >
            </div>
          </div>
        </div>

        <div
          class="p-6 border-t border-slate-100 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md"
        >
          <button
            @click="validerMultiMouvement"
            :disabled="formMvt.panier.length === 0"
            class="w-full py-8 bg-amani-primary text-white rounded-xl font-black uppercase tracking-[0.5em] text-xs shadow-[0_30px_60px_-15px_rgba(23,34,82,0.4)] hover:bg-amani-primary/90 hover:-translate-y-2 transition-all active:scale-95 disabled:opacity-30 disabled:grayscale group/btn-v relative overflow-hidden"
          >
            <div
              class="absolute inset-0 bg-amani-accent translate-y-full group-hover/btn-v:translate-y-0 transition-transform duration-300 -z-10"
            ></div>
            Certifier le Manifeste & Synchroniser les Stocks
          </button>
        </div>
      </div>
    </div>

    <!-- PRINT PREVIEW (DOCUMENT) -->
    <div
      v-if="docActif"
      id="print-area"
      class="fixed inset-0 bg-slate-950/95 backdrop-blur-2xl z-[200] flex items-center justify-center p-6 overflow-y-auto print:static print:bg-white print:p-0"
    >
      <div
        class="bg-white w-[21cm] min-h-[29.7cm] shadow-[0_60px_120px_-20px_rgba(0,0,0,0.5)] p-6 flex flex-col relative print:shadow-none print:w-full print:m-0 print:p-6 animate-in zoom-in-95 duration-500"
      >
        <!-- LOGO & HEADER FROM DynamicDocPreview -->
        <div class="w-full flex items-center justify-between border-b-2 border-amani-primary pb-6 mb-8">
          <div class="flex gap-2 items-center">
            <img src="/top-elements.png" alt="" class="bg-red-500 w- h-6" />
            <div class="flex gap-2 items-center">
              <div class="w-12 h-12 bg-amani-primary rounded-full flex items-center justify-center">
                <h1 class="text-3xl font-black tracking-tighter uppercase text-white">AV</h1>
              </div>
              <div class="flex flex-col">
                <h1 class="text-2xl font-black tracking-tighter uppercase text-amani-primary">
                  AMANI VISION
                </h1>
                <p class="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-1">
                  Enterprise Resource Planning • Logistics
                </p>
              </div>
            </div>
          </div>
          <div class="text-[10px] text-gray-600 space-y-0.5 text-right font-black uppercase tracking-wider pr-4">
            <p>Tel: +243 000 000 000</p>
            <p>contact@amanivision.com</p>
            <p>RCCM: CD/KIN/RCCM/12-B-0000</p>
          </div>
        </div>

        <div class="flex justify-between items-start mb-12">
          <div class="space-y-6">
            <div class="space-y-4 pt-10">
              <div class="flex flex-col">
                <span
                  class="text-[8px] font-black text-amani-primary uppercase opacity-40 tracking-widest mb-1"
                  >Point d'Expédition / Origine</span
                >
                <span class="text-sm font-black uppercase">{{
                  docActif.type === 'SORTIE' ? immoActive.nom : docActif.tiers
                }}</span>
              </div>
              <div class="flex flex-col">
                <span
                  class="text-[8px] font-black text-amani-primary uppercase opacity-40 tracking-widest mb-1"
                  >Point de Réception / Cible</span
                >
                <span class="text-sm font-black uppercase text-amani-accent">{{
                  docActif.type === 'ENTREE' ? immoActive.nom : docActif.tiers
                }}</span>
              </div>
            </div>
          </div>
          <div class="flex flex-col items-end">
            <div
              class="text-3xl font-black font-poppins bg-amani-primary text-white px-10 py-4 uppercase shadow-2xl relative"
            >
              {{ docActif.docType }}
              <div class="absolute top-0 right-0 w-2 h-full bg-amani-accent"></div>
            </div>
            <div class="text-sm font-mono font-black mt-4 tracking-widest text-slate-400">
              ID: {{ docActif.refDoc }}
            </div>
            <div class="text-[9px] font-black text-slate-300 uppercase tracking-widest mt-1">
              {{ docActif.date }}
            </div>
            <div class="mt-8 p-3 border-2 border-slate-100 rounded-xl group transition-all">
              <img
                :src="`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${docActif.refDoc}`"
                class="w-32 h-32 grayscale hover:grayscale-0 transition-all opacity-80 group-hover:opacity-100"
              />
            </div>
          </div>
        </div>

        <div class="flex-1">
          <table class="w-full border-4 border-amani-primary text-xs">
            <thead class="bg-amani-primary text-white font-black font-poppins uppercase">
              <tr>
                <th class="p-6 text-left tracking-widest font-black">Spécification de l'Article</th>
                <th class="p-6 text-center tracking-widest font-black">Référence SKU</th>
                <th class="p-6 text-right tracking-widest font-black">Quantité (Unit.)</th>
              </tr>
            </thead>
            <tbody class="font-black uppercase">
              <tr v-for="p in docActif.items" :key="p.id" class="border-b-2 border-slate-100">
                <td class="p-6 text-amani-primary">{{ p.nom }}</td>
                <td class="p-6 text-center font-mono opacity-40">{{ p.ref }}</td>
                <td class="p-6 text-right text-2xl font-black tabular-nums">
                  {{ p.qte.toLocaleString() }}
                </td>
              </tr>
            </tbody>
          </table>

          <!-- FOOTER DETAILS -->
          <div
            class="mt-12 p-4 bg-slate-50 rounded-xl flex justify-between items-center border border-slate-100"
          >
            <div class="flex items-center gap-4">
              <Info class="w-6 h-6 text-amani-primary" />
              <p
                class="text-[9px] font-black uppercase text-slate-500 tracking-widest leading-relaxed"
              >
                Certification de transfert : l'acceptation de ce document<br />vaut pour passation
                de responsabilité entre les entités.
              </p>
            </div>
            <div class="text-right">
              <p class="text-[8px] font-black text-slate-300 uppercase">Code de Validation</p>
              <p class="font-mono text-xs font-black">{{ docActif.refDoc }}</p>
            </div>
          </div>
        </div>

        <!-- FOOTER FROM DynamicDocPreview -->
        <div class="mt-auto pt-10">
          <div class="grid grid-cols-3 gap-6 mb-10 pt-10 border-t-2 border-dashed border-slate-200">
            <div
              v-for="role in [
                'Expéditeur / Magasinier',
                'Escorte / Transporteur',
                'Réceptionnaire / Client',
              ]"
              :key="role"
              class="h-40 border-2 border-slate-50 rounded-xl p-6 text-center flex flex-col justify-between"
            >
              <div
                class="text-[9px] font-black uppercase text-amani-primary tracking-widest opacity-40"
              >
                Responsabilité : {{ role }}
              </div>
              <div class="text-[9px] font-mono text-slate-200 border-t border-slate-50 pt-4">
                Signature & Cachet Humide
              </div>
            </div>
          </div>

          <div class="relative w-full">
            <img src="/Bottom-Elements.png" class="w-full h-8 object-cover rounded-lg" alt="" />
            <div
              class="mt-4 text-center text-[8px] font-black uppercase text-slate-300 tracking-[1em]"
            >
              Amani Vision Operational Asset Document • Sync v4
            </div>
          </div>
        </div>

        <!-- CONTROL BUTTONS -->
        <div class="absolute bottom-12 right-12 flex gap-4 print:hidden z-30">
          <button
            @click="imprimerDocument"
            class="bg-amani-primary hover:bg-amani-primary/90 text-white px-10 py-5 rounded-xl font-black uppercase text-[10px] tracking-widest shadow-3xl transition-all hover:-translate-y-2 flex items-center gap-3"
          >
            <Printer class="w-4 h-4" /> Imprimer Manifeste
          </button>
          <button
            @click="docActif = null"
            class="bg-white border-2 border-slate-100 text-slate-400 px-10 py-5 rounded-xl font-black uppercase text-[10px] tracking-widest hover:border-red-100 hover:text-red-400 transition-all active:scale-95"
          >
            Fermer la vue
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import {
  Building2,
  Truck,
  Package,
  ArrowDownLeft,
  ArrowUpRight,
  LayoutGrid,
  Boxes,
  Settings,
  ArrowRight,
  Printer,
  Search,
  ChevronLeft,
  FileCheck2,
  PackageOpen,
  X,
  Info,
} from 'lucide-vue-next'

// --- DATA INITIALE ---
const immobiliers = ref([
  { id: 1, nom: 'Dépôt Central Goma', type: 'FIXE', matricule: 'GOMA-BASE-01' },
  { id: 2, nom: 'Mercedes Actros 40t', type: 'CAMION', matricule: 'CD-2025-MB' },
  { id: 3, nom: 'Entrepôt Transit Bukavu', type: 'FIXE', matricule: 'BKV-TR-04' },
])
const immoActive = ref(immobiliers.value[0])
const articleDetails = ref(null)
const docActif = ref(null)

const inventory = ref([
  {
    id: 1,
    immoId: 1,
    type: 'PRODUIT',
    nom: 'Ciment Portland 42.5R',
    ref: 'CIM-425-HD',
    stock: 15450,
    unite: 'Sacs',
  },
  {
    id: 2,
    immoId: 1,
    type: 'PRODUIT',
    nom: 'Sucre Brun 50Kg',
    ref: 'SUC-50-ISO',
    stock: 1200,
    unite: 'Sacs',
  },
  {
    id: 3,
    immoId: 1,
    type: 'EQUIPEMENT',
    nom: 'Fût de Carburant 200L',
    ref: 'FUEL-DR-20',
    stock: 45,
    unite: 'Unités',
  },
  {
    id: 4,
    immoId: 2,
    type: 'EQUIPEMENT',
    nom: 'Pneu de Rechange 12R',
    ref: 'TIRE-VG-45',
    stock: 2,
    unite: 'Unités',
  },
])

// Historique "brut" des lignes de transaction
const itemHistory = ref([
  {
    id: 0,
    itemId: 1,
    immoId: 1,
    date: '29/12/2025 08:30',
    type: 'ENTREE',
    qte: 15450,
    balanceCalculée: 15450,
    refDoc: 'BDR-2025-001-ISO',
    docType: 'Bordereau Réception',
    tiers: 'USINE CENTRALE',
  },
])

const transactionsGrouped = ref([
  {
    refDoc: 'BDR-2025-001-ISO',
    date: '29/12/2025 08:30',
    docType: 'Bordereau Réception',
    type: 'ENTREE',
    tiers: 'USINE CENTRALE',
    items: [{ id: 1, nom: 'Ciment Portland 42.5R', ref: 'CIM-425-HD', qte: 15450 }],
  },
])

// --- FILTRES ---
const filteredItems = computed(() =>
  inventory.value.filter((i) => i.immoId === immoActive.value.id),
)
const filtrerHistoriqueProduit = computed(() => {
  if (!articleDetails.value) return []
  return itemHistory.value
    .filter((h) => h.itemId === articleDetails.value.id && h.immoId === immoActive.value.id)
    .reverse()
})

// --- NAVIGATION ---
const selectImmo = (immo) => {
  immoActive.value = immo
  articleDetails.value = null
}
const ouvrirHistoriqueProduit = (item) => {
  articleDetails.value = item
}
const afficherDocument = (doc) => {
  docActif.value = doc
}
const trouverEtAfficherDoc = (refDoc) => {
  const doc = transactionsGrouped.value.find((d) => d.refDoc === refDoc)
  if (doc) docActif.value = doc
}

// --- FORMULAIRE ---
const formMvt = ref({ ouvert: false, type: 'SORTIE', doc: 'Interchange', tiers: '', panier: [] })
const tempItem = ref({ id: null, qte: 0 })

const ouvrirMouvement = (type) => {
  formMvt.value = { ouvert: true, type, doc: 'Interchange', tiers: '', panier: [] }
}
const ajouterAuPanier = () => {
  if (tempItem.value.id === 'null' || !tempItem.value.id)
    return alert('Sélectionner un actif immobilier validé')
  const item = inventory.value.find((i) => i.id === tempItem.value.id)
  if (!item || tempItem.value.qte <= 0) return
  if (formMvt.value.type === 'SORTIE' && tempItem.value.qte > item.stock)
    return alert('Rupture de Stock : Flux de sortie supérieur à la balance disponible')
  formMvt.value.panier.push({ ...item, qte: tempItem.value.qte })
  tempItem.value = { id: null, qte: 0 }
}

const validerMultiMouvement = () => {
  const refDoc = `${formMvt.value.doc.substring(0, 3).toUpperCase()}-${new Date().getFullYear()}-${Math.floor(Math.random() * 9999)}-SYS`
  const dateStr = new Date().toLocaleString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })

  formMvt.value.panier.forEach((p) => {
    const originalItem = inventory.value.find((i) => i.id === p.id)
    if (formMvt.value.type === 'ENTREE') originalItem.stock += p.qte
    else originalItem.stock -= p.qte

    // Enregistrement dans la fiche de stock détaillée
    itemHistory.value.push({
      id: Date.now() + Math.random(),
      itemId: p.id,
      immoId: immoActive.value.id,
      date: dateStr,
      type: formMvt.value.type,
      qte: p.qte,
      balanceCalculée: originalItem.stock,
      refDoc: refDoc,
      docType: formMvt.value.doc,
      tiers: formMvt.value.tiers,
    })
  })

  transactionsGrouped.value.unshift({
    refDoc,
    date: dateStr,
    docType: formMvt.value.doc,
    type: formMvt.value.type,
    tiers: formMvt.value.tiers,
    items: [...formMvt.value.panier],
  })

  formMvt.value.ouvert = false
  alert("Certification de Manifeste Réussie. Balance de l'actif mise à jour.")
}
const imprimerDocument = () => {
  window.print()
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
  box-shadow: 0 35px 80px -15px rgba(23, 34, 82, 0.3);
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

@media print {
  body * {
    visibility: hidden;
  }

  #print-area,
  #print-area * {
    visibility: visible;
  }

  #print-area {
    position: absolute;
    left: 0;
    top: 0;
    width: 21cm;
    background: white !important;
  }

  .print\:hidden {
    display: none !important;
  }

  * {
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }
}
</style>
