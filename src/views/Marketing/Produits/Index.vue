<template>
    <AdminLayout>
        <div class="space-y-5 sm:space-y-6">
            <ComponentCard title="Produits & Services">
                <div class="p-6 bg-gray-50 dark:bg-black min-h-screen text-[#3F5EB5] dark:text-gray-100 font-sans">

                    <div class="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
                        <div class="flex items-center gap-3">
                            <div class="p-3 bg-[#3F5EB5] rounded-xl shadow-lg shadow-[#3F5EB5]/20 text-white">
                                <Package class="w-6 h-6 text-[#f67043]" />
                            </div>
                            <h1 class="text-2xl font-black tracking-tight uppercase dark:text-white">Gestion des
                                Produits</h1>
                        </div>
                        <div class="flex gap-3">
                            <router-link to="/Services"
                                class="flex items-center gap-2 px-5 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl font-bold transition-all hover:shadow-md text-[#3F5EB5] dark:text-white">
                                <LayoutGrid class="w-4 h-4 text-[#f67043]" /> Services
                            </router-link>
                            <button @click="openModal()"
                                class="flex items-center gap-2 px-5 py-2.5 bg-[#3F5EB5] text-white rounded-xl font-bold shadow-lg shadow-[#3F5EB5]/30 hover:bg-[#1c2a66] transition-all active:scale-95">
                                <PlusCircle class="w-4 h-4 text-[#f67043]" /> Ajouter Produit
                            </button>
                        </div>
                    </div>

                    <div
                        class="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden transition-all duration-500">
                        <table class="w-full border-collapse">
                            <thead>
                                <tr
                                    class="bg-gray-50/50 dark:bg-gray-800/50 border-b border-gray-100 dark:border-gray-800 text-[11px] font-black uppercase tracking-widest text-gray-400">
                                    <th class="px-6 py-5 text-left">Visuel</th>
                                    <th class="px-6 py-5 text-left">Désignation</th>
                                    <th class="px-6 py-5 text-left">Domaines & Liens</th>
                                    <th class="px-6 py-5 text-left">Logistique</th>
                                    <th class="px-6 py-5 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-gray-50 dark:divide-gray-800">
                                <tr v-for="(prod, idx) in products" :key="idx"
                                    class="group hover:bg-[#3F5EB5]/5 dark:hover:bg-[#3F5EB5]/20 transition-all">
                                    <td class="px-6 py-4">
                                        <router-link :to="`/Produits/${idx + 1}`"
                                            class="block w-16 h-16 rounded-xl overflow-hidden border-2 border-white dark:border-gray-700 shadow-sm transition-transform group-hover:scale-105">
                                            <img :src="prod.image || '/images/default.png'"
                                                class="w-full h-full object-cover" />
                                        </router-link>
                                    </td>
                                    <td class="px-6 py-4">
                                        <div
                                            class="font-bold text-[#3F5EB5] dark:text-white uppercase text-sm tracking-tight">
                                            {{ prod.nom }}
                                        </div>
                                        <div class="text-xs font-medium text-gray-400">{{ prod.type }}</div>
                                    </td>
                                    <td class="px-6 py-4">
                                        <div class="flex flex-wrap gap-1.5">
                                            <span v-for="d in prod.domaine" :key="d"
                                                class="px-2 py-0.5 bg-gray-100 dark:bg-gray-800 text-[10px] font-bold rounded-xl">{{
                                                    d }}</span>
                                            <span v-for="e in prod.entreprises" :key="e"
                                                class="px-2 py-0.5 bg-[#3F5EB5]/10 text-[#3F5EB5] dark:text-blue-300 text-[10px] font-bold rounded-xl">{{
                                                    e }}</span>
                                        </div>
                                    </td>
                                    <td class="px-6 py-4">
                                        <div class="flex gap-3">
                                            <div v-for="(emb, key) in prod.emballages" :key="key"
                                                class="text-center p-2 rounded-xl border border-gray-50 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/50">
                                                <div class="text-[8px] font-black uppercase text-gray-400">{{ key }}
                                                </div>
                                                <div class="text-[10px] font-bold text-[#3F5EB5] dark:text-white">${{
                                                    Number(emb.prix).toFixed(2) }}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td class="px-6 py-4 text-right">
                                        <div
                                            class="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <router-link :to="`/Produits/${idx + 1}`"
                                                class="p-2 text-[#3F5EB5] dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors">
                                                <Eye class="w-5 h-5" />
                                            </router-link>
                                            <button @click="openModal(idx)"
                                                class="p-2 text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-500/10 rounded-xl transition-colors">
                                                <Edit3 class="w-5 h-5" />
                                            </button>
                                            <button @click="deleteProduct(idx)"
                                                class="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-xl transition-colors">
                                                <Trash2 class="w-5 h-5" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <Modal v-if="isProfileInfoModal" @close="isProfileInfoModal = false">
                        <template #body>
                            <div
                                class="no-scrollbar relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl bg-white dark:bg-gray-900 p-6 lg:p-6 shadow-2xl animate-in fade-in zoom-in duration-300">
                                <button @click="isProfileInfoModal = false"
                                    class="absolute right-6 top-6 p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                                    <X class="w-6 h-6 text-gray-400" />
                                </button>

                                <div class="mb-10">
                                    <h4
                                        class="text-2xl font-black text-[#3F5EB5] dark:text-white uppercase tracking-tight flex items-center gap-3">
                                        <span class="p-2 bg-[#3F5EB5] text-white rounded-xl">
                                            <Plus v-if="editingIndex === null" class="w-5 h-5 text-[#f67043]" />
                                            <Edit v-else class="w-5 h-5 text-[#f67043]" />
                                        </span>
                                        {{ editingIndex !== null ? 'Modifier le' : 'Nouveau' }} Produit
                                    </h4>
                                    <div class="w-12 h-1.5 bg-[#f67043] rounded-full mt-2"></div>
                                </div>

                                <form @submit.prevent="saveProduct" class="space-y-8">
                                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div class="space-y-2">
                                            <label
                                                class="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Visuel
                                                du produit</label>
                                            <input type="file" @change="onFileChange"
                                                class="w-full h-12 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 text-sm font-bold focus:border-[#f67043] outline-none transition-all dark:text-white py-2" />
                                        </div>
                                        <div class="space-y-2">
                                            <label
                                                class="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Nom
                                                du Produit</label>
                                            <input type="text" v-model="newProduct.nom"
                                                class="w-full h-12 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 text-sm font-bold focus:border-[#f67043] outline-none transition-all dark:text-white"
                                                placeholder="Ex: Produit Alpha" />
                                        </div>
                                    </div>

                                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div v-for="type in [{ l: 'Domaines', v: newDomaine, list: domaines, add: addDom, rem: removeDom, data: newProduct.domaine }, { l: 'Entreprises', v: newEntreprise, list: entr, add: addEnt, rem: removeEnt, data: newProduct.entreprises }]"
                                            :key="type.l">
                                            <label
                                                class="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1 block mb-1">{{
                                                    type.l }}</label>
                                            <div class="flex gap-2">
                                                <input v-model="type.v.value" :list="type.l"
                                                    class="w-full h-12 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 text-sm font-bold focus:border-[#f67043] outline-none transition-all dark:text-white"
                                                    placeholder="Sélectionner..." />
                                                <datalist :id="type.l">
                                                    <option v-for="o in type.list.value" :key="o" :value="o" />
                                                </datalist>
                                                <button @click.prevent="type.add"
                                                    class="px-4 bg-[#3F5EB5] text-white rounded-xl font-bold hover:bg-[#1c2a66] transition-colors">+</button>
                                            </div>
                                            <div class="flex flex-wrap gap-2 mt-3">
                                                <span v-for="tag in type.data" :key="tag"
                                                    class="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded-xl text-xs font-bold flex items-center gap-1">
                                                    {{ tag }}
                                                    <X @click="type.rem(tag)"
                                                        class="w-3 h-3 text-rose-500 cursor-pointer" />
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="space-y-4">
                                        <label
                                            class="text-[10px] font-black uppercase tracking-widest text-[#3F5EB5] dark:text-[#f67043] flex items-center gap-2">
                                            <Info class="w-4 h-4" /> Caractéristiques techniques
                                        </label>
                                        <div
                                            class="grid grid-cols-12 gap-3 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-100 dark:border-gray-700">
                                            <input type="text" placeholder="Nom" v-model="newVar"
                                                class="col-span-4 h-11 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 text-xs font-bold outline-none focus:border-[#f67043]" />
                                            <input type="text" placeholder="Description" v-model="newVT"
                                                class="col-span-5 h-11 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 text-xs font-bold outline-none focus:border-[#f67043]" />
                                            <input type="number" placeholder="Cote" v-model.number="newVC"
                                                class="col-span-2 h-11 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 text-xs font-bold outline-none focus:border-[#f67043]" />
                                            <button @click.prevent="addVa"
                                                class="col-span-1 bg-[#f67043] text-white rounded-xl flex justify-center items-center font-bold shadow-md hover:bg-[#e56539] transition-colors">+</button>
                                        </div>
                                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                            <div v-for="(v, i) in newProduct.variables" :key="i"
                                                class="p-3 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl flex justify-between items-center shadow-sm">
                                                <div class="text-[11px]"><b
                                                        class="uppercase text-[#3F5EB5] dark:text-blue-300">{{ v.nom
                                                        }}</b> : {{ v.description }} <span
                                                        class="text-[#f67043] font-bold">({{ v.cote }})</span></div>
                                                <X @click="removeVariable(i)"
                                                    class="w-4 h-4 text-rose-500 cursor-pointer hover:scale-110 transition-transform" />
                                            </div>
                                        </div>
                                    </div>

                                    <div class="space-y-4">
                                        <label
                                            class="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Configuration
                                            Logistique</label>
                                        <select v-model="selectedEmballage"
                                            class="w-full h-12 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 text-sm font-bold focus:border-[#f67043] outline-none appearance-none cursor-pointer">
                                            <option value="">Sélectionner un type d'emballage...</option>
                                            <option v-for="e in emballages" :key="e" :value="e">{{ e }}</option>
                                        </select>
                                        <div v-if="selectedEmballage"
                                            class="grid grid-cols-2 lg:grid-cols-5 gap-4 p-6 border-2 border-dashed border-[#3F5EB5]/10 dark:border-gray-700 rounded-xl bg-gray-50/30">
                                            <div v-for="field in [{ l: 'Qnte', k: 'qnte' }, { l: 'Poids', k: 'poids', r: selectedEmballage !== 'Expedition' }, { l: 'CBM', k: 'cbm', r: selectedEmballage !== 'Expedition' }, { l: 'Nature', k: 'nature' }, { l: 'Prix ($)', k: 'prix' }]"
                                                :key="field.k">
                                                <label
                                                    class="text-[9px] font-black uppercase text-gray-400 mb-1 block">{{
                                                        field.l }}</label>
                                                <input :type="field.k === 'nature' ? 'text' : 'number'"
                                                    v-model="newProduct.emballages[selectedEmballage][field.k]"
                                                    :readonly="field.r"
                                                    class="w-full h-11 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-3 text-xs font-bold focus:border-[#f67043] outline-none" />
                                            </div>
                                        </div>
                                    </div>

                                    <div class="flex gap-4 pt-6 border-t border-gray-100 dark:border-gray-800">
                                        <button @click="isProfileInfoModal = false" type="button"
                                            class="flex-1 py-4 font-black uppercase text-xs tracking-widest text-gray-400 hover:text-gray-600 transition-colors">Annuler</button>
                                        <button type="submit"
                                            class="flex-[2] py-4 bg-[#3F5EB5] text-white rounded-xl font-black uppercase text-xs tracking-widest shadow-xl shadow-[#3F5EB5]/30 hover:bg-[#1c2a66] transition-all active:scale-95">
                                            Valider l'enregistrement
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </template>
                    </Modal>

                </div>
            </ComponentCard>
        </div>
    </AdminLayout>
