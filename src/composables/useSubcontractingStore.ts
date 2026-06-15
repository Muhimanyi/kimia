import { ref } from 'vue';

export interface SubcontractingService {
  id: string;
  name: string;
  priceEstimate?: number;
  description?: string;
}

export interface Subcontractor {
  id: string;
  name: string;
  city: string;
  services: SubcontractingService[];
  modalities: string;
  contact: string;
  status: 'actif' | 'inactif';
  rating: number; // 0 to 5
  contractFile?: string;
}

const subcontractors = ref<Subcontractor[]>([]);

export const useSubcontractingStore = () => {
  const addSubcontractor = (sub: Subcontractor) => {
    subcontractors.value.unshift(sub);
  };

  const updateSubcontractor = (id: string, updates: Partial<Subcontractor>) => {
    const index = subcontractors.value.findIndex(s => s.id === id);
    if (index !== -1) {
      subcontractors.value[index] = { ...subcontractors.value[index], ...updates };
    }
  };

  const deleteSubcontractor = (id: string) => {
    subcontractors.value = subcontractors.value.filter(s => s.id !== id);
  };

  const toggleStatus = (id: string) => {
    const sub = subcontractors.value.find(s => s.id === id);
    if (sub) {
      sub.status = sub.status === 'actif' ? 'inactif' : 'actif';
    }
  };

  return {
    subcontractors,
    addSubcontractor,
    updateSubcontractor,
    deleteSubcontractor,
    toggleStatus
  };
};
