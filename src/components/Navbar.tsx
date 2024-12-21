import { Library } from "@/icons/Library";
import { Equalizer } from "@/icons/Equalizer";
import { Search } from "@/icons/Search";
import { Menu } from "@/icons/Menu";
import { useStoreNavbar } from "@/stores/storeNavbar";

const nav = [
  { name: "library", icon: <Library /> },
  { name: "equalizer", icon: <Equalizer /> },
  { name: "search", icon: <Search /> },
  { name: "settings", icon: <Menu /> },
];

export const Navbar = () => {
  const { name, changeName } = useStoreNavbar();
  return (
    <nav className="bg-black text-gray-400 max-w-screen-md w-full rounded-full flex">
      {nav.map((item) => (
        <button
          key={item.name}
          onClick={() =>
            item.name === name ? changeName("") : changeName(item.name)
          }
          className={`py-2 w-full rounded-full grid place-content-center transition active:bg-neutral-800 ${
            item.name === name && "text-white"
          }`}
        >
          {item.icon}
        </button>
      ))}
    </nav>
  );
};
