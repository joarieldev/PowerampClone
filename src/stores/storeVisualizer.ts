import { create } from "zustand";

type Values = "none" | "middle" | "full";

interface State {
  visualizer: Values;
  handleModal: (value: Values) => void;
}

export const useStoreVisualizer = create<State>()((set) => ({
  visualizer: "none",
  handleModal: (value: Values) => set(() => ({ visualizer: value })),
}));