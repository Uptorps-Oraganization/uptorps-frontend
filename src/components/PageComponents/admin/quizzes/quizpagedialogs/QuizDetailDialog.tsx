import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { useAdminQuizStore } from "@/statemanagers/admin/AdminQuizStore";
import { Settings02Icon } from "@animateicons/react/huge";
import { XIcon } from "@animateicons/react/lucide";

export const QuizDetailDialog = () => {
  const { setQuizDetailDialogOpen } = useAdminQuizStore();

  return (
    <>
      <Dialog open>
        <DialogContent className="max-w-110!" showCloseButton={false}>
          <Button onClick={setQuizDetailDialogOpen} className="absolute top-1 right-1" variant="ghost">
            <XIcon />
          </Button>

          <DialogHeader className="text-green-600!">
            <DialogTitle className="flex flex-row items-center gap-2">
              <Settings02Icon size={14} /> Quiz Properties
            </DialogTitle>

            <DialogDescription>Full details of the quiz configuration</DialogDescription>
          </DialogHeader>

          <div className="-mx-4 no-scrollbar max-h-[70vh] overflow-y-auto px-4">
            <FieldGroup className="gap-2!">
              <Field>
                <span className="text-xs font-bold">Quiz Title</span>
                <span className="text-sm">Lucky Quiz</span>
              </Field>

              <Field>
                <span className="text-xs font-bold">Quiz Description</span>
                <span className="text-sm">A lucky quiz</span>
              </Field>

              <Field>
                <span className="text-xs font-bold">Quiz Difficulty</span>
                <span className="text-sm">Basic</span>
              </Field>

              <Field>
                <span className="text-xs font-bold">Quiz Level</span>
                <span className="text-sm">Level 2</span>
              </Field>

              <Field>
                <span className="text-xs font-bold">Quiz Programme</span>
                <span className="text-sm">Mathematics</span>
              </Field>

              <Field>
                <span className="text-xs font-bold">Quiz Course</span>
                <span className="text-sm">Algebra</span>
              </Field>
            </FieldGroup>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
