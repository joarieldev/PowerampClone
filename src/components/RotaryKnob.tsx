import { useVolume } from "@/hooks/useVolume";
import { useRef, useState } from "react";

interface Props {
  txt: string;
  size?: number;
  perc?: number;
  angle?: number;
}

export const RotaryKnob = ({ txt, size, perc, angle = 0 }: Props) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [percentage, setPercentage] = useState(perc || 0);

  const { volumeControl } = useVolume();

  const handleMouseDown = () => {
    setIsDragging(true);
  };

  const handleMouseMove = (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>
  ) => {
    if (isDragging && cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      const cardCenter = {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      };

      const cursorPosition = {
        x: event.clientX - cardCenter.x,
        y: event.clientY - cardCenter.y,
      };

      let calculatedAngle =
        Math.atan2(cursorPosition.y, cursorPosition.x) * (180 / Math.PI);
      if (calculatedAngle < 0) {
        calculatedAngle += 360;
      }
      calculatedAngle = (calculatedAngle + 180) % 360;

      if (calculatedAngle <= 180 && calculatedAngle >= 0) {
        const percentage = Math.round((calculatedAngle / 180) * 100);
        setPercentage(percentage);
        if (txt === "Volumen") {
          const converted = percentage === 100 ? 1 : -(100 - percentage) / 100;
          volumeControl(converted);
        }
        cardRef.current.style.transform = `rotate(${calculatedAngle}deg)`;
        if (progressRef.current) {
          progressRef.current.style.transform = `rotate(${calculatedAngle}deg)`;
        }
      }
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <div className="flex flex-col gap-2 items-center">
      <div className="relative size-40" style={{ width: size, height: size }}>
        <div
          ref={cardRef}
          style={{ transform: `rotate(${angle}deg)` }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          className="size-full bg-white dark:bg-black flex justify-start items-center rounded-full relative border-4 border-gray-500 p-2 ring-4 ring-white dark:ring-black"
        >
          <span className="w-4 h-2 bg-black dark:bg-white rounded pointer-events-none"></span>
        </div>
        <div className="absolute -inset-2 bg-[conic-gradient(rgba(0,0,255,0)_0deg_90deg,white_90deg_270deg,rgba(0,0,255,0)_270deg_360deg)]  dark:bg-[conic-gradient(rgba(0,0,255,0)_0deg_90deg,black_90deg_270deg,rgba(0,0,255,0)_270deg_360deg)] rounded-full -z-[9]"></div>
        <div
          ref={progressRef}
          style={{ transform: `rotate(${angle}deg)` }}
          className="absolute -inset-2 bg-[conic-gradient(white_0deg_90deg,rgba(0,255,115)_90deg_270deg,white_270deg_360deg)] dark:bg-[conic-gradient(black_0deg_90deg,rgba(0,255,115)_90deg_270deg,black_270deg_360deg)] rounded-full -z-[10]"
        ></div>
      </div>
      <div className="flex flex-col items-center">
        <p>{txt}</p>
        <p className="text-gray-800 dark:text-gray-400 text-sm">{percentage}%</p>
      </div>
    </div>
  );
};
