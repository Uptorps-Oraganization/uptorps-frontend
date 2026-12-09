import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useResponsiveScreen } from "@/hooks/useResponsiveScreen";
import { useQuestionPageStore } from "@/statemanagers/adminpagestore/QuestionPageStore";
import { SquarePenIcon, Trash2Icon } from "@animateicons/react/lucide";
import { CirclePlusIcon } from "lucide-react";
import { QuizQuestionAnswerCard } from "./QuizQuestionAnswerCard";

export const QuizQuestionCard = () => {
  const { isSmallScreen } = useResponsiveScreen();
  const { setQuestionEditOpen, setQuestionDeleteOpen, setAnswerCreationDialogOpen } = useQuestionPageStore();

  return (
    <>
      <Card>
        <CardHeader>
          <CardAction className="text-nowrap! text-xs border border-green-400 p-1">
            <span className="font-semibold">Multiple Choice</span>
          </CardAction>

          <CardTitle className="flex flex-row justify-between items-center pt-2">
            <span className="font-semibold">ID: edadad-3224-32323</span>
          </CardTitle>
        </CardHeader>

        <CardContent>
          <span className="text-sm">Neither the teacher nor the students _______ able to solve the complex riddle during yesterday's class.</span>

          <Separator className="my-2" />

          <section className="flex flex-row pt-2 gap-2">
            <Button onClick={setAnswerCreationDialogOpen} className="w-fit h-10 md:h-8 text-green-500" variant="outline">
              <CirclePlusIcon />
              {!isSmallScreen && "Add Answer"}
            </Button>

            <Button onClick={setQuestionEditOpen} className="w-fit h-10 md:h-8 text-green-500" variant="outline">
              <SquarePenIcon />
              {!isSmallScreen && "Edit Question"}
            </Button>

            <Button onClick={setQuestionDeleteOpen} className="w-fit h-10 md:h-8 text-destructive" variant="outline">
              <Trash2Icon />
              {!isSmallScreen && "Delete Question"}
            </Button>
          </section>
        </CardContent>

        <CardFooter>
          <div className="w-full flex flex-col">
            <section className="flex flex-row justify-between items-center pb-2">
              <span className="font-semibold">Answers</span>
            </section>

            <section className="w-full space-y-2">
              <QuizQuestionAnswerCard />
              <QuizQuestionAnswerCard />
              <QuizQuestionAnswerCard />
              <QuizQuestionAnswerCard />
            </section>
          </div>
        </CardFooter>
      </Card>
    </>
  );
};
