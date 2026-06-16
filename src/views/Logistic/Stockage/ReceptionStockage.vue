<template>
  <div class="p-4 space-y-4 animate-in fade-in duration-500 pb-10 font-inter">
    <div class="flex items-center justify-between mb-4">
      <div>
        <h1 class="text-xl font-black uppercase tracking-tighter text-slate-900 dark:text-white font-poppins leading-none">Gestion des <span class="text-amani-primary">Réceptions</span></h1>
        <p class="text-[9px] text-slate-400 uppercase font-black tracking-[0.3em] mt-1 font-poppins">Produits à recevoir & mise en dépôt</p>
      </div>
      <div class="flex items-center gap-3">
        <select v-model="filtreStatut" class="px-2 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-[8px] font-black uppercase tracking-widest outline-none">
          <option value="tous">Tous</option>
          <option value="pas_commence">Pas encore fait</option>
          <option value="en_cours">En cours</option>
          <option value="archive">Archivé</option>
        </select>
        <button @click="nouveauProjet" class="px-3 py-1.5 bg-amani-primary text-white rounded text-[8px] font-black uppercase tracking-widest hover:bg-amani-primary/90">
          + Nouveau Projet
        </button>
      </div>
    </div>

    <!-- Projets -->
    <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="text-[8px] font-black uppercase tracking-widest text-slate-400 bg-slate-50/30 dark:bg-slate-950/30 border-b border-slate-100 dark:border-slate-800">
            <th class="p-2">Projet</th>
            <th class="p-2 text-center w-20">Dépôt</th>
            <th class="p-2 text-center w-24">Statut</th>
            <th class="p-2 text-center w-20">Produits</th>
            <th class="p-2 text-center w-28">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
          <tr v-for="proj in projetsFiltres" :key="proj.id"
            @click="selectionner(proj)"
            class="cursor-pointer group hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-all"
            :class="projetActif?.id === proj.id ? 'bg-amani-primary/5 ring-1 ring-amani-primary/20' : ''">
            <td class="p-2">
              <p class="text-[9px] font-black text-slate-900 dark:text-white font-poppins">{{ proj.nom }}</p>
              <p class="text-[7px] text-slate-400 font-bold mt-0.5">{{ proj.date_creation }}</p>
            </td>
            <td class="p-2 text-center text-[9px] font-bold text-slate-600 dark:text-slate-300">{{ proj.depot }}</td>
            <td class="p-2 text-center">
              <span class="text-[7px] font-black uppercase tracking-widest px-2 py-0.5 rounded"
                :class="badgeStatut(proj.statut)">{{ labelStatut(proj.statut) }}</span>
            </td>
            <td class="p-2 text-center text-[8px] font-black text-slate-500">{{ proj.items.length }}</td>
            <td class="p-2 text-center" @click.stop>
              <div class="flex items-center justify-center gap-1">
                <button v-if="proj.statut === 'archive'" @click="restaurerEnCours(proj)" class="px-2 py-1 bg-amber-500/10 text-amber-500 rounded text-[7px] font-black uppercase tracking-widest hover:bg-amber-500 hover:text-white transition-all border border-amber-500/20" title="Remettre en cours">
                  <Undo2 class="w-2.5 h-2.5 inline" />
                </button>
                <button v-if="proj.statut === 'archive'" @click="restaurerPasCommence(proj)" class="px-2 py-1 bg-slate-400/10 text-slate-400 rounded text-[7px] font-black uppercase tracking-widest hover:bg-slate-400 hover:text-white transition-all border border-slate-400/20" title="Remettre comme pas encore fait">
                  <RotateCcw class="w-2.5 h-2.5 inline" />
                </button>
                <button v-if="projActif?.id !== proj.id" @click="selectionner(proj)" class="px-2 py-1 bg-amani-primary/10 text-amani-primary rounded text-[7px] font-black uppercase tracking-widest hover:bg-amani-primary hover:text-white transition-all border border-amani-primary/20">
                  Sélectionner
                </button>
              </div>
            </td>
          </tr>
          <tr v-if="projetsFiltres.length === 0">
            <td colspan="5" class="p-8 text-center text-[9px] text-slate-300 font-black uppercase tracking-widest">Aucun projet trouvé</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Flow réception (uniquement si projet actif en cours) -->
    <template v-if="projetActif && projetActif.statut === 'en_cours'">
      <div class="flex items-center gap-2 px-1">
        <span class="text-[8px] font-black uppercase tracking-widest text-amani-primary">{{ projetActif.nom }}</span>
        <span class="text-[6px] text-slate-300">•</span>
        <span class="text-[8px] font-bold text-slate-400">{{ projetActif.depot }}</span>
      </div>

      <div class="flex flex-col lg:flex-row gap-4">
        <div class="flex-1 min-w-0">
          <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div class="p-3 bg-slate-50/50 dark:bg-slate-950/50 border-b border-slate-100 dark:border-slate-800">
              <h2 class="text-[10px] font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-poppins flex items-center gap-2">
                <ArrowDownToLine class="w-3.5 h-3.5" /> Produits à Réceptionner
              </h2>
            </div>
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="text-[8px] font-black uppercase tracking-widest text-slate-400 bg-slate-50/30 dark:bg-slate-950/30 border-b border-slate-100 dark:border-slate-800">
                  <th class="p-2">Produit</th>
                  <th class="p-2 text-right w-14">Qté Cde</th>
                  <th class="p-2 text-right w-14">Reste</th>
                  <th class="p-2 text-center w-32">Documents</th>
                  <th class="p-2 text-right w-14">Qté à Récep.</th>
                  <th class="p-2 text-center w-16">Action</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
                <tr v-for="(item, idx) in enAttente" :key="item.id" class="group hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-all">
                  <td class="p-2">
                    <p class="text-[9px] font-black text-slate-900 dark:text-white font-poppins leading-none">{{ item.nom }}</p>
                    <p class="text-[8px] text-amani-primary/60 font-black uppercase mt-0.5">{{ item.ref }}</p>
                  </td>
                  <td class="p-2 text-right text-[10px] font-black font-poppins text-slate-700 dark:text-white">{{ item.qte_cde }}</td>
                  <td class="p-2 text-right text-[10px] font-black font-poppins text-amber-500">{{ item.reste }}</td>
                  <td class="p-2">
                    <div class="flex flex-wrap gap-1 justify-center">
                      <button v-for="doc in item.documents" :key="doc.type" @click="voirDocument(doc)"
                        class="px-1.5 py-0.5 rounded text-[6px] font-black uppercase tracking-widest border transition-all"
                        :class="doc.checked ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-slate-100 dark:bg-slate-700 text-slate-400 border-slate-200 dark:border-slate-600'">
                        {{ doc.label }}
                      </button>
                    </div>
                  </td>
                  <td class="p-2"><input type="number" v-model.number="item.qte_reception" min="0" :max="item.reste" class="w-full px-2 py-1 bg-white dark:bg-slate-900 border border-transparent focus:border-emerald-500 rounded text-[9px] font-black text-right outline-none dark:text-white" /></td>
                  <td class="p-2 text-center">
                    <button @click="receptionner(idx)" :disabled="!item.qte_reception || item.qte_reception <= 0" class="px-2 py-1 bg-emerald-500/10 text-emerald-500 rounded text-[7px] font-black uppercase tracking-widest hover:bg-emerald-500 hover:text-white transition-all border border-emerald-500/20 disabled:opacity-30">
                      <ArrowRight class="w-2.5 h-2.5 inline" />
                    </button>
                  </td>
                </tr>
                <tr v-if="enAttente.length === 0">
                  <td colspan="6" class="p-6 text-center text-[9px] text-slate-300 font-black uppercase tracking-widest">Aucun produit en attente</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="flex-1 min-w-0">
          <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div class="p-3 bg-slate-50/50 dark:bg-slate-950/50 border-b border-slate-100 dark:border-slate-800">
              <h2 class="text-[10px] font-black uppercase tracking-widest text-blue-600 dark:text-blue-400 font-poppins flex items-center gap-2">
                <ArrowUpFromLine class="w-3.5 h-3.5" /> Produits Reçus
              </h2>
            </div>
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="text-[8px] font-black uppercase tracking-widest text-slate-400 bg-slate-50/30 dark:bg-slate-950/30 border-b border-slate-100 dark:border-slate-800">
                  <th class="p-2">Produit</th>
                  <th class="p-2 text-right w-14">Qté Reçue</th>
                  <th class="p-2 text-center w-28">Documents</th>
                  <th class="p-2 text-center w-14">Statut</th>
                  <th class="p-2 text-center w-16">Action</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
                <tr v-for="(item, idx) in recus" :key="item.id" class="group hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-all">
                  <td class="p-2">
                    <p class="text-[9px] font-black text-slate-900 dark:text-white font-poppins leading-none">{{ item.nom }}</p>
                    <p class="text-[8px] text-amani-primary/60 font-black uppercase mt-0.5">{{ item.ref }}</p>
                  </td>
                  <td class="p-2 text-right text-[10px] font-black font-poppins text-slate-700 dark:text-white">{{ item.qte_reçue }}</td>
                  <td class="p-2">
                    <div class="flex flex-wrap gap-1 justify-center">
                      <button v-for="doc in item.documents" :key="doc.type" @click="voirDocument(doc)"
                        class="px-1.5 py-0.5 rounded text-[6px] font-black uppercase tracking-widest border transition-all"
                        :class="doc.checked ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' : 'bg-slate-100 dark:bg-slate-700 text-slate-400 border-slate-200 dark:border-slate-600'">
                        {{ doc.label }}
                      </button>
                    </div>
                  </td>
                  <td class="p-2 text-center">
                    <span class="text-[7px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded"
                      :class="item.statut === 'valide' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'">
                      {{ item.statut === 'valide' ? 'Validé' : 'En attente' }}
                    </span>
                  </td>
                  <td class="p-2 text-center">
                    <button v-if="item.statut !== 'valide'" @click="validerReception(idx)" class="px-2 py-1 bg-blue-500/10 text-blue-500 rounded text-[7px] font-black uppercase tracking-widest hover:bg-blue-500 hover:text-white transition-all border border-blue-500/20">
                      Valider
                    </button>
                    <span v-else class="text-[8px] text-emerald-500 font-black">✓</span>
                  </td>
                </tr>
                <tr v-if="recus.length === 0">
                  <td colspan="5" class="p-6 text-center text-[9px] text-slate-300 font-black uppercase tracking-widest">Aucun produit reçu</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Mise en Dépôt -->
      <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div class="p-3 bg-slate-50/50 dark:bg-slate-950/50 border-b border-slate-100 dark:border-slate-800">
          <h2 class="text-[10px] font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400 font-poppins flex items-center gap-2">
            <ClipboardList class="w-3.5 h-3.5" /> Mise en Dépôt — {{ projetActif.depot }}
          </h2>
        </div>
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="text-[8px] font-black uppercase tracking-widest text-slate-400 bg-slate-50/30 dark:bg-slate-950/30 border-b border-slate-100 dark:border-slate-800">
              <th class="p-2">Produit</th>
              <th class="p-2 text-right w-14">Qté</th>
              <th class="p-2 text-center w-16">Allée</th>
              <th class="p-2 text-center w-16">Rang</th>
              <th class="p-2 text-center w-16">Place</th>
              <th class="p-2 text-center w-28">Emplacement</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-50 dark:divide-slate-800/50">
            <tr v-for="item in valides" :key="item.id" class="group hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-all">
              <td class="p-2">
                <p class="text-[9px] font-black text-slate-900 dark:text-white font-poppins">{{ item.nom }}</p>
                <p class="text-[8px] text-amani-primary/60 font-black uppercase mt-0.5">{{ item.ref }}</p>
              </td>
              <td class="p-2 text-right text-[10px] font-black font-poppins text-slate-700 dark:text-white">{{ item.qte_reçue }}</td>
              <td class="p-2">
                <select v-model="item.emplacement.allee" class="w-full px-1 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-[8px] font-bold outline-none focus:border-indigo-500">
                  <option value="">—</option>
                  <option v-for="a in allees" :key="a" :value="a">{{ a }}</option>
                </select>
              </td>
              <td class="p-2">
                <select v-model="item.emplacement.rang" class="w-full px-1 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-[8px] font-bold outline-none focus:border-indigo-500">
                  <option value="">—</option>
                  <option v-for="r in 20" :key="r" :value="r">{{ r }}</option>
                </select>
              </td>
              <td class="p-2">
                <select v-model="item.emplacement.place" class="w-full px-1 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-[8px] font-bold outline-none focus:border-indigo-500">
                  <option value="">—</option>
                  <option v-for="p in 50" :key="p" :value="p">{{ p }}</option>
                </select>
              </td>
              <td class="p-2 text-[7px] font-bold text-indigo-500 font-poppins">{{ labelEmplacement(item) }}</td>
            </tr>
            <tr v-if="valides.length === 0">
              <td colspan="6" class="p-6 text-center text-[9px] text-slate-300 font-black uppercase tracking-widest">Validez des réceptions ci-dessus</td>
            </tr>
          </tbody>
        </table>
        <div class="p-3 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <span class="text-[8px] text-slate-400 font-bold">{{ valides.length }} à déposer</span>
          <div class="flex items-center gap-2">
            <span v-if="erreurDepot" class="text-[7px] font-black text-red-500 uppercase">Remplissez allée/rang/place</span>
            <button @click="terminerMiseDepot" :disabled="valides.length === 0" class="px-4 py-2 bg-indigo-600 text-white rounded-lg text-[9px] font-black uppercase tracking-widest hover:bg-indigo-700 transition-all disabled:opacity-30">
              <Check class="w-3 h-3 inline mr-1" /> Terminer la Mise en Dépôt
            </button>
          </div>
        </div>
      </div>
    </template>

    <DynamicDocPreview :isOpen="docPreview.isOpen" :templateId="docPreview.templateId" :documentData="docPreview.doc" @update:isOpen="docPreview.isOpen = $event" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { ArrowDownToLine, ArrowUpFromLine, ArrowRight, ClipboardList, Check, Undo2, RotateCcw } from 'lucide-vue-next'
