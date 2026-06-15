<template>
  <div>
    <div
      class="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 shadow-sm"
    >
      <div class="grid grid-cols-1 lg:grid-cols-3">
        <div class="p-6 lg:col-span-2 space-y-8">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-4">
              <div class="p-3 bg-brand-500/10 text-brand-600 rounded-xl">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-7h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
              </div>
              <div>
                <h3 class="text-xl font-bold text-gray-800 dark:text-white">Siège Social</h3>
                <p class="text-sm text-gray-500">{{ addresse.addressLine }}</p>
              </div>
            </div>
            <button
              @click="openModal('siege')"
              class="px-4 py-2 text-xs font-bold text-brand-600 bg-brand-50 hover:bg-brand-100 dark:bg-brand-500/10 dark:text-brand-400 rounded-xl transition-all border border-brand-100 dark:border-brand-500/20"
            >
              Modifier le siège
            </button>
          </div>

          <div class="grid grid-cols-2 md:grid-cols-3 gap-6">
            <div class="space-y-1">
              <p class="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                Pays / Ville
              </p>
              <p class="text-sm font-semibold text-gray-700 dark:text-gray-200">
                {{ addresse.city }}, {{ addresse.country }}
              </p>
            </div>
            <div class="space-y-1">
              <p class="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                Province / État
              </p>
              <p class="text-sm font-semibold text-gray-700 dark:text-gray-200">
                {{ addresse.state || 'N/A' }}
              </p>
            </div>
            <div class="space-y-1">
              <p class="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                ID Fiscale (TAX)
              </p>
              <p class="text-sm font-semibold text-gray-700 dark:text-gray-200">
                {{ addresse.taxId || 'N/A' }}
              </p>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            <!-- Conditions d'Achat -->
            <div class="space-y-3">
              <h4
                class="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest flex items-center gap-2"
              >
                <div class="w-1 h-3 bg-blue-500 rounded-full"></div>
                Conditions d'Achat
              </h4>
              <div class="space-y-2">
                <div
                  v-for="(cond, idx) in addresse.purchaseConditions"
                  :key="idx"
                  class="flex items-center gap-3 p-3 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/30"
                >
                  <div class="p-2 rounded-lg" :class="getConditionColor(cond.type)">
                    <component :is="getConditionIcon(cond.type)" class="w-4 h-4" />
                  </div>
                  <div class="overflow-hidden flex-1">
                    <p class="text-[10px] font-bold text-gray-400 uppercase truncate">
                      {{ cond.label }}
                    </p>
                    <p class="text-xs font-semibold text-gray-700 dark:text-gray-300 truncate">
                      {{
                        cond.type === 'file'
                          ? cond.value?.name || 'Aucun fichier'
                          : getDisplayValue(cond)
                      }}
                    </p>
                  </div>
                </div>
                <p v-if="!addresse.purchaseConditions?.length" class="text-xs text-gray-400 italic">
                  Aucune condition définie
                </p>
              </div>
            </div>

            <!-- Conditions de Vente -->
            <div class="space-y-3">
              <h4
                class="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest flex items-center gap-2"
              >
                <div class="w-1 h-3 bg-purple-500 rounded-full"></div>
                Conditions de Vente
              </h4>
              <div class="space-y-2">
                <div
                  v-for="(cond, idx) in addresse.salesConditions"
                  :key="idx"
                  class="flex items-center gap-3 p-3 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/30"
                >
                  <div class="p-2 rounded-lg" :class="getConditionColor(cond.type)">
                    <component :is="getConditionIcon(cond.type)" class="w-4 h-4" />
                  </div>
                  <div class="overflow-hidden flex-1">
                    <p class="text-[10px] font-bold text-gray-400 uppercase truncate">
                      {{ cond.label }}
                    </p>
                    <p class="text-xs font-semibold text-gray-700 dark:text-gray-300 truncate">
                      {{
                        cond.type === 'file'
                          ? cond.value?.name || 'Aucun fichier'
                          : getDisplayValue(cond)
                      }}
                    </p>
                  </div>
                </div>
                <p v-if="!addresse.salesConditions?.length" class="text-xs text-gray-400 italic">
                  Aucune condition définie
                </p>
              </div>
            </div>
          </div>
        </div>

        <div class="h-64 lg:h-auto border-l border-gray-100 dark:border-gray-800 bg-gray-50">
          <div id="map-siege" class="h-full w-full"></div>
        </div>
      </div>
    </div>

    <div class="flex items-center justify-between">
      <h3 class="text-lg font-bold text-gray-800 dark:text-white flex items-center gap-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="w-5 h-5 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
          />
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
        Succursales & Points de vente ({{ succursales.length }})
      </h3>
      <button
        @click="openModal('succursale', null, true)"
        class="px-4 py-2 text-xs font-bold text-white bg-brand-500 hover:bg-brand-600 shadow-lg shadow-brand-500/25 rounded-xl transition-all flex items-center gap-2"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
        Ajouter une succursale
      </button>
    </div>

    <div class="grid grid-cols-1 xl:grid-cols-2 gap-6">
      <div
        v-for="(suc, index) in succursales"
        :key="index"
        class="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden flex flex-col md:flex-row group shadow-sm hover:shadow-md transition-all"
      >
        <div class="p-6 flex-1 space-y-4">
          <div class="flex justify-between items-start">
            <div class="flex items-center gap-3">
              <span
                class="w-8 h-8 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-sm font-bold"
                >{{ index + 1 }}</span
              >
              <h4 class="font-bold text-gray-800 dark:text-white">{{ suc.city }}</h4>
            </div>
            <div class="flex items-center gap-2">
              <button
                @click="openModal('succursale', index)"
                class="p-2 text-gray-400 hover:text-brand-500 hover:bg-brand-50 dark:hover:bg-brand-500/10 rounded-lg transition-all"
                title="Modifier"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                  />
                </svg>
              </button>
              <button
                @click="deleteSuccursale(index)"
                class="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-all"
                title="Supprimer"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              </button>
            </div>
          </div>

          <div class="space-y-1">
            <p class="text-xs font-bold text-gray-400 uppercase tracking-tighter">
              Adresse littérale
            </p>
            <p class="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              {{ suc.addressLine }}
            </p>
          </div>

          <div v-if="suc.domaines.length" class="flex flex-wrap gap-1.5">
            <span
              v-for="d in suc.domaines"
              :key="d"
              class="px-2 py-0.5 bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400 text-[10px] font-bold rounded uppercase"
            >
              {{ d }}
            </span>
          </div>

          <div class="grid grid-cols-2 gap-4 pt-2">
            <div>
              <p class="text-[9px] font-bold text-gray-400 uppercase mb-1">
                C. Achat ({{ suc.purchaseConditions?.length || 0 }})
              </p>
              <div class="flex flex-wrap gap-1">
                <div
                  v-for="(c, i) in suc.purchaseConditions?.slice(0, 2)"
                  :key="i"
                  class="w-2 h-2 rounded-full"
                  :class="getConditionColor(c.type, true)"
                ></div>
                <span v-if="suc.purchaseConditions?.length > 2" class="text-[8px] text-gray-400"
                  >+{{ suc.purchaseConditions.length - 2 }}</span
                >
              </div>
            </div>
            <div>
              <p class="text-[9px] font-bold text-gray-400 uppercase mb-1">
                C. Vente ({{ suc.salesConditions?.length || 0 }})
              </p>
              <div class="flex flex-wrap gap-1">
                <div
                  v-for="(c, i) in suc.salesConditions?.slice(0, 2)"
                  :key="i"
                  class="w-2 h-2 rounded-full"
                  :class="getConditionColor(c.type, true)"
                ></div>
                <span v-if="suc.salesConditions?.length > 2" class="text-[8px] text-gray-400"
                  >+{{ suc.salesConditions.length - 2 }}</span
                >
              </div>
            </div>
          </div>
        </div>

        <div class="w-full md:w-48 h-40 md:h-auto border-l border-gray-100 dark:border-gray-800">
          <div :id="'map-suc-' + index" class="h-full w-full"></div>
        </div>
      </div>
    </div>

    <Modal v-if="isProfileAddressModal" @close="isProfileAddressModal = false">
      <template #body>
        <div
          class="no-scrollbar relative w-full max-w-[700px] overflow-y-auto rounded-xl bg-white p-4 dark:bg-gray-900 lg:p-6"
        >
          <div
            class="px-8 py-6 border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/50 flex justify-between items-center"
          >
            <h4 class="text-xl font-bold">{{ modalTitle }}</h4>
            <button @click="isProfileAddressModal = false" class="text-gray-400 hover:text-red-500">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <form
            @submit.prevent="saveProfile"
            class="p-6 space-y-6 max-h-[75vh] overflow-y-auto custom-scrollbar"
          >
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="col-span-2">
                <label class="block text-xs font-bold text-gray-400 uppercase mb-1.5"
                  >Adresse littérale complète (Rue, n°, Quartier)</label
                >
                <input
                  type="text"
                  v-model="tempAddress.addressLine"
                  placeholder="Ex: 14, Av. de la Paix, Goma"
                  class="w-full px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all"
                  required
                />
              </div>
              <div class="space-y-1.5">
                <label class="block text-xs font-bold text-gray-400 uppercase mb-1.5"
                  >Ville</label
                >
                <input
                  type="text"
                  v-model="tempAddress.city"
                  class="w-full px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all"
                />
              </div>
              <div class="space-y-1.5">
                <label class="block text-xs font-bold text-gray-400 uppercase mb-1.5"
                  >Province / État</label
                >
                <input
                  type="text"
                  v-model="tempAddress.state"
                  class="w-full px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all"
                />
              </div>
              <div class="space-y-1.5">
                <label class="block text-xs font-bold text-gray-400 uppercase mb-1.5"
                  >Pays</label
                >
                <input
                  type="text"
                  v-model="tempAddress.country"
                  class="w-full px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all"
                />
              </div>
              <div class="space-y-1.5">
                <label class="block text-xs font-bold text-gray-400 uppercase mb-1.5"
                  >Code Postal</label
                >
                <input
                  type="text"
                  v-model="tempAddress.postal"
                  class="w-full px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all"
                />
              </div>
              <div class="space-y-1.5">
                <label class="block text-xs font-bold text-gray-400 uppercase mb-1.5"
                  >ID Fiscale (Tax ID)</label
                >
                <input
                  type="text"
                  v-model="tempAddress.taxId"
                  class="w-full px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all"
                />
              </div>
            </div>

            <div v-if="isSuccursale" class="space-y-4 pt-4 border-t dark:border-gray-800">
              <label class="block text-xs font-bold text-gray-400 uppercase mb-1.5"
                >Domaines d'activité couverts</label
              >
              <div class="flex gap-2">
                <select
                  v-model="newDC"
                  class="w-full px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all flex-1"
                >
                  <option value="" disabled>Sélectionner un domaine...</option>
                  <option v-for="d in domaines" :key="d" :value="d">{{ d }}</option>
                </select>
                <button
                  @click.prevent="addTag"
                  class="px-6 bg-brand-500 text-white rounded-xl font-bold hover:bg-brand-600 transition-colors"
                >
                  +
                </button>
              </div>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="tag in tempAddress.domaines"
                  :key="tag"
                  class="px-3 py-1 bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400 text-xs font-bold rounded-lg flex items-center gap-2"
                >
                  {{ tag }}
                  <button @click.prevent="removeTag(tag)" class="hover:text-red-500">×</button>
                </span>
              </div>
            </div>

            <!-- Dynamic Conditions Sections -->
            <div class="space-y-6 pt-6 border-t dark:border-gray-800">
              <h5 class="font-bold text-gray-800 dark:text-white flex items-center gap-2">
                <svg
                  class="w-5 h-5 text-brand-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                Conditions Spécifiques
              </h5>

              <!-- Section Purchase -->
              <div class="space-y-4">
                <div class="flex items-center justify-between">
                  <p class="text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Conditions d'Achat
                  </p>
                  <button
                    @click.prevent="addCondition('purchase')"
                    class="text-xs font-bold text-brand-500 hover:text-brand-600"
                  >
                    + Ajouter
                  </button>
                </div>

                <div class="space-y-3">
                  <div
                    v-for="(cond, idx) in tempAddress.purchaseConditions"
                    :key="idx"
                    class="p-4 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/30 space-y-3 relative group"
                  >
                    <button
                      @click.prevent="removeCondition('purchase', idx)"
                      class="absolute top-2 right-2 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>

                    <div class="grid grid-cols-2 gap-3">
                      <div class="space-y-1">
                        <label class="text-[10px] font-bold text-gray-400 uppercase">Label</label>
                        <input
                          type="text"
                          v-model="cond.label"
                          class="w-full px-3 py-2 text-xs bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all"
                          placeholder="Ex: Délai de paiement"
                        />
                      </div>
                      <div class="space-y-1">
                        <label class="text-[10px] font-bold text-gray-400 uppercase">Type</label>
                        <select
                          v-model="cond.type"
                          class="w-full px-3 py-2 text-xs bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all"
                          @change="cond.value = null"
                        >
                          <option value="text">Texte</option>
                          <option value="file">Fichier (PDF/Doc)</option>
                          <option value="select">Liste (Clé-Valeur)</option>
                        </select>
                      </div>
                    </div>

                    <!-- Input based on type -->
                    <div v-if="cond.type === 'text'" class="space-y-1">
                      <label class="text-[10px] font-bold text-gray-400 uppercase">Valeur</label>
                      <input
                        type="text"
                        v-model="cond.value"
                        class="w-full px-3 py-2 text-xs bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all"
                        placeholder="Saisir le texte..."
                      />
                    </div>

                    <div v-if="cond.type === 'file'" class="space-y-1">
                      <label class="text-[10px] font-bold text-gray-400 uppercase">Document</label>
                      <label
                        class="flex items-center justify-center px-3 py-2 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-lg hover:border-brand-500 cursor-pointer transition-all bg-white dark:bg-gray-800/50"
                      >
                        <input
                          type="file"
                          class="hidden"
                          @change="handleDynamicFileUpload($event, 'purchase', idx)"
                          accept=".pdf,.doc,.docx"
                        />
                        <span class="text-xs text-gray-500 truncate block">{{
                          cond.value?.name || 'Cliquer pour uploader'
                        }}</span>
                      </label>
                    </div>

                    <div v-if="cond.type === 'select'" class="space-y-2">
                      <div class="flex gap-2">
                        <div class="flex-1 space-y-1">
                          <label class="text-[10px] font-bold text-gray-400 uppercase"
                            >Options (clé:valeur)</label
                          >
                          <div class="flex gap-2">
                            <input
                              type="text"
                              v-model="cond.tempOption"
                              class="w-full px-3 py-2 text-xs bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all flex-1"
                              placeholder="Clé:Valeur"
                              @keyup.enter="addOption(cond)"
                            />
                            <button
                              @click.prevent="addOption(cond)"
                              class="px-4 bg-brand-500 text-white rounded-xl text-sm font-bold hover:bg-brand-600 transition-colors"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                      <div class="flex flex-wrap gap-2">
                        <span
                          v-for="(opt, oIdx) in cond.options"
                          :key="oIdx"
                          class="px-2 py-1 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-lg text-[10px] font-medium flex items-center gap-1 shadow-sm"
                        >
                          {{ opt.key }}: {{ opt.value }}
                          <button
                            @click.prevent="cond.options.splice(oIdx, 1)"
                            class="text-red-500 hover:bg-red-50 rounded"
                          >
                            ×
                          </button>
                        </span>
                      </div>
                      <div v-if="cond.options?.length" class="space-y-1">
                        <label class="text-[10px] font-bold text-gray-400 uppercase"
                          >Sélectionner par défaut</label
                        >
                        <select
                          v-model="cond.value"
                          class="w-full px-3 py-2 text-xs bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all"
                        >
                          <option v-for="opt in cond.options" :key="opt.key" :value="opt.key">
                            {{ opt.value }}
                          </option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Section Sales -->
              <div class="space-y-4 pt-4 border-t border-dashed dark:border-gray-800">
                <div class="flex items-center justify-between">
                  <p class="text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Conditions de Vente
                  </p>
                  <button
                    @click.prevent="addCondition('sales')"
                    class="text-xs font-bold text-purple-500 hover:text-purple-600"
                  >
                    + Ajouter
                  </button>
                </div>

                <div class="space-y-3">
                  <div
                    v-for="(cond, idx) in tempAddress.salesConditions"
                    :key="idx"
                    class="p-4 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/30 space-y-3 relative group"
                  >
                    <button
                      @click.prevent="removeCondition('sales', idx)"
                      class="absolute top-2 right-2 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>

                    <div class="grid grid-cols-2 gap-3">
                      <div class="space-y-1">
                        <label class="text-[10px] font-bold text-gray-400 uppercase">Label</label>
                        <input
                          type="text"
                          v-model="cond.label"
                          class="w-full px-3 py-2 text-xs bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all"
                          placeholder="Ex: Garantie"
                        />
                      </div>
                      <div class="space-y-1">
                        <label class="text-[10px] font-bold text-gray-400 uppercase">Type</label>
                        <select
                          v-model="cond.type"
                          class="w-full px-3 py-2 text-xs bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all"
                          @change="cond.value = null"
                        >
                          <option value="text">Texte</option>
                          <option value="file">Fichier (PDF/Doc)</option>
                          <option value="select">Liste (Clé-Valeur)</option>
                        </select>
                      </div>
                    </div>

                    <div v-if="cond.type === 'text'" class="space-y-1">
                      <label class="text-[10px] font-bold text-gray-400 uppercase">Valeur</label>
                      <input
                        type="text"
                        v-model="cond.value"
                        class="w-full px-3 py-2 text-xs bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all"
                        placeholder="Saisir le texte..."
                      />
                    </div>

                    <div v-if="cond.type === 'file'" class="space-y-1">
                      <label class="text-[10px] font-bold text-gray-400 uppercase">Document</label>
                      <label
                        class="flex items-center justify-center px-3 py-2 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-lg hover:border-brand-500 cursor-pointer transition-all bg-white dark:bg-gray-800/50"
                      >
                        <input
                          type="file"
                          class="hidden"
                          @change="handleDynamicFileUpload($event, 'sales', idx)"
                          accept=".pdf,.doc,.docx"
                        />
                        <span class="text-xs text-gray-500 truncate block">{{
                          cond.value?.name || 'Cliquer pour uploader'
                        }}</span>
                      </label>
                    </div>

                    <div v-if="cond.type === 'select'" class="space-y-2">
                      <div class="flex gap-2">
                        <div class="flex-1 space-y-1">
                          <label class="text-[10px] font-bold text-gray-400 uppercase"
                            >Options (clé:valeur)</label
                          >
                          <div class="flex gap-2">
                            <input
                              type="text"
                              v-model="cond.tempOption"
                              class="w-full px-3 py-2 text-xs bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all flex-1"
                              placeholder="Clé:Valeur"
                              @keyup.enter="addOption(cond)"
                            />
                            <button
                              @click.prevent="addOption(cond)"
                              class="px-4 bg-purple-500 text-white rounded-xl text-sm font-bold hover:bg-purple-600 transition-colors"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                      <div class="flex flex-wrap gap-2">
                        <span
                          v-for="(opt, oIdx) in cond.options"
                          :key="oIdx"
                          class="px-2 py-1 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-lg text-[10px] font-medium flex items-center gap-1 shadow-sm"
                        >
                          {{ opt.key }}: {{ opt.value }}
                          <button
                            @click.prevent="cond.options.splice(oIdx, 1)"
                            class="text-red-500 hover:bg-red-50 rounded"
                          >
                            ×
                          </button>
                        </span>
                      </div>
                      <div v-if="cond.options?.length" class="space-y-1">
                        <label class="text-[10px] font-bold text-gray-400 uppercase"
                          >Sélectionner par défaut</label
                        >
                        <select
                          v-model="cond.value"
                          class="w-full px-3 py-2 text-xs bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all"
                        >
                          <option v-for="opt in cond.options" :key="opt.key" :value="opt.key">
                            {{ opt.value }}
                          </option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="flex justify-end gap-3 pt-6 border-t dark:border-gray-800">
              <button
                type="button"
                @click="isProfileAddressModal = false"
                class="px-6 py-2.5 text-sm font-bold text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-xl transition-all"
              >
                Annuler
              </button>
              <button
                type="submit"
                class="px-6 py-2.5 text-sm font-bold text-white bg-brand-500 hover:bg-brand-600 shadow-lg shadow-brand-500/25 rounded-xl transition-all"
              >
                Enregistrer les données
              </button>
            </div>
          </form>
        </div>
      </template>
    </Modal>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import Modal from './Modal.vue'

