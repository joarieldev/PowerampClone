import type { Files } from "@/interfaces/Files";
import { useStoreAudioContext } from "@/stores/storeAudioContext";
import { useStoreDrawWave } from "@/stores/storeDrawWave";
import { useStoreFiles } from "@/stores/storeFiles";
import { useStoreNavbar } from "@/stores/storeNavbar";
import { useStoreTrack } from "@/stores/storeTrack";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export const usePlayAudio = () => {

  const { audioContextRef, gainNodeRef, sourceRef, onendedRef, startTime, elapsedTime, isPaused, setStartTime, setElapsedTime, setIsPaused, duration, setDuration, progressWave, setProgressWave, reset } = useStoreAudioContext();
  const { addTrack } = useStoreTrack();
  const { changeName } = useStoreNavbar();
  const { files } = useStoreFiles();
  const { addWave } = useStoreDrawWave();

  const [pressPause, setPressPause] = useState(false);
  const [pressPlay, setPressPlay] = useState(false);

  const playAudio = async (files: Files, index: number) => {
    if (files.file) {
      if (sourceRef.current && sourceRef.current.onended) {
        sourceRef.current.onended = null;
      }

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

      addTrack(files);
      reset();
      changeName("");

      const audioContext = new AudioContext();
      audioContextRef.current = audioContext;

      const audioData = await files.file.arrayBuffer();
      const audioBuffer = await audioContext.decodeAudioData(audioData);

      wave(audioBuffer);
      setDuration(audioBuffer.duration);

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
  }

  const playNextTrack = (i: number) => {
    const nextTrackIndex = i + 1;
    if (nextTrackIndex < files.length) {
      playAudioContinue(files[nextTrackIndex], nextTrackIndex);
    } else {
      if (audioContextRef.current) {
        audioContextRef.current.close();
        audioContextRef.current = null;
        reset();
        setIsPaused(true);
      }
      toast.info("Lista finalizada");
    }
  }

  const playAudioContinue = async (files: Files, index: number) => {
    if (files.file) {
      addTrack(files);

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

      wave(audioBuffer);
      setElapsedTime(0);
      setDuration(audioBuffer.duration);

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
  }

  const pause = async () => {
    if (pressPause) return
    setPressPause(true);

    if (sourceRef.current && sourceRef.current.onended) {
      sourceRef.current.onended = null;
    }
    if (audioContextRef.current) {
      gainNodeRef.current?.gain.linearRampToValueAtTime(
        0,
        audioContextRef.current.currentTime + 1
      );
      sourceRef.current?.stop(audioContextRef.current.currentTime + 1);

      await new Promise((resolve) => setTimeout(resolve, 1000));
      setElapsedTime(audioContextRef.current.currentTime - startTime);
      setIsPaused(true);
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    setPressPause(false);
  }

  const play = async (files: Files, index: number) => {
    if (pressPlay) return;
    setPressPlay(true);

    if (files.file) {
      if (sourceRef.current && sourceRef.current.onended) {
        sourceRef.current.onended = null;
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

      source.start(0, elapsedTime);
      setStartTime(audioContext.currentTime - elapsedTime);
      setIsPaused(false);

      gainNode.gain.linearRampToValueAtTime(1, audioContext.currentTime + 1);
    }
    setPressPlay(false);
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

    const step = Math.ceil(channelData.length / 80);
    const amp = 40;

    const w = []
    for (let i = 0; i < 80; i++) {
      const slice = channelData.slice(i * step, (i + 1) * step);
      const min = Math.min(...slice);
      const max = Math.max(...slice);
      const barHeight = Math.abs(max - min) * amp;
      w.push(barHeight);
    }
    addWave(w);
  }

  useEffect(() => {
    const interval = setInterval(() => {
      if (!audioContextRef.current || !sourceRef.current?.buffer) return;

      const currentTime = audioContextRef.current.currentTime - startTime;
      if(currentTime < duration){
        setElapsedTime(currentTime);
      }

      const progressPercentage = (currentTime / duration) * 100;
      const step = Math.floor((progressPercentage / 100) * 80);
      setProgressWave(step);
    }, 1000);
    return () => clearInterval(interval);
  }, [sourceRef.current, progressWave]);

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