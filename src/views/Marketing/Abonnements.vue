<template>
  <AdminLayout>
    <div class="p-6 space-y-8 animate-in fade-in duration-700 font-inter text-amani-neutral dark:text-slate-100 pb-20">

      <!-- HEADER SECTION -->
      <div class="relative group">
        <div
          class="absolute -inset-1 bg-gradient-to-r from-amani-primary to-amani-accent rounded-xl blur opacity-10 group-hover:opacity-20 transition duration-1000">
        </div>
        <div
          class="relative bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl p-6 rounded-xl border border-white dark:border-slate-800 shadow-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6 overflow-hidden">
          <div class="absolute top-0 right-0 w-64 h-64 bg-amani-primary/5 rounded-xl -mr-32 -mt-32 transition-transform group-hover:scale-110 duration-1000"></div>

          <div class="flex items-center gap-6 relative z-10">
            <div
              class="p-5 bg-amani-primary text-white rounded-xl shadow-2xl rotate-3 group-hover:rotate-0 transition-transform duration-500 flex items-center justify-center">
              <Ticket class="w-8 h-8 drop-shadow-lg" />
            </div>
            <div>
              <h1
                class="text-3xl font-black uppercase tracking-tighter text-amani-primary dark:text-white leading-none font-poppins">
                Abonnements <span class="text-amani-accent">Clients</span>
              </h1>
              <p class="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-3 flex items-center gap-2">
                <span class="w-2 h-2 bg-amani-accent rounded-full animate-pulse"></span>
                Gestion des forfaits & Services Récurrents
              </p>
            </div>
          </div>

          <div class="flex gap-3 relative z-10">
            <button @click="showPlanConfigModal = true"
              class="px-6 py-4 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-xl text-[11px] font-black uppercase hover:bg-slate-200 dark:hover:bg-slate-700 transition-all flex items-center gap-3">
              <Settings class="w-5 h-5" /> Configurer Forfaits
            </button>
            <button @click="openAddModal"
              class="px-8 py-4 bg-amani-primary text-white rounded-xl text-[11px] font-black uppercase hover:bg-amani-primary/90 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-amani-primary/20 flex items-center gap-3 font-poppins">
              <Plus class="w-5 h-5" /> Nouveau Abonnement
            </button>
          </div>
        </div>
      </div>

      <!-- TABS -->
      <div class="flex gap-2 border-b border-slate-200 dark:border-slate-700 pb-2">
        <button @click="activeTab = 'subscriptions'" :class="activeTab === 'subscriptions' ? 'bg-amani-primary text-white' : 'text-slate-400 hover:text-slate-600'"
          class="px-6 py-3 rounded-t-xl text-xs font-black uppercase transition-all">Abonnements</button>
        <button @click="activeTab = 'config'" :class="activeTab === 'config' ? 'bg-amani-primary text-white' : 'text-slate-400 hover:text-slate-600'"
          class="px-6 py-3 rounded-t-xl text-xs font-black uppercase transition-all">Configuration des Forfaits</button>
      </div>

      <!-- TAB: SUBSCRIPTIONS -->
      <div v-if="activeTab === 'subscriptions'" class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- TABLE / LIST CONTENT -->
        <div
          class="lg:col-span-2 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-2xl min-h-[500px] flex flex-col p-6 relative overflow-hidden group">
          <div class="absolute inset-0 bg-amani-primary/[0.02] opacity-0 group-hover:opacity-100 transition-opacity"></div>
          
          <div class="flex justify-between items-center mb-8 relative z-10">
            <h3 class="text-xl font-black uppercase tracking-tighter text-amani-primary dark:text-white font-poppins">
              Abonnements Actifs
            </h3>
            <div class="flex gap-2">
              <input v-model="searchQuery" type="text" placeholder="Rechercher..."
                class="px-4 py-2 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs font-black uppercase outline-none border border-slate-100 dark:border-slate-700" />
            </div>
          </div>

          <!-- TABLE -->
          <div class="relative z-10 overflow-x-auto flex-1">
            <table class="w-full text-left">
              <thead>
                <tr class="text-[10px] font-black uppercase text-slate-400 border-b border-slate-100 dark:border-slate-700">
                  <th class="py-4 px-4">Client</th>
                  <th class="py-4 px-4">Produit/Service</th>
                  <th class="py-4 px-4">Forfait</th>
                  <th class="py-4 px-4">Durée</th>
                  <th class="py-4 px-4">Prix</th>
                  <th class="py-4 px-4">Statut</th>
                  <th class="py-4 px-4">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-50 dark:divide-slate-800">
                <tr v-for="sub in filteredSubscriptions" :key="sub.id" 
                  class="group/row hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all">
                  <td class="py-4 px-4">
                    <div>
                      <p class="text-sm font-black text-slate-800 dark:text-white uppercase">{{ sub.clientName }}</p>
                      <p class="text-[9px] text-slate-400">{{ sub.clientId }}</p>
                    </div>
                  </td>
                  <td class="py-4 px-4">
                    <div class="flex items-center gap-2">
                      <component :is="sub.productType === 'service' ? Wrench : Package" class="w-4 h-4 text-amani-accent" />
                      <span class="text-xs font-black text-slate-700 dark:text-slate-300 uppercase">{{ sub.productName }}</span>
                    </div>
                  </td>
                  <td class="py-4 px-4">
                    <span class="text-xs font-black text-amani-primary uppercase">{{ sub.planName }}</span>
                  </td>
                  <td class="py-4 px-4">
                    <span class="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-[9px] font-black uppercase text-slate-600 dark:text-slate-300">
                      {{ sub.duration }}
                    </span>
                  </td>
                  <td class="py-4 px-4">
                    <span class="text-sm font-black text-amani-accent">{{ sub.price }} $</span>
                  </td>
                  <td class="py-4 px-4">
                    <span :class="sub.status === 'Actif' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'"
                      class="px-3 py-1 rounded-full text-[9px] font-black uppercase">
                      {{ sub.status }}
                    </span>
                  </td>
                  <td class="py-4 px-4">
                    <div class="flex gap-2">
                      <button @click="duplicateSubscription(sub)" title="Dupliquer pour ce client" class="p-2 hover:bg-amani-primary/10 rounded-lg transition-colors">
                        <Copy class="w-4 h-4 text-slate-400" />
                      </button>
                      <button @click="editSubscription(sub)" class="p-2 hover:bg-amani-primary/10 rounded-lg transition-colors">
                        <Edit class="w-4 h-4 text-slate-400" />
                      </button>
                      <button @click="deleteSubscription(sub.id)" class="p-2 hover:bg-red-100 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                        <Trash2 class="w-4 h-4 text-red-400" />
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>

            <div v-if="filteredSubscriptions.length === 0"
              class="flex flex-col items-center justify-center py-16 text-slate-300">
              <CreditCard class="w-16 h-16 mb-4 opacity-30" />
              <p class="text-xs font-black uppercase tracking-widest opacity-50">Aucun abonnement trouvé</p>
            </div>
          </div>
        </div>

        <!-- SIDEBAR / STATS -->
        <div class="space-y-8">
          <div
            class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-2xl p-8 relative overflow-hidden group">
            <div class="absolute -right-4 -top-4 w-24 h-24 bg-amani-primary/5 rounded-xl group-hover:scale-150 transition-transform duration-1000"></div>
            
            <h4 class="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] mb-8 flex items-center gap-3">
              <div class="w-6 h-1 bg-amani-accent rounded-xl"></div>
              Forfaits Disponibles
            </h4>
            
            <ul class="space-y-6">
              <li v-for="(plan, idx) in plans" :key="idx"
                class="flex items-center justify-between group/item p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all border border-transparent hover:border-slate-100 dark:hover:border-slate-700">
                <div class="text-left">
                  <span class="text-sm font-black text-amani-primary dark:text-white uppercase tracking-tighter">{{ plan.name }}</span>
                  <p class="text-[9px] text-slate-400 mt-1">{{ plan.description }}</p>
                </div>
                <div class="text-right">
                  <span
                    class="px-3 py-1.5 bg-amani-primary/10 text-amani-primary dark:text-amani-accent rounded-xl text-[10px] font-black uppercase tracking-widest border border-amani-primary/10 block">
                    {{ plan.duration }}
                  </span>
                  <span class="text-[10px] font-black text-slate-400 block mt-1">{{ plan.price }} $</span>
                </div>
              </li>
            </ul>
          </div>

          <div
            class="bg-amani-primary p-8 rounded-xl shadow-2xl shadow-amani-primary/30 relative overflow-hidden group">
            <div class="absolute -left-8 -bottom-8 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-1000"></div>
            
            <p class="text-[10px] font-black text-blue-300/50 uppercase tracking-[0.3em] mb-6 relative z-10">Note Systémique</p>
            <div class="flex gap-4 items-start relative z-10">
               <div class="p-3 bg-white/10 rounded-xl text-white">
                  <Info class="w-5 h-5" />
               </div>
               <p class="text-[11px] text-white/70 font-medium leading-relaxed">
                  Le système d'abonnement permet une facturation automatisée et un suivi rigoureux des engagements contractuels.
               </p>
            </div>
          </div>
        </div>
      </div>

      <!-- TAB: CONFIG -->
      <div v-if="activeTab === 'config'" class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div class="lg:col-span-2 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-2xl p-6">
          <div class="flex justify-between items-center mb-8">
            <h3 class="text-xl font-black uppercase tracking-tighter text-amani-primary dark:text-white font-poppins">
              Liste des Forfaits
            </h3>
            <button @click="openPlanModal()"
              class="px-6 py-3 bg-amani-primary text-white rounded-xl text-xs font-black uppercase hover:bg-amani-primary/90 transition-all flex items-center gap-2">
              <Plus class="w-4 h-4" /> Nouveau Forfait
            </button>
          </div>

          <div class="space-y-4">
            <div v-for="plan in plans" :key="plan.id"
              class="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-700 flex items-center justify-between group">
              <div class="flex items-center gap-4">
                <div class="w-12 h-12 bg-amani-primary/10 rounded-xl flex items-center justify-center">
                  <Package class="w-6 h-6 text-amani-primary" />
                </div>
                <div>
                  <h4 class="text-sm font-black uppercase text-slate-800 dark:text-white">{{ plan.name }}</h4>
                  <p class="text-[10px] text-slate-400 mt-1">{{ plan.description }}</p>
                </div>
              </div>
              <div class="flex items-center gap-4">
                <div class="text-right">
                  <p class="text-lg font-black text-amani-accent">{{ plan.price }} $</p>
                  <p class="text-[10px] text-slate-400 uppercase">{{ plan.duration }}</p>
                </div>
                <button @click="openPlanModal(plan)" class="p-3 hover:bg-amani-primary/10 rounded-xl transition-colors">
                  <Edit class="w-4 h-4 text-slate-400" />
                </button>
                <button @click="deletePlan(plan.id)" class="p-3 hover:bg-red-100 dark:hover:bg-red-900/20 rounded-xl transition-colors">
                  <Trash2 class="w-4 h-4 text-red-400" />
                </button>
              </div>
            </div>

            <div v-if="plans.length === 0" class="text-center py-12 text-slate-300">
              <Package class="w-16 h-16 mx-auto mb-4 opacity-30" />
              <p class="text-xs font-black uppercase tracking-widest opacity-50">Aucun forfait configuré</p>
            </div>
          </div>
        </div>

        <!-- Default Plan Setting -->
        <div class="space-y-6">
          <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-2xl p-8">
            <h4 class="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] mb-6 flex items-center gap-3">
              <div class="w-6 h-1 bg-amani-accent rounded-xl"></div>
              Forfait par Défaut
            </h4>
            <p class="text-xs text-slate-500 mb-6">Ce forfait sera automatiquement sélectionné lors de la création d'un nouvel abonnement.</p>
            
            <div class="space-y-3">
              <button v-for="plan in plans" :key="plan.id" @click="defaultPlanId = plan.id"
                :class="defaultPlanId === plan.id ? 'bg-amani-primary text-white border-amani-primary' : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-transparent'"
                class="w-full p-4 rounded-xl border-2 transition-all flex items-center justify-between">
                <span class="text-xs font-black uppercase">{{ plan.name }}</span>
                <div v-if="defaultPlanId === plan.id" class="w-4 h-4 bg-white rounded-full flex items-center justify-center">
                  <Check class="w-2 h-2 text-amani-primary" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- MODAL: ADD/EDIT SUBSCRIPTION -->
      <div v-if="showAddModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/50 backdrop-blur-sm" @click="closeModal"></div>
        <div class="relative bg-white dark:bg-slate-900 rounded-2xl shadow-3xl w-full max-w-lg p-8 animate-in zoom-in-95 duration-300 max-h-[90vh] overflow-y-auto">
          
          <div class="flex justify-between items-center mb-8">
            <h3 class="text-2xl font-black uppercase tracking-tighter text-amani-primary">
              {{ editingSubscription ? 'Modifier' : 'Nouvel' }} Abonnement
            </h3>
            <button @click="closeModal" class="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors">
              <X class="w-6 h-6 text-slate-400" />
            </button>
          </div>

          <form @submit.prevent="saveSubscription" class="space-y-6">
            <!-- Client Selection -->
            <div>
              <ClientSelector 
                v-model="subscriptionForm.clientId" 
                :clients="clients" 
                @created="handleClientCreated"
              />
            </div>

            <!-- Product/Service Selection -->
            <div>
              <label class="block text-[10px] font-black uppercase text-slate-400 mb-3 tracking-widest">Produit ou Service</label>
              <div class="grid grid-cols-2 gap-3">
                <button type="button" @click="subscriptionForm.productType = 'product'"
                  :class="subscriptionForm.productType === 'product' ? 'bg-amani-primary text-white border-amani-primary' : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-transparent'"
                  class="p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2">
                  <Package class="w-6 h-6" />
                  <span class="text-xs font-black uppercase">Produit</span>
                </button>
                <button type="button" @click="subscriptionForm.productType = 'service'"
                  :class="subscriptionForm.productType === 'service' ? 'bg-amani-primary text-white border-amani-primary' : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-transparent'"
                  class="p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2">
                  <Wrench class="w-6 h-6" />
                  <span class="text-xs font-black uppercase">Service</span>
                </button>
              </div>
              
              <select v-model="subscriptionForm.productId" required class="w-full mt-3 px-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-sm font-black uppercase outline-none focus:ring-4 focus:ring-amani-primary/5 focus:border-amani-primary transition-all">
                <option value="">Sélectionner {{ subscriptionForm.productType === 'product' ? 'un produit' : 'un service' }}</option>
                <option v-for="item in (subscriptionForm.productType === 'product' ? products : services)" :key="item.id" :value="item.id">
                  {{ item.name }}
                </option>
              </select>
            </div>

            <!-- Plan Selection -->
            <div>
              <label class="block text-[10px] font-black uppercase text-slate-400 mb-3 tracking-widest">Forfait</label>
              <select v-model="subscriptionForm.planId" required @change="onPlanChange"
                class="w-full px-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-sm font-black uppercase outline-none focus:ring-4 focus:ring-amani-primary/5 focus:border-amani-primary transition-all">
                <option value="">Sélectionner un forfait</option>
                <option v-for="plan in plans" :key="plan.id" :value="plan.id">
                  {{ plan.name }} - {{ plan.price }}$ ({{ plan.duration }})
                </option>
              </select>
            </div>

            <!-- Date Range -->
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-[10px] font-black uppercase text-slate-400 mb-3 tracking-widest">Date début</label>
                <input v-model="subscriptionForm.startDate" type="date" required
                  class="w-full px-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-sm font-black uppercase outline-none focus:ring-4 focus:ring-amani-primary/5 focus:border-amani-primary transition-all" />
              </div>
              <div>
                <label class="block text-[10px] font-black uppercase text-slate-400 mb-3 tracking-widest">Date fin</label>
                <input v-model="subscriptionForm.endDate" type="date" required
                  class="w-full px-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-sm font-black uppercase outline-none focus:ring-4 focus:ring-amani-primary/5 focus:border-amani-primary transition-all" />
              </div>
            </div>

            <!-- Price -->
            <div>
              <label class="block text-[10px] font-black uppercase text-slate-400 mb-3 tracking-widest">Prix ($)</label>
              <input v-model.number="subscriptionForm.price" type="number" required
                class="w-full px-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-sm font-black uppercase outline-none focus:ring-4 focus:ring-amani-primary/5 focus:border-amani-primary transition-all" />
            </div>

            <!-- Status -->
            <div>
              <label class="block text-[10px] font-black uppercase text-slate-400 mb-3 tracking-widest">Statut</label>
              <select v-model="subscriptionForm.status"
                class="w-full px-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-sm font-black uppercase outline-none focus:ring-4 focus:ring-amani-primary/5 focus:border-amani-primary transition-all">
                <option value="Actif">Actif</option>
                <option value="Inactif">Inactif</option>
                <option value="Expiré">Expiré</option>
              </select>
            </div>

            <!-- Actions -->
            <div class="flex gap-4 pt-4">
              <button type="button" @click="closeModal"
                class="flex-1 py-4 bg-slate-100 dark:bg-slate-800 text-slate-400 rounded-xl text-xs font-black uppercase transition-all hover:bg-slate-200 dark:hover:bg-slate-700">
                Annuler
              </button>
              <button type="submit"
                class="flex-1 py-4 bg-amani-primary text-white rounded-xl text-xs font-black uppercase shadow-xl shadow-amani-primary/20 hover:bg-amani-primary/90 transition-all">
                Enregistrer
              </button>
            </div>
          </form>

        </div>
      </div>

      <!-- MODAL: ADD/EDIT PLAN -->
      <div v-if="showPlanConfigModal" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/50 backdrop-blur-sm" @click="showPlanConfigModal = false"></div>
        <div class="relative bg-white dark:bg-slate-900 rounded-2xl shadow-3xl w-full max-w-lg p-8 animate-in zoom-in-95 duration-300">
          
          <div class="flex justify-between items-center mb-8">
            <h3 class="text-2xl font-black uppercase tracking-tighter text-amani-primary">
              {{ editingPlan ? 'Modifier' : 'Nouveau' }} Forfait
            </h3>
            <button @click="showPlanConfigModal = false" class="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors">
              <X class="w-6 h-6 text-slate-400" />
            </button>
          </div>

          <form @submit.prevent="savePlan" class="space-y-6">
            <!-- Plan Name -->
            <div>
              <label class="block text-[10px] font-black uppercase text-slate-400 mb-3 tracking-widest">Nom du Forfait</label>
              <input v-model="planForm.name" type="text" required placeholder="Ex: Premium"
                class="w-full px-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-sm font-black uppercase outline-none focus:ring-4 focus:ring-amani-primary/5 focus:border-amani-primary transition-all" />
            </div>

            <!-- Duration -->
            <div>
              <label class="block text-[10px] font-black uppercase text-slate-400 mb-3 tracking-widest">Durée</label>
              <select v-model="planForm.duration" required
                class="w-full px-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-sm font-black uppercase outline-none focus:ring-4 focus:ring-amani-primary/5 focus:border-amani-primary transition-all">
                <option value="1 Mois">1 Mois</option>
                <option value="3 Mois">3 Mois</option>
                <option value="6 Mois">6 Mois</option>
                <option value="12 Mois">12 Mois</option>
                <option value="24 Mois">24 Mois</option>
                <option value="Sur-Mesure">Sur-Mesure</option>
              </select>
            </div>

            <!-- Price -->
            <div>
              <label class="block text-[10px] font-black uppercase text-slate-400 mb-3 tracking-widest">Prix ($)</label>
              <input v-model.number="planForm.price" type="number" required placeholder="0"
                class="w-full px-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-sm font-black uppercase outline-none focus:ring-4 focus:ring-amani-primary/5 focus:border-amani-primary transition-all" />
            </div>

            <!-- Description -->
            <div>
              <label class="block text-[10px] font-black uppercase text-slate-400 mb-3 tracking-widest">Description</label>
              <textarea v-model="planForm.description" rows="3" placeholder="Description du forfait..."
                class="w-full px-4 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-xl text-sm font-black uppercase outline-none focus:ring-4 focus:ring-amani-primary/5 focus:border-amani-primary transition-all"></textarea>
            </div>

            <!-- Actions -->
            <div class="flex gap-4 pt-4">
              <button type="button" @click="showPlanConfigModal = false"
                class="flex-1 py-4 bg-slate-100 dark:bg-slate-800 text-slate-400 rounded-xl text-xs font-black uppercase transition-all hover:bg-slate-200 dark:hover:bg-slate-700">
                Annuler
              </button>
              <button type="submit"
                class="flex-1 py-4 bg-amani-primary text-white rounded-xl text-xs font-black uppercase shadow-xl shadow-amani-primary/20 hover:bg-amani-primary/90 transition-all">
                Enregistrer
              </button>
            </div>
          </form>

        </div>
      </div>

    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref, computed, reactive } from 'vue';