// --- CONFIG LEAFLET ---
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

// --- DATA INITIALE ---
const addresse = ref({
  addressLine: '14, Avenue de la Paix, Commune de Goma',
  country: 'DRC',
  city: 'Goma',
  state: 'Nord-Kivu',
  postal: '61011',
  taxId: 'AS-45683878',
  coords: [-1.67, 29.22],
  purchaseConditions: [
    { label: 'Contrat Cadre', type: 'file', value: { name: 'Contrat_Global_2024.pdf' } },
    { label: 'Politique de retour', type: 'text', value: '30 jours après réception' },
  ],
  salesConditions: [
    {
      label: 'Délai de Grace',
      type: 'select',
      value: '30_days',
      options: [
        { key: '15_days', value: '15 jours' },
        { key: '30_days', value: '30 jours' },
      ],
    },
    { label: 'Garantie Standard', type: 'text', value: "12 mois pièces et main d'œuvre" },
  ],
})

const succursales = ref([
  {
    addressLine: '8932, Boulevard du 30 Juin, Lemba',
    country: 'DRC',
    city: 'Kinshasa',
    state: 'Kinshasa',
    postal: '10001',
    taxId: 'TX-KIN-009',
    domaines: ['Logistique', 'Vente au détail'],
    coords: [-4.41, 15.34],
    purchaseConditions: [{ label: 'Incoterm local', type: 'text', value: 'DDP Kinshasa' }],
    salesConditions: [
      { label: 'Conditions Vente', type: 'file', value: { name: 'CGV_Kinshasa_v2.docx' } },
    ],
  },
])

