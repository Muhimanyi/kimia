<template>
  <div class="space-y-5 animate-in fade-in duration-700 font-inter text-slate-800 dark:text-slate-100 pb-20">

    <!-- HEADER / HERO -->
    <div class="relative group">
      <div
        class="absolute -inset-1 bg-gradient-to-r from-amani-primary to-amani-accent rounded-xl blur opacity-10 group-hover:opacity-20 transition duration-1000">
      </div>
      <div
        class="relative flex flex-col md:flex-row justify-between items-center bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl p-4 rounded-xl border border-white dark:border-slate-800 shadow-2xl overflow-hidden">
        <div class="absolute top-0 right-0 w-64 h-64 bg-amani-primary/5 rounded-bl-[200px] -mr-32 -mt-32"></div>

        <div class="flex items-center gap-6 relative z-10">
          <div class="w-16 h-16 bg-amani-primary text-white rounded-xl flex items-center justify-center shadow-xl">
            <FileSignature class="w-8 h-8" />
          </div>
          <div class="text-left">
            <h1 class="text-3xl font-black font-poppins text-amani-primary dark:text-white uppercase tracking-tighter  leading-none">
              Gestion des <span class="text-amani-accent">Locations</span>
            </h1>
            <p class="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-2  flex items-center gap-2">
              <span class="w-2 h-2 bg-amani-accent rounded-xl animate-pulse"></span>
              Besoins & Ingénierie Contractuelle
            </p>
          </div>
        </div>

        <div class="flex flex-wrap gap-4 mt-6 md:mt-0 relative z-10">
          <button @click="openBesoinModal()"
            class="px-6 py-4 bg-white dark:bg-slate-800 text-amani-primary dark:text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:shadow-xl transition-all border border-slate-100 dark:border-slate-700 flex items-center gap-3 active:scale-95">
            <MapPinned class="w-4 h-4 text-amani-accent" /> Déclarer un Besoin
          </button>
          <button @click="openLocationModal()"
            class="px-8 py-4 bg-amani-primary text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-amani-primary/20 hover:bg-amani-primary/90 transition-all flex items-center gap-3 active:scale-95 group/btn overflow-hidden relative">
            <div
              class="absolute inset-0 bg-amani-accent translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 -z-10">
            </div>
            <Plus class="w-4 h-4" /> Nouveau Contrat
          </button>
        </div>
      </div>
    </div>

    <!-- SECTION: BESOINS -->
    <section v-if="besoins.length > 0" class="animate-in slide-in-from-bottom-4 duration-700 delay-100">
      <div class="flex items-center gap-4 mb-8 ml-4">
        <div class="w-8 h-1 bg-amani-accent rounded-xl"></div>
        <h3 class="text-xs font-black font-poppins text-slate-400 uppercase tracking-[0.3em] ">
          Besoins Stratégiques en Recherche
        </h3>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="b in besoins" :key="b.id"
          class="p-6 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md rounded-xl border border-white dark:border-slate-800 shadow-xl hover:shadow-2xl transition-all group relative overflow-hidden">
          <div
            class="absolute top-0 right-0 w-24 h-24 bg-amani-primary/5 rounded-bl-[80px] group-hover:scale-125 transition-transform">
          </div>

          <div class="flex justify-between items-start mb-6 relative z-10">
            <h4
              class="text-lg font-black font-poppins text-amani-primary dark:text-white uppercase tracking-tighter  leading-none group-hover:text-amani-accent transition-colors">
              {{ b.nomImmobilier }}</h4>
            <div class="flex gap-2 opacity-0 group-hover:opacity-100 transition-all">
              <button @click="editBesoin(b)"
                class="p-2 bg-blue-50 dark:bg-blue-900/30 text-blue-500 rounded-xl hover:bg-blue-500 hover:text-white transition-all shadow-sm">
                <Edit class="w-3.5 h-3.5" />
              </button>
              <button @click="deleteBesoin(b.id)"
                class="p-2 bg-red-50 dark:bg-red-900/30 text-red-400 rounded-xl hover:bg-red-500 hover:text-white transition-all shadow-sm">
                <Trash2 class="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <p class="text-xs font-bold text-slate-500 dark:text-slate-400  mb-6 leading-relaxed">{{ b.utilisation }}
          </p>

          <div
            class="flex justify-between items-center pt-6 border-t border-slate-50 dark:border-slate-800 relative z-10">
            <div class="flex items-center gap-2">
              <div class="w-2 h-2 bg-blue-400 rounded-full"></div>
              <span class="text-[10px] font-black text-slate-600 dark:text-slate-300 uppercase tracking-widest">{{
                b.capaciteNombre }} {{ b.unite }}</span>
            </div>
            <span
              class="px-3 py-1 bg-amani-primary text-white rounded-xl text-[8px] font-black uppercase tracking-[0.2em] shadow-md">{{
                b.periode }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION: CONTRATS -->
    <section
      class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-2xl overflow-hidden animate-in slide-in-from-bottom-6 duration-1000 delay-200">
      <div
        class="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/30 dark:bg-slate-800/30">
        <h3 class="text-xl font-black font-poppins text-amani-primary dark:text-white uppercase tracking-tighter ">
          Registre des <span class="text-amani-accent">Baux Actifs</span>
        </h3>
        <div
          class="px-4 py-1.5 bg-white dark:bg-slate-800 rounded-xl text-[9px] font-black uppercase text-slate-400 tracking-[0.3em] border border-slate-100 dark:border-slate-700 shadow-sm ">
          {{ locations.length }} Engagements Validés
        </div>
      </div>

      <div class="overflow-x-auto scrollbar-hide">
        <table class="w-full text-left border-separate border-spacing-0">
          <thead>
            <tr class="bg-slate-50/50 dark:bg-slate-800/50">
              <th class="px-10 py-6 text-[10px] font-black uppercase text-slate-400 tracking-widest ">Immobilier / ID
                Code</th>
              <th class="px-10 py-6 text-[10px] font-black uppercase text-slate-400 tracking-widest ">Bailleur
                Partenaire</th>
              <th class="px-10 py-6 text-[10px] font-black uppercase text-slate-400 tracking-widest  text-center">Audit
                Capacité</th>
              <th class="px-10 py-6 text-[10px] font-black uppercase text-slate-400 tracking-widest  text-center">
                Redevance / Cycle</th>
              <th class="px-10 py-6 text-[10px] font-black uppercase text-slate-400 tracking-widest  text-center">Statut
                Fiscal</th>
              <th class="px-10 py-6 text-[10px] font-black uppercase text-slate-400 tracking-widest  text-right">Actions
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-50 dark:divide-slate-800">
            <tr v-for="l in locations" :key="l.id"
              class="group hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-all duration-300">
              <td class="px-10 py-6">
                <p
                  class="font-black text-amani-primary dark:text-white uppercase  text-sm group-hover:text-amani-accent transition-colors">
                  {{ l.nom }}</p>
                <p class="text-[8px] font-black text-slate-400 uppercase tracking-widest mt-1">{{ l.categorie }} • {{
                  l.immatriculation }}</p>
              </td>
              <td
                class="px-10 py-6 font-black text-[11px] text-slate-600 dark:text-slate-300 uppercase tracking-widest">
                {{ l.entreprise }}
              </td>
              <td class="px-10 py-6 text-center">
                <span
                  class="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-amani-primary dark:text-blue-400 rounded-xl text-[10px] font-black ">{{
                    l.capacite }} {{ l.unite }}</span>
              </td>
              <td class="px-10 py-6 text-center">
                <p class="font-black text-amani-accent text-sm tabular-nums">{{ l.montant }} $</p>
                <p class="text-[8px] font-black text-slate-400 uppercase tracking-tighter ">Tous les {{ l.qtePaiement }}
                  {{ l.periodePaiement }}</p>
              </td>
              <td class="px-10 py-6 text-center">
                <span
                  class="px-4 py-1.5 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 border border-emerald-100 dark:border-emerald-900/50 rounded-xl font-black uppercase text-[8px] tracking-[0.2em] shadow-sm">À
                  jour</span>
              </td>
              <td class="px-10 py-6 text-right">
                <div
                  class="flex justify-end gap-3 translate-x-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
                  <button @click="editLocation(l)"
                    class="p-3 bg-white dark:bg-slate-800 shadow-lg border border-slate-100 dark:border-slate-700 rounded-xl text-blue-500 hover:bg-amani-primary hover:text-white transition-all transform hover:rotate-12">
                    <Edit class="w-4 h-4" />
                  </button>
                  <button @click="deleteLocation(l.id)"
                    class="p-3 bg-white dark:bg-slate-800 shadow-lg border border-slate-100 dark:border-slate-700 rounded-xl text-red-500 hover:bg-red-500 hover:text-white transition-all transform hover:rotate-12">
                    <Trash2 class="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
            <tr v-if="!locations.length">
              <td colspan="6" class="p-6 text-center">
                <FileSignature class="w-20 h-20 text-slate-100 dark:text-slate-800 mx-auto mb-6 opacity-50" />
                <p class="text-[11px] font-black uppercase text-slate-300 tracking-[0.5em] ">Aucun engagement
                  contractuel détecté</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- MODAL BESOIN -->
    <Modal v-if="showBesoinModal" @close="showBesoinModal = false">
      <template #body>
        <div
          class="relative w-full max-w-[650px] bg-white dark:bg-slate-900 rounded-xl shadow-[0_40px_100px_-20px_rgba(23,34,82,0.3)] p-6 overflow-y-auto max-h-[90vh] border border-white/20 text-left">
          <div class="absolute top-0 right-0 w-32 h-32 bg-amani-primary/5 rounded-bl-[100px] -mr-10 -mt-10"></div>

          <header class="mb-12 relative z-10">
            <div class="w-12 h-1 bg-amani-accent mb-6 rounded-xl"></div>
            <h2 class="text-3xl font-black font-poppins text-amani-primary dark:text-white uppercase tracking-tighter  leading-none">
              Besoin <span class="text-amani-accent">Stratégique</span>
            </h2>
            <p class="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-3 ">Définition de la cible
              immobilière</p>
          </header>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10 relative z-10 font-black ">
            <div class="md:col-span-2 space-y-2">
              <label class="text-[10px] uppercase text-slate-400 tracking-[0.2em] ml-2">Désignation / Type
                Recherché</label>
              <input v-model="besoin.nomImmobilier" type="text" placeholder="Ex: Entrepôt Transit, Bureaux Admin..."
                class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl outline-none focus:border-amani-primary transition-all text-sm uppercase placeholder:opacity-40 shadow-inner" />
            </div>

            <div class="space-y-2">
              <label class="text-[10px] uppercase text-slate-400 tracking-[0.2em] ml-2">Capacité Minimale Requis</label>
              <div class="flex gap-2">
                <input v-model.number="besoin.capaciteNombre" type="number"
                  class="flex-1 p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl text-amani-accent tabular-nums font-black" />
                <select v-model="besoin.unite"
                  class="w-28 p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl text-[10px] uppercase focus:border-amani-primary">
                  <option value="Tonnes">Tonnes</option>
                  <option value="m3">m³</option>
                  <option value="m2">m²</option>
                </select>
              </div>
            </div>

            <div class="space-y-2">
              <label class="text-[10px] uppercase text-slate-400 tracking-[0.2em] ml-2">Période d'Engagement</label>
              <select v-model="besoin.periode"
                class="w-full p-5 bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl text-xs uppercase focus:border-amani-primary">
                <option>Indéterminée</option>
                <option>Année</option>
                <option>Mois</option>
                <option>Jour</option>
              </select>
            </div>

            <div class="md:col-span-2 space-y-2">
              <label class="text-[10px] uppercase text-slate-400 tracking-[0.2em] ml-2">Descriptorium de l'Usage</label>
              <textarea v-model="besoin.utilisation" rows="2" placeholder="Précisez la finalité opérationnelle..."
                class="w-full p-6 bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl outline-none focus:border-amani-primary text-sm  placeholder:opacity-30"></textarea>
            </div>

            <div class="md:col-span-2 space-y-3">
              <label class="text-[10px] uppercase text-slate-400 tracking-[0.2em] ml-2 flex items-center gap-2">
                <MapPin class="w-4 h-4 text-amani-accent" /> Zone Géographique Cible
              </label>
              <div id="besoinMap"
                class="h-48 rounded-xl border-4 border-slate-50 dark:border-slate-800 shadow-inner overflow-hidden">
              </div>
            </div>
          </div>

          <div
            class="flex justify-end gap-5 pt-8 border-t border-slate-50 dark:border-slate-800 relative z-10 font-black ">
            <button @click="showBesoinModal = false"
              class="px-8 py-5 text-[11px] uppercase tracking-[0.2em] text-slate-400 hover:text-slate-600 transition-colors">Annuler</button>
            <button @click="saveBesoin"
              class="px-10 py-5 bg-amani-primary text-white rounded-xl text-[11px] uppercase tracking-[0.4em] shadow-xl hover:-translate-y-1 transition-all active:scale-95 group/btn-save relative overflow-hidden">
              <div
                class="absolute inset-0 bg-amani-accent translate-y-full group-hover/btn-save:translate-y-0 transition-transform duration-300 -z-10">
              </div>
              Enregistrer l'actif
            </button>
          </div>
        </div>
      </template>
    </Modal>

    <!-- MODAL LOCATION (CONTRAT) -->
    <Modal v-if="showLocationModal" @close="showLocationModal = false">
      <template #body>
        <div
          class="relative w-full max-w-[1000px] bg-white dark:bg-slate-900 rounded-xl shadow-3xl p-6 lg:p-6 overflow-y-auto max-h-[90vh] border border-white/20 text-left">
          <header
            class="mb-14 text-left border-b border-slate-50 dark:border-slate-800 pb-10 flex justify-between items-end relative z-10">
            <div class="absolute -top-6 -left-10 w-40 h-40 bg-amani-primary/5 rounded-full blur-3xl"></div>
            <div>
              <div class="w-16 h-1 bg-amani-accent mb-8 rounded-xl"></div>
              <h2 class="text-4xl font-black font-poppins text-amani-primary dark:text-white uppercase tracking-tighter  leading-none">
                Audit <span class="text-amani-accent">Contractuel</span>
              </h2>
              <p class="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mt-4">Nouveau Protocole de Bail
                Immobilier</p>
            </div>
          </header>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 relative z-10 font-black ">
            <!-- INFOS GÉNÉRALES -->
            <div class="space-y-10">
              <div
                class="p-6 bg-slate-50/50 dark:bg-slate-800/30 rounded-xl border-2 border-white dark:border-slate-800 shadow-inner space-y-8">
                <h3
                  class="text-[11px] font-black font-poppins text-amani-primary dark:text-blue-300 uppercase tracking-[0.3em] mb-4  flex items-center gap-3">
                  <span class="w-2 h-2 bg-amani-accent rounded-xl"></span>
                  Sourcing & Identité
                </h3>

                <div class="grid grid-cols-2 gap-6">
                  <div class="col-span-2 space-y-2">
                    <label class="text-[10px] uppercase text-slate-400 tracking-[0.2em] ml-2">Bailleur
                      Mandataire</label>
                    <input v-model="location.entreprise" list="entreprisesList"
                      class="w-full p-5 bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl outline-none focus:border-amani-primary text-xs uppercase"
                      placeholder="Sélectionner Partenaire..." />
                  </div>
                  <div class="space-y-2">
                    <label class="text-[10px] uppercase text-slate-400 tracking-[0.2em] ml-2">Nom de l'Actif</label>
                    <input v-model="location.nom" type="text"
                      class="w-full p-5 bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-xs uppercase focus:border-amani-primary"
                      placeholder="Hangar #..." />
                  </div>
                  <div class="space-y-2">
                    <label class="text-[10px] uppercase text-slate-400 tracking-[0.2em] ml-2">Typologie</label>
                    <select v-model="location.categorie"
                      class="w-full p-5 bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-[10px] uppercase focus:border-amani-primary">
                      <option>Entrepôt</option>
                      <option>Bureau</option>
                      <option>Garage</option>
                      <option>Terrain</option>
                    </select>
                  </div>
                </div>

                <div class="grid grid-cols-2 gap-6">
                  <div class="space-y-2">
                    <label class="text-[10px] uppercase text-slate-400 tracking-[0.2em] ml-2">Réf.
                      Immatriculation</label>
                    <input v-model="location.immatriculation" type="text"
                      class="w-full p-5 bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl font-mono text-xs uppercase text-blue-600 focus:border-amani-primary"
                      placeholder="CODE-..." />
                  </div>
                  <div class="space-y-2">
                    <label class="text-[10px] uppercase text-slate-400 tracking-[0.2em] ml-2">Audit Capacité</label>
                    <div class="flex gap-2">
                      <input v-model.number="location.capacite" type="number"
                        class="flex-1 p-5 bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-sm tabular-nums text-amani-accent" />
                      <input v-model="location.unite"
                        class="w-20 p-5 bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-[10px] uppercase"
                        placeholder="Unité" />
                    </div>
                  </div>
                </div>
              </div>

              <div id="locationMap"
                class="h-64 rounded-xl border-4 border-slate-50 dark:border-slate-800 shadow-inner overflow-hidden">
              </div>
            </div>

            <!-- MODALITÉS FINANCIÈRES -->
            <div class="space-y-10">
              <div
                class="p-6 bg-emerald-50/50 dark:bg-emerald-950/20 rounded-xl border-2 border-white dark:border-slate-800 shadow-inner space-y-8">
                <h3
                  class="text-[11px] font-black font-poppins text-emerald-600 dark:text-emerald-400 uppercase tracking-[0.3em] mb-4  flex items-center gap-3">
                  <span class="w-2 h-2 bg-emerald-500 rounded-xl"></span>
                  Protocoles Financiers
                </h3>

                <div class="grid grid-cols-2 gap-6">
                  <div class="space-y-2">
                    <label
                      class="text-[10px] uppercase text-emerald-700 dark:text-emerald-500 tracking-[0.2em] ml-2">Cycle
                      du Bail</label>
                    <select v-model="location.periodeLocation"
                      class="w-full p-5 bg-white dark:bg-slate-900 border-2 border-emerald-100 dark:border-emerald-800 rounded-xl text-xs uppercase focus:border-emerald-500 outline-none">
                      <option>Indéterminé</option>
                      <option>Année</option>
                      <option>Mois</option>
                    </select>
                  </div>
                  <div class="space-y-2">
                    <label
                      class="text-[10px] uppercase text-emerald-700 dark:text-emerald-500 tracking-[0.2em] ml-2">Volume
                      Durée</label>
                    <input v-model.number="location.qte" type="number"
                      class="w-full p-5 bg-white dark:bg-slate-900 border-2 border-emerald-100 dark:border-emerald-800 rounded-xl text-sm tabular-nums focus:border-emerald-500 outline-none" />
                  </div>
                </div>

                <div class="space-y-2">
                  <label
                    class="text-[10px] uppercase text-emerald-700 dark:text-emerald-500 tracking-[0.2em] ml-2">Garantie
                    Locative Requis ($)</label>
                  <input v-model.number="location.garantie" type="number"
                    class="w-full p-5 bg-white dark:bg-slate-900 border-2 border-emerald-100 dark:border-emerald-800 rounded-xl text-lg font-black text-emerald-600 tabular-nums focus:border-emerald-500 outline-none shadow-sm" />
                </div>

                <div class="grid grid-cols-2 gap-6">
                  <div class="space-y-2">
                    <label
                      class="text-[10px] uppercase text-emerald-700 dark:text-emerald-500 tracking-[0.2em] ml-2">Rythme
                      de Facturation</label>
                    <select v-model="location.periodePaiement"
                      class="w-full p-5 bg-white dark:bg-slate-900 border-2 border-emerald-100 dark:border-emerald-800 rounded-xl text-xs uppercase focus:border-emerald-500 outline-none">
                      <option>Mois</option>
                      <option>Semaine</option>
                      <option>Année</option>
                    </select>
                  </div>
                  <div class="space-y-2">
                    <label
                      class="text-[10px] uppercase text-emerald-700 dark:text-emerald-500 tracking-[0.2em] ml-2">Moyen /
                      Fenêtre</label>
                    <input v-model.number="location.qtePaiement" type="number"
                      class="w-full p-5 bg-white dark:bg-slate-900 border-2 border-emerald-100 dark:border-emerald-800 rounded-xl text-sm focus:border-emerald-500 outline-none" />
                  </div>
                </div>

                <div
                  class="space-y-4 bg-white dark:bg-slate-900 p-4 rounded-xl border-4 border-emerald-100 dark:border-emerald-800 shadow-xl mt-6">
                  <label
                    class="block text-[12px] font-black text-emerald-800 dark:text-emerald-300 uppercase tracking-[0.4em] text-center mb-2">Redevance
                    de Loyer Cible ($)</label>
                  <input v-model.number="location.montant" type="number" placeholder="0.00"
                    class="w-full bg-transparent text-5xl font-black text-emerald-600 text-center tabular-nums outline-none placeholder:opacity-10 cursor-pointer hover:scale-105 transition-transform" />
                </div>
              </div>

<button @click="saveLocation"
                class="w-full py-8 bg-amani-primary text-white rounded-xl font-black uppercase tracking-[0.5em] text-xs shadow-3xl shadow-amani-primary/30 hover:bg-amani-primary/90 transition-all active:scale-95 group/save relative overflow-hidden">
                <div
                  class="absolute inset-0 bg-amani-accent translate-y-full group-hover/save:translate-y-0 transition-transform duration-300 -z-10">
                </div>
                {{ locationMode === 'create' ? 'Certifier le Protocole' : 'Mettre à jour le Contrat' }}
              </button>
            </div>

            <!-- SECTION PÉNALITÉS -->
            <div class="mt-6 p-6 bg-orange-50/80 dark:bg-orange-950/20 rounded-xl border-2 border-orange-200 dark:border-orange-800 shadow-inner">
              <h3 class="text-[11px] font-black font-poppins text-orange-600 dark:text-orange-400 uppercase tracking-[0.3em] mb-6 flex items-center gap-3">
                <AlertTriangle class="w-5 h-5" />
                Pénalités & Conditions Spéciales
              </h3>

              <div class="grid grid-cols-4 gap-4 mb-6">
                <div class="space-y-2">
                  <label class="text-[9px] uppercase text-orange-600 dark:text-orange-400 tracking-[0.2em] ml-1">Tolérance +Mois</label>
                  <div class="flex items-center gap-2 p-3 bg-white dark:bg-slate-900 rounded-xl border border-orange-200 dark:border-orange-700">
                    <span class="text-orange-500 font-black">+</span>
                    <input v-model.number="location.periodePaiementPlus" type="number"
                      class="w-full bg-transparent text-sm font-black outline-none" />
                    <span class="text-[10px] text-orange-400">mois</span>
                  </div>
                </div>
                <div class="space-y-2">
                  <label class="text-[9px] uppercase text-orange-600 dark:text-orange-400 tracking-[0.2em] ml-1">Tolérance -Mois</label>
                  <div class="flex items-center gap-2 p-3 bg-white dark:bg-slate-900 rounded-xl border border-orange-200 dark:border-orange-700">
                    <span class="text-orange-500 font-black">-</span>
                    <input v-model.number="location.periodePaiementMoins" type="number"
                      class="w-full bg-transparent text-sm font-black outline-none" />
                    <span class="text-[10px] text-orange-400">mois</span>
                  </div>
                </div>
                <div class="space-y-2">
                  <label class="text-[9px] uppercase text-orange-600 dark:text-orange-400 tracking-[0.2em] ml-1">Rappel Avt Échéance</label>
                  <div class="flex items-center gap-2 p-3 bg-white dark:bg-slate-900 rounded-xl border border-orange-200 dark:border-orange-700">
                    <input v-model.number="location.rappelJour" type="number"
                      class="w-full bg-transparent text-sm font-black outline-none" />
                    <span class="text-[10px] text-orange-400">jr</span>
                  </div>
                </div>
                <div class="space-y-2">
                  <label class="text-[9px] uppercase text-orange-600 dark:text-orange-400 tracking-[0.2em] ml-1">Type Bail</label>
                  <select v-model="location.typeLocation"
                    class="w-full p-3 bg-white dark:bg-slate-900 border-2 border-orange-200 dark:border-orange-700 rounded-xl text-xs font-black uppercase focus:border-orange-500 outline-none">
                    <option value="terminé">Terme Fixe</option>
                    <option value="renouvelable">Renouvelable</option>
                    <option value="indetermine">Indéterminé</option>
                  </select>
                </div>
              </div>

              <div class="grid grid-cols-2 gap-6">
                <!-- Pénalité Retard Entrée -->
                <div class="space-y-3">
                  <label class="text-[10px] uppercase text-orange-600 dark:text-orange-400 tracking-[0.2em] ml-1 flex items-center gap-2">
                    <Clock class="w-4 h-4" /> Pénalité Retard Entrée
                  </label>
                  <div class="bg-white dark:bg-slate-900 rounded-xl border-2 border-orange-200 dark:border-orange-800 overflow-hidden">
                    <table class="w-full text-[10px]">
                      <thead class="bg-orange-50 dark:bg-orange-950/30">
                        <tr>
                          <th class="p-2 text-left font-black uppercase text-orange-500">Jr Début</th>
                          <th class="p-2 text-left font-black uppercase text-orange-500">Jr Fin</th>
                          <th class="p-2 text-right font-black uppercase text-orange-500">Pénalité ($)</th>
                          <th class="p-2 w-8"></th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr v-for="(pen, idx) in location.penalites" :key="idx" class="border-t border-orange-100 dark:border-orange-800">
                          <td class="p-2"><input v-model.number="pen.fromDay" type="number" class="w-full p-1 bg-transparent font-black text-center" /></td>
                          <td class="p-2"><input v-model.number="pen.toDay" type="number" class="w-full p-1 bg-transparent font-black text-center" /></td>
                          <td class="p-2"><input v-model.number="pen.amount" type="number" class="w-full p-1 bg-transparent font-black text-right text-orange-600" /></td>
                          <td class="p-2 text-center"><button @click="removePenalite(idx)" class="text-orange-400 hover:text-orange-600"><X class="w-3 h-3" /></button></td>
                        </tr>
                      </tbody>
                    </table>
                    <button @click="addPenalite" class="w-full p-2 text-[9px] font-black uppercase text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-950/20 transition-colors">+ Ajouter Tranche</button>
                  </div>
                </div>

                <!-- Coût par Période -->
                <div class="space-y-3">
                  <label class="text-[10px] uppercase text-orange-600 dark:text-orange-400 tracking-[0.2em] ml-1 flex items-center gap-2">
                    <Calendar class="w-4 h-4" /> Budget par Période
                  </label>
                  <div class="bg-white dark:bg-slate-900 rounded-xl border-2 border-orange-200 dark:border-orange-800 overflow-hidden">
                    <table class="w-full text-[10px]">
                      <thead class="bg-orange-50 dark:bg-orange-950/30">
                        <tr>
                          <th class="p-2 text-left font-black uppercase text-orange-500">Période</th>
                          <th class="p-2 text-center font-black uppercase text-orange-500">Qté</th>
                          <th class="p-2 text-right font-black uppercase text-orange-500">Montant ($)</th>
                          <th class="p-2 w-8"></th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr v-for="(cost, idx) in location.coutsPeriode" :key="idx" class="border-t border-orange-100 dark:border-orange-800">
                          <td class="p-2">
                            <select v-model="cost.periode" class="w-full p-1 bg-transparent font-black uppercase text-[9px]">
                              <option value="jour">Jour</option>
                              <option value="semaine">Semaine</option>
                              <option value="mois">Mois</option>
                              <option value="trimestre">Trimestre</option>
                            </select>
                          </td>
                          <td class="p-2"><input v-model.number="cost.qte" type="number" class="w-full p-1 bg-transparent font-black text-center" /></td>
                          <td class="p-2"><input v-model.number="cost.montant" type="number" class="w-full p-1 bg-transparent font-black text-right text-orange-600" /></td>
                          <td class="p-2 text-center"><button @click="removeCoutPeriode(idx)" class="text-orange-400 hover:text-orange-600"><X class="w-3 h-3" /></button></td>
                        </tr>
                      </tbody>
                    </table>
                    <button @click="addCoutPeriode" class="w-full p-2 text-[9px] font-black uppercase text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-950/20 transition-colors">+ Ajouter Période</button>
                  </div>
                </div>
              </div>

              <div class="mt-4 pt-4 border-t border-orange-200 dark:border-orange-800">
                <label class="text-[9px] uppercase text-orange-600 dark:text-orange-400 tracking-[0.2em] ml-1">Date Entrée Prévue</label>
                <input v-model="location.dateEntree" type="date"
                  class="mt-1 p-3 bg-white dark:bg-slate-900 border-2 border-orange-200 dark:border-orange-700 rounded-xl text-xs font-black uppercase focus:border-orange-500 outline-none w-48" />
              </div>
            </div>
          </div>
        </div>
      </template>
    </Modal>

    <datalist id="entreprisesList">
      <option v-for="e in dbEntreprises" :key="e" :value="e"></option>
    </datalist>

  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import Modal from '@/components/profile/Modal.vue'
import { MapPinned, Edit, Trash2, FileSignature, Plus, MapPin, Info, AlertTriangle, Clock, Calendar, X } from 'lucide-vue-next'

const dbEntreprises = ['ImmoCorp Global', 'Logistics Assets Ltd', 'Global Warehousing SC', 'RealEstate Solutions Group']

// Modals
const showBesoinModal = ref(false)
const showLocationModal = ref(false)

/* ================= 1. GESTION DU BESOIN ================= */
const besoin = ref({
  nomImmobilier: '', lat: 4.05, lng: 9.70,
  capaciteNombre: 0, unite: 'Tonnes', periode: 'Mois', utilisation: ''
})
const besoins = ref([
  { id: 1, nomImmobilier: 'Entrepôt Transit Zone Portuaire', utilisation: 'Stockage stratégique conteneurs 40ft industriels', capaciteNombre: 500, unite: 'm3', periode: 'Indéterminée', lat: 4.05, lng: 9.71 }
])
const besoinMode = ref('create')
const besoinEditId = ref(null)

let bMap, bMarker

function openBesoinModal(b = null) {
  if (b) {
    besoin.value = { ...b }
    besoinMode.value = 'edit'
    besoinEditId.value = b.id
  } else {
    besoin.value = { nomImmobilier: '', lat: 4.05, lng: 9.70, capaciteNombre: 0, unite: 'Tonnes', periode: 'Mois', utilisation: '' }
    besoinMode.value = 'create'
  }
  showBesoinModal.value = true
  nextTick(() => initMapBesoin())
}

function initMapBesoin() {
  if (bMap) bMap.remove()
  bMap = L.map('besoinMap', { zoomControl: false }).setView([besoin.value.lat, besoin.value.lng], 13)
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(bMap)
  bMarker = L.marker([besoin.value.lat, besoin.value.lng]).addTo(bMap)

  bMap.on('click', e => {
    besoin.value.lat = e.latlng.lat
    besoin.value.lng = e.latlng.lng
    if (bMarker) bMap.removeLayer(bMarker)
    bMarker = L.marker(e.latlng).addTo(bMap)
  })
}

function saveBesoin() {
  if (besoinMode.value === 'create') {
    besoins.value.push({ id: Date.now(), ...besoin.value })
  } else {
    const i = besoins.value.findIndex(x => x.id === besoinEditId.value)
    besoins.value[i] = { id: besoinEditId.value, ...besoin.value }
  }
  showBesoinModal.value = false
}

function deleteBesoin(id) {
  besoins.value = besoins.value.filter(b => b.id !== id)
}

/* ================= 2. GESTION DE LA LOCATION ================= */
const location = ref({
  entreprise: '', categorie: 'Entrepôt', nom: '', immatriculation: '',
  valeurAchat: 0, valeurActuelle: 0, lat: 4.05, lng: 9.70,
  capacite: 0, unite: 'Tonnes', periodeLocation: 'Année', qte: 1, garantie: 0,
  periodePaiement: 'Mois', qtePaiement: 1, montant: 0,
  periodePaiementPlus: 3, periodePaiementMoins: 3, rappelJour: 7,
  typeLocation: 'terminé', dateEntree: '',
  penalites: [
    { fromDay: 0, toDay: 60, amount: 0 },
    { fromDay: 61, toDay: 100, amount: 40 },
    { fromDay: 101, toDay: 9999, amount: 100 }
  ],
  coutsPeriode: [
    { periode: 'mois', qte: 1, montant: 0 }
  ]
})
const locations = ref([
  { id: 1, entreprise: 'Logistics Assets Ltd', nom: 'Hangar Central Alpha', categorie: 'Entrepôt', immatriculation: 'H-CEN-001', capacite: 1500, unite: 'm3', montant: 4500, periodePaiement: 'Mois', qtePaiement: 1, lat: 4.06, lng: 9.72 }
])
const locationMode = ref('create')
const locationEditId = ref(null)

let lMap, lMarker

function openLocationModal(l = null) {
  if (l) {
    location.value = { 
      ...l,
      penalites: l.penalites || [{ fromDay: 0, toDay: 60, amount: 0 }, { fromDay: 61, toDay: 100, amount: 40 }, { fromDay: 101, toDay: 9999, amount: 100 }],
      coutsPeriode: l.coutsPeriode || [{ periode: 'mois', qte: 1, montant: 0 }]
    }
    locationMode.value = 'edit'
    locationEditId.value = l.id
  } else {
    location.value = {
      entreprise: '', categorie: 'Entrepôt', nom: '', immatriculation: '',
      lat: 4.05, lng: 9.70, capacite: 0, unite: 'Tonnes', periodeLocation: 'Année',
      qte: 1, garantie: 0, periodePaiement: 'Mois', qtePaiement: 1, montant: 0,
      periodePaiementPlus: 3, periodePaiementMoins: 3, rappelJour: 7,
      typeLocation: 'terminé', dateEntree: '',
      penalites: [
        { fromDay: 0, toDay: 60, amount: 0 },
        { fromDay: 61, toDay: 100, amount: 40 },
        { fromDay: 101, toDay: 9999, amount: 100 }
      ],
      coutsPeriode: [
        { periode: 'mois', qte: 1, montant: 0 }
      ]
    }
    locationMode.value = 'create'
  }
  showLocationModal.value = true
  nextTick(() => initMapLocation())
}

function initMapLocation() {
  if (lMap) lMap.remove()
  lMap = L.map('locationMap', { zoomControl: false }).setView([location.value.lat, location.value.lng], 13)
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(lMap)
  lMarker = L.marker([location.value.lat, location.value.lng]).addTo(lMap)

  lMap.on('click', e => {
    location.value.lat = e.latlng.lat
    location.value.lng = e.latlng.lng
    if (lMarker) lMap.removeLayer(lMarker)
    lMarker = L.marker(e.latlng).addTo(lMap)
  })
}

function saveLocation() {
  if (locationMode.value === 'create') {
    locations.value.push({ id: Date.now(), ...location.value })
  } else {
    const i = locations.value.findIndex(x => x.id === locationEditId.value)
    locations.value[i] = { id: locationEditId.value, ...location.value }
  }
  showLocationModal.value = false
}

function deleteLocation(id) {
  locations.value = locations.value.filter(l => l.id !== id)
}

function editLocation(l) { openLocationModal(l) }
function editBesoin(b) { openBesoinModal(b) }

// Pénalités functions
function addPenalite() { location.value.penalites.push({ fromDay: 0, toDay: 0, amount: 0 }) }
function removePenalite(idx) { location.value.penalites.splice(idx, 1) }

// Coût période functions
function addCoutPeriode() { location.value.coutsPeriode.push({ periode: 'mois', qte: 1, montant: 0 }) }
function removeCoutPeriode(idx) { location.value.coutsPeriode.splice(idx, 1) }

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
  box-shadow: 0 35px 80px -15px rgba(23, 34, 82, 0.15);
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
  transform: translateX(-20px);
}
</style>



