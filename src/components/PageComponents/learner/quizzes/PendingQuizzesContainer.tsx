import { Button } from "@/components/ui/button";
import { pendingQuizzes } from "@/lib/data";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { PendingQuizCard } from "./PendingQuizCard";

export const PendingQuizzesContainer = () => {
  const [currentPendingQuizGroupIndex, setCurrentPendingQuizGroupIndex] = useState(0);

  const groupTotalPendingQuizzes = Math.ceil(pendingQuizzes.length / 3);

  const nextSet = () => {
    const finalIndex = currentPendingQuizGroupIndex < groupTotalPendingQuizzes - 1 ? currentPendingQuizGroupIndex + 1 : 0;

    setCurrentPendingQuizGroupIndex(finalIndex);
  };

  const prevSet = () => {
    const finalIndex = currentPendingQuizGroupIndex > 0 ? currentPendingQuizGroupIndex - 1 : groupTotalPendingQuizzes - 1;

    setCurrentPendingQuizGroupIndex(finalIndex);
  };

  return (
    <>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-2 pt-2">
        {pendingQuizzes.map(
          ({ title, description, timing, remainingTime, numbOfAnsweredQuestions, numbOfQuestions }, index) =>
            Math.floor(index / 3) === currentPendingQuizGroupIndex && (
              <PendingQuizCard
                key={index}
                title={title}
                description={description}
                timing={timing}
                numbOfQuestions={numbOfQuestions}
                remainingTime={remainingTime}
                numbOfAnsweredQuestions={numbOfAnsweredQuestions}
              />
            ),
        )}
      </div>

      <div className="flex flex-row justify-center items-center pt-4">
        <Button onClick={() => prevSet()} variant={"ghost"} className={"font-semibold"}>
          <ChevronLeft />
          Previous
        </Button>

        <article className="flex flex-row justify-center items-center mx-4 space-x-2">
          {Array.from({ length: groupTotalPendingQuizzes }, (_, index) => (
            <span
              key={index}
              onClick={() => setCurrentPendingQuizGroupIndex(index)}
              className={`${index === currentPendingQuizGroupIndex ? "w-6 bg-green-500" : "w-2 bg-primary cursor-pointer"}  h-2 transition-[width] duration-500 rounded-full`}
            ></span>
          ))}
        </article>

        <Button onClick={() => nextSet()} variant={"ghost"} className={"font-semibold"}>
          Next
          <ChevronRight />
        </Button>
      </div>
    </>
  );
};