const deleteSuccursale = (index) => {
  if (confirm('Êtes-vous sûr de vouloir supprimer cette succursale ?')) {
    succursales.value.splice(index, 1)
    refreshAllMaps()
  }
}

// --- LOGIQUE MODAL & FORMULAIRE ---
const isProfileAddressModal = ref(false)
const modalTitle = ref('')
const isSuccursale = ref(false)
const editIndex = ref(null)
const isNew = ref(false)
const tempAddress = ref({})
const newDC = ref('')
const domaines = ref(['Logistique', 'Transport', 'Vente au détail', 'Entreposage', 'E-commerce'])

const openModal = (type, index = null, addNew = false) => {
  isProfileAddressModal.value = true
  isSuccursale.value = type === 'succursale'
  editIndex.value = index
  isNew.value = addNew
  modalTitle.value = addNew
    ? 'Nouvelle Succursale'
    : type === 'siege'
      ? 'Editer Siège'
      : 'Editer Succursale'

  if (addNew) {
    tempAddress.value = {
      addressLine: '',
      country: '',
      city: '',
      state: '',
      postal: '',
      taxId: '',
      domaines: [],
      coords: [-1.0, 29.0],
      purchaseConditions: [],
      salesConditions: [],
    }
  } else {
    // Deep copy to avoid reference issues with arrays/objects
    const source = type === 'siege' ? addresse.value : succursales.value[index]
    tempAddress.value = JSON.parse(JSON.stringify(source))
  }
}