import AdminLayout from '@/components/layout/AdminLayout.vue';
import ClientSelector from '@/components/marketing/ClientSelector.vue';
import { Ticket, Plus, CreditCard, Info, Edit, X, Trash2, Settings, Package, Check, Wrench, Copy } from 'lucide-vue-next';

const activeTab = ref('subscriptions');
const pageTitle = ref('Abonnements');

const clients = ref([
  { id: 'CLI-001', name: 'Global Tech Solutions', city: 'Goma, RDC' },
  { id: 'CLI-002', name: 'Jean-Pierre Amisi', city: 'Bukavu, Sud-Kivu' },
  { id: 'CLI-003', name: 'Hôtel Résidence', city: 'Kinshasa, RDC' },
  { id: 'CLI-004', name: 'Boutique Horizon', city: 'Lubumbashi, Katanga' },
  { id: 'CLI-005', name: 'Société Minière Katanga', city: 'Kolwezi, Katanga' }
]);

const defaultPlanId = ref('PLAN-003');

const plans = ref([
  { id: 'PLAN-001', name: 'Essentiel', duration: '1 Mois', price: 50, description: 'Accès basique aux services' },
  { id: 'PLAN-002', name: 'Standard', duration: '3 Mois', price: 140, description: 'Services complets avec support' },
  { id: 'PLAN-003', name: 'Premium', duration: '12 Mois', price: 500, description: 'Accès illimité et support prioritaire' }
]);

