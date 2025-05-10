import { useStoreAudioContext } from "@/stores/storeAudioContext";

export const useVolume = () => {

  const gainNode = useStoreAudioContext((state) => state.gainNode);
  const setGainNode = useStoreAudioContext((state) => state.setGainNode);
  const volume = useStoreAudioContext((state) => state.volume);
  const setVolume = useStoreAudioContext((state) => state.setVolume);

  const volumeControl = (volume: number) => {
    if (!gainNode) return;
    gainNode.gain.value = volume;
    setVolume(volume);
  }

  const volumeInit = (audio: AudioContext, source: MediaElementAudioSourceNode) => {
    const gainNode = audio.createGain();
    source.connect(gainNode);
    gainNode.connect(audio.destination);
    gainNode.gain.value = volume;
    setGainNode(gainNode);
  }

  return {
    volumeInit,
    volumeControl,
  }
}