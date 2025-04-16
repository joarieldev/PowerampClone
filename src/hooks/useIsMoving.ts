import { useStoreIsMove } from "@/stores/storeIsMove";
import { useStoreVisualizer } from "@/stores/storeVisualizer";

export const useIsMoving = () => {
  const visualizer = useStoreVisualizer((state) => state.visualizer);
  const isMoving = useStoreIsMove((state) => state.isMoving);
  const setIsMoving = useStoreIsMove((state) => state.setIsMoving);
  const timer = useStoreIsMove((state) => state.timer);
  const setTimer = useStoreIsMove((state) => state.setTimer);

  const getOpacity = () => {
    if (visualizer === "middle" && !isMoving) return "opacity-25";
    if (visualizer === "full" && !isMoving) return "opacity-0";
    return "";
  };

  const handleMove = () => {
    setIsMoving(true);
    if (timer) clearTimeout(timer);
    const auxTimer = setTimeout(() => {
      setIsMoving(false);
    }, 2000);
    setTimer(auxTimer);
  };

  const handlers = visualizer !== "none" ? { onMouseMove: handleMove } : {};
  return {
    getOpacity,
    handlers,
  }
}