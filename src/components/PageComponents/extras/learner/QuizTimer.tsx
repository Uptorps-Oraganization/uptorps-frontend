import { Progress, ProgressLabel } from "@/components/ui/progress";
import { intervalToDuration } from "date-fns";
import { TimerIcon } from "lucide-react";
import { useEffect, useState } from "react";

export const QuizTimer = () => {
  const [progress, setProgress] = useState(600);

  function durationToMMSS(totalSeconds: number) {
    const { minutes = 0, seconds = 0 } = intervalToDuration({
      start: 0,
      end: totalSeconds * 1000,
    });

    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      if (progress > 450) {
        setProgress((prev) => prev - 1);
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Progress value={progress} max={10 * 60} className="w-full max-w-sm items-center">
      <TimerIcon className="text-green-500" size={16} />
      <ProgressLabel className="text-sm font-normal">Time Left:</ProgressLabel>
      <ProgressLabel className="text-sm font-semibold">{durationToMMSS(progress)} out of 10 minutes</ProgressLabel>
    </Progress>
  );
};
