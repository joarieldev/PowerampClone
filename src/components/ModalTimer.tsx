import { usePlayAudio } from "@/hooks/usePlayAudio";
import { Clock } from "@/icons/Clock";
import { useStoreAudioContext } from "@/stores/storeAudioContext";
import { useModal } from "@/stores/storeModal";
import { useStoreTime } from "@/stores/storeTimer";

export const ModalTimer = () => {
  const time = useStoreTime((state) => state.time);
  const setTime = useStoreTime((state) => state.setTime);
  const timerActive = useStoreTime((state) => state.timerActive);
  const setTimerActive = useStoreTime((state) => state.setTimerActive);
  const timer = useStoreTime((state) => state.timer);
  const setTimer = useStoreTime((state) => state.setTimer);
  const secondsLeft = useStoreTime((state) => state.secondsLeft);
  const setSecondsLeft = useStoreTime((state) => state.setSecondsLeft);
  const handleModal = useModal((state) => state.handleModal);
  const { formatTime } = usePlayAudio();

  const handleWheel = (e: React.WheelEvent<HTMLInputElement>) => {
    const step = 1;
    const newTime = e.deltaY < 0 ? time + step : time - step;
    setTime(Math.max(0, Math.min(120, newTime)));
  };

  const handleOK = () => {
    if (time > 0) {
      if (timer) clearInterval(timer);
      const totalSeconds = time * 60;
      setSecondsLeft(totalSeconds);
      setTimerActive(true);

      const interval = setInterval(() => {
        const { secondsLeft } = useStoreTime.getState();

        if (secondsLeft <= 1) {
          clearInterval(interval);
          setTimer(null);
          setTimerActive(false);
          setSecondsLeft(0);

          useStoreAudioContext.getState().audioContext?.suspend();
          useStoreAudioContext.getState().setIsPaused(true);
          return;
        }

        setSecondsLeft(secondsLeft - 1);
      }, 1000);

      setTimer(interval);
      handleModal();
    }
  };

  const handleReset = () => {
    setTime(0);
    handleModal();
    setTimerActive(false);
    setSecondsLeft(0);
    if (timer) {
      clearInterval(timer);
      setTimer(null);
    }
  };

  return (
    <div className="px-2 space-y-3">
      <p className="flex gap-2">
        <Clock className="dark:text-neutral-400" />
        <span>
          {"Temporizador: "}
          {timerActive
            ? `activo (${formatTime(secondsLeft)})`
            : "deshabilitado"}
        </span>
      </p>
      <p className="text-center">
        {time === 0 ? "Deshabilitado" : `${time} min`}
      </p>
      <input
        type="range"
        min={0}
        max={120}
        value={time}
        step={1}
        onChange={(e) => setTime(Number(e.target.value))}
        onWheel={handleWheel}
        className="accent-white w-full"
      />
      <div className="flex justify-between gap-3">
        <button
          className="active:bg-neutral-300 dark:active:bg-neutral-700 py-1 px-3"
          onClick={handleReset}
        >
          Restablecer
        </button>
        <button
          className="active:bg-neutral-300 dark:active:bg-neutral-700 py-1 px-3"
          onClick={handleModal}
        >
          Cancelar
        </button>
        <button className="active:bg-neutral-300 dark:active:bg-neutral-700 py-1 px-3" onClick={handleOK}>
          OK
        </button>
      </div>
    </div>
  );
};
