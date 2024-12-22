import type { Files } from "@/interfaces/Files";
import { create } from "zustand";

interface State {
  files: Files[];
  addFiles: (files: Files[]) => void;
}

export const useStoreFiles = create<State>((set) => ({
  files: [],
  addFiles: (files: Files[]) => set((state) => ({ files: [...state.files, ...files] })),
}));
