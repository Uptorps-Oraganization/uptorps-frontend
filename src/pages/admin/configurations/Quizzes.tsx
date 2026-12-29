import { ConfigContainerCard } from "@/components/PageComponents/admin/quizzes/quizconfiguration/ConfigContainerCard";
import { QuizDisplayCard } from "@/components/PageComponents/admin/quizzes/quizdisplayparts/QuizDisplayCard";
import { QuizCreationDialog } from "@/components/PageComponents/admin/quizzes/quizpagedialogs/QuizCreationDialog";
import { QuizDeletionDialog } from "@/components/PageComponents/admin/quizzes/quizpagedialogs/QuizDeletionDialog";
import { QuizDetailDialog } from "@/components/PageComponents/admin/quizzes/quizpagedialogs/QuizDetailDialog";
import { QuizEditDialog } from "@/components/PageComponents/admin/quizzes/quizpagedialogs/QuizEditDialog";
import { ButtonWithMotionIcon } from "@/components/PageComponents/sharedcomponents/ButtonWithMotionIcon";
import { StatsCard } from "@/components/PageComponents/sharedcomponents/StatsCard";
import { Separator } from "@/components/ui/separator";
import { QuizConfigDisplayProvider } from "@/contextproviders/QuizConfigDisplayProvider";
import { useAdminQuizStore } from "@/statemanagers/adminpagestore/AdminQuizStore";
import { BrainIcon, CircleDotIcon } from "@animateicons/react/lucide";
import { useEffect } from "react";

export const AdminQuizzes = () => {
  const { quizCreationDialogOpen, quizDetailDialogOpen, quizEditDialogOpen, quizDeletionDialogOpen, setQuizCreationDialogOpen, resetQuizPageStoreState } = useAdminQuizStore();

  useEffect(() => {
    return () => resetQuizPageStoreState();
  }, [resetQuizPageStoreState]);

  return (
    <>
      <div className="p-1 pt-2 pb-10 space-y-6">
        <section className="px-2 md:px-4">
          <p className="font-semibold">Quizzes Statistics</p>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4 pt-2">
            <StatsCard title={"Total Quizzes"} figure={10} trendicon={CircleDotIcon} />

            <StatsCard title={"Total Free Quizzes"} figure={6} trendicon={CircleDotIcon} />

            <StatsCard title={"Total Premium Quizzes"} figure={4} trendicon={CircleDotIcon} />
          </div>
        </section>

        <section className="px-2 md:px-4">
          <p className="font-semibold">Quizzes Configurations</p>

          <QuizConfigDisplayProvider>
            <ConfigContainerCard />
          </QuizConfigDisplayProvider>
        </section>

        <section className="flex flex-col px-2 md:px-4 space-y-3">
          <p className="font-semibold">Quizzes Uploads & Details</p>

          <div className="flex flex-row items-center">
            <ButtonWithMotionIcon title={"Create New Quiz"} icon={BrainIcon} onClick={setQuizCreationDialogOpen} />
          </div>

          <Separator />

          <QuizDisplayCard />
        </section>
      </div>

      {quizCreationDialogOpen && <QuizCreationDialog />}
      {quizDetailDialogOpen && <QuizDetailDialog />}
      {quizEditDialogOpen && <QuizEditDialog />}
      {quizDeletionDialogOpen && <QuizDeletionDialog />}
    </>
  );
};