import DynamicDocPreview from '@/components/logistics/DynamicDocPreview.vue'
import { useStockStore } from '@/composables/useStockStore'

const stockStore = useStockStore()

interface DocRef { type: string; label: string; checked: boolean }
interface Emplacement { allee: string; rang: number | ''; place: number | '' }

interface ReceptionItem {
  id: string; ref: string; nom: string
  qte_cde: number; reste: number; qte_reception: number
  documents: DocRef[]; qte_reçue: number
  statut: 'en_attente' | 'valide'
  date_reception: string; emplacement: Emplacement
}

interface ProjetStockage {
  id: string; nom: string; depot: string
  statut: 'pas_commence' | 'en_cours' | 'archive'
  date_creation: string; items: ReceptionItem[]
}

const depots = ['Dépôt A', 'Dépôt B', 'Dépôt C']
const allees = ['A', 'B', 'C', 'D', 'E']
const filtreStatut = ref('tous')
const erreurDepot = ref(false)

const docPreview = ref({ isOpen: false, doc: null as any, templateId: '' })
function voirDocument(doc: any) {
  docPreview.value.templateId = doc.type
  docPreview.value.doc = {
    id: `DOC-${Date.now()}`, type: doc.type,
    reference: `${doc.label}-${Date.now().toString().slice(-4)}`,
    date: new Date().toISOString().slice(0, 10), titre: `Document ${doc.label}`
  }
  docPreview.value.isOpen = true
}

