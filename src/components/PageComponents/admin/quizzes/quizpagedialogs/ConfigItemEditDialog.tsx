import { QUIZ_CONFIG_DATA, useEditCourse, useEditLevel, useEditProgramme } from "@/api/requests/quiz";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SpinnerWheel } from "@/components/ui/spinner";
import { queryClient } from "@/contextproviders/QueryProvider";
import { useQuizConfigDisplayContext } from "@/contextproviders/QuizConfigDisplayProvider";
import { quizConfigNameSchema, type QuizConfigNameType } from "@/typesnschemas/schemas/QuizSchema";
import type { ConfigItemDialogType } from "@/typesnschemas/types/DataTypes";
import { XIcon } from "@animateicons/react/lucide";
import { zodResolver } from "@hookform/resolvers/zod";
import { Save } from "lucide-react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { toast } from "sonner";

export const ConfigItemEditDialog = (props: ConfigItemDialogType) => {
  const { configQueryData } = useQuizConfigDisplayContext();

  const { mutate: editLevel, isPending: editlevelPending } = useEditLevel();
  const { mutate: editProgramme, isPending: editprogrammePending } = useEditProgramme();
  const { mutate: editCourse, isPending: editcoursePending } = useEditCourse();

  const type = props.type[0].toUpperCase() + props.type.slice(1);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<QuizConfigNameType>({
    resolver: zodResolver(quizConfigNameSchema),
  });

  const handleConfigEdit: SubmitHandler<QuizConfigNameType> = (newData) => {
    const { difficulty, level, programme } = configQueryData;

    const options = {
      onSuccess: async () => {
        showToast(true, props.name);

        props.setDialogState(false);

        setTimeout(() => {
          queryClient.invalidateQueries({ queryKey: QUIZ_CONFIG_DATA });
        }, 2000);
      },
      onError: () => {
        showToast(false, props.name);
        props.setDialogState(false);
      },
    };

    if (props.type === "level") {
      const itemData = { pk: props.itemKey, name: newData.name, difficulty };
      editLevel(itemData, options);
    }

    if (props.type === "programme") {
      const itemData = { pk: props.itemKey, name: newData.name, difficulty, level };
      editProgramme(itemData, options);
    }

    if (props.type === "course") {
      const itemData = { pk: props.itemKey, name: newData.name, difficulty, level, programme };
      editCourse(itemData, options);
    }
  };

  const showToast = (status: boolean, configName: string) => {
    if (status) {
      return toast.success(`${configName} edited successfully.`, {
        className: "text-green-600!",
        duration: 2000,
      });
    }

    return toast.error(`${configName} edit unsuccessful.`, {
      className: "text-destructive!",
      duration: 2000,
    });
  };

  return (
    <>
      <Dialog open>
        <form id="config-edit-form" onSubmit={handleSubmit(handleConfigEdit)} hidden>
          <DialogContent className="max-w-90!" showCloseButton={false}>
            <Button onClick={() => props.setDialogState(false)} className="absolute top-1 right-1" variant="ghost">
              <XIcon />
            </Button>

            <DialogHeader className="text-green-600! py-2">
              <DialogTitle>Edit {type}</DialogTitle>
              <DialogDescription>
                Make changes to <b className="text-green-600!">{props.name}</b>
              </DialogDescription>
            </DialogHeader>

            <div className="-mx-4 no-scrollbar max-h-[70vh] overflow-y-auto px-4">
              <FieldGroup>
                <Field className="gap-2!">
                  <Label htmlFor="newname" className="after:content-['_*'] after:text-destructive after:font-bold">
                    Set new {props.type} name
                  </Label>
                  <Input id="newname" {...register("name")} placeholder={`Type new ${props.type} name here.....`} />
                  {errors && <p className="text-[12px] font-medium text-destructive">{errors.name?.message}</p>}
                </Field>
              </FieldGroup>
            </div>

            <DialogFooter className="justify-center!">
              <Button type="submit" form="config-edit-form" className="px-6 h-10 min-w-50" disabled={(editlevelPending || editprogrammePending || editcoursePending) && true}>
                {editlevelPending || editprogrammePending || editcoursePending ? <SpinnerWheel /> : <Save />}
                Save Changes
              </Button>
            </DialogFooter>
          </DialogContent>
        </form>
      </Dialog>
    </>
  );
};