</template>

<script setup>
import AdminLayout from "@/components/layout/AdminLayout.vue";
import ComponentCard from "@/components/common/ComponentCard.vue";
import { ref, reactive, watchEffect } from 'vue'
import Modal from '@/components/profile/Modal.vue'
import { Package, LayoutGrid, PlusCircle, Plus, Edit, Edit3, Trash2, X, Info, Eye } from 'lucide-vue-next'

const isProfileInfoModal = ref(false)
const newDomaine = ref('')
const newEntreprise = ref('')
const domaines = ref(['Agroalimentaire', 'Cosmétique', 'Pharma'])
const entr = ref(['Nestlé', 'L\'Oréal', 'Bayer'])
const emballages = ref(['Expedition', 'Primaire', 'Secondaire'])
const selectedEmballage = ref('')
const editingIndex = ref(null)
const newVar = ref(''), newVT = ref(''), newVC = ref(0)

const products = ref([
    {
        nom: 'Biscuit Parle-G', type: 'Produit Finis', domaine: ['Agroalimentaire'], entreprises: ['Nestlé'], image: null,
        variables: [{ nom: 'Goût', description: 'Sucré', cote: 7 }],
        emballages: { Expedition: { qnte: 100, poids: 200, cbm: 1.5, nature: 'Carton', prix: 500 }, Primaire: { qnte: 10, poids: 20, cbm: 0.15, nature: 'Paquet', prix: 50 }, Secondaire: { qnte: 2, poids: 10, cbm: 0.075, nature: 'Sachet', prix: 25 } },
    }
])

