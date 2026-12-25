import { useGetQuizConfigData } from "@/api/requests/quizqueries";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SpinnerCircle } from "@/components/ui/spinner";
import { useQuizConfigDisplayContext } from "@/contextproviders/QuizConfigDisplayProvider";
import { GitCommitHorizontalIcon } from "@animateicons/react/lucide";
import { CircleXIcon, RefreshCwIcon } from "lucide-react";
import { ConfigurationBreadcrump } from "./ConfigBreadcrump";
import { ConfigItemContainer } from "./ConfigItemContainer";

export const ConfigContainerCard = () => {
  const { selectedConfiguration } = useQuizConfigDisplayContext();

  const { data, isLoading, error, refetch } = useGetQuizConfigData();

  return (
    <>
      <div className="pt-2">
        <Card>
          <CardHeader className="border-b">
            <CardTitle className="flex flex-row justify-between items-center">
              <span className="flex flex-row items-center text-xs md:text-sm">
                Difficulty
                <GitCommitHorizontalIcon />
                Levels
                <GitCommitHorizontalIcon />
                Programmes
                <GitCommitHorizontalIcon />
                Courses
              </span>
            </CardTitle>

            <CardDescription>
              <ConfigurationBreadcrump />
            </CardDescription>
          </CardHeader>

          {isLoading && (
            <CardContent className="flex flex-col justify-center items-center px-2 py-4 space-y-4">
              <SpinnerCircle className="size-6" />
              <span className="text-sm">fetching quiz configuration data...</span>
            </CardContent>
          )}

          {error && (
            <CardContent className="flex flex-col justify-center items-center px-2 py-4 space-y-4">
              <CircleXIcon className="size-10 text-destructive" />
              <span className="text-sm">Error fetching configuration data</span>
              <Button variant={"outline"} className="h-10 md:h-8 flex flex-row items-center px-10" onClick={() => refetch()}>
                <RefreshCwIcon />
                Reload
              </Button>
            </CardContent>
          )}

          {data && (
            <CardContent className="px-2">
              {selectedConfiguration == 0 && <ConfigItemContainer configType="difficulty" />}
              {selectedConfiguration == 1 && <ConfigItemContainer configType="level" />}
              {selectedConfiguration == 2 && <ConfigItemContainer configType="programme" />}
              {selectedConfiguration == 3 && <ConfigItemContainer configType="course" />}
            </CardContent>
          )}
        </Card>
      </div>
    </>
  );
};
