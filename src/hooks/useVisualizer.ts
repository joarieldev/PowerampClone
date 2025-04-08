import { useStoreAudioContext } from "@/stores/storeAudioContext";

export const useVisualizer = () => {

  const { audioContextRef, sourceNode, analyserNode, setAnalyserNode } = useStoreAudioContext();

  const sendAnalyser = () => {
    if (!audioContextRef.current || !sourceNode) return;
    const analyserNode = audioContextRef.current.createAnalyser();
    analyserNode.fftSize = 256;
    sourceNode.connect(analyserNode);
    setAnalyserNode(analyserNode)
  }

  const removeAnalyser = () => {
    if (!audioContextRef.current || !analyserNode) return;
    analyserNode.disconnect();
    setAnalyserNode(null);
  }

  return {
    sendAnalyser,
    removeAnalyser,
  }
}