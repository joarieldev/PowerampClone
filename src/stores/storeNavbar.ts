import { create } from 'zustand';

interface State {
  name: string
  changeName: (name: string) => void
}

export const useStoreNavbar = create<State>((set) => ({
  name: '',
  changeName: (name: string) => set({ name }),
  // increment: () => set((state) => ({ count: state.count + 1 })),
  // decrement: () => set((state) => ({ count: state.count - 1 })),
}))
