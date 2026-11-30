import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Square } from "lucide-react";

export const QuizProgressPanel = () => {
  return (
    <Accordion defaultValue={["progress"]}>
      <AccordionItem value={"progress"}>
        <div className="flex flex-1 flex-col  space-y-2 border p-2">
          <section className="flex flex-row items-center justify-between">
            <span className="text-sm font-semibold">Quiz Progress Panel</span>
            <AccordionTrigger />
          </section>

          <AccordionContent>
            <Separator />

            <section className="flex flex-row items-center justify-center gap-2 py-4">
              <div className="flex flex-row items-center gap-2">
                <Square className="fill-primary" size={14} />
                <span>Answered</span>
              </div>

              <div className="flex flex-row items-center gap-2">
                <Square className="fill-secondary" size={14} />
                <span>Unanswered</span>
              </div>
            </section>

            <section className="flex flex-wrap justify-center items-center gap-2">
              {Array.from({ length: 10 }, (_, index) => (
                <Button key={index} className={`size-12 border border-primary ${index <= 5 && "bg-secondary-foreground text-primary-foreground font-semibold"}`} variant="ghost">
                  {index + 1}
                </Button>
              ))}
            </section>
          </AccordionContent>
        </div>
      </AccordionItem>
    </Accordion>
  );
};
