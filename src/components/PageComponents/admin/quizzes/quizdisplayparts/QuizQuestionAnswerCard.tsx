import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useQuestionPageStore } from "@/statemanagers/adminpagestore/QuestionPageStore";
import { SquarePenIcon, Trash2Icon } from "@animateicons/react/lucide";

export const QuizQuestionAnswerCard = () => {
  const { setAnswerEditOpen, setAnswerDeleteOpen } = useQuestionPageStore();

  return (
    <>
      <Card className="w-full! py-1">
        <CardContent className="w-full flex flex-row! justify-between items-center pr-2 py-0">
          <span className="text-sm">Lorem ipsum dolor sit amet, consectetur adipisicing elit.</span>

          <section className="flex flex-wrap md:flex-row gap-0">
            <Button onClick={setAnswerEditOpen} className="p-0 md:p-1 text-green-500" variant="ghost">
              <SquarePenIcon />
            </Button>

            <Button onClick={setAnswerDeleteOpen} className="p-0 md:p-1 text-destructive" variant="ghost">
              <Trash2Icon />
            </Button>
          </section>
        </CardContent>
      </Card>
    </>
  );
};
