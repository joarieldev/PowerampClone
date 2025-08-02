import { useStoreTheme } from "@/stores/storeTheme";

export const useTheme = () => {
  const theme = useStoreTheme((state) => state.theme);
  const toggleTheme = useStoreTheme((state) => state.toggleTheme);

  const setDocumentClass = (isDark: boolean) => {
    document.documentElement.classList[isDark ? "add" : "remove"]("dark");
  };

  const handleToggle = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    if (typeof window !== "undefined") {
      localStorage.setItem("theme", newTheme);
    }
    setDocumentClass(newTheme === "dark");
    toggleTheme(newTheme);
  };

  const getInitialTheme = (): "light" | "dark" => {
    if (typeof window === "undefined") return "light";
    const stored = localStorage.getItem("theme");
    if (stored === "dark" || stored === "light") return stored;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  };

  const updateTheme = () => {
    const preferred = getInitialTheme();
    setDocumentClass(preferred === "dark");
    toggleTheme(preferred);
  };

  return {
    theme,
    handleToggle,
    updateTheme,
  };
}