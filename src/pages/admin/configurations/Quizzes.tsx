import { useQuizConfigData, useQuizStats } from "@/api/requests/quiz";
import { ConfigContainerCard } from "@/components/PageComponents/admin/quizzes/quizconfiguration/ConfigContainerCard";
import { QuizDisplayCard } from "@/components/PageComponents/admin/quizzes/quizdisplayparts/QuizDisplayCard";
import { QuizCreationDialog } from "@/components/PageComponents/admin/quizzes/quizpagedialogs/QuizCreationDialog";
import { QuizDeletionDialog } from "@/components/PageComponents/admin/quizzes/quizpagedialogs/QuizDeletionDialog";
import { QuizDetailDialog } from "@/components/PageComponents/admin/quizzes/quizpagedialogs/QuizDetailDialog";
import { QuizEditDialog } from "@/components/PageComponents/admin/quizzes/quizpagedialogs/QuizEditDialog";
import { ButtonWithMotionIcon } from "@/components/PageComponents/sharedcomponents/ButtonWithMotionIcon";
import { StatsCard } from "@/components/PageComponents/sharedcomponents/StatsCard";
import { StatsCardSkeleton } from "@/components/PageComponents/sharedcomponents/StatsCardSkeleton";
import { Separator } from "@/components/ui/separator";
import { QuizConfigDisplayProvider } from "@/contextproviders/QuizConfigDisplayProvider";
import { useAdminQuizStore } from "@/statemanagers/adminpagestore/AdminQuizStore";
import { CircleDotIcon, PlusIcon } from "@animateicons/react/lucide";
import { useEffect } from "react";

export const AdminQuizzes = () => {
  const { data, isLoading } = useQuizStats();

  const { quizCreationDialogOpen, quizDetailDialogOpen, quizEditDialogOpen, quizDeletionDialogOpen, setQuizCreationDialogOpen, resetQuizPageStoreState } = useAdminQuizStore();

  const { isFetching: quizConfigLoading } = useQuizConfigData();

  useEffect(() => {
    return () => resetQuizPageStoreState();
  }, [resetQuizPageStoreState]);

  return (
    <>
      <div className="p-1 pt-2 pb-10 space-y-6">
        <section className="px-2 md:px-4">
          <p className="font-semibold">Quizzes Statistics</p>

          {isLoading && (
            <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4 pt-2">
              {Array.from({ length: 3 }).map((_, index) => (
                <StatsCardSkeleton key={index} />
              ))}
            </div>
          )}

          {data && (
            <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4 pt-2">
              <StatsCard title={"Total Quizzes"} figure={data.stats["total_quizzes"]} trendicon={CircleDotIcon} />

              <StatsCard title={"Total Free Quizzes"} figure={data.stats["free_quizzes"]} trendicon={CircleDotIcon} />

              <StatsCard title={"Total Premium Quizzes"} figure={data.stats["premium_quizzes"]} trendicon={CircleDotIcon} />
            </div>
          )}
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
            <ButtonWithMotionIcon title={"Create New Quiz"} icon={PlusIcon} onClick={setQuizCreationDialogOpen} disabled={quizConfigLoading} />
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
