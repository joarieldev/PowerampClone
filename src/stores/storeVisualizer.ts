import { create } from "zustand";

type Values = "none" | "middle" | "full";

interface State {
  visualizer: Values;
  handleVisualizer: (value: Values) => void;
}

export const useStoreVisualizer = create<State>()((set) => ({
  visualizer: "none",
  handleVisualizer: (value: Values) => set(() => ({ visualizer: value })),
}));