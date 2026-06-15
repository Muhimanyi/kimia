<template>
  <FullScreenLayout>
    <div class="relative p-4 lg:p-6 bg-white z-1 dark:bg-gray-900">
      <div class="relative flex flex-col justify-center w-full h-screen lg:flex-row dark:bg-gray-900">
        <!-- Form Section -->
        <div class="flex flex-col flex-1 w-full lg:w-1/2 overflow-y-auto">
          <div class="w-full max-w-2xl pt-6 mx-auto pb-8">
            <router-link to="/"
              class="inline-flex items-center text-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300">
              <svg class="stroke-current" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20"
                fill="none">
                <path d="M12.7083 5L7.5 10.2083L12.7083 15.4167" stroke="" stroke-width="1.5" stroke-linecap="round"
                  stroke-linejoin="round" />
              </svg>
              Back to dashboard
            </router-link>
          </div>
          <!-- Form -->
          <div class="flex flex-col justify-center flex-1 w-full max-w-2xl mx-auto px-4">
            <div class="mb-6">
              <h1 class="mb-2 font-semibold text-gray-800 text-title-sm dark:text-white/90 sm:text-title-md">
                Créer votre compte & votre entreprise
              </h1>
              <p class="text-sm text-gray-500 dark:text-gray-400">
                Enregistrez votre entreprise et configurez votre espace de travail!
              </p>
            </div>

            <form @submit.prevent="handleSubmit">
              <div class="space-y-6">

                <!-- Section: Informations Entreprise -->
                <div class="p-5 bg-slate-50 dark:bg-slate-800/30 rounded-xl border border-slate-200 dark:border-slate-700">
                  <h3 class="text-sm font-black uppercase text-slate-700 dark:text-white mb-4 flex items-center gap-2">
                    <Building2 class="w-4 h-4 text-emerald-600" />
                    Informations de l'Entreprise
                  </h3>
                  
                  <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <!-- Logo Upload -->
                    <div class="sm:col-span-2">
                      <label class="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-400">
                        Logo de l'Entreprise
                      </label>
                      <div class="flex items-center gap-4">
                        <div class="relative">
                          <div v-if="logoPreview" class="w-20 h-20 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-600 bg-white">
                            <img :src="logoPreview" class="w-full h-full object-cover" />
                          </div>
                          <div v-else class="w-20 h-20 rounded-xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center border border-dashed border-slate-300 dark:border-slate-600">
                            <Building2 class="w-8 h-8 text-slate-400" />
                          </div>
                        </div>
                        <div class="flex-1">
                          <input type="file" id="logo" accept="image/*" @change="handleLogoUpload"
                            class="hidden" ref="logoInput" />
                          <label for="logo"
                            class="inline-flex items-center px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-xl cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700">
                            <Upload class="w-4 h-4 mr-2" />
                            Téléverser logo
                          </label>
                          <p class="text-[10px] text-slate-400 mt-1">PNG, JPG max 2MB</p>
                        </div>
                      </div>
                    </div>

                    <!-- Nom Entreprise -->
                    <div class="sm:col-span-2">
                      <label for="companyName" class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                        Nom de l'Entreprise <span class="text-error-500">*</span>
                      </label>
                      <input v-model="companyName" type="text" id="companyName" placeholder="Ex: Amani Vision SARL"
                        class="dark:bg-dark-900 h-11 w-full rounded-xl border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800" />
                    </div>

                    <!-- Slogan -->
                    <div class="sm:col-span-2">
                      <label for="slogan" class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                        Slogan / Devise
                      </label>
                      <input v-model="slogan" type="text" id="slogan" placeholder="Ex: Construire l'avenir ensemble"
                        class="dark:bg-dark-900 h-11 w-full rounded-xl border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800" />
                    </div>

                    <!-- Téléphone Principal -->
                    <div>
                      <label for="phone" class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                        Téléphone Principal <span class="text-error-500">*</span>
                      </label>
                      <input v-model="phone" type="tel" id="phone" placeholder="+243 810 000 000"
                        class="dark:bg-dark-900 h-11 w-full rounded-xl border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800" />
                    </div>

                    <!-- Téléphone Secondaire -->
                    <div>
                      <label for="phone2" class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                        Téléphone Secondaire
                      </label>
                      <input v-model="phone2" type="tel" id="phone2" placeholder="+243 820 000 000"
                        class="dark:bg-dark-900 h-11 w-full rounded-xl border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800" />
                    </div>

                    <!-- Email Entreprise -->
                    <div>
                      <label for="companyEmail" class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                        Email Entreprise
                      </label>
                      <input v-model="companyEmail" type="email" id="companyEmail" placeholder="contact@entreprise.cd"
                        class="dark:bg-dark-900 h-11 w-full rounded-xl border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800" />
                    </div>

                    <!-- Site Web -->
                    <div>
                      <label for="website" class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                        Site Web
                      </label>
                      <input v-model="website" type="url" id="website" placeholder="https://www.entreprise.cd"
                        class="dark:bg-dark-900 h-11 w-full rounded-xl border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800" />
                    </div>

                    <!-- Adresse -->
                    <div class="sm:col-span-2">
                      <label for="address" class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                        Adresse
                      </label>
                      <textarea v-model="address" id="address" rows="2" placeholder="Avenue, Ville, Pays"
                        class="dark:bg-dark-900 w-full rounded-xl border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"></textarea>
                    </div>

                    <!-- ID National -->
                    <div>
                      <label for="idNat" class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                        ID National / Numéro Impôt
                      </label>
                      <input v-model="idNat" type="text" id="idNat" placeholder="01/2026/0001234"
                        class="dark:bg-dark-900 h-11 w-full rounded-xl border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800" />
                    </div>

                    <!-- RCCM -->
                    <div>
                      <label for="rccm" class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                        RCCM
                      </label>
                      <input v-model="rccm" type="text" id="rccm" placeholder="KIN/2026/B/0001"
                        class="dark:bg-dark-900 h-11 w-full rounded-xl border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800" />
                    </div>

                    <!-- Numéro Contribuable -->
                    <div>
                      <label for="numContribuable" class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                        Numéro Contribuable
                      </label>
                      <input v-model="numContribuable" type="text" id="numContribuable" placeholder="A123456789Z"
                        class="dark:bg-dark-900 h-11 w-full rounded-xl border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800" />
                    </div>

                    <!-- Secteur Activité -->
                    <div>
                      <label for="secteur" class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                        Secteur d'Activité
                      </label>
                      <select v-model="secteur" id="secteur"
                        class="dark:bg-dark-900 h-11 w-full rounded-xl border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800">
                        <option value="">Sélectionner...</option>
                        <option value="commerce">Commerce</option>
                        <option value="construction">Construction</option>
                        <option value="import_export">Import/Export</option>
                        <option value="logistique">Logistique</option>
                        <option value="services">Services</option>
                        <option value="industrie">Industrie</option>
                        <option value="autre">Autre</option>
                      </select>
                    </div>
                  </div>
                </div>

                <!-- Section: Compte Utilisateur -->
                <div class="p-5 bg-slate-50 dark:bg-slate-800/30 rounded-xl border border-slate-200 dark:border-slate-700">
                  <h3 class="text-sm font-black uppercase text-slate-700 dark:text-white mb-4 flex items-center gap-2">
                    <User class="w-4 h-4 text-emerald-600" />
                    Informations du Compte
                  </h3>
                  
                  <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <!-- First Name -->
                    <div>
                      <label for="firstName" class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                        Prénom <span class="text-error-500">*</span>
                      </label>
                      <input v-model="firstName" type="text" id="firstName" placeholder="Votre prénom"
                        class="dark:bg-dark-900 h-11 w-full rounded-xl border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800" />
                    </div>
                    <!-- Last Name -->
                    <div>
                      <label for="lastName" class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                        Nom <span class="text-error-500">*</span>
                      </label>
                      <input v-model="lastName" type="text" id="lastName" placeholder="Votre nom"
                        class="dark:bg-dark-900 h-11 w-full rounded-xl border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800" />
                    </div>
                  </div>
                  <!-- Email -->
                  <div class="mt-4">
                    <label for="email" class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                      Email <span class="text-error-500">*</span>
                    </label>
                    <input v-model="email" type="email" id="email" placeholder="votre@email.com"
                      class="dark:bg-dark-900 h-11 w-full rounded-xl border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800" />
                  </div>
                  <!-- Password -->
                  <div class="mt-4">
                    <label for="password" class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                      Mot de passe <span class="text-error-500">*</span>
                    </label>
                    <div class="relative">
                      <input v-model="password" :type="showPassword ? 'text' : 'password'" id="password"
                        placeholder="Créer un mot de passe"
                        class="dark:bg-dark-900 h-11 w-full rounded-xl border border-gray-300 bg-transparent py-2.5 pl-4 pr-11 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800" />
                      <span @click="togglePasswordVisibility"
                        class="absolute z-30 text-gray-500 -translate-y-1/2 cursor-pointer right-4 top-1/2 dark:text-gray-400">
                        <svg v-if="!showPassword" class="fill-current" width="20" height="20" viewBox="0 0 20 20"
                          fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path fill-rule="evenodd" clip-rule="evenodd"
                            d="M10.0002 13.8619C7.23361 13.8619 4.86803 12.1372 3.92328 9.70241C4.86804 7.26761 7.23361 5.54297 10.0002 5.54297C12.7667 5.54297 15.1323 7.26762 16.0771 9.70243C15.1323 12.1372 12.7667 13.8619 10.0002 13.8619ZM10.0002 4.04297C6.48191 4.04297 3.49489 6.30917 2.4155 9.4593C2.3615 9.61687 2.3615 9.78794 2.41549 9.94552C3.49488 13.0957 6.48191 15.3619 10.0002 15.3619C13.5184 15.3619 16.5055 13.0957 17.5849 9.94555C17.6389 9.78797 17.6389 9.6169 17.5849 9.45932C16.5055 6.30919 13.5184 4.04297 10.0002 4.04297Z"
                            fill="#98A2B3" />
                        </svg>
                        <svg v-else class="fill-current" width="20" height="20" viewBox="0 0 20 20" fill="none"
                          xmlns="http://www.w3.org/2000/svg">
                          <path fill-rule="evenodd" clip-rule="evenodd"
                            d="M4.63803 3.57709C4.34513 3.2842 3.87026 3.2842 3.57737 3.57709C3.28447 3.86999 3.28447 4.34486 3.57737 4.63775L4.85323 5.91362C3.74609 6.84199 2.89363 8.06395 2.4155 9.45936C2.3615 9.61694 2.3615 9.78801 2.41549 9.94558C3.49488 13.0957 6.48191 15.3619 10.0002 15.3619C11.255 15.3619 12.4422 15.0737 13.4994 14.5598L15.3625 16.4229C15.6554 16.7158 16.1302 16.7158 16.4231 16.4229C16.716 16.13 16.716 15.6551 16.4231 15.3622L4.63803 3.57709ZM12.3608 13.4212L10.4475 11.5079C10.3061 11.5423 10.1584 11.5606 10.0064 11.5606H9.99151C8.96527 11.5606 8.13333 10.7286 8.13333 9.70237C8.13333 9.5461 8.15262 9.39434 8.18895 9.24933L5.91885 6.97923C5.03505 7.69015 4.34057 8.62704 3.92328 9.70247C4.86803 12.1373 7.23361 13.8619 10.0002 13.8619C10.8326 13.8619 11.6287 13.7058 12.3608 13.4212ZM16.0771 9.70249C15.7843 10.4569 15.3552 11.1432 14.8199 11.7311L15.8813 12.7925C16.6329 11.9813 17.2187 11.0143 17.5849 9.94561C17.6389 9.78803 17.6389 9.61696 17.5849 9.45938C16.5055 6.30925 13.5184 4.04303 10.0002 4.04303C9.13525 4.04303 8.30244 4.17999 7.52218 4.43338L8.75139 5.66259C9.1556 5.58413 9.57311 5.54303 10.0002 5.54303C12.7667 5.54303 15.1323 7.26768 16.0771 9.70249Z"
                            fill="#98A2B3" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>

                <!-- Terms Checkbox -->
                <div>
                  <div>
                    <label for="checkboxLabelOne"
                      class="flex items-start text-sm font-normal text-gray-700 cursor-pointer select-none dark:text-gray-400">
                      <div class="relative">
                        <input v-model="agreeToTerms" type="checkbox" id="checkboxLabelOne" class="sr-only" />
                        <div :class="agreeToTerms
                          ? 'border-brand-500 bg-brand-500'
                          : 'bg-transparent border-gray-300 dark:border-gray-700'
                          " class="mr-3 flex h-5 w-5 items-center justify-center rounded-xl border-[1.25px]">
                          <span :class="agreeToTerms ? '' : 'opacity-0'">
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                              xmlns="http://www.w3.org/2000/svg">
                              <path d="M11.6666 3.5L5.24992 9.91667L2.33325 7" stroke="white" stroke-width="1.94437"
                                stroke-linecap="round" stroke-linejoin="round" />
                            </svg>
                          </span>
                        </div>
                      </div>
                      <p class="inline-block font-normal text-gray-500 dark:text-gray-400">
                        En créant un compte, vous acceptez nos
                        <span class="text-gray-800 dark:text-white/90">
                          Termes et Conditions
                        </span>
                      </p>
                    </label>
                  </div>
                </div>

                <!-- Submit Button -->
                <div>
                  <button type="submit"
                    class="flex items-center justify-center w-full px-4 py-3 text-sm font-medium text-white transition rounded-xl bg-brand-500 shadow-theme-xs hover:bg-brand-600">
                    Créer mon compte
                  </button>
                </div>
              </div>
            </form>

            <div class="mt-5">
              <p class="text-sm font-normal text-center text-gray-700 dark:text-gray-400 sm:text-start">
                Déjà un compte?
                <router-link to="/signin" class="text-brand-500 hover:text-brand-600 dark:text-brand-400">Se connecter</router-link>
              </p>
            </div>
          </div>
        </div>

        <!-- Right Side - Visual -->
        <div class="relative items-center hidden w-full h-full lg:w-1/2 bg-gradient-to-br from-emerald-600 to-emerald-800 dark:bg-white/5 lg:grid">
          <div class="flex items-center justify-center z-1">
            <div class="flex flex-col items-center max-w-md text-white text-center p-8">
              <div class="w-24 h-24 bg-white/10 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-sm">
                <Building2 class="w-12 h-12 text-white" />
              </div>
              <h2 class="text-2xl font-black mb-3 uppercase tracking-tight">
                Démarrez votre activité
              </h2>
              <p class="text-emerald-100 text-sm">
                Créez votre compte et configurez votre entreprise en quelques clics. Gérez vos documents, vos clients et vos finances en un seul endroit.
              </p>
              <div class="mt-8 grid grid-cols-1 gap-4 w-full max-w-xs">
                <div class="flex items-center gap-3 bg-white/10 p-3 rounded-xl backdrop-blur-sm">
                  <div class="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                    <FileCheck class="w-4 h-4" />
                  </div>
                  <span class="text-sm text-left">Documents numériques</span>
                </div>
                <div class="flex items-center gap-3 bg-white/10 p-3 rounded-xl backdrop-blur-sm">
                  <div class="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                    <Users class="w-4 h-4" />
                  </div>
                  <span class="text-sm text-left">Gestion des clients</span>
                </div>
                <div class="flex items-center gap-3 bg-white/10 p-3 rounded-xl backdrop-blur-sm">
                  <div class="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                    <Wallet class="w-4 h-4" />
                  </div>
                  <span class="text-sm text-left">Suivi financier</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </FullScreenLayout>