function emptyEmplacement(): Emplacement { return { allee: '', rang: '', place: '' } }
function labelEmplacement(item: ReceptionItem): string {
  const m = item.emplacement
  return (m.allee && m.rang && m.place) ? `${m.allee} • Rg ${m.rang} • Pl ${m.place}` : '—'
}
function labelStatut(s: string): string {
  return s === 'pas_commence' ? 'Pas encore fait' : s === 'en_cours' ? 'En cours' : 'Archivé'
}
function badgeStatut(s: string): string {
  return s === 'pas_commence' ? 'bg-slate-200 text-slate-500 dark:bg-slate-700 dark:text-slate-300'
    : s === 'en_cours' ? 'bg-blue-500/10 text-blue-500' : 'bg-emerald-500/10 text-emerald-500'
}

const projets = ref<ProjetStockage[]>([
  { id: 'P1', nom: 'Projet Kimia', depot: 'Dépôt A', statut: 'pas_commence', date_creation: '2026-06-10', items: [] },
  { id: 'P2', nom: 'Projet Amani', depot: 'Dépôt B', statut: 'en_cours', date_creation: '2026-06-12', items: [] },
  { id: 'P3', nom: 'Projet UVIRA', depot: 'Dépôt A', statut: 'archive', date_creation: '2026-06-08', items: [] },
])