const products = ref([
  { id: 'PROD-001', name: 'Panneau Solaire 400W' },
  { id: 'PROD-002', name: 'Batterie Lithium 100Ah' },
  { id: 'PROD-003', name: 'Onduleur Hybride 5kVA' },
  { id: 'PROD-004', name: 'Câble Solaire 6mm²' }
]);

const services = ref([
  { id: 'SERV-001', name: 'Installation Panneaux' },
  { id: 'SERV-002', name: 'Maintenance Préventive' },
  { id: 'SERV-003', name: 'Formation Utilisation' },
  { id: 'SERV-004', name: 'Support Technique 24/7' }
]);

const subscriptions = ref([
  { id: 1, clientId: 'CLI-001', clientName: 'Global Tech Solutions', planId: 'PLAN-003', planName: 'Premium', productId: 'SERV-001', productName: 'Installation Panneaux', productType: 'service', duration: '12 Mois', price: 500, status: 'Actif', startDate: '2026-01-01', endDate: '2026-12-31' },
  { id: 2, clientId: 'CLI-002', clientName: 'Jean-Pierre Amisi', planId: 'PLAN-001', planName: 'Essentiel', productId: 'PROD-001', productName: 'Panneau Solaire 400W', productType: 'product', duration: '1 Mois', price: 50, status: 'Actif', startDate: '2026-04-01', endDate: '2026-04-30' },
  { id: 3, clientId: 'CLI-003', clientName: 'Hôtel Résidence', planId: 'PLAN-002', planName: 'Standard', productId: 'SERV-002', productName: 'Maintenance Préventive', productType: 'service', duration: '3 Mois', price: 140, status: 'Expiré', startDate: '2025-01-01', endDate: '2025-03-31' }
]);

