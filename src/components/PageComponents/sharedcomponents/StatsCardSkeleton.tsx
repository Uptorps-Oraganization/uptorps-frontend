import { Card, CardAction, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export const StatsCardSkeleton = () => {
  return (
    <>
      <Card className="w-full max-w-xs">
        <CardHeader>
          <CardDescription>
            <Skeleton className="h-4 w-2/3" />
          </CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums">
            <Skeleton className="h-8 w-2/3" />
          </CardTitle>
          <CardAction>
            <Skeleton className="h-8 w-8" />
          </CardAction>
        </CardHeader>
      </Card>
    </>
  );
};
