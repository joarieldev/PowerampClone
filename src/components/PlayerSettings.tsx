import { ArrowRotate } from "@/icons/ArrowRotate";
import { ArrowShuffle } from "@/icons/ArrowShuffle";
import { Clock } from "@/icons/Clock";
import { GraphicEq } from "@/icons/GraphicEq";
import { useStoreFiles } from "@/stores/storeFiles";
import { useModal } from "@/stores/storeModal";
import { useState } from "react";
import { ModalVisualizer } from "./ModalVisualizer";
import { ModalTimer } from "./ModalTimer";
import { useStoreTrack } from "@/stores/storeTrack";
import { Modal } from "./Modal";
import { useStoreVisualizer } from "@/stores/storeVisualizer";
import { GraphicEq2 } from "@/icons/GraphicEq2";
import { GraphicEq3 } from "@/icons/GraphicEq3";
import { useStoreRepeat } from "@/stores/storeRepeat";
import { useStoreShuffle } from "@/stores/storeShuffle";
import { useStoreTime } from "@/stores/storeTimer";

const MODAL = {
  none: "",
  visualizer: ModalVisualizer,
  timer: ModalTimer,
};
const ICON_VISUALIZER = {
  none: GraphicEq3,
  middle: GraphicEq2,
  full: GraphicEq,
};

export const PlayerSettings = () => {
  const track = useStoreTrack((state) => state.track);
  const addTrack = useStoreTrack((state) => state.addTrack);
  const files = useStoreFiles((state) => state.files);
  const { isModal, handleModal } = useModal();
  const [selectedModal, setSelectedModal] =
    useState<keyof typeof MODAL>("none");
  const { visualizer } = useStoreVisualizer();
  const repeat = useStoreRepeat((state) => state.repeat);
  const setRepeat = useStoreRepeat((state) => state.setRepeat);
  const shuffle = useStoreShuffle((state) => state.shuffle);
  const setShuffle = useStoreShuffle((state) => state.setShuffle);
  const setShuffleList = useStoreShuffle((state) => state.setShuffleList);
  const shuffleList = useStoreShuffle((state) => state.shuffleList);
  const timerActive = useStoreTime((state) => state.timerActive);

  const OpModal = MODAL[selectedModal];
  const IconVisualizer = ICON_VISUALIZER[visualizer];

  const handleShuffle = () => {
    setShuffle();
    let newTrack = track;
    if (useStoreShuffle.getState().shuffle) {
      setShuffleList(files, track?.index);
      if (newTrack) {
        newTrack.index = 0;
        addTrack(newTrack);
      }
    } else {
      if (newTrack) {
        newTrack.index = files.findIndex((item) => item.id === track?.id);
        addTrack(newTrack);
      }
    }
  };

  return (
    <>
      <div className="flex justify-between items-center text-gray-600 dark:text-gray-400">
        <div className="flex gap-2">
          <button
            onClick={() => {
              handleModal();
              setSelectedModal("visualizer");
            }}
            className="bg-neutral-200/50 dark:bg-neutral-900/50 rounded-full grid place-content-center transition active:bg-neutral-400/50 dark:active:bg-neutral-800/50 py-1 px-5"
          >
            <IconVisualizer className={`${visualizer !== "none" ? "text-black dark:text-white" : ""}`} />
          </button>
          <button
            onClick={() => {
              handleModal();
              setSelectedModal("timer");
            }}
            className="bg-neutral-200/50 dark:bg-neutral-900/50 rounded-full grid place-content-center transition active:bg-neutral-400/50 dark:active:bg-neutral-800/50 py-1 px-5"
          >
            <Clock
              className={`${timerActive ? "text-black dark:text-white" : ""}`}
            />
          </button>
        </div>
        <span className="px-2 bg-neutral-200/50 dark:bg-neutral-900/50 rounded-full py-0.5 text-sm text-black dark:text-white">
          {!track && "-/-"}
          {track && !shuffle && `${track.index + 1}/${files.length}`}
          {track && shuffle && `${track.index + 1}/${shuffleList.length}`}
        </span>
        <div className="flex gap-2">
          <button
            className="bg-neutral-200/50 dark:bg-neutral-900/50 rounded-full grid place-content-center transition active:bg-neutral-400/50 dark:active:bg-neutral-800/50 py-1 px-5"
            onClick={() => setRepeat()}
          >
            <ArrowRotate
              className={`${repeat ? "text-black dark:text-white" : ""}`}
            />
          </button>
          <button
            className="bg-neutral-200/50 dark:bg-neutral-900/50 rounded-full grid place-content-center transition active:bg-neutral-400/50 dark:active:bg-neutral-800/50 py-1 px-5"
            onClick={handleShuffle}
          >
            <ArrowShuffle
              className={`${shuffle ? "text-black dark:text-white" : ""}`}
            />
          </button>
        </div>
      </div>
      {isModal && <Modal>{<OpModal />}</Modal>}
    </>
  );
};
