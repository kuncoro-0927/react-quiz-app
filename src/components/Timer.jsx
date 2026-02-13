import { useTimer } from "../hooks/useTimer";
import { useNavigate } from "react-router-dom";

function Timer() {
  const navigate = useNavigate();

  const timeLeft = useTimer(() => {
    navigate("/result");
  });

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    const displayHrs = hrs > 0 ? `${hrs}:` : "";
    const displayMins = mins < 10 ? `0${mins}` : mins;
    const displaySecs = secs < 10 ? `0${secs}` : secs;

    return `${displayHrs}${displayMins}:${displaySecs}`;
  };

  return (
    <div className="timer-box">
      <h3 className="text-[15px] font-medium">Sisa Waktu: {formatTime(timeLeft)}</h3>
    </div>
  );
}

export default Timer;
