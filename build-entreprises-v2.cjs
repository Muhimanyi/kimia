const fs = require('fs');

const fileContent = `<template>
  <AdminLayout>
    <PageBreadcrumb :pageTitle="currentPageTitle" />
    <div class="space-y-6 sm:space-y-8 animate-fade-in-up">
      <ComponentCard title="Liste des Entreprises" class="shadow-sm border-0 bg-white/50 backdrop-blur-3xl dark:bg-gray-900/50">
        <div class="p-6">

          <!-- Ajouter Button Section -->
          <div class="flex w-full justify-end mb-6">
            <button @click="isProfileInfoModal = true"
              class="group relative flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-brand-500 to-blue-600 text-white font-semibold rounded-xl shadow-lg shadow-brand-500/30 hover:shadow-brand-500/50 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 overflow-hidden">
              <div class="absolute inset-0 bg-white/20 group-hover:translate-x-full -translate-x-full transition-transform duration-500 ease-out"></div>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 transition-transform group-hover:rotate-90 duration-300">
                <path fill-rule="evenodd" d="M12 3.75a.75.75 0 01.75.75v6.75h6.75a.75.75 0 010 1.5h-6.75v6.75a.75.75 0 01-1.5 0v-6.75H4.5a.75.75 0 010-1.5h6.75V4.5a.75.75 0 01.75-.75z" clip-rule="evenodd" />
              </svg>
              <span>Ajouter une Entreprise</span>
            </button>
          </div>

          <!-- Table wrapper with glassmorphism -->
          <div class="overflow-hidden rounded-2xl border border-gray-200/60 bg-white dark:border-gray-800 dark:bg-gray-800/40 shadow-sm transition-all">
            <div class="max-w-full overflow-x-auto custom-scrollbar">
              <table class="min-w-full text-left font-sans">
                <thead class="bg-gray-50/50 dark:bg-gray-700/30 backdrop-blur-md">
                  <tr class="border-b border-gray-200 dark:border-gray-700">
                    <th class="px-5 py-4 text-left w-3/11 sm:px-6">
                      <p class="font-semibold text-gray-500 text-xs uppercase tracking-wider dark:text-gray-400">Entreprise</p>
                    </th>
                    <th class="px-5 py-4 text-left w-2/11 sm:px-6">
                      <p class="font-semibold text-gray-500 text-xs uppercase tracking-wider dark:text-gray-400">Nomination</p>
                    </th>
                    <th class="px-5 py-4 text-left w-2/11 sm:px-6">
                      <p class="font-semibold text-gray-500 text-xs uppercase tracking-wider dark:text-gray-400">Siège</p>
                    </th>
                    <th class="px-5 py-4 text-left w-2/11 sm:px-6">
                      <p class="font-semibold text-gray-500 text-xs uppercase tracking-wider dark:text-gray-400">Succursales</p>
                    </th>
                    <th class="px-5 py-4 text-left w-2/11 sm:px-6">
                      <p class="font-semibold text-gray-500 text-xs uppercase tracking-wider dark:text-gray-400">Contacts</p>
                    </th>
                    <th class="px-5 py-4 text-left w-1/11 sm:px-6">
                      <p class="font-semibold text-gray-500 text-xs uppercase tracking-wider dark:text-gray-400">État</p>
                    </th>
                    <th class="px-5 py-4 text-right w-1/11 sm:px-6">
                      <p class="font-semibold text-gray-500 text-xs uppercase tracking-wider dark:text-gray-400">Actions</p>
                    </th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-100 dark:divide-gray-800/50">
                  <tr v-for="(entreprise, index) in entreprises" :key="index"
                    class="group border-transparent hover:bg-gradient-to-r hover:from-brand-50/40 hover:to-transparent dark:hover:from-brand-900/10 transition-all duration-300">
                    <td class="px-5 py-4 sm:px-6">
                      <div class="flex items-center gap-4">
                        <router-link :to="entreprise.path" class="w-12 h-12 overflow-hidden rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:shadow-md group-hover:ring-2 ring-brand-500/20">
                          <img :src="entreprise.avatar" :alt="entreprise.name" class="w-full h-full object-cover" />
                        </router-link>
                        <div>
                          <span class="block font-semibold text-gray-900 text-sm dark:text-white/90 group-hover:text-brand-600 transition-colors">
                            {{ entreprise.name }}
                          </span>
                          <span class="block text-gray-500 text-xs mt-0.5 dark:text-gray-400">
                            {{ entreprise.role }}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td class="px-5 py-4 sm:px-6">
                      <p class="text-gray-700 text-sm font-medium dark:text-gray-300 group-hover:text-brand-600 transition-colors">
                        {{ entreprise.nomination }}
                      </p>
                    </td>
                    <td class="px-5 py-4 sm:px-6">
                      <div class="flex items-center gap-1.5 text-gray-600 text-sm dark:text-gray-400">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-4 h-4 text-gray-400">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                        </svg>
                        {{ entreprise.siege }}
                      </div>
                    </td>
                    <td class="px-5 py-4 sm:px-6">
                      <p class="text-gray-600 text-sm dark:text-gray-400">
                        {{ entreprise.succursales }}
                      </p>
                    </td>
                    <td class="px-5 py-4 sm:px-6">
                      <div class="flex flex-wrap gap-1.5">
                        <span v-for="contac in entreprise.contacts" :key="contac" class="px-2 py-1 bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-xs rounded-md border border-gray-200/50 dark:border-gray-700 group-hover:bg-white dark:group-hover:bg-gray-700 transition-colors shadow-sm">
                          {{ contac }}
                        </span>
                      </div>
                    </td>
                    <td class="px-5 py-4 sm:px-6">
                      <span :class="[
                        'rounded-full px-3 py-1 text-xs font-semibold tracking-wide border flex items-center gap-1.5 w-max',
                        {
                          'bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20':
                            entreprise.status === 'Active',
                          'bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20':
                            entreprise.status === 'Pending',
                          'bg-rose-50 text-rose-600 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20':
                            entreprise.status === 'Cancel',
                        },
                      ]">
                        <span class="w-1.5 h-1.5 rounded-full" :class="{
                           'bg-emerald-500': entreprise.status === 'Active',
                           'bg-amber-500 animate-pulse': entreprise.status === 'Pending',
                           'bg-rose-500': entreprise.status === 'Cancel'
                        }"></span>
                        {{ entreprise.status }}
                      </span>
                    </td>

                    <td class="px-5 py-4 sm:px-6 flex justify-end items-center gap-2">
                       <router-link :to="entreprise.path"
                        class="p-2 bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400 rounded-lg hover:bg-blue-600 hover:text-white dark:hover:bg-blue-500 transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5" title="Détails">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="w-5 h-5">
                          <path d="M10 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" />
                          <path fill-rule="evenodd" d="M.664 10.59a1.651 1.651 0 010-1.186A10.004 10.004 0 0110 3c4.257 0 7.893 2.66 9.336 6.41.147.381.146.804 0 1.186A10.004 10.004 0 0110 17c-4.257 0-7.893-2.66-9.336-6.41zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd" />
                        </svg>
                      </router-link>
                      <button class="p-2 bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400 rounded-lg hover:bg-rose-600 hover:text-white dark:hover:bg-rose-500 transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5" title="Supprimer">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="w-5 h-5">
                          <path fill-rule="evenodd" d="M8.75 1A2.75 2.75 0 006 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 10.23 1.482l.149-.022.841 10.518A2.75 2.75 0 007.596 19h4.807a2.75 2.75 0 002.742-2.53l.841-10.52.149.023a.75.75 0 00.23-1.482A41.03 41.03 0 0014 4.193V3.75A2.75 2.75 0 0011.25 1h-2.5zM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4zM8.58 7.72a.75.75 0 00-1.5.06l.3 7.5a.75.75 0 101.5-.06l-.3-7.5zm4.34.06a.75.75 0 10-1.5-.06l-.3 7.5a.75.75 0 101.5.06l.3-7.5z" clip-rule="evenodd" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </ComponentCard>
    </div>

    <!-- Modale avec animation -->
    <Modal v-if="isProfileInfoModal" @close="isProfileInfoModal = false">
      <template #body>
        <div class="no-scrollbar relative w-full max-w-[800px] overflow-y-auto rounded-3xl bg-white/95 backdrop-blur-3xl p-6 dark:bg-gray-900/95 lg:p-10 shadow-2xl transition-all duration-300 animate-slide-up ring-1 ring-gray-200 dark:ring-gray-800">
          
          <button @click="isProfileInfoModal = false"
            class="absolute right-6 top-6 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-rose-100 hover:text-rose-600 hover:rotate-90 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-rose-500/20 dark:hover:text-rose-400 transition-all duration-300">
            <svg class="fill-current w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M6.042 16.542c-.39-.39-.39-1.024 0-1.414l4.542-4.542-4.542-4.542c-.39-.39-.39-1.024 0-1.414s1.024-.39 1.414 0l4.542 4.542 4.542-4.542c.39-.39 1.024-.39 1.414 0s.39 1.024 0 1.414l-4.542 4.542 4.542 4.542c.39.39.39 1.024 0 1.414s-1.024.39-1.414 0l-4.542-4.542-4.542 4.542c-.39.39-1.024.39-1.414 0z" fill="" />
            </svg>
          </button>

          <div class="px-2 mb-8 border-b border-gray-100 dark:border-gray-800 pb-4">
            <h4 class="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-500 dark:from-white dark:to-gray-400">
              Profil Entreprise
            </h4>
            <p class="text-gray-500 dark:text-gray-400 mt-2 text-sm">Veuillez renseigner les informations complètes du nouveau partenaire.</p>
          </div>

          <form class="flex flex-col">
            <div class="custom-scrollbar h-[55vh] overflow-y-auto px-2 space-y-10">
              
              <!-- Réseaux Sociaux -->
              <div class="bg-gray-50/50 dark:bg-gray-800/20 p-6 rounded-2xl border border-gray-100 dark:border-gray-800/50 hover:border-brand-200 dark:hover:border-brand-500/30 transition-colors">
                <div class="flex items-center gap-3 mb-6">
                  <div class="p-2 bg-blue-100 text-blue-600 rounded-lg dark:bg-blue-500/20 dark:text-blue-400">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" /></svg>
                  </div>
                  <h5 class="text-lg font-semibold text-gray-800 dark:text-white/90">Liens Sociaux</h5>
                </div>

                <div class="grid grid-cols-1 gap-x-6 gap-y-5 lg:grid-cols-2">
                  <div v-for="social in ['Facebook', 'X.com', 'Linkedin', 'Instagram']" :key="social">
                    <label class="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">{{ social }}</label>
                    <input type="text" :placeholder="'Lien ' + social"
                      class="h-11 w-full rounded-xl border border-gray-200/80 bg-white/50 px-4 py-2.5 text-sm text-gray-800 shadow-sm placeholder:text-gray-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900/50 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-500 dark:focus:bg-gray-900 transition-all duration-300" />
                  </div>
                </div>
              </div>

              <!-- Informations Personnelles -->
              <div class="bg-gray-50/50 dark:bg-gray-800/20 p-6 rounded-2xl border border-gray-100 dark:border-gray-800/50 hover:border-brand-200 dark:hover:border-brand-500/30 transition-colors">
                <div class="flex items-center gap-3 mb-6">
                  <div class="p-2 bg-indigo-100 text-indigo-600 rounded-lg dark:bg-indigo-500/20 dark:text-indigo-400">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" /></svg>
                  </div>
                  <h5 class="text-lg font-semibold text-gray-800 dark:text-white/90">Informations Générales</h5>
                </div>

                <div class="grid grid-cols-1 gap-x-6 gap-y-5 lg:grid-cols-2">
                  <div class="col-span-2 lg:col-span-1">
                    <label class="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">Nomination</label>
                    <input type="text" placeholder="Nom de l'entreprise"
                      class="h-11 w-full rounded-xl border border-gray-200/80 bg-white/50 px-4 py-2.5 text-sm text-gray-800 shadow-sm placeholder:text-gray-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900/50 dark:text-white/90 transition-all duration-300" />
                  </div>

                  <div class="col-span-2 lg:col-span-1">
                    <label class="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">Représentant</label>
                    <input type="text" placeholder="Nom du représentant"
                      class="h-11 w-full rounded-xl border border-gray-200/80 bg-white/50 px-4 py-2.5 text-sm text-gray-800 shadow-sm placeholder:text-gray-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900/50 dark:text-white/90 transition-all duration-300" />
                  </div>

                  <div class="col-span-2 lg:col-span-1">
                    <label class="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">Email Address</label>
                    <input type="email" placeholder="contact@entreprise.com"
                      class="h-11 w-full rounded-xl border border-gray-200/80 bg-white/50 px-4 py-2.5 text-sm text-gray-800 shadow-sm placeholder:text-gray-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900/50 dark:text-white/90 transition-all duration-300" />
                  </div>

                  <div class="col-span-2 lg:col-span-1">
                    <label class="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">Phone</label>
                    <input type="tel" placeholder="+243 000 000 000"
                      class="h-11 w-full rounded-xl border border-gray-200/80 bg-white/50 px-4 py-2.5 text-sm text-gray-800 shadow-sm placeholder:text-gray-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900/50 dark:text-white/90 transition-all duration-300" />
                  </div>

                  <div class="col-span-2">
                    <label class="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
                    <textarea rows="3" placeholder="Brève description de l'entreprise..."
                      class="w-full rounded-xl border border-gray-200/80 bg-white/50 px-4 py-2.5 text-sm text-gray-800 shadow-sm placeholder:text-gray-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900/50 dark:text-white/90 transition-all duration-300"></textarea>
                  </div>

                  <!-- Domaine -->
                  <div class="col-span-2">
                    <label class="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300 mt-4">Domaines d'Activité</label>
                    <div class="flex flex-col sm:flex-row gap-2 items-center">
                      <div class="flex w-full sm:w-2/3 shadow-sm rounded-xl overflow-hidden focus-within:ring-4 ring-brand-500/10 border border-gray-200/80 dark:border-gray-700 transition-all">
                        <input v-model="newDO" list="listDomaine" type="text" placeholder="Sélectionner ou saisir un domaine"
                          class="h-11 w-full bg-white/50 px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none dark:bg-gray-900/50 dark:text-white/90" />
                        <datalist id="listDomaine">
                          <option v-for="dom in domaineA" :key="dom" :value="dom"></option>
                        </datalist>
                        <button @click.prevent="addDO"
                          class="h-11 px-4 bg-brand-500 text-white hover:bg-brand-600 focus:outline-none transition-colors border-l border-brand-600/50">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
                        </button>
                      </div>
                      <div class="flex gap-2 w-full sm:w-auto">
                         <button v-show="!createDomaine" @click.prevent="createDomaine = true"
                          class="h-11 w-full sm:w-auto px-4 rounded-xl bg-gray-100 text-brand-600 font-medium hover:bg-brand-50 dark:bg-gray-800 dark:text-brand-400 dark:hover:bg-brand-500/20 transition-colors shadow-sm">
                          Nouveau
                        </button>
                        <button v-show="createDomaine" @click.prevent="createDomaine = false"
                          class="h-11 w-full sm:w-auto px-4 rounded-xl bg-rose-50 text-rose-600 font-medium hover:bg-rose-100 dark:bg-rose-500/10 dark:text-rose-400 dark:hover:bg-rose-500/20 transition-colors shadow-sm">
                          Annuler
                        </button>
                      </div>
                    </div>

                    <!-- Liste des domaines tag -->
                    <div class="flex flex-wrap gap-2 mt-4" v-if="information.domaine.length > 0">
                      <div class="px-3 py-1.5 border border-indigo-100 bg-indigo-50/50 text-indigo-700 text-sm rounded-lg flex items-center gap-2 dark:bg-indigo-500/10 dark:border-indigo-500/20 dark:text-indigo-300 shadow-sm transition-all" v-for="domai in information.domaine" :key="domai">
                        <span>{{ domai }}</span>
                        <button @click.prevent="deleteDo(domai)" class="p-1 rounded-full text-indigo-400 hover:text-white hover:bg-rose-500 transition-colors">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="w-3.5 h-3.5"><path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" /></svg>
                        </button>
                      </div>
                    </div>
                    
                    <!-- Formulaire nouveau domaine dynamique -->
                    <div v-show="createDomaine" class="mt-4 p-5 bg-gradient-to-br from-gray-50 to-white dark:from-gray-800/80 dark:to-gray-800/40 rounded-2xl border border-brand-100 dark:border-brand-500/20 shadow-inner">
                        <!-- Intérieur du formulaire conservé structurellement identique -->
                        <div class="grid grid-cols-1 gap-x-6 gap-y-5 lg:grid-cols-2">
                           <div class="col-span-2 lg:col-span-1">
                             <input type="text" placeholder="Nom nouveau domaine" class="h-11 w-full rounded-xl border border-gray-200/80 bg-white/50 px-4 py-2.5 text-sm text-gray-800 shadow-sm focus:border-brand-500 focus:outline-none dark:border-gray-700 dark:bg-gray-900/50 dark:text-white/90" />
                           </div>
                           <div class="col-span-2 lg:col-span-1">
                             <input type="text" placeholder="Description courte" class="h-11 w-full rounded-xl border border-gray-200/80 bg-white/50 px-4 py-2.5 text-sm text-gray-800 shadow-sm focus:border-brand-500 focus:outline-none dark:border-gray-700 dark:bg-gray-900/50 dark:text-white/90" />
                           </div>
                           <div class="col-span-2">
                               <!-- Mêmes conditions CA/CV adaptées visuellement -->
                               <div class="space-y-4">
                                  <div class="w-full flex rounded-xl overflow-hidden shadow-sm border border-gray-200/80 dark:border-gray-700 focus-within:ring-4 ring-brand-500/10">
                                    <input type="text" v-model="newCAI" placeholder="Clé (ex: Délai)" class="h-11 w-1/2 bg-white/50 px-4 py-2.5 text-sm focus:outline-none dark:bg-gray-900/50 dark:text-white/90" />
                                    <div class="w-[1px] bg-gray-200 dark:bg-gray-700"></div>
                                    <input type="text" v-model="newCAV" placeholder="Valeur" class="h-11 w-1/2 bg-white/50 px-4 py-2.5 text-sm focus:outline-none dark:bg-gray-900/50 dark:text-white/90" />
                                    <button @click.prevent="addCA()" class="h-11 px-4 bg-brand-500 hover:bg-brand-600 text-white transition-colors"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg></button>
                                  </div>
                               </div>
                           </div>
                        </div>
                    </div>

                  </div>
                </div>
              </div>

              <!-- Conditions Dynamiques Section -->
              <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                 <!-- Conditions d'Achat -->
                 <div class="bg-emerald-50/30 dark:bg-emerald-900/10 p-6 rounded-2xl border border-emerald-100 dark:border-emerald-500/20">
                    <h5 class="text-sm font-bold text-emerald-800 dark:text-emerald-400 mb-4 uppercase tracking-wider">Conditions d'Achat</h5>
                    <div class="flex shadow-sm rounded-xl overflow-hidden focus-within:ring-4 ring-emerald-500/20 border border-emerald-200/50 dark:border-emerald-500/30 mb-4">
                      <input type="text" v-model="newCAI" placeholder="Clé" class="h-10 w-1/2 bg-white/50 px-3 text-sm focus:outline-none dark:bg-gray-900/50 dark:text-white/90" />
                      <div class="w-[1px] bg-emerald-200/50 dark:bg-emerald-800"></div>
                      <input type="text" v-model="newCAV" placeholder="Valeur" class="h-10 w-1/2 bg-white/50 px-3 text-sm focus:outline-none dark:bg-gray-900/50 dark:text-white/90" />
                      <button @click.prevent="addCA()" class="h-10 px-3 bg-emerald-500 hover:bg-emerald-600 text-white transition-colors"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg></button>
                    </div>
                    
                    <div class="space-y-2 max-h-[200px] overflow-y-auto custom-scrollbar p-1">
                      <div v-for="(item, i) in information.conditionA" :key="i" class="p-3 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-emerald-50 dark:border-gray-700 flex flex-col gap-2">
                        <div v-for="(val, cle) in item" :key="cle" class="flex items-center justify-between gap-2">
                          <label class="font-semibold text-emerald-700 dark:text-emerald-300 text-sm truncate flex-1 min-w-[30%]">{{ cle }}</label>
                          <select v-if="Array.isArray(val)" class="h-8 rounded-lg border-gray-200 text-xs px-2 bg-gray-50 focus:ring-emerald-500 dark:bg-gray-900 dark:border-gray-700 min-w-[50%]">
                            <option v-for="(option, idx) in val" :key="idx" :value="option">{{ option }}</option>
                          </select>
                          <input v-else type="text" class="h-8 rounded-lg border border-gray-200 text-xs px-2 bg-gray-50 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none w-1/2 dark:bg-gray-900 dark:border-gray-700 dark:text-white" v-model="item[cle]" />
                          <button @click.prevent="deleteCA(i)" class="p-1.5 bg-rose-50 text-rose-500 rounded-lg hover:bg-rose-500 hover:text-white transition-colors"><svg fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-4 h-4"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg></button>
                        </div>
                      </div>
                    </div>
                 </div>

                 <!-- Conditions de Vente -->
                 <div class="bg-amber-50/30 dark:bg-amber-900/10 p-6 rounded-2xl border border-amber-100 dark:border-amber-500/20">
                    <h5 class="text-sm font-bold text-amber-800 dark:text-amber-400 mb-4 uppercase tracking-wider">Conditions de Vente</h5>
                     <div class="flex shadow-sm rounded-xl overflow-hidden focus-within:ring-4 ring-amber-500/20 border border-amber-200/50 dark:border-amber-500/30 mb-4">
                      <input type="text" v-model="newCVI" placeholder="Clé" class="h-10 w-1/2 bg-white/50 px-3 text-sm focus:outline-none dark:bg-gray-900/50 dark:text-white/90" />
                      <div class="w-[1px] bg-amber-200/50 dark:bg-amber-800"></div>
                      <input type="text" v-model="newCVV" placeholder="Valeur" class="h-10 w-1/2 bg-white/50 px-3 text-sm focus:outline-none dark:bg-gray-900/50 dark:text-white/90" />
                      <button @click.prevent="addCV()" class="h-10 px-3 bg-amber-500 hover:bg-amber-600 text-white transition-colors"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg></button>
                    </div>

                    <div class="space-y-2 max-h-[200px] overflow-y-auto custom-scrollbar p-1">
                      <div v-for="(item, i) in information.conditionV" :key="i" class="p-3 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-amber-50 dark:border-gray-700 flex flex-col gap-2">
                        <div v-for="(val, cle) in item" :key="cle" class="flex items-center justify-between gap-2">
                          <label class="font-semibold text-amber-700 dark:text-amber-300 text-sm truncate flex-1 min-w-[30%]">{{ cle }}</label>
                          <select v-if="Array.isArray(val)" class="h-8 rounded-lg border-gray-200 text-xs px-2 bg-gray-50 focus:ring-amber-500 dark:bg-gray-900 dark:border-gray-700 min-w-[50%]">
                            <option v-for="(option, idx) in val" :key="idx" :value="option">{{ option }}</option>
                          </select>
                          <input v-else type="text" class="h-8 rounded-lg border border-gray-200 text-xs px-2 bg-gray-50 focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none w-1/2 dark:bg-gray-900 dark:border-gray-700 dark:text-white" v-model="item[cle]" />
                          <button @click.prevent="deleteCV(i)" class="p-1.5 bg-rose-50 text-rose-500 rounded-lg hover:bg-rose-500 hover:text-white transition-colors"><svg fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-4 h-4"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg></button>
                        </div>
                      </div>
                    </div>
                 </div>

                 <!-- Variables Entreprise -->
                 <div class="col-span-1 lg:col-span-2 bg-purple-50/30 dark:bg-purple-900/10 p-6 rounded-2xl border border-purple-100 dark:border-purple-500/20 mt-2">
                    <h5 class="text-sm font-bold text-purple-800 dark:text-purple-400 mb-4 uppercase tracking-wider">Variables Évaluatives  d'Entreprise</h5>
                     <div class="flex flex-col sm:flex-row shadow-sm rounded-xl overflow-hidden focus-within:ring-4 ring-purple-500/20 border border-purple-200/50 dark:border-purple-500/30 mb-6">
                      <input type="text" placeholder="Nom de variable" v-model="newVar" class="h-11 sm:w-1/4 bg-white/50 px-4 text-sm focus:outline-none border-b sm:border-b-0 sm:border-r border-purple-200/50 dark:bg-gray-900/50 dark:text-white/90 dark:border-gray-700" />
                      <input type="text" placeholder="Valeur textuelle" v-model="newVT" class="h-11 sm:w-2/4 bg-white/50 px-4 text-sm focus:outline-none border-b sm:border-b-0 sm:border-r border-purple-200/50 dark:bg-gray-900/50 dark:text-white/90 dark:border-gray-700" />
                      <input type="number" placeholder="Cote (0-10)" v-model="newVC" class="h-11 sm:w-1/4 bg-white/50 px-4 text-sm focus:outline-none dark:bg-gray-900/50 dark:text-white/90 dark:border-gray-700" />
                      <button @click.prevent="addVa()" class="h-11 px-6 bg-purple-600 hover:bg-purple-700 text-white font-medium transition-colors hidden sm:block">Ajouter</button>
                      <button @click.prevent="addVa()" class="h-11 bg-purple-600 hover:bg-purple-700 text-white font-medium transition-colors sm:hidden block w-full text-center">Ajouter la variable</button>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                      <div v-for="(item, i) in information.variable" :key="i" class="p-4 bg-white dark:bg-gray-800 rounded-xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-purple-100/50 dark:border-gray-700 relative group overflow-hidden">
                        <div class="absolute top-0 left-0 w-1 h-full bg-purple-500"></div>
                        <button class="absolute top-2 right-2 p-1.5 opacity-0 group-hover:opacity-100 bg-rose-50 text-rose-500 rounded-lg hover:bg-rose-500 hover:text-white transition-all scale-95 hover:scale-100"><svg fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-4 h-4"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg></button>
                        
                        <div v-for="(val, cle) in item" :key="cle" class="mb-2 last:mb-0">
                           <p class="text-[10px] uppercase font-bold text-gray-400 mb-0.5">{{ cle }}</p>
                           <p v-if="cle === 'variable'" class="font-semibold text-gray-800 dark:text-gray-200 text-sm truncate pr-6">{{ val }}</p>
                           <textarea v-else-if="cle === 'Text'" type="text" class="w-full text-sm text-gray-600 bg-transparent border-0 p-0 focus:ring-0 resize-none dark:text-gray-400" v-model="item[cle]"></textarea>
                           <div v-else-if="cle === 'Cote'" class="flex items-center gap-2 mt-1">
                              <span class="px-2 py-0.5 rounded text-xs font-bold bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-400">{{ val }}/10</span>
                           </div>
                           <select v-else-if="Array.isArray(val)" class="h-8 rounded-lg border-gray-200 text-xs px-2 bg-gray-50 dark:bg-gray-900 w-full">
                            <option v-for="(option, idx) in val" :key="idx" :value="option">{{ option }}</option>
                           </select>
                        </div>
                      </div>
                    </div>
                 </div>

              </div>

            </div>
            
            <!-- Actions -->
            <div class="flex items-center gap-4 px-2 mt-8 pt-6 border-t border-gray-100 dark:border-gray-800 justify-end">
              <button @click="isProfileInfoModal = false" type="button"
                class="px-6 py-2.5 rounded-xl border-2 border-gray-200 bg-transparent text-sm font-semibold text-gray-600 hover:bg-gray-50 hover:border-gray-300 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:border-gray-600 transition-all duration-300">
                Annuler
              </button>
              <button @click="saveProfile" type="button"
                class="px-6 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-blue-600 text-sm font-semibold text-white hover:from-brand-500 hover:to-blue-500 shadow-lg shadow-brand-500/20 hover:shadow-brand-500/40 hover:-translate-y-0.5 transition-all duration-300">
                Enregistrer l'entreprise
              </button>
            </div>
          </form>
        </div>
      </template>
    </Modal>

  </AdminLayout>
</template>

<script setup>
import { ref } from "vue";
import PageBreadcrumb from "@/components/common/PageBreadcrumb.vue";
import AdminLayout from "@/components/layout/AdminLayout.vue";
import ComponentCard from "@/components/common/ComponentCard.vue";
import Modal from "@/components/profile/Modal.vue";

const currentPageTitle = ref("Entreprises");

const isProfileInfoModal = ref(false)
const newCAI = ref('')
const newCAV = ref('')
const newCVV = ref('')
const newCVI = ref('')
const newDO = ref('')
const newVar = ref('')
const newVC = ref('')
const newVT = ref('')
const createDomaine = ref(false)
const domaineA = ref(['Technologie', 'Agriculture', 'Logistique'])

const entreprises = ref([
  {
    path: '/Entreprises/32',
    name: 'Mulose Corp',
    role: 'Logistique Internationale',
    avatar: '/images/user/user-17.jpg',
    nomination: 'Mulose Entrepôts',
    siege: 'Goma Nord-kivu',
    succursales: 'Beni Nord-Kivu',
    contacts: ['mulose@gmail.com', '0990844336'],
    status: 'Pending',
  },
  {
    path: '/Entreprises/33',
    name: 'Amani Tech',
    role: 'Fournisseur Matériels',
    avatar: '/images/user/user-15.jpg',
    nomination: 'Amani Technologies',
    siege: 'Kinshasa Gombe',
    succursales: 'Lubumbashi',
    contacts: ['tech@amani.org', '+243810000000'],
    status: 'Active',
  },
])

const information = ref({
  domaine: ['Domaine Primaire', 'Secteur Secondaire'],
  conditionA: [
    { 'Délai Paiement': '30 Jours' },
  ],
  conditionV: [{ 'Remise': '15%' }],
  variable: [
    { variable: 'Qualité Globale', Text: 'Très bonne qualité des matériaux', Cote: '8' },
    { variable: 'Fiabilité', Text: 'Retards occasionnels', Cote: '6' },
  ],
})

function addCA() {
  if(newCAI.value) {
    information.value.conditionA.push({ [newCAI.value]: newCAV.value })
    newCAI.value = ''; newCAV.value = '';
  }
}

function addVa() {
  if(newVar.value) {
    information.value.variable.push({ variable: newVar.value, Text: newVT.value, Cote: newVC.value })
    newVar.value = ''; newVT.value = ''; newVC.value = '';
  }
}
function addCV() {
  if(newCVI.value) {
    information.value.conditionV.push({ [newCVI.value]: newCVV.value })
    newCVI.value = ''; newCVV.value = '';
  }
}
function addDO() {
  if(newDO.value && !information.value.domaine.includes(newDO.value)) {
    information.value.domaine.push(newDO.value)
    newDO.value = '';
  }
}

function deleteCA(index) {
  information.value.conditionA.splice(index, 1)
}
function deleteCV(index) {
  information.value.conditionV.splice(index, 1)
}
function deleteDo(co) {
  information.value.domaine = information.value.domaine.filter((c) => c != co)
}
function saveProfile() {
  isProfileInfoModal.value = false;
}
</script>

<style scoped>
.animate-fade-in-up {
  animation: fade-in-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) both;
}
.animate-slide-up {
  animation: slide-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
}
@keyframes fade-in-up {
  0% { opacity: 0; transform: translateY(20px); }
  100% { opacity: 1; transform: translateY(0); }
}
@keyframes slide-up {
  0% { opacity: 0; transform: translateY(30px) scale(0.98); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}
</style>
`

fs.writeFileSync('src/views/Marketing/Entreprises.vue', fileContent, 'utf8');
console.log('SUCCESS');
