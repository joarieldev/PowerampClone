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
  const { track } = useStoreTrack();
  const { files } = useStoreFiles();
  const { isModal, handleModal } = useModal();
  const [selectedModal, setSelectedModal] =
    useState<keyof typeof MODAL>("none");
  const { visualizer } = useStoreVisualizer();
  const repeat = useStoreRepeat((state) => state.repeat);
  const setRepeat = useStoreRepeat((state) => state.setRepeat);

  const OpModal = MODAL[selectedModal];
  const IconVisualizer = ICON_VISUALIZER[visualizer];

  return (
    <>
      <div className="flex justify-between items-center text-gray-400">
        <div className="flex gap-2">
          <button
            onClick={() => {
              handleModal();
              setSelectedModal("visualizer");
            }}
            className="bg-neutral-900/50 rounded-full grid place-content-center transition active:bg-neutral-800/50 py-1 px-5"
          >
            <IconVisualizer />
          </button>
          <button
            onClick={() => {
              handleModal();
              setSelectedModal("timer");
            }}
            className="bg-neutral-900/50 rounded-full grid place-content-center transition active:bg-neutral-800/50 py-1 px-5"
          >
            <Clock />
          </button>
        </div>
        <span className="px-2 bg-neutral-900/50 rounded-full py-0.5 text-sm text-white">
          {track ? `${track.index + 1}/${files.length}` : "-/-"}
        </span>
        <div className="flex gap-2">
          <button
            className="bg-neutral-900/50 rounded-full grid place-content-center transition active:bg-neutral-800/50 py-1 px-5"
            onClick={() => setRepeat()}
          >
            <ArrowRotate className={`${repeat ? "text-white" : ""}`} />
          </button>
          <button className="bg-neutral-900/50 rounded-full grid place-content-center transition active:bg-neutral-800/50 py-1 px-5">
            <ArrowShuffle />
          </button>
        </div>
      </div>
      {isModal && <Modal>{<OpModal />}</Modal>}
    </>
  );
};
