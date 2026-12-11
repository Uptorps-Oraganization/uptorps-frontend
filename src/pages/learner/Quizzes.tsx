import { AvailableQuizzesPanel } from "@/components/PageComponents/learner/quizzes/AvailableQuizzesPanel";
import { RandomQuizDialog } from "@/components/PageComponents/learner/quizzes/dialogs/RandomQuizDialog";
import { PendingQuizzesContainer } from "@/components/PageComponents/learner/quizzes/PendingQuizzesContainer";
import { QuizzesResultDisplayCard } from "@/components/PageComponents/learner/quizzes/quizresultdisplaytable/QuizzesResultDisplayCard";
import { UserStatCard } from "@/components/PageComponents/sharedcomponents/UserStatCard";
import { Button } from "@/components/ui/button";
import { useLearnerQuizStore } from "@/statemanagers/learnerpagestore/LearnerQuizStore";
import { useIconHover } from "@animateicons/react";
import { BrainIcon, CircleDotIcon } from "@animateicons/react/lucide";
import { useEffect } from "react";

export const LearnerQuizzes = () => {
  const { ref: BrainIconRef, triggerProps } = useIconHover({ trigger: "hover" });
  const { randomquizDialogShow, setRandomQuizDialogShow, resetLearnerQuizStore } = useLearnerQuizStore();

  useEffect(() => {
    return () => {
      resetLearnerQuizStore();
    };
  }, [resetLearnerQuizStore]);

  return (
    <>
      <div className="p-1 pt-2 pb-10 space-y-6">
        <section className="flex flex-col space-y-2 px-2 md:px-4">
          <p className="font-semibold">Quiz Statistcs</p>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4 pt-2">
            <UserStatCard title={"Completed Quizzes"} figure={15} trendicon={CircleDotIcon} />

            <UserStatCard title={"Pending Quizzes"} figure={3} trendicon={CircleDotIcon} />
          </div>
        </section>

        <section className="px-2 md:px-4">
          <p className="font-semibold">Quiz Actions</p>

          <div className="flex flex-row items-center pt-2">
            <Button onClick={setRandomQuizDialogShow} className="w-full h-12 md:max-w-6/12 lg:max-w-fit md:h-10 md:px-10 text-sm" {...triggerProps}>
              <BrainIcon ref={BrainIconRef} />
              Attempt Randomized Quiz
            </Button>
          </div>
        </section>

        <section className="px-2 md:px-4">
          <p className="font-semibold">Pending Quiz Attempt</p>

          <PendingQuizzesContainer />
        </section>

        <section className="px-2 md:px-4">
          <p className="font-semibold">Available Quizzes</p>

          <AvailableQuizzesPanel userSubcriptionType={"free"} />
        </section>

        <section className="px-2 md:px-4">
          <p className="font-semibold">Completed Quizzes</p>

          <div className="pt-2 pb-4">
            <QuizzesResultDisplayCard />
          </div>
        </section>
      </div>

      {randomquizDialogShow && <RandomQuizDialog />}
    </>
  );
};
