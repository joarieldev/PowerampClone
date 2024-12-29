import type { RefObject } from "react";
import { create } from "zustand";

interface State {
  audioContextRef: RefObject<AudioContext | null>;
  gainNodeRef: RefObject<GainNode | null>;
  sourceRef: RefObject<AudioBufferSourceNode | null>;
  onendedRef: RefObject<any | null>;
  startTime: number;
  elapsedTime: number;
  isPaused: boolean;
  duration: number;
  progressWave: number | null;

  setStartTime: (time: number) => void;
  setElapsedTime: (time: number) => void;
  setIsPaused: (paused: boolean) => void;
  setDuration: (duration: number) => void;
  setProgressWave: (progressWave: number) => void;
  reset: () => void;
}

export const useStoreAudioContext = create<State>((set) => ({
  audioContextRef: { current: null },
  gainNodeRef: { current: null },
  sourceRef: { current: null },
  onendedRef: { current: null },
  startTime: 0,
  elapsedTime: 0,
  isPaused: false,
  duration: 0,
  progressWave: null,

  setStartTime: (time) => set({ startTime: time }),
  setElapsedTime: (time) => set({ elapsedTime: time }),
  setIsPaused: (paused) => set({ isPaused: paused }),
  setDuration: (duration) => set({ duration: duration }),
  setProgressWave: (progressWave) => set({ progressWave: progressWave }),
  reset: () => set({
    startTime: 0,
    elapsedTime: 0,
    isPaused: false,
  }),

}));
