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

  setStartTime: (time: number) => void;
  setElapsedTime: (time: number) => void;
  setIsPaused: (paused: boolean) => void;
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

  setStartTime: (time) => set({ startTime: time }),
  setElapsedTime: (time) => set({ elapsedTime: time }),
  setIsPaused: (paused) => set({ isPaused: paused }),
  reset: () => set({
    startTime: 0,
    elapsedTime: 0,
    isPaused: false,
  }),

}));
