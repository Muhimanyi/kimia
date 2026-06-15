<template>
  <div class="flex w-full justify-end">
    <button
      @click="isProfileInfoModal = true"
      class="p-2 rounded-xl gap-2 text-white flex bg-blue-600 hover:bg-blue-700 transition duration-300 ease-in-out"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        class="w-6 h-6"
      >
        <path
          fill-rule="evenodd"
          d="M12 3.75a.75.75 0 01.75.75v6.75h6.75a.75.75 0 010 1.5h-6.75v6.75a.75.75 0 01-1.5 0v-6.75H4.5a.75.75 0 010-1.5h6.75V4.5a.75.75 0 01.75-.75z"
          clip-rule="evenodd"
        />
      </svg>
      Ajouter
    </button>
  </div>
  <div
    class="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]"
  >
    <div class="max-w-full overflow-x-auto custom-scrollbar">
      <table class="min-w-full">
        <thead>
          <tr class="border-b border-gray-200 dark:border-gray-700">
            <th class="px-5 py-3 text-left w-3/11 sm:px-6">
              <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Entreprise</p>
            </th>
            <th class="px-5 py-3 text-left w-2/11 sm:px-6">
              <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Activités</p>
            </th>
            <th class="px-5 py-3 text-left w-2/11 sm:px-6">
              <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Nomination</p>
            </th>
            <th class="px-5 py-3 text-left w-2/11 sm:px-6">
              <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">
                Adresse Siege
              </p>
            </th>
            <th class="px-5 py-3 text-left w-2/11 sm:px-6">
              <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">
                Adresse Succurasales
              </p>
            </th>
            <th class="px-5 py-3 text-left w-2/11 sm:px-6">
              <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Contacts</p>
            </th>
            <th class="px-5 py-3 text-left w-2/11 sm:px-6">
              <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Etat</p>
            </th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
          <tr
            v-for="(entreprises, index) in entreprises"
            :key="index"
            class="border-t border-gray-100 dark:border-gray-800"
          >
            <td class="px-5 py-4 sm:px-6">
              <div class="flex items-center gap-3">
                <router-link :to="entreprises.path" class="w-10 h-10 overflow-hidden rounded-full">
                  <img :src="entreprises.avatar" :alt="entreprises.name" />
                </router-link>
                <div>
                  <span class="block font-medium text-gray-800 text-theme-sm dark:text-white/90">
                    {{ entreprises.name }}
                  </span>
                  <span class="block text-gray-500 text-theme-xs dark:text-gray-400">
                    {{ entreprises.role }}
                  </span>
                </div>
              </div>
            </td>
            <td class="px-5 py-4 sm:px-6">
              <div class="flex flex-wrap gap-1">
                <span v-for="d in entreprises.domaines || ['Logistique']" :key="d" class="px-2 py-0.5 rounded-lg bg-brand-50 dark:bg-brand-500/10 text-brand-600 dark:text-brand-400 text-[10px] font-bold">
                  {{ d }}
                </span>
              </div>
            </td>
            <td class="px-5 py-4 sm:px-6">
              <p class="text-gray-500 text-theme-sm dark:text-gray-400">
                {{ entreprises.nomination }}
              </p>
            </td>
            <td class="px-5 py-4 sm:px-6">
              <p class="text-gray-500 text-theme-sm dark:text-gray-400">{{ entreprises.siege }}</p>
            </td>
            <td class="px-5 py-4 sm:px-6">
              <p class="text-gray-500 text-theme-sm dark:text-gray-400">
                {{ entreprises.succursales }}
              </p>
            </td>

            <!-- <td class="px-5 py-4 sm:px-6">
              <div class="flex -space-x-2">
                <div v-for="(member, memberIndex) in entreprises.team" :key="memberIndex"
                  class="w-6 h-6 overflow-hidden border-2 border-white rounded-full dark:border-gray-900">
                  <img :src="member" alt="team member" />
                </div>
              </div>
            </td> -->
            <td class="px-5 py-4 sm:px-6">
              <div v-for="contac in entreprises.contacts">
                <p class="text-gray-500 text-theme-sm dark:text-gray-400">{{ contac }}</p>
              </div>
            </td>
            <td class="px-5 py-4 sm:px-6">
              <span
                :class="[
                  'rounded-full px-2 py-0.5 text-theme-xs font-medium',
                  {
                    'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500':
                      entreprises.status === 'Active',
                    'bg-warning-50 text-warning-600 dark:bg-warning-500/15 dark:text-warning-400':
                      entreprises.status === 'Pending',
                    'bg-error-50 text-error-700 dark:bg-error-500/15 dark:text-error-500':
                      entreprises.status === 'Cancel',
                  },
                ]"
              >
                {{ entreprises.status }}
              </span>
            </td>

            <td class="px-5 py-4 sm:px-6 flex items-center gap-1">
              <router-link
                :to="entreprises.path"
                class="flex items-center bg-blue-500 rounded-xl p-2 text-white"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  class="w-5 h-5"
                >
                  <path d="M10 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" />
                  <path
                    fill-rule="evenodd"
                    d="M.664 10.59a1.651 1.651 0 010-1.186A10.004 10.004 0 0110 3c4.257 0 7.893 2.66 9.336 6.41.147.381.146.804 0 1.186A10.004 10.004 0 0110 17c-4.257 0-7.893-2.66-9.336-6.41zM14 10a4 4 0 11-8 0 4 4 0 018 0z"
                    clip-rule="evenodd"
                  />
                </svg>
              </router-link>
              <Button class="flex items-center bg-red-500 rounded-xl p-2 text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  class="w-5 h-5"
                >
                  <path
                    fill-rule="evenodd"
                    d="M8.75 1A2.75 2.75 0 006 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 10.23 1.482l.149-.022.841 10.518A2.75 2.75 0 007.596 19h4.807a2.75 2.75 0 002.742-2.53l.841-10.52.149.023a.75.75 0 00.23-1.482A41.03 41.03 0 0014 4.193V3.75A2.75 2.75 0 0011.25 1h-2.5zM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4zM8.58 7.72a.75.75 0 00-1.5.06l.3 7.5a.75.75 0 101.5-.06l-.3-7.5zm4.34.06a.75.75 0 10-1.5-.06l-.3 7.5a.75.75 0 101.5.06l.3-7.5z"
                    clip-rule="evenodd"
                  />
                </svg>
              </Button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <Modal v-if="isProfileInfoModal" @close="isProfileInfoModal = false">
    <template #body>
      <div
        class="no-scrollbar relative w-full max-w-[700px] overflow-y-auto rounded-xl bg-white p-4 dark:bg-gray-900 lg:p-6"
      >
        <!-- close btn -->
        <button
          @click="isProfileInfoModal = false"
          class="transition-color absolute right-5 top-5 z-999 flex h-11 w-11 items-center justify-center rounded-full bg-gray-100 text-gray-400 hover:bg-gray-200 hover:text-gray-600 dark:bg-gray-700 dark:bg-white/[0.05] dark:text-gray-400 dark:hover:bg-white/[0.07] dark:hover:text-gray-300"
        >
          <svg
            class="fill-current"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M6.04289 16.5418C5.65237 16.9323 5.65237 17.5655 6.04289 17.956C6.43342 18.3465 7.06658 18.3465 7.45711 17.956L11.9987 13.4144L16.5408 17.9565C16.9313 18.347 17.5645 18.347 17.955 17.9565C18.3455 17.566 18.3455 16.9328 17.955 16.5423L13.4129 12.0002L17.955 7.45808C18.3455 7.06756 18.3455 6.43439 17.955 6.04387C17.5645 5.65335 16.9313 5.65335 16.5408 6.04387L11.9987 10.586L7.45711 6.04439C7.06658 5.65386 6.43342 5.65386 6.04289 6.04439C5.65237 6.43491 5.65237 7.06808 6.04289 7.4586L10.5845 12.0002L6.04289 16.5418Z"
              fill=""
            />
          </svg>
        </button>
        <div class="px-2 pr-14">
          <h4 class="mb-8 text-2xl font-semibold text-gray-800 dark:text-white/90">
            Ajouter une nouvelle entreprise
          </h4>
        </div>
        <form class="flex flex-col">
          <div class="custom-scrollbar h-[458px] overflow-y-auto p-2">
            <div>
              <h5 class="mb-5 text-lg font-medium text-gray-800 dark:text-white/90 lg:mb-6">
                Social Links
              </h5>

              <div class="grid grid-cols-1 gap-x-6 gap-y-5 lg:grid-cols-2">
                <div>
                  <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                    Facebook
                  </label>
                  <input
                    type="text"
                    class="dark:bg-dark-900 h-11 w-full appearance-none rounded-xl border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
                  />
                </div>

                <div>
                  <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                    X.com
                  </label>
                  <input
                    type="text"
                    class="dark:bg-dark-900 h-11 w-full appearance-none rounded-xl border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
                  />
                </div>

                <div>
                  <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                    Linkedin
                  </label>
                  <input
                    type="text"
                    class="dark:bg-dark-900 h-11 w-full appearance-none rounded-xl border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
                  />
                </div>

                <div>
                  <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                    Instagram
                  </label>
                  <input
                    type="text"
                    class="dark:bg-dark-900 h-11 w-full appearance-none rounded-xl border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
                  />
                </div>
              </div>
            </div>
            <div class="mt-7">
              <h5 class="mb-5 text-lg font-medium text-gray-800 dark:text-white/90 lg:mb-6">
                Personal Information
              </h5>

              <div class="grid grid-cols-1 gap-x-6 gap-y-5 lg:grid-cols-2">
                <div class="col-span-2 lg:col-span-1">
                  <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                    Nomination
                  </label>
                  <input
                    type="text"
                    class="dark:bg-dark-900 h-11 w-full rounded-xl border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
                  />
                </div>

                <div class="col-span-2 lg:col-span-1">
                  <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                    Representant
                  </label>
                  <input
                    type="text"
                    class="dark:bg-dark-900 h-11 w-full appearance-none rounded-xl border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
                  />
                </div>

                <div class="col-span-2 lg:col-span-1">
                  <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                    Email Address
                  </label>
                  <input
                    type="text"
                    class="dark:bg-dark-900 h-11 w-full appearance-none rounded-xl border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
                  />
                </div>

                <div class="col-span-2 lg:col-span-1">
                  <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                    Phone
                  </label>
                  <input
                    type="text"
                    class="dark:bg-dark-900 h-11 w-full appearance-none rounded-xl border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
                  />
                </div>

                <div class="col-span-2">
                  <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                    Description
                  </label>
                  <input
                    type="text"
                    placeholder="Description"
                    class="dark:bg-dark-900 h-11 w-full appearance-none rounded-xl border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
                  />
                </div>
                <div class="col-span-2">
                  <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                    Domaine
                  </label>
                  <div class="flex justify-between items-center">
                    <input
                      v-model="newDO"
                      list="listDomaine"
                      type="text"
                      placeholder="Adjouter une domaine d'activite"
                      class="dark:bg-dark-900 h-11 w-full appearance-none rounded-l-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
                    />
                    <datalist id="listDomaine">
                      <option v-for="dom in domaineA" :value="dom"></option>
                    </datalist>
                    <button
                      @click.prevent="addDO"
                      class="dark:bg-dark-900 h-11 bg-red-300 hover:bg-gray-400 appearance-none border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke-width="1.5"
                        stroke="currentColor"
                        class="w-6 h-6"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M12 4.5v15m7.5-7.5h-15"
                        />
                      </svg>
                    </button>
                    <button
                      v-show="!createDomaine"
                      @click.prevent="createDomaine = true"
                      class="ark:bg-dark-900 h-11 bg-red-300 hover:bg-gray-400 appearance-none rounded-r-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
                    >
                      Create
                    </button>
                    <button
                      v-show="createDomaine"
                      @click.prevent="createDomaine = false"
                      class="ark:bg-dark-900 h-11 bg-red-300 hover:bg-gray-400 appearance-none rounded-r-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
                    >
                      Cancel
                    </button>
                  </div>
                  <div class="grid grid-cols-2 gap-x-6 my-2">
                    <div
                      class="mb-2 p-2 border rounded bg-gray-50 dark:bg-gray-800 flex justify-between items-center dark:text-white"
                      v-for="domai in information.domaine"
                    >
                      {{ domai }}
                      <button @click.prevent="deleteDo(domai)" class="p-1 bg-red-300 rounded">
                        delete
                      </button>
                    </div>
                  </div>
                  <div v-show="createDomaine" class="bg-gray-500 p-2 rounded-b-lg">
                    <div class="custom-scrollbar h-auto overflow-y-auto p-2">
                      <div class="mt-1">
                        <div class="grid grid-cols-1 gap-x-6 gap-y-5 lg:grid-cols-2">
                          <div class="col-span-2 lg:col-span-1">
                            <input
                              type="text"
                              class="dark:bg-dark-900 h-11 w-full rounded-xl border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
                            />
                          </div>

                          <div class="col-span-2 lg:col-span-1">
                            <input
                              type="text"
                              class="dark:bg-dark-900 h-11 w-full appearance-none rounded-xl border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
                            />
                          </div>
                          <div class="col-span-2">
                            <div class="w-full flex">
                              <input
                                type="text"
                                v-model="newCAI"
                                placeholder="Item"
                                class="dark:bg-dark-900 h-11 w-full appearance-none rounded-l-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
                              />
                              <input
                                type="text"
                                v-model="newCAV"
                                placeholder="Value"
                                class="dark:bg-dark-900 h-11 w-full appearance-none border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
                              />

                              <button
                                @click.prevent="addCA()"
                                class="dark:bg-dark-900 h-11 appearance-none rounded-r-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
                              >
                                Add
                              </button>
                            </div>
                            <div class="grid grid-cols-2 gap-x-6 my-2">
                              <div
                                v-for="(item, i) in information.conditionA"
                                :key="i"
                                class="mb-1 p-2 border rounded bg-gray-50 dark:bg-gray-800"
                              >
                                <!-- Pour chaque clé/valeur dans l’objet -->
                                <div
                                  v-for="(val, cle) in item"
                                  :key="cle"
                                  class="flex items-center gap-2 mb-2"
                                >
                                  <label
                                    class="font-medium text-gray-700 dark:text-gray-300 min-w-[120px]"
                                  >
                                    {{ cle }} :
                                  </label>

                                  <!-- Si la valeur est un tableau -->
                                  <select
                                    v-if="Array.isArray(val)"
                                    class="border rounded px-2 py-1 bg-white dark:bg-gray-700 dark:text-white"
                                  >
                                    <option v-for="(option, idx) in val" :key="idx" :value="option">
                                      {{ option }}
                                    </option>
                                  </select>

                                  <!-- Sinon c’est un simple input -->
                                  <input
                                    v-else
                                    type="text"
                                    class="border rounded outline-none px-2 py-1 flex-1 bg-white dark:bg-gray-700 dark:text-white w-10 overflow-x-auto"
                                    v-model="item[cle]"
                                  />

                                  <button
                                    @click.prevent="deleteCA(i)"
                                    class="p-1 bg-red-400 text-white rounded hover:bg-red-600 transition duration-300 ease-in"
                                  >
                                    Delete
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div class="col-span-2">
                            <div class="w-full flex">
                              <input
                                type="text"
                                v-model="newCVI"
                                placeholder="Item"
                                class="dark:bg-dark-900 h-11 w-full appearance-none rounded-l-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
                              />
                              <input
                                type="text"
                                v-model="newCVV"
                                placeholder="Value"
                                class="dark:bg-dark-900 h-11 w-full appearance-none border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
                              />

                              <button
                                @click.prevent="addCV()"
                                class="dark:bg-dark-900 h-11 appearance-none rounded-r-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
                              >
                                Add
                              </button>
                            </div>
                            <div class="grid grid-cols-2 gap-x-6 my-2">
                              <div
                                v-for="(item, i) in information.conditionV"
                                :key="i"
                                class="mb-1 p-2 border rounded bg-gray-50 dark:bg-gray-800"
                              >
                                <!-- Pour chaque clé/valeur dans l’objet -->
                                <div
                                  v-for="(val, cle) in item"
                                  :key="cle"
                                  class="flex items-center gap-2 mb-2"
                                >
                                  <label
                                    class="font-medium text-gray-700 dark:text-gray-300 min-w-[120px]"
                                  >
                                    {{ cle }} :
                                  </label>

                                  <!-- Si la valeur est un tableau -->
                                  <select
                                    v-if="Array.isArray(val)"
                                    class="border rounded px-2 py-1 bg-white dark:bg-gray-700 dark:text-white"
                                  >
                                    <option v-for="(option, idx) in val" :key="idx" :value="option">
                                      {{ option }}
                                    </option>
                                  </select>

                                  <!-- Sinon c’est un simple input -->
                                  <input
                                    v-else
                                    type="text"
                                    class="border rounded px-2 py-1 flex-1 bg-white dark:bg-gray-700 dark:text-white w-10 overflow-x-auto"
                                    v-model="item[cle]"
                                  />

                                  <button
                                    @click.prevent="deleteCV(i)"
                                    class="p-1 bg-red-400 text-white rounded hover:bg-red-600 transition duration-300 ease-in"
                                  >
                                    Delete
                                  </button>
                                </div>
                              </div>
                            </div>

                            <div class="w-full flex justify-between">
                              <button
                                class="bg-blue-500 hover:bg-blue-600 transition duration-300 p-2 rounded-xl text-white"
                              >
                                Creer Un domaine
                              </button>
                              <button
                                @click.prevent="createDomaine = false"
                                class="bg-gray-500 hover:bg-gray-600 dark:bg-slate-700 dark:hover:bg-slate-800 transition duration-300 p-2 rounded-xl text-white"
                              >
                                Annuler
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="col-span-2">
                  <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                    Conditions d'Achat
                  </label>
                  <div class="w-full flex">
                    <input
                      type="text"
                      v-model="newCAI"
                      placeholder="Item"
                      class="dark:bg-dark-900 h-11 w-full appearance-none rounded-l-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
                    />
                    <input
                      type="text"
                      v-model="newCAV"
                      placeholder="Value"
                      class="dark:bg-dark-900 h-11 w-full appearance-none border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
                    />

                    <button
                      @click.prevent="addCA()"
                      class="dark:bg-dark-900 h-11 appearance-none rounded-r-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke-width="1.5"
                        stroke="currentColor"
                        class="w-6 h-6"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M12 4.5v15m7.5-7.5h-15"
                        />
                      </svg>
                    </button>
                  </div>
                  <div class="grid grid-cols-2 gap-x-6 my-2">
                    <div
                      v-for="(item, i) in information.conditionA"
                      :key="i"
                      class="mb-2 p-2 border rounded bg-gray-50 dark:bg-gray-800"
                    >
                      <!-- Pour chaque clé/valeur dans l’objet -->
                      <div
                        v-for="(val, cle) in item"
                        :key="cle"
                        class="flex items-center gap-2 mb-2"
                      >
                        <label class="font-medium text-gray-700 dark:text-gray-300 min-w-[120px]">
                          {{ cle }} :
                        </label>

                        <!-- Si la valeur est un tableau -->
                        <select
                          v-if="Array.isArray(val)"
                          class="border rounded px-2 py-1 bg-white dark:bg-gray-700 dark:text-white"
                        >
                          <option v-for="(option, idx) in val" :key="idx" :value="option">
                            {{ option }}
                          </option>
                        </select>

                        <!-- Sinon c’est un simple input -->
                        <input
                          v-else
                          type="text"
                          class="border rounded outline-none px-2 py-1 flex-1 bg-white dark:bg-gray-700 dark:text-white w-10 overflow-x-auto"
                          v-model="item[cle]"
                        />

                        <button
                          @click.prevent="deleteCA(i)"
                          class="p-1 bg-red-400 text-white rounded hover:bg-red-600 transition duration-300 ease-in"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="col-span-2">
                  <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                    Conditions de vente
                  </label>
                  <div class="w-full flex">
                    <input
                      type="text"
                      v-model="newCVI"
                      placeholder="Item"
                      class="dark:bg-dark-900 h-11 w-full appearance-none rounded-l-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
                    />
                    <input
                      type="text"
                      v-model="newCVV"
                      placeholder="Value"
                      class="dark:bg-dark-900 h-11 w-full appearance-none border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
                    />

                    <button
                      @click.prevent="addCV()"
                      class="dark:bg-dark-900 h-11 appearance-none rounded-r-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke-width="1.5"
                        stroke="currentColor"
                        class="w-6 h-6"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M12 4.5v15m7.5-7.5h-15"
                        />
                      </svg>
                    </button>
                  </div>
                  <div class="grid grid-cols-2 gap-x-6 my-2">
                    <div
                      v-for="(item, i) in information.conditionV"
                      :key="i"
                      class="mb-2 p-2 border rounded bg-gray-50 dark:bg-gray-800"
                    >
                      <!-- Pour chaque clé/valeur dans l’objet -->
                      <div
                        v-for="(val, cle) in item"
                        :key="cle"
                        class="flex items-center gap-2 mb-2"
                      >
                        <label class="font-medium text-gray-700 dark:text-gray-300 min-w-[120px]">
                          {{ cle }} :
                        </label>

                        <!-- Si la valeur est un tableau -->
                        <select
                          v-if="Array.isArray(val)"
                          class="border rounded px-2 py-1 bg-white dark:bg-gray-700 dark:text-white"
                        >
                          <option v-for="(option, idx) in val" :key="idx" :value="option">
                            {{ option }}
                          </option>
                        </select>

                        <!-- Sinon c’est un simple input -->
                        <input
                          v-else
                          type="text"
                          class="border rounded px-2 py-1 flex-1 bg-white dark:bg-gray-700 dark:text-white w-10 overflow-x-auto"
                          v-model="item[cle]"
                        />

                        <button
                          @click.prevent="deleteCV(i)"
                          class="p-1 bg-red-400 text-white rounded hover:bg-red-600 transition duration-300 ease-in"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="col-span-2">
                  <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                    Variables de l'entreprise
                  </label>
                  <div class="w-full flex">
                    <input
                      type="text"
                      placeholder="Nom de la variable"
                      v-model="newVar"
                      class="dark:bg-dark-900 h-11 w-full appearance-none rounded-l-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
                    />
                    <textarea
                      type="text"
                      placeholder="Valeur Text"
                      v-model="newVT"
                      class="dark:bg-dark-900 h-11 w-full appearance-none border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
                    ></textarea>
                    <input
                      type="number"
                      placeholder="Cote"
                      v-model="newVC"
                      class="dark:bg-dark-900 h-11 w-14 appearance-none border border-gray-300 bg-transparent bg-none p-1 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
                    />
                    <button
                      @click.prevent="addVa()"
                      class="dark:bg-dark-900 h-11 appearance-none rounded-r-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke-width="1.5"
                        stroke="currentColor"
                        class="w-6 h-6"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M12 4.5v15m7.5-7.5h-15"
                        />
                      </svg>
                    </button>
                  </div>
                  <div class="grid grid-cols-2 gap-x-6 my-2">
                    <div
                      v-for="(item, i) in information.variable"
                      :key="i"
                      class="mb-2 p-2 border rounded bg-gray-50 dark:bg-gray-800"
                    >
                      <!-- Pour chaque clé/valeur dans l’objet -->
                      <div
                        v-for="(val, cle) in item"
                        :key="cle"
                        class="flex items-center gap-2 mb-2"
                      >
                        <label class="font-medium text-gray-700 dark:text-gray-300 min-w-[70px]">
                          {{ cle }} :
                        </label>

                        <!-- Si la valeur est un tableau -->
                        <select
                          v-if="Array.isArray(val)"
                          class="border rounded px-2 py-1 bg-white dark:bg-gray-700 dark:text-white"
                        >
                          <option v-for="(option, idx) in val" :key="idx" :value="option">
                            {{ option }}
                          </option>
                        </select>

                        <!-- Sinon c’est un simple input -->
                        <textarea
                          v-else
                          type="text"
                          class="border rounded px-2 py-1 flex-1 bg-white dark:bg-gray-700 dark:text-white w-10 overflow-x-auto"
                          v-model="item[cle]"
                        ></textarea>
                      </div>

                      <button
                        class="p-1 bg-red-400 text-white rounded hover:bg-red-600 transition duration-300 ease-in"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="flex items-center gap-3 px-2 mt-6 lg:justify-end">
            <button
              @click="isProfileInfoModal = false"
              type="button"
              class="flex w-full justify-center rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] sm:w-auto"
            >
              Close
            </button>
            <button
              @click="saveProfile"
              type="button"
              class="flex w-full justify-center rounded-xl bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600 sm:w-auto"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </template>
  </Modal>
