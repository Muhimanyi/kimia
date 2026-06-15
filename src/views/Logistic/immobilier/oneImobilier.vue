<template>
    <AdminLayout>
        <div class="p-6 space-y-8 font-inter">

            <header
                class="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md rounded-xl border border-white dark:border-slate-800 p-6 shadow-xl">
                <div class="flex justify-between items-start mb-4">
                    <div>
                        <h1
                            class="text-3xl font-black font-poppins text-amani-primary dark:text-white uppercase tracking-tighter">
                            <Truck class="inline-block w-8 h-8 mr-2 text-amani-accent" />
                            {{ camion.nom }}
                        </h1>
                        <p class="text-slate-500 dark:text-slate-400 mt-2 font-medium">
                            {{ camion.type }} • {{ camion.categorie }} • Immatriculation : <span
                                class="font-black text-amani-primary">{{ camion.immatriculation }}</span>
                        </p>
                    </div>

                    <div class="flex items-center space-x-4">
                        <span :class="statusClass(camion.statut)"
                            class="px-4 py-2 rounded-xl font-black uppercase text-[10px] tracking-widest border shadow-sm">
                            {{ camion.statut }}
                        </span>
                        <button @click="openAssetModal('edit')"
                            class="bg-amani-accent hover:bg-amani-accent/90 text-white px-6 py-3 rounded-xl transition-all font-black uppercase text-[10px] tracking-widest shadow-lg shadow-amani-accent/20 active:scale-95 flex items-center gap-2">
                            <Edit class="w-4 h-4" /> Modifier l'Actif
                        </button>
                    </div>
                </div>

                <div class="grid grid-cols-4 gap-6 mt-8 border-t border-slate-100 dark:border-slate-800 pt-6">
                    <Info label="Marque & Modèle" :value="`${camion.marque} ${camion.modele} (${camion.annee})`" />
                    <Info label="Responsable" :value="camion.responsable" />
                    <Info label="Département" :value="camion.departement" />
                    <Info label="Valeur actuelle" :value="formatMoney(camion.valeur)" />
                </div>
            </header>

            <div class="grid grid-cols-3 gap-6">
                <section
                    class="col-span-2 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md rounded-xl border border-white dark:border-slate-800 p-6 shadow-xl space-y-6">
                    <h2
                        class="text-xl font-black font-poppins text-amani-primary dark:text-white uppercase tracking-tighter flex items-center gap-3">
                        <MapPin class="w-6 h-6 text-amani-accent" /> Position actuelle
                    </h2>
                    <p class="text-slate-600 dark:text-slate-400 font-bold uppercase text-xs tracking-widest">
                        {{ camion.localisation }}
                    </p>
                    <div id="map" class="h-64 rounded-xl border-2 border-slate-50 dark:border-slate-800 shadow-inner">
                    </div>
                </section>

                <section
                    class="col-span-1 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md rounded-xl border border-white dark:border-slate-800 p-6 shadow-xl space-y-6">
                    <h2
                        class="text-xl font-black font-poppins text-amani-primary dark:text-white uppercase tracking-tighter flex items-center gap-3">
                        <TrendingUp class="w-6 h-6 text-amani-accent" /> Indicateurs Clés
                    </h2>
                    <div class="space-y-4">
                        <MetricCard :icon="Route" label="Kilométrage (KM)" :value="formatNumber(camion.kilometrage)" />
                        <MetricCard :icon="DollarSign" label="Coût Total Maint."
                            :value="formatMoney(totalMaintenanceCost)" />
                        <MetricCard :icon="Zap" label="Autonomie Estimée (KM)" value="~ 1,200 km" />
                        <MetricCard :icon="Calendar" label="Prochaine Maintenance" value="20 Jan 2025" />
                    </div>
                </section>
            </div>

            <section
                class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 p-6 shadow-xl">
                <div
                    class="flex justify-between items-center mb-6 border-b border-slate-100 dark:border-slate-800 pb-6">
                    <h2
                        class="text-xl font-black font-poppins text-amani-primary dark:text-white uppercase tracking-tighter flex items-center gap-3">
                        <ClipboardList class="w-6 h-6 text-amani-accent" /> Missions & Affectations
                    </h2>
                    <button @click="openMissionModal('add')"
                        class="bg-amani-primary hover:bg-amani-primary/90 text-white px-6 py-3 rounded-xl transition-all font-black uppercase text-[10px] tracking-widest shadow-lg shadow-amani-primary/20 active:scale-95 flex items-center gap-2">
                        <Plus class="w-4 h-4" /> Nouvelle Mission
                    </button>
                </div>

                <div class="overflow-x-auto">
                    <table class="min-w-full text-sm text-gray-700 dark:text-gray-300">
                        <thead class="bg-gray-50 dark:bg-gray-700 border-b dark:border-gray-700">
                            <tr>
                                <th class="px-6 py-4 font-black uppercase text-slate-400 tracking-widest text-left">
                                    Mission</th>
                                <th class="px-6 py-4 font-black uppercase text-slate-400 tracking-widest text-left">Type
                                </th>
                                <th class="px-6 py-4 font-black uppercase text-slate-400 tracking-widest text-left">
                                    Début</th>
                                <th class="px-6 py-4 font-black uppercase text-slate-400 tracking-widest text-left">Fin
                                    Prévue</th>
                                <th class="px-6 py-4 font-black uppercase text-slate-400 tracking-widest text-left">
                                    Statut</th>
                                <th class="px-6 py-4 font-black uppercase text-slate-400 tracking-widest text-right">
                                    Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="m in missions" :key="m.id"
                                class="group hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-all duration-300">
                                <td class="px-6 py-4 font-black text-amani-primary dark:text-white uppercase  text-xs">
                                    {{ m.nom }}</td>
                                <td class="px-6 py-4 font-black uppercase text-slate-500">{{ m.type }}</td>
                                <td class="px-6 py-4 font-black uppercase text-slate-500">{{ m.debut }}</td>
                                <td class="px-6 py-4 font-black uppercase text-slate-500">{{ m.fin ?? 'En cours' }}</td>
                                <td class="px-6 py-4">
                                    <span :class="missionStatusClass(m.statut)"
                                        class="px-3 py-1 rounded-xl text-[8px] font-black uppercase tracking-widest">{{
                                        m.statut }}</span>
                                </td>
                                <td class="px-6 py-4 text-right space-x-2">
                                    <button @click="openMissionModal('edit', m)"
                                        class="p-2 bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700 rounded-xl text-amani-accent hover:bg-amani-accent hover:text-white transition-all">
                                        <Edit class="w-4 h-4" />
                                    </button>
                                    <button @click="deleteItem(m.id, missions, 'Mission')"
                                        class="p-2 bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700 rounded-xl text-red-500 hover:bg-red-500 hover:text-white transition-all">
                                        <Trash2 class="w-4 h-4" />
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            <section
                class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 p-6 shadow-xl">
                <div
                    class="flex justify-between items-center mb-6 border-b border-slate-100 dark:border-slate-800 pb-6">
                    <h2
                        class="text-xl font-black font-poppins text-amani-primary dark:text-white uppercase tracking-tighter flex items-center gap-3">
                        <Wrench class="w-6 h-6 text-amani-accent" /> Historique des Maintenances
                    </h2>
                    <button @click="openMaintenanceModal('add')"
                        class="bg-amani-primary hover:bg-amani-primary/90 text-white px-6 py-3 rounded-xl transition-all font-black uppercase text-[10px] tracking-widest shadow-lg shadow-amani-primary/20 active:scale-95 flex items-center gap-2">
                        <Plus class="w-4 h-4" /> Nouvelle Intervention
                    </button>
                </div>

                <div class="overflow-x-auto scrollbar-hide">
                    <table class="w-full text-left border-separate border-spacing-0 text-[10px]">
                        <thead>
                            <tr class="bg-slate-50/50 dark:bg-slate-800/50">
                                <th class="px-6 py-4 font-black uppercase text-slate-400 tracking-widest">Intervention
                                </th>
                                <th class="px-6 py-4 font-black uppercase text-slate-400 tracking-widest">Type</th>
                                <th class="px-6 py-4 font-black uppercase text-slate-400 tracking-widest">Date Audit
                                </th>
                                <th class="px-6 py-4 font-black uppercase text-slate-400 tracking-widest text-right">
                                    Coût</th>
                                <th class="px-6 py-4 font-black uppercase text-slate-400 tracking-widest">Statut</th>
                                <th class="px-6 py-4 font-black uppercase text-slate-400 tracking-widest text-right">
                                    Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="m in maintenances" :key="m.id"
                                class="group hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-all duration-300">
                                <td class="px-6 py-4 font-black text-amani-primary dark:text-white uppercase  text-xs">
                                    {{ m.nom }}</td>
                                <td class="px-6 py-4 font-black uppercase text-slate-500">{{ m.type }}</td>
                                <td class="px-6 py-4 font-black uppercase text-slate-500">{{ m.date }}</td>
                                <td class="px-6 py-4 text-right font-black text-amani-primary tabular-nums">{{
                                    formatMoney(m.cout) }}</td>
                                <td class="px-6 py-4">
                                    <span :class="maintStatusClass(m.statut)"
                                        class="px-3 py-1 rounded-xl text-[8px] font-black uppercase tracking-widest">{{
                                        m.statut }}</span>
                                </td>
                                <td class="px-6 py-4 text-right space-x-2">
                                    <button @click="openMaintenanceModal('edit', m)"
                                        class="p-2 bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700 rounded-xl text-amani-accent hover:bg-amani-accent hover:text-white transition-all">
                                        <Edit class="w-4 h-4" />
                                    </button>
                                    <button @click="deleteItem(m.id, maintenances, 'Maintenance')"
                                        class="p-2 bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700 rounded-xl text-red-500 hover:bg-red-500 hover:text-white transition-all">
                                        <Trash2 class="w-4 h-4" />
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            <section
                class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 p-6 shadow-xl">
                <div
                    class="flex justify-between items-center mb-6 border-b border-slate-100 dark:border-slate-800 pb-6">
                    <h2
                        class="text-xl font-black font-poppins text-amani-primary dark:text-white uppercase tracking-tighter flex items-center gap-3">
                        <Handshake class="w-6 h-6 text-amani-accent" /> Historique des Locations
                    </h2>
                    <button @click="openLocationModal('add')"
                        class="bg-amani-primary hover:bg-amani-primary/90 text-white px-6 py-3 rounded-xl transition-all font-black uppercase text-[10px] tracking-widest shadow-lg shadow-amani-primary/20 active:scale-95 flex items-center gap-2">
                        <Plus class="w-4 h-4" /> Nouvelle Location
                    </button>
                </div>

                <div class="overflow-x-auto scrollbar-hide">
                    <table class="w-full text-left border-separate border-spacing-0 text-[10px]">
                        <thead>
                            <tr class="bg-slate-50/50 dark:bg-slate-800/50">
                                <th class="px-6 py-4 font-black uppercase text-slate-400 tracking-widest">Locataire</th>
                                <th class="px-6 py-4 font-black uppercase text-slate-400 tracking-widest">Période</th>
                                <th class="px-6 py-4 font-black uppercase text-slate-400 tracking-widest text-right">
                                    Montant</th>
                                <th class="px-6 py-4 font-black uppercase text-slate-400 tracking-widest">Statut</th>
                                <th class="px-6 py-4 font-black uppercase text-slate-400 tracking-widest text-right">
                                    Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="l in locations" :key="l.id"
                                class="group hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-all duration-300">
                                <td class="px-6 py-4 font-black text-amani-primary dark:text-white uppercase  text-xs">
                                    {{ l.client }}</td>
                                <td class="px-6 py-4 font-black uppercase text-slate-500">{{ l.debut }} → {{ l.fin }}
                                </td>
                                <td class="px-6 py-4 text-right font-black text-amani-primary tabular-nums">{{
                                    formatMoney(l.montant) }}</td>
                                <td class="px-6 py-4">
                                    <span :class="locStatusClass(l.statut)"
                                        class="px-3 py-1 rounded-xl text-[8px] font-black uppercase tracking-widest">{{
                                        l.statut }}</span>
                                </td>
                                <td class="px-6 py-4 text-right space-x-2">
                                    <button @click="openLocationModal('edit', l)"
                                        class="p-2 bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700 rounded-xl text-amani-accent hover:bg-amani-accent hover:text-white transition-all">
                                        <Edit class="w-4 h-4" />
                                    </button>
                                    <button @click="deleteItem(l.id, locations, 'Location')"
                                        class="p-2 bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700 rounded-xl text-red-500 hover:bg-red-500 hover:text-white transition-all">
                                        <Trash2 class="w-4 h-4" />
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>
        </div>

        <Modal v-if="showAssetModal" @close="closeModal">
            <template #body>
                <div
                    class="no-scrollbar relative w-full max-w-[700px] overflow-y-auto rounded-xl bg-white dark:bg-slate-900 p-4 lg:p-6 shadow-2xl border border-white/20">
                    <div class="absolute top-0 right-0 w-32 h-32 bg-amani-primary/5 rounded-bl-[100px] -mr-10 -mt-10">
                    </div>
                    <h2
                        class="text-3xl font-black font-poppins text-amani-primary dark:text-white uppercase tracking-tighter mb-8 relative z-10">
                        Modifier l'Actif</h2>
                    <form @submit.prevent="saveAsset" class="grid grid-cols-2 gap-4">

                        <Input label="Nom de l'Actif" v-model="assetForm.nom" />
                        <Input label="Immatriculation" v-model="assetForm.immatriculation" />
                        <Input label="Marque" v-model="assetForm.marque" />
                        <Input label="Modèle" v-model="assetForm.modele" />
                        <Input label="Année" v-model.number="assetForm.annee" type="number" />
                        <Input label="Valeur actuelle ($)" v-model.number="assetForm.valeur" type="number" />
                        <Input label="Kilométrage (KM)" v-model.number="assetForm.kilometrage" type="number" />

                        <div class="space-y-2">
                            <label
                                class="text-[10px] uppercase text-slate-400 tracking-widest ml-2 font-black ">Statut</label>
                            <select v-model="assetForm.statut"
                                class="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl px-5 py-4 text-xs font-black uppercase outline-none focus:border-amani-primary transition-all shadow-inner">
                                <option value="En mission">En mission</option>
                                <option value="Disponible">Disponible</option>
                                <option value="Maintenance">Maintenance</option>
                            </select>
                        </div>

                        <Input label="Localisation Actuelle" v-model="assetForm.localisation" class="col-span-2" />

                        <div class="col-span-2 mt-8 flex justify-end gap-4 relative z-10">
                            <button type="button" @click="closeModal"
                                class="px-6 py-3 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-600 transition-colors">Annuler</button>
                            <button type="submit"
                                class="px-8 py-4 bg-amani-accent text-white rounded-xl font-black uppercase text-[10px] tracking-widest shadow-xl shadow-amani-accent/20 hover:bg-amani-accent/90 transition-all active:scale-95">Enregistrer
                                les Modifs</button>
                        </div>
                    </form>
                </div>
            </template>
        </Modal>

        <Modal v-if="showMissionModal" @close="closeModal">
            <template #body>
                <div
                    class="no-scrollbar relative w-full max-w-[700px] overflow-y-auto rounded-xl bg-white dark:bg-slate-900 p-4 lg:p-6 shadow-2xl border border-white/20">
                    <div class="absolute top-0 right-0 w-32 h-32 bg-amani-primary/5 rounded-bl-[100px] -mr-10 -mt-10">
                    </div>
                    <h2
                        class="text-3xl font-black font-poppins text-amani-primary dark:text-white uppercase tracking-tighter mb-8 relative z-10">
                        {{ isEditMode ? 'Modifier' : 'Ajouter' }} une Mission</h2>
                    <form @submit.prevent="saveMission" class="space-y-4">
                        <Input label="Nom de la Mission" v-model="missionForm.nom" />
                        <div class="space-y-2">
                            <label
                                class="text-[10px] uppercase text-slate-400 tracking-widest ml-2 font-black ">Type</label>
                            <select v-model="missionForm.type"
                                class="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl px-5 py-4 text-xs font-black uppercase outline-none focus:border-amani-primary transition-all shadow-inner">
                                <option value="Transport marchandises">Transport marchandises</option>
                                <option value="Logistique">Logistique</option>
                                <option value="Déplacement">Déplacement</option>
                            </select>
                        </div>
                        <div class="grid grid-cols-2 gap-4">
                            <Input label="Date de Début" v-model="missionForm.debut" type="date" />
                            <Input label="Date de Fin" v-model="missionForm.fin" type="date" />
                        </div>
                        <div class="mt-6 flex justify-end gap-4 relative z-10">
                            <button type="button" @click="closeModal"
                                class="px-6 py-3 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-600 transition-colors">Annuler</button>
                            <button type="submit"
                                class="px-8 py-4 bg-amani-primary text-white rounded-xl font-black uppercase text-[10px] tracking-widest shadow-xl shadow-amani-primary/20 hover:bg-amani-primary/90 transition-all active:scale-95">{{
                                    isEditMode ? 'Sauvegarder' : 'Ajouter' }}</button>
                        </div>
                    </form>
                </div>
            </template>
        </Modal>

        <Modal v-if="showMaintenanceModal" @close="closeModal">
            <template #body>
                <div
                    class="no-scrollbar relative w-full max-w-[700px] overflow-y-auto rounded-xl bg-white dark:bg-slate-900 p-4 lg:p-6 shadow-2xl border border-white/20">
                    <div class="absolute top-0 right-0 w-32 h-32 bg-amani-primary/5 rounded-bl-[100px] -mr-10 -mt-10">
                    </div>
                    <h2
                        class="text-3xl font-black font-poppins text-amani-primary dark:text-white uppercase tracking-tighter mb-8 relative z-10">
                        {{ isEditMode ? 'Modifier' : 'Ajouter' }} une Maintenance</h2>
                    <form @submit.prevent="saveMaintenance" class="space-y-4">
                        <Input label="Nom de l'Intervention" v-model="maintenanceForm.nom" />
                        <Input label="Coût ($)" v-model.number="maintenanceForm.cout" type="number" />
                        <Input label="Date" v-model="maintenanceForm.date" type="date" />
                        <div class="mt-6 flex justify-end gap-4 relative z-10">
                            <button type="button" @click="closeModal"
                                class="px-6 py-3 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-600 transition-colors">Annuler</button>
                            <button type="submit"
                                class="px-8 py-4 bg-amani-primary text-white rounded-xl font-black uppercase text-[10px] tracking-widest shadow-xl shadow-amani-primary/20 hover:bg-amani-primary/90 transition-all active:scale-95">{{
                                    isEditMode ? 'Sauvegarder' : 'Ajouter' }}</button>
                        </div>
                    </form>
                </div>
            </template>
        </Modal>

        <Modal v-if="showLocationModal" @close="closeModal">
            <template #body>
                <div
                    class="no-scrollbar relative w-full max-w-[700px] overflow-y-auto rounded-xl bg-white dark:bg-slate-900 p-4 lg:p-6 shadow-2xl border border-white/20">
                    <div class="absolute top-0 right-0 w-32 h-32 bg-amani-primary/5 rounded-bl-[100px] -mr-10 -mt-10">
                    </div>
                    <h2
                        class="text-3xl font-black font-poppins text-amani-primary dark:text-white uppercase tracking-tighter mb-8 relative z-10">
                        {{ isEditMode ? 'Modifier' : 'Ajouter' }} une Location</h2>
                    <form @submit.prevent="saveLocation" class="space-y-4">
                        <Input label="Nom du Client" v-model="locationForm.client" />
                        <div class="grid grid-cols-2 gap-4">
                            <Input label="Début" v-model="locationForm.debut" type="date" />
                            <Input label="Fin" v-model="locationForm.fin" type="date" />
                        </div>
                        <Input label="Montant ($)" v-model.number="locationForm.montant" type="number" />
                        <div class="mt-6 flex justify-end gap-4 relative z-10">
                            <button type="button" @click="closeModal"
                                class="px-6 py-3 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-600 transition-colors">Annuler</button>
                            <button type="submit"
                                class="px-8 py-4 bg-amani-primary text-white rounded-xl font-black uppercase text-[10px] tracking-widest shadow-xl shadow-amani-primary/20 hover:bg-amani-primary/90 transition-all active:scale-95">{{
                                    isEditMode ? 'Sauvegarder' : 'Ajouter' }}</button>
                        </div>
                    </form>
                </div>
            </template>
        </Modal>

    </AdminLayout>
