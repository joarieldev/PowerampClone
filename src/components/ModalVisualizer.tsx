import { Check } from "@/icons/Check";
import { GraphicEq } from "@/icons/GraphicEq";
import { GraphicEq2 } from "@/icons/GraphicEq2";
import { useStoreVisualizer } from "@/stores/storeVisualizer";

export const ModalVisualizer = () => {
  const { visualizer, handleModal } = useStoreVisualizer();

  return (
    <ul className="w-[273px]">
      <li>
        <button className="flex gap-4 p-2 w-full active:bg-neutral-700 rounded-full" onClick={() => handleModal("none")}>
          <GraphicEq className="text-gray-400" />
          <p className="flex justify-between w-full">
            Deshabilitar visualización
            {visualizer === "none" && <Check />}
          </p>
        </button>
      </li>
      <li>
        <button className="flex gap-4 p-2 w-full active:bg-neutral-700 rounded-full" onClick={() => handleModal("middle")}>
          <GraphicEq2 />
          <p className="flex justify-between w-full">
            Difuminar controles
            {visualizer === "middle" && <Check />}
          </p>
        </button>
      </li>
      <li>
        <button className="flex gap-4 p-2 w-full active:bg-neutral-700 rounded-full" onClick={() => handleModal("full")}>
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
