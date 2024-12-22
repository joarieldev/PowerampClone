import { useRef, useState } from "react";
import { FileDrop } from "react-file-drop";
import { toast, Toaster } from "sonner";
import { BgDrag } from "./BgDrag";
import { useStoreFiles } from "@/stores/storeFiles";
import { extractAudioMetadata } from "@/lib/get-metadata";
import type { Files } from "@/interfaces/Files";

export const Upload = () => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [frameDrag, setFrameDrag] = useState(false);
  const { addFiles } = useStoreFiles();

  const handleFileChange = async () => {
    const file = fileInputRef.current?.files;

    if (file) {
      for (let item of file) {
        if (!item.type.startsWith("audio"))
          return toast.warning("Solo se pueden cargar archivos de audio");
      }
      const newFiles: Files[] = await Promise.all(
        Array.from(file).map(async (file) => ({
          metadata: await extractAudioMetadata(file),
          file,
        }))
      );
      addFiles(newFiles);
    } else {
      toast.warning("No se pudo cargar el audio");
    }
  };
  const onTargetClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  return (
    <>
      <Toaster position="top-right" />
      <FileDrop
        onFrameDragEnter={() => {
          setFrameDrag(true);
        }}
        onFrameDragLeave={() => {
          setFrameDrag(false);
        }}
        onFrameDrop={(event) => {
          const items = event.dataTransfer?.items;
          if (items && fileInputRef.current) {
            const dataTransfer = new DataTransfer();
            for (let ele of items) {
              const file = ele.getAsFile();
              if (file) {
                dataTransfer.items.add(file);
              }
            }
            fileInputRef.current.files = dataTransfer.files;
          }
          setFrameDrag(false);
          handleFileChange();
        }}
        onTargetClick={onTargetClick}
        className="cursor-pointer mb-4"
      >
        {""}
      </FileDrop>
      <input
        onChange={handleFileChange}
        ref={fileInputRef}
        type="file"
        className="hidden"
        name="file"
        multiple
        accept="audio/*"
      />
      {frameDrag && <BgDrag />}
    </>
  );
};
