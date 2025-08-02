import bgcover from "@/assets/bg-caratula.webp";
import type { Metadata } from "@/interfaces/Metadata";
import { MusicClefTreble } from "@/icons/MusicClefTreble";

interface Props {
  metadata: Metadata;
}

export const Track = ({ metadata }: Props) => {
  return (
    <div className="flex flex-row gap-6 h-24 items-center text-black dark:text-white">
      <div className="w-36">
        <img
          src={metadata.cover ? metadata.cover : bgcover.src}
          alt="cover"
          className="object-cover rounded-3xl aspect-video"
        />
      </div>
      <div className="flex flex-col gap-0.5 justify-center">
        <h1 className="font-bold text-lg truncate max-sm:w-44">{metadata.title}</h1>
        <h2 className="truncate max-sm:w-44">{metadata.artist}</h2>
        <h3 className="text-sm inline-flex items-center gap-1">
          <MusicClefTreble className="size-3.5"/>
          {`${metadata.duration} | ${metadata.format}`} 
        </h3>
      </div>
    </div>
  );
};