</template>
<script setup>
import { ref, onMounted, computed } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import Modal from '@/components/profile/Modal.vue'
import { Truck, Edit, MapPin, TrendingUp, Route, DollarSign, Zap, Calendar, ClipboardList, Plus, Wrench, Handshake, Trash2 } from 'lucide-vue-next'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const defaultAsset = {
    id: 1,
    nom: 'Camion Volvo FH16',
    type: 'Véhicule',
    categorie: 'Transport lourd',
    immatriculation: 'KDG-450',
    marque: 'Volvo',
    modele: 'FH16',
    annee: 2021,
    departement: 'Logistique',
    responsable: 'Chef Parc Automobile',
    valeur: 54000,
    statut: 'En mission',
    localisation: 'Parking Logistique Central – Kinshasa',
    lat: -4.325,
    lng: 15.322,
    kilometrage: 185670
}

const camion = ref(defaultAsset)
const missions = ref([
    { id: 1, nom: 'Livraison matériaux', type: 'Transport marchandises', debut: '2024-11-01', fin: null, statut: 'En cours' },
    { id: 2, nom: 'Transport ciment', type: 'Logistique', debut: '2024-08-10', fin: '2024-08-15', statut: 'Terminée' }
])
const maintenances = ref([
    { id: 1, nom: 'Vidange moteur', type: 'Préventive', date: '2024-09-05', cout: 1200, statut: 'Terminée' },
    { id: 2, nom: 'Changement pneus', type: 'Prévue', date: '2025-01-20', cout: 3200, statut: 'Planifiée' }
])
const locations = ref([
    { id: 1, client: 'Entreprise BTP Congo', debut: '2023-05-01', fin: '2023-12-01', montant: 15000, statut: 'Terminée' }
])

