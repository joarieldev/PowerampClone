import { Play } from "@/icons/Play";
import { TrackNext } from "@/icons/TrackNext";
import { TrackPrev } from "@/icons/TrackPrev";
import { GraphicEq } from "@/icons/GraphicEq";
import { Clock } from "@/icons/Clock";
import { ArrowRotate } from "@/icons/ArrowRotate";
import { ArrowShuffle } from "@/icons/ArrowShuffle";
import { useStoreTrack } from "@/stores/storeTrack";
import bgcover from "@/assets/bg-caratula.webp";
import { usePlayAudio } from "@/hooks/usePlayAudio";
import { Pause } from "@/icons/Pause";
import { useStoreFiles } from "@/stores/storeFiles";
import { useStoreDrawWave } from "@/stores/storeDrawWave";
import { useModal } from "@/stores/storeModal";
import { Modal } from "./Modal";
import { useState } from "react";
import { ModalVisualizer } from "./ModalVisualizer";
import { ModalTimer } from "./ModalTimer";

const MODAL = {
  none: "",
  visualizer: ModalVisualizer,
  timer: ModalTimer,
}

export const Main = () => {
  const { track } = useStoreTrack();
  const { pause, isPaused, play, prev, next, duration, elapsedTime, progressWave, formatTime } = usePlayAudio();
  const { files } = useStoreFiles();
  const { wave } = useStoreDrawWave();
  const { isModal, handleModal } = useModal();
  const [selectedModal, setSelectedModal] = useState<keyof typeof MODAL>("none");

  const OpModal = MODAL[selectedModal]
//player settings, player buttons, player info
  return (
    <>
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
          <h1 className="text-xl font-bold rounded-full bg-black/50 py-1 px-3 truncate text-clip max-w-72">
            {track ? track.metadata.title : "-"}
          </h1>
          <h2 className="rounded-full bg-black/50 py-1 px-3 truncate text-clip max-w-72">
            {track ? track.metadata.artist : "-"}
          </h2>
        </div>
      </article>
      <article className="flex justify-center items-center">
        <div className="flex flex-col w-full">
          <div className="flex justify-between items-center text-gray-300">
            <div className="flex gap-2">
              <button onClick={()=>{handleModal();setSelectedModal("visualizer");}} className="bg-black/50 rounded-full grid place-content-center transition active:bg-neutral-800/50 py-1 px-5">
                <GraphicEq />
              </button>
              <button onClick={()=>{handleModal();setSelectedModal("timer");}} className="bg-black/50 rounded-full grid place-content-center transition active:bg-neutral-800/50 py-1 px-5">
                <Clock />
              </button>
            </div>
            <span className="px-2 bg-black/50 rounded-full py-0.5 text-sm">
              {track ? `${track.index + 1}/${files.length}` : "-/-"}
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
          <div className="flex justify-center items-center gap-1 py-20 relative">
            <div className="absolute inset-0 grid grid-cols-[repeat(auto-fit,minmax(1px,1fr))] gap-0.5 -z-10 py-2 px-1 items-center">
              {wave.map((height, index) => (
                <div
                  key={index}
                  className={`bg-white w-full transition-[height,background-color] ease-linear duration-1000 rounded-full ${progressWave && index > progressWave ? "" : "bg-zinc-600"}`}
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
            <button
              onClick={() => {
                track ? prev(track.index) : null;
              }}
              className="rounded-full bg-black grid place-content-center transition active:bg-neutral-800 size-14"
            >
              <TrackPrev className="size-8" />
            </button>
            {!track || isPaused ? (
              <button
                onClick={() => {
                  track ? play() : null;
                }}
                className="rounded-full bg-black grid place-content-center transition active:bg-neutral-800 size-20"
              >
                <Play className="size-12" />
              </button>
            ) : (
              <button
                onClick={() => {
                  track ? pause() : null;
                }}
                className="rounded-full bg-black grid place-content-center transition active:bg-neutral-800 size-20"
              >
                <Pause className="size-12" />
              </button>
            )}
            <button
              onClick={() => {
                track ? next(track.index) : null;
              }}
              className="rounded-full bg-black grid place-content-center transition active:bg-neutral-800 size-14"
            >
              <TrackNext className="size-8" />
            </button>
          </div>
          <div className="flex justify-between">
            <span className="px-2 bg-black rounded-full py-0.5 text-sm font-medium">
            {formatTime(elapsedTime)}
            </span>
            <span className="px-2 bg-black rounded-full py-0.5 text-sm font-medium">
            {formatTime(duration)}
            </span>
          </div>
        </div>
      </article>
    </div>
    {isModal && <Modal>{<OpModal />}</Modal>}
    </>
  );
};
