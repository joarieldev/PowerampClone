import { ChevronDown } from "@/icons/ChevronDown";
import { GraphicEq } from "../icons/GraphicEq";
import { useState } from "react";
import { X } from "@/icons/X";
import { useStoreVisualizer } from "@/stores/storeVisualizer";

export const ToggleVisualizer = () => {
  const [showList, setShowList] = useState(false);
  const { visualizer } = useStoreVisualizer();

  return (
    <div className={`relative ${visualizer === "none" ? "hidden" : ""}`}>
      <button
        className="absolute bg-neutral-900/50 rounded-full flex justify-between items-center transition active:bg-neutral-800/50 py-2 px-5 w-full"
        onClick={() => setShowList(!showList)}
      >
        <div className="flex gap-2 items-center">
          <GraphicEq />
          <span>Visualizador</span>
        </div>
        {showList ? <X /> : <ChevronDown />}
      </button>
      <div
        className={`${
          showList ? "absolute" : "hidden"
        } top-11 z-10 bg-neutral-900/50 rounded-2xl py-1 w-full`}
      >
        <ul>
          <li className="active:bg-neutral-700/20 rounded-full py-1 px-5">
            Visulizer 1
          </li>
          <li className="active:bg-neutral-700/20 rounded-full py-1 px-5">
            Visulizer 2
          </li>
          <li className="active:bg-neutral-700/20 rounded-full py-1 px-5">
            Visulizer 3
          </li>
        </ul>
      </div>
    </div>
  );
};
