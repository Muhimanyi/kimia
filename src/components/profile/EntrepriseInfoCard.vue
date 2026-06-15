<template>
  <div class="animate-fade-in-up">
    <!-- Main Card -->
    <div class="relative overflow-hidden backdrop-blur-xl bg-white/60 dark:bg-gray-900/60 border border-gray-200/50 dark:border-gray-700/50 rounded-xl shadow-2xl p-6 lg:p-6 mb-6 transition-all duration-300 hover:shadow-brand-500/10">
      
      <!-- Decorative Gradient Blob -->
      <div class="absolute -top-6 -right-24 w-64 h-64 bg-brand-500/20 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute -bottom-24 -left-24 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl pointer-events-none"></div>

      <!-- Header Section -->
      <div class="relative z-10 flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between mb-8 pb-8 border-b border-gray-200/50 dark:border-gray-700/50">
        <div class="flex flex-col items-center w-full gap-6 xl:flex-row">
          <!-- Avatar -->
          <div class="relative group">
            <div class="absolute inset-0 bg-gradient-to-r from-brand-500 to-blue-500 rounded-full blur opacity-40 group-hover:opacity-70 transition-opacity duration-300"></div>
            <div class="relative w-24 h-24 overflow-hidden border-4 border-white dark:border-gray-800 rounded-full shadow-lg bg-gray-100 dark:bg-gray-800 flex-shrink-0">
              <img src="/images/user/owner.jpg" alt="user" class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
            </div>
          </div>
          
          <!-- Info -->
          <div class="text-center xl:text-left flex-1">
            <h4 class="text-2xl font-bold text-gray-900 dark:text-white capitalize tracking-tight mb-2">
              {{ information.nomination }}
            </h4>
            <div class="flex flex-col items-center gap-2 xl:flex-row xl:gap-4">
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium bg-brand-50 dark:bg-brand-500/10 text-brand-600 dark:text-brand-400">
                <Briefcase class="w-4 h-4" />
                {{ information.role }}
              </span>
            </div>
          </div>

          <!-- Social Links & Edit -->
          <div class="flex items-center gap-3 xl:justify-end flex-wrap justify-center mt-2 xl:mt-0">
            <a v-if="information.facebook" :href="information.facebook" target="_blank" rel="noopener" class="p-2.5 rounded-xl bg-white/50 dark:bg-gray-800/50 hover:bg-brand-50 dark:hover:bg-brand-500/20 text-gray-500 hover:text-brand-600 dark:text-gray-400 dark:hover:text-brand-400 shadow-sm border border-gray-200/50 dark:border-gray-700/50 transition-all duration-300 hover:-translate-y-1">
              <Facebook class="w-5 h-5" />
            </a>
            <a v-if="information.twitter" :href="information.twitter" target="_blank" rel="noopener" class="p-2.5 rounded-xl bg-white/50 dark:bg-gray-800/50 hover:bg-indigo-50 dark:hover:bg-indigo-500/20 text-gray-500 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 shadow-sm border border-gray-200/50 dark:border-gray-700/50 transition-all duration-300 hover:-translate-y-1">
              <Twitter class="w-5 h-5" />
            </a>
            <a v-if="information.linkedin" :href="information.linkedin" target="_blank" rel="noopener" class="p-2.5 rounded-xl bg-white/50 dark:bg-gray-800/50 hover:bg-blue-50 dark:hover:bg-blue-500/20 text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 shadow-sm border border-gray-200/50 dark:border-gray-700/50 transition-all duration-300 hover:-translate-y-1">
              <Linkedin class="w-5 h-5" />
            </a>
            <a v-if="information.instagram" :href="information.instagram" target="_blank" rel="noopener" class="p-2.5 rounded-xl bg-white/50 dark:bg-gray-800/50 hover:bg-pink-50 dark:hover:bg-pink-500/20 text-gray-500 hover:text-pink-600 dark:text-gray-400 dark:hover:text-pink-400 shadow-sm border border-gray-200/50 dark:border-gray-700/50 transition-all duration-300 hover:-translate-y-1">
              <Instagram class="w-5 h-5" />
            </a>
            <button @click="isProfileInfoModal = true" class="ml-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 text-white shadow-lg shadow-brand-500/30 flex items-center gap-2 font-medium transition-all duration-300 hover:scale-105 active:scale-95">
              <Edit2 class="w-4 h-4" />
              <span>Éditer Profil</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Quick Info Grid -->
      <div class="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div class="p-4 rounded-xl bg-white/40 dark:bg-gray-800/40 border border-gray-200/50 dark:border-gray-700/50 hover:bg-white/60 dark:hover:bg-gray-800/60 transition-colors">
          <div class="flex items-center gap-3 mb-2 text-gray-500 dark:text-gray-400">
            <User class="w-5 h-5 text-brand-500" />
            <span class="text-sm font-medium">Représentant</span>
          </div>
          <p class="text-gray-900 dark:text-white font-semibold">{{ information.representant }}</p>
        </div>
        <div class="p-4 rounded-xl bg-white/40 dark:bg-gray-800/40 border border-gray-200/50 dark:border-gray-700/50 hover:bg-white/60 dark:hover:bg-gray-800/60 transition-colors">
          <div class="flex items-center gap-3 mb-2 text-gray-500 dark:text-gray-400">
            <Mail class="w-5 h-5 text-blue-500" />
            <span class="text-sm font-medium">Email</span>
          </div>
          <p class="text-gray-900 dark:text-white font-semibold">{{ information.email }}</p>
        </div>
        <div class="p-4 rounded-xl bg-white/40 dark:bg-gray-800/40 border border-gray-200/50 dark:border-gray-700/50 hover:bg-white/60 dark:hover:bg-gray-800/60 transition-colors">
          <div class="flex items-center gap-3 mb-2 text-gray-500 dark:text-gray-400">
            <Phone class="w-5 h-5 text-emerald-500" />
            <span class="text-sm font-medium">Téléphone</span>
          </div>
          <p class="text-gray-900 dark:text-white font-semibold">{{ information.telephone }}</p>
        </div>
        <div class="p-4 rounded-xl bg-white/40 dark:bg-gray-800/40 border border-gray-200/50 dark:border-gray-700/50 hover:bg-white/60 dark:hover:bg-gray-800/60 transition-colors">
          <div class="flex items-center gap-3 mb-2 text-gray-500 dark:text-gray-400">
            <Activity class="w-5 h-5 text-purple-500" />
            <span class="text-sm font-medium">Domaine d'activité</span>
          </div>
          <div class="flex flex-wrap gap-1">
            <span v-for="dom in information.domaine" :key="dom" class="text-xs font-semibold px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded-xl">
              {{ dom }}
            </span>
          </div>
        </div>
      </div>

      <!-- Description Section -->
      <div class="relative z-10 p-5 rounded-xl bg-gradient-to-br from-gray-50/50 to-white/50 dark:from-gray-800/30 dark:to-gray-900/30 border border-gray-200/50 dark:border-gray-700/50 mb-8">
        <h5 class="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-3">
          <FileText class="w-4 h-4 text-gray-500" /> À Propos
        </h5>
        <p class="text-gray-600 dark:text-gray-300 leading-relaxed">{{ information.bio }}</p>
      </div>

      <!-- Action Buttons -->
      <div class="relative z-10 flex flex-wrap gap-4 mb-8">
        <router-link to="/Entreprises/32/Produits" class="flex-1 min-w-[200px] group flex items-center justify-between p-4 rounded-xl bg-white/60 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 hover:border-brand-500 transition-all shadow-sm hover:shadow-md">
          <div class="flex items-center gap-4">
            <div class="p-3 bg-brand-50 dark:bg-brand-500/20 text-brand-600 dark:text-brand-400 rounded-xl group-hover:scale-110 transition-transform">
              <Box class="w-6 h-6" />
            </div>
            <div>
              <h6 class="font-semibold text-gray-900 dark:text-white">Produits & Services</h6>
              <p class="text-sm text-gray-500">Gérer le catalogue</p>
            </div>
          </div>
          <ChevronRight class="w-5 h-5 text-gray-400 group-hover:text-brand-500" />
        </router-link>
        
        <router-link to="/Entreprises/32/Ventes" class="flex-1 min-w-[200px] group flex items-center justify-between p-4 rounded-xl bg-white/60 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 hover:border-blue-500 transition-all shadow-sm hover:shadow-md">
          <div class="flex items-center gap-4">
            <div class="p-3 bg-blue-50 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 rounded-xl group-hover:scale-110 transition-transform">
              <ShoppingCart class="w-6 h-6" />
            </div>
            <div>
              <h6 class="font-semibold text-gray-900 dark:text-white">Ventes & Achats</h6>
              <p class="text-sm text-gray-500">Historique des transactions</p>
            </div>
          </div>
          <ChevronRight class="w-5 h-5 text-gray-400 group-hover:text-blue-500" />
        </router-link>
      </div>

      <!-- Details Grids (Conditions / Variables) -->
      <div class="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        <!-- Conditions Achat -->
        <div class="backdrop-blur-sm bg-white/40 dark:bg-gray-800/40 rounded-xl p-5 border border-gray-200/50 dark:border-gray-700/50">
          <h5 class="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
            <ShoppingCart class="w-4 h-4 text-emerald-500" /> Conditions d'Achats
          </h5>
          <div class="space-y-3">
            <div v-for="(item, i) in information.conditionA" :key="i" class="p-3 rounded-xl bg-gray-50/80 dark:bg-gray-900/50 border border-gray-200/50 dark:border-gray-700">
              <div v-for="(val, cle) in item" :key="cle" class="flex items-center gap-3">
                <span class="text-sm font-medium text-gray-500 dark:text-gray-400 min-w-[100px]">{{ cle }} :</span>
                <select v-if="Array.isArray(val)" class="flex-1 bg-white dark:bg-gray-800 border-none rounded-xl text-sm font-medium text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500">
                  <option v-for="(option, idx) in val" :key="idx" :value="option">{{ option }}</option>
                </select>
                <input v-else type="text" class="flex-1 bg-white dark:bg-gray-800 border-none rounded-xl text-sm font-medium text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 px-3 py-1.5" v-model="item[cle]" />
              </div>
            </div>
          </div>
        </div>

        <!-- Conditions Ventes -->
        <div class="backdrop-blur-sm bg-white/40 dark:bg-gray-800/40 rounded-xl p-5 border border-gray-200/50 dark:border-gray-700/50">
          <h5 class="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
            <Tag class="w-4 h-4 text-rose-500" /> Conditions de Ventes
          </h5>
          <div class="space-y-3">
            <div v-for="(item, i) in information.conditionV" :key="i" class="p-3 rounded-xl bg-gray-50/80 dark:bg-gray-900/50 border border-gray-200/50 dark:border-gray-700">
              <div v-for="(val, cle) in item" :key="cle" class="flex items-center gap-3">
                <span class="text-sm font-medium text-gray-500 dark:text-gray-400 min-w-[100px]">{{ cle }} :</span>
                <select v-if="Array.isArray(val)" class="flex-1 bg-white dark:bg-gray-800 border-none rounded-xl text-sm font-medium text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500">
                  <option v-for="(option, idx) in val" :key="idx" :value="option">{{ option }}</option>
                </select>
                <input v-else type="text" class="flex-1 bg-white dark:bg-gray-800 border-none rounded-xl text-sm font-medium text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 px-3 py-1.5" v-model="item[cle]" />
              </div>
            </div>
          </div>
        </div>

        <!-- Variables -->
        <div class="backdrop-blur-sm bg-white/40 dark:bg-gray-800/40 rounded-xl p-5 border border-gray-200/50 dark:border-gray-700/50 lg:col-span-2 mt-2">
          <h5 class="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
            <Star class="w-4 h-4 text-yellow-500" /> Variables & Évaluations
          </h5>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div v-for="(item, i) in information.variable" :key="i" class="p-4 rounded-xl bg-gray-50/80 dark:bg-gray-900/50 border border-gray-200/50 dark:border-gray-700 flex flex-col gap-2">
              <div v-for="(val, cle) in item" :key="cle" class="flex items-start gap-3">
                <span class="text-sm font-medium text-gray-500 dark:text-gray-400 min-w-[80px] pt-1">{{ cle }} :</span>
                <select v-if="Array.isArray(val)" class="flex-1 bg-white dark:bg-gray-800 border-none rounded-xl text-sm font-medium text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500">
                  <option v-for="(option, idx) in val" :key="idx" :value="option">{{ option }}</option>
                </select>
                <textarea v-else rows="1" class="flex-1 bg-white dark:bg-gray-800 border-none rounded-xl text-sm font-medium text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 px-3 py-1.5 resize-none overflow-hidden" v-model="item[cle]"></textarea>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Form -->
    <Modal v-if="isProfileInfoModal" @close="isProfileInfoModal = false">
      <template #body>
        <div class="no-scrollbar relative w-full max-w-4xl overflow-y-auto rounded-xl backdrop-blur-xl bg-white/95 dark:bg-gray-900/95 border border-white/20 dark:border-gray-700/50 p-6 lg:p-6 shadow-2xl">
          <!-- Close btn -->
          <button @click="isProfileInfoModal = false" class="absolute right-6 top-6 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-gray-100/80 text-gray-500 hover:bg-gray-200 hover:text-gray-700 dark:bg-gray-800/80 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white transition-all">
            <X class="w-5 h-5" />
          </button>
          
          <div class="mb-8 pr-14">
            <h4 class="text-2xl font-bold flex items-center gap-3 text-gray-900 dark:text-white">
              <Edit2 class="w-6 h-6 text-brand-500" /> Éditer le Profil
            </h4>
            <p class="text-sm text-gray-500 dark:text-gray-400 mt-2">
              Mettez à jour les informations de l'entreprise.
            </p>
          </div>

          <form class="flex flex-col" @submit.prevent="saveProfile">
            <div class="max-h-[60vh] overflow-y-auto custom-scrollbar pr-2 space-y-8 animate-fade-in-up">
              
              <!-- Section Socials -->
              <div class="p-6 rounded-xl bg-gray-50/50 dark:bg-gray-800/30 border border-gray-100 dark:border-gray-700/50">
                <h5 class="mb-5 text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <Activity class="w-5 h-5 text-brand-500" /> Réseaux Sociaux
                </h5>
                <div class="grid grid-cols-1 gap-5 lg:grid-cols-2">
                  <div class="space-y-1.5">
                    <label class="text-sm font-medium text-gray-700 dark:text-gray-300">Facebook</label>
                    <input type="text" v-model="information.facebook" class="w-full rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 px-4 py-2.5 text-sm focus:ring-2 focus:ring-brand-500 dark:text-white transition-all shadow-sm" />
                  </div>
                  <div class="space-y-1.5">
                    <label class="text-sm font-medium text-gray-700 dark:text-gray-300">Twitter / X</label>
                    <input type="text" v-model="information.twitter" class="w-full rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 px-4 py-2.5 text-sm focus:ring-2 focus:ring-brand-500 dark:text-white transition-all shadow-sm" />
                  </div>
                  <div class="space-y-1.5">
                    <label class="text-sm font-medium text-gray-700 dark:text-gray-300">Linkedin</label>
                    <input type="text" v-model="information.linkedin" class="w-full rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 px-4 py-2.5 text-sm focus:ring-2 focus:ring-brand-500 dark:text-white transition-all shadow-sm" />
                  </div>
                  <div class="space-y-1.5">
                    <label class="text-sm font-medium text-gray-700 dark:text-gray-300">Instagram</label>
                    <input type="text" v-model="information.instagram" class="w-full rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 px-4 py-2.5 text-sm focus:ring-2 focus:ring-brand-500 dark:text-white transition-all shadow-sm" />
                  </div>
                </div>
              </div>

              <!-- General Profile Section -->
              <div class="p-6 rounded-xl bg-gray-50/50 dark:bg-gray-800/30 border border-gray-100 dark:border-gray-700/50">
                <h5 class="mb-5 text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <User class="w-5 h-5 text-blue-500" /> Informations Générales
                </h5>
                <div class="grid grid-cols-1 gap-5 lg:grid-cols-2">
                  <div class="space-y-1.5 col-span-2 lg:col-span-1">
                    <label class="text-sm font-medium text-gray-700 dark:text-gray-300">Nomination</label>
                    <input type="text" v-model="information.nomination" class="w-full rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 px-4 py-2.5 text-sm focus:ring-2 focus:ring-brand-500 dark:text-white shadow-sm" />
                  </div>
                  <div class="space-y-1.5 col-span-2 lg:col-span-1">
                    <label class="text-sm font-medium text-gray-700 dark:text-gray-300">Représentant</label>
                    <input type="text" v-model="information.representant" class="w-full rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 px-4 py-2.5 text-sm focus:ring-2 focus:ring-brand-500 dark:text-white shadow-sm" />
                  </div>
                  <div class="space-y-1.5 col-span-2 lg:col-span-1">
                    <label class="text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                    <input type="email" v-model="information.email" class="w-full rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 px-4 py-2.5 text-sm focus:ring-2 focus:ring-brand-500 dark:text-white shadow-sm" />
                  </div>
                  <div class="space-y-1.5 col-span-2 lg:col-span-1">
                    <label class="text-sm font-medium text-gray-700 dark:text-gray-300">Téléphone</label>
                    <input type="text" v-model="information.telephone" class="w-full rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 px-4 py-2.5 text-sm focus:ring-2 focus:ring-brand-500 dark:text-white shadow-sm" />
                  </div>
                  <div class="space-y-1.5 col-span-2">
                    <label class="text-sm font-medium text-gray-700 dark:text-gray-300">Description (Bio)</label>
                    <textarea v-model="information.bio" rows="3" class="w-full rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 px-4 py-2.5 text-sm focus:ring-2 focus:ring-brand-500 dark:text-white shadow-sm resize-none"></textarea>
                  </div>
                  
                  <!-- Domaines -->
                  <div class="space-y-3 col-span-2">
                    <label class="text-sm font-medium text-gray-700 dark:text-gray-300">Domaines d'activité</label>
                    <div class="flex items-center gap-2">
                      <input v-model="newDO" list="listDomaine" type="text" placeholder="Ajouter un domaine..." class="flex-1 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 px-4 py-2.5 text-sm focus:ring-2 focus:ring-brand-500 dark:text-white shadow-sm" />
                      <datalist id="listDomaine">
                        <option v-for="dom in domaineA" :key="dom" :value="dom"></option>
                      </datalist>
                      <button @click.prevent="addDO" class="px-4 py-2.5 rounded-xl bg-brand-50 dark:bg-brand-500/20 text-brand-600 dark:text-brand-400 font-medium hover:bg-brand-100 transition-colors flex items-center gap-2">
                        <Plus class="w-4 h-4" /> Ajouter
                      </button>
                    </div>
                    <div class="flex flex-wrap gap-2 mt-3">
                      <div v-for="domai in information.domaine" :key="domai" class="flex items-center gap-2 px-3 py-1.5 bg-gray-100 dark:bg-gray-800 rounded-xl text-sm border border-gray-200 dark:border-gray-700">
                        <span class="text-gray-800 dark:text-gray-200">{{ domai }}</span>
                        <button @click.prevent="deleteDo(domai)" class="text-rose-500 hover:text-rose-600 transition-colors">
                          <X class="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Conditions & Variables (Forms) -->
              <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <!-- Achat -->
                <div class="p-6 rounded-xl bg-gray-50/50 dark:bg-gray-800/30 border border-gray-100 dark:border-gray-700/50">
                  <h5 class="mb-4 text-sm font-semibold text-gray-900 dark:text-white">Conditions d'Achat</h5>
                  <div class="flex gap-2 mb-4">
                    <input type="text" v-model="newCAI" placeholder="Clé" class="w-1/2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 px-3 py-2 text-sm focus:ring-2 focus:ring-brand-500 dark:text-white" />
                    <input type="text" v-model="newCAV" placeholder="Valeur" class="w-1/2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 px-3 py-2 text-sm focus:ring-2 focus:ring-brand-500 dark:text-white" />
                    <button @click.prevent="addCA()" class="p-2 rounded-xl bg-emerald-50 text-emerald-600 hover:bg-emerald-100 transition-colors">
                      <Plus class="w-5 h-5" />
                    </button>
                  </div>
                  <div class="space-y-2">
                    <div v-for="(item, i) in information.conditionA" :key="i" class="flex flex-col gap-2 p-3 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 relative group">
                      <div v-for="(val, cle) in item" :key="cle" class="flex items-center gap-2 pr-8">
                        <span class="text-sm font-medium text-gray-600 dark:text-gray-400 min-w-[70px] truncate">{{ cle }}:</span>
                        <input v-if="!Array.isArray(val)" type="text" v-model="item[cle]" class="flex-1 bg-transparent border-none text-sm focus:ring-0 p-0 text-gray-900 dark:text-white" />
                      </div>
                      <button @click.prevent="deleteCA(i)" class="absolute right-2 top-2 p-1.5 text-rose-400 hover:bg-rose-50 hover:text-rose-600 rounded-xl transition-colors opacity-0 group-hover:opacity-100">
                        <Trash2 class="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <!-- Vente -->
                <div class="p-6 rounded-xl bg-gray-50/50 dark:bg-gray-800/30 border border-gray-100 dark:border-gray-700/50">
                  <h5 class="mb-4 text-sm font-semibold text-gray-900 dark:text-white">Conditions de Vente</h5>
                  <div class="flex gap-2 mb-4">
                    <input type="text" v-model="newCVI" placeholder="Clé" class="w-1/2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 px-3 py-2 text-sm focus:ring-2 focus:ring-brand-500 dark:text-white" />
                    <input type="text" v-model="newCVV" placeholder="Valeur" class="w-1/2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 px-3 py-2 text-sm focus:ring-2 focus:ring-brand-500 dark:text-white" />
                    <button @click.prevent="addCV()" class="p-2 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-100 transition-colors">
                      <Plus class="w-5 h-5" />
                    </button>
                  </div>
                  <div class="space-y-2">
                    <div v-for="(item, i) in information.conditionV" :key="i" class="flex flex-col gap-2 p-3 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 relative group">
                      <div v-for="(val, cle) in item" :key="cle" class="flex items-center gap-2 pr-8">
                        <span class="text-sm font-medium text-gray-600 dark:text-gray-400 min-w-[70px] truncate">{{ cle }}:</span>
                        <input v-if="!Array.isArray(val)" type="text" v-model="item[cle]" class="flex-1 bg-transparent border-none text-sm focus:ring-0 p-0 text-gray-900 dark:text-white" />
                      </div>
                      <button @click.prevent="deleteCV(i)" class="absolute right-2 top-2 p-1.5 text-rose-400 hover:bg-rose-50 hover:text-rose-600 rounded-xl transition-colors opacity-0 group-hover:opacity-100">
                        <Trash2 class="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <!-- Variables Extra -->
                <div class="p-6 rounded-xl bg-gray-50/50 dark:bg-gray-800/30 border border-gray-100 dark:border-gray-700/50 lg:col-span-2">
                  <h5 class="mb-4 text-sm font-semibold text-gray-900 dark:text-white">Variables / Évaluations</h5>
                  <div class="flex gap-2 mb-4">
                    <input type="text" placeholder="Nom Variable" v-model="newVar" class="w-1/3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 px-3 py-2 text-sm focus:ring-2 focus:ring-brand-500 dark:text-white" />
                    <input type="text" placeholder="Valeur" v-model="newVT" class="w-1/3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 px-3 py-2 text-sm focus:ring-2 focus:ring-brand-500 dark:text-white" />
                    <input type="number" placeholder="Cote" v-model="newVC" class="w-24 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 px-3 py-2 text-sm focus:ring-2 focus:ring-brand-500 dark:text-white" />
                    <button @click.prevent="addVa()" class="p-2 rounded-xl bg-yellow-50 text-yellow-600 hover:bg-yellow-100 transition-colors">
                      <Plus class="w-5 h-5" />
                    </button>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div v-for="(item, i) in information.variable" :key="i" class="flex flex-col gap-2 p-3 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 relative group">
                      <div v-for="(val, cle) in item" :key="cle" class="flex items-center gap-2 pr-8">
                        <span class="text-sm font-medium text-gray-600 dark:text-gray-400 min-w-[70px] truncate">{{ cle }}:</span>
                        <input v-if="!Array.isArray(val)" type="text" v-model="item[cle]" class="flex-1 bg-transparent border-none text-sm focus:ring-0 p-0 text-gray-900 dark:text-white" />
                      </div>
                      <button @click.prevent="information.variable.splice(i, 1)" class="absolute right-2 top-2 p-1.5 text-rose-400 hover:bg-rose-50 hover:text-rose-600 rounded-xl transition-colors opacity-0 group-hover:opacity-100">
                        <Trash2 class="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            <!-- Modal Footer -->
            <div class="flex items-center justify-end gap-3 mt-8 pt-6 border-t border-gray-100 dark:border-gray-800">
              <button @click="isProfileInfoModal = false" type="button" class="px-5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                Annuler
              </button>
              <button type="submit" class="px-6 py-2.5 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 text-white text-sm font-medium shadow-lg shadow-brand-500/30 hover:scale-105 active:scale-95 transition-all flex items-center gap-2">
                <Check class="w-4 h-4" />
                D'accord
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
import {
  Facebook, Twitter, Linkedin, Instagram, Edit2, MapPin, Mail, Phone, 
  Briefcase, Plus, Trash2, X, Check, Activity, Box, ShoppingCart, Tag, 
  Star, User, FileText, ChevronRight
} from 'lucide-vue-next'

