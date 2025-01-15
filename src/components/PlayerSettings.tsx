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

const MODAL = {
  none: "",
  visualizer: ModalVisualizer,
  timer: ModalTimer,
};

export const PlayerSettings = () => {
  const { track } = useStoreTrack();
  const { files } = useStoreFiles();
  const { isModal, handleModal } = useModal();
  const [selectedModal, setSelectedModal] = useState<keyof typeof MODAL>("none");

  const OpModal = MODAL[selectedModal];

  return (
    <>
      <div className="flex justify-between items-center text-gray-300">
        <div className="flex gap-2">
          <button
            onClick={() => {
              handleModal();
              setSelectedModal("visualizer");
            }}
            className="bg-neutral-900/50 rounded-full grid place-content-center transition active:bg-neutral-800/50 py-1 px-5"
          >
            <GraphicEq />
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
        <span className="px-2 bg-neutral-900/50 rounded-full py-0.5 text-sm">
          {track ? `${track.index + 1}/${files.length}` : "-/-"}
        </span>
        <div className="flex gap-2">
          <button className="bg-neutral-900/50 rounded-full grid place-content-center transition active:bg-neutral-800/50 py-1 px-5">
            <ArrowRotate />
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
