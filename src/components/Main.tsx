import { Play } from "@/icons/Play";
import { TrackNext } from "@/icons/TrackNext";
import { TrackPrev } from "@/icons/TrackPrev";
// import ButtonTrack from "@/components/ButtonTrack.astro";
// import ButtonOp from "@/components/ButtonOp.astro";
import { GraphicEq } from "@/icons/GraphicEq";
import { Clock } from "@/icons/Clock";
import { ArrowRotate } from "@/icons/ArrowRotate";
import { ArrowShuffle } from "@/icons/ArrowShuffle";

export const Main = () => {
  return (
    <div className="text-white max-w-screen-md w-full grid grid-rows-[1fr,1fr] h-full rounded-lg">
      <article className="flex justify-center items-center">
        <div className="sm:w-full sm:max-w-96">
          <img
            src="/src/assets/bg-caratula.webp"
            alt="caratula"
            className="object-cover size-full rounded-2xl"
          />
        </div>
      </article>
      <article className="flex justify-center items-center">
        <div className="flex flex-col w-full">
          <div className="flex flex-col justify-center items-center py-4 gap-0.5">
            <h1 className="text-xl font-bold rounded-full bg-black/50 py-1 px-3">
              Titulo
            </h1>
            <h2 className="rounded-full bg-black/50 py-1 px-3">Artista</h2>
          </div>
          <div className="flex justify-between items-center text-gray-300">
            <div className="flex gap-2">
              <button className="bg-black/50 rounded-full grid place-content-center transition active:bg-neutral-800/50 py-1 px-5">
                <GraphicEq />
              </button>
              <button className="bg-black/50 rounded-full grid place-content-center transition active:bg-neutral-800/50 py-1 px-5">
                <Clock />
              </button>
            </div>
            <span className="px-2 bg-black/50 rounded-full py-0.5 text-sm">
              3/42
            </span>
            <div className="flex gap-2">
              <button className="bg-black/50 rounded-full grid place-content-center transition active:bg-neutral-800/50 py-1 px-5">
                <ArrowRotate />
              </button>
              <button className="bg-black/50 rounded-full grid place-content-center transition active:bg-neutral-800/50 py-1 px-5">
                <ArrowShuffle />
              </button>
            </div>
          </div>
          <div className="flex justify-center items-center gap-1 py-5 sm:py-20">
            <button className="rounded-full bg-black grid place-content-center transition active:bg-neutral-800 size-14">
              <TrackPrev className="size-8" />
            </button>
            <button className="rounded-full bg-black grid place-content-center transition active:bg-neutral-800 size-20">
              <Play className="size-12" />
            </button>
            <button className="rounded-full bg-black grid place-content-center transition active:bg-neutral-800 size-14">
              <TrackNext className="size-8" />
            </button>
          </div>
          <div className="flex justify-between">
            <span className="px-2 bg-black rounded-full py-0.5 text-sm font-medium">
              0:00
            </span>
            <span className="px-2 bg-black rounded-full py-0.5 text-sm font-medium">
              3:40
            </span>
          </div>
        </div>
      </article>
    </div>
  );
};