const searchQuery = ref('');
const showAddModal = ref(false);
const showPlanConfigModal = ref(false);
const editingSubscription = ref(false);
const editingPlan = ref(false);

const subscriptionForm = reactive({
  id: null as number | null,
  clientId: '',
  productType: 'product' as 'product' | 'service',
  productId: '',
  planId: '',
  startDate: new Date().toISOString().substring(0, 10),
  endDate: '',
  price: 0,
  status: 'Actif'
});

const planForm = reactive({
  id: '',
  name: '',
  duration: '1 Mois',
  price: 0,
  description: ''
});

const handleClientCreated = (newClient: any) => {
  clients.value.push(newClient);
  subscriptionForm.clientId = newClient.id;
};

const filteredSubscriptions = computed(() => {
  if (!searchQuery.value) return subscriptions.value;
  return subscriptions.value.filter(sub =>
    sub.clientName.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
    sub.planName.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
    sub.productName.toLowerCase().includes(searchQuery.value.toLowerCase())
  );
});

const resetSubscriptionForm = () => {
  subscriptionForm.id = null;
  subscriptionForm.clientId = '';
  subscriptionForm.productType = 'product';
  subscriptionForm.productId = '';
  subscriptionForm.planId = defaultPlanId.value || '';
  subscriptionForm.startDate = new Date().toISOString().substring(0, 10);
  subscriptionForm.endDate = '';
  subscriptionForm.price = 0;
  subscriptionForm.status = 'Actif';
  editingSubscription.value = false;
  
  const defaultPlan = plans.value.find(p => p.id === defaultPlanId.value);
  if (defaultPlan) {
    subscriptionForm.price = defaultPlan.price;
  }
};

