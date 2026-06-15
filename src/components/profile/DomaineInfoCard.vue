<template>
  <div>
    <div class="p-5 mb-6 border border-gray-200 rounded-xl dark:border-gray-800 lg:p-6">
      <div class="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <div class="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-6 2xl:gap-x-32">
            <div>
              <p class="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">Nomination</p>
              <p class="text-sm font-medium text-gray-800 dark:text-white/90">{{ information.nomination }}
              </p>
            </div>

            <div>
              <p class="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">Description</p>
              <p class="text-sm font-medium text-gray-800 dark:text-white/90">{{ information.description
              }}
              </p>
            </div>

            <div>
              <p class="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                Address Succursale
              </p>
              <p class="text-sm font-medium text-gray-800 dark:text-white/90">
                {{ information.addresseSucursale }}
              </p>
            </div>

            <div>
              <p class="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">Contact Succursale
              </p>
              <p class="text-sm font-medium text-gray-800 dark:text-white/90">
              <p>{{ information.contactSucursale.email }}</p>
              <p>{{ information.contactSucursale.telephone }}</p>
              </p>
            </div>
            <button
              class="flex gap-4 justify-center w-full bg-blue-500 hover:bg-blue-700 transition duration-300 ease-in p-2 rounded-xl text-white">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                stroke="currentColor" class="w-6 h-6">
                <path stroke-linecap="round" stroke-linejoin="round"
                  d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
              </svg>
              Produits
            </button>
            <button
              class="flex gap-4 justify-center w-full bg-blue-500 hover:bg-blue-700 transition duration-300 ease-in p-2 rounded-xl text-white">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                stroke="currentColor" class="w-6 h-6">
                <path stroke-linecap="round" stroke-linejoin="round"
                  d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
              </svg>
              Entreprises</button>
            <div>
              <p class="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                Conditions d'Achats
              </p>
              <div v-for="(item, i) in information.conditionA" :key="i"
                class="mb-2 p-2 border border-gray-300 dark:border-slate-700 rounded bg-gray-50 dark:bg-gray-800">
                <!-- Pour chaque clé/valeur dans l’objet -->
                <div v-for="(val, cle) in item" :key="cle" class="flex items-center gap-2 mb-2">
                  <label class="font-medium text-gray-700 dark:text-gray-300 min-w-[120px]">
                    {{ cle }} :
                  </label>

                  <!-- Si la valeur est un tableau -->
                  <select v-if="Array.isArray(val)"
                    class="border border-gray-300 dark:border-slate-700 rounded px-2 py-1 bg-white dark:bg-gray-700 dark:text-white">
                    <option v-for="(option, idx) in val" :key="idx" :value="option">
                      {{ option }}
                    </option>
                  </select>

                  <!-- Sinon c’est un simple input -->
                  <input v-else type="text"
                    class="border border-gray-300 dark:border-slate-700 rounded outline-none px-2 py-1 flex-1 bg-white dark:bg-gray-700 dark:text-white w-10 overflow-x-auto"
                    v-model="item[cle]" />
                </div>
              </div>
            </div>
            <div>
              <p class="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                Conditions de Ventes
              </p>
              <div v-for="(item, i) in information.conditionV" :key="i"
                class="mb-2 p-2 border border-gray-300 dark:border-slate-700 rounded bg-gray-50 dark:bg-gray-800">
                <!-- Pour chaque clé/valeur dans l’objet -->
                <div v-for="(val, cle) in item" :key="cle" class="flex items-center gap-2 mb-2">
                  <label class="font-medium text-gray-700 dark:text-gray-300 min-w-[120px]">
                    {{ cle }} :
                  </label>

                  <!-- Si la valeur est un tableau -->
                  <select v-if="Array.isArray(val)"
                    class="border border-gray-300 dark:border-slate-700 rounded px-2 py-1 bg-white dark:bg-gray-700 dark:text-white">
                    <option v-for="(option, idx) in val" :key="idx" :value="option">
                      {{ option }}
                    </option>
                  </select>

                  <!-- Sinon c’est un simple input -->
                  <input v-else type="text"
                    class="border border-gray-300 dark:border-slate-700 rounded px-2 py-1 flex-1 bg-white dark:bg-gray-700 dark:text-white w-10 overflow-x-auto"
                    v-model="item[cle]" />

                </div>
              </div>
            </div>
            <div>
              <p class="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">Variables</p>
              <div class="grid grid-cols-2 gap-1 lg:grid-cols-2 lg:gap-3 2xl:gap-x-32 w-full">
                <div v-for="(item, i) in information.variable" :key="i"
                  class="mb-2 p-2 border border-gray-300 dark:border-slate-700 rounded bg-gray-50 dark:bg-gray-800 w-[280px]">
                  <!-- Pour chaque clé/valeur dans l’objet -->
                  <div v-for="(val, cle) in item" :key="cle" class="flex items-center gap-2 mb-2">
                    <label class="font-medium text-gray-700 dark:text-gray-300 min-w-[70px]">
                      {{ cle }} :
                    </label>

                    <!-- Si la valeur est un tableau -->
                    <select v-if="Array.isArray(val)"
                      class="border border-gray-300 dark:border-slate-700 rounded px-2 py-1 bg-white dark:bg-gray-700 dark:text-white">
                      <option v-for="(option, idx) in val" :key="idx" :value="option">
                        {{ option }}
                      </option>
                    </select>

                    <!-- Sinon c’est un simple input -->
                    <input v-else type="text"
                      class="border border-gray-300 dark:border-slate-700 rounded outline-none px-2 py-1 flex-1 bg-white dark:bg-gray-700 dark:text-white w-10 overflow-x-auto"
                      v-model="item[cle]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button class="edit-button" @click="isProfileInfoModal = true">
          <svg class="fill-current" width="18" height="18" viewBox="0 0 18 18" fill="none"
            xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd"
              d="M15.0911 2.78206C14.2125 1.90338 12.7878 1.90338 11.9092 2.78206L4.57524 10.116C4.26682 10.4244 4.0547 10.8158 3.96468 11.2426L3.31231 14.3352C3.25997 14.5833 3.33653 14.841 3.51583 15.0203C3.69512 15.1996 3.95286 15.2761 4.20096 15.2238L7.29355 14.5714C7.72031 14.4814 8.11172 14.2693 8.42013 13.9609L15.7541 6.62695C16.6327 5.74827 16.6327 4.32365 15.7541 3.44497L15.0911 2.78206ZM12.9698 3.84272C13.2627 3.54982 13.7376 3.54982 14.0305 3.84272L14.6934 4.50563C14.9863 4.79852 14.9863 5.2734 14.6934 5.56629L14.044 6.21573L12.3204 4.49215L12.9698 3.84272ZM11.2597 5.55281L5.6359 11.1766C5.53309 11.2794 5.46238 11.4099 5.43238 11.5522L5.01758 13.5185L6.98394 13.1037C7.1262 13.0737 7.25666 13.003 7.35947 12.9002L12.9833 7.27639L11.2597 5.55281Z"
              fill="" />
          </svg>
          Edit
        </button>
      </div>
    </div>



    <Modal v-if="isProfileInfoModal" @close="isProfileInfoModal = false">
      <template #body>
        <div
          class="no-scrollbar relative w-full max-w-[700px] overflow-y-auto rounded-xl bg-white p-4 dark:bg-gray-900 lg:p-6">
          <!-- close btn -->
          <button @click="isProfileInfoModal = false"
            class="transition-color absolute right-5 top-5 z-999 flex h-11 w-11 items-center justify-center rounded-full bg-gray-100 text-gray-400 hover:bg-gray-200 hover:text-gray-600 dark:bg-gray-700 dark:bg-white/[0.05] dark:text-gray-400 dark:hover:bg-white/[0.07] dark:hover:text-gray-300">
            <svg class="fill-current" width="24" height="24" viewBox="0 0 24 24" fill="none"
              xmlns="http://www.w3.org/2000/svg">
              <path fill-rule="evenodd" clip-rule="evenodd"
                d="M6.04289 16.5418C5.65237 16.9323 5.65237 17.5655 6.04289 17.956C6.43342 18.3465 7.06658 18.3465 7.45711 17.956L11.9987 13.4144L16.5408 17.9565C16.9313 18.347 17.5645 18.347 17.955 17.9565C18.3455 17.566 18.3455 16.9328 17.955 16.5423L13.4129 12.0002L17.955 7.45808C18.3455 7.06756 18.3455 6.43439 17.955 6.04387C17.5645 5.65335 16.9313 5.65335 16.5408 6.04387L11.9987 10.586L7.45711 6.04439C7.06658 5.65386 6.43342 5.65386 6.04289 6.04439C5.65237 6.43491 5.65237 7.06808 6.04289 7.4586L10.5845 12.0002L6.04289 16.5418Z"
                fill="" />
            </svg>
          </button>
          <div class="px-2 pr-14">
            <h4 class="mb-2 text-2xl font-semibold text-gray-800 dark:text-white/90">
              Edit Personal Information
            </h4>
          </div>
          <form class="flex flex-col">
            <div class="custom-scrollbar h-[458px] overflow-y-auto p-2">
              <div class="mt-7">
                <h5 class="mb-5 text-lg font-medium text-gray-800 dark:text-white/90 lg:mb-6">
                  Personal Information
                </h5>

                <div class="grid grid-cols-1 gap-x-6 gap-y-5 lg:grid-cols-2">
                  <div class="col-span-2 lg:col-span-1">
                    <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                      Nomination
                    </label>
                    <input type="text"
                      class="dark:bg-dark-900 h-11 w-full rounded-xl border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800" />
                  </div>

                  <div class="col-span-2 lg:col-span-1">
                    <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                      Description
                    </label>
                    <input type="text"
                      class="dark:bg-dark-900 h-11 w-full appearance-none rounded-xl border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800" />
                  </div>
                  <div class="col-span-2">
                    <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                      Conditions d'Achat
                    </label>
                    <div class="w-full flex">
                      <input type="text" v-model="newCAI" placeholder="Item"
                        class="dark:bg-dark-900 h-11 w-full appearance-none rounded-l-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800" />
                      <input type="text" v-model="newCAV" placeholder="Value"
                        class="dark:bg-dark-900 h-11 w-full appearance-none border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800" />

                      <button @click.prevent="addCA()"
                        class="dark:bg-dark-900 h-11 appearance-none rounded-r-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800">
                        Add
                      </button>
                    </div>
                    <div class="grid grid-cols-2 gap-x-6 my-2">
                      <div v-for="(item, i) in information.conditionA" :key="i"
                        class="mb-2 p-2 border rounded border-gray-300 dark:border-slate-700 bg-gray-50 dark:bg-gray-800 ">
                        <!-- Pour chaque clé/valeur dans l’objet -->
                        <div v-for="(val, cle) in item" :key="cle" class="flex items-center gap-2 mb-2">
                          <label class="font-medium text-gray-700 dark:text-gray-300 min-w-[120px]">
                            {{ cle }} :
                          </label>

                          <!-- Si la valeur est un tableau -->
                          <select v-if="Array.isArray(val)"
                            class="border rounded border-gray-300 dark:border-slate-700 px-2 py-1 bg-white dark:bg-gray-700 dark:text-white">
                            <option v-for="(option, idx) in val" :key="idx" :value="option">
                              {{ option }}
                            </option>
                          </select>

                          <!-- Sinon c’est un simple input -->
                          <input v-else type="text"
                            class="border rounded border-gray-300 dark:border-slate-700 outline-none px-2 py-1 flex-1 bg-white dark:bg-gray-700 dark:text-white w-10 overflow-x-auto"
                            v-model="item[cle]" />

                          <button @click.prevent="deleteCA(i)" class="p-1 bg-red-400 text-white rounded">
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
                      <input type="text" v-model="newCVI" placeholder="Item"
                        class="dark:bg-dark-900 h-11 w-full appearance-none rounded-l-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800" />
                      <input type="text" v-model="newCVV" placeholder="Value"
                        class="dark:bg-dark-900 h-11 w-full appearance-none border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800" />

                      <button @click.prevent="addCV()"
                        class="dark:bg-dark-900 h-11 appearance-none rounded-r-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800">
                        Add
                      </button>
                    </div>
                    <div class="grid grid-cols-2 gap-x-6 my-2">
                      <div v-for="(item, i) in information.conditionV" :key="i"
                        class="mb-2 p-2 border rounded border-gray-300 dark:border-slate-700 bg-gray-50 dark:bg-gray-800 ">
                        <!-- Pour chaque clé/valeur dans l’objet -->
                        <div v-for="(val, cle) in item" :key="cle" class="flex items-center gap-2 mb-2">
                          <label class="font-medium text-gray-700 dark:text-gray-300 min-w-[120px]">
                            {{ cle }} :
                          </label>

                          <!-- Si la valeur est un tableau -->
                          <select v-if="Array.isArray(val)"
                            class="border rounded border-gray-300 dark:border-slate-700 px-2 py-1 bg-white dark:bg-gray-700 dark:text-white">
                            <option v-for="(option, idx) in val" :key="idx" :value="option">
                              {{ option }}
                            </option>
                          </select>

                          <!-- Sinon c’est un simple input -->
                          <input v-else type="text"
                            class="border rounded border-gray-300 dark:border-slate-700 px-2 py-1 flex-1 bg-white dark:bg-gray-700 dark:text-white w-10 overflow-x-auto"
                            v-model="item[cle]" />

                          <button @click.prevent="deleteCV(i)" class="p-1 bg-red-400 text-white rounded">
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="col-span-2">
                    <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                      Variables du domaine
                    </label>
                    <div class="w-full flex">
                      <input type="text" placeholder="Nom de la variable" v-model="newVar"
                        class="dark:bg-dark-900 h-11 w-full appearance-none rounded-l-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800" />
                      <textarea type="text" placeholder="Valeur Text" v-model="newVT"
                        class="dark:bg-dark-900 h-11 w-full appearance-none border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"></textarea>
                      <input type="number" placeholder="Cote" v-model="newVC"
                        class="dark:bg-dark-900 h-11 w-14 appearance-none border border-gray-300 bg-transparent bg-none p-1 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800" />
                      <button @click.prevent="addVa()"
                        class="dark:bg-dark-900 h-11 appearance-none rounded-r-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                          stroke="currentColor" class="w-6 h-6">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                        </svg>
                      </button>
                    </div>
                    <div class="grid grid-cols-2 gap-x-6 my-2">
                      <div v-for="(item, i) in information.variable" :key="i"
                        class="mb-2 p-2 border rounded border-gray-300 dark:border-slate-700 bg-gray-50 dark:bg-gray-800">
                        <!-- Pour chaque clé/valeur dans l’objet -->
                        <div v-for="(val, cle) in item" :key="cle" class="flex items-center gap-2 mb-2">
                          <label class="font-medium text-gray-700 dark:text-gray-300 min-w-[70px]">
                            {{ cle }} :
                          </label>

                          <!-- Si la valeur est un tableau -->
                          <select v-if="Array.isArray(val)"
                            class="border rounded border-gray-300 dark:border-slate-700 px-2 py-1 bg-white dark:bg-gray-700 dark:text-white">
                            <option v-for="(option, idx) in val" :key="idx" :value="option">
                              {{ option }}
                            </option>
                          </select>

                          <!-- Sinon c’est un simple input -->
                          <textarea v-else type="text"
                            class="border rounded border-gray-300 dark:border-slate-700 px-2 py-1 flex-1 bg-white dark:bg-gray-700 dark:text-white w-10 overflow-x-auto"
                            v-model="item[cle]"></textarea>
                        </div>

                        <button
                          class="p-1 bg-red-400 text-white rounded hover:bg-red-600 transition duration-300 ease-in">
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="flex items-center gap-3 px-2 mt-6 lg:justify-end">
              <button @click="isProfileInfoModal = false" type="button"
                class="flex w-full justify-center rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] sm:w-auto">
                Close
              </button>
              <button @click="saveProfile" type="button"
                class="flex w-full justify-center rounded-xl bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600 sm:w-auto">
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </template>
    </Modal>


  </div>
