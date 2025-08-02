import { usePlayAudio } from "@/hooks/usePlayAudio";
import { Pause } from "@/icons/Pause";
import { Play } from "@/icons/Play";
import { TrackNext } from "@/icons/TrackNext";
import { TrackPrev } from "@/icons/TrackPrev";
import { useStoreDrawWave } from "@/stores/storeDrawWave";
import { useStoreTrack } from "@/stores/storeTrack";

export const PlayerButtons = () => {
  const { track } = useStoreTrack();
  const {
    pause,
    isPaused,
    play,
    prev,
    next,
    duration,
    elapsedTime,
    progressWave,
    formatTime,
  } = usePlayAudio();
  const { wave } = useStoreDrawWave();

  return (
    <>
      <div className="flex justify-center items-center gap-1 py-16 2xl:py-20 relative">
        <div className="absolute inset-0 grid grid-cols-[repeat(auto-fit,minmax(1px,1fr))] gap-0.5 -z-10 py-2 px-1 items-center">
          {wave.map((height, index) => (
            <div
              key={index}
              className={`bg-white w-full transition-[height,background-color] ease-linear duration-1000 rounded-full ${
                progressWave && index > progressWave ? "" : "bg-zinc-600"
              }`}
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
        <button
          onClick={() => {
            track ? prev(track.index) : null;
          }}
          className="rounded-full bg-white dark:bg-black grid place-content-center transition active:bg-neutral-400 dark:active:bg-neutral-800 size-14 border border-gray-300 dark:border-neutral-900"
        >
          <TrackPrev className="size-8" />
        </button>
        {!track || isPaused ? (
          <button
            onClick={() => {
              track ? play() : null;
            }}
            className="rounded-full bg-white dark:bg-black grid place-content-center transition active:bg-neutral-400 dark:active:bg-neutral-800 size-20 border border-gray-300 dark:border-neutral-900"
          >
            <Play className="size-12" />
          </button>
        ) : (
          <button
            onClick={() => {
              track ? pause() : null;
            }}
            className="rounded-full bg-white dark:bg-black grid place-content-center transition active:bg-neutral-400 dark:active:bg-neutral-800 size-20 border border-gray-300 dark:border-neutral-900"
          >
            <Pause className="size-12" />
          </button>
        )}
        <button
          onClick={() => {
            track ? next(track.index) : null;
          }}
          className="rounded-full bg-white dark:bg-black grid place-content-center transition active:bg-neutral-400 dark:active:bg-neutral-800 size-14 border border-gray-300 dark:border-neutral-900"
        >
          <TrackNext className="size-8" />
        </button>
      </div>
      <div className="flex justify-between">
        <span className="px-2 bg-white dark:bg-black rounded-full py-0.5 text-sm font-medium">
          {formatTime(elapsedTime)}
        </span>
        <span className="px-2 bg-white dark:bg-black rounded-full py-0.5 text-xs">
          {track
            ? [
                track.metadata.sampleRate,
                " ",
                track.metadata.bitrate,
                " ",
                track.metadata.codec,
              ]
            : "-"}
        </span>
        <span className="px-2 bg-white dark:bg-black rounded-full py-0.5 text-sm font-medium">
          {formatTime(duration)}
        </span>
      </div>
    </>
  );
};
