import { create } from "zustand";

interface State {
  audioContext: AudioContext | null;
  elapsedTime: number;
  isPaused: boolean;
  duration: number;
  progressWave: number | null;
  sourceNode: MediaElementAudioSourceNode | null;
  analyserNode: AnalyserNode | null;
  gainNode: GainNode | null;
  volume: number;

  setAudioContext: (audioContext: AudioContext | null) => void;
  setElapsedTime: (time: number) => void;
  setIsPaused: (paused: boolean) => void;
  setDuration: (duration: number) => void;
  setProgressWave: (progressWave: number) => void;
  reset: () => void;
  setSourceNode: (sourceNode: MediaElementAudioSourceNode | null) => void;
  setAnalyserNode: (analyserNode: AnalyserNode | null) => void;
  setGainNode: (gainNode: GainNode | null) => void;
  setVolume: (volume: number) => void;
}

export const useStoreAudioContext = create<State>((set) => ({
  audioContext: null,
  elapsedTime: 0,
  isPaused: false,
  duration: 0,
  progressWave: null,
  sourceNode: null,
  analyserNode: null,
  gainNode: null,
  volume: -0.8,

  setAudioContext: (audioContext) => set({ audioContext: audioContext }),
  setElapsedTime: (time) => set({ elapsedTime: time }),
  setIsPaused: (paused) => set({ isPaused: paused }),
  setDuration: (duration) => set({ duration: duration }),
  setProgressWave: (progressWave) => set({ progressWave: progressWave }),
  reset: () => set({
    elapsedTime: 0,
    isPaused: false,
  }),
  setSourceNode: (sourceNode) => set({ sourceNode: sourceNode }),
  setAnalyserNode: (analyserNode) => set({ analyserNode: analyserNode }),
  setGainNode: (gainNode) => set({ gainNode: gainNode }),
  setVolume: (volume) => set({ volume: volume}),
}));
