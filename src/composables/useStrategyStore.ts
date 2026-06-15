import { reactive, computed } from 'vue';

export interface PotentialTarget {
  id: string | number;
  name: string;
  category: string;
  volume: number;
  ratio: number;
}

const state = reactive({
  potentialTargets: [] as PotentialTarget[]
});

export function useStrategyStore() {
  const addPotentialTarget = (target: PotentialTarget) => {
    if (!state.potentialTargets.find(t => t.id === target.id)) {
      state.potentialTargets.push(target);
    }
  };

  const removePotentialTarget = (id: string | number) => {
    const index = state.potentialTargets.findIndex(t => t.id === id);
    if (index !== -1) {
      state.potentialTargets.splice(index, 1);
    }
  };

  const isPotentialTarget = (id: string | number) => {
    return !!state.potentialTargets.find(t => t.id === id);
  };

  const potentialTargets = computed(() => state.potentialTargets);

  return {
    potentialTargets,
    addPotentialTarget,
    removePotentialTarget,
    isPotentialTarget
  };
}