const initialProduct = () => ({
    nom: '', type: 'Produit Finis', domaine: [], entreprises: [], image: null, variables: [],
    emballages: { Expedition: { qnte: 0, poids: 0, cbm: 0, nature: '', prix: 0 }, Primaire: { qnte: 0, poids: 0, cbm: 0, nature: '', prix: 0 }, Secondaire: { qnte: 0, poids: 0, cbm: 0, nature: '', prix: 0 } }
})

const newProduct = reactive(initialProduct())

// Helpers
const addDom = () => { if (newDomaine.value && !newProduct.domaine.includes(newDomaine.value)) { newProduct.domaine.push(newDomaine.value); newDomaine.value = ''; } }
const removeDom = (d) => { newProduct.domaine = newProduct.domaine.filter(x => x !== d) }
const addEnt = () => { if (newEntreprise.value && !newProduct.entreprises.includes(newEntreprise.value)) { newProduct.entreprises.push(newEntreprise.value); newEntreprise.value = ''; } }
const removeEnt = (e) => { newProduct.entreprises = newProduct.entreprises.filter(x => x !== e) }
const onFileChange = (e) => { const f = e.target.files[0]; if (f) { const r = new FileReader(); r.onload = (ev) => newProduct.image = ev.target.result; r.readAsDataURL(f); } }
const addVa = () => { if (newVar.value.trim()) { newProduct.variables.push({ nom: newVar.value, description: newVT.value, cote: newVC.value }); newVar.value = ''; newVT.value = ''; newVC.value = 0; } }
const removeVariable = (idx) => { newProduct.variables.splice(idx, 1) }