const projetActif = ref<ProjetStockage | null>(null)

function nouveauProjet() {
  const noms = ['Projet Kivu', 'Projet Ituri', 'Projet Kasai', 'Projet Congo']
  const nom = noms.find(n => !projets.value.some(p => p.nom === n)) || `Projet ${Date.now()}`
  const p: ProjetStockage = {
    id: `P-${Date.now()}`, nom, depot: depots[Math.floor(Math.random() * depots.length)],
    statut: 'pas_commence', date_creation: new Date().toISOString().slice(0, 10), items: []
  }
  projets.value.push(p)
}

function selectionner(proj: ProjetStockage) {
  if (proj.statut === 'pas_commence') proj.statut = 'en_cours'
  projetActif.value = proj
  chargerItems(proj)
}

function restaurerEnCours(proj: ProjetStockage) {
  proj.statut = 'en_cours'
}
function restaurerPasCommence(proj: ProjetStockage) {
  proj.statut = 'pas_commence'
}

const enAttente = ref<ReceptionItem[]>([])
const recus = ref<ReceptionItem[]>([])
const valides = ref<ReceptionItem[]>([])

function chargerItems(proj: ProjetStockage) {
  if (proj.items.length > 0) {
    valides.value = proj.items.filter(i => i.statut === 'valide')
    enAttente.value = []
    recus.value = []
    return
  }
  enAttente.value = stockStore.stockLevels.value.slice(0, 5).map((p, i) => ({
    id: `RCP-${i}-${Date.now()}`, ref: p.ref, nom: p.name,
    qte_cde: Math.round(p.qty * 1.5), reste: Math.round(p.qty * 0.8),
    qte_reception: Math.round(p.qty * 0.8),
    documents: [
      { type: 'bon_commande', label: 'BC', checked: true },
      { type: 'bon_livraison_fournisseur', label: 'BL', checked: i < 3 },
      { type: 'cmr', label: 'LV', checked: i < 2 },
      { type: 'interchange', label: 'Inter.', checked: i === 0 },
      { type: 'bon_transbordement', label: 'Transb.', checked: i === 1 },
    ],
    qte_reçue: 0, statut: 'en_attente' as const, date_reception: '',
    emplacement: emptyEmplacement()
  }))
  recus.value = []
  valides.value = []
}

