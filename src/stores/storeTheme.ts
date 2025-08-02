import { create } from "zustand";

type Theme = "light" | "dark";

interface State {
  theme: Theme;
  toggleTheme: (theme: Theme) => void;
}

export const useStoreTheme = create<State>((set) => ({
  theme: "light",
  toggleTheme: (value: Theme) => set({
    theme: value
  }),
}));
