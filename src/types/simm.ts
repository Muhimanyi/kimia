export type CotationType = 'selection' | 'pourcentage' | 'signe' | 'chiffre'

export interface CotationConfig {
  type: CotationType
  options?: string[]
  coteMaximum?: number
}

export interface Invariable {
  id: string
  nom: string
  entiteType: 'produit' | 'domaine' | 'entreprise' | 'questionnaire' | 'universReference'
  entiteId: string
  cotation: CotationConfig
  cote?: number
  coteText?: string
}

export interface InvariableBase {
  id: string
  type: 'demandeMarche' | 'previsionMarche' | 'marchePotentiel' | 'marcheDisponible' | 'marcheVise' | 'marcheTouche' | 'partMarche' | 'demandeEntreprise' | 'marcheMinimal'
  universId?: string
  universReferenceId?: string
  produitId?: string
  valeur: number
  annee: number
}

export interface QuestionData {
  id: string
  nom: string
  type: 'assertions' | 'texte'
  assertions: string[]
  entiteType?: 'univers' | 'domaine' | 'produit'
  entiteId?: string
  dateCreation: string
}

export interface Questionnaire {
  id: string
  nom: string
  questionIds: string[]
  repondeur: string
  statut: 'actif' | 'archive'
  dateCreation: string
}

export interface ReponseCollecte {
  id: string
  questionnaireId: string
  repondeur: string
  reponses: { questionId: string; valeur: string | string[] }[]
  dateCollecte: string
  archive: boolean
}

export interface Segment {
  id: string
  nom: string
  universId: string
  criteres: { nom: string; valeur: string }[]
}

export interface Positionnement {
  produitId: string
  criteres: { nom: string; echelle: number }[]
  differentiation: { nom: string; cote: number }[]
}

export interface Immobilier {
  id: string
  entrepriseId: string
  immatriculation: string
  libelle: string
  valeurAcquisition: number
  dateAcquisition: string
  universId?: string
}

export interface Disponibilite {
  id: string
  entrepriseId: string
  domaineId?: string
  produitId?: string
  quantite: number
}

export interface Prix {
  id: string
  entrepriseId: string
  domaineId?: string
  produitId?: string
  serviceId?: string
  pu: number
  unite: string
  prixForfaitaire?: number
  niveauxEmballage?: { niveau: string; prix: number }[]
}

export interface Communication {
  id: string
  entiteType: 'produit' | 'shop' | 'entreprise'
  entiteId: string
  contenu: string
  date: string
}

export interface CoutDirect {
  id: string
  produitId?: string
  serviceId?: string
  entrepriseId: string
  personneId?: string
  couts: { libelle: string; quantite: number; pu: number; pt: number }[]
}

export interface AnalyseMarche {
  pestel: {
    facteur: string
    description: string
    environnement: 'macro' | 'micro'
  }[]
  swot: {
    forces: string[]
    faiblesses: string[]
    opportunites: string[]
    menaces: string[]
  }
  matriceRisques: {
    axes: {
      xMin: string
      xMax: string
      yMin: string
      yMax: string
    }
    positions: {
      produit: string
      x: number
      y: number
    }[]
  }
}

export interface UniversConcurrentielData {
  id: string
  nom: string
  description: string
  criteresSegmentation: { nom: string }[]
  ucr: UniversReference[]
  invariables: Invariable[]
  entrepriseIds: string[]
  analyse?: AnalyseMarche
}

export interface UniversReference {
  id: string
  nom: string
  universId: string
  produitIds: string[]
  invariables: Invariable[]
  variables: { nom: string; valeur: string }[]
}

export interface TableauComparatif {
  id: string
  nom: string
  universId: string
  entiteType: 'produit' | 'domaine' | 'entreprise'
  entiteIds: string[]
  invariableIds: string[]
}

export interface SegmentationData {
  id: string
  nom: string
  steps: { id: string; title: string; items: { id: string; name: string; ratio: number }[] }[]
  selections: Record<number, string>
}

export interface DataDoublon {
  id: string
  reponseIds: string[]
  similaire: boolean
}

export interface EntrepriseData {
  id: string
  nom: string
  siege: string
  contacts: string[]
  domaineIds: string[]
}

export interface DomaineData {
  id: string
  nom: string
  code: string
  description: string
  entrepriseIds: string[]
  produitIds: string[]
}

export interface ProduitData {
  id: string
  nom: string
  type: string
  domaineId?: string
  entreprises: string[]
}
