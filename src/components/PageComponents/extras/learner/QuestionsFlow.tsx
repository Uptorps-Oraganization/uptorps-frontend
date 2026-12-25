import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { SpinnerWheel } from "@/components/ui/spinner";
import { ArrowRight, ArrowUpRightSquare } from "lucide-react";
import { useState } from "react";

type QuestionsFlowType = {
  setResultsReady: (resultsReady: boolean) => void;
};

export const QuestionsFlow = (props: QuestionsFlowType) => {
  const [submitLoading, setSubmitLoading] = useState(false);

  const handleQuizSubmission = () => {
    setSubmitLoading(true);

    setTimeout(() => {
      setSubmitLoading(false);
      props.setResultsReady(true);
    }, 1000);
  };

  return (
    <div className="flex flex-col space-y-4">
      <span className="text-sm font-medium">Question 1 out of 10</span>

      <Card className="pt-5">
        <CardContent>
          <span className="text-[15px] font-normal">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. ________ explicabo aut voluptatem ad aperiam officia voluptate. Animi dolore maiores non.
          </span>
        </CardContent>
      </Card>

      <section className="w-full p-2 px-8">
        <RadioGroup className="space-y-2">
          <div className="flex items-center gap-3">
            <RadioGroupItem value="default" id="a1" />
            <Label htmlFor="a1" className="text-sm font-normal">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores quaerat commodi eligendi, iure mollitia sint.
            </Label>
          </div>
          <div className="flex items-center gap-3">
            <RadioGroupItem value="comfortable" id="a2" />
            <Label htmlFor="a2" className="text-sm font-normal">
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ab ipsam enim reiciendis eius rerum necessitatibus nemo optio ipsa. Alias, hic.
            </Label>
          </div>
          <div className="flex items-center gap-3">
            <RadioGroupItem value="compact" id="a3" />
            <Label htmlFor="a3" className="text-sm font-normal">
              Lorem ipsum dolor sit.
            </Label>
          </div>
          <div className="flex items-center gap-3">
            <RadioGroupItem value="dent" id="a4" />
            <Label htmlFor="a4" className="text-sm font-normal">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis quidem vero eum obcaecati ex! Aut in quis necessitatibus. Illum doloribus molestias nostrum!
              Eveniet obcaecati ullam consequuntur esse assumenda, minus nisi.
            </Label>
          </div>
        </RadioGroup>
      </section>

      <section className="flex flex-row justify-start items-center pt-4">
        <Button className="min-w-40 h-10 text-sm text-primary-foreground hover:text-secondary px-10">
          Proceed
          <ArrowRight />
        </Button>

        <Button onClick={() => handleQuizSubmission()} className="min-w-40 h-10 text-sm text-primary-foreground hover:text-secondary px-10">
          {submitLoading && <SpinnerWheel />}
          Submit For Result
          <ArrowUpRightSquare />
        </Button>
      </section>
    </div>
  );
};
