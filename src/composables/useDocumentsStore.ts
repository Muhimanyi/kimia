import { ref, computed } from 'vue'

interface DocumentData {
  id?: number
  reference?: string
  category: string
  type: string
  fournisseur?: string
  client?: string
  destination?: string
  origine?: string
  incoterm?: string
  date: string
  statut?: string
  rawData?: Record<string, any>
  deliveryId?: string | null
  templateId?: string
  imprime?: boolean
  itemCount?: number
}

const allDocuments = ref<DocumentData[]>([
  // ============================================================
  // ================= EXEMPLES PARLANTS ======================
  // ============================================================

  // --- ENTRÉE (Fournisseur) ---
  {
    id: 1,
    reference: 'BC-2026-0001',
    category: 'entree',
    type: 'bon_commande',
    fournisseur: 'Cimenterie Nationale du Congo',
    date: '15/04/2026',
    statut: 'Validé',
    rawData: {
      dossier: 'Construction Stade Ouest',
      fournisseur: 'Cimenterie Nationale du Congo',
      fournisseur_adresse: 'Avenue des Industries, Kinshasa',
      fournisseur_telephone: '+243 810 000 001',
      fournisseur_email: 'commandes@cimenterie.cd',
      date_commande: '15/04/2026',
      date_livraison_prev: '30/04/2026',
      conditions_paiement: 'Net 30 jours',
      articles: [
        { reference: 'CIM-425', description: 'CEM I 42.5R Sacs 50kg', quantite: 500, unite: 'sac', poids_brut: 25000 },
        { reference: 'CIM-325', description: 'CEM II 32.5R Sacs 50kg', quantite: 1000, unite: 'sac', poids_brut: 50000 }
      ],
      montant_total: 45000
    }
  },
  {
    id: 2,
    reference: 'BR-2026-0002',
    category: 'entree',
    type: 'bon_reception',
    fournisseur: 'Mombasa Logistics Group',
    date: '28/04/2026',
    statut: 'Validé',
    rawData: {
      dossier: 'Import Kenya Avril',
      fournisseur: 'Mombasa Logistics Group',
      fournisseur_adresse: 'Port de Mombasa, Kenya',
      fournisseur_telephone: '+254 700 000 001',
      fournisseur_email: 'ops@mombasalog.com',
      date_reception: '28/04/2026',
      ref_commande: 'BC-2026-0042',
      num_plaque: 'KBA 445J / ZA 9901',
      etat_qualite: '3 sacs endommagés (réserves notées au reçu)',
      articles: [
        { reference: 'TUB-001', description: 'Tubes PVC DN 100', quantite: 200, unite: 'piece', poids_brut: 500 }
      ]
    }
  },
  {
    id: 3,
    reference: 'BD-2026-0003',
    category: 'entree',
    type: 'bon_dechargement',
    fournisseur: 'Africa Freight Services',
    date: '28/04/2026',
    statut: 'Validé',
    rawData: {
      dossier: 'Logistiques Q1 2026',
      transporteur: 'Africa Freight Services',
      heure_arrivee: '08:15',
      heure_depart: '10:45',
      observations: 'Déchargement rapide, palette en bon état'
    }
  },
  {
    id: 4,
    reference: 'BC-2026-0004',
    category: 'entree',
    type: 'bon_commande',
    fournisseur: 'AgroCorp Europe',
    date: '10/04/2026',
    statut: 'Validé',
    rawData: {
      fournisseur: 'AgroCorp Europe',
      fournisseur_adresse: 'Port d Amsterdam, Pays-Bas',
      fournisseur_telephone: '+31 20 123 4567',
      fournisseur_email: 'sales@agrocorp.eu',
      date_commande: '10/04/2026',
      date_livraison_prev: '15/05/2026',
      conditions_paiement: '50% avancé, resto contre B/L',
      articles: [
        { reference: 'MAI01', description: 'Maïs Jaune Grade A', quantite: 1000, unite: 'tonne', poids_brut: 1000000 }
      ],
      montant_total: 12500
    }
  },
  {
    id: 5,
    reference: 'CMR-2026-0005',
    category: 'entree',
    type: 'cmr',
    fournisseur: 'Mombasa Logistics Group',
    date: '12/04/2026',
    statut: 'Archives',
    rawData: {
      expediteur: 'Mombasa Logistics Group',
      destinataire: 'Amani Vision SARL',
      transporteur: 'MLG Trans Services',
      immatriculation: 'KBA 445J / ZB 9901',
      lieu_prise: 'Mombasa Port, Kenya',
      incoterm: 'DDP',
      marchandises: 'Charpente Métallique (x15 pallier)',
      frais_port: 450
    }
  },

  // --- SORTIE (Livraisons Clients) ---
  {
    id: 10,
    reference: 'BL-2026-0010',
    category: 'sortie',
    type: 'bon_livraison',
    client: 'Chantier Construction Stade Ouest',
    destination: 'Avenue du Stade, Kinshasa',
    date: '20/04/2026',
    statut: 'Livré',
    rawData: {
      dossier: 'Construction Stade Ouest',
      client: 'Chantier Construction Stade Ouest',
      client_adresse: 'Avenue du Stade, Kinshasa商圈',
      client_telephone: '+243 810 100 100',
      client_email: 'chantier@stade.cd',
      adresse_livraison: 'Avenue du Stade, Kinshasa商圈',
      date_livraison: '20/04/2026',
      articles: [
        { reference: 'ACI-010', description: 'Armature fer 10mm', quantite: 500, unite: 'barre', poids_brut: 2500 },
        { reference: 'ACI-012', description: 'Armature fer 12mm', quantite: 300, unite: 'barre', poids_brut: 1800 }
      ],
      signature_client: 'Ing. Mwenda'
    }
  },
  {
    id: 11,
    reference: 'CMR-2026-0011',
    category: 'sortie',
    type: 'cmr',
    client: 'Société Générale de Construction SARL',
    destination: 'Kinshasa',
    incoterm: 'DAP',
    date: '18/04/2026',
    rawData: {
      dossier: 'Équipements Electriques',
      expediteur: 'Amani Vision SARL',
      expediteur_adresse: '123 Avenue Lumumba, Kinshasa, RDC',
      expediteur_contact: '+243 810 000 000',
      destinataire: 'Société Générale de Construction SARL',
      destinataire_adresse: 'Avenue des Travaux, Kinshasa',
      destinataire_contact: '+243 820 000 001',
      transporteur: 'SOFRI Transport',
      transporteur_contact: '+243 830 100 100',
      immatriculation: 'CD-001-K / CD-002-K',
      lieu_prise: 'Entrepôt Goma',
      incoterm: 'DAP',
      marchandises: '15 palettes équipements électriques',
      frais_port: 450
    }
  },
  {
    id: 12,
    reference: 'PL-2026-0012',
    category: 'sortie',
    type: 'packing_list',
    client: 'Imex Global Trading Ltd',
    destination: 'Rotterdam, Pays-Bas',
    date: '16/04/2026',
    rawData: {
      dossier: 'Export Europe Avril',
      destinataire: 'Imex Global Trading Ltd',
      destinataire_adresse: 'Port of Rotterdam, Netherlands',
      destinataire_contact: '+31 60 123 4567',
      numero_ref: 'INV-2026-0156',
      colis: [
        { num_colis: 1, contenu: 'Groupes électrogènes', dimensions: '120x80x100cm', poids_net: 250, poids_brut: 260 },
        { num_colis: 2, contenu: 'Accessoires', dimensions: '60x40x50cm', poids_net: 45, poids_brut: 48 }
      ],
      total_poids: 308
    }
  },
  {
    id: 13,
    reference: 'BE-2026-0013',
    category: 'sortie',
    type: 'bordereau_expedition',
    client: 'Rwanda Transport Express',
    destination: 'Kigali, Rwanda',
    date: '18/04/2026',
    rawData: {
      num_voyage: 'ROT-GOM-2026-0088',
      date_exp: '18/04/2026',
      transporteur: 'Rwanda Transport Express',
      transporteur_contact: '+250 780 000 001',
      articles: [
        { reference: 'SAC-001', description: 'Sacs de riz 25kg', quantite: 200, unite: 'sac', poids_brut: 5000 }
      ]
    }
  },
  {
    id: 14,
    reference: 'BL-2026-0014',
    category: 'sortie',
    type: 'bill_of_lading',
    client: 'Amani Vision SARL',
    destination: 'Durban, Afrique du Sud',
    date: '05/04/2026',
    rawData: {
      shipper: 'AgroCorp International Kenya',
      shipper_adresse: 'Port Avenue, Mombasa, Kenya',
      consignee: 'Amani Vision SARL',
      consignee_adresse: '123 Avenue Lumumba, Kinshasa, RDC',
      notify_party: 'Agent Douanes Kinshasa',
      vessel: 'MV Ever Given',
      port_loading: 'Mombasa',
      port_discharge: 'Durban (Transit)',
      container_nums: 'MSKU-123456-7 (Plomb: AVD-001)',
      goods_description: 'Matériaux de construction en vrac - 5 conteneurs 40 pieds'
    }
  },
  {
    id: 15,
    reference: 'CO-2026-0015',
    category: 'sortie',
    type: 'certificat_origine',
    client: 'Manufacture Local SARL',
    destination: 'France',
    date: '14/04/2026',
    rawData: {
      exportateur: 'Manufacture Local SARL',
      exportateur_adresse: 'Zone Industrielle, Goma, RDC',
      destinataire: 'Client Export France',
      destinataire_adresse: 'Paris, France',
      pays_origine: 'République Démocratique du Congo',
      marques: 'AV-Congo / 500 cartons',
      designation: 'Produits manufacturés divers - Articles ménagers'
    }
  },
  {
    id: 16,
    reference: 'AD-2026-0016',
    category: 'sortie',
    type: 'autorisation_dedouanement',
    client: 'Green Forwarding SARL',
    destination: 'Goma',
    date: '22/04/2026',
    rawData: {
      commissionnaire: 'Green Forwarding SARL',
      commissionnaire_adresse: 'Quai 3, Port de Goma, RDC',
      commissionnaire_contact: '+243 810 200 200',
      bureau_douane: 'Goma',
      regime: 'Importation définitive',
      numero_declaration: 'DEC-2026-00456'
    }
  },
  {
    id: 17,
    reference: 'BS-2026-0017',
    category: 'sortie',
    type: 'bon_sortie',
    client: 'Atelier Maintenance',
    destination: 'Atelier principal',
    date: '22/04/2026',
    rawData: {
      demandeur: 'Atelier Maintenance',
      demandeur_adresse: 'Zone industrielle, Goma',
      demandeur_contact: '+243 810 300 300',
      date: '22/04/2026',
      motif: 'Réparation véhicule PL-001',
      articles: [
        { reference: 'HUI-001', description: 'Huilage moteur', quantite: 5, unite: 'litre', poids_brut: 5 }
      ]
    }
  },

  // --- TRAVAIL (Opérations Internes) ---
  // === TRANSFERT (Bons de Transfert) ===
  {
    id: 20,
    reference: 'BT-2026-0020',
    category: 'travail',
    type: 'bon_transfert',
    origine: 'Entrepôt Kinshasa',
    destination: 'Succursale Goma',
    date: '25/04/2026',
    statut: 'Validé',
    rawData: {
      dossier: 'Projet Stade Kinshasa',
      depot_origine: 'Entrepôt Kinshasa - Zone A',
      depot_dest: 'Succursale Goma',
      responsable: 'Jean Mukwege',
      contact: '+243 810 000 001',
      date_transfert: '25/04/2026',
      motif: 'Réapprovisionnement succursale',
      articles: [
        { reference: 'EQP-001', description: 'Chariots élévateurs', quantite: 2, unite: 'unité', poids_brut: 8000 },
        { reference: 'PAL-001', description: 'Palettes vides', quantite: 50, unite: 'unité', poids_brut: 750 }
      ]
    }
  },
  {
    id: 21,
    reference: 'BT-2026-0021',
    category: 'travail',
    type: 'bon_transfert',
    origine: 'Kinshasa Nord',
    destination: 'Goma Centre',
    date: '26/04/2026',
    statut: 'En cours',
    rawData: {
      dossier: 'Projet Stade Kinshasa',
      depot_origine: 'Kinshasa Nord',
      depot_dest: 'Goma Centre',
      responsable: 'Marie Odia',
      contact: '+243 820 000 002',
      date_transfert: '26/04/2026',
      motif: 'Transfert équipements',
      articles: [
        { reference: 'CAM-001', description: 'Camionnette Toyota', quantite: 1, unite: 'unité', poids_brut: 2000 },
        { reference: 'VAN-001', description: 'Van de livraison', quantite: 2, unite: 'unité', poids_brut: 3000 }
      ]
    }
  },
  {
    id: 22,
    reference: 'BT-2026-0022',
    category: 'travail',
    type: 'bon_transfert',
    origine: 'Entrepôt Goma',
    destination: 'Site Kasongo',
    date: '27/04/2026',
    statut: 'Crée',
    rawData: {
      depot_origine: 'Entrepôt Goma',
      depot_dest: 'Site Kasongo',
      responsable: 'Patrick Bugera',
      contact: '+243 830 000 003',
      date_transfert: '28/04/2026',
      motif: 'Déploiement matériel',
      articles: [
        { reference: 'GRU-001', description: 'Groupe électrogène', quantite: 1, unite: 'unité', poids_brut: 500 },
        { reference: 'ECA-001', description: 'Ensemble candélabres', quantite: 10, unite: 'unité', poids_brut: 200 }
      ]
    }
  },
  {
    id: 23,
    reference: 'BT-2026-0023',
    category: 'travail',
    type: 'bon_transfert',
    origine: 'Succursale Bukavu',
    destination: 'Entrepôt Kitchanga',
    date: '28/04/2026',
    statut: 'Livré',
    rawData: {
      depot_origine: 'Succursale Bukavu',
      depot_dest: 'Entrepôt Kitchanga',
      responsable: 'Samuel Mutombo',
      contact: '+243 840 000 004',
      date_transfert: '28/04/2026',
      motif: 'Retour équipement pour maintenance',
      articles: [
        { reference: 'ECH-001', description: 'Échafaudages', quantite: 20, unite: 'unité', poids_brut: 400 },
        { reference: 'OUT-001', description: 'Outils divers', quantite: 5, unite: 'kit', poids_brut: 50 }
      ]
    }
  },
  {
    id: 24,
    reference: 'BT-2026-0024',
    category: 'travail',
    type: 'bon_transfert',
    origine: 'Zone Portuaire',
    destination: 'Entrepôt Central',
    date: '29/04/2026',
    statut: 'Validé',
    rawData: {
      depot_origine: 'Zone Portuaire Goma',
      depot_dest: 'Entrepôt Central',
      responsable: 'Joseph Kabongo',
      contact: '+243 850 000 005',
      date_transfert: '29/04/2026',
      motif: 'Centralisation Stocks',
      articles: [
        { reference: 'CONT-001', description: 'Conteneurs 20 pieds', quantite: 3, unite: 'unité', poids_brut: 4500 },
        { reference: 'CONT-002', description: 'Conteneurs 40 pieds', quantite: 2, unite: 'unité', poids_brut: 6000 }
      ]
    }
  },

  // === TRANSBORDEMENT (Cross-dock) ===
  {
    id: 30,
    reference: 'TD-2026-0030',
    category: 'travail',
    type: 'bon_transbordement',
    origine: 'Quai 3',
    destination: 'Quai 5',
    date: '18/04/2026',
    statut: 'Validé',
    rawData: {
      vehicule_entrant: 'CD-100-A (Camion)',
      vehicule_sortant: 'CD-200-B (Camionnette)',
      quai: 'Quai 3',
      date_operation: '18/04/2026',
      heure_debut: '08:00',
      heure_fin: '10:30',
      articles: [
        { reference: 'COL-001', description: 'Colis divers', quantite: 50, unite: 'unité', poids_brut: 1200 }
      ]
    }
  },
  {
    id: 31,
    reference: 'TD-2026-0031',
    category: 'travail',
    type: 'bon_transbordement',
    origine: 'Quai 1',
    destination: 'Quai 2',
    date: '20/04/2026',
    statut: 'En cours',
    rawData: {
      vehicule_entrant: 'KB-5001-J (Semi-remorque)',
      vehicule_sortant: 'CD-300-C (Camion)',
      quai: 'Quai 1',
      date_operation: '20/04/2026',
      heure_debut: '14:00',
      heure_fin: '16:45',
      articles: [
        { reference: 'SAC-001', description: 'Sacs de ciment', quantite: 200, unite: 'sac', poids_brut: 10000 },
        { reference: 'SAC-002', description: 'Sacs de chaux', quantite: 150, unite: 'sac', poids_brut: 7500 }
      ]
    }
  },
  {
    id: 32,
    reference: 'TD-2026-0032',
    category: 'travail',
    type: 'bon_transbordement',
    origine: 'Quai 4',
    destination: 'Quai 6',
    date: '22/04/2026',
    statut: 'Livré',
    rawData: {
      vehicule_entrant: 'RA-2001-K (Camion)',
      vehicule_sortant: 'ZB-100-A (Fourgon)',
      quai: 'Quai 4',
      date_operation: '22/04/2026',
      heure_debut: '09:30',
      heure_fin: '11:15',
      articles: [
        { reference: 'TUY-001', description: 'Tuyaux PVC DN 100', quantite: 100, unite: 'piece', poids_brut: 800 },
        { reference: 'RACC-001', description: 'Raccords divers', quantite: 200, unite: 'piece', poids_brut: 100 }
      ]
    }
  },
  {
    id: 33,
    reference: 'TD-2026-0033',
    category: 'travail',
    type: 'bon_transbordement',
    origine: 'Zone Déchargement',
    destination: 'Zone Expédition',
    date: '25/04/2026',
    statut: 'Validé',
    rawData: {
      vehicule_entrant: 'CD-888-K (Semi-remorque)',
      vehicule_sortant: 'CD-999-K (Camion)',
      quai: 'Zone Déchargement',
      date_operation: '25/04/2026',
      heure_debut: '07:00',
      heure_fin: '09:00',
      articles: [
        { reference: 'FER-001', description: 'Fer à béton 10mm', quantite: 500, unite: 'barre', poids_brut: 2500 },
        { reference: 'FER-002', description: 'Fer à béton 12mm', quantite: 400, unite: 'barre', poids_brut: 2400 },
        { reference: 'FER-003', description: 'Fer à béton 14mm', quantite: 300, unite: 'barre', poids_brut: 2100 }
      ]
    }
  },

  // === DECAPOTAGE (Bons de Décapotage) ===
  {
    id: 40,
    reference: 'DC-2026-0040',
    category: 'travail',
    type: 'bon_decapotage',
    origine: 'Entrepôt A',
    destination: 'Zone Expédition',
    date: '10/04/2026',
    statut: 'Validé',
    rawData: {
      depot: 'Entrepôt A',
      zone_depot: 'Zone A1',
      date_decapotage: '10/04/2026',
      operateur: 'Dieudonné Maheshe',
      article_principal: 'Conteneur MSKU-773456-2',
      articles: [
        { reference: 'COL-001', description: 'Boites medicaments', quantite: 100, unite: 'carton', poids_brut: 500 },
        { reference: 'COL-002', description: 'Flacons', quantite: 50, unite: 'carton', poids_brut: 250 }
      ]
    }
  },
  {
    id: 41,
    reference: 'DC-2026-0041',
    category: 'travail',
    type: 'bon_decapotage',
    origine: 'Entrepôt B',
    destination: 'Zone Contrôle',
    date: '15/04/2026',
    statut: 'En cours',
    rawData: {
      depot: 'Entrepôt B',
      zone_depot: 'Zone B2',
      date_decapotage: '15/04/2026',
      operateur: 'Alain Mwamba',
      article_principal: 'Palette importée',
      articles: [
        { reference: 'ELE-001', description: 'Cartes électroniques', quantite: 200, unite: 'piece', poids_brut: 50 },
        { reference: 'ELE-002', description: 'Câbles secteur', quantite: 100, unite: 'piece', poids_brut: 80 }
      ]
    }
  },
  {
    id: 42,
    reference: 'DC-2026-0042',
    category: 'travail',
    type: 'bon_decapotage',
    origine: 'Zone Réception',
    destination: 'Entrepôt Principal',
    date: '18/04/2026',
    statut: 'Livré',
    rawData: {
      depot: 'Zone Réception',
      zone_depot: 'Quai Principal',
      date_decapotage: '18/04/2026',
      operateur: 'Roger Kambale',
      article_principal: 'Camion complet',
      articles: [
        { reference: 'MEU-001', description: 'Meubles bureau', quantite: 30, unite: 'piece', poids_brut: 900 },
        { reference: 'MEU-002', description: 'Chaises', quantite: 60, unite: 'piece', poids_brut: 300 }
      ]
    }
  },
  {
    id: 43,
    reference: 'DC-2026-0043',
    category: 'travail',
    type: 'bon_decapotage',
    origine: 'Entrepôt Goma',
    destination: 'Zone Tri',
    date: '22/04/2026',
    statut: 'Validé',
    rawData: {
      depot: 'Entrepôt Goma',
      zone_depot: 'Zone C',
      date_decapotage: '22/04/2026',
      operateur: 'Félix Bisimwa',
      article_principal: 'Lot diverses marchandises',
      articles: [
        { reference: 'VET-001', description: 'Vêtements', quantite: 150, unite: 'piece', poids_brut: 75 },
        { reference: 'CHA-001', description: 'Chaussures', quantite: 80, unite: 'paire', poids_brut: 40 },
        { reference: 'SAC-001', description: 'Sacs', quantite: 40, unite: 'piece', poids_brut: 30 }
      ]
    }
  },

  // === FABRICATION (Ordres de Fabrication) ===
  {
    id: 50,
    reference: 'OF-2026-0050',
    category: 'travail',
    type: 'ordre_fabrication',
    origine: 'Atelier Production',
    destination: 'Stock Fini',
    date: '05/04/2026',
    statut: 'Livré',
    rawData: {
      atelier: 'Atelier Principal Goma',
      reference_commande: 'CMD-2026-0156',
      date_debut: '05/04/2026',
      date_fin_prevue: '10/04/2026',
      date_fin_reelle: '09/04/2026',
      responsable: 'Ing. Jean-Pierre Mukanongo',
      produit: 'Portails métalliques',
      quantite: 10,
      articles: [
        { reference: 'PM-001', description: 'Cadres portail 2m', quantite: 10, unite: 'unité', poids_brut: 500 },
        { reference: 'PM-002', description: 'Panneaux', quantite: 20, unite: 'unité', poids_brut: 300 },
        { reference: 'PM-003', description: 'Serrures', quantite: 10, unite: 'unité', poids_brut: 5 }
      ]
    }
  },
  {
    id: 51,
    reference: 'OF-2026-0051',
    category: 'travail',
    type: 'ordre_fabrication',
    origine: 'Atelier Chaudronnerie',
    destination: 'Zone Contrôle',
    date: '20/04/2026',
    statut: 'En cours',
    rawData: {
      atelier: 'Atelier Chaudronnerie',
      reference_commande: 'CMD-2026-0189',
      date_debut: '20/04/2026',
      date_fin_prevue: '30/04/2026',
      date_fin_reelle: '',
      responsable: 'Ing. Christophe Omari',
      produit: 'Cuves de stockage 1000L',
      quantite: 5,
      articles: [
        { reference: 'CUV-001', description: 'Cuves 1000L', quantite: 5, unite: 'unité', poids_brut: 750 },
        { reference: 'TUB-001', description: 'Tubes raccords', quantite: 25, unite: 'piece', poids_brut: 50 },
        { reference: 'VAN-001', description: 'Vannes', quantite: 10, unite: 'piece', poids_brut: 15 }
      ]
    }
  },
  {
    id: 52,
    reference: 'OF-2026-0052',
    category: 'travail',
    type: 'ordre_fabrication',
    origine: 'Atelier Menuiserie',
    destination: 'Stock Fini',
    date: '25/04/2026',
    statut: 'Crée',
    rawData: {
      atelier: 'Atelier Menuiserie',
      reference_commande: 'CMD-2026-0201',
      date_debut: '25/04/2026',
      date_fin_prevue: '05/05/2026',
      date_fin_reelle: '',
      responsable: 'Ing. Michel Kabongo',
      produit: 'Mobilier urbain',
      quantite: 20,
      articles: [
        { reference: 'BNC-001', description: 'Bancs publics', quantite: 10, unite: 'unité', poids_brut: 400 },
        { reference: 'COR-001', description: 'Corbeilles', quantite: 10, unite: 'unité', poids_brut: 100 },
        { reference: 'BAR-001', description: 'Barrières', quantite: 20, unite: 'unité', poids_brut: 200 }
      ]
    }
  },
  {
    id: 53,
    reference: 'OF-2026-0053',
    category: 'travail',
    type: 'ordre_fabrication',
    origine: 'Atelier Ferraillage',
    destination: 'Zone Chantier',
    date: '28/04/2026',
    statut: 'Validé',
    rawData: {
      atelier: 'Atelier Ferraillage',
      reference_commande: 'CMD-2026-0215',
      date_debut: '28/04/2026',
      date_fin_prevue: '15/05/2026',
      date_fin_reelle: '',
      responsable: 'Ing. Robert Kamgang',
      produit: 'Armatures pour dallage',
      quantite: 5000,
      articles: [
        { reference: 'ARM-010', description: 'Armature 10mm', quantite: 2000, unite: 'barre', poids_brut: 10000 },
        { reference: 'ARM-012', description: 'Armature 12mm', quantite: 2000, unite: 'barre', poids_brut: 12000 },
        { reference: 'ARM-014', description: 'Armature 14mm', quantite: 1000, unite: 'barre', poids_brut: 7000 }
      ]
    }
  }
])

