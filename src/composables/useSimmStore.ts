import { ref, watch } from 'vue'
import type {
  Invariable, InvariableBase, Questionnaire, QuestionData, ReponseCollecte,
  Segment, Positionnement, Immobilier, Disponibilite, Prix,
  Communication, CoutDirect, UniversConcurrentielData, UniversReference, TableauComparatif,
  DataDoublon, EntrepriseData, DomaineData, ProduitData, SegmentationData
} from '@/types/simm'

const SIMM_KEY = 'kimia_simm_data'

interface SimmState {
  invariables: Invariable[]
  invariablesBase: InvariableBase[]
  questions: QuestionData[]
  questionnaires: Questionnaire[]
  reponses: ReponseCollecte[]
  segments: Segment[]
  positionnements: Positionnement[]
  immobilier: Immobilier[]
  disponibilites: Disponibilite[]
  prix: Prix[]
  communications: Communication[]
  coutsDirects: CoutDirect[]
  universConcurrentiel: UniversConcurrentielData[]
  universReferences: UniversReference[]
  segmentations: SegmentationData[]
  tableaux: TableauComparatif[]
  entreprises: EntrepriseData[]
  domaines: DomaineData[]
  produits: ProduitData[]
}

function defaultState(): SimmState {
  return {
    invariables: [],
    invariablesBase: [],
    questions: [],
    questionnaires: [],
    reponses: [],
    segments: [],
    positionnements: [],
    immobilier: [],
    disponibilites: [],
    prix: [],
    communications: [],
    coutsDirects: [],
    universConcurrentiel: [],
    universReferences: [],
    segmentations: [],
    tableaux: [],
    entreprises: [],
    domaines: [],
    produits: []
  }
}

function loadState(): SimmState {
  try {
    const raw = localStorage.getItem(SIMM_KEY)
    if (raw) return { ...defaultState(), ...JSON.parse(raw) }
  } catch {}
  return defaultState()
}

const state = ref<SimmState>(loadState())

watch(state, (s) => {
  localStorage.setItem(SIMM_KEY, JSON.stringify(s))
}, { deep: true })

let idCounter = Date.now()
function genId(): string { return `SIMM-${++idCounter}` }

