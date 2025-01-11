import { Clock } from "@/icons/Clock";
import { useState } from "react";

export const ModalTimer = () => {
  const [time, setTime] = useState(0);

  const handleWheel = (e: React.WheelEvent<HTMLInputElement>) => {
    const step = 5
    setTime((prevTime) => {
      const newTime = e.deltaY < 0 ? prevTime + step : prevTime - step
      return Math.max(0, Math.min(120, newTime))
    })
  }

  return (
    <div className="px-2 space-y-3">
      <p className="flex gap-2">
        <Clock className="text-neutral-400" />
        <span>Temporizador: deshabilitado</span>
      </p>
      <p className="text-center">
        {time === 0 ? "Deshabilitado" : `${time} min`}
      </p>
      <input
        type="range"
        min={0}
        max={120}
        value={time}
        step={5}
        onChange={(e) => setTime(Number(e.target.value))}
        onWheel={handleWheel}
        className="accent-white w-full"
      />
      <div className="flex justify-between gap-3">
        <button className="active:bg-neutral-700 py-1 px-3">Restablecer</button>
        <button className="active:bg-neutral-700 py-1 px-3">Cancelar</button>
        <button className="active:bg-neutral-700 py-1 px-3">OK</button>
      </div>
    </div>
  );
};
