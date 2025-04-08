import { useStoreAudioContext } from "@/stores/storeAudioContext";
import { useEffect, useRef, useState } from "react";

export const BgVisualizer = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(null);
  const { analyserNode } = useStoreAudioContext();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      if (window.innerHeight > 560) canvas.height = window.innerHeight + 42;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    return () => window.removeEventListener("resize", resizeCanvas);
  }, []);

  useEffect(() => {
    if (!canvasRef.current || !analyserNode) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const bufferLength = analyserNode.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    function draw() {
      if (!ctx || !analyserNode) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      analyserNode.getByteTimeDomainData(dataArray);

      const barWidth = canvas.width / bufferLength;

      for (let i = 0; i < bufferLength; i++) {
        const value = dataArray[i] / 256;
        const y = canvas.height - canvas.height * value;
        ctx.fillStyle = "white";
        ctx.fillRect(i * barWidth, y, barWidth, 1);
      }

      animationRef.current = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      if (animationRef.current !== null)
        cancelAnimationFrame(animationRef.current)
    };
  }, []);

  return (
    <canvas ref={canvasRef} className="bg-blue-600/50 absolute -z-10"></canvas>
  );
};
