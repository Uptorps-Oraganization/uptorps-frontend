import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { HistoryIcon } from "@animateicons/react/lucide";
import { Certificate } from "lucide-react";
import { Fragment } from "react";

export const RecentActivityCard = () => {
  return (
    <>
      <Card>
        <CardHeader className="border-b">
          <CardTitle className="w-fit flex flex-row items-center gap-1">
            <HistoryIcon size={16} color="var(--color-green-500)" />
            Recent Activity
          </CardTitle>
          <CardDescription>Your most recent activitiy performed</CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-2 px-2 md:px-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <Fragment key={index}>
              <div className="flex flex-row justify-start items-center border p-2 gap-2">
                <Badge className="text-green-500 bg-green-500/10 font-semibold py-4 md:px-4 md:[&>svg]:size-5!">
                  <Certificate />
                </Badge>

                <section className="flex flex-col justify-start">
                  <p className="text-[14px] font-semibold">Completed Course</p>
                  <span className="text-xs">A lucky Course</span>
                </section>

                <span className="ms-auto text-xs md:text-sm font-semibold">5 hours ago</span>
              </div>
            </Fragment>
          ))}
        </CardContent>
      </Card>
    </>
  );
};