</template>

<script setup>
import { ref } from 'vue'
import Modal from './../../profile/Modal.vue'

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
const domaineA = ref(['domaine 1', 'domaine 2', 'domaine 3'])
const entreprises = ref([
  {
    path: '/Entreprises/32',
    name: 'Mulose',
    role: 'Logistic',
    avatar: '/images/user/user-17.jpg',
    nomination: 'Mulose Entrentement',
    siege: 'Goma Nord-kivu',
    succursales: 'Beni Nord-Kivu',
    // team: ['/images/entreprises/entreprises-22.jpg', '/images/entreprises/entreprises-23.jpg', '/images/entreprises/entreprises-24.jpg'],
    contacts: ['mulose@gmail.com', '0990844336', 'mulose.org'],
    status: 'Pending',
  },
  {
    path: '/Entreprises/32',
    name: 'Mulose',
    role: 'Logistic',
    avatar: '/images/user/user-17.jpg',
    nomination: 'Mulose Entrentement',
    siege: 'Goma Nord-kivu',
    succursales: 'Beni Nord-Kivu',
    // team: ['/images/entreprises/entreprises-22.jpg', '/images/entreprises/entreprises-23.jpg', '/images/entreprises/entreprises-24.jpg'],
    contacts: ['mulose@gmail.com', '0990844336', 'mulose.org'],
    status: 'Pending',
  },
])

const information = ref({
  domaine: ['domaine 1', 'domaine 2'],
  conditionA: [
    // { QuantiteMinimum: '20T' },
    // { incortem: ['EXW', 'FCA', 'CPT', 'CIP', 'DAP', 'DPU', 'DDP', 'FAS', 'FOB', 'CFR', 'CIF'] },
    { documentation: 'doc' },
  ],
  conditionV: [{ documentation: 'doc' }],
  variable: [
    { variable: 'Qualite', Text: 'Pas mal comme qualite', Cote: '5' },
    { variable: 'Qualite', Text: 'Pas mal comme qualite', Cote: '5' },
  ],
})

function addCA() {
  information.value.conditionA.push({ [newCAI.value]: newCAV.value })
}

function addVa() {
  information.value.variable.push({ variable: newVar, Text: newVT, Cote: newVC })
}
function addCV() {
  information.value.conditionV.push({ [newCVI.value]: newCVV.value })
}
function addDO() {
  information.value.domaine.push(newDO)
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
</script>

<style scoped></style>


