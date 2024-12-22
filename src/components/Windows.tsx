import { useStoreNavbar } from "@/stores/storeNavbar";
import { Library } from "./Library";
import { Equalizer } from "./Equalizer";
import { Main } from "./Main";
import { Search } from "./Search";
import { Settings } from "./Settings";
import { Upload } from "./Upload";

export const Windows = () => {
  const { name } = useStoreNavbar();
  return (
    <>
      {name === "" && <Main />}
      {name === "library" && <Library />}
      {name === "equalizer" && <Equalizer />}
      {name === "search" && <Search />}
      {name === "settings" && <Settings />}
      <Upload />
    </>
  );
};
