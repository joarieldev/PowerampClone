import { useTheme } from "@/hooks/useTheme";

export const Settings = () => {
  const { theme, handleToggle } = useTheme();

  return (
    <div className="w-full h-full">
      <h1 className="text-2xl font-medium pt-2 pb-3">Ajustes</h1>
      <ul className="p-4">
        <li className="flex justify-between">
          <p>Modo claro/oscuro</p>
          <button
            className="inline-flex items-center me-5 cursor-pointer"
            onClick={handleToggle}
          >
            <input
              type="checkbox"
              className="sr-only peer"
              checked={theme === "dark"}
              readOnly
            />
            <div className="relative w-11 h-6 rounded-full peer bg-neutral-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-neutral-400"></div>
          </button>
        </li>
      </ul>
    </div>
  );
};
