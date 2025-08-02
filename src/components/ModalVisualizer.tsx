import { useVisualizer } from "@/hooks/useVisualizer";
import { Check } from "@/icons/Check";
import { GraphicEq } from "@/icons/GraphicEq";
import { GraphicEq2 } from "@/icons/GraphicEq2";
import { GraphicEq3 } from "@/icons/GraphicEq3";
import { useStoreVisualizer } from "@/stores/storeVisualizer";

export const ModalVisualizer = () => {
  const visualizer = useStoreVisualizer((state) => state.visualizer);
  const handleVisualizer = useStoreVisualizer((state) => state.handleVisualizer);
  const { sendAnalyser, removeAnalyser } = useVisualizer();

  return (
    <ul className="w-[273px]">
      <li>
        <button className="flex gap-4 p-2 w-full active:bg-neutral-300 dark:active:bg-neutral-700 rounded-full" onClick={() => {handleVisualizer("none"); removeAnalyser();}}>
          <GraphicEq3 className="text-gray-500 dark:text-gray-400" />
          <p className="flex justify-between w-full">
            Deshabilitar visualización
            {visualizer === "none" && <Check />}
          </p>
        </button>
      </li>
      <li>
        <button className="flex gap-4 p-2 w-full active:bg-neutral-300 dark:active:bg-neutral-700 rounded-full" onClick={() => {handleVisualizer("middle"); sendAnalyser();}}>
          <GraphicEq2 />
          <p className="flex justify-between w-full">
            Difuminar controles
            {visualizer === "middle" && <Check />}
          </p>
        </button>
      </li>
      <li>
        <button className="flex gap-4 p-2 w-full active:bg-neutral-300 dark:active:bg-neutral-700 rounded-full" onClick={() => {handleVisualizer("full"); sendAnalyser();}}>
          <GraphicEq />
          <p className="flex justify-between w-full">
            Pantalla completa
            {visualizer === "full" && <Check />}
          </p>
        </button>
      </li>
    </ul>
  );
};
