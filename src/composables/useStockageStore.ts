import { ref } from 'vue'

export type StockCategory = 'matiere_premiere' | 'marchandises' | 'produit_fini' | 'produit_en_cours' | 'fourniture_consommable' | 'immobilier'

export const stockCategoryLabels: Record<StockCategory, string> = {
  matiere_premiere: 'Matière Première',
  marchandises: 'Marchandises',
  produit_fini: 'Produit Fini',
  produit_en_cours: 'Produit en Cours',
  fourniture_consommable: 'Fourniture & Consommable',
  immobilier: 'Immobilier'
}

export const stockCategoryColors: Record<StockCategory, string> = {
  matiere_premiere: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
  marchandises: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
  produit_fini: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  produit_en_cours: 'bg-violet-500/10 text-violet-500 border-violet-500/20',
  fourniture_consommable: 'bg-slate-500/10 text-slate-500 border-slate-500/20',
  immobilier: 'bg-rose-500/10 text-rose-500 border-rose-500/20'
}

export interface ConditionStockage {
  temperature_min?: number
  temperature_max?: number
  humidite_max?: number
  ventilation: boolean
  danger: string[]
}

export interface PlanStockageGeneral {
  id: string
  nom: string
  produit_ref: string
  conditions: ConditionStockage
  conditions_par_article?: Record<string, ConditionStockage>
  articles_lies: string[]
  quantites_provision?: Record<string, number>
  capacite_estimee: number
  besoin_genere: number
  projet?: string
}

export interface ZoneGeographique {
  id: string
  nom: string
  capacite_volume: number
  capacite_poids: number
  volume_utilise: number
  poids_utilise: number
}

export interface PlanStockage {
  id: string
  nom: string
  zone_id: string
  produits: string[]
  capacite_volume: number
  capacite_poids: number
  volume_total: number
  poids_total: number
  itineraire_id?: string
  besoin_genere: number
}

export interface PointGeographique {
  id: string
  nom: string
  type: 'reception' | 'transfert' | 'livraison'
  quantite: number
  lat?: number
  lng?: number
  charges?: Record<string, string>
  _charges?: { key: string; value: string }[]
}

export interface SegmentItineraire {
  from_id: string
  to_id: string
  distance_km: number
  coefficient_route: number
  commentaire: string
  coefficients?: Record<string, string>
  _coeffs?: { key: string; value: string }[]
}

export interface Itineraire {
  id: string
  nom: string
  points: PointGeographique[]
  segments: SegmentItineraire[]
  plan_id?: string
}

export interface BesoinStockage {
  id: string
  plan_id: string
  point_id?: string
  type: 'approvisionnement' | 'livraison'
  produit_ref: string
  quantite: number
  projet: string
  statut: 'ouvert' | 'en_cours' | 'satisfait'
}

export interface DocumentStockage {
  id: string
  type: 'bon_livraison_fournisseur' | 'bon_livraison_client' | 'bon_transfert' | 'bon_reception' | 'interchange'
  reference: string
  mouvement_id: string
  date: string
  fichier?: string
  tiers?: string
}

export interface MouvementStockage {
  id: string
  type: 'reception' | 'livraison' | 'transfert'
  date: string
  produits: { ref: string; qte: number; categorie: StockCategory }[]
  bl_fournisseur?: string
  bl_client?: string
  bt_ref?: string
  interchange?: string
  reception_tiers?: string
  from_immobilier: string
  to_immobilier: string
  statut: 'brouillon' | 'valide' | 'archive'
}

export type ImmoStatut = 'disponible' | 'loue' | 'alloue' | 'indisponible'

export interface ImmobilierEtendu {
  code: string
  name: string
  type: string
  article_count: number
  statut: ImmoStatut
  location?: string
  capacite_volume?: number
  capacite_poids?: number
  facture_liee?: string
  loue_jusque?: string
  alloue_a?: string
}

export interface Agent {
  id: string
  nom: string
  prenom: string
  poste: string
  telephone: string
  email: string
  zone_affectee: string
}

