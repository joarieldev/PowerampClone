import { create } from "zustand";

interface State {
  wave: number[];
  addWave: (wave: number[]) => void;
}

export const useStoreDrawWave = create<State>((set) => ({
  wave: Array(80).fill(5),
  addWave: (wave: number[]) => set({ wave }),
}));
