import { QuizQuestionsDisplay } from "@/components/PageComponents/extras/learner/QuizQuestionsDisplay";
import { QuizResultsDisplay } from "@/components/PageComponents/extras/learner/QuizResultsDisplay";
import { DynamicUptorpLogo } from "@/components/PageComponents/sharedcomponents/DynamicUptorpLogo";
import { PageAccountHeader } from "@/components/PageComponents/sharedcomponents/PageAccountHeader";
import { useTheme } from "@/contextproviders/ThemeProvider";
import { useState } from "react";
import { Link } from "react-router";

export const QuizFlowDisplay = () => {
  const { theme } = useTheme();
  const [resultsReady, setResultsReady] = useState(false);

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
          {!resultsReady && <QuizQuestionsDisplay setResultsReady={setResultsReady} />}
          {resultsReady && <QuizResultsDisplay />}
        </main>
      </div>
    </>
  );
};
