import { ChevronDown } from "@/icons/ChevronDown";
import { GraphicEq } from "../icons/GraphicEq";
import { useState } from "react";
import { X } from "@/icons/X";
import { useStoreVisualizer } from "@/stores/storeVisualizer";
import { useStoreChooseVisualizer } from "@/stores/storeChooseVisualizer";

export const ToggleVisualizer = () => {
  const [showList, setShowList] = useState(false);
  const { visualizer } = useStoreVisualizer();
  const { handleMode, mode } = useStoreChooseVisualizer();

  return (
    <div className={`relative ${visualizer === "none" ? "hidden" : ""}`}>
      <button
        className="absolute bg-neutral-200/50 dark:bg-neutral-900/50 rounded-full flex justify-between items-center transition active:bg-neutral-300/50 dark:active:bg-neutral-800/50 py-2 px-5 w-full"
        onClick={() => setShowList(!showList)}
      >
        <div className="flex gap-2 items-center">
          <GraphicEq />
          <span>{mode}</span>
        </div>
        {showList ? <X /> : <ChevronDown />}
      </button>
      <div
        className={`${
          showList ? "absolute" : "hidden"
        } top-11 z-10 bg-neutral-200/50 dark:bg-neutral-900/50 rounded-2xl py-1 w-full`}
      >
        <ul>
          <li
            onClick={() => handleMode("line-wave")}
            className="active:bg-neutral-400/20 dark:active:bg-neutral-700/20 rounded-full py-1 px-5"
          >
            line-wave
          </li>
          <li
            onClick={() => handleMode("line-wave-chill")}
            className="active:bg-neutral-400/20 dark:active:bg-neutral-700/20 rounded-full py-1 px-5"
          >
            line-wave-chill
          </li>
          <li
            onClick={() => handleMode("spectrum-center")}
            className="active:bg-neutral-400/20 dark:active:bg-neutral-700/20 rounded-full py-1 px-5"
          >
            spectrum-center
          </li>
          <li
            onClick={() => handleMode("spectrum-plain")}
            className="active:bg-neutral-400/20 dark:active:bg-neutral-700/20 rounded-full py-1 px-5"
          >
            spectrum-plain
          </li>
          <li
            onClick={() => handleMode("spectrum-wide")}
            className="active:bg-neutral-400/20 dark:active:bg-neutral-700/20 rounded-full py-1 px-5"
          >
            spectrum-wide
          </li>
          <li
            onClick={() => handleMode("circle-spectrum")}
            className="active:bg-neutral-400/20 dark:active:bg-neutral-700/20 rounded-full py-1 px-5"
          >
            circle-spectrum
          </li>
          <li
            onClick={() => handleMode("circle-spectrum-spring")}
            className="active:bg-neutral-400/20 dark:active:bg-neutral-700/20 rounded-full py-1 px-5"
          >
            circle-spectrum-spring
          </li>
        </ul>
      </div>
    </div>
  );
};
