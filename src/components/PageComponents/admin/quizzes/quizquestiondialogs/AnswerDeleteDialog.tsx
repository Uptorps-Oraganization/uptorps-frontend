import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { SpinnerWheel } from "@/components/ui/spinner";
import { useQuestionPageStore } from "@/statemanagers/adminpagestore/QuestionPageStore";
import { XIcon } from "@animateicons/react/lucide";
import { useState } from "react";

export const AnswerDeleteDialog = () => {
  const { setAnswerDeleteOpen } = useQuestionPageStore();

  const [submitLoading, setSubmitLoading] = useState(false);

  const handleAnswerDeletion = () => {
    setSubmitLoading(true);
    setTimeout(() => {
      console.log("Answer Deleted Successfully");
      setSubmitLoading(false);

      // Show Toast For SuccessFul Quiz Deletion();
    }, 1000);
  };

  return (
    <>
      <Dialog open>
        <DialogContent className="max-w-110!" showCloseButton={false}>
          <Button onClick={setAnswerDeleteOpen} className="absolute top-1 right-1" variant="ghost">
            <XIcon />
          </Button>

          <DialogHeader className="text-destructive!">
            <DialogTitle>Confirm Answer Deletion</DialogTitle>
            <DialogDescription>Do you really want to delete this answer?</DialogDescription>
          </DialogHeader>

          <DialogFooter>
            <Button onClick={setAnswerDeleteOpen} variant="outline">
              Cancel
            </Button>

            <Button onClick={handleAnswerDeletion}>
              {submitLoading && <SpinnerWheel />}
              Confirm Answer Deletion
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};