function receptionner(idx: number) {
  const item = enAttente.value[idx]
  if (!item.qte_reception || item.qte_reception <= 0) return
  const qte = Math.min(item.qte_reception, item.reste)
  const recu: ReceptionItem = {
    ...item, qte_reçue: qte, qte_reception: null as any,
    statut: 'en_attente', date_reception: new Date().toISOString().slice(0, 10),
    emplacement: emptyEmplacement(),
    documents: [
      { type: 'bon_commande', label: 'BC', checked: true },
      { type: 'bon_reception', label: 'BR', checked: true },
      { type: 'fiche_stock', label: 'Fiche', checked: false },
    ]
  }
  recus.value.push(recu)
  item.reste -= qte
  if (item.reste <= 0) enAttente.value.splice(idx, 1)
}

function validerReception(idx: number) {
  const item = recus.value[idx]
  item.statut = 'valide'
  valides.value.push({ ...item, emplacement: emptyEmplacement() })
  stockStore.addStock(item.ref, item.qte_reçue, { location: 'Quai Réception' })
}

function terminerMiseDepot() {
  if (valides.value.length === 0 || !projetActif.value) return
  const incomplet = valides.value.some(v => !v.emplacement.allee || !v.emplacement.rang || !v.emplacement.place)
  if (incomplet) { erreurDepot.value = true; return }
  erreurDepot.value = false
  for (const v of valides.value) {
    stockStore.addStock(v.ref, v.qte_reçue, {
      location: `${projetActif.value.depot} — ${labelEmplacement(v)}`
    })
  }
  projetActif.value.statut = 'archive'
  projetActif.value.items = [...valides.value]
  valides.value = []
}

const projetsFiltres = computed(() => {
  if (filtreStatut.value === 'tous') return projets.value
  return projets.value.filter(p => p.statut === filtreStatut.value)
})
</script>
