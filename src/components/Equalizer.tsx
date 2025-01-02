import { RotaryKnob } from "@/components/RotaryKnob";

export const Equalizer = () => {
  return (
    <div className="text-white w-full grid grid-rows-[1fr,1fr] h-full rounded-lg">
      <article className="flex justify-center items-center">
        <RotaryKnob txt="Volumen" />
      </article>
      <article className="flex justify-center items-center">
        <div className="w-1/2">
          <RotaryKnob txt="Graves" size={120} />
        </div>
        <div className="w-1/2">
          <RotaryKnob txt="Agudos" size={120} />
        </div>
      </article>
    </div>
  );
};
