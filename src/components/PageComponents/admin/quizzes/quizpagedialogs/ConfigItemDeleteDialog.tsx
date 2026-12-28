import { useDeleteCourse, useDeleteLevel, useDeleteProgramme } from "@/api/requests/quizqueries";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { SpinnerWheel } from "@/components/ui/spinner";
import { queryClient } from "@/contextproviders/QueryProvider";
import { useQuizConfigDisplayContext } from "@/contextproviders/QuizConfigDisplayProvider";
import type { ConfigItemDialogType } from "@/typesnschemas/types/DataTypes";
import { XIcon } from "@animateicons/react/lucide";
import { Check } from "lucide-react";
import { toast } from "sonner";

export const ConfigItemDeleteDialog = (props: ConfigItemDialogType) => {
  const { configQueryData } = useQuizConfigDisplayContext();

  const { mutate: deleteLevel, isPending: deletelevelPending } = useDeleteLevel();
  const { mutate: deleteProgramme, isPending: deleteprogrammePending } = useDeleteProgramme();
  const { mutate: deleteCourse, isPending: deletecoursePending } = useDeleteCourse();

  const type = props.type[0].toUpperCase() + props.type.slice(1);

  const handleConfigDeletion = () => {
    const { difficulty, level, programme } = configQueryData;

    const options = {
      onSuccess: async () => {
        showToast(true, props.name);

        props.setDialogState(false);

        setTimeout(() => {
          queryClient.invalidateQueries({ queryKey: ["quizConfigData"] });
        }, 2000);
      },
      onError: () => {
        showToast(false, props.name);
        props.setDialogState(false);
      },
    };

    if (props.type === "level") {
      const itemData = { difficulty, level: props.name };

      deleteLevel(itemData, options);
    }

    if (props.type === "programme") {
      const itemData = { difficulty, level, programme: props.name };
      
      deleteProgramme(itemData, options);
    }

    if (props.type === "course") {
      const itemData = { difficulty, level, programme, course: props.name };
      deleteCourse(itemData, options);
    }
  };

  const showToast = (status: boolean, configName: string) => {
    if (status) {
      return toast.success(`${configName} deleted successfully.`, {
        className: "text-green-600!",
        duration: 2000,
      });
    }

    return toast.error(`${configName} deletion unsuccessful.`, {
      className: "text-destructive!",
      duration: 2000,
    });
  };

  return (
    <>
      <Dialog open>
        <DialogContent className="max-w-90!" showCloseButton={false}>
          <Button onClick={() => props.setDialogState(false)} className="absolute top-1 right-1" variant="ghost">
            <XIcon />
          </Button>

          <DialogHeader className="text-destructive!">
            <DialogTitle>Delete {type}</DialogTitle>
            <DialogDescription>
              Do you really want to delete <b className="text-green-600!">{props.name}</b> ?
            </DialogDescription>
          </DialogHeader>

          <DialogFooter>
            <Button onClick={handleConfigDeletion} disabled={(deletelevelPending || deleteprogrammePending || deletecoursePending) && true}>
              {deletelevelPending || deleteprogrammePending || deletecoursePending ? <SpinnerWheel /> : <Check className="text-destructive" />}
              Confirm Deletion
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};
