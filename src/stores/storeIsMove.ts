import { create } from "zustand";

interface State {
  isMoving: boolean;
  timer: number | null;
  setIsMoving: (isMoving: boolean) => void;
  setTimer: (timer: number | null) => void;
}

export const useStoreIsMove = create<State>((set) => ({
  isMoving: false,
  timer: null,
  setIsMoving: (isMoving: boolean) => set({ isMoving }),
  setTimer: (timer: number | null) => set({ timer }),
}));
