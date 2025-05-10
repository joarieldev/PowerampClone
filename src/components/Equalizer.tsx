import { RotaryKnob } from "@/components/RotaryKnob";
import { useStoreAudioContext } from "@/stores/storeAudioContext";

export const Equalizer = () => {
  const volume = useStoreAudioContext((state) => state.volume);

  const percentage = volume === 1 ? 100 : 100 + (volume * 100);
  const angle = (percentage / 100) * 180;

  return (
    <div className="text-white w-full grid grid-rows-[1fr] h-full rounded-lg">
      <article className="flex justify-center items-center">
        <RotaryKnob txt="Volumen" perc={percentage} angle={angle} />
      </article>
    </div>
  );
};
