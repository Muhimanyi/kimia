# Documents Logistiques - Liste et Exemples

Ce fichier documente les modèles de documents générables par le système Amani Vision.

---

## CATÉGORIE : ENTRÉE (Reception Fournisseur)

### 1. Bon de Commande (BC)
**ID:** `bon_commande`  
**Usage:** Commande de marchandises auprès d'un fournisseur

**Exemple:**
- Fournisseur: Cimenterie Nationale du Congo
- Adresse: Avenue des Industries, Kinshasa
- Téléphone: +243 810 000 001
- Email: commandes@cimenterie.cd
- Date: 15/04/2026
- Date livraison: 30/04/2026
- Conditions: Net 30 jours
- Articles:
  - CEM I 42.5R | Sacs de ciment (50kg) | 500 | sac | 25T
  - CEM II 32.5R | Sacs de ciment (50kg) | 1000 | sac | 50T
- Montant total: 45,000 $

---

### 2. Bon de Réception ( BR)
**ID:** `bon_reception`  
**Usage:** Réception physique des marchandises commandées

**Exemple:**
- Fournisseur: Mombasa Logistics Group
- Adresse: Port de Mombasa, Kenya
- Téléphone: +254 700 000 001
- Email: ops@mombasalogan.com
- Date: 28/04/2026
- Réf. commande: BC-2026-0042
- Immatriculation: KBA 445J / ZA 9901
- État qualité: 3 sacs endommagés (réserves notées)
- Articles:
  - TUB-001 | Tubes PVC DN 100 | 200 | pièce | 500kg

---

### 3. Bon de Déchargement
**ID:** `bon_dechargement`  
**Usage:** Enregistrement du temps de déchargement au quai

**Exemple:**
- Transporteur: Africa Freight Services
- Heure arrivée: 08:15
- Heure départ: 10:45
- Observations: Déchargement rapide, palette en bon état

---

## CATÉGORIE : SORTIE (Livraisons Clients)

### 4. Bon de Livraison (BL)
**ID:** `bon_livraison`  
**Usage:** Livraison au client final

**Exemple:**
- Client: Chantier Construction Stade Ouest
- Adresse: Avenue du Stade, Kinshasa商圈
- Date: 20/04/2026
- Articles:
  - ACI-010 | Armature fer 10mm | 500 | barre | 2.5T
  - ACI-012 | Armature fer 12mm | 300 | barre | 1.8T
- Signature: Ing. Mwenda

---

### 5. Lettre de Voiture (CMR)
**ID:** `cmr`  
**Usage:** Transport international routier

**Exemple:**
- Expéditeur: Amani Vision SARL
- Destinataire: Société Générale de Construction SARL
- Transporteur: SOFRI Transport
- Immatriculation: CD-001-K / CD-002-K
- Lieu prise: Entrepôt Goma
- Incoterm: DAP
- Marchandises: 15 palettes équipements électriques
- Frais port: 450 $

---

### 6. Liste de Colisage (Packing List)
**ID:** `packing_list`  
**Usage:** Détail du colisage pour douane/export

**Exemple:**
- Destinataire:imex Global Trading Ltd
- N° Facture: INV-2026-0156
- Colis:
  - N°1 | Grupes électrogènes | 120x80x100cm | 250kg | 260kg
  - N°2 | Accessoires | 60x40x50cm | 45kg | 48kg
- Poids total: 308kg

---

### 7. Bordereau d'Expédition
**ID:** `bordereau_expedition`  
**Usage:** Suivi des expéditions multiples

**Exemple:**
- N° Voyage: ROT-GOM-2026-0088
- Date exp: 18/04/2026
- Transporteur: Rwanda Transport Express
- Articles:
  - SAC-001 | Sacs de riz 25kg | 200 | sac

---

### 8. Connaissement (B/L)
**ID:** `bill_of_lading`  
**Usage:** Transport maritime international

**Exemple:**
- Shipper: AgroCorp International Kenya
- Consignee: Amani Vision SARL
- Notify: Agent Douanes Kinshasa
- Navire: MV Ever Given
- Port loading: Mombasa
- Port discharge: Durban (Transit)
- Conteneurs: MSKU-123456-7 (Plomb: AVD-001)
- Goods: Matériaux de construction en vrac

---

### 9. Certificat d'Origine
**ID:** `certificat_origine`  
**Usage:** Certification pays d'origine pour export

**Exemple:**
- Exportateur: Manufacture Local SARL
- Destinataire: Client Export France
- Pays origine: RDC
- Marques: "AV-Congo" / 500 cartons
- Désignation: Produits manufacturés divers

---

### 10. Autorisation de Dédouanement
**ID:** `autorisation_dedouanement`  
**Usage:** Demande de dédouanement en douane

**Exemple:**
- Commissionnaire: Green Forwarding SARL
- Bureau douane: Goma
- Régime: Importation définitive
- N° déclaration: DEC-2026-00456

---

### 11. Bon de Sortie (Interne/Atelier)
**ID:** `bon_sortie`  
**Usage:** Sortie de stock pour usage interne

**Exemple:**
- Demandeur: Atelier Maintenance
- Date: 22/04/2026
- Motif: Réparation véhicule PL-001
- Articles:
  - HUI-001 | Huilage moteur | 5 | litre

---

## CATÉGORIE : TRAVAIL (Opérations Internes)

### 12. Ordre de Transfert Interne
**ID:** `ordre_transfert`  
**Usage:** Transfert entre sites

**Exemple:**
- Site départ: Entrepôt Kinshasa
- Site arrivée: Succursale Goma
- Date prévue: 25/04/2026
- Articles:
  - EQP-001 | Chariots élévateurs | 2 | unité

---

### 13. Bon de Transfert
**ID:** `bon_transfert`  
**Usage:** Confirmation transfert exécuté

**Exemple:**
- Dépôt origine: Kinshasa Nord
- Dépôt destination: Goma Centre
- Responsable: Jean Mukwege
- Articles:
  - CAM-001 | Camionnette Toyota | 1 | unité

---

### 14. Fiche de Stock
**ID:** `fiche_stock`  
**Usage:** Suivi article en stock

**Exemple:**
- Référence: CIMENT-42.5
- Emplacement: Allée B, Rack 3
- Stock minimum: 500 sacs
- Stock maximum: 5000 sacs

---

### 15. Bon de Transbordement (Cross-Docking)
**ID:** `bon_transbordement`  
**Usage:** Transfert direct véhicule à véhicule

**Exemple:**
- Véhicule entrant: CD-100-A (Camion)
- Véhicule sortant: CD-200-B (Camionnette)
- Quai: Quai 3
- Articles:
  - COL-001 | Colis divers | 50 | unité

---

### 16. Fiche d'Imputation des Frais
**ID:** `fiche_frais`  
**Usage:** Suivi des charges opérationnelles

**Exemple:**
- Référence dossier: DOS-2026-0123
- Prestataire: Mombasa Port Services
- Charges:
  - Fret maritime | 5,200 | FAC-001 | Payé
  - Manutention | 450 | FAC-002 | En attente
  - Douane | 280 | FAC-003 | Payé
- Montant total: 5,930 $
- Incoterm: CIF

---

## Récapitulatif par Categorie

| Catégorie | Documents |
|----------|-----------|
| **ENTREE** (6) | Bon Commande, Bon Réception, Bon Déchargement |
| **SORTIE** (8) | Bon Livraison, CMR, Packing List, B/L, Certificat, Autorisation, Bordereau, Bon Sortie |
| **TRAVAIL** (5) | Ordre Transfert, Bon Transfert, Fiche Stock, Transbordement, Fiche Frais |