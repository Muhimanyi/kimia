import { ref, computed } from 'vue'

export interface DocumentField {
  name: string;
  label: string;
  type: 'text' | 'date' | 'number' | 'select' | 'table' | 'textarea';
  required?: boolean;
  options?: { label: string; value: string }[]; // pour 'select'
  columns?: Omit<DocumentField, 'columns'>[]; // pour 'table'
}

export interface DocumentTemplate {
  id: string;
  name: string;
  category: 'entree' | 'sortie' | 'travail'; // On peut ajouter 'douane' si besoin plus tard
  fields: DocumentField[];
}

// Table standard des articles, très utilisée dans les documents logistiques
const standardItemsTable: DocumentField = {
  name: 'articles',
  label: 'Liste des Articles',
  type: 'table',
  required: true,
  columns: [
    { name: 'reference', label: 'Référence', type: 'text', required: true },
    { name: 'description', label: 'Description', type: 'text', required: true },
    { name: 'quantite', label: 'Quantité', type: 'number', required: true },
    { name: 'unite', label: 'Unité (ex: Kg, Pcs)', type: 'text' },
    { name: 'poids_brut', label: 'Poids Brut', type: 'number' },
  ]
};

// Modèles prédéfinis
const defaultTemplates: DocumentTemplate[] = [
  // ================= CATÉGORIE : ENTRÉE =================
  {
    id: 'bon_commande',
    name: 'Bon de Commande',
    category: 'entree',
    fields: [
      { name: 'fournisseur', label: 'Fournisseur', type: 'text', required: true },
      { name: 'fournisseur_adresse', label: 'Adresse du Fournisseur', type: 'textarea' },
      { name: 'fournisseur_telephone', label: 'Téléphone Fournisseur', type: 'text' },
      { name: 'fournisseur_email', label: 'Email Fournisseur', type: 'text' },
      { name: 'date_commande', label: 'Date de commande', type: 'date', required: true },
      { name: 'date_livraison_prev', label: 'Date livraison souhaitée', type: 'date' },
      { name: 'conditions_paiement', label: 'Conditions de paiement', type: 'text' },
      standardItemsTable,
      { name: 'montant_total', label: 'Montant Total', type: 'number' },
    ]
  },
  {
    id: 'bon_reception',
    name: 'Bon de Réception (BR)',
    category: 'entree',
    fields: [
      { name: 'fournisseur', label: 'Fournisseur / Transporteur', type: 'text', required: true },
      { name: 'fournisseur_adresse', label: 'Adresse du Fournisseur', type: 'textarea' },
      { name: 'fournisseur_telephone', label: 'Téléphone Fournisseur', type: 'text' },
      { name: 'fournisseur_email', label: 'Email Fournisseur', type: 'text' },
      { name: 'date_reception', label: 'Date de réception', type: 'date', required: true },
      { name: 'ref_commande', label: 'Référence BC liée', type: 'text' },
      { name: 'num_plaque', label: 'Immatriculation Camion', type: 'text' },
      { name: 'etat_qualite', label: 'État Général (Réserves)', type: 'textarea' },
      standardItemsTable
    ]
  },
  {
    id: 'bon_dechargement',
    name: 'Bon de Déchargement',
    category: 'entree',
    fields: [
      { name: 'transporteur', label: 'Nom du transporteur', type: 'text', required: true },
      { name: 'heure_arrivee', label: 'Heure d\'arrivée (HH:MM)', type: 'text' },
      { name: 'heure_depart', label: 'Heure de départ (HH:MM)', type: 'text' },
      { name: 'observations', label: 'Observations', type: 'textarea' },
    ]
  },

  // ================= CATÉGORIE : SORTIE =================
  {
    id: 'bon_livraison',
    name: 'Bon de Livraison (BL)',
    category: 'sortie',
    fields: [
      { name: 'client', label: 'Client', type: 'text', required: true },
      { name: 'client_adresse', label: 'Adresse du Client', type: 'textarea' },
      { name: 'client_telephone', label: 'Téléphone Client', type: 'text' },
      { name: 'client_email', label: 'Email Client', type: 'text' },
      { name: 'adresse_livraison', label: 'Adresse de livraison', type: 'textarea', required: true },
      { name: 'date_livraison', label: 'Date', type: 'date', required: true },
      standardItemsTable,
      { name: 'signature_client', label: 'Nom du signataire (Client)', type: 'text' },
    ]
  },
  {
    id: 'cmr',
    name: 'Lettre de Voiture (CMR)',
    category: 'sortie',
    fields: [
      { name: 'expediteur', label: 'Expéditeur', type: 'text', required: true },
      { name: 'expediteur_adresse', label: 'Adresse Expéditeur', type: 'textarea' },
      { name: 'expediteur_contact', label: 'Contact Expéditeur', type: 'text' },
      { name: 'destinataire', label: 'Destinataire', type: 'text', required: true },
      { name: 'destinataire_adresse', label: 'Adresse Destinataire', type: 'textarea' },
      { name: 'destinataire_contact', label: 'Contact Destinataire', type: 'text' },
      { name: 'transporteur', label: 'Nom du Transporteur', type: 'text', required: true },
      { name: 'transporteur_contact', label: 'Contact Transporteur', type: 'text' },
      { name: 'immatriculation', label: 'Immatriculation', type: 'text', required: true },
      { name: 'lieu_prise', label: 'Lieu de prise en charge', type: 'text' },
      {
        name: 'incoterm', label: 'Incoterm', type: 'select', options: [
          { label: 'EXW', value: 'EXW' }, { label: 'FCA', value: 'FCA' }, { label: 'CPT', value: 'CPT' },
          { label: 'CIP', value: 'CIP' }, { label: 'DAP', value: 'DAP' }, { label: 'DDP', value: 'DDP' },
          { label: 'FOB', value: 'FOB' }, { label: 'CIF', value: 'CIF' }
        ]
      },
      { name: 'marchandises', label: 'Détail Marchandises', type: 'textarea' },
      { name: 'frais_port', label: 'Frais de port', type: 'number' }
    ]
  },
  {
    id: 'packing_list',
    name: 'Liste de Colisage (Packing List)',
    category: 'sortie',
    fields: [
      { name: 'destinataire', label: 'Destinataire', type: 'text', required: true },
      { name: 'destinataire_adresse', label: 'Adresse Destinataire', type: 'textarea' },
      { name: 'destinataire_contact', label: 'Contact', type: 'text' },
      { name: 'numero_ref', label: 'Numéro de Facture/BL', type: 'text' },
      {
        name: 'colis',
        label: 'Détail des Colis',
        type: 'table',
        columns: [
          { name: 'num_colis', label: 'N° Colis', type: 'number', required: true },
          { name: 'contenu', label: 'Contenu (Description)', type: 'text' },
          { name: 'dimensions', label: 'Dimensions (LxHxP)', type: 'text' },
          { name: 'poids_net', label: 'Poids Net (kg)', type: 'number' },
          { name: 'poids_brut', label: 'Poids Brut (kg)', type: 'number' },
        ]
      },
      { name: 'total_poids', label: 'Poids Total', type: 'number' }
    ]
  },
  {
    id: 'bordereau_expedition',
    name: 'Bordereau d\'Expédition',
    category: 'sortie',
    fields: [
      { name: 'num_voyage', label: 'N° Voyage / Rotation', type: 'text' },
      { name: 'date_exp', label: 'Date d\'expédition', type: 'date' },
      { name: 'transporteur', label: 'Transporteur', type: 'text', required: true },
      { name: 'transporteur_contact', label: 'Contact Transporteur', type: 'text' },
      standardItemsTable
    ]
  },
  {
    id: 'bill_of_lading',
    name: 'Connaissement (Bill of Lading - B/L)',
    category: 'sortie',
    fields: [
      { name: 'shipper', label: 'Shipper (Expéditeur)', type: 'text', required: true },
      { name: 'shipper_adresse', label: 'Adresse Shipper', type: 'textarea' },
      { name: 'consignee', label: 'Consignee (Destinataire)', type: 'text', required: true },
      { name: 'consignee_adresse', label: 'Adresse Consignee', type: 'textarea' },
      { name: 'notify_party', label: 'Notify Party', type: 'text' },
      { name: 'vessel', label: 'Navire / Vol', type: 'text', required: true },
      { name: 'port_loading', label: 'Port of Loading', type: 'text' },
      { name: 'port_discharge', label: 'Port of Discharge', type: 'text' },
      { name: 'container_nums', label: 'N° Conteneurs & Plombs', type: 'textarea' },
      { name: 'goods_description', label: 'Description of Goods', type: 'textarea' },
    ]
  },
  {
    id: 'certificat_origine',
    name: 'Certificat d\'Origine',
    category: 'sortie',
    fields: [
      { name: 'exportateur', label: 'Exportateur', type: 'text' },
      { name: 'exportateur_adresse', label: 'Adresse Exportateur', type: 'textarea' },
      { name: 'destinataire', label: 'Destinataire', type: 'text' },
      { name: 'destinataire_adresse', label: 'Adresse Destinataire', type: 'textarea' },
      { name: 'pays_origine', label: 'Pays d\'Origine', type: 'text', required: true },
      { name: 'marques', label: 'Marques et N° / Nombre de colis', type: 'textarea' },
      { name: 'designation', label: 'Désignation des marchandises', type: 'textarea' },
    ]
  },
  {
    id: 'autorisation_dedouanement',
    name: 'Autorisation de Dédouanement',
    category: 'sortie',
    fields: [
      { name: 'commissionnaire', label: 'Commissionnaire en Douane', type: 'text' },
      { name: 'commissionnaire_adresse', label: 'Adresse Commissionnaire', type: 'textarea' },
      { name: 'commissionnaire_contact', label: 'Contact', type: 'text' },
      { name: 'bureau_douane', label: 'Bureau de Douane', type: 'text' },
      { name: 'regime', label: 'Régime Douanier', type: 'text' },
      { name: 'numero_declaration', label: 'N° Déclaration', type: 'text' },
    ]
  },
  {
    id: 'bon_sortie',
    name: 'Bon de Sortie (Interne/Atelier)',
    category: 'sortie',
    fields: [
      { name: 'demandeur', label: 'Demandeur / Service', type: 'text', required: true },
      { name: 'demandeur_adresse', label: 'Adresse Demandeur', type: 'textarea' },
      { name: 'demandeur_contact', label: 'Contact', type: 'text' },
      { name: 'date', label: 'Date', type: 'date' },
      { name: 'motif', label: 'Motif de la sortie', type: 'text' },
      standardItemsTable
    ]
  },

  // ================= CATÉGORIE : TRAVAIL =================
  {
    id: 'ordre_transfert',
    name: 'Ordre de Transfert Interne',
    category: 'travail',
    fields: [
      { name: 'site_depart', label: 'Site de Départ', type: 'text', required: true },
      { name: 'site_arrivee', label: 'Site d\'Arrivée', type: 'text', required: true },
      { name: 'date_prevue', label: 'Date de transfert prévue', type: 'date' },
      standardItemsTable
    ]
  },
  {
    id: 'bon_transfert',
    name: 'Bon de Transfert',
    category: 'travail',
    fields: [
      { name: 'depot_origine', label: 'Dépôt Origine', type: 'text', required: true },
      { name: 'depot_dest', label: 'Dépôt Destination', type: 'text', required: true },
      { name: 'responsable', label: 'Responsable Opération', type: 'text' },
      standardItemsTable
    ]
  },
  {
    id: 'fiche_stock',
    name: 'Fiche de Stock',
    category: 'travail',
    fields: [
      { name: 'article_ref', label: 'Référence Article', type: 'text', required: true },
      { name: 'emplacement', label: 'Emplacement', type: 'text' },
      { name: 'stock_min', label: 'Stock Minimum Alert', type: 'number' },
      { name: 'stock_max', label: 'Stock Maximum', type: 'number' },
    ]
  },
  {
    id: 'bon_transbordement',
    name: 'Bon de Transbordement (Cross-Docking)',
    category: 'travail',
    fields: [
      { name: 'vehicule_entrant', label: 'Véhicule Entrant (Immat.)', type: 'text' },
      { name: 'vehicule_sortant', label: 'Véhicule Sortant (Immat.)', type: 'text' },
      { name: 'quai', label: 'Quai Cible', type: 'text' },
      standardItemsTable
    ]
  },

  {
    id: 'fiche_frais',
    name: 'Fiche d\'Imputation des Frais',
    category: 'travail',
    fields: [
      { name: 'dossier_ref', label: 'Référence Dossier', type: 'text', required: true },
      { name: 'prestataire', label: 'Prestataire / Fournisseur', type: 'text' },
      {
        name: 'charges',
        label: 'Détail des Charges',
        type: 'table',
        columns: [
          { name: 'nature', label: 'Nature du frais', type: 'text', required: true },
          { name: 'montant', label: 'Montant ($)', type: 'number', required: true },
          { name: 'ref_piece', label: 'Réf. Pièce Jointe', type: 'text' },
          { name: 'observations', label: 'Observations', type: 'text' },
        ]
      },
      { name: 'montant_total', label: 'Montant Total HT', type: 'number' },
      {
        name: 'incoterm', label: 'Incoterm Applicable', type: 'select', options: [
          { label: 'EXW', value: 'EXW' }, { label: 'FCA', value: 'FCA' }, { label: 'CPT', value: 'CPT' },
          { label: 'CIP', value: 'CIP' }, { label: 'DAP', value: 'DAP' }, { label: 'DDP', value: 'DDP' },
          { label: 'FOB', value: 'FOB' }, { label: 'CIF', value: 'CIF' }
        ]
      }
    ]
  },
  {
    id: 'contrat_prestation',
    name: 'Contrat de Prestation de Service',
    category: 'travail',
    fields: [
      { name: 'prestataire', label: 'Prestataire', type: 'text', required: true },
      { name: 'prestataire_adresse', label: 'Adresse Prestataire', type: 'textarea' },
      { name: 'date_contrat', label: 'Date du Contrat', type: 'date', required: true },
      { name: 'objet', label: 'Objet du Contrat', type: 'text', required: true },
      { name: 'description_service', label: 'Description des Services', type: 'textarea' },
      { name: 'montant_total', label: 'Montant Total Convenu', type: 'number', required: true },
      { name: 'modalites_paiement', label: 'Modalités de Paiement', type: 'textarea' },
      { name: 'duree', label: 'Durée de la Prestation', type: 'text' },
    ]
  },
  {
    id: 'ordre_fabrication',
    name: 'Ordre de Fabrication (OF)',
    category: 'travail',
    fields: [
      { name: 'num_of', label: 'Numéro OF', type: 'text', required: true },
      { name: 'date_lancement', label: 'Date de Lancement', type: 'date', required: true },
      { name: 'produit', label: 'Produit Fini', type: 'text', required: true },
      { name: 'quantite_prevue', label: 'Quantité Prévue', type: 'number', required: true },
      { name: 'unite', label: 'Unité', type: 'text' },
      { name: 'atelier', label: 'Atelier / Ligne de Production', type: 'text' },
      {
        name: 'composants',
        label: 'Liste des Composants / MP',
        type: 'table',
        columns: [
          { name: 'reference', label: 'Réf. Composant', type: 'text', required: true },
          { name: 'designation', label: 'Désignation', type: 'text' },
          { name: 'quantite_requise', label: 'Qté Requise', type: 'number', required: true },
          { name: 'unite', label: 'Unité', type: 'text' },
        ]
      },
      { name: 'instructions', label: 'Instructions Spéciales', type: 'textarea' },
      { name: 'date_fin_prevue', label: 'Date de Fin Prévue', type: 'date' },
    ]
  }
];

export function useDocumentTemplates() {
  const templates = ref<DocumentTemplate[]>(defaultTemplates)

  // Fonctions pour récupérer les templates par catégorie
  const getTemplatesByCategory = (category: string) => {
    return computed(() => templates.value.filter(t => t.category === category))
  }

  const getTemplateById = (id: string) => {
    return templates.value.find(t => t.id === id)
  }

  // Fonction pour ajouter un modèle dynamiquement à la volée
  const addTemplate = (template: DocumentTemplate) => {
    templates.value.push(template)
  }

  return {
    templates,
    getTemplatesByCategory,
    getTemplateById,
    addTemplate
  }
}