export const useDocumentsStore = () => {
  const getDocumentsByCategory = (cat: string) => {
    return computed(() => allDocuments.value.filter(d => d.category === cat))
  }

  // Tous les dossiers uniques
  const dossiersList = computed(() => {
    const dossiers = allDocuments.value
      .map(d => d.rawData?.dossier)
      .filter((d: string) => d && d.trim() !== '')
    return [...new Set(dossiers)]
  })

  // Prendre les documents par dossier
  const getDocumentsByDossier = (dossierName: string) => {
    return computed(() => allDocuments.value.filter(d => d.rawData?.dossier === dossierName))
  }

  // Prendre les documents par ID de livraison (Shipment)
  const getDocumentsByDelivery = (deliveryId: string) => {
    return computed(() => allDocuments.value.filter(d => d.deliveryId === deliveryId))
  }

  interface SavePayload {
    id?: number
    category: string
    deliveryId?: string | null
    reference?: string
    templateId?: string
    type?: string
    data?: Record<string, any>
  }

  const saveDocument = (payload: SavePayload) => {
    let index = -1
    if (payload.id) {
      index = allDocuments.value.findIndex(d => d.id === payload.id)
    }

    const docObj: DocumentData = {
      id: payload.id || Date.now(),
      category: payload.category,
      deliveryId: payload.deliveryId || null,
      reference: payload.reference || `DOC-2026-${Math.floor(Math.random() * 1000)}`,
      templateId: payload.templateId || payload.type,
      type: payload.templateId || payload.type,
      date: new Date().toLocaleDateString('fr-FR'),
      rawData: payload.data
    }

    // Champs spécifiques affichage tableau
    if (payload.category === 'entree') {
      docObj.fournisseur = payload.data?.fournisseur || payload.data?.transporteur || 'Généré'
      docObj.statut = payload.id ? 'Modifié' : 'Validé'
    } else if (payload.category === 'sortie') {
      docObj.client = payload.data?.destinataire || payload.data?.client || payload.data?.shipper || 'N/A'
      docObj.destination = payload.data?.adresse_livraison || payload.data?.port_discharge || 'N/A'
      docObj.incoterm = payload.data?.incoterm || null
      docObj.imprime = false
    } else if (payload.category === 'travail') {
      docObj.origine = payload.data?.site_depart || payload.data?.depot_origine || 'Généré'
      docObj.destination = payload.data?.site_arrivee || payload.data?.depot_dest || 'Généré'
      docObj.statut = payload.id ? 'Modifié' : 'Crée'
      docObj.itemCount = payload.data?.articles?.length || 0
    }

    if (index >= 0) {
      // Update
      // Preserve some state
      if (allDocuments.value[index]?.imprime !== undefined) {
          docObj.imprime = allDocuments.value[index].imprime
      }
      docObj.reference = allDocuments.value[index].reference
      allDocuments.value[index] = docObj
    } else {
      // Create
      allDocuments.value.unshift(docObj)
    }
  }

  const markAsPrinted = (id: number) => {
    const doc = allDocuments.value.find(d => d.id === id)
    if (doc) doc.imprime = true
  }

  return {
    allDocuments,
    dossiersList,
    getDocumentsByCategory,
    getDocumentsByDossier,
    getDocumentsByDelivery,
    saveDocument,
    markAsPrinted
  }
}
