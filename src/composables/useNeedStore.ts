import { reactive, computed } from 'vue';

export type NeedStatus = 'ouvert' | 'en_cours' | 'traité' | 'renvoyé' | 'rejeté';
export type NeedType = 'information' | 'infrastructure';
export type NeedSubtype = 'humaine' | 'materiel' | 'fourniture' | 'immobilier' | 'imateriel' | 'none';

export interface Need {
  id: string | number;
  title: string;
  description: string;
  targetDate: string;
  qty: number;
  regularity: 'ponctuel' | 'mensuel' | 'trimestriel' | 'annuel';
  type: NeedType;
  subtype: NeedSubtype;
  sourceDept: string;
  targetDept: string;
  status: NeedStatus;
  createdAt: number;
}

const state = reactive({
  needs: [] as Need[]
});

// Mock data for initial loading
const mockNeeds: Need[] = [
  {
    id: 1,
    title: 'Recrutement Designer',
    description: 'Besoin d\'un nouveau designer pour la campagne été.',
    targetDate: '2026-05-01',
    qty: 1,
    regularity: 'ponctuel',
    type: 'infrastructure',
    subtype: 'humaine',
    sourceDept: 'Marketing',
    targetDept: 'RH',
    status: 'ouvert',
    createdAt: Date.now() - 86400000
  },
  {
    id: 2,
    title: 'Logiciel Sage Cloud',
    description: 'Mise à jour des licences pour l\'équipe compta.',
    targetDate: '2026-04-15',
    qty: 5,
    regularity: 'annuel',
    type: 'infrastructure',
    subtype: 'materiel',
    sourceDept: 'Comptabilité',
    targetDept: 'RH',
    status: 'en_cours',
    createdAt: Date.now() - 172800000
  }
];

// Initialize with some mock data if empty
if (state.needs.length === 0) {
  state.needs = [...mockNeeds];
}

export function useNeedStore() {
  const addNeed = (need: Omit<Need, 'id' | 'status' | 'createdAt' | 'targetDept'>) => {
    const newNeed: Need = {
      ...need,
      id: Date.now(),
      status: 'ouvert',
      targetDept: 'RH', // All needs go to RH first as per user request
      createdAt: Date.now()
    };
    state.needs.unshift(newNeed);
  };

  const updateNeedStatus = (id: string | number, status: NeedStatus, targetDept?: string) => {
    const need = state.needs.find(n => n.id === id);
    if (need) {
      need.status = status;
      if (targetDept) {
        need.targetDept = targetDept;
      }
    }
  };

  const deleteNeed = (id: string | number) => {
    state.needs = state.needs.filter(n => n.id !== id);
  };

  const updateNeed = (id: string | number, updates: Partial<Need>) => {
    const index = state.needs.findIndex(n => n.id === id);
    if (index !== -1) {
      state.needs[index] = { ...state.needs[index], ...updates };
    }
  };

  const getNeedsBySource = (dept: string) => {
    return state.needs.filter(n => n.sourceDept === dept);
  };

  const getNeedsByTarget = (dept: string) => {
    return state.needs.filter(n => n.targetDept === dept);
  };

  const getAllNeeds = computed(() => state.needs);

  return {
    needs: getAllNeeds,
    addNeed,
    updateNeed,
    deleteNeed,
    updateNeedStatus,
    getNeedsBySource,
    getNeedsByTarget
  };
}
