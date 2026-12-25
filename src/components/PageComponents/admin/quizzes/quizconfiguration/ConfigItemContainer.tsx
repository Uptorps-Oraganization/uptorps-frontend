import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SpinnerWheel } from "@/components/ui/spinner";
import { useConfigItemChoiceData } from "@/hooks/useConfigSelectionData";
import { quizConfigNameSchema, type QuizConfigNameType } from "@/typesnschemas/schemas/QuizSchema";
import type { QuizConfigType, QuizConfigUpdateStatusType } from "@/typesnschemas/types/DataTypes";
import { useIconHover } from "@animateicons/react";
import { CirclePlusIcon } from "@animateicons/react/lucide";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleCheckIcon, CircleOff, CircleXIcon, LayersIcon, XIcon } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { ConfigItem } from "./ConfigItem";

export const ConfigItemContainer = (props: { configType: QuizConfigType }) => {
  const { configItemData, configQueryData } = useConfigItemChoiceData();

  const { ref: addRef, triggerProps } = useIconHover({ trigger: "hover" });

  const [showInput, setShowInput] = useState(false);
  const [acceptLoading, setAcceptLoading] = useState(false);

  const [uploadStatus, setUploadStatus] = useState<QuizConfigUpdateStatusType>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset: formReset,
  } = useForm<QuizConfigNameType>({
    resolver: zodResolver(quizConfigNameSchema),
  });

  const handleConfigUpload: SubmitHandler<QuizConfigNameType> = (data) => {
    setAcceptLoading(true);
    setTimeout(() => {
      const { difficulty, level, programme } = configQueryData;

      if (props.configType === "level") {
        const refinedLevelRequestData = { difficulty, name: data.name };
        console.log("Level Added", refinedLevelRequestData);
      }

      if (props.configType === "programme") {
        const refinedProgrammeRequestData = { difficulty, level, name: data.name };
        console.log("Programme Added", refinedProgrammeRequestData);
      }

      if (props.configType === "course") {
        const refinedCourseRequestData = { difficulty, level, programme, name: data.name };
        console.log("Course Added", refinedCourseRequestData);
      }

      setAcceptLoading(false);
      showUploadStatusBadge("failure");
      formReset();
    }, 1000);
  };

  const showUploadStatusBadge = (status: QuizConfigUpdateStatusType) => {
    setUploadStatus(status);
    setTimeout(() => {
      setUploadStatus(null);
    }, 1000);
  };

  if (props.configType === "difficulty") {
    if (configItemData?.length === 0)
      return (
        <>
          <div className="flex flex-col justify-center items-center gap-2 py-4">
            <CircleOff size={35} className="text-destructive" />
            <span className="text-xs md:text-sm font-semibold">{props.configType === "difficulty" && "No difficulty added"}</span>
          </div>
        </>
      );

    return (
      <>
        <motion.div
          key={props.configType}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="px-1 md:px-8 gap-4"
        >
          <section className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-3">
            {configItemData?.map((item, index) =>
              typeof item === "object" && "difficulty" in item ? <ConfigItem key={index} name={item.difficulty} description={item.description} type="difficulty" /> : null,
            )}
          </section>
        </motion.div>
      </>
    );
  }

  return (
    <>
      <motion.div
        key={props.configType}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        className="px-1 md:px-8 space-y-4"
      >
        <Button onClick={() => setShowInput(true)} className="w-full h-12 md:w-auto md:h-10 md:px-10" {...triggerProps}>
          <CirclePlusIcon ref={addRef} />
          Add {props.configType[0].toUpperCase() + props.configType.slice(1)}
        </Button>

        {showInput && (
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 30,
              duration: 0.5,
            }}
            className="flex flex-col"
          >
            <section className="w-full flex flex-col md:flex-row items-center md:items-start gap-2">
              <form className="w-full md:max-w-60 " id="config-input-form" onSubmit={handleSubmit(handleConfigUpload)}>
                <Input
                  {...register("name")}
                  type="text"
                  placeholder={
                    props.configType === "level" ? "Type the level here....." : props.configType === "programme" ? "Type the programme here....." : "Type the course here....."
                  }
                />

                {errors && <p className="text-[12px] font-medium text-destructive">{errors.name?.message}</p>}
              </form>

              <div className="w-fit flex flex-row items-center gap-2">
                {acceptLoading && <SpinnerWheel className="mr-0! size-3! md:size-4!" />}

                <Button type="submit" form="config-input-form" className="size-8 text-white bg-green-600 rounded-full hover:text-green-600" variant="ghost">
                  <CircleCheckIcon />
                </Button>

                <Button
                  onClick={() => {
                    setShowInput(false);
                    formReset();
                  }}
                  className="size-8 text-white bg-destructive rounded-full hover:text-destructive"
                  variant="ghost"
                >
                  <CircleXIcon />
                </Button>
              </div>

              {uploadStatus == "success" && (
                <Badge className="md:self-center badge_in_table text-green-600 bg-green-600/10">
                  <LayersIcon className="size-3" />
                  {props.configType[0].toUpperCase() + props.configType.slice(1)} Added
                </Badge>
              )}

              {uploadStatus == "failure" && (
                <Badge className="md:self-center badge_in_table text-destructive bg-destructive/10">
                  <XIcon className="size-3" />
                  {props.configType[0].toUpperCase() + props.configType.slice(1)} Not Added
                </Badge>
              )}
            </section>
          </motion.div>
        )}

        {configItemData?.length === 0 && (
          <>
            <div className="flex flex-col justify-center items-center gap-2 py-4">
              <CircleOff size={35} className="text-destructive" />
              <span className="text-xs md:text-sm font-semibold">
                {props.configType === "level" && `${configQueryData.difficulty} has no level added`}
                {props.configType === "programme" && `${configQueryData.level} has no programme added`}
                {props.configType === "course" && `${configQueryData.programme} has no course added`}
              </span>
            </div>
          </>
        )}

        <section className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-3">
          {configItemData?.map((item, index) => {
            if (props.configType === "level" && typeof item === "object" && "level" in item) {
              return <ConfigItem key={index} name={item.level} type="level" />;
            }

            if (props.configType === "programme" && typeof item === "object" && "programme" in item) {
              return <ConfigItem key={index} name={item.programme} type="programme" />;
            }

            if (props.configType === "course" && typeof item === "string") {
              return <ConfigItem key={index} name={item} type="course" />;
            }
          })}
        </section>
      </motion.div>
    </>
  );
};
