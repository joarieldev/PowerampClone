import type { Files } from "@/interfaces/Files";
import { useAudioContext } from "@/stores/storeAudioContext";
import { useStoreFiles } from "@/stores/storeFiles";
import { useStoreNavbar } from "@/stores/storeNavbar";
import { useStoreTrack } from "@/stores/storeTrack";


export const usePlayAudio = () => {

  const { audioContextRef, gainNodeRef, sourceRef, onendedRef } = useAudioContext();
  const { addTrack } = useStoreTrack();
  const { changeName } = useStoreNavbar();
  const { files } = useStoreFiles();
  
  const playAudio = async (files: Files, index: number) => {
    if (files.file) {
      if (sourceRef.current && sourceRef.current.onended) {
        sourceRef.current.onended = null;
      }
      changeWindow(files);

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

      const audioData = await files.file.arrayBuffer();
      const audioBuffer = await audioContext.decodeAudioData(audioData);

      const source = audioContext.createBufferSource();
      sourceRef.current = source;
      source.buffer = audioBuffer;

      const gainNode = audioContext.createGain();
      gainNodeRef.current = gainNode;
      gainNode.gain.setValueAtTime(0, audioContext.currentTime);

      source.connect(gainNode);
      gainNode.connect(audioContext.destination);

      onendedRef.current = () => {
        playNextTrack(index);
      };
      source.onended = onendedRef.current;

      source.start();

      gainNode.gain.linearRampToValueAtTime(1, audioContext.currentTime + 1);
    }
  };

  const playNextTrack = (i: number) => {
    const nextTrackIndex = i + 1;
    if (nextTrackIndex < files.length) {
      playAudioContinue(files[nextTrackIndex], nextTrackIndex);
    } else {
      console.log("No hay más pistas para reproducir.");
    }
  };

  const playAudioContinue = async (files: Files, index: number) => {
    if (files.file) {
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

      const audioData = await files.file.arrayBuffer();
      const audioBuffer = await audioContext.decodeAudioData(audioData);

      const source = audioContext.createBufferSource();
      sourceRef.current = source;
      source.buffer = audioBuffer;

      const gainNode = audioContext.createGain();
      gainNodeRef.current = gainNode;
      gainNode.gain.setValueAtTime(0, audioContext.currentTime);

      source.connect(gainNode);
      gainNode.connect(audioContext.destination);

      onendedRef.current = () => {
        playNextTrack(index);
      };
      source.onended = onendedRef.current;

      source.start();

      gainNode.gain.linearRampToValueAtTime(1, audioContext.currentTime + 1);
    }
  };

  const changeWindow = (files: Files) => {
    addTrack(files);
    changeName("");
  };

  return {
    playAudio,
  }
}