const resetPlanForm = () => {
  planForm.id = '';
  planForm.name = '';
  planForm.duration = '1 Mois';
  planForm.price = 0;
  planForm.description = '';
  editingPlan.value = false;
};

const closeModal = () => {
  showAddModal.value = false;
  resetSubscriptionForm();
};

const openAddModal = () => {
  resetSubscriptionForm();
  showAddModal.value = true;
};

const openPlanModal = (plan?: any) => {
  if (plan) {
    planForm.id = plan.id;
    planForm.name = plan.name;
    planForm.duration = plan.duration;
    planForm.price = plan.price;
    planForm.description = plan.description || '';
    editingPlan.value = true;
  } else {
    resetPlanForm();
  }
  showPlanConfigModal.value = true;
};

const editSubscription = (sub: any) => {
  subscriptionForm.id = sub.id;
  subscriptionForm.clientId = sub.clientId;
  subscriptionForm.productType = sub.productType;
  subscriptionForm.productId = sub.productId;
  subscriptionForm.planId = sub.planId;
  subscriptionForm.startDate = sub.startDate;
  subscriptionForm.endDate = sub.endDate;
  subscriptionForm.price = sub.price;
  subscriptionForm.status = sub.status;
  editingSubscription.value = true;
  showAddModal.value = true;
};

