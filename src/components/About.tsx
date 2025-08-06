import bgcover from "@/assets/bg-caratula.webp";
import { X } from "@/icons/X";

interface Props {
  setAboutOpen: React.Dispatch<React.SetStateAction<boolean>>;
  btn?: boolean;
}

export const About = ({ setAboutOpen, btn }: Props) => {
  const handleClose = () => {
    setAboutOpen(false);
    localStorage.setItem("visit", "true");
  };

  return (
    <>
      <div
        onClick={() => (!btn ? setAboutOpen(false) : undefined)}
        className="fixed top-0 left-0 w-full min-h-screen bg-black/50 z-20 "
      ></div>
      <div className="fixed top-0 left-0 w-full min-h-screen z-20 grid place-items-center pointer-events-none">
        <div className="flex flex-col items-center py-4 px-3 max-w-80 rounded-3xl space-y-1 bg-neutral-200 dark:bg-neutral-800 z-20 pointer-events-auto relative">
          {btn && (
            <button
              onClick={handleClose}
              className="absolute -top-1 -right-1 cursor-pointer"
            >
              <X className="size-5" />
            </button>
          )}
          <div className="flex flex-col px-2 text-center">
            <div className="flex gap-2 mb-3 justify-center items-center">
              <img
                src={bgcover.src}
                alt="logo"
                className="contrast-125 size-8"
              />{" "}
              <h1 className="text-xl font-bold">Poweramp Clone</h1>
            </div>
            <p className="mb-1">¡Bienvenido al clon no oficial! 😄</p>
            <p className="mb-1">
              Esta web intenta parecerse a Poweramp... o al menos no fallar en
              el intento.
            </p>
            <p className="mb-1">
              Arrastrá tus audios acá como si fuera 2010. Tranquilo, no se suben
              a internet, todo queda en tu compu. 🕵️‍♂️
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