export function useSimmStore() {
  // ========== INVARIABLES ==========
  const invariables = ref(state.value.invariables)

  function addInvariable(inv: Omit<Invariable, 'id'>) {
    const item: Invariable = { id: genId(), ...inv }
    state.value.invariables.push(item)
    invariables.value = state.value.invariables
    return item
  }

  function updateInvariable(id: string, data: Partial<Invariable>) {
    const idx = state.value.invariables.findIndex(i => i.id === id)
    if (idx !== -1) Object.assign(state.value.invariables[idx], data)
    invariables.value = state.value.invariables
  }

  function removeInvariable(id: string) {
    state.value.invariables = state.value.invariables.filter(i => i.id !== id)
    invariables.value = state.value.invariables
  }

  function getInvariablesByEntite(entiteType: string, entiteId: string) {
    return state.value.invariables.filter(i => i.entiteType === entiteType && i.entiteId === entiteId)
  }

  // ========== INVARIABLES BASE ==========
  const invariablesBase = ref(state.value.invariablesBase)

  function addInvariableBase(inv: Omit<InvariableBase, 'id'>) {
    const item: InvariableBase = { id: genId(), ...inv }
    state.value.invariablesBase.push(item)
    invariablesBase.value = state.value.invariablesBase
    return item
  }

  function updateInvariableBase(id: string, data: Partial<InvariableBase>) {
    const idx = state.value.invariablesBase.findIndex(i => i.id === id)
    if (idx !== -1) Object.assign(state.value.invariablesBase[idx], data)
    invariablesBase.value = state.value.invariablesBase
  }

  function removeInvariableBase(id: string) {
    state.value.invariablesBase = state.value.invariablesBase.filter(i => i.id !== id)
    invariablesBase.value = state.value.invariablesBase
  }

  function getInvariablesBaseByUnivers(universId: string) {
    return state.value.invariablesBase.filter(i => i.universId === universId)
  }

  // ========== QUESTIONS ==========
  const questions = ref(state.value.questions)

  function addQuestion(q: Omit<QuestionData, 'id' | 'dateCreation'>) {
    const item: QuestionData = { id: genId(), dateCreation: new Date().toISOString(), ...q }
    state.value.questions.push(item)
    questions.value = state.value.questions
    return item
  }

  function updateQuestion(id: string, data: Partial<QuestionData>) {
    const idx = state.value.questions.findIndex(i => i.id === id)
    if (idx !== -1) Object.assign(state.value.questions[idx], data)
    questions.value = state.value.questions
  }

  function removeQuestion(id: string) {
    state.value.questions = state.value.questions.filter(i => i.id !== id)
    questions.value = state.value.questions
  }

  function getQuestion(id: string) {
    return state.value.questions.find(q => q.id === id)
  }

  // ========== QUESTIONNAIRES ==========
  const questionnaires = ref(state.value.questionnaires)

  function addQuestionnaire(q: Omit<Questionnaire, 'id' | 'dateCreation'>) {
    const item: Questionnaire = { id: genId(), dateCreation: new Date().toISOString(), ...q }
    state.value.questionnaires.push(item)
    questionnaires.value = state.value.questionnaires
    return item
  }

  function updateQuestionnaire(id: string, data: Partial<Questionnaire>) {
    const idx = state.value.questionnaires.findIndex(i => i.id === id)
    if (idx !== -1) Object.assign(state.value.questionnaires[idx], data)
    questionnaires.value = state.value.questionnaires
  }

  function removeQuestionnaire(id: string) {
    state.value.questionnaires = state.value.questionnaires.filter(i => i.id !== id)
    questionnaires.value = state.value.questionnaires
  }

  function getQuestionnairesActifs() {
    return state.value.questionnaires.filter(q => q.statut === 'actif')
  }

  // ========== REPONSES / COLLECTE ==========
  const reponses = ref(state.value.reponses)

  function addReponse(r: Omit<ReponseCollecte, 'id' | 'dateCollecte'>) {
    const item: ReponseCollecte = { id: genId(), dateCollecte: new Date().toISOString(), ...r }
    state.value.reponses.push(item)
    reponses.value = state.value.reponses
    return item
  }

  function removeReponse(id: string) {
    state.value.reponses = state.value.reponses.filter(i => i.id !== id)
    reponses.value = state.value.reponses
  }

  function getReponsesByQuestionnaire(questionnaireId: string) {
    return state.value.reponses.filter(r => r.questionnaireId === questionnaireId)
  }

  function getReponsesArchived() {
    return state.value.reponses.filter(r => r.archive)
  }

  function archiverReponse(id: string) {
    const rep = state.value.reponses.find(r => r.id === id)
    if (rep) rep.archive = true
    reponses.value = state.value.reponses
  }

  // ========== SEGMENTS ==========
  const segments = ref(state.value.segments)

  function addSegment(s: Omit<Segment, 'id'>) {
    const item: Segment = { id: genId(), ...s }
    state.value.segments.push(item)
    segments.value = state.value.segments
    return item
  }

  function updateSegment(id: string, data: Partial<Segment>) {
    const idx = state.value.segments.findIndex(i => i.id === id)
    if (idx !== -1) Object.assign(state.value.segments[idx], data)
    segments.value = state.value.segments
  }

  function removeSegment(id: string) {
    state.value.segments = state.value.segments.filter(i => i.id !== id)
    segments.value = state.value.segments
  }

  function getSegmentsByUnivers(universId: string) {
    return state.value.segments.filter(s => s.universId === universId)
  }

  // ========== POSITIONNEMENTS ==========
  const positionnements = ref(state.value.positionnements)

  function setPositionnement(p: Positionnement) {
    const idx = state.value.positionnements.findIndex(i => i.produitId === p.produitId)
    if (idx !== -1) state.value.positionnements[idx] = p
    else state.value.positionnements.push(p)
    positionnements.value = state.value.positionnements
  }

  function getPositionnement(produitId: string) {
    return state.value.positionnements.find(p => p.produitId === produitId)
  }

  // ========== IMMOBILIER ==========
  const immobilier = ref(state.value.immobilier)

  function addImmobilier(immo: Omit<Immobilier, 'id'>) {
    const item: Immobilier = { id: genId(), ...immo }
    state.value.immobilier.push(item)
    immobilier.value = state.value.immobilier
    return item
  }

  function updateImmobilier(id: string, data: Partial<Immobilier>) {
    const idx = state.value.immobilier.findIndex(i => i.id === id)
    if (idx !== -1) Object.assign(state.value.immobilier[idx], data)
    immobilier.value = state.value.immobilier
  }

  function removeImmobilier(id: string) {
    state.value.immobilier = state.value.immobilier.filter(i => i.id !== id)
    immobilier.value = state.value.immobilier
  }

  function getImmobilierByEntreprise(entrepriseId: string) {
    return state.value.immobilier.filter(i => i.entrepriseId === entrepriseId)
  }

  // ========== DISPONIBILITES ==========
  const disponibilites = ref(state.value.disponibilites)

  function addDisponibilite(d: Omit<Disponibilite, 'id'>) {
    const item: Disponibilite = { id: genId(), ...d }
    state.value.disponibilites.push(item)
    disponibilites.value = state.value.disponibilites
    return item
  }

  function removeDisponibilite(id: string) {
    state.value.disponibilites = state.value.disponibilites.filter(i => i.id !== id)
    disponibilites.value = state.value.disponibilites
  }

  // ========== PRIX ==========
  const prix = ref(state.value.prix)

  function addPrix(p: Omit<Prix, 'id'>) {
    const item: Prix = { id: genId(), ...p }
    state.value.prix.push(item)
    prix.value = state.value.prix
    return item
  }

  function updatePrix(id: string, data: Partial<Prix>) {
    const idx = state.value.prix.findIndex(i => i.id === id)
    if (idx !== -1) Object.assign(state.value.prix[idx], data)
    prix.value = state.value.prix
  }

  function removePrix(id: string) {
    state.value.prix = state.value.prix.filter(i => i.id !== id)
    prix.value = state.value.prix
  }

  // ========== COMMUNICATIONS ==========
  const communications = ref(state.value.communications)

  function addCommunication(c: Omit<Communication, 'id'>) {
    const item: Communication = { id: genId(), ...c }
    state.value.communications.push(item)
    communications.value = state.value.communications
    return item
  }

  function removeCommunication(id: string) {
    state.value.communications = state.value.communications.filter(i => i.id !== id)
    communications.value = state.value.communications
  }

  // ========== COUTS DIRECTS ==========
  const coutsDirects = ref(state.value.coutsDirects)

  function addCoutDirect(c: Omit<CoutDirect, 'id'>) {
    const item: CoutDirect = { id: genId(), ...c }
    state.value.coutsDirects.push(item)
    coutsDirects.value = state.value.coutsDirects
    return item
  }

  function updateCoutDirect(id: string, data: Partial<CoutDirect>) {
    const idx = state.value.coutsDirects.findIndex(i => i.id === id)
    if (idx !== -1) Object.assign(state.value.coutsDirects[idx], data)
    coutsDirects.value = state.value.coutsDirects
  }

  function removeCoutDirect(id: string) {
    state.value.coutsDirects = state.value.coutsDirects.filter(i => i.id !== id)
    coutsDirects.value = state.value.coutsDirects
  }

  function getCoutsByProduit(produitId: string) {
    return state.value.coutsDirects.filter(c => c.produitId === produitId)
  }

  // ========== UNIVERS CONCURRENTIEL ==========
  const universConcurrentiel = ref(state.value.universConcurrentiel)

  function addUniversConcurrentiel(u: Omit<UniversConcurrentielData, 'id'>) {
    const item: UniversConcurrentielData = { id: genId(), ...u }
    state.value.universConcurrentiel.push(item)
    universConcurrentiel.value = state.value.universConcurrentiel
    return item
  }

  function updateUniversConcurrentiel(id: string, data: Partial<UniversConcurrentielData>) {
    const idx = state.value.universConcurrentiel.findIndex(i => i.id === id)
    if (idx !== -1) Object.assign(state.value.universConcurrentiel[idx], data)
    universConcurrentiel.value = state.value.universConcurrentiel
  }

  function removeUniversConcurrentiel(id: string) {
    state.value.universConcurrentiel = state.value.universConcurrentiel.filter(i => i.id !== id)
    universConcurrentiel.value = state.value.universConcurrentiel
  }

  function getUniversConcurrentiel(id: string) {
    return state.value.universConcurrentiel.find(i => i.id === id)
  }

  // ========== UNIVERS REFERENCES ==========
  const universReferences = ref(state.value.universReferences)

  function addUniversReference(ur: Omit<UniversReference, 'id'>) {
    const item: UniversReference = { id: genId(), ...ur }
    state.value.universReferences.push(item)
    universReferences.value = state.value.universReferences
    return item
  }

  function updateUniversReference(id: string, data: Partial<UniversReference>) {
    const idx = state.value.universReferences.findIndex(i => i.id === id)
    if (idx !== -1) Object.assign(state.value.universReferences[idx], data)
    universReferences.value = state.value.universReferences
  }

  function removeUniversReference(id: string) {
    state.value.universReferences = state.value.universReferences.filter(i => i.id !== id)
    universReferences.value = state.value.universReferences
  }

  function getReferencesByUnivers(universId: string) {
    return state.value.universReferences.filter(ur => ur.universId === universId)
  }

  // ========== SEGMENTATIONS ==========
  const segmentations = ref(state.value.segmentations)

  function addSegmentation(s: Omit<SegmentationData, 'id'>) {
    const item: SegmentationData = { id: genId(), ...s }
    state.value.segmentations.push(item)
    segmentations.value = state.value.segmentations
    return item
  }

  function updateSegmentation(id: string, data: Partial<SegmentationData>) {
    const idx = state.value.segmentations.findIndex(i => i.id === id)
    if (idx !== -1) Object.assign(state.value.segmentations[idx], data)
    segmentations.value = state.value.segmentations
  }

  function removeSegmentation(id: string) {
    state.value.segmentations = state.value.segmentations.filter(i => i.id !== id)
    segmentations.value = state.value.segmentations
  }

  function getSegmentation(id: string) {
    return state.value.segmentations.find(i => i.id === id)
  }

  // ========== TABLEAUX ==========
  const tableaux = ref(state.value.tableaux)

  function addTableau(t: Omit<TableauComparatif, 'id'>) {
    const item: TableauComparatif = { id: genId(), ...t }
    state.value.tableaux.push(item)
    tableaux.value = state.value.tableaux
    return item
  }

  function removeTableau(id: string) {
    state.value.tableaux = state.value.tableaux.filter(i => i.id !== id)
    tableaux.value = state.value.tableaux
  }

  function getTableauxByUnivers(universId: string) {
    return state.value.tableaux.filter(t => t.universId === universId)
  }

  // ========== ENTREPRISES ==========
  const entreprises = ref(state.value.entreprises)

  function addEntreprise(e: Omit<EntrepriseData, 'id'>) {
    const item: EntrepriseData = { id: genId(), ...e, domaineIds: e.domaineIds || [] }
    state.value.entreprises.push(item)
    entreprises.value = state.value.entreprises
    return item
  }

  function updateEntreprise(id: string, data: Partial<EntrepriseData>) {
    const idx = state.value.entreprises.findIndex(i => i.id === id)
    if (idx !== -1) Object.assign(state.value.entreprises[idx], data)
    entreprises.value = state.value.entreprises
  }

  function removeEntreprise(id: string) {
    state.value.entreprises = state.value.entreprises.filter(i => i.id !== id)
    entreprises.value = state.value.entreprises
  }

  function getEntreprise(id: string) {
    return state.value.entreprises.find(e => e.id === id)
  }

  // ========== DOMAINES ==========
  const domaines = ref(state.value.domaines)

  function addDomaine(d: Omit<DomaineData, 'id'>) {
    const item: DomaineData = { id: genId(), ...d, entrepriseIds: d.entrepriseIds || [], produitIds: d.produitIds || [] }
    state.value.domaines.push(item)
    domaines.value = state.value.domaines
    return item
  }

  function updateDomaine(id: string, data: Partial<DomaineData>) {
    const idx = state.value.domaines.findIndex(i => i.id === id)
    if (idx !== -1) Object.assign(state.value.domaines[idx], data)
    domaines.value = state.value.domaines
  }

  function removeDomaine(id: string) {
    state.value.domaines = state.value.domaines.filter(i => i.id !== id)
    domaines.value = state.value.domaines
  }

  function getDomaine(id: string) {
    return state.value.domaines.find(d => d.id === id)
  }

  function getDomainesByEntreprise(entrepriseId: string) {
    return state.value.domaines.filter(d => d.entrepriseIds.includes(entrepriseId))
  }

  function lierDomaineEntreprise(domaineId: string, entrepriseId: string) {
    const domaine = state.value.domaines.find(d => d.id === domaineId)
    if (domaine && !domaine.entrepriseIds.includes(entrepriseId)) {
      domaine.entrepriseIds.push(entrepriseId)
      domaines.value = state.value.domaines
    }
    const entreprise = state.value.entreprises.find(e => e.id === entrepriseId)
    if (entreprise && !entreprise.domaineIds.includes(domaineId)) {
      entreprise.domaineIds.push(domaineId)
      entreprises.value = state.value.entreprises
    }
  }

  function detacherDomaineEntreprise(domaineId: string, entrepriseId: string) {
    const domaine = state.value.domaines.find(d => d.id === domaineId)
    if (domaine) {
      domaine.entrepriseIds = domaine.entrepriseIds.filter(id => id !== entrepriseId)
      domaines.value = state.value.domaines
    }
    const entreprise = state.value.entreprises.find(e => e.id === entrepriseId)
    if (entreprise) {
      entreprise.domaineIds = entreprise.domaineIds.filter(id => id !== domaineId)
      entreprises.value = state.value.entreprises
    }
  }

  // ========== PRODUITS ==========
  const produits = ref(state.value.produits)

  function addProduit(p: Omit<ProduitData, 'id'>) {
    const item: ProduitData = { id: genId(), ...p, entreprises: p.entreprises || [] }
    state.value.produits.push(item)
    produits.value = state.value.produits
    if (item.domaineId) {
      const domaine = state.value.domaines.find(d => d.id === item.domaineId)
      if (domaine && !domaine.produitIds.includes(item.id)) {
        domaine.produitIds.push(item.id)
        domaines.value = state.value.domaines
      }
    }
    return item
  }

  function updateProduit(id: string, data: Partial<ProduitData>) {
    const idx = state.value.produits.findIndex(i => i.id === id)
    if (idx !== -1) Object.assign(state.value.produits[idx], data)
    produits.value = state.value.produits
  }

  function removeProduit(id: string) {
    const p = state.value.produits.find(i => i.id === id)
    if (p && p.domaineId) {
      const domaine = state.value.domaines.find(d => d.id === p.domaineId)
      if (domaine) {
        domaine.produitIds = domaine.produitIds.filter(pid => pid !== id)
        domaines.value = state.value.domaines
      }
    }
    state.value.produits = state.value.produits.filter(i => i.id !== id)
    produits.value = state.value.produits
  }

  function getProduit(id: string) {
    return state.value.produits.find(p => p.id === id)
  }

  function getProduitsByDomaine(domaineId: string) {
    return state.value.produits.filter(p => p.domaineId === domaineId)
  }

  function lierProduitDomaine(produitId: string, domaineId: string) {
    const produit = state.value.produits.find(p => p.id === produitId)
    if (produit) {
      produit.domaineId = domaineId
      produits.value = state.value.produits
    }
    const domaine = state.value.domaines.find(d => d.id === domaineId)
    if (domaine && !domaine.produitIds.includes(produitId)) {
      domaine.produitIds.push(produitId)
      domaines.value = state.value.domaines
    }
  }

  // ========== DATA ARRANGEMENT ==========
  function findDoublons(): DataDoublon[] {
    const grouped: Record<string, string[]> = {}
    state.value.reponses.forEach(r => {
      const key = r.repondeur
      if (!grouped[key]) grouped[key] = []
      grouped[key].push(r.id)
    })
    return Object.entries(grouped)
      .filter(([_, ids]) => ids.length > 1)
      .map(([_, ids]) => ({ id: genId(), reponseIds: ids, similaire: true }))
  }

  function fusionnerReponses(mainId: string, idsToMerge: string[]) {
    const main = state.value.reponses.find(r => r.id === mainId)
    if (!main) return
    idsToMerge.forEach(id => {
      if (id === mainId) return
      const other = state.value.reponses.find(r => r.id === id)
      if (!other) return
      other.reponses.forEach(rep => {
        const existing = main.reponses.find(r => r.questionId === rep.questionId)
        if (existing) {
          if (Array.isArray(rep.valeur) && Array.isArray(existing.valeur)) {
            rep.valeur.forEach(a => { if (!existing.valeur.includes(a)) (existing.valeur as string[]).push(a) })
          } else if (!Array.isArray(rep.valeur) && !Array.isArray(existing.valeur)) {
            if (rep.valeur) existing.valeur = rep.valeur
          }
        } else {
          main.reponses.push({ ...rep })
        }
      })
    })
    state.value.reponses = state.value.reponses.filter(r => r.id === mainId || !idsToMerge.includes(r.id))
    reponses.value = state.value.reponses
  }

  function exportData(format: 'json' | 'csv' = 'json') {
    if (format === 'json') return JSON.stringify(state.value, null, 2)
    return ''
  }

  return {
    invariables, addInvariable, updateInvariable, removeInvariable, getInvariablesByEntite,
    invariablesBase, addInvariableBase, updateInvariableBase, removeInvariableBase, getInvariablesBaseByUnivers,
    questions, addQuestion, updateQuestion, removeQuestion, getQuestion,
    questionnaires, addQuestionnaire, updateQuestionnaire, removeQuestionnaire, getQuestionnairesActifs,
    reponses, addReponse, removeReponse, getReponsesByQuestionnaire, getReponsesArchived, archiverReponse,
    segments, addSegment, updateSegment, removeSegment, getSegmentsByUnivers,
    positionnements, setPositionnement, getPositionnement,
    immobilier, addImmobilier, updateImmobilier, removeImmobilier, getImmobilierByEntreprise,
    disponibilites, addDisponibilite, removeDisponibilite,
    prix, addPrix, updatePrix, removePrix,
    communications, addCommunication, removeCommunication,
    coutsDirects, addCoutDirect, updateCoutDirect, removeCoutDirect, getCoutsByProduit,
    universConcurrentiel, addUniversConcurrentiel, updateUniversConcurrentiel, removeUniversConcurrentiel, getUniversConcurrentiel,
    universReferences, addUniversReference, updateUniversReference, removeUniversReference, getReferencesByUnivers,
    segmentations, addSegmentation, updateSegmentation, removeSegmentation, getSegmentation,
    tableaux, addTableau, removeTableau, getTableauxByUnivers,
    entreprises, addEntreprise, updateEntreprise, removeEntreprise, getEntreprise,
    domaines, addDomaine, updateDomaine, removeDomaine, getDomaine, getDomainesByEntreprise,
    lierDomaineEntreprise, detacherDomaineEntreprise,
    produits, addProduit, updateProduit, removeProduit, getProduit, getProduitsByDomaine,
    lierProduitDomaine,
    findDoublons, fusionnerReponses, exportData
  }
}
