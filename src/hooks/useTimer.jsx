import { useEffect, useState } from "react";
import { useQuiz } from "./useQuiz";

export const useTimer = (onTimeUp) => {
  const { endTime, setIsFinished, isFinished } = useQuiz();
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    if (!endTime || isFinished) return;

    const tick = () => {
      const now = Date.now();
      const remaining = Math.ceil((endTime - now) / 1000);

      if (remaining <= 0) {
        setTimeLeft(0);
        setIsFinished(true);
        onTimeUp();
        return false;
      }

      setTimeLeft(remaining);
      return true;
    };

    tick();

    const timer = setInterval(() => {
      const result = tick();
      if (!result) clearInterval(timer);
    }, 1000);

    return () => clearInterval(timer);
  }, [endTime, setIsFinished, onTimeUp, isFinished]);

  return timeLeft;
};