const showAssetModal = ref(false)
const showMissionModal = ref(false)
const showMaintenanceModal = ref(false)
const showLocationModal = ref(false)

const isEditMode = ref(false)
const assetForm = ref({})
const missionForm = ref({})
const maintenanceForm = ref({})
const locationForm = ref({})

const totalMaintenanceCost = computed(() => {
    return maintenances.value
        .filter(m => m.statut === 'Terminée' || m.statut === 'Prévue')
        .reduce((sum, m) => sum + (m.cout || 0), 0)
})

const Info = {
    props: ['label', 'value'],
    template: `
      <div>
        <p class="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">{{ label }}</p>
        <p class="font-black text-amani-primary dark:text-slate-200 uppercase text-xs">{{ value }}</p>
      </div>
    `
}

const Input = {
    props: { label: String, modelValue: [String, Number], type: { type: String, default: 'text' }, class: String },
    emits: ['update:modelValue'],
    template: `
        <div :class="class" class="space-y-2">
            <label class="text-[10px] uppercase text-slate-400 tracking-widest ml-2 font-black ">{{ label }}</label>
            <input :type="type" :value="modelValue" @input="$emit('update:modelValue', type === 'number' ? $event.target.valueAsNumber : $event.target.value)"
                class="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-700 rounded-xl px-5 py-4 text-xs font-black uppercase outline-none focus:border-amani-primary transition-all shadow-inner">
        </div>
    `
}