const plansGeneraux = ref<PlanStockageGeneral[]>([
  {
    id: 'PG-AM-001', nom: 'Produits Frais & Surgelés', produit_ref: 'P-FIN-Z',
    conditions: { temperature_min: -5, temperature_max: 8, humidite_max: 60, ventilation: true, danger: ['Périssable', 'Allergène'] },
    conditions_par_article: { 'COMP-102': { temperature_min: 2, temperature_max: 10, humidite_max: 55, ventilation: true, danger: ['Fragile'] } },
    articles_lies: ['P-FIN-Z', 'P-FIN-X', 'COMP-102'],
    quantites_provision: { 'P-FIN-Z': 200, 'P-FIN-X': 100, 'COMP-102': 500 },
    capacite_estimee: 1350, besoin_genere: 2000, projet: 'Distribution Alimentaire'
  },
  {
    id: 'PG-AM-002', nom: 'Matières Plastiques', produit_ref: 'PLAS-G',
    conditions: { temperature_min: 10, temperature_max: 35, humidite_max: 30, ventilation: true, danger: ['Inflammable'] },
    articles_lies: ['PLAS-G', 'PLAS-F', 'FOUR-001'],
    quantites_provision: { 'PLAS-G': 80, 'PLAS-F': 300, 'FOUR-001': 200 },
    capacite_estimee: 550, besoin_genere: 800, projet: 'Stock Industrie'
  },
  {
    id: 'PG-AM-003', nom: 'Assemblage & Transit', produit_ref: 'ENC-001',
    conditions: { temperature_min: 15, temperature_max: 30, humidite_max: 50, ventilation: false, danger: [] },
    articles_lies: ['ENC-001', 'ENC-002', 'IMMO-001'],
    quantites_provision: { 'ENC-001': 50, 'ENC-002': 20, 'IMMO-001': 5 },
    capacite_estimee: 40, besoin_genere: 100, projet: 'Logistique Projet'
  },
  {
    id: 'PG-AM-004', nom: 'Fournitures Générales', produit_ref: 'FOUR-001',
    conditions: { temperature_min: null, temperature_max: null, humidite_max: 70, ventilation: false, danger: [] },
    articles_lies: ['FOUR-001', 'FOUR-002'],
    quantites_provision: { 'FOUR-001': 500, 'FOUR-002': 1000 },
    capacite_estimee: 500, besoin_genere: 750, projet: 'Bureau & Admin'
  },
])
const zonesGeographiques = ref<ZoneGeographique[]>([
  { id: 'Z-GOMA', nom: 'Goma (Nord-Kivu)', capacite_volume: 5000, capacite_poids: 25000, volume_utilise: 3200, poids_utilise: 15000 },
  { id: 'Z-BUKAVU', nom: 'Bukavu (Sud-Kivu)', capacite_volume: 3500, capacite_poids: 18000, volume_utilise: 1800, poids_utilise: 9000 },
  { id: 'Z-KINSHASA', nom: 'Kinshasa', capacite_volume: 12000, capacite_poids: 60000, volume_utilise: 7000, poids_utilise: 35000 },
  { id: 'Z-MATADI', nom: 'Matadi (Port)', capacite_volume: 8000, capacite_poids: 40000, volume_utilise: 2000, poids_utilise: 10000 },
])
const plansStockage = ref<PlanStockage[]>([])
const itineraires = ref<Itineraire[]>([
  {
    id: 'IT-001',
    nom: 'Route Goma → Bukavu',
    points: [
      { id: 'PT-GOMA', nom: 'Dépôt Goma', type: 'reception', quantite: 500, lat: -1.679, lng: 29.224,
        charges: { 'Manutention': '250 €', 'Contrôle qualité': '100 €' } },
      { id: 'PT-KAVUMU', nom: 'Kavumu (Transfert)', type: 'transfert', quantite: 500, lat: -2.033, lng: 29.033,
        charges: { 'Transbordement': '180 €' } },
      { id: 'PT-KALEHE', nom: 'Kalehe (Relais)', type: 'transfert', quantite: 300, lat: -2.100, lng: 28.900,
        charges: { 'Péage': '50 €', 'Stationnement': '30 €' } },
      { id: 'PT-BUKAVU', nom: 'Entrepôt Bukavu', type: 'livraison', quantite: 500, lat: -2.500, lng: 28.867,
        charges: { 'Déchargement': '300 €', 'Stockage 24h': '150 €' } },
    ],
    segments: [
      { from_id: 'PT-GOMA', to_id: 'PT-KAVUMU', distance_km: 45, coefficient_route: 0.7, commentaire: 'Route nationale, état moyen',
        coefficients: { 'Qualité route': '3/5', 'Sécurité': '2/5', 'Temps moyen': '1h30' } },
      { from_id: 'PT-KAVUMU', to_id: 'PT-KALEHE', distance_km: 85, coefficient_route: 0.5, commentaire: 'Tronçon montagneux',
        coefficients: { 'Qualité route': '2/5', 'Sécurité': '3/5', 'Risque éboulement': 'Élevé', 'Temps moyen': '3h' } },
      { from_id: 'PT-KALEHE', to_id: 'PT-BUKAVU', distance_km: 35, coefficient_route: 0.8, commentaire: 'Belle route côtière',
        coefficients: { 'Qualité route': '4/5', 'Sécurité': '4/5', 'Temps moyen': '45min' } },
    ]
  },
  {
    id: 'IT-002',
    nom: 'Goma → Kisangani (Fleuve)',
    points: [
      { id: 'PT-GOMA2', nom: 'Port Goma', type: 'reception', quantite: 2000, lat: -1.680, lng: 29.226 },
      { id: 'PT-KALEMIE', nom: 'Kalemie Halte', type: 'transfert', quantite: 1500, lat: -5.947, lng: 29.194 },
      { id: 'PT-KISANGANI', nom: 'Port Kisangani', type: 'livraison', quantite: 2000, lat: 0.517, lng: 25.200 },
    ],
    segments: [
      { from_id: 'PT-GOMA2', to_id: 'PT-KALEMIE', distance_km: 520, coefficient_route: 0.4, commentaire: 'Navigation lac Tanganyika',
        coefficients: { 'Qualité voie': '3/5', 'Sécurité': '3/5', 'Courant': 'Modéré', 'Durée': '2 jours' } },
      { from_id: 'PT-KALEMIE', to_id: 'PT-KISANGANI', distance_km: 680, coefficient_route: 0.3, commentaire: 'Remontée fleuve Congo',
        coefficients: { 'Qualité voie': '2/5', 'Sécurité': '2/5', 'Courant': 'Fort', 'Durée': '3 jours' } },
    ]
  },
])
const besoinsStockage = ref<BesoinStockage[]>([])
const documentsStockage = ref<DocumentStockage[]>([])
const mouvementsStockage = ref<MouvementStockage[]>([])
const agents = ref<Agent[]>([
  { id: 'AG-001', nom: 'Mukwege', prenom: 'Denis', poste: 'Chef d\'Entrepôt', telephone: '+243 812 345 678', email: 'denis.mukwege@amani.cd', zone_affectee: 'Goma' },
  { id: 'AG-002', nom: 'Kabila', prenom: 'Aisha', poste: 'Magasinier', telephone: '+243 812 345 679', email: 'aisha.kabila@amani.cd', zone_affectee: 'Bukavu' },
])

