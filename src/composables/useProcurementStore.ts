import { ref } from 'vue';

// --- Global Singleton State ---
const priceRequests = ref<PriceRequest[]>([]);
const proformas = ref<Proforma[]>([]);
const purchaseOrders = ref<PurchaseOrder[]>([]);
const invoices = ref<Invoice[]>([]);
const deliveryNotes = ref<DeliveryNote[]>([]);
const payments = ref<Payment[]>([]);

export interface ProcurementItem {
  id: string;
  name: string;
  qty: number;
  unit: string;
  price?: number;
  total?: number;
}

export interface PriceRequest {
  id: string;
  date: string;
  supplierId: string;
  items: ProcurementItem[];
  status: 'sent' | 'responded' | 'cancelled';
  proformaId?: string;
  label: string;
}

export interface Proforma {
  id: string;
  number: string;
  date: string;
  supplierId: string;
  items: ProcurementItem[];
  total: number;
  status: 'pending' | 'converted' | 'rejected';
  label?: string;
}

export interface PurchaseOrder {
  id: string;
  number: string;
  date: string;
  proformaId: string;
  supplierId: string;
  items: ProcurementItem[];
  total: number;
  status: 'ordered' | 'partially_received' | 'received' | 'completed';
  label: string;
}

export interface Invoice {
  id: string;
  number: string;
  date: string;
  orderId: string;
  supplierId: string;
  items: ProcurementItem[];
  total: number;
  status: 'unpaid' | 'partially_paid' | 'paid';
}

export interface DeliveryNote {
  id: string;
  number: string;
  date: string;
  orderId: string;
  items: ProcurementItem[];
}

export interface Payment {
  id: string;
  date: string;
  amount: number;
  referenceId: string; // Invoice ID or Supplier ID
  method: string;
  description: string;
}

export const useProcurementStore = () => {
  // Actions
  const addPriceRequest = (req: PriceRequest) => {
    priceRequests.value.unshift(req);
  };

  const addProforma = (pf: Proforma) => {
    proformas.value.unshift(pf);
    const req = priceRequests.value.find(r => r.id === pf.id); 
    if (req) {
      req.status = 'responded';
      req.proformaId = pf.id;
    }
  };

  const createPOFromProforma = (proforma: Proforma) => {
    const po: PurchaseOrder = {
      id: `PO-${Date.now()}`,
      number: `BC-${Math.floor(Math.random() * 9000).toString().padStart(4, '0')}`,
      date: new Date().toISOString().split('T')[0],
      proformaId: proforma.id,
      supplierId: proforma.supplierId,
      items: proforma.items.map(i => ({ ...i })),
      total: proforma.total,
      status: 'ordered',
      label: proforma.label || 'Non spécifié'
    };
    purchaseOrders.value.unshift(po);
    proforma.status = 'converted';
    return po;
  };

  const recordInvoice = (inv: Invoice) => {
    invoices.value.unshift(inv);
  };

  const recordDelivery = (dn: DeliveryNote) => {
    deliveryNotes.value.unshift(dn);
  };

  const addPayment = (pay: Payment) => {
    payments.value.unshift(pay);
    const inv = invoices.value.find(i => i.id === pay.referenceId);
    if (inv) {
      inv.status = 'paid';
    }
  };

  return {
    priceRequests,
    proformas,
    purchaseOrders,
    invoices,
    deliveryNotes,
    payments,
    addPriceRequest,
    addProforma,
    createPOFromProforma,
    recordInvoice,
    recordDelivery,
    addPayment
  };
};
