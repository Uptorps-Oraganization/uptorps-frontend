import { QuestionsFlow } from "@/components/PageComponents/extras/learner/QuestionsFlow";
import { QuizProgressPanel } from "@/components/PageComponents/extras/learner/QuizProgressPanel";
import { QuizTimer } from "@/components/PageComponents/extras/learner/QuizTimer";
import { DynamicUptorpLogo } from "@/components/PageComponents/sharedcomponents/DynamicUptorpLogo";
import { PageAccountHeader } from "@/components/PageComponents/sharedcomponents/PageAccountHeader";
import { useTheme } from "@/contexthandlers/ThemeProvider";
import { Link } from "react-router";
import { ConfigDisplayStepper } from "../../../components/PageComponents/extras/learner/ConfigDisplayStepper";

export const QuizFlowDisplay = () => {
  const { theme } = useTheme();

  return (
    <>
      <div className="h-dvh flex flex-col">
        <header className="sticky top-0 flex flex-row px-8 py-4 justify-between z-10">
          <section className="flex flex-row items-center p-1 space-x-2">
            <DynamicUptorpLogo className="size-8" theme={theme} />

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
          <div className="flex flex-row items-center justify-between pl-4 pr-8 py-4">
            <ConfigDisplayStepper />

            <QuizTimer />
          </div>

          <div className="h-full grid grid-cols-4">
            <section className="flex p-3">
              <QuizProgressPanel />
            </section>

            <section className="col-span-2 flex p-4">
              <QuestionsFlow />
            </section>

            <section id="adsifpossible"></section>
          </div>
        </main>
      </div>
    </>
  );
};
