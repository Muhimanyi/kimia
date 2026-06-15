<template>
    <AdminLayout>
        <div class="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 class="text-2xl font-bold text-gray-800 dark:text-white">Domaines d'activités</h2>
                    <p class="text-sm text-gray-500">Gérez les secteurs et catégories d'exploitation de l'entreprise</p>
                </div>
                <button @click="openModal()"
                    class="flex items-center justify-center gap-2 px-5 py-2.5 bg-brand-500 hover:bg-brand-600 text-white rounded-xl font-bold shadow-lg shadow-brand-500/20 transition-all active:scale-95 text-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                    </svg>
                    Nouveau domaine
                </button>
            </div>

            <ComponentCard title="Registre des Domaines">
                <div class="overflow-x-auto -mx-6">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr class="bg-gray-50/50 dark:bg-gray-800/50 border-y border-gray-100 dark:border-gray-800">
                                <th class="px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-gray-400">Nom &
                                    Code</th>
                                <th class="px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-gray-400">
                                    Description</th>
                                <th class="px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-gray-400">
                                    Statut</th>
                                <th
                                    class="px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-gray-400 text-right">
                                    Actions</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-50 dark:divide-gray-800">
                            <tr v-for="(item, index) in domaines" :key="index"
                                class="hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors">
                                <td class="px-6 py-4">
                                    <div class="flex items-center gap-3">
                                        <div
                                            class="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-500/10 flex items-center justify-center text-brand-600 font-bold">
                                            {{ item.name.charAt(0) }}
                                        </div>
                                        <div>
                                            <p class="font-bold text-gray-800 dark:text-gray-200">{{ item.name }}</p>
                                            <p class="text-[10px] font-mono text-gray-400 uppercase">{{ item.code }}</p>
                                        </div>
                                    </div>
                                </td>
                                <td class="px-6 py-4">
                                    <p class="text-sm text-gray-600 dark:text-gray-400 max-w-xs truncate">{{
                                        item.description }}</p>
                                </td>
                                <td class="px-6 py-4 text-sm">
                                    <span
                                        :class="item.active ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10' : 'bg-gray-100 text-gray-500'"
                                        class="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase">
                                        {{ item.active ? 'Actif' : 'Inactif' }}
                                    </span>
                                </td>
                                <td class="px-6 py-4">
                                    <div class="flex justify-end gap-2">
                                        <router-link to="/Domaines/1"
                                            class="p-2 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-500/10 rounded-xl transition-all"
                                            title="Voir">
                                            <Eye />
                                        </router-link>
                                        <button @click="openModal(item, index)"
                                            class="p-2 text-yellow-500 hover:bg-yellow-50 dark:hover:bg-yellow-500/10 rounded-xl transition-all"
                                            title="Modifier">
                                            <Edit />
                                        </button>
                                        <button @click="confirmDelete(index)"
                                            class="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-xl transition-all"
                                            title="Supprimer">
                                            <Trash />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </ComponentCard>
        </div>

        <Modal v-if="showModal" @close="showModal = false">
            <template #body>
                <div
                    class="no-scrollbar relative w-full max-w-[700px] overflow-y-auto rounded-xl bg-white p-4 dark:bg-gray-900 lg:p-6">
                    <div>
                        <div
                            class="p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
                            <h3 class="text-lg font-bold">{{ isEdit ? 'Modifier le domaine' : 'Nouveau domaine' }}</h3>
                            <button @click="showModal = false" class="text-gray-400 hover:text-gray-600">×</button>
                        </div>
                        <form @submit.prevent="saveDomaine" class="p-6 space-y-4">
                            <div class="space-y-1">
                                <label class="text-xs font-bold text-gray-500 uppercase">Nom du domaine</label>
                                <input v-model="form.name" type="text" placeholder="Ex: Logistique Transport"
                                    class="w-full h-11 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 text-sm outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all"
                                    required />
                            </div>
                            <div class="space-y-1">
                                <label class="text-xs font-bold text-gray-500 uppercase">Code interne</label>
                                <input v-model="form.code" type="text" placeholder="Ex: LOG-01"
                                    class="w-full h-11 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 text-sm outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all uppercase"
                                    required />
                            </div>
                            <div class="space-y-1">
                                <label class="text-xs font-bold text-gray-500 uppercase">Description</label>
                                <textarea v-model="form.description" rows="3"
                                    class="w-full h-11 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 text-sm outline-none focus:ring-4 focus:ring-brand-500/10 focus:border-brand-500 transition-all py-2"
                                    placeholder="Décrivez l'activité..."></textarea>
                            </div>
                            <div class="flex items-center gap-3 pt-2">
                                <input v-model="form.active" type="checkbox" id="active"
                                    class="w-4 h-4 text-brand-500 border-gray-300 rounded focus:ring-brand-500">
                                <label for="active" class="text-sm font-medium text-gray-700 dark:text-gray-300">Domaine
                                    actif</label>
                            </div>
                            <div class="flex justify-end gap-3 pt-6">
                                <button type="button" @click="showModal = false"
                                    class="px-4 py-2 text-sm font-semibold text-gray-500">Annuler</button>
                                <button type="submit"
                                    class="px-6 py-2 bg-brand-500 text-white rounded-xl font-bold text-sm shadow-md shadow-brand-500/20">
                                    {{ isEdit ? 'Mettre à jour' : 'Enregistrer' }}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </template>
        </Modal>

        <Modal v-if="showDeleteModal" @close="showDeleteModal = false">
            <template #body>
                <div
                    class="no-scrollbar relative w-full max-w-[700px] overflow-y-auto rounded-xl bg-white p-4 dark:bg-gray-900 lg:p-6">
                    <div
                        class="w-16 h-16 bg-rose-50 dark:bg-rose-500/10 text-rose-500 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8" fill="none" viewBox="0 0 24 24"
                            stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                    </div>
                    <h3 class="text-xl font-bold text-gray-800 dark:text-white">Supprimer ce domaine ?</h3>
                    <p class="text-sm text-gray-500 mt-2">Cette action est irréversible. Les données liées à ce domaine
                        d'activité seront désindexées.</p>
                    <div class="flex gap-3 mt-8">
                        <button @click="showDeleteModal = false"
                            class="flex-1 px-4 py-3 bg-gray-100 dark:bg-gray-800 text-gray-500 font-bold rounded-xl text-sm">Annuler</button>
                        <button @click="deleteItem"
                            class="flex-1 px-4 py-3 bg-rose-500 text-white font-bold rounded-xl text-sm shadow-lg shadow-rose-500/20">Supprimer</button>
                    </div>
                </div>
            </template>
        </Modal>
    </AdminLayout>
