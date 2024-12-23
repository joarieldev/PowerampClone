import { useState } from "react";
import { FileDrop } from "react-file-drop";
import { Toaster } from "sonner";
import { BgDrag } from "./BgDrag";
import { useInputRef } from "@/hooks/useInputRef";

export const Upload = () => {
  const [frameDrag, setFrameDrag] = useState(false);
  const { fileInputRef, handleFileChange } = useInputRef();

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
        children={<></>}
      />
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
