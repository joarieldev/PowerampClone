import type { Files } from "@/interfaces/Files";
import { create } from "zustand";

interface State {
  track: Files | null;
  addTrack: (track: Files) => void;
}

export const useStoreTrack = create<State>((set) => ({
  track: null,
  addTrack: (track: Files) => set({ track }),
}));
