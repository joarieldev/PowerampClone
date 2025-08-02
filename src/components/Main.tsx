import { useStoreTrack } from "@/stores/storeTrack";
import bgcover from "@/assets/bg-caratula.webp";
import { PlayerSettings } from "./PlayerSettings";
import { PlayerButtons } from "./PlayerButtons";
import { ToggleVisualizer } from "./ToggleVisualizer";
import { useIsMoving } from "@/hooks/useIsMoving";

export const Main = () => {
  const track = useStoreTrack((state) => state.track);
  const { getOpacity, handlers } = useIsMoving();

  return (
    <div
      className={`text-black dark:text-white w-full grid grid-rows-[auto,1fr] sm:grid-rows-[1fr,auto] h-full 
      ${getOpacity()}`}
      {...handlers}
    >
      <article className="flex flex-col justify-around">
        <ToggleVisualizer />
        <div className="flex justify-center items-center h-96 sm:h-full">
          <div className="w-full sm:max-w-44 2xl:max-w-96">
            <img
              src={track?.metadata.cover ?? bgcover.src}
              alt="caratula"
              className="object-contain size-full rounded-2xl"
            />
          </div>
        </div>
        <div className="flex flex-col justify-center items-center py-2 gap-0.5">
          <h1 className="text-xl font-bold rounded-full bg-neutral-200/50 dark:bg-neutral-900/50 py-1 px-3 truncate text-clip max-w-72">
            {track?.metadata.title ?? "-"}
          </h1>
          <h2 className="rounded-full bg-neutral-200/50 dark:bg-neutral-900/50 py-1 px-3 truncate text-clip max-w-72">
            {track?.metadata.artist ?? "-"}
          </h2>
        </div>
      </article>
      <article className="flex justify-center items-center">
        <div className="flex flex-col w-full">
          <PlayerSettings />
          <PlayerButtons />
        </div>
      </article>
    </div>
  );
};