const deleteSubscription = (id: number) => {
  if (confirm('Êtes-vous sûr de vouloir supprimer cet abonnement ?')) {
    subscriptions.value = subscriptions.value.filter(s => s.id !== id);
  }
};

const deletePlan = (id: string) => {
  if (confirm('Êtes-vous sûr de vouloir supprimer ce forfait ?')) {
    plans.value = plans.value.filter(p => p.id !== id);
    if (defaultPlanId.value === id) {
      defaultPlanId.value = plans.value[0]?.id || '';
    }
  }
};

const duplicateSubscription = (sub: any) => {
  subscriptionForm.clientId = sub.clientId;
  subscriptionForm.productType = sub.productType;
  subscriptionForm.productId = sub.productId;
  subscriptionForm.planId = sub.planId;
  subscriptionForm.startDate = new Date().toISOString().substring(0, 10);
  subscriptionForm.endDate = '';
  subscriptionForm.price = sub.price;
  subscriptionForm.status = 'Actif';
  editingSubscription.value = false;
  showAddModal.value = true;
};

const onPlanChange = () => {
  const selectedPlan = plans.value.find(p => p.id === subscriptionForm.planId);
  if (selectedPlan) {
    subscriptionForm.price = selectedPlan.price;
  }
};

const getProductName = (type: 'product' | 'service', id: string) => {
  if (type === 'product') {
    const product = products.value.find(p => p.id === id);
    return product?.name || id;
  } else {
    const service = services.value.find(s => s.id === id);
    return service?.name || id;
  }
};

