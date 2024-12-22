import { create } from "zustand";

interface State {
  name: string;
  changeName: (name: string) => void;
}

export const useStoreNavbar = create<State>((set) => ({
  name: "",
  changeName: (name: string) => set({ name }),
}));