const MetricCard = {
    props: ['icon', 'label', 'value'],
    template: `
        <div class="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl flex items-center justify-between border-2 border-white dark:border-slate-800 shadow-sm group hover:border-amani-primary/20 transition-all">
            <div class="flex items-center gap-3">
                <component :is="icon" class="w-5 h-5 text-amani-primary group-hover:scale-110 transition-transform" />
                <span class="text-[10px] text-slate-500 dark:text-slate-400 font-black uppercase tracking-widest">{{ label }}</span>
            </div>
            <span class="text-sm font-black text-amani-primary dark:text-white tabular-nums">{{ value }}</span>
        </div>
    `
}

function formatMoney(v) {
    if (v === null || v === undefined) return '0 $'
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(v)
}

function formatNumber(v) {
    if (v === null || v === undefined) return '0'
    return new Intl.NumberFormat('fr-FR').format(v)
}

function statusClass(s) {
    if (s === 'En mission') return 'bg-blue-50 text-amani-primary border-blue-100 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800'
    if (s === 'Disponible') return 'bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-800'
    if (s === 'Maintenance') return 'bg-red-50 text-red-600 border-red-100 animate-pulse dark:bg-red-900/20 dark:text-red-400 dark:border-red-800'
    return 'bg-slate-100 text-slate-500 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700'
}

