import { Badge } from "@/components/ui/badge";
import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { formatAmountWithCurrencySymbol } from "@/lib/utils";
import type { StatType } from "@/typesnschemas/types/DataTypes";

export const RevenueStatCard = (props: StatType) => {
  const FieldIcon = props.trendicon;

  return (
    <>
      <Card>
        <CardHeader>
          <CardDescription>{props.title}</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums">{formatAmountWithCurrencySymbol(props.amount as number)}</CardTitle>
          <CardAction>
            <Badge variant="secondary" className="font-semibold py-3">
              <FieldIcon className="size-4" />
            </Badge>
          </CardAction>
        </CardHeader>

        {props.overallcomment && (
          <CardFooter className="flex-col items-start gap-1.5 text-sm">
            <div className="text-green-600">{props.overallcomment}</div>
          </CardFooter>
        )}
      </Card>
    </>
  );
};