</template>

<script setup lang="ts">
import FullScreenLayout from '@/components/layout/FullScreenLayout.vue'
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { 
  Building2, User, Upload, 
  FileCheck, Users, Wallet
} from 'lucide-vue-next'

const router = useRouter()

// Entreprise fields
const companyName = ref('')
const slogan = ref('')
const phone = ref('')
const phone2 = ref('')
const companyEmail = ref('')
const website = ref('')
const address = ref('')
const idNat = ref('')
const rccm = ref('')
const numContribuable = ref('')
const secteur = ref('')
const logoPreview = ref<string | null>(null)
const logoFile = ref<File | null>(null)

// User fields
const firstName = ref('')
const lastName = ref('')
const email = ref('')
const password = ref('')
const showPassword = ref(false)
const agreeToTerms = ref(false)

const togglePasswordVisibility = () => {
  showPassword.value = !showPassword.value
}

const handleLogoUpload = (event: Event) => {
  const target = event.target as HTMLInputElement
  if (target.files && target.files[0]) {
    logoFile.value = target.files[0]
    const reader = new FileReader()
    reader.onload = (e) => {
      logoPreview.value = e.target?.result as string
    }
    reader.readAsDataURL(target.files[0])
  }
}

const handleSubmit = () => {
  const data = {
    entreprise: {
      nom: companyName.value,
      slogan: slogan.value,
      telephones: [phone.value, phone2.value].filter(p => p),
      email: companyEmail.value,
      website: website.value,
      adresse: address.value,
      idNat: idNat.value,
      rccm: rccm.value,
      numContribuable: numContribuable.value,
      secteur: secteur.value,
      logo: logoFile.value
    },
    utilisateur: {
      firstName: firstName.value,
      lastName: lastName.value,
      email: email.value,
      password: password.value
    }
  }
  
  console.log('Form submitted:', data)
  // TODO: Appeler API pour créer entreprise et utilisateur
  // router.push('/dashboard')
}
</script>