</template>

<script setup>
import { ref } from 'vue'
import Modal from './Modal.vue'

const isProfileInfoModal = ref(false)
const newCAI = ref('')
const newCAV = ref('')
const newCVV = ref('')
const newCVI = ref('')

const newVar = ref('')
const newVC = ref('')
const newVT = ref('')

const saveProfile = () => {
  // Implement save profile logic here
  console.log('Profile saved')
  isProfileInfoModal.value = false
}

const information = ref({
  nomination: 'nomination domaine',
  description: 'description',
  addresseSucursale: 'Adresse Succursale',
  contactSucursale: { email: 'email@.gmail.com', telephone: '0990844332' },
  conditionA: [
    { documentation: 'doc' },
  ],
  conditionV: [
    { documentation: 'doc' },
  ],
  variable: [
    { variable: 'Qualite', Text: 'Pas mal comme qualite', Cote: '5' },
    { variable: 'Nautorite', Text: 'Nautorite pas mal', Cote: '5' },
  ],
});

function addVa() {
  information.value.variable.push({ variable: newVar, Text: newVT, Cote: newVC })
}
function addCA() {
  information.value.conditionA.push({ [newCAI.value]: newCAV.value })
}
function addCV() {
  information.value.conditionV.push({ [newCVI.value]: newCVV.value })
}

function deleteCA(index) {
  information.value.conditionA.splice(index, 1)
}

function deleteCV(index) {
  information.value.conditionV.splice(index, 1)
}
</script>