const immobiliersEtendus = ref<ImmobilierEtendu[]>([
  { code: 'DEP-PRIN', name: 'Dépôt Central Principal', type: 'Principal', article_count: 520, statut: 'disponible', capacite_volume: 10000, capacite_poids: 50000 },
  { code: 'STOCK-PROD', name: 'Stock Ligne d\'Assemblage A', type: 'Production', article_count: 15, statut: 'alloue', alloue_a: 'Fournisseur ACIER SARL' },
  { code: 'MAG-VENTE', name: 'Magasin de Vente Détaillée', type: 'Magasin', article_count: 85, statut: 'loue', loue_jusque: '2026-12-31', facture_liee: 'FAC-LOC-2026-045' },
  { code: 'TRANSIT', name: 'Zone de Quarantaine / Transit', type: 'Transit', article_count: 5, statut: 'disponible' },
])

export const useStockageStore = () => {
  const addPlanGeneral = (p: PlanStockageGeneral) => { plansGeneraux.value.push(p) }
  const updatePlanGeneral = (id: string, d: Partial<PlanStockageGeneral>) => {
    const i = plansGeneraux.value.findIndex(p => p.id === id)
    if (i >= 0) Object.assign(plansGeneraux.value[i], d)
  }

  const addPlanStockage = (p: PlanStockage) => { plansStockage.value.push(p) }
  const updatePlanStockage = (id: string, d: Partial<PlanStockage>) => {
    const i = plansStockage.value.findIndex(p => p.id === id)
    if (i >= 0) Object.assign(plansStockage.value[i], d)
  }

  const addItineraire = (it: Itineraire) => { itineraires.value.push(it) }
  const updateItineraire = (id: string, d: Partial<Itineraire>) => {
    const i = itineraires.value.findIndex(it => it.id === id)
    if (i >= 0) Object.assign(itineraires.value[i], d)
  }

  const addBesoin = (b: BesoinStockage) => { besoinsStockage.value.push(b) }
  const updateBesoin = (id: string, d: Partial<BesoinStockage>) => {
    const i = besoinsStockage.value.findIndex(b => b.id === id)
    if (i >= 0) Object.assign(besoinsStockage.value[i], d)
  }

  const addDocument = (d: DocumentStockage) => { documentsStockage.value.push(d) }
  const addMouvement = (m: MouvementStockage) => { mouvementsStockage.value.push(m) }

  const addAgent = (a: Agent) => { agents.value.push(a) }
  const updateAgent = (id: string, d: Partial<Agent>) => {
    const i = agents.value.findIndex(a => a.id === id)
    if (i >= 0) Object.assign(agents.value[i], d)
  }
  const removeAgent = (id: string) => { agents.value = agents.value.filter(a => a.id !== id) }

  const updateImmoStatut = (code: string, statut: ImmoStatut, extra?: Partial<ImmobilierEtendu>) => {
    const i = immobiliersEtendus.value.findIndex(im => im.code === code)
    if (i >= 0) { immobiliersEtendus.value[i].statut = statut; if (extra) Object.assign(immobiliersEtendus.value[i], extra) }
  }

  return {
    plansGeneraux, addPlanGeneral, updatePlanGeneral,
    zonesGeographiques,
    plansStockage, addPlanStockage, updatePlanStockage,
    itineraires, addItineraire, updateItineraire,
    besoinsStockage, addBesoin, updateBesoin,
    documentsStockage, addDocument,
    mouvementsStockage, addMouvement,
    agents, addAgent, updateAgent, removeAgent,
    immobiliersEtendus, updateImmoStatut,
  }
}
