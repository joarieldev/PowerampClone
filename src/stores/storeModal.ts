import { create } from "zustand";

interface State {
  isModal: boolean;
  handleModal: () => void;
}

export const useModal = create<State>()((set) => ({
  isModal: false,
  handleModal: () => set((state) => ({ isModal: !state.isModal })),
}));