const addCondition = (type) => {
  const target =
    type === 'purchase' ? tempAddress.value.purchaseConditions : tempAddress.value.salesConditions
  target.push({ label: '', type: 'text', value: null, options: [], tempOption: '' })
}

const removeCondition = (type, index) => {
  const target =
    type === 'purchase' ? tempAddress.value.purchaseConditions : tempAddress.value.salesConditions
  target.splice(index, 1)
}

const addOption = (condition) => {
  if (!condition.tempOption?.includes(':')) return
  const [key, value] = condition.tempOption.split(':').map((s) => s.trim())
  if (key && value) {
    if (!condition.options) condition.options = []
    condition.options.push({ key, value })
    condition.tempOption = ''
  }
}

const handleDynamicFileUpload = (event, type, index) => {
  const file = event.target.files[0]
  if (file) {
    const target =
      type === 'purchase' ? tempAddress.value.purchaseConditions : tempAddress.value.salesConditions
    target[index].value = {
      name: file.name,
      size: (file.size / 1024).toFixed(2) + ' KB',
    }
  }
}

const getConditionIcon = (type) => {
  if (type === 'file') return svgFile
  if (type === 'select') return svgList
  return svgText
}

const getConditionColor = (type, isDot = false) => {
  if (isDot) {
    if (type === 'file') return 'bg-blue-500'
    if (type === 'select') return 'bg-amber-500'
    return 'bg-emerald-500'
  }
  if (type === 'file') return 'bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400'
  if (type === 'select')
    return 'bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400'
  return 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400'
}

