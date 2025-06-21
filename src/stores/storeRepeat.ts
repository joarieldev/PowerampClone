import { create } from "zustand";

interface State {
  repeat: boolean;
  setRepeat: () => void;
}

export const useStoreRepeat = create<State>((set) => ({
  repeat: false,
  setRepeat: () => set((state) => ({ repeat: !state.repeat}))
}));
