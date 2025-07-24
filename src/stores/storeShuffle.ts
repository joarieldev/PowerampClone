import type { Files } from "@/interfaces/Files";
import { create } from "zustand";

interface State {
  shuffle: boolean;
  shuffleList: Files[];
  setShuffle: () => void;
  setShuffleList: (files: Files[], currentIndex?: number | undefined) => void;
}

export const useStoreShuffle = create<State>((set) => ({
  shuffle: false,
  shuffleList: [],
  shuffleCurrentTrack: 0,
  setShuffle: () => set((state) => ({ shuffle: !state.shuffle })),
  setShuffleList: (files: Files[], currentIndex = 0) => {
    const shuffled = shuffleFiles(files, currentIndex);
    set({ shuffleList: shuffled });
  },
}));

const shuffleFiles = (array: Files[], currentIndex: number): Files[] => {
  const selected = array.find((item) => item.index === currentIndex);
  const rest = array.filter((item) => item.index !== currentIndex);

  const clonedSelected = selected ? { ...selected } : null;
  const clonedRest = rest.map((item) => ({ ...item }));

  for (let i = clonedRest.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [clonedRest[i], clonedRest[j]] = [clonedRest[j], clonedRest[i]];
  }

  const result = clonedSelected ? [clonedSelected, ...clonedRest] : [...clonedRest];

  result.forEach((item, i) => {
    item.index = i;
  });

  return result;
};

