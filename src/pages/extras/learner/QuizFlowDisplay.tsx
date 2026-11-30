import { DynamicUptorpLogo } from "@/components/PageComponents/sharedcomponents/DynamicUptorpLogo";
import { PageAccountHeader } from "@/components/PageComponents/sharedcomponents/PageAccountHeader";
import { Progress, ProgressLabel } from "@/components/ui/progress";
import { useTheme } from "@/contexthandlers/ThemeProvider";
import { TimerIcon } from "@animateicons/react/lucide";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { ConfigDisplayStepper } from "../../../components/PageComponents/extras/learner/ConfigDisplayStepper";

export const QuizFlowDisplay = () => {
  const { theme } = useTheme();
  const { attemptID } = useParams();

  const [progress, setProgress] = useState(100);

  useEffect(() => {
    const timer = setInterval(() => {
      if (progress > 45) {
        setProgress((prev) => prev - 5);
      }
    }, 500);
    return () => clearTimeout(timer);
  });

  return (
    <>
      <div className="h-dvh flex flex-col">
        <header className="sticky top-0 flex flex-row px-8 py-4 justify-between z-10">
          <section className="flex flex-row items-center p-1 space-x-2">
            <DynamicUptorpLogo
              className="size-8"
              theme={theme}
            />

            <Link to={"/"}>
              <h1 className="text-sm md:text-[16px] lg:text-xl font-bold text-primary cursor-pointer">Uptorps</h1>
            </Link>
          </section>

          <PageAccountHeader
            accountImgUrl={
              "https://api.dicebear.com/10.x/lorelei/svg?backgroundColor=d6bd97&skinColor=e9d3b0&hairColor=4a3526&outlineColor=4a3526&eyebrowsColor=4a3526&eyesColor=4a3526&noseColor=4a3526&mouthColor=4a3526&frecklesColor=4a3526&glassesColor=4a3526&earringsColor=4a3526&hairAccessoriesColor=4a3526&seed=62tesywc"
            }
            accountName={"Jessica Annum Doe"}
            accountRole={"Learner"}
          />
        </header>

        <main className="flex flex-1 flex-col">
          <div className="flex flex-row items-center justify-between px-8 py-4">
            <section>
              <article className="flex gap-1 p-2">
                <span className="text-sm font-normal">Attempt ID:</span>
                <span className="text-sm font-semibold italic">{attemptID}</span>
              </article>

              <ConfigDisplayStepper />
            </section>

            <Progress
              value={progress}
              className="w-full max-w-sm items-center"
            >
              <TimerIcon
                className="text-green-500"
                size={16}
              />
              <ProgressLabel className="text-sm font-normal">Time Left:</ProgressLabel>
              <ProgressLabel className="text-sm font-semibold">6:05 out of 10 minutes</ProgressLabel>
            </Progress>
          </div>

          <div className="h-full grid grid-cols-4">
            <section className="flex flex-col justify-center items-center p-3">
              {/*  <article className="flex flex-row gap-1 p-2">
                <span className="text-2xl font-normal">Q</span>
                <span className="text-6xl font-bold tabular-nums">2/10</span>
              </article> */}

              <div className="w-full flex flex-1 border p-2">
                <span className="text-sm">Questions Panel</span>
              </div>
            </section>

            <section className="col-span-2 p-3">
              <span className="text-sm font-medium">Question 2 out of 10</span>
            </section>
            <section id="adsifpossible">dssds</section>
          </div>
        </main>
      </div>
    </>
  );
};
