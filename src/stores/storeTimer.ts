import { create } from "zustand";

interface State {
  time: number;
  timer: number | null
  timerActive: boolean;
  secondsLeft: number;
  setTime: (time: number) => void;
  setTimer: (timer: number | null) => void;
  setTimerActive: (active: boolean) => void;
  setSecondsLeft: (seconds: number) => void;
}

export const useStoreTime = create<State>((set) => ({
  time: 0,
  timer: null,
  timerActive: false,
  secondsLeft: 0,
  setTime: (time) => set({ time }),
  setTimer: (timer) => set({ timer }),
  setTimerActive: (active) => set({ timerActive: active }),
  setSecondsLeft: (seconds) => set({ secondsLeft: seconds }),
}));