</template>

<script setup>
import { ref } from "vue";
import AdminLayout from "@/components/layout/AdminLayout.vue";
import ComponentCard from "@/components/common/ComponentCard.vue";
import Modal from "@/components/profile/Modal.vue"; // Assure-toi que le chemin est correct
import { Trash, Edit, Eye } from "lucide-vue-next";
// Données fictives Premium
const domaines = ref([
    { name: 'Logistique Petrolière', code: 'LOG-PET', description: 'Stockage et acheminement des hydrocarbures stratégiques.', active: true },
    { name: 'Import-Export Luxe', code: 'IMEX-LUX', description: 'Gestion des douanes pour les produits de haute valeur.', active: true },
    { name: 'Transit International', code: 'TRNS-00', description: 'Solutions de transport multimodal transfrontalier.', active: false },
]);

// États
const showModal = ref(false);
const showDeleteModal = ref(false);
const isEdit = ref(false);
const editIndex = ref(null);
const form = ref({ name: '', code: '', description: '', active: true });

// Logique Modal Formulaire
const openModal = (item = null, index = null) => {
    if (item) {
        isEdit.value = true;
        editIndex.value = index;
        form.value = { ...item };
    } else {
        isEdit.value = false;
        form.value = { name: '', code: '', description: '', active: true };
    }
    showModal.value = true;
};

const saveDomaine = () => {
    if (isEdit.value) {
        domaines.value[editIndex.value] = { ...form.value };
    } else {
        domaines.value.push({ ...form.value });
    }
    showModal.value = false;
};

// Logique Confirmation Suppression
const confirmDelete = (index) => {
    editIndex.value = index;
    showDeleteModal.value = true;
};

const deleteItem = () => {
    domaines.value.splice(editIndex.value, 1);
    showDeleteModal.value = false;
};
</script>

<style scoped>
/* Animation d'entrée */
.animate-in {
    animation: fade-in-slide 0.4s ease-out forwards;
}



@keyframes fade-in-slide {
    0% {
        opacity: 0;
        transform: translateY(10px);
    }

    100% {
        opacity: 1;
        transform: translateY(0);
    }
}
</style>

