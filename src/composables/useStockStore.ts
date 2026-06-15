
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
  { ref: 'P-FIN-Z', name: 'Produit Fini Z', qty: 150, unit: 'Pce', location: 'A-01-R01', category: 'Produits' },
  { ref: 'PLAS-G', name: 'Granulés Plastiques', qty: 50, unit: 'Kg', location: 'C-10-R03', category: 'Matières' },
  { ref: 'COMP-102', name: 'Composant 102', qty: 1200, unit: 'Pce', location: 'B-05-R07', category: 'Pièces' }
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
