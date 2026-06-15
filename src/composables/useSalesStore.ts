import { ref } from 'vue';

export interface SalesItem {
  id: string;
  name: string;
  qty: number;
  unit: string;
  price?: number;
  total?: number;
}

export interface ClientQuoteRequest {
  id: string;
  date: string;
  clientId: string;
  items: SalesItem[];
  status: 'pending' | 'converted' | 'cancelled';
  proformaId?: string;
  label: string;
  customerRef?: string;
}

export interface ClientProforma {
  id: string;
  number: string;
  date: string;
  clientId: string;
  items: SalesItem[];
  total: number;
  status: 'pending' | 'converted' | 'rejected';
  label?: string;
  customerRef?: string;
}

export interface ClientOrder {
  id: string;
  number: string;
  date: string;
  proformaId: string;
  clientId: string;
  items: SalesItem[];
  total: number;
  status: 'confirmed' | 'delivered' | 'invoiced' | 'completed';
  label: string;
  customerRef?: string;
}

export interface SalesInvoice {
  id: string;
  number: string;
  date: string;
  orderId?: string;
  clientId: string;
  items: SalesItem[];
  total: number;
  status: 'unpaid' | 'partially_paid' | 'paid';
  financeApproved: boolean;
}

export interface DeliveryNote {
  id: string;
  number: string;
  date: string;
  orderId: string;
  items: SalesItem[];
  financeApproved: boolean;
  status: 'pending' | 'shipped' | 'delivered';
}

const quoteRequests = ref<ClientQuoteRequest[]>([]);
const proformas = ref<ClientProforma[]>([]);
const orders = ref<ClientOrder[]>([
  {
    id: 'CMD-1',
    number: 'BC-2024-0482',
    date: '2024-05-10',
    proformaId: 'PF-1',
    clientId: '1',
    items: [
      { id: '1', name: 'Macbook Pro 14" M3', qty: 2, unit: 'UNIT', price: 2499, total: 4998 },
      { id: '103', name: 'Manutention Portuaire Matadi', qty: 1, unit: 'FORFAIT', price: 850, total: 850 }
    ],
    total: 5848,
    status: 'confirmed',
    label: 'Équipement Bureau Kinshasa',
    customerRef: 'PO-AMANI-2024'
  },
  {
    id: 'CMD-2',
    number: 'BC-2024-0495',
    date: '2024-05-12',
    proformaId: 'PF-2',
    clientId: '2',
    items: [
      { id: '4', name: 'Ciment Sacs 50kg', qty: 100, unit: 'SAC', price: 85, total: 8500 },
      { id: '5', name: 'Farine Sac 25kg', qty: 50, unit: 'SAC', price: 45, total: 2250 },
      { id: '101', name: 'Transport Goma - Kinshasa', qty: 1, unit: 'FORFAIT', price: 4500, total: 4500 }
    ],
    total: 15250,
    status: 'delivered',
    label: 'Chantier Gombe Extension',
    customerRef: 'REF-BTP-99'
  },
  {
    id: 'CMD-3',
    number: 'BC-2024-0512',
    date: '2024-05-15',
    proformaId: 'PF-3',
    clientId: '3',
    items: [
      { id: '6', name: 'Électronique Diverse', qty: 5, unit: 'COLIS', price: 500, total: 2500 },
      { id: '1', name: 'Macbook Pro 14" M3', qty: 1, unit: 'UNIT', price: 2499, total: 2499 },
      { id: '105', name: 'Assurance Marchandises', qty: 1, unit: 'FORFAIT', price: 0, total: 38 }
    ],
    total: 5037,
    status: 'confirmed',
    label: 'Maintenance IT - Amani Corp',
    customerRef: 'AM-IT-2024'
  },
  {
    id: 'CMD-4',
    number: 'BC-2024-0530',
    date: '2024-05-18',
    proformaId: 'PF-4',
    clientId: '1',
    items: [
      { id: '201', name: 'GRUE LIEBHERR LTM 11200', qty: 3, unit: 'JOUR', price: 1500, total: 4500 },
      { id: '202', name: 'CAMION VOLVO FH16 - LOG-01', qty: 5, unit: 'JOUR', price: 450, total: 2250 },
      { id: '102', name: 'Formalités Importation Lufu', qty: 1, unit: 'FORFAIT', price: 1200, total: 1200 }
    ],
    total: 7950,
    status: 'confirmed',
    label: 'Location Engins - Jean Dupont',
    customerRef: 'REF-LOC-001'
  },
  {
    id: 'CMD-5',
    number: 'BC-2024-0545',
    date: '2024-05-20',
    proformaId: 'PF-5',
    clientId: '3',
    items: [
      { id: '203', name: 'ENTREPÔT GOMBE 500m²', qty: 1, unit: 'MOIS', price: 2500, total: 2500 },
      { id: '104', name: 'Transport Mombasa - Goma', qty: 2, unit: 'FORFAIT', price: 3500, total: 7000 }
    ],
    total: 9500,
    status: 'invoiced',
    label: 'Stockage & Transit - Amani Corp',
    customerRef: 'AM-LOG-2024'
  }
]);
const invoices = ref<SalesInvoice[]>([
  {
    id: 'FAC-1',
    number: 'FAC-2024-102',
    date: '2024-05-14',
    orderId: 'CMD-1',
    clientId: 'CLI-001',
    items: [{ id: '1', name: 'Macbook Pro 14"', qty: 2, unit: 'UNIT', price: 2499, total: 4998 }],
    total: 4998,
    status: 'paid',
    financeApproved: true
  }
]);
const deliveryNotes = ref<DeliveryNote[]>([]);

