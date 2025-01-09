import type { Files } from "@/interfaces/Files";
import { extractAudioMetadata } from "@/lib/get-metadata";
import { useStoreFiles } from "@/stores/storeFiles";
import { useStoreNavbar } from "@/stores/storeNavbar";
import { useRef } from "react";
import { toast } from "sonner";
import { v4 as uuidv4 } from 'uuid';

export const useInputRef = () => {

  const { addFiles, files } = useStoreFiles();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const { changeName } = useStoreNavbar();

  const handleFileChange = async () => {
    const file = fileInputRef.current?.files;

    if (!file) return toast.warning("No se pudo cargar el audio");

    for (let item of file) {
      if (!item.type.startsWith("audio"))
        return toast.warning("Solo se pueden cargar archivos de audio");
    }

    const promise = () => new Promise<Files[]>((resolve) => {
      const isIndexes = files.length > 0
      const newFiles = Promise.all(
        Array.from(file).map(async (file, index) => ({
          id: uuidv4(),
          index: isIndexes ? files.length + index : index,
          metadata: await extractAudioMetadata(file),
          file,
        }))
      );
      resolve(newFiles)
    });

    toast.promise(promise, {
      loading: 'Cargando...',
      success: (data: Files[]) => {
        addFiles(data);
        return `Se cargaron ${data.length} archivos`;
      },
      error: 'Algo salió mal',
    });

    changeName("library");
  };

  const onTargetClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  return {
    fileInputRef,
    handleFileChange,
    onTargetClick,
  };

}