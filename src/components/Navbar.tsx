import { Library } from "@/icons/Library";
import { Equalizer } from "@/icons/Equalizer";
import { Search } from "@/icons/Search";
import { Menu } from "@/icons/Menu";
import { useStoreNavbar } from "@/stores/storeNavbar";
import { useIsMoving } from "@/hooks/useIsMoving";
import { useEffect } from "react";
import { useTheme } from "@/hooks/useTheme";

const nav = [
  { name: "library", icon: <Library /> },
  { name: "equalizer", icon: <Equalizer /> },
  { name: "search", icon: <Search /> },
  { name: "settings", icon: <Menu /> },
];

export const Navbar = () => {
  const name = useStoreNavbar((state) => state.name);
  const changeName = useStoreNavbar((state) => state.changeName);
  const { getOpacity, handlers } = useIsMoving();
  const { updateTheme } = useTheme();

  useEffect(() => {
    updateTheme();
  }, []);

  return (
    <nav
      className={`bg-white dark:bg-neutral-900/90 text-gray-400 w-full rounded-full flex ${getOpacity()} border border-gray-300 dark:border-neutral-900`}
      {...handlers}
    >
      {nav.map((item) => (
        <button
          key={item.name}
          onClick={() =>
            item.name === name ? changeName("") : changeName(item.name)
          }
          className={`py-2 w-full rounded-full grid place-content-center transition active:bg-neutral-300 dark:active:bg-neutral-800 ${
            item.name === name && "text-black dark:text-white"
          }`}
        >
          {item.icon}
        </button>
      ))}
    </nav>
  );
};
