
import { ref } from 'vue';

export interface StockItem {
  ref: string;
  name: string;
  qty: number;
  unit: string;
  location: string;
  category?: string;
}

// Singleton state
const stockLevels = ref<StockItem[]>([
  { ref: 'P-FIN-Z', name: 'Produit Fini Z', qty: 150, unit: 'Pce', location: 'A-01-R01', category: 'produit_fini' },
  { ref: 'P-FIN-X', name: 'Produit Fini X (Export)', qty: 80, unit: 'Pce', location: 'A-02-R01', category: 'produit_fini' },
  { ref: 'P-FIN-W', name: 'Produit Semi-Fini W', qty: 200, unit: 'Pce', location: 'A-03-R02', category: 'produit_fini' },
  { ref: 'PLAS-G', name: 'Granulés Plastiques', qty: 50, unit: 'Kg', location: 'C-10-R03', category: 'matiere_premiere' },
  { ref: 'PLAS-F', name: 'Film Plastique PE', qty: 300, unit: 'M', location: 'C-10-R04', category: 'matiere_premiere' },
  { ref: 'COMP-102', name: 'Composant 102', qty: 1200, unit: 'Pce', location: 'B-05-R07', category: 'marchandises' },
  { ref: 'COMP-201', name: 'Composant 201 (Connectique)', qty: 500, unit: 'Pce', location: 'B-05-R08', category: 'marchandises' },
  { ref: 'COMP-305', name: 'Module Électronique', qty: 80, unit: 'Pce', location: 'B-06-R01', category: 'marchandises' },
  { ref: 'ENC-001', name: 'Produit en Cours Assemblage', qty: 30, unit: 'Pce', location: 'LIGNE-PROD-01', category: 'produit_en_cours' },
  { ref: 'ENC-002', name: 'Lot en Cours Peinture', qty: 15, unit: 'Lot', location: 'LIGNE-PROD-02', category: 'produit_en_cours' },
  { ref: 'FOUR-001', name: 'Fournitures Bureau', qty: 500, unit: 'Pce', location: 'C-01-R01', category: 'fourniture_consommable' },
  { ref: 'FOUR-002', name: 'Cartons & Emballages', qty: 1000, unit: 'Pce', location: 'C-01-R02', category: 'fourniture_consommable' },
  { ref: 'IMMO-001', name: 'Équipement Logistique', qty: 10, unit: 'Pce', location: 'DEP-PRIN', category: 'immobilier' },
  { ref: 'IMMO-002', name: 'Palettes Stockage', qty: 200, unit: 'Pce', location: 'DEP-PRIN', category: 'immobilier' },
]);

export const useStockStore = () => {

  const addStock = (refId: string, qty: number, metadata?: Partial<StockItem>) => {
    const existing = stockLevels.value.find(s => s.ref === refId);
    if (existing) {
      existing.qty += qty;
    } else {
      stockLevels.value.push({
        ref: refId,
        name: metadata?.name || refId,
        qty: qty,
        unit: metadata?.unit || 'Pce',
        location: metadata?.location || 'Quai Réception',
        category: metadata?.category || 'Non-classé'
      });
    }
  };

  const removeStock = (refId: string, qty: number) => {
    const existing = stockLevels.value.find(s => s.ref === refId);
    if (existing) {
      existing.qty = Math.max(0, existing.qty - qty);
    }
  };

  const setStock = (refId: string, qty: number) => {
    const existing = stockLevels.value.find(s => s.ref === refId);
    if (existing) {
      existing.qty = qty;
    }
  };

  return {
    stockLevels,
    addStock,
    removeStock,
    setStock
  };
};
