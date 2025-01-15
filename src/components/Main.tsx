import { useStoreTrack } from "@/stores/storeTrack";
import bgcover from "@/assets/bg-caratula.webp";
import { PlayerSettings } from "./PlayerSettings";
import { PlayerButtons } from "./PlayerButtons";

export const Main = () => {
  const { track } = useStoreTrack();

  return (
    <div className="text-white w-full grid grid-rows-[1fr,auto,1fr] h-full">
      <article className="flex flex-col justify-center items-center">
        <div className="w-full sm:max-w-96 ">
          <img
            src={track?.metadata.cover ? track.metadata.cover : bgcover.src}
            alt="caratula"
            className="object-cover size-full rounded-2xl"
          />
        </div>
      </article>
      <article>
        <div className="flex flex-col justify-center items-center py-2 gap-0.5">
          <h1 className="text-xl font-bold rounded-full bg-neutral-900/50 py-1 px-3 truncate text-clip max-w-72">
            {track ? track.metadata.title : "-"}
          </h1>
          <h2 className="rounded-full bg-neutral-900/50 py-1 px-3 truncate text-clip max-w-72">
            {track ? track.metadata.artist : "-"}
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