export const useSalesStore = () => {
  const addQuoteRequest = (req: ClientQuoteRequest) => {
    quoteRequests.value.unshift(req);
  };

  const addProforma = (pf: ClientProforma) => {
    proformas.value.unshift(pf);
    const req = quoteRequests.value.find(r => r.id === pf.id);
    if (req) {
      req.status = 'converted';
      req.proformaId = pf.id;
    }
  };

  const createOrderFromProforma = (pf: ClientProforma) => {
    const order: ClientOrder = {
      id: `CO-${Date.now()}`,
      number: `CMD-${Math.floor(Math.random() * 9000).toString().padStart(4, '0')}`,
      date: new Date().toISOString().split('T')[0],
      proformaId: pf.id,
      clientId: pf.clientId,
      items: pf.items.map(i => ({ ...i })),
      total: pf.total,
      status: 'confirmed',
      label: pf.label || 'Commande Client',
      customerRef: pf.customerRef // Carry over customer BC if available
    };
    orders.value.unshift(order);
    pf.status = 'converted';
    return order;
  };

  const generateDeliveryNote = (order: ClientOrder) => {
    const dn: DeliveryNote = {
      id: `DN-${Date.now()}`,
      number: `BL-${Math.floor(Math.random() * 9000).toString().padStart(4, '0')}`,
      date: new Date().toISOString().split('T')[0],
      orderId: order.id,
      items: order.items.map(i => ({ ...i })),
      financeApproved: false,
      status: 'pending'
    };
    deliveryNotes.value.unshift(dn);
    order.status = 'delivered';
    return dn;
  };

  const approveForDelivery = (docId: string, type: 'invoice' | 'bl') => {
    if (type === 'invoice') {
      const inv = invoices.value.find(i => i.id === docId);
      if (inv) inv.financeApproved = true;
    } else {
      const bl = deliveryNotes.value.find(b => b.id === docId);
      if (bl) bl.financeApproved = true;
    }
  };

  const generateInvoice = (order?: ClientOrder, standaloneItems?: SalesItem[], clientId?: string) => {
    const inv: SalesInvoice = {
      id: `INV-${Date.now()}`,
      number: `FAC-${Math.floor(Math.random() * 9000).toString().padStart(4, '0')}`,
      date: new Date().toISOString().split('T')[0],
      orderId: order?.id,
      clientId: order?.clientId || clientId || 'CLIENT-GENERIC',
      items: order ? order.items.map(i => ({ ...i })) : (standaloneItems || []),
      total: order ? order.total : (standaloneItems?.reduce((sum, i) => sum + ((i.price || 0) * i.qty), 0) || 0),
      status: 'unpaid',
      financeApproved: false
    };
    invoices.value.unshift(inv);
    if (order) order.status = 'invoiced';
    return inv;
  };

  return {
    quoteRequests,
    proformas,
    orders,
    invoices,
    deliveryNotes,
    addQuoteRequest,
    addProforma,
    createOrderFromProforma,
    generateDeliveryNote,
    generateInvoice,
    approveForDelivery
  };
};
