import { useStoreTrack } from "@/stores/storeTrack";

export const BgCover = () => {
  const { track } = useStoreTrack();

  return (
    <>
      {track?.metadata.cover && (
        <div
          style={{ backgroundImage: `url(${track.metadata.cover})` }}
          className="bg-cover bg-center bg-no-repeat h-[75vh] left-0 right-0 fixed pointer-events-none -z-10 top-0 blur-[120px] saturate-200"
        />
      )}
    </>
  );
};
