import { useStoreNavbar } from "@/stores/storeNavbar";
import { Library } from "./Library";
import { Equalizer } from "./Equalizer";
import { Main } from "./Main";
import { Search } from "./Search";
import { Settings } from "./Settings";
import { Upload } from "./Upload";
import { BgCover } from "./BgCover";
import { useStoreVisualizer } from "@/stores/storeVisualizer";
import { BgVisualizer } from "./BgVisualizer";

export const Windows = () => {
  const { name } = useStoreNavbar();
  const { visualizer } = useStoreVisualizer();

  return (
    <>
      {
        visualizer === "none" ? (
          <BgCover />
        ):(
          <BgVisualizer />
        )
      }
      {name === "" && <Main />}
      {name === "library" && <Library />}
      {name === "equalizer" && <Equalizer />}
      {name === "search" && <Search />}
      {name === "settings" && <Settings />}
      <Upload />
    </>
  );
};
