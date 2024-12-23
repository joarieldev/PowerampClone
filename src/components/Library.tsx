import { useEffect, useRef } from "react";
import { Track } from "./Track";
import { useStoreFiles } from "@/stores/storeFiles";
import { MusicNotePlus } from "@/icons/MusicNotePlus";
import { Toaster } from "sonner";
import { useInputRef } from "@/hooks/useInputRef";

export const Library = () => {
  const audioContextRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);
  const { files } = useStoreFiles();

  const { fileInputRef, handleFileChange, onTargetClick } = useInputRef();

  const playAudio = async (file: File) => {
    if (file) {
      if (audioContextRef.current) {
        gainNodeRef.current?.gain.linearRampToValueAtTime(
          0,
          audioContextRef.current.currentTime + 1
        );
        sourceRef.current?.stop(audioContextRef.current.currentTime + 1);
        await new Promise((resolve) => setTimeout(resolve, 1000));
        audioContextRef.current.close();
        audioContextRef.current = null;
      }

      const audioContext = new AudioContext();
      audioContextRef.current = audioContext;

      const audioData = await file.arrayBuffer();
      const audioBuffer = await audioContext.decodeAudioData(audioData);

      const source = audioContext.createBufferSource();
      sourceRef.current = source;
      source.buffer = audioBuffer;

      const gainNode = audioContext.createGain();
      gainNodeRef.current = gainNode;
      gainNode.gain.setValueAtTime(0, audioContext.currentTime);

      source.connect(gainNode);
      gainNode.connect(audioContext.destination);

      source.start();

      gainNode.gain.linearRampToValueAtTime(1, audioContext.currentTime + 1);
    }
  };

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
            {files.map((item, index) => (
              <li
                key={index}
                onClick={() => playAudio(item.file)}
                className="hover:bg-black/50 rounded-lg cursor-pointer p-2"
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
