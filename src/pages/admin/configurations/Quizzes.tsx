import { ConfigContainerCard } from "@/components/PageComponents/admin/quizzes/quizconfiguration/ConfigContainerCard";
import { QuizDisplayCard } from "@/components/PageComponents/admin/quizzes/quizdisplayparts/QuizDisplayCard";
import { QuizCreationDialog } from "@/components/PageComponents/admin/quizzes/quizpagedialogs/QuizCreationDialog";
import { QuizDeletionDialog } from "@/components/PageComponents/admin/quizzes/quizpagedialogs/QuizDeletionDialog";
import { QuizDetailDialog } from "@/components/PageComponents/admin/quizzes/quizpagedialogs/QuizDetailDialog";
import { QuizEditDialog } from "@/components/PageComponents/admin/quizzes/quizpagedialogs/QuizEditDialog";
import { QuizStatCard } from "@/components/PageComponents/admin/quizzes/QuizStatCard";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { QuizConfigDisplayProvider } from "@/contextproviders/QuizConfigDisplayProvider";
import { useAdminQuizStore } from "@/statemanagers/adminpagestore/AdminQuizStore";
import { useIconHover } from "@animateicons/react";
import { BrainIcon, CircleDotIcon } from "@animateicons/react/lucide";
import { useEffect } from "react";

export const AdminQuizzes = () => {
  const { ref: BrainIconRef, triggerProps } = useIconHover({ trigger: "hover" });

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
            <QuizStatCard title={"Total Quizzes"} figure={10} trendicon={CircleDotIcon} />

            <QuizStatCard title={"Total Free Quizzes"} figure={6} trendicon={CircleDotIcon} />

            <QuizStatCard title={"Total Premium Quizzes"} figure={4} trendicon={CircleDotIcon} />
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
            <Button className="w-full h-12 md:max-w-fit md:h-10 md:px-10 text-sm" onClick={setQuizCreationDialogOpen} {...triggerProps}>
              <BrainIcon ref={BrainIconRef} />
              Create New Quiz
            </Button>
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
