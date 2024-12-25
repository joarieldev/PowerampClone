import { create } from "zustand";

interface State {
  audioContextRef: React.RefObject<AudioContext | null>;
  gainNodeRef: React.RefObject<GainNode | null>;
  sourceRef: React.RefObject<AudioBufferSourceNode | null>;
  onendedRef: React.RefObject<any | null>;
}

export const useAudioContext = create<State>((set) => ({
  audioContextRef: { current: null },
  gainNodeRef: { current: null },
  sourceRef: { current: null },
  onendedRef: { current: null },
}));