watchEffect(() => {
    const { Expedition: exp, Primaire: pri, Secondaire: sec } = newProduct.emballages
    if (exp.qnte > 0 && pri.qnte > 0) { pri.poids = exp.poids / pri.qnte; pri.cbm = exp.cbm / pri.qnte; }
    if (pri.qnte > 0 && sec.qnte > 0) { sec.poids = pri.poids / sec.qnte; sec.cbm = pri.cbm / sec.qnte; }
})

const resetForm = () => { Object.assign(newProduct, initialProduct()); editingIndex.value = null; selectedEmballage.value = ''; }

const saveProduct = () => {
    if (!newProduct.nom) return alert('Nom requis');
    const p = JSON.parse(JSON.stringify(newProduct))
    editingIndex.value !== null ? products.value[editingIndex.value] = p : products.value.push(p)
    isProfileInfoModal.value = false; resetForm();
}

const deleteProduct = (idx) => { if (confirm('Supprimer ?')) products.value.splice(idx, 1) }

const openModal = (idx = null) => {
    idx !== null ? (editingIndex.value = idx, Object.assign(newProduct, JSON.parse(JSON.stringify(products.value[idx])))) : resetForm();
    isProfileInfoModal.value = true;
}
</script>

<style scoped>
.animate-slide-up {
    animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes slideUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.no-scrollbar::-webkit-scrollbar {
    display: none;
}
</style>