const getDisplayValue = (cond) => {
  if (cond.type === 'select') {
    const opt = cond.options?.find((o) => o.key === cond.value)
    return opt ? opt.value : cond.value || 'Non défini'
  }
  return cond.value || 'Non défini'
}

const saveProfile = () => {
  if (isSuccursale.value) {
    if (isNew.value) succursales.value.push({ ...tempAddress.value })
    else succursales.value[editIndex.value] = { ...tempAddress.value }
  } else {
    addresse.value = { ...tempAddress.value }
  }
  isProfileAddressModal.value = false
  refreshAllMaps()
}

// --- LOGIQUE CARTE ---
const mapObjects = {}
const initMap = (id, coords) => {
  if (mapObjects[id]) mapObjects[id].remove()
  const map = L.map(id, { zoomControl: false, attributionControl: false }).setView(coords, 14)
  L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png').addTo(map)
  L.marker(coords).addTo(map)
  mapObjects[id] = map
}

const refreshAllMaps = () => {
  nextTick(() => {
    initMap('map-siege', addresse.value.coords)
    succursales.value.forEach((s, i) => initMap(`map-suc-${i}`, s.coords))
  })
}

onMounted(refreshAllMaps)

const addTag = () => {
  if (newDC.value && !tempAddress.value.domaines.includes(newDC.value))
    tempAddress.value.domaines.push(newDC.value)
  newDC.value = ''
}
const removeTag = (t) => {
  tempAddress.value.domaines = tempAddress.value.domaines.filter((x) => x !== t)
}

// --- ICONS (Minimal versions) ---
const svgFile = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" stroke-width="2" /></svg>`,
}
const svgText = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h7" stroke-width="2" /></svg>`,
}
const svgList = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 6h16M4 10h16M4 14h16M4 18h16" stroke-width="2" /></svg>`,
}
</script>
