import type { Files } from "@/interfaces/Files";
import { useStoreAudioContext } from "@/stores/storeAudioContext";
import { useStoreDrawWave } from "@/stores/storeDrawWave";
import { useStoreFiles } from "@/stores/storeFiles";
import { useStoreNavbar } from "@/stores/storeNavbar";
import { useStoreTrack } from "@/stores/storeTrack";
import { useStoreVisualizer } from "@/stores/storeVisualizer";
import { toast } from "sonner";
import { useVolume } from "./useVolume";
import { useStoreRepeat } from "@/stores/storeRepeat";
import { useStoreShuffle } from "@/stores/storeShuffle";

export const usePlayAudio = () => {

  const audioContext = useStoreAudioContext((state) => state.audioContext);
  const setAudioContext = useStoreAudioContext((state) => state.setAudioContext);
  const elapsedTime = useStoreAudioContext((state) => state.elapsedTime);
  const isPaused = useStoreAudioContext((state) => state.isPaused);
  const setElapsedTime = useStoreAudioContext((state) => state.setElapsedTime);
  const setIsPaused = useStoreAudioContext((state) => state.setIsPaused);
  const duration = useStoreAudioContext((state) => state.duration);
  const setDuration = useStoreAudioContext((state) => state.setDuration);
  const progressWave = useStoreAudioContext((state) => state.progressWave);
  const setProgressWave = useStoreAudioContext((state) => state.setProgressWave);
  const reset = useStoreAudioContext((state) => state.reset);
  const setSourceNode = useStoreAudioContext((state) => state.setSourceNode);
  const setAnalyserNode = useStoreAudioContext((state) => state.setAnalyserNode);
  const addTrack = useStoreTrack((state) => state.addTrack);
  const track = useStoreTrack((state) => state.track);
  const changeName = useStoreNavbar((state) => state.changeName);
  const files = useStoreFiles((state) => state.files);
  const addWave = useStoreDrawWave((state) => state.addWave);
  const visualizer = useStoreVisualizer((state) => state.visualizer);
  const { volumeInit } = useVolume();
  const shuffle = useStoreShuffle((state) => state.shuffle);
  const shuffleList = useStoreShuffle((state) => state.shuffleList);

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
      const newSourceNode = newAudioContext.createMediaElementSource(audioElement);
      setSourceNode(newSourceNode);
      newSourceNode.connect(newAudioContext.destination);

      if (visualizer !== "none") analyserVisualizer(newAudioContext, newSourceNode);
      volumeInit(newAudioContext, newSourceNode);

      newAudioContext.resume().then(() => {
        audioElement.play();
        audioElement.onended = () => {
          const repeat = useStoreRepeat.getState().repeat;
          const shuffler = useStoreShuffle.getState().shuffle;
          playNextTrack(index, newAudioContext, repeat, shuffler);
        }
      })
    }

    const audioData = await files.file.arrayBuffer();
    const audioBuffer = await newAudioContext.decodeAudioData(audioData);
    wave(audioBuffer);

  }

  const playNextTrack = async (i: number, auxAudioContext: AudioContext, repeat: boolean, shuffler: boolean) => {
    let nextTrackIndex = repeat ? i : i + 1;
    if (nextTrackIndex < files.length) {
      if (shuffler) {
        playAudio(shuffleList[nextTrackIndex], nextTrackIndex);
      } else {
        playAudio(files[nextTrackIndex], nextTrackIndex);
      }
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
      if (shuffle) {
        playAudio(shuffleList[prevTrackIndex], prevTrackIndex);
      } else {
        playAudio(files[prevTrackIndex], prevTrackIndex);
      }
    } else {
      toast.info("Inicio de la lista");
    }
  }

  const next = (i: number) => {
    const nextTrackIndex = i + 1;
    if (nextTrackIndex < files.length) {
      if (shuffle) {
        playAudio(shuffleList[nextTrackIndex], nextTrackIndex);
      } else {
        playAudio(files[nextTrackIndex], nextTrackIndex);
      }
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
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  }

  const analyserVisualizer = (audio: AudioContext, source: MediaElementAudioSourceNode) => {
    const analyserNode = audio.createAnalyser();
    analyserNode.fftSize = 256;
    source.connect(analyserNode);
    setAnalyserNode(analyserNode)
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