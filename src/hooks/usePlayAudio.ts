import type { Files } from "@/interfaces/Files";
import { useStoreAudioContext } from "@/stores/storeAudioContext";
import { useStoreDrawWave } from "@/stores/storeDrawWave";
import { useStoreFiles } from "@/stores/storeFiles";
import { useStoreNavbar } from "@/stores/storeNavbar";
import { useStoreTrack } from "@/stores/storeTrack";
import { toast } from "sonner";

export const usePlayAudio = () => {

  const { audioContext, setAudioContext, elapsedTime, isPaused, setElapsedTime, setIsPaused, duration, setDuration, progressWave, setProgressWave, reset, setSourceNode } = useStoreAudioContext();
  const { addTrack, track } = useStoreTrack();
  const { changeName } = useStoreNavbar();
  const { files } = useStoreFiles();
  const { addWave } = useStoreDrawWave();

  const playAudio = async (files: Files, index: number) => {
    if (!files.file) return

    if (audioContext && audioContext.state !== "closed") {
      await audioContext.close();
      setAudioContext(null);
    }

    const newAudioContext = new AudioContext();
    setAudioContext(newAudioContext);
    const audioElement = new Audio(URL.createObjectURL(files.file));

    audioElement.onloadeddata = () => {
      setDuration(audioElement.duration);
    }

    audioElement.ontimeupdate = () => {
      setElapsedTime(audioElement.currentTime);
      const progressPercentage = (audioElement.currentTime / audioElement.duration) * 100;
      const step = Math.floor((progressPercentage / 100) * 80);
      setProgressWave(step);
    }

    addTrack(files);
    reset();
    changeName("");

    if (audioElement && newAudioContext) {
      const sourceNode = newAudioContext.createMediaElementSource(audioElement);
      setSourceNode(sourceNode);
      sourceNode.connect(newAudioContext.destination);

      newAudioContext.resume().then(() => {
        audioElement.play();
        audioElement.onended = () => {
          playNextTrack(index, newAudioContext);
        }
      })
    }

    const audioData = await files.file.arrayBuffer();
    const audioBuffer = await newAudioContext.decodeAudioData(audioData);
    wave(audioBuffer);
  }

  const playNextTrack = async (i: number, auxAudioContext: AudioContext) => {
    const nextTrackIndex = i + 1;
    if (nextTrackIndex < files.length) {
      playAudio(files[nextTrackIndex], nextTrackIndex);
    } else {
      if (auxAudioContext && auxAudioContext.state !== "closed") {
        await auxAudioContext.close();
        setAudioContext(null);
        setIsPaused(true);
      }
      toast.info("Lista finalizada");
    }
  }

  const pause = () => {
    if (!audioContext) return
    audioContext.suspend();
    setIsPaused(true);
  }

  const play = () => {
    if (!audioContext) {
      if (track) playAudio(track, track.index);
      return
    }
    audioContext.resume();
    setIsPaused(false);
  }

  const prev = (i: number) => {
    const prevTrackIndex = i - 1;
    if (prevTrackIndex >= 0) {
      playAudio(files[prevTrackIndex], prevTrackIndex);
    } else {
      toast.info("Inicio de la lista");
    }
  }

  const next = (i: number) => {
    const nextTrackIndex = i + 1;
    if (nextTrackIndex < files.length) {
      playAudio(files[nextTrackIndex], nextTrackIndex);
    } else {
      toast.info("Fin de la lista");
    }
  }

  const wave = (buffer: AudioBuffer) => {
    if (!buffer) return;
  
    const channelData = buffer.getChannelData(0);
    const numBars = 80; 
    const step = Math.floor(channelData.length / numBars);
    const amp = 40;
    
    const w = Array(numBars).fill(5);
    
    for (let i = 0; i < numBars; i++) {
      let min = Infinity;
      let max = -Infinity;
      
      for (let j = i * step; j < (i + 1) * step; j++) {
        const sample = channelData[j];
        if (sample < min) min = sample;
        if (sample > max) max = sample;
      }
      
      const barHeight = Math.abs(max - min) * amp;
      w[i] = barHeight;
    }
  
    addWave(w);
  }

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  }

  return {
    playAudio,
    pause,
    isPaused,
    play,
    prev,
    next,
    duration,
    elapsedTime,
    progressWave,
    formatTime,
  }
}