const isProfileInfoModal = ref(false)
const newCAI = ref('')
const newCAV = ref('')
const newCVV = ref('')
const newCVI = ref('')
const newDO = ref('')

const newVar = ref('')
const newVC = ref('')
const newVT = ref('')

const saveProfile = () => {
  // Implement save profile logic here
  console.log('Profile saved')
  isProfileInfoModal.value = false
}

const domaineA = ref(['domaine 1', 'domaine 2'])
const information = ref({
  nomination: 'Mulose Entreprise',
  role: 'Logistic Entreprise',
  representant: 'King Kong',
  email: 'mulose@gmail.com',
  telephone: '0990844336',
  bio: 'lorem impsum ',
  facebook: 'https://facebook.com/myprofil',
  instagram: 'https://instagram.com/myprofil',
  twitter: 'https://x.com/myprofil',
  linkedin: 'https://linkedin.com/myprofil',
  domaine: ['domaine 1', 'domaine 2'],
  conditionA: [
    // { QuantiteMinimum: '20T' },
    // { incortem: ['EXW', 'FCA', 'CPT', 'CIP', 'DAP', 'DPU', 'DDP', 'FAS', 'FOB', 'CFR', 'CIF'] },
    { documentation: 'doc' },
  ],
  conditionV: [
    // { QuantiteMinimum: '20T' },
    // { incortem: ['EXW', 'FCA', 'CPT', 'CIP', 'DAP', 'DPU', 'DDP', 'FAS', 'FOB', 'CFR', 'CIF'] },
    { documentation: 'doc' },
  ],
  variable: [
    { variable: 'Qualite', Text: 'Pas mal comme qualite', Cote: '5' },
    { variable: 'Qualite', Text: 'Pas mal comme qualite', Cote: '5' },
  ],
})

function addVa() {
  information.value.variable.push({ variable: newVar.value, Text: newVT.value, Cote: newVC.value })
}

function addCA() {
  information.value.conditionA.push({ [newCAI.value]: newCAV.value })
}
function addCV() {
  information.value.conditionV.push({ [newCVI.value]: newCVV.value })
}
function addDO() {
  information.value.domaine.push(newDO.value)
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


