import { useStoreAudioContext } from "@/stores/storeAudioContext";

export const useVisualizer = () => {

  const audioContext = useStoreAudioContext((state) => state.audioContext);
  const sourceNode = useStoreAudioContext((state) => state.sourceNode);
  const analyserNode = useStoreAudioContext((state) => state.analyserNode);
  const setAnalyserNode = useStoreAudioContext((state) => state.setAnalyserNode);

  const sendAnalyser = () => {
    if (!audioContext || !sourceNode) return;
    const analyserNode = audioContext.createAnalyser();
    analyserNode.fftSize = 256;
    sourceNode.connect(analyserNode);
    setAnalyserNode(analyserNode)
  }

  const removeAnalyser = () => {
    if (!audioContext || !analyserNode) return;
    analyserNode.disconnect();
    setAnalyserNode(null);
  }

  return {
    sendAnalyser,
    removeAnalyser,
  }
}