function missionStatusClass(s) {
    if (s === 'En cours') return 'bg-blue-50 text-amani-primary dark:bg-blue-900/30 dark:text-blue-400'
    if (s === 'Terminée') return 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400'
    return 'bg-orange-50 text-amani-accent dark:bg-orange-900/30 dark:text-amani-accent'
}

function maintStatusClass(s) {
    if (s === 'Terminée') return 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400'
    if (s === 'En cours') return 'bg-orange-50 text-amani-accent dark:bg-orange-900/30 dark:text-amani-accent'
    return 'bg-purple-50 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400'
}

function locStatusClass(s) {
    if (s === 'En cours') return 'bg-blue-50 text-amani-primary dark:bg-blue-900/30 dark:text-blue-400'
    if (s === 'Terminée') return 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
    return 'bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400'
}

function deleteItem(id, list, name) {
    if (confirm(`Êtes-vous sûr de vouloir supprimer cette ${name} (ID: ${id}) ? Cette action est irréversible.`)) {
        const index = list.value.findIndex(item => item.id === id)
        if (index !== -1) {
            list.value.splice(index, 1)
            alert(`${name} supprimée avec succès !`)
        }
    }
}

function generateNewId(list) {
    return list.value.length ? Math.max(...list.value.map(i => i.id)) + 1 : 1
}

