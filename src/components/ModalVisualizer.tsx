import { Check } from "@/icons/Check";
import { GraphicEq } from "@/icons/GraphicEq";
import { GraphicEq2 } from "@/icons/GraphicEq2";

export const ModalVisualizer = () => {
  return (
    <ul>
      <li>
        <button className="flex gap-4 p-2 w-full active:bg-neutral-700 rounded-full">
          <GraphicEq className="text-gray-400" />
          <p>Deshabilitar visualización</p>
          <Check />
        </button>
      </li>
      <li>
        <button className="flex gap-4 p-2 w-full active:bg-neutral-700 rounded-full">
          <GraphicEq2 />
          <p>Difuminar controles</p>
        </button>
      </li>
      <li>
        <button className="flex gap-4 p-2 w-full active:bg-neutral-700 rounded-full">
          <GraphicEq />
          <p>Pantalla completa</p>
        </button>
      </li>
    </ul>
  );
};
