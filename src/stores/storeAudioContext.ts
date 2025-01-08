import type { RefObject } from "react";
import { create } from "zustand";

interface State {
  audioContextRef: RefObject<AudioContext | null>;
  elapsedTime: number;
  isPaused: boolean;
  duration: number;
  progressWave: number | null;

  setElapsedTime: (time: number) => void;
  setIsPaused: (paused: boolean) => void;
  setDuration: (duration: number) => void;
  setProgressWave: (progressWave: number) => void;
  reset: () => void;
}

export const useStoreAudioContext = create<State>((set) => ({
  audioContextRef: { current: null },
  elapsedTime: 0,
  isPaused: false,
  duration: 0,
  progressWave: null,

  setElapsedTime: (time) => set({ elapsedTime: time }),
  setIsPaused: (paused) => set({ isPaused: paused }),
  setDuration: (duration) => set({ duration: duration }),
  setProgressWave: (progressWave) => set({ progressWave: progressWave }),
  reset: () => set({
    elapsedTime: 0,
    isPaused: false,
  }),

}));
