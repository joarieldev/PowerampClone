import { useEffect } from "react";
import { Track } from "./Track";
import { useStoreFiles } from "@/stores/storeFiles";
import { MusicNotePlus } from "@/icons/MusicNotePlus";
import { Toaster } from "sonner";
import { useInputRef } from "@/hooks/useInputRef";
import { usePlayAudio } from "@/hooks/usePlayAudio";
import { useStoreTrack } from "@/stores/storeTrack";

export const Library = () => {
  const { files } = useStoreFiles();
  const { fileInputRef, handleFileChange, onTargetClick } = useInputRef();
  const { playAudio } = usePlayAudio();
  const { track } = useStoreTrack();

  // useEffect(() => {
  //   if (files.length > 0) {
  //     playAudio(files[0]);
  //   }
  // }, [files]);

  return (
    <>
      {files.length === 0 && (
        <>
          <Toaster position="top-right" />
          <div className="flex flex-col items-center justify-center">
            <button onClick={onTargetClick}>
              <MusicNotePlus className="text-gray-400" />
            </button>
            <p className="text-sm text-gray-300">
              Haga clic para cargar o arrastre y suelte
            </p>
            <input
              onChange={handleFileChange}
              ref={fileInputRef}
              type="file"
              className="hidden"
              name="file"
              multiple
              accept="audio/*"
            />
          </div>
        </>
      )}

      {files.length > 0 && (
        <div className="w-full h-full">
          <h1 className="text-white text-2xl font-medium pt-2 pb-3">
            Biblioteca
          </h1>
          <ul>
            {files.map((item) => (
              <li
                key={item.id}
                onClick={() => playAudio(item, item.index)}
                className={`hover:bg-neutral-700/50 rounded-lg cursor-pointer p-2 ${
                  item.id === track?.id && "bg-neutral-700/50"
                }`}
              >
                <Track metadata={item.metadata} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
};
