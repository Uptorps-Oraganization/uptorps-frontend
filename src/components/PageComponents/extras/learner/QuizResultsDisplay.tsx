import { Button } from "@/components/ui/button";
import { useIconHover } from "@animateicons/react";
import { Scroll01Icon } from "@animateicons/react/huge";
import { ArrowUpRight } from "@animateicons/react/lucide";
import { CheckCheck, TimerIcon } from "lucide-react";
import { useNavigate } from "react-router";
import { QuizResultChartDisplay } from "./QuizResultChartDisplay";

export const QuizResultsDisplay = () => {
  const { ref, triggerProps } = useIconHover({ trigger: "hover" });

  const navigate = useNavigate();

  return (
    <>
      <div className="w-full flex flex-col justify-start items-center p-10 ">
        <div className="w-6/12 flex flex-col p-10 space-y-10">
          <article className="flex flex-row items-center gap-3">
            <Scroll01Icon className="[&_svg]:size-10! md:[&_svg]:size-10! text-green-500" />
            <span className="text-lg font-semibold">Quiz Results</span>
          </article>

          <section className="w-full flex justify-center items-center gap-10">
            <article className="flex flex-col items-center gap-3">
              <span className="text-5xl font-semibold tabular-nums">9/10</span>
              <span className="text-xl font-medium">Raw Score</span>
            </article>

            <QuizResultChartDisplay />
          </section>

          <section className="flex flex-col gap-3">
            <article className="flex flex-row items-center gap-3">
              <TimerIcon />
              <span className="text-sm font-semibold">Time Taken:</span>
              <span className="text-sm font-semibold">8 minutes 23 seconds</span>
            </article>

            <article className="flex flex-row items-center gap-3">
              <CheckCheck />
              <span className="text-sm font-semibold">Quiz Remarks:</span>
              <span className="text-sm font-semibold">Excellent</span>
            </article>
          </section>

          <section>
            <Button onClick={() => navigate("/userpage/learneractionpage/quizzes")} className="p-5 px-10" {...triggerProps}>
              <ArrowUpRight ref={ref} />
              Go to Quizzes
            </Button>
          </section>
        </div>
      </div>
    </>
  );
};
