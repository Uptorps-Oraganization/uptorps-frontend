import { useCreateQuiz } from "@/api/requests/quiz";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SpinnerWheel } from "@/components/ui/spinner";
import { QuizConfigSelectionProvider } from "@/contextproviders/QuizConfigSelectionProvider";
import { useAdminQuizStore } from "@/statemanagers/admin/AdminQuizStore";
import { quizCreationSchema, type QuizCreationType } from "@/typesnschemas/schemas/QuizSchema";
import { PlusIcon, XIcon } from "@animateicons/react/lucide";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import { toast } from "sonner";
import { QuizConfigSelection, QuizCostSelection, QuizTimingSelection } from "../../../sharedcomponents/QuizConfigSelection";

export const QuizCreationDialog = () => {
  const { setQuizCreationDialogOpen } = useAdminQuizStore();

  const { mutate: createQuiz, isPending } = useCreateQuiz();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<QuizCreationType>({
    resolver: zodResolver(quizCreationSchema),
  });

  const handleQuizCreationSubmit: SubmitHandler<QuizCreationType> = (data) => {
    createQuiz(data, {
      onSuccess: () => {
        showToast(true);
      },
      onError: () => {
        showToast(false);
      },
    });
  };

  const showToast = (status: boolean) => {
    if (status) {
      return toast.success("Quiz created successfully", {
        className: "text-green-600!",
        duration: 2000,
      });
    }

    return toast.error("Unable to create quiz", {
      className: "text-destructive!",
      duration: 2000,
    });
  };

  return (
    <>
      <Dialog open>
        <form id="quiz-creation-form" onSubmit={handleSubmit(handleQuizCreationSubmit)}>
          <DialogContent className="max-w-110!" showCloseButton={false}>
            <Button onClick={setQuizCreationDialogOpen} className="absolute top-1 right-1" variant="ghost">
              <XIcon />
            </Button>

            <DialogHeader className="text-green-600!">
              <DialogTitle className="flex flex-row items-center gap-2">
                <PlusIcon size={14} /> Create New Quiz
              </DialogTitle>
              <DialogDescription>Setup a quiz that can be accessed by learners</DialogDescription>
            </DialogHeader>

            <div className="-mx-4 no-scrollbar max-h-[70vh] overflow-y-auto px-4">
              <FieldGroup className="gap-2!">
                <Field>
                  <Label htmlFor="title" className="after:content-['_*'] after:text-destructive after:font-bold">
                    Quiz Title
                  </Label>
                  <Input id="title" {...register("title")} placeholder="Enter a quiz title" />
                  {errors && <p className="text-[12px] font-medium text-destructive">{errors.title?.message}</p>}
                </Field>

                <Field>
                  <Label htmlFor="description" className="after:content-['_*'] after:text-destructive after:font-bold">
                    Quiz Description
                  </Label>
                  <Input id="description" {...register("description")} placeholder="Describe the quiz" />
                  {errors && <p className="text-[12px] font-medium text-destructive">{errors.description?.message}</p>}
                </Field>

                <QuizCostSelection label=" Quiz Cost Type" name={"is_paid"} control={control} />

                <QuizConfigSelectionProvider>
                  <QuizConfigSelection label="Quiz Difficulty" name={"difficulty"} control={control} />

                  <QuizConfigSelection label="Quiz Level" name={"level"} control={control} />

                  <QuizConfigSelection label="Quiz Programme" name={"programme"} control={control} />

                  <QuizConfigSelection label="Quiz Course" name={"course"} control={control} />
                </QuizConfigSelectionProvider>

                <QuizTimingSelection label="Quiz Timing" name={"duration_minutes"} control={control} />
              </FieldGroup>
            </div>

            <DialogFooter className="justify-center!">
              <Button type="submit" form="quiz-creation-form" className="px-6 h-10 min-w-50" disabled={isPending}>
                {isPending && <SpinnerWheel />}
                Confirm Quiz Creation
              </Button>
            </DialogFooter>
          </DialogContent>
        </form>
      </Dialog>
    </>
  );
};