function closeModal() {
    showAssetModal.value = false
    showMissionModal.value = false
    showMaintenanceModal.value = false
    showLocationModal.value = false
    isEditMode.value = false
}

// ================= CRUD LOGIC =================

// --- 1. Actif (Infos Générales) ---
function openAssetModal(mode) {
    isEditMode.value = mode === 'edit'
    // Copie l'état actuel de l'actif pour la modification
    assetForm.value = JSON.parse(JSON.stringify(camion.value))
    showAssetModal.value = true
}

function saveAsset() {
    // Mise à jour de la variable principale (camion)
    camion.value = JSON.parse(JSON.stringify(assetForm.value))
    closeModal()
    // Recharger la carte si les coordonnées ont changé
    initMap(camion.value.lat, camion.value.lng, camion.value.nom)
    alert("Informations de l'actif mises à jour !");
}

// --- 2. Missions ---
function openMissionModal(mode, item = {}) {
    isEditMode.value = mode === 'edit'
    if (isEditMode.value) {
        // Correction de l'objet pour qu'il soit réactif
        missionForm.value = { ...item }
    } else {
        // Formulaire d'ajout
        missionForm.value = { id: null, nom: '', type: 'Transport marchandises', debut: new Date().toISOString().substring(0, 10), fin: null, statut: 'Planifiée' }
    }
    showMissionModal.value = true
}

