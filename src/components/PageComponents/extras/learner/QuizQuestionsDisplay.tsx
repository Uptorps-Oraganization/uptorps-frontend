import { ConfigDisplayStepper } from "./ConfigDisplayStepper";
import { QuestionsFlow } from "./QuestionsFlow";
import { QuizProgressPanel } from "./QuizProgressPanel";
import { QuizTimer } from "./QuizTimer";

type QuizQuestionsDisplayType = {
  setResultsReady: (resultsReady: boolean) => void;
};

export const QuizQuestionsDisplay = (props: QuizQuestionsDisplayType) => {
  return (
    <>
      <div className="flex flex-row items-center justify-between pl-4 pr-8 py-4">
        <ConfigDisplayStepper />

        <QuizTimer />
      </div>

      <div className="h-full grid grid-cols-4">
        <section className="flex p-3">
          <QuizProgressPanel />
        </section>

        <section className="col-span-2 flex p-4">
          <QuestionsFlow setResultsReady={props.setResultsReady} />
        </section>

        <section id="adsifpossible"></section>
      </div>
    </>
  );
};