const saveSubscription = () => {
  const selectedPlan = plans.value.find(p => p.id === subscriptionForm.planId);
  const selectedClient = clients.value.find(c => c.id === subscriptionForm.clientId);
  const productName = getProductName(subscriptionForm.productType, subscriptionForm.productId);
  
  if (!selectedPlan || !selectedClient || !subscriptionForm.productId) return;

  if (editingSubscription.value && subscriptionForm.id) {
    const index = subscriptions.value.findIndex(s => s.id === subscriptionForm.id);
    if (index !== -1) {
      subscriptions.value[index] = {
        ...subscriptions.value[index],
        clientName: selectedClient.name,
        planName: selectedPlan.name,
        productName: productName,
        productType: subscriptionForm.productType,
        productId: subscriptionForm.productId,
        duration: selectedPlan.duration,
        price: subscriptionForm.price,
        status: subscriptionForm.status,
        startDate: subscriptionForm.startDate,
        endDate: subscriptionForm.endDate
      };
    }
  } else {
    subscriptions.value.push({
      id: Date.now(),
      clientId: subscriptionForm.clientId,
      clientName: selectedClient.name,
      planId: subscriptionForm.planId,
      planName: selectedPlan.name,
      productId: subscriptionForm.productId,
      productName: productName,
      productType: subscriptionForm.productType,
      duration: selectedPlan.duration,
      price: subscriptionForm.price,
      status: subscriptionForm.status,
      startDate: subscriptionForm.startDate,
      endDate: subscriptionForm.endDate
    });
  }
  
  closeModal();
};

const savePlan = () => {
  if (editingPlan.value && planForm.id) {
    const index = plans.value.findIndex(p => p.id === planForm.id);
    if (index !== -1) {
      plans.value[index] = {
        ...plans.value[index],
        name: planForm.name,
        duration: planForm.duration,
        price: planForm.price,
        description: planForm.description
      };
    }
  } else {
    const newId = `PLAN-${Date.now()}`;
    plans.value.push({
      id: newId,
      name: planForm.name,
      duration: planForm.duration,
      price: planForm.price,
      description: planForm.description
    });
    
    if (!defaultPlanId.value) {
      defaultPlanId.value = newId;
    }
  }
  
  showPlanConfigModal.value = false;
  resetPlanForm();
};
</script>

<style scoped>
.animate-in {
  animation: fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.zoom-in-95 {
  animation: zoomIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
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

@keyframes zoomIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }

  to {
    opacity: 1;
    transform: scale(1);
  }
}
</style>