function saveMission() {
    if (isEditMode.value) {
        const index = missions.value.findIndex(m => m.id === missionForm.value.id)
        if (index !== -1) missions.value[index] = { ...missionForm.value }
        alert("Mission modifiée !");
    } else {
        // L'id est généré ici
        missions.value.unshift({ ...missionForm.value, id: generateNewId(missions) })
        alert("Nouvelle mission ajoutée !");
    }
    closeModal()
}

// --- 3. Maintenance ---
function openMaintenanceModal(mode, item = {}) {
    isEditMode.value = mode === 'edit'
    if (isEditMode.value) {
        // Correction de l'objet pour qu'il soit réactif
        maintenanceForm.value = { ...item }
    } else {
        // Formulaire d'ajout
        maintenanceForm.value = { id: null, nom: '', type: 'Préventive', date: new Date().toISOString().substring(0, 10), cout: 0, statut: 'Planifiée' }
    }
    showMaintenanceModal.value = true
}

function saveMaintenance() {
    if (isEditMode.value) {
        const index = maintenances.value.findIndex(m => m.id === maintenanceForm.value.id)
        if (index !== -1) maintenances.value[index] = { ...maintenanceForm.value }
        alert("Maintenance modifiée !");
    } else {
        maintenances.value.unshift({ ...maintenanceForm.value, id: generateNewId(maintenances) })
        alert("Nouvelle intervention de maintenance ajoutée !");
    }
    closeModal()
}

