import { Database, GraduationCapIcon, LayersIcon, LayoutGridCirclesIcon } from "lucide-react";

export const ConfigDisplayStepper = () => {
  const steps = [
    { id: 1, label: "Difficulty", type: "difficulty" },
    { id: 2, label: "Level", type: "level" },
    { id: 3, label: "Programme", type: "programme" },
    { id: 4, label: "Course", type: "course" },
  ];

  const getClipPath = (index: number, total: number) => {
    const isLast = index === total - 1;
    if (isLast) {
      return "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%, 14px 50%)";
    }
    return "polygon(0% 0%, calc(100% - 14px) 0%, 100% 50%, calc(100% - 14px) 100%, 0% 100%, 14px 50%)";
  };

  return (
    <>
      <div className="flex items-center select-none">
        {steps.map((step, index) => {
          const isFirst = index === 0;
          const isLast = index === steps.length - 1;

          return (
            <span
              key={step.id}
              style={{ clipPath: getClipPath(index, steps.length) }}
              className={`relative flex-1 flex items-center justify-center gap-2.5 h-6 px-10 text-sm font-semibold 
                ${!isFirst ? "-ml-2.5" : ""} 
                ${isLast ? "rounded-r-lg" : ""} 
                ${step.type === "difficulty" && "text-red-500 bg-red-500/10"}
                ${step.type === "level" && "text-teal-500 bg-teal-500/10"}
                ${step.type === "programme" && "text-amber-500 bg-amber-500/10"}
                ${step.type === "course" && "text-green-500 bg-green-500/10"}
                `}
            >
              {step.type === "difficulty" && <LayoutGridCirclesIcon className="size-3" />}
              {step.type === "level" && <LayersIcon className="size-3" />}
              {step.type === "programme" && <Database className="size-3" />}
              {step.type === "course" && <GraduationCapIcon className="size-3" />}

              <span className="truncate">{step.label}</span>
            </span>
          );
        })}
      </div>
    </>
  );
};
