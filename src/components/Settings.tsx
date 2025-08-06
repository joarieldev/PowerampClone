import { useTheme } from "@/hooks/useTheme";
import { About } from "./About";
import { useState } from "react";

export const Settings = () => {
  const { theme, handleToggle } = useTheme();
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  return (
    <>
      <div className="w-full h-full">
        <h1 className="text-2xl font-medium pt-2 pb-3">Ajustes</h1>
        <ul>
          <li
            className="flex justify-between active:bg-neutral-300 dark:active:bg-neutral-800 py-2 px-4"
            onClick={handleToggle}
          >
            <p>Modo claro/oscuro</p>
            <button className="inline-flex items-center me-5">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={theme === "dark"}
                readOnly
              />
              <div className="relative w-11 h-6 rounded-full peer bg-neutral-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-neutral-400"></div>
            </button>
          </li>
          <li
            className="active:bg-neutral-300 dark:active:bg-neutral-800 py-2 px-4"
            onClick={() => setIsAboutOpen(true)}
          >
            <p>Acerca de</p>
          </li>
        </ul>
      </div>
      {isAboutOpen && <About setAboutOpen={setIsAboutOpen} btn={false} />}
    </>
  );
};