// --- 4. Locations ---
function openLocationModal(mode, item = {}) {
    isEditMode.value = mode === 'edit'
    if (isEditMode.value) {
        // Correction de l'objet pour qu'il soit réactif
        locationForm.value = { ...item }
    } else {
        // Formulaire d'ajout
        locationForm.value = { id: null, client: '', debut: new Date().toISOString().substring(0, 10), fin: null, montant: 0, statut: 'En cours' }
    }
    showLocationModal.value = true
}

function saveLocation() {
    if (isEditMode.value) {
        const index = locations.value.findIndex(l => l.id === locationForm.value.id)
        if (index !== -1) locations.value[index] = { ...locationForm.value }
        alert("Location modifiée !");
    } else {
        locations.value.unshift({ ...locationForm.value, id: generateNewId(locations) })
        alert("Nouvelle location enregistrée !");
    }
    closeModal()
}


// ================= MAP INIT =================
let mapInstance = null

function initMap(lat, lng, name) {
    if (mapInstance) {
        mapInstance.remove() // Supprime l'ancienne instance de carte Leaflet
    }

    // Assurez-vous que l'élément 'map' est visible avant d'initialiser
    const mapElement = document.getElementById('map');
    if (!mapElement) return;

    // Icone personnalisé pour le camion
    const truckIcon = L.divIcon({
        className: 'truck-marker',
        html: '<i class="fas fa-truck text-3xl text-blue-700 dark:text-blue-500"></i>',
        iconSize: [30, 30],
        iconAnchor: [15, 30]
    });

    mapInstance = L.map('map').setView([lat, lng], 13)

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(mapInstance)

    L.marker([lat, lng], { icon: truckIcon })
        .addTo(mapInstance)
        .bindPopup(`<b>${name}</b><br>Position Actuelle.`)
        .openPopup()
}

onMounted(() => {
    // Initialisation après que le DOM soit chargé
    initMap(camion.value.lat, camion.value.lng, camion.value.nom)
})
</script>

<style scoped>
/* Le z-index est important pour que la carte fonctionne correctement */
#map {
    z-index: 0;
}

/* Styles pour le marqueur Leaflet */
:deep(.truck-marker i) {
    text-shadow: 0 0 5px rgba(0, 0, 0, 0.5);
}

/* Style de base pour les éléments de formulaire dans les Modals */
.modal-form-element {
    /* Style du composant Input réutilisé */
    padding: 0.625rem;
    border-radius: 0.375rem;
    border-width: 1px;
    border-color: #d1d5db;
    /* gray-300 */
    /* ... autres styles Tailwind dans le composant Input ... */
}